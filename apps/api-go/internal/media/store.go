// Package media provides media asset storage and retrieval.
package media

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgconn"
)

// bjtPracticePrefix is reserved for editorial media explicitly intended for
// public, free practice. Never use it for official exam or learner-owned media.
const bjtPracticePrefix = "bjt-practice/"

const BJTPracticeVoiceLicense = "CC BY 3.0"
const BJTPracticeVoiceLicenseURL = "https://creativecommons.org/licenses/by/3.0/"

// Asset represents a stored media asset's metadata.
type Asset struct {
	ID               string    `json:"id"`
	ContentType      string    `json:"contentType"`
	SizeBytes        int64     `json:"sizeBytes"`
	StorageKey       string    `json:"-"`
	OriginalFilename string    `json:"-"`
	UploadedBy       *string   `json:"-"`
	Revocable        bool      `json:"-"`
	EditorialCredit  string    `json:"-"`
	CreatedAt        time.Time `json:"createdAt"`
}

// IsPublicBJTPractice reports whether the asset belongs to the reserved
// namespace. GetAsset has already checked its public eligibility.
func (a *Asset) IsPublicBJTPractice() bool {
	return strings.HasPrefix(a.StorageKey, bjtPracticePrefix)
}

func (a *Asset) IsBJTStaging() bool { return strings.HasPrefix(a.StorageKey, "bjt-staging/") }

type assetDB interface {
	QueryRow(context.Context, string, ...any) pgx.Row
	Exec(context.Context, string, ...any) (pgconn.CommandTag, error)
}

// Store manages media asset metadata in PostgreSQL.
type Store struct {
	db assetDB
}

// NewStore creates a new media Store backed by the given pool.
func NewStore(db assetDB) *Store {
	return &Store{db: db}
}

// CreateAsset inserts a new media.asset row and returns its UUID.
func (s *Store) CreateAsset(ctx context.Context, contentType string, sizeBytes int64, storageKey string) (string, error) {
	var id string
	err := s.db.QueryRow(ctx,
		`INSERT INTO media.asset (object_key, mime_type, byte_size, updated_at)
		 VALUES ($1, $2, $3, now())
		 RETURNING id`,
		storageKey, contentType, sizeBytes,
	).Scan(&id)
	if err != nil {
		return "", fmt.Errorf("media: insert asset: %w", err)
	}
	return id, nil
}

// CreateAssetWithMetadata inserts a new media.asset row with full metadata and returns its UUID.
func (s *Store) CreateAssetWithMetadata(ctx context.Context, contentType string, sizeBytes int64, originalFilename string, uploadedBy string) (string, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()

	var id string
	var uploadedByVal *string
	if uploadedBy != "" {
		uploadedByVal = &uploadedBy
	}
	// Insert with a placeholder object_key; after getting the DB-generated id,
	// update object_key to match id so blob storage key == asset id.
	err := s.db.QueryRow(ctx,
		`INSERT INTO media.asset (object_key, mime_type, byte_size, owner_user_id, updated_at)
		 VALUES (gen_random_uuid()::text, $1, $2, $3, now())
		 RETURNING id`,
		contentType, sizeBytes, uploadedByVal,
	).Scan(&id)
	if err != nil {
		return "", fmt.Errorf("media: insert asset with metadata: %w", err)
	}
	// Set object_key = id so the blob writer key matches GetAsset lookup.
	_, err = s.db.Exec(ctx, `UPDATE media.asset SET object_key = $1 WHERE id = $1`, id)
	if err != nil {
		return "", fmt.Errorf("media: set object_key to id: %w", err)
	}
	if err != nil {
		return "", fmt.Errorf("media: insert asset with metadata: %w", err)
	}
	return id, nil
}

// GetAsset retrieves a media asset by ID. Returns nil, nil if not found.
func (s *Store) GetAsset(ctx context.Context, id string) (*Asset, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	a := &Asset{}
	var status, rights, license string
	err := s.db.QueryRow(ctx,
		`SELECT id, mime_type, byte_size, object_key, owner_user_id, created_at,
		 (COALESCE(provenance->>'flashcardPendingRights','false') = 'true' OR
		 EXISTS (SELECT 1 FROM learning.card_media_link WHERE asset_id=media.asset.id AND role='primary_image')),
		 CASE WHEN object_key LIKE $2 AND mime_type = 'audio/mpeg'
		      THEN COALESCE(BTRIM(provenance->>'attribution'), '') ELSE '' END,status,rights_status,COALESCE(license,'')
		 FROM media.asset
		 WHERE id = $1 AND status = 'active'
		 AND (object_key NOT LIKE 'bjt-staging/%' OR (rights_status='cleared' AND owner_user_id IS NULL))
		 AND (object_key NOT LIKE $2 OR
		   (rights_status = 'cleared' AND owner_user_id IS NULL
		    AND (mime_type IN ('video/mp4', 'text/vtt', 'image/webp') OR
		      (mime_type = 'audio/mpeg' AND BTRIM(license) = $3
		       AND jsonb_typeof(provenance->'attribution') = 'string'
		       AND CHAR_LENGTH(BTRIM(provenance->>'attribution')) BETWEEN 1 AND 500))
		    AND provenance->>'audience' = 'bjt_free_practice'
		    AND NULLIF(BTRIM(license), '') IS NOT NULL
		    AND NULLIF(BTRIM(provenance->>'source'), '') IS NOT NULL))
		 AND (rights_status='cleared' OR
		 (COALESCE(provenance->>'flashcardPendingRights','false') <> 'true' AND NOT EXISTS
		 (SELECT 1 FROM learning.card_media_link WHERE asset_id=media.asset.id AND role='primary_image')))`,
		id, bjtPracticePrefix+"%", BJTPracticeVoiceLicense,
	).Scan(&a.ID, &a.ContentType, &a.SizeBytes, &a.StorageKey, &a.UploadedBy, &a.CreatedAt, &a.Revocable, &a.EditorialCredit, &status, &rights, &license)
	if err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, nil
		}
		return nil, fmt.Errorf("media: get asset: %w", err)
	}
	// Apply after every SQL eligibility branch, including the flashcard fallback.
	if a.IsBJTStaging() {
		licensed := a.ContentType == "audio/mpeg" && license == "ElevenLabs commercial" || a.ContentType == "image/webp" && license == "original-generated"
		if status != "active" || rights != "cleared" || !licensed || a.UploadedBy != nil {
			return nil, nil
		}
	}
	if a.IsPublicBJTPractice() && a.ContentType == "audio/mpeg" {
		// PostgreSQL BTRIM only covers ordinary spaces. Apply the same
		// Unicode whitespace rule for both streaming and learner credit.
		a.EditorialCredit = strings.TrimSpace(a.EditorialCredit)
		if a.EditorialCredit == "" {
			return nil, nil
		}
	}
	return a, nil
}

// UpdateAssetSize updates the size_bytes column for an asset.
func (s *Store) UpdateAssetSize(ctx context.Context, id string, sizeBytes int64) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	_, err := s.db.Exec(ctx, `UPDATE media.asset SET byte_size = $1, updated_at = now() WHERE id = $2`, sizeBytes, id)
	if err != nil {
		return fmt.Errorf("media: update asset size: %w", err)
	}
	return nil
}

// DeleteAsset removes a media asset row by ID. Used for cleanup on upload failure.
func (s *Store) DeleteAsset(ctx context.Context, id string) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()

	_, err := s.db.Exec(ctx, `DELETE FROM media.asset WHERE id = $1`, id)
	if err != nil {
		return fmt.Errorf("media: delete asset: %w", err)
	}
	return nil
}

// LearnerBJTURL accepts only the exact stream paths emitted by our binders.
// Match the original bytes, including case and whitespace, without URL decoding.
func LearnerBJTURL(raw *string) *string {
	if raw != nil {
		id, err := uuid.Parse(strings.TrimSuffix(strings.TrimPrefix(*raw, "/api/media/"), "/stream"))
		if err == nil && id != uuid.Nil && *raw == "/api/media/"+id.String()+"/stream" {
			return raw
		}
	}
	return nil
}
