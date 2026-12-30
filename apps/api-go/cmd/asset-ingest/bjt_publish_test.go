package main

import (
	"bytes"
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"testing"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
	"github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest/internal/bjtbundle"
)

func TestBJTPublishValidationFirst(t *testing.T) {
	if mode := os.Getenv("BJT_TEST_PUBLISH_MODE"); mode != "" {
		flag.CommandLine = flag.NewFlagSet("asset-ingest", flag.ExitOnError)
		os.Args = []string{"asset-ingest", "-bjt-bundle", "missing", "-bjt-source", "missing", "-bjt-source-sha", strings.Repeat("a", 64), "-bjt-ingest", mode}
		if mode != "publish-dry-run" {
			os.Args = append(os.Args, "-bjt-backup", "/nonexistent/private/receipt")
		}
		main()
		return
	}
	for _, mode := range []string{"publish-dry-run", "publish", "publish-rollback"} {
		cmd := exec.Command(os.Args[0], "-test.run=^TestBJTPublishValidationFirst$")
		cmd.Env = append(os.Environ(), "DATABASE_URL=", "BJT_TEST_PUBLISH_MODE="+mode)
		want := "manifest.json"
		if mode == "publish-rollback" {
			want = "receipt"
		}
		if b, err := cmd.CombinedOutput(); err == nil || !bytes.Contains(b, []byte(want)) {
			t.Errorf("%s should reject missing input before DB, got %s", mode, b)
		}
	}
}

type publishDB struct {
	pgx.Tx
	environment string
	archived    string
	manifests   map[string]string
	anchors     map[string]*anchor
	assets      map[string]*binding
	links       map[string]*binding
	writes      int
	drift       string
	questions   []bjtbundle.Question
	outside     []string
	alts        map[string]*string
}

type scanRow func(...any) error

func (s scanRow) Scan(dst ...any) error { return s(dst...) }

// Integration tests exercise stored links. The in-memory fixtures have no
// separate assessment rows beyond the snapshot supplied by QueryRow.
type emptyQuestionLinks struct{ pgx.Rows }

func (emptyQuestionLinks) Next() bool { return false }
func (emptyQuestionLinks) Close()     {}
func (emptyQuestionLinks) Err() error { return nil }

func (db *publishDB) Query(_ context.Context, sql string, _ ...any) (pgx.Rows, error) {
	if !strings.Contains(sql, "link.mime,link.url") {
		return nil, fmt.Errorf("unexpected query: %s", sql)
	}
	return emptyQuestionLinks{}, nil
}

func (db *publishDB) QueryRow(_ context.Context, sql string, args ...any) pgx.Row {
	return scanRow(func(dst ...any) error {
		if strings.Contains(sql, "SELECT COALESCE(id=") {
			if db.assets[args[0].(string)] == nil {
				return pgx.ErrNoRows
			}
			return fmt.Errorf("unexpected duplicate stage")
		}
		if strings.Contains(sql, "current_database()") {
			*dst[0].(*string) = db.environment
			return nil
		}
		if strings.Contains(sql, "jsonb_object_agg(id::text,image_alt)") {
			got := map[string]*string{}
			for _, id := range args[0].([]string) {
				got[id] = db.alts[id]
			}
			*dst[0].(*map[string]*string) = got
			return nil
		}
		if strings.Contains(sql, "conflicting_links") {
			*dst[0].(*[]string) = db.outside
			return nil
		}
		if strings.Contains(sql, "jsonb_agg(snapshot)") {
			rows := append([]bjtbundle.Question(nil), db.questions...)
			for i, q := range rows {
				if b := db.links[q.ID+"image/webp"]; b != nil {
					rows[i].ImageURL = b.URL
				}
				if b := db.links[q.ID+"audio/mpeg"]; b != nil {
					rows[i].AudioURL = b.URL
				}
				if alt := db.alts[q.ID]; alt != nil {
					rows[i].Alt = *alt
				}
			}
			q := &rows[845]
			q.Options = append([]bjtbundle.Option(nil), q.Options...)
			switch db.drift {
			case "is_correct":
				q.Options[0].Correct = false
			case "options.key":
				q.Options[0].Key = "Z"
			case "text":
				q.Options[0].Text = "changed"
			case "audio_script":
				q.Script = &db.drift
			case "prompt":
				q.Prompt = "changed"
			case "test_slug":
				q.Test = "changed"
			case "section_code":
				q.Section = "changed"
			case "missing":
				rows = rows[:845]
			case "extra":
				rows = append(rows, bjtbundle.Question{ID: "other"})
			}
			*dst[0].(*[]bjtbundle.Question) = rows
			return nil
		}
		if strings.Contains(sql, "count(*)") {
			for id, b := range db.assets {
				if args[0] != db.manifests[id] {
					continue
				}
				*dst[0].(*int)++
				if b.Status == "active" {
					*dst[1].(*int)++
				}
			}
			return nil
		}
		b := db.assets[args[1].(string)]
		if b == nil || b.Question != args[0] || args[2] != stageFolder+"/"+b.Asset || args[3] != b.MIME {
			return pgx.ErrNoRows
		}
		*dst[4].(**anchor) = db.anchors[b.Asset]
		*dst[6].(*string) = "stage-batch"
		*dst[5].(*string) = "published"
		if b.Question == db.archived {
			*dst[5].(*string) = "archived"
		}
		*dst[0].(*string), *dst[1].(*string), *dst[2].(**string), *dst[3].(**string) = b.Status, b.Rights, b.License, b.URL
		return nil
	})
}
func (db *publishDB) Exec(_ context.Context, sql string, args ...any) (pgconn.CommandTag, error) {
	if sql == "LOCK TABLE assessment.bjt_question IN SHARE MODE NOWAIT" {
		return pgconn.NewCommandTag("LOCK TABLE"), nil
	}
	db.writes++
	id := args[0].(string)
	if strings.Contains(sql, "INSERT INTO media.asset") {
		var meta struct{ Question string }
		db.manifests[id] = args[7].(anchor).Manifest
		if err := json.Unmarshal(args[6].(json.RawMessage), &meta); err != nil {
			return pgconn.CommandTag{}, err
		}
		b := *db.links[meta.Question+args[2].(string)]
		b.Asset, b.Status, b.Rights, b.License = id, "blocked", "pending_review", nil
		db.assets[id] = &b
	} else if strings.Contains(sql, "SET image_alt") {
		if db.alts[id] != args[2].(*string) && (db.alts[id] == nil || args[2].(*string) == nil || *db.alts[id] != *args[2].(*string)) {
			return pgconn.NewCommandTag("UPDATE 0"), nil
		}
		db.alts[id] = args[1].(*string)
	} else if strings.Contains(sql, "media.asset") {
		a := args[4].(anchor)
		db.anchors[id] = &a
		b := db.assets[id]
		b.Status, b.Rights, b.License = args[1].(string), args[2].(string), args[3].(*string)
	} else {
		mime := "image/webp"
		if strings.Contains(sql, "audio_url") {
			mime = "audio/mpeg"
		}
		db.links[id+mime].URL = args[1].(*string)
	}
	return pgconn.NewCommandTag("UPDATE 1"), nil
}

func stagedFixture(t *testing.T, prior string) (string, string, bjtbundle.Plan, *publishDB) {
	t.Helper()
	return stagedWithPrior(t, prior, 5)
}

func stagedWithPrior(t *testing.T, prior string, kept int) (string, string, bjtbundle.Plan, *publishDB) {
	t.Helper()
	dir := t.TempDir()
	path := filepath.Join(dir, "publication.json")
	p := bjtbundle.Plan{Complete: true, ManifestSHA: digest([]byte("{}")), SourceSHA: "export", Evidence: bjtbundle.Evidence{SidecarSHA: "sha", SidecarRows: 504, VerifiedAudio: 504, VerifiedImages: 600}}
	db := &publishDB{manifests: map[string]string{}, anchors: map[string]*anchor{}, assets: map[string]*binding{}, links: map[string]*binding{}, alts: map[string]*string{}}
	for i := 0; i < 846; i++ {
		p.QuestionIDs = append(p.QuestionIDs, fmt.Sprint(i))
		p.Questions = append(p.Questions, bjtbundle.Question{ID: fmt.Sprint(i), Options: []bjtbundle.Option{{Key: "A", Correct: true}}})
	}

	p.Sections = map[string]bjtbundle.Counts{"LC_SCENE": {Audio: 504, Images: 600, PriorImages: kept}}
	for i := 0; i < 1104; i++ {
		x := bjtbundle.Item{ID: fmt.Sprintf("asset%d", i), QuestionID: p.QuestionIDs[i%600], MIME: "image/webp", SHA256: "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", Bytes: 3}
		if i < 504 {
			x.MIME, x.Provider = "audio/mpeg", "ElevenLabs"
		}
		b := &binding{Asset: x.ID, Question: x.QuestionID, MIME: x.MIME, Status: "blocked", Rights: "pending_review"}
		if i >= 504 && i < 504+kept {
			p.Questions[i%600].ImageURL = &prior
			continue
		}
		if i >= 504+kept && i < 654+kept {
			x.Alt = fmt.Sprint("alt ", i)
		}
		if i == 1 {
			empty := ""
			b.URL = &empty
			p.Questions[1].AudioURL = &empty
		}
		db.manifests[x.ID] = p.ManifestSHA
		db.assets[x.ID], db.links[x.QuestionID+x.MIME] = b, b
		if err := os.WriteFile(filepath.Join(dir, x.ID), []byte("abc"), 0600); err != nil {
			t.Fatal(err)
		}
		p.Items = append(p.Items, x)
	}
	db.questions = p.Questions
	return dir, path, p, db
}

func TestBJTPublishReplay(t *testing.T) {
	prior := "/prior"
	dir, path, p, db := stagedFixture(t, prior)
	run := func(mode string, want int, fail bool) {
		t.Helper()
		n := publishCounts{}
		db.writes = 0
		got, err := bindBundle(context.Background(), db, dir, path, mode, p, &n)
		if (err != nil) != fail || got != want || db.writes != want {
			t.Fatalf("%s changed %d, writes %d, err %v, want %d fail %t", mode, got, db.writes, err, want, fail)
		}
		if !fail && (want != 0 || mode == "publish-dry-run") && (n.Assets != 1099 || n.AudioURLs != 504 || n.ImageURLs != 595 || n.Alts != 150) {
			t.Fatalf("%s counts %+v", mode, n)
		}
	}
	run("publish-rollback", 0, true)
	run("publish-dry-run", 0, false)
	if _, err := os.Stat(path); !os.IsNotExist(err) {
		t.Fatal("dry run created receipt")
	}
	p.LCMismatches = 289
	run("publish", 0, true)
	p.LCMismatches = 0
	p.VerifiedImages = 599
	run("publish", 0, true)
	p.VerifiedImages = 600
	p.VerifiedAudio = 0
	run("publish", 0, true)
	p.VerifiedAudio = 504
	original := p.Items[0]
	p.Items[0] = p.Items[1]
	run("publish", 0, true)
	p.Items[0] = original
	run("publish", 2348, false)
	if *db.assets["asset0"].License != "ElevenLabs commercial" || *db.assets["asset509"].License != "original-generated" || *db.assets["asset0"].URL != "/api/media/asset0/stream" {
		t.Fatal("wrong license or stream URL")
	}
	if db.assets["asset504"] != nil || *p.Questions[504].ImageURL != prior || db.alts["509"] == nil || *db.alts["509"] != "alt 509" || db.alts["100"] != nil {
		t.Fatal("legacy link was staged or manifest alt text was not written")
	}
	run("publish", 0, false)
	p.ManifestSHA = "wrong"
	run("publish-rollback", 0, true)
	p.ManifestSHA = digest([]byte("{}"))
	db.assets["asset0"].Rights = "blocked"
	run("publish-rollback", 2348, false)
	run("publish-rollback", 0, false)
	run("publish", 0, true)
	if db.assets["asset1"].URL == nil || *db.assets["asset1"].URL != "" || db.assets["asset0"].URL != nil || *p.Questions[504].ImageURL != prior || !db.assets["asset0"].staged() || db.alts["509"] != nil {
		t.Fatal("failed to restore original URLs, alt text or asset state")
	}
	if err := os.WriteFile(path, []byte("{}"), 0600); err != nil {
		t.Fatal(err)
	}
	run("publish-rollback", 0, true)
}

func TestBJTP1_1Database(t *testing.T) {
	dir, path, p, db := stagedFixture(t, "/prior")
	for _, field := range []string{"is_correct", "audio_script", "options.key", "text", "test_slug", "section_code", "prompt", "missing", "extra"} {
		db.drift = field
		for _, mode := range []string{"publish-dry-run", "publish"} {
			if _, err := bindBundle(context.Background(), db, dir, path, mode, p, &publishCounts{}); err == nil || !strings.Contains(err.Error(), field) || db.writes != 0 {
				t.Fatalf("%s drift %s: writes=%d err=%v", mode, field, db.writes, err)
			}
		}
	}
}

func TestBJTP1_6Overlap(t *testing.T) {
	dir, path, p, db := stagedFixture(t, "/prior")
	run := func(mode string, plan bjtbundle.Plan, receipt string, fail bool) {
		t.Helper()
		db.writes = 0
		_, err := bindBundle(context.Background(), db, dir, receipt, mode, plan, &publishCounts{})
		if (err != nil) != fail || fail && db.writes != 0 {
			t.Fatalf("%s %s err=%v writes=%d want failure=%t", mode, plan.ManifestSHA, err, db.writes, fail)
		}
	}
	run("publish-dry-run", p, path, false)
	for _, url := range []string{"", "/admin"} {
		db.assets["asset0"].URL = &url
		run("publish", p, path, true)
	}
	db.assets["asset0"].URL = nil
	db.outside = []string{"outside"}
	run("publish", p, path, true)
	db.outside = nil
	run("publish", p, path, false)
	// A whitespace change in the manifest changes all staged IDs, but not question URLs.
	y := p
	y.ManifestSHA = digest([]byte("{} "))
	y.Items = append([]bjtbundle.Item(nil), p.Items...)
	for i, x := range y.Items {
		y.Items[i].Path = x.ID
		y.Items[i].ID = uuid.NewSHA1(uuid.NameSpaceURL, []byte("bjt-staging:"+y.ManifestSHA+":"+x.ID)).String()
		y.Items[i].Provenance = json.RawMessage(fmt.Sprintf(`{"question":%q}`, x.QuestionID))
	}
	if changed, err := stageFiles(context.Background(), db, dir, dir, path+".stageY", "apply", y); err != nil || changed != 1099 {
		t.Fatalf("stage Y=%d,%v", changed, err)
	}
	run("publish", y, path+".y", true)
	run("publish", p, path, false)
	run("publish-rollback", p, path, false)
}

func TestBJTP1_2Receipt(t *testing.T) {
	dir, path, p, db := stagedFixture(t, "/one")
	otherDir, otherPath, other, db2 := stagedFixture(t, "/two")
	for _, x := range []struct {
		dir, path string
		p         bjtbundle.Plan
		db        *publishDB
	}{{dir, path, p, db}, {otherDir, otherPath, other, db2}} {
		if _, err := bindBundle(context.Background(), x.db, x.dir, x.path, "publish", x.p, &publishCounts{}); err != nil {
			t.Fatal(err)
		}
	}
	rollback := func(receipt string, fail bool) {
		t.Helper()
		db.writes = 0
		_, err := bindBundle(context.Background(), db, dir, receipt, "publish-rollback", p, &publishCounts{})
		if (err != nil) != fail || fail && db.writes != 0 {
			t.Fatalf("rollback(%s) err=%v writes=%d want failure=%t", receipt, err, db.writes, fail)
		}
	}
	rollback(otherPath, true)
	db.environment = "other"
	rollback(path, true)
	db.environment = ""
	raw, err := os.ReadFile(path)
	var saved struct{ Snapshot publicationReceipt }
	if err != nil || json.Unmarshal(raw, &saved) != nil {
		t.Fatal("receipt unavailable")
	}
	foreign := "/another-environment"
	saved.Snapshot.Before[504].URL = &foreign
	data, err := saved.Snapshot.encode()
	if err != nil || os.WriteFile(path+".forged", data, 0600) != nil {
		t.Fatal("cannot re-encode receipt")
	}
	rollback(path+".forged", true)
	rollback(path, false)
	rollback(path+".forged", true)
	rollback(path, false)
}

func TestBJTP1_7MissingBundle(t *testing.T) {
	dir, path, p, db := stagedFixture(t, "/prior")
	if _, err := bindBundle(context.Background(), db, dir, path, "publish", p, &publishCounts{}); err != nil {
		t.Fatal(err)
	}
	restore, err := restorePlan(path, "publish-rollback")
	if err != nil {
		t.Fatal(err)
	}
	db.archived = "0"
	missing := filepath.Join(dir, "missing")
	db.writes = 0
	b := db.assets["asset0"]
	orig := b.URL
	foreign := "/admin"
	b.URL = &foreign
	if _, err = bindBundle(context.Background(), db, missing, path, "publish-rollback", restore, &publishCounts{}); err == nil || db.writes != 0 {
		t.Fatalf("rollback(foreign URL) err=%v writes=%d", err, db.writes)
	}
	b.URL = orig
	db.assets["asset1"].Rights = "blocked"
	var n publishCounts
	if _, err = bindBundle(context.Background(), db, missing, path, "publish-rollback", restore, &n); err != nil || !b.staged() || b.URL != nil || len(n.Archived) == 0 {
		t.Fatalf("rollback(archived) err=%v counts=%+v", err, n)
	}
	stage := new(testRegistry)
	single := bjtbundle.Plan{Items: []bjtbundle.Item{p.Items[0]}}
	single.Items[0].Path = p.Items[0].ID
	receipt := path + ".stage"
	if _, err = stageFiles(context.Background(), stage, dir, filepath.Join(dir, "stage"), receipt, "apply", single); err != nil {
		t.Fatal(err)
	}
	recovery, err := restorePlan(receipt, "undo")
	if err != nil {
		t.Fatal(err)
	}
	if changed, err := stageFiles(context.Background(), stage, missing, missing, receipt, "undo", recovery); err != nil || changed != 1 {
		t.Fatalf("undo(missing bundle)=%d,%v", changed, err)
	}
}
