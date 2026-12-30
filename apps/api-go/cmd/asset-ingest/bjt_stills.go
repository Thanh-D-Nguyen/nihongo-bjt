package main

import (
	"bytes"
	"context"
	"crypto/sha256"
	"embed"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

//go:embed j5_stills/*.webp j4_stills/*.webp j3_stills/*.webp j2_stills/*.webp
var bjtStillFiles embed.FS

const j5StillBatch = "j5-original-stills-v1"

// bjtStillTarget is compiled into each operator mode, never supplied by runtime input.
type bjtStillTarget struct{ templateID, slug, level, folder string }

var j5StillTarget = bjtStillTarget{j5PilotID, j5PilotSlug, "J5", "j5_stills"}

// These two original, reviewed stills do not depend on the draft narration.
// Each expected source digest uses the same normalization as -bjt-plan.
type j5Still struct{ questionID, section, sourceSHA, file, imageSHA, previousAlt, alt string }

var j5OriginalStills = []j5Still{
	{"f40e666c-01f2-461c-b8b5-c32e14f11f8d", "LC_SCENE", "463ca1df485cab3306f33383241dd23e8e4c3cdd55027f8ef6f578f1a2e4e26c", "konbini.webp", "933b11bbef0426d3cb2a4141382eca007d1b350cce29fb08ddc93796da49b019", "ビジネスシーンの写真：コンビニのレジ前。お客さんがお弁当を持って並んでいる。", "コンビニのレジ前。弁当を持った客とレジ係がいる。"},
	{"899aae61-2377-44fe-800a-3a6238e93e18", "LR_DOCUMENT", "75ab2015087bb1daf8cb41fe334313eaf21d61bf31688bc5c337d9b1e811be56", "menu.webp", "efb6bae0ab47ddf6f2bb9725e6a0306bb3fd35245cdb88c2c092429958bd184e", "資料・グラフ：レストラン。メニュー表を読みながら注文する場面。", "ランチセットはパスタ、サラダ、ドリンク。980円。11時から14時まで。"},
}

type j5StillPrepared struct {
	j5Still
	id, key, url    string
	data            []byte
	provenance      []byte
	present, linked bool
}
type j5StillReceipt struct {
	ID       string `json:"id"`
	ImageURL string `json:"imageUrl"`
	SHA256   string `json:"sha256"`
}

func runBJTStills(mode, batch string, target bjtStillTarget, items []j5Still, out io.Writer) error {
	if mode != "check" && mode != "apply" && mode != "undo" {
		return errors.New("expected check, apply, or undo")
	}
	uri, root := os.Getenv("DATABASE_URL"), os.Getenv("MEDIA_BASE_PATH")
	if uri == "" || root == "" || !filepath.IsAbs(root) {
		return errors.New("require configured database and absolute media path")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 35*time.Second)
	defer cancel()
	db, err := pgxpool.New(ctx, uri)
	if err != nil {
		return errors.New("invalid BJT runtime database configuration")
	}
	defer db.Close()
	return operateBJTStills(ctx, db, root, mode, batch, target, items, out)
}

func operateBJTStills(ctx context.Context, db *pgxpool.Pool, root, mode, batch string, target bjtStillTarget, items []j5Still, out io.Writer) error {
	txOptions := pgx.TxOptions{IsoLevel: pgx.Serializable}
	if mode == "check" {
		txOptions.AccessMode = pgx.ReadOnly
	}
	tx, err := db.BeginTx(ctx, txOptions)
	if err != nil {
		return fmt.Errorf("open %s editorial transaction: %w", target.level, err)
	}
	defer tx.Rollback(ctx)
	suffix := ""
	if mode != "check" {
		if _, err = tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext('bjt-staging'))`); err != nil {
			return err
		}
		if _, err = tx.Exec(ctx, `SELECT pg_advisory_xact_lock(hashtext($1))`, batch); err != nil {
			return err
		}
		suffix = " FOR UPDATE OF q, s, t"
	}
	prepared := make([]j5StillPrepared, 0, len(items))
	dst := filepath.Join(root, "bjt-practice")
	for _, item := range items {
		data, err := bjtStillFiles.ReadFile(target.folder + "/" + item.file)
		if err != nil || fmt.Sprintf("%x", sha256.Sum256(data)) != item.imageSHA {
			return errors.New("J5 image digest mismatch")
		}
		if err = decodeMedia("webp_pipe", data); err != nil {
			return errors.New("cannot decode original J5 WebP")
		}
		id := uuid.NewSHA1(uuid.NameSpaceURL, []byte(batch+":"+item.questionID+":"+item.imageSHA)).String()
		x := j5StillPrepared{j5Still: item, id: id, key: "bjt-practice/" + id, url: "/api/media/" + id + "/stream", data: data}
		provenance := map[string]string{"source": "Original illustration created for Kiokoto; no stock media", "audience": "bjt_free_practice", "releaseBatch": batch, "questionId": item.questionID, "sourceSha256": item.sourceSHA}
		if (batch == j5VisualBatch && item.section == "LR_SITUATION") || ((batch == j4VisualBatch || batch == j3VisualBatch || batch == j2VisualBatch) && item.section != "LC_SCENE") {
			provenance["typeface"] = "Noto Sans CJK JP; SIL Open Font License 1.1; rasterized glyphs only"
		}
		x.provenance, _ = json.Marshal(provenance)
		var status, kind, slug, level string
		var image, alt *string
		var q bjtSourceQuestion
		q.ID = item.questionID
		query := `SELECT q.prompt,coalesce(q.scenario,''),s.code,t.type,t.slug,coalesce(t.level,''),q.status,q.image_url,q.image_alt
   FROM assessment.bjt_question q JOIN assessment.bjt_test_section s ON s.id=q.section_id
   JOIN assessment.bjt_mock_test t ON t.id=s.test_id
   WHERE q.id=$1 AND t.id=$2 AND t.status='published'` + suffix
		if err = tx.QueryRow(ctx, query, item.questionID, target.templateID).Scan(&q.Prompt, &q.Scenario, &q.Section, &kind, &slug, &level, &status, &image, &alt); err != nil {
			return fmt.Errorf("question unavailable: %s: %w", item.questionID, err)
		}
		if kind != "practice" || slug != target.slug || level != target.level || status != "published" || q.Section != item.section {
			return fmt.Errorf("expected published free %s practice target", target.level)
		}
		optQuery := "SELECT option_key,text,is_correct FROM assessment.bjt_question_option WHERE question_id=$1"
		if mode != "check" {
			optQuery += " FOR SHARE"
		}
		rows, err := tx.Query(ctx, optQuery, item.questionID)
		if err != nil {
			return err
		}
		for rows.Next() {
			var opt struct{ Key, Text string }
			var correct bool
			if err := rows.Scan(&opt.Key, &opt.Text, &correct); err != nil {
				rows.Close()
				return err
			}
			if correct {
				if q.CorrectKey != "" {
					rows.Close()
					return errors.New("multiple correct choices")
				}
				q.CorrectKey = opt.Key
			}
			q.Options = append(q.Options, opt)
		}
		rows.Close()
		if err = rows.Err(); err != nil {
			return err
		}
		digest, err := bjtSourceDigest(q)
		if err != nil || digest != item.sourceSHA {
			return fmt.Errorf("source content changed: %s", item.questionID)
		}
		x.linked = image != nil && *image == x.url && alt != nil && *alt == item.alt
		prior := image == nil && alt != nil && *alt == item.previousAlt
		if !x.linked && !prior {
			return fmt.Errorf("existing illustration or alt differs; refused %s", item.questionID)
		}
		var same bool
		var assetStatus, rights string
		lock := ""
		if mode != "check" {
			lock = " FOR UPDATE"
		}
		err = tx.QueryRow(ctx, `SELECT (object_key=$2 AND mime_type='image/webp' AND owner_user_id IS NULL AND
     byte_size=$3 AND checksum_sha256=$4 AND provider='kiokoto-editorial' AND license='Original Kiokoto artwork' AND provenance=$5::jsonb),
     status,rights_status FROM media.asset WHERE id=$1`+lock, x.id, x.key, len(data), item.imageSHA, x.provenance).Scan(&same, &assetStatus, &rights)
		switch {
		case err == nil:
			x.present = true
			expectedActive := assetStatus == "active" && rights == "cleared" && x.linked
			expectedUndone := assetStatus == "blocked" && rights == "blocked" && prior
			if !same || !(expectedActive || expectedUndone) {
				return fmt.Errorf("unexpected asset registry state: %s", item.questionID)
			}
		case errors.Is(err, pgx.ErrNoRows):
			if x.linked {
				return errors.New("question already points to an absent asset record")
			}
		default:
			return err
		}
		if info, e := os.Lstat(dst); e == nil {
			if !info.IsDir() {
				return errors.New("BJT media path is not a regular directory")
			}
			p := filepath.Join(dst, x.id)
			fileInfo, e := os.Lstat(p)
			if e == nil {
				if !fileInfo.Mode().IsRegular() || fileInfo.Size() != int64(len(data)) {
					return errors.New("invalid existing image file")
				}
				old, e := os.ReadFile(p)
				if e != nil || !bytes.Equal(old, data) {
					return errors.New("existing media bytes differ")
				}
			} else if !errors.Is(e, os.ErrNotExist) || x.linked {
				return errors.New("missing or unreadable bound image")
			}
		} else if !errors.Is(e, os.ErrNotExist) || x.linked {
			return errors.New("missing or unreadable media directory")
		}
		prepared = append(prepared, x)
	}
	changed := 0
	receipt := make([]j5StillReceipt, 0, len(prepared))
	for _, x := range prepared {
		receipt = append(receipt, j5StillReceipt{x.questionID, x.url, x.imageSHA})
		if mode == "apply" && !x.linked {
			if err = os.MkdirAll(dst, 0755); err != nil {
				return err
			}
			if err = publish(dst, x.id, x.data); err != nil {
				return err
			}
			if x.present {
				if _, err = tx.Exec(ctx, `UPDATE media.asset SET status='active',rights_status='cleared',updated_at=now() WHERE id=$1`, x.id); err != nil {
					return err
				}
			} else {
				if _, err = tx.Exec(ctx, `INSERT INTO media.asset(id,object_key,mime_type,byte_size,checksum_sha256,provider,license,provenance,status,rights_status,updated_at)
       VALUES($1,$2,'image/webp',$3,$4,'kiokoto-editorial','Original Kiokoto artwork',$5,'active','cleared',now())`, x.id, x.key, len(x.data), x.imageSHA, x.provenance); err != nil {
					return err
				}
			}
			tag, err := tx.Exec(ctx, `UPDATE assessment.bjt_question SET image_url=$2,image_alt=$3,updated_at=now()
       WHERE id=$1 AND image_url IS NULL AND image_alt=$4`, x.questionID, x.url, x.alt, x.previousAlt)
			if err != nil {
				return err
			}
			if tag.RowsAffected() != 1 {
				return fmt.Errorf("pending J5 image compare-and-set failed: %s", x.questionID)
			}
			changed++
		}
		if mode == "undo" && x.linked {
			tag, err := tx.Exec(ctx, `UPDATE assessment.bjt_question SET image_url=NULL,image_alt=$2,updated_at=now()
       WHERE id=$1 AND image_url=$3 AND image_alt=$4`, x.questionID, x.previousAlt, x.url, x.alt)
			if err != nil {
				return err
			}
			if tag.RowsAffected() != 1 {
				return fmt.Errorf("linked J5 image compare-and-set failed: %s", x.questionID)
			}
			if _, err = tx.Exec(ctx, `UPDATE media.asset SET status='blocked',rights_status='blocked',updated_at=now() WHERE id=$1`, x.id); err != nil {
				return err
			}
			changed++
		}
	}
	if err = tx.Commit(ctx); err != nil {
		return err
	}
	return json.NewEncoder(out).Encode(struct {
		Batch     string           `json:"batch"`
		Mode      string           `json:"mode"`
		Changed   int              `json:"changed"`
		Questions []j5StillReceipt `json:"questions"`
	}{batch, mode, changed, receipt})
}
