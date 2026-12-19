// Package flashcarddeck provides access to flashcard deck CRUD, generation, sharing, and cloning.
package flashcarddeck

import (
	"context"
	"crypto/rand"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"net/url"
	"strings"
	"time"

	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/imagesearch"
)

// ErrNotFound is returned when a requested deck does not exist.
var ErrNotFound = errors.New("flashcarddeck: not found")

// ErrNotOwner is returned when the authenticated user does not own the deck.
var ErrNotOwner = errors.New("flashcarddeck: not owner")

// ErrInvalidInput is returned when client-supplied identifiers or fields fail validation.
var ErrInvalidInput = errors.New("flashcarddeck: invalid input")

// ErrNoMatches is returned when generation filters match no canonical content.
var ErrNoMatches = errors.New("flashcarddeck: no content matches generation filters")

// Deck represents a flashcard deck with metadata.
type Deck struct {
	ID            string  `json:"id"`
	UserID        *string `json:"ownerUserId"`
	AuthorID      *string `json:"authorId,omitempty"`
	Name          string  `json:"titleVi"`
	TitleJa       *string `json:"titleJa"`
	Description   *string `json:"descriptionVi"`
	DescriptionJa *string `json:"descriptionJa"`
	Direction     string  `json:"direction,omitempty"`
	ClientDeckKey *string `json:"clientDeckKey,omitempty"`
	Visibility    string  `json:"visibility"`
	Status        string  `json:"status"`
	CardCount     int     `json:"cardCount"`
	// DueCount and MasteredCount are this learner's progress on the deck's
	// active cards (report #70). A card counts as mastered once its review
	// interval reaches MasteredIntervalDays.
	DueCount      int       `json:"dueCount"`
	MasteredCount int       `json:"masteredCount"`
	Count         deckCount `json:"_count"`
	ShareToken    *string   `json:"shareToken,omitempty"`
	CreatedAt     time.Time `json:"createdAt"`
	UpdatedAt     time.Time `json:"updatedAt"`
}

// MasteredIntervalDays is the review interval from which a card counts as
// known well in the deck library.
const MasteredIntervalDays = 21

type deckCount struct {
	Cards int `json:"cards"`
}

type DeckDetail struct {
	Deck
	Cards []DeckDetailCard `json:"cards"`
}

type DeckDetailCard struct {
	ID       string       `json:"id"`
	Position int          `json:"position"`
	Card     DeckCardData `json:"card"`
}

type SharedDeckPreview struct {
	AuthorID      *string                 `json:"authorId,omitempty"`
	TitleVi       string                  `json:"titleVi"`
	TitleJa       *string                 `json:"titleJa"`
	DescriptionVi *string                 `json:"descriptionVi"`
	DescriptionJa *string                 `json:"descriptionJa"`
	CardCount     int                     `json:"cardCount"`
	CloneCount    int                     `json:"cloneCount"`
	SampleCards   []SharedDeckPreviewCard `json:"sampleCards"`
}

type SharedDeckPreviewCard struct {
	ID        string  `json:"id"`
	FrontText string  `json:"frontText"`
	Reading   *string `json:"reading"`
}

type DeckCardData struct {
	ID           string         `json:"id"`
	FrontText    string         `json:"frontText"`
	BackText     string         `json:"backText"`
	Reading      *string        `json:"reading"`
	Note         *string        `json:"note,omitempty"`
	SourceID     string         `json:"sourceId"`
	SourceType   string         `json:"sourceType"`
	PrimaryImage *DeckCardImage `json:"primaryImage"`
}

type DeckCardImage struct {
	AssetID    string  `json:"assetId"`
	MimeType   string  `json:"mimeType"`
	ReadURL    *string `json:"readUrl"`
	Provider   string  `json:"provider,omitempty"`
	SourceURL  string  `json:"sourceUrl,omitempty"`
	Author     string  `json:"author,omitempty"`
	AuthorURL  string  `json:"authorUrl,omitempty"`
	License    string  `json:"license,omitempty"`
	LicenseURL string  `json:"licenseUrl,omitempty"`
}

type selectedImageProvenance struct {
	Provider   string `json:"provider"`
	Delivery   string `json:"delivery"`
	ImageURL   string `json:"imageUrl"`
	SourceURL  string `json:"sourceUrl"`
	Author     string `json:"author"`
	AuthorURL  string `json:"authorUrl"`
	License    string `json:"license"`
	LicenseURL string `json:"licenseUrl"`
}

func imageURLAllowed(raw string, hosts ...string) bool {
	if raw == "" || len(raw) > 4096 {
		return false
	}
	u, err := url.Parse(raw)
	if err != nil || u.Scheme != "https" || u.User != nil || u.Opaque != "" || u.Fragment != "" || u.Port() != "" {
		return false
	}
	for _, host := range hosts {
		if u.Host == host {
			return true
		}
	}
	return false
}

// PopulateSelectedImage validates provider provenance and fills its display metadata.
func PopulateSelectedImage(image *DeckCardImage, provider string, raw []byte) {
	var p selectedImageProvenance
	if json.Unmarshal(raw, &p) != nil || p.Provider != provider || strings.TrimSpace(p.Author) == "" || len(p.Author) > 512 {
		return
	}
	switch provider {
	case "unsplash":
		if p.Delivery != "hotlink" || p.License != "Unsplash License" || !imageURLAllowed(p.ImageURL, "images.unsplash.com") || !imageURLAllowed(p.SourceURL, "unsplash.com") || !imageURLAllowed(p.AuthorURL, "unsplash.com") || (p.LicenseURL != "" && !imageURLAllowed(p.LicenseURL, "unsplash.com")) {
			return
		}
		image.ReadURL = &p.ImageURL
	case "pixabay":
		if p.Delivery != "rehosted" || p.License != "Pixabay Content License" || !imageURLAllowed(p.ImageURL, "pixabay.com", "cdn.pixabay.com") || !imageURLAllowed(p.SourceURL, "pixabay.com") || (p.AuthorURL != "" && !imageURLAllowed(p.AuthorURL, "pixabay.com")) || (p.LicenseURL != "" && !imageURLAllowed(p.LicenseURL, "pixabay.com")) {
			return
		}
	case "pexels":
		if p.Delivery != "rehosted" || p.License != "Pexels License" || !imageURLAllowed(p.ImageURL, "images.pexels.com") || !imageURLAllowed(p.SourceURL, "www.pexels.com") || (p.AuthorURL != "" && !imageURLAllowed(p.AuthorURL, "www.pexels.com")) || (p.LicenseURL != "" && !imageURLAllowed(p.LicenseURL, "www.pexels.com")) {
			return
		}
	case "wikimedia":
		if p.Delivery != "rehosted" || !imagesearch.LicenseAllowed(p.License, p.LicenseURL) || !imageURLAllowed(p.LicenseURL, "creativecommons.org") || !imageURLAllowed(p.ImageURL, "upload.wikimedia.org", "thumb.wikimedia.org") || !imageURLAllowed(p.SourceURL, "commons.wikimedia.org") || (p.AuthorURL != "" && !imageURLAllowed(p.AuthorURL, "commons.wikimedia.org")) {
			return
		}
	default:
		return
	}
	image.Provider, image.SourceURL, image.Author, image.AuthorURL, image.License, image.LicenseURL = p.Provider, p.SourceURL, p.Author, p.AuthorURL, p.License, p.LicenseURL
}

// CreateDeckInput contains validated fields for creating a new deck.
type CreateDeckInput struct {
	UserID      string          `json:"userId"`
	Name        string          `json:"name"`
	TitleJa     *string         `json:"titleJa,omitempty"`
	Description *string         `json:"description,omitempty"`
	Visibility  string          `json:"visibility,omitempty"`
	Cards       []DeckCardInput `json:"cards,omitempty"`
}

type DeckCardInput struct {
	DeckCardID          string  `json:"deckCardId,omitempty"`
	CardID              string  `json:"cardId,omitempty"`
	FrontText           string  `json:"frontText"`
	BackText            string  `json:"backText"`
	Reading             *string `json:"reading,omitempty"`
	Note                *string `json:"note,omitempty"`
	ImageURL            string  `json:"imageUrl,omitempty"`
	PrimaryImageAssetID *string `json:"primaryImageAssetId,omitempty"`
	RemovePrimaryImage  bool    `json:"removePrimaryImage,omitempty"`
	retainedImage       bool
	// existingDeckCardID is the existing learning.deck_card.id matched during UpdateDeck.
	// Never set from a request directly; only assigned after ownership verification.
	existingDeckCardID string
	// forkedFrom is the card this one was copied from during an edit; the
	// learner's review progress carries over. Never set from a request.
	forkedFrom       string
	validatedForDeck bool
	revivingDeckCard bool
}

// UpdateDeckInput contains validated fields for updating an existing deck.
type UpdateDeckInput struct {
	Name        *string          `json:"name,omitempty"`
	TitleJa     *string          `json:"titleJa,omitempty"`
	Description *string          `json:"description,omitempty"`
	Visibility  *string          `json:"visibility,omitempty"`
	Cards       *[]DeckCardInput `json:"cards,omitempty"`
}

// GenerateDeckInput contains filters for auto-generating a deck from dictionary content.
type GenerateDeckInput struct {
	UserID      string   `json:"userId"`
	Name        string   `json:"name"`
	SourceTypes []string `json:"sourceTypes"`
	Levels      []string `json:"levels"`
	Limit       int      `json:"limit"`
	Direction   string   `json:"direction"`
}

// PreviewCountResult is the response for POST /api/flashcards/decks/generate/preview.
type PreviewCountResult struct {
	AvailableCount int `json:"availableCount"`
}

// SuggestCardsInput contains filters for suggesting cards for manual composition.
type SuggestCardsInput struct {
	UserID      string   `json:"userId"`
	Query       string   `json:"query"`
	SourceTypes []string `json:"sourceTypes"`
	Limit       int      `json:"limit"`
}

// SuggestedCard is one card suggestion result.
type SuggestedCard struct {
	VariantID  string  `json:"variantId"`
	SourceType string  `json:"sourceType"`
	SourceID   string  `json:"sourceId"`
	FrontText  string  `json:"frontText"`
	BackText   string  `json:"backText"`
	Reading    *string `json:"reading,omitempty"`
}

// CreateCardFromContentInput creates a single card from a dictionary/content entry.
type CreateCardFromContentInput struct {
	UserID     string  `json:"userId"`
	DeckID     string  `json:"deckId"`
	SourceType string  `json:"sourceType"`
	SourceID   string  `json:"sourceId"`
	FrontText  string  `json:"frontText"`
	BackText   string  `json:"backText"`
	Reading    *string `json:"reading,omitempty"`
}

// Store provides read/write access to learning.deck, learning.deck_card, and learning.flashcard_variant.
type Store struct {
	db *pgxpool.Pool
}

// NewStore creates a flashcard deck store backed by the given pool.
func NewStore(db *pgxpool.Pool) *Store {
	return &Store{db: db}
}

// redactForeignDeck removes owner-only capabilities from decks the viewer does
// not own: the share token is a bearer credential for clone/preview and the
// private client key is scoped to the owner.
func redactForeignDeck(viewerID string, d *Deck) {
	if d.UserID != nil && *d.UserID == viewerID {
		return
	}
	d.ShareToken = nil
	d.UserID = nil
	d.ClientDeckKey = nil
}

// ListDecks returns paginated decks owned by or visible to the user.
func (s *Store) ListDecks(ctx context.Context, userID string, limit int) ([]Deck, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	if limit <= 0 || limit > 200 {
		limit = 80
	}
	const q = `SELECT d.id, d.owner_user_id::text, d.title_vi, d.title_ja, d.description_vi, d.description_ja, d.direction, d.client_deck_key, d.visibility, d.status, d.share_token, d.created_at, d.updated_at,
		(SELECT COUNT(*) FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND fv.status = 'active') as card_count,
		p.moderation_id::text,
		prog.due_count, prog.mastered_count
	FROM learning.deck d LEFT JOIN profile.user_profile p ON p.id=d.owner_user_id
	LEFT JOIN LATERAL (
		SELECT COUNT(*) FILTER (WHERE uf.due_at <= NOW()) AS due_count,
		       COUNT(*) FILTER (WHERE uf.interval_days >= $3) AS mastered_count
		FROM learning.deck_card dc
		JOIN learning.flashcard_variant fv ON fv.id = dc.card_id AND fv.status = 'active'
		JOIN learning.user_flashcard uf ON uf.card_id = dc.card_id AND uf.user_id = $1
		WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL
	) prog ON true
	WHERE d.status != 'archived' AND (d.owner_user_id = $1 OR (d.visibility = 'public' AND d.status = 'active'))
	AND NOT EXISTS (SELECT 1 FROM ops.deck_author_block b WHERE b.blocker_user_id=$1 AND b.blocked_user_id=d.owner_user_id)
	ORDER BY (d.owner_user_id = $1) DESC, d.updated_at DESC
	LIMIT $2`
	rows, err := s.db.Query(ctx, q, userID, limit, MasteredIntervalDays)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: list decks: %w", err)
	}
	defer rows.Close()
	var decks []Deck
	for rows.Next() {
		var d Deck
		if err := rows.Scan(&d.ID, &d.UserID, &d.Name, &d.TitleJa, &d.Description, &d.DescriptionJa, &d.Direction, &d.ClientDeckKey, &d.Visibility, &d.Status, &d.ShareToken, &d.CreatedAt, &d.UpdatedAt, &d.CardCount, &d.AuthorID, &d.DueCount, &d.MasteredCount); err != nil {
			return nil, fmt.Errorf("flashcarddeck: scan deck: %w", err)
		}
		d.Count.Cards = d.CardCount
		redactForeignDeck(userID, &d)
		decks = append(decks, d)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcarddeck: iterate decks: %w", err)
	}
	if decks == nil {
		decks = []Deck{}
	}
	return decks, nil
}

func (s *Store) GetDeck(ctx context.Context, userID, deckID string) (*DeckDetail, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	// A deck can become private and change its cards in a single commit.
	tx, err := s.db.BeginTx(ctx, pgx.TxOptions{IsoLevel: pgx.RepeatableRead, AccessMode: pgx.ReadOnly})
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin deck read: %w", err)
	}
	defer tx.Rollback(ctx)
	const deckQ = `SELECT d.id,d.owner_user_id::text,d.title_vi,d.title_ja,d.description_vi,d.description_ja,d.direction,d.client_deck_key,d.visibility,d.status,d.share_token,d.created_at,d.updated_at,
		(SELECT COUNT(*) FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id=dc.card_id WHERE dc.deck_id=d.id AND dc.deleted_at IS NULL AND fv.status='active'),
		p.moderation_id::text
		FROM learning.deck d LEFT JOIN profile.user_profile p ON p.id=d.owner_user_id WHERE d.id=$1 AND d.status!='archived'
		AND (d.owner_user_id=$2 OR (d.visibility='public' AND d.status='active'))
		AND NOT EXISTS (SELECT 1 FROM ops.deck_author_block b WHERE b.blocker_user_id=$2 AND b.blocked_user_id=d.owner_user_id)`
	detail := &DeckDetail{}
	if err := tx.QueryRow(ctx, deckQ, deckID, userID).Scan(&detail.ID, &detail.UserID, &detail.Name, &detail.TitleJa, &detail.Description, &detail.DescriptionJa, &detail.Direction, &detail.ClientDeckKey, &detail.Visibility, &detail.Status, &detail.ShareToken, &detail.CreatedAt, &detail.UpdatedAt, &detail.CardCount, &detail.AuthorID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotFound
		}
		return nil, fmt.Errorf("flashcarddeck: get deck: %w", err)
	}
	detail.Count.Cards = detail.CardCount
	redactForeignDeck(userID, &detail.Deck)
	const cardsQ = `SELECT dc.id,dc.position,fv.id,fv.front_text,fv.back_text,fv.reading,fv.note,fv.source_id,fv.source_type,img.id::text,img.mime_type,img.status,img.provider,img.provenance,img.rights_status
		FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id=dc.card_id
		LEFT JOIN LATERAL (SELECT a.id,a.mime_type,a.status,a.provider,a.provenance,a.rights_status FROM learning.card_media_link ml JOIN media.asset a ON a.id=ml.asset_id WHERE ml.card_id=fv.id AND ml.role='primary_image' AND ((a.status='active' AND a.rights_status='cleared') OR (a.status IN ('active','pending_review') AND a.rights_status='pending_review' AND a.owner_user_id=$2)) ORDER BY ml.created_at,ml.id LIMIT 1) img ON true
		WHERE dc.deck_id=$1 AND dc.deleted_at IS NULL AND fv.status='active' ORDER BY dc.position,dc.id`
	// Pending-review images stay visible only to the user who selected them.
	rows, err := tx.Query(ctx, cardsQ, deckID, userID)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: list deck cards: %w", err)
	}
	defer rows.Close()
	detail.Cards = []DeckDetailCard{}
	for rows.Next() {
		var card DeckDetailCard
		var imageID, mimeType, status, provider, rightsStatus *string
		var provenance []byte
		if err := rows.Scan(&card.ID, &card.Position, &card.Card.ID, &card.Card.FrontText, &card.Card.BackText, &card.Card.Reading, &card.Card.Note, &card.Card.SourceID, &card.Card.SourceType, &imageID, &mimeType, &status, &provider, &provenance, &rightsStatus); err != nil {
			return nil, fmt.Errorf("flashcarddeck: scan deck card: %w", err)
		}
		if imageID != nil {
			card.Card.PrimaryImage = &DeckCardImage{AssetID: *imageID, MimeType: *mimeType}
			if *status == "active" && *rightsStatus == "cleared" {
				url := "/api/media/" + *imageID + "/stream"
				card.Card.PrimaryImage.ReadURL = &url
			}
			PopulateSelectedImage(card.Card.PrimaryImage, *provider, provenance)
			// Rehosted images awaiting rights review are readable only by their
			// owner (the query above already limits them to the viewer).
			if *rightsStatus == "pending_review" && *provider != "unsplash" && (*provider == "local" || card.Card.PrimaryImage.Provider != "") {
				url := "/api/media/" + *imageID + "/private-preview"
				card.Card.PrimaryImage.ReadURL = &url
			}
		}
		detail.Cards = append(detail.Cards, card)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcarddeck: iterate deck cards: %w", err)
	}
	return detail, nil
}

// CreateDeck inserts a new flashcard deck.
func (s *Store) CreateDeck(ctx context.Context, input CreateDeckInput) (*Deck, error) {
	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	visibility := input.Visibility
	if visibility != "public" {
		visibility = "private"
	}
	if visibility == "public" {
		if err := checkPublicDeckInputLength(input.Name, input.TitleJa, input.Description, input.Cards); err != nil {
			return nil, err
		}
	}
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	const q = `INSERT INTO learning.deck (owner_user_id, title_vi, title_ja, description_vi, visibility, status, updated_at)
		VALUES ($1, $2, $3, $4, $5, 'active', NOW()) RETURNING id, created_at, updated_at`
	var d Deck
	d.UserID = &input.UserID
	d.Name = input.Name
	d.TitleJa = input.TitleJa
	d.Description = input.Description
	d.Visibility = visibility
	d.Status = "active"
	if err := tx.QueryRow(ctx, q, input.UserID, input.Name, input.TitleJa, input.Description, visibility).Scan(&d.ID, &d.CreatedAt, &d.UpdatedAt); err != nil {
		return nil, fmt.Errorf("flashcarddeck: create deck: %w", err)
	}
	if err := insertDeckCards(ctx, tx, input.UserID, d.ID, input.Cards); err != nil {
		return nil, err
	}
	d.CardCount = len(input.Cards)
	d.Count.Cards = d.CardCount
	watermark, err := AdvanceDeckWatermarkTx(ctx, tx, input.UserID, d.ID)
	if err != nil {
		return nil, err
	}
	d.UpdatedAt = watermark
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return &d, nil
}

func insertDeckCards(ctx context.Context, tx pgx.Tx, userID, deckID string, cards []DeckCardInput) error {
	type fork struct{ from, to string }
	var forks []fork
	seenCards := make(map[string]struct{}, len(cards))
	seenDeckCardIDs := make(map[string]struct{}, len(cards))
	pos := 0
	for _, card := range cards {
		if card.DeckCardID != "" {
			parsedDCID, err := uuid.Parse(card.DeckCardID)
			if err != nil {
				return fmt.Errorf("%w: invalid deckCardId", ErrInvalidInput)
			}
			card.DeckCardID = parsedDCID.String()
			if _, dup := seenDeckCardIDs[card.DeckCardID]; dup {
				return fmt.Errorf("%w: duplicate deckCardId", ErrInvalidInput)
			}
			seenDeckCardIDs[card.DeckCardID] = struct{}{}
			if card.existingDeckCardID == "" {
				var foreign bool
				if err := tx.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM learning.deck_card WHERE id=$1 AND deck_id<>$2)`, card.DeckCardID, deckID).Scan(&foreign); err != nil {
					return fmt.Errorf("flashcarddeck: check deck card id: %w", err)
				}
				if foreign {
					return ErrNotOwner
				}
			}
		}
		cardID := card.CardID
		if cardID != "" {
			if parsedCID, err := uuid.Parse(cardID); err == nil {
				cardID = parsedCID.String()
			}
		}
		card.PrimaryImageAssetID = canonicalizeUUIDPtr(card.PrimaryImageAssetID)
		if cardID != "" && card.PrimaryImageAssetID != nil {
			original, err := loadDeckCard(ctx, tx, userID, deckID, cardID)
			if err != nil {
				return err
			}
			if original.PrimaryImage == nil || original.PrimaryImage.AssetID != *card.PrimaryImageAssetID {
				forkedFrom := cardID
				cardID = ""
				if card.FrontText == "" {
					card.FrontText = original.FrontText
				}
				if card.BackText == "" {
					card.BackText = original.BackText
				}
				if card.Reading == nil {
					card.Reading = original.Reading
				}
				if card.FrontText == original.FrontText && card.BackText == original.BackText && equalReading(card.Reading, original.Reading) {
					card.forkedFrom = forkedFrom
				}
			}
		}
		if cardID == "" {
			if strings.TrimSpace(card.FrontText) == "" || strings.TrimSpace(card.BackText) == "" {
				return fmt.Errorf("%w: frontText and backText are required", ErrInvalidInput)
			}
			const createCard = `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, note, status, updated_at)
				VALUES ('custom', $1, $2, $3, $4, $5, 'active', NOW()) RETURNING id`
			if err := tx.QueryRow(ctx, createCard, deckID, card.FrontText, card.BackText, card.Reading, card.Note).Scan(&cardID); err != nil {
				return fmt.Errorf("flashcarddeck: create custom card: %w", err)
			}
			if card.PrimaryImageAssetID != nil {
				if err := setCardImage(ctx, tx, userID, cardID, *card.PrimaryImageAssetID, card.retainedImage); err != nil {
					return err
				}
			}
		} else if !card.validatedForDeck {
			if _, err := loadDeckCard(ctx, tx, userID, deckID, cardID); err != nil {
				return err
			}
		}
		if _, dup := seenCards[cardID]; dup {
			continue
		}
		seenCards[cardID] = struct{}{}
		if card.existingDeckCardID != "" {
			if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET card_id=$2, position=$3, deleted_at=NULL, raw_deleted_at=NULL, raw_client_updated_at=NOW(), client_updated_at=NOW(), updated_at=NOW() WHERE id=$1 AND deck_id=$4`, card.existingDeckCardID, cardID, pos, deckID); err != nil {
				return fmt.Errorf("flashcarddeck: update deck card link: %w", err)
			}
		} else if card.DeckCardID != "" {
			if _, err := tx.Exec(ctx, `INSERT INTO learning.deck_card (id,deck_id,card_id,position,raw_client_updated_at,client_updated_at,updated_at) VALUES ($1,$2,$3,$4,NOW(),NOW(),NOW()) ON CONFLICT (deck_id,card_id) DO UPDATE SET position=EXCLUDED.position, deleted_at=NULL, raw_deleted_at=NULL, raw_client_updated_at=NOW(), client_updated_at=NOW(), updated_at=NOW()`, card.DeckCardID, deckID, cardID, pos); err != nil {
				return fmt.Errorf("flashcarddeck: link card with client id: %w", err)
			}
		} else {
			if _, err := tx.Exec(ctx, `INSERT INTO learning.deck_card (deck_id,card_id,position,raw_client_updated_at,client_updated_at,updated_at) VALUES ($1,$2,$3,NOW(),NOW(),NOW()) ON CONFLICT (deck_id,card_id) DO UPDATE SET position=EXCLUDED.position, deleted_at=NULL, raw_deleted_at=NULL, raw_client_updated_at=NOW(), client_updated_at=NOW(), updated_at=NOW()`, deckID, cardID, pos); err != nil {
				return fmt.Errorf("flashcarddeck: link card: %w", err)
			}
		}
		pos++
		if card.forkedFrom != "" {
			forks = append(forks, fork{from: card.forkedFrom, to: cardID})
			continue
		}
		if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id,card_id,state,due_at,updated_at) VALUES ($1,$2,'new',NOW(),NOW()) ON CONFLICT (user_id,card_id) DO NOTHING`, userID, cardID); err != nil {
			return fmt.Errorf("flashcarddeck: create user flashcard: %w", err)
		}
	}
	// Decide after all deck links exist, and never delete a schedule: review
	// events reference its ID and cascade when the schedule is deleted.
	moved := make(map[string]string)
	for _, f := range forks {
		from := f.from
		if target, ok := moved[from]; ok {
			from = target
		} else {
			result, err := tx.Exec(ctx, `UPDATE learning.user_flashcard uf SET card_id=$3,updated_at=NOW()
				WHERE uf.user_id=$1 AND uf.card_id=$2
				AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc
					JOIN learning.deck d ON d.id=dc.deck_id
					WHERE dc.card_id=uf.card_id AND dc.deleted_at IS NULL AND (d.owner_user_id=$1 OR d.visibility='public') AND d.status != 'archived')`, userID, from, f.to)
			if err != nil {
				return fmt.Errorf("flashcarddeck: move review progress: %w", err)
			}
			if result.RowsAffected() != 0 {
				moved[f.from] = f.to
				continue
			}
		}
		if err := copyReviewProgress(ctx, tx, userID, from, f.to); err != nil {
			return err
		}
		if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id,card_id,state,due_at,updated_at) VALUES ($1,$2,'new',NOW(),NOW()) ON CONFLICT (user_id,card_id) DO NOTHING`, userID, f.to); err != nil {
			return fmt.Errorf("flashcarddeck: create user flashcard: %w", err)
		}
	}
	return nil
}

func equalReading(a, b *string) bool {
	if a == nil || b == nil {
		return a == b
	}
	return *a == *b
}

// copyReviewProgress seeds the copy with the learner's existing spaced-repetition state.
func copyReviewProgress(ctx context.Context, tx pgx.Tx, userID, fromCardID, toCardID string) error {
	// Serialize with SubmitReview so the copy includes any review already in flight.
	var sourceID string
	if err := tx.QueryRow(ctx, `SELECT id::text FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2 FOR UPDATE`, userID, fromCardID).Scan(&sourceID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil
		}
		return fmt.Errorf("flashcarddeck: lock review progress: %w", err)
	}
	if _, err := tx.Exec(ctx, `INSERT INTO learning.user_flashcard (user_id,card_id,state,due_at,interval_days,ease_factor,repetitions,lapses,leeched,comeback_mode,scheduler_algorithm,stability,difficulty,last_reviewed_at,updated_at)
		SELECT user_id,$3,state,due_at,interval_days,ease_factor,repetitions,lapses,leeched,comeback_mode,scheduler_algorithm,stability,difficulty,last_reviewed_at,NOW()
		FROM learning.user_flashcard WHERE user_id=$1 AND card_id=$2
		ON CONFLICT (user_id,card_id) DO NOTHING`, userID, fromCardID, toCardID); err != nil {
		return fmt.Errorf("flashcarddeck: carry over review progress: %w", err)
	}
	return nil
}

func canonicalizeUUIDPtr(raw *string) *string {
	if raw == nil {
		return nil
	}
	trimmed := strings.TrimSpace(*raw)
	if trimmed == "" {
		return raw
	}
	if parsed, err := uuid.Parse(trimmed); err == nil {
		s := parsed.String()
		return &s
	}
	return raw
}

func setCardImage(ctx context.Context, tx pgx.Tx, userID, cardID, assetID string, retained bool) error {
	if parsed, err := uuid.Parse(strings.TrimSpace(assetID)); err == nil {
		assetID = parsed.String()
	}
	if !retained {
		var allowed bool
		if err := tx.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM media.asset WHERE id::text=$1 AND owner_user_id=$2 AND status IN ('active','pending_review') AND mime_type LIKE 'image/%')`, assetID, userID).Scan(&allowed); err != nil {
			return fmt.Errorf("flashcarddeck: verify image: %w", err)
		}
		if !allowed {
			return ErrNotOwner
		}
	}
	// Remember the restriction even if the user later removes the card link.
	if _, err := tx.Exec(ctx, `UPDATE media.asset SET provenance=COALESCE(provenance,'{}'::jsonb) || '{"flashcardPendingRights":true}'::jsonb WHERE id::text=$1 AND owner_user_id=$2 AND provider='local' AND rights_status<>'cleared'`, assetID, userID); err != nil {
		return fmt.Errorf("flashcarddeck: protect image: %w", err)
	}
	if _, err := tx.Exec(ctx, `DELETE FROM learning.card_media_link WHERE card_id=$1 AND role='primary_image'`, cardID); err != nil {
		return fmt.Errorf("flashcarddeck: replace image: %w", err)
	}
	if _, err := tx.Exec(ctx, `INSERT INTO learning.card_media_link (card_id,asset_id,role) VALUES ($1,$2,'primary_image')`, cardID, assetID); err != nil {
		return fmt.Errorf("flashcarddeck: link image: %w", err)
	}
	return nil
}

func loadDeckCard(ctx context.Context, tx pgx.Tx, userID, deckID, cardID string) (DeckCardData, error) {
	const q = `SELECT fv.id::text,fv.front_text,fv.back_text,fv.reading,fv.note,fv.source_id::text,fv.source_type,fv.status,img.id::text,img.mime_type
		FROM learning.flashcard_variant fv
		LEFT JOIN LATERAL (SELECT a.id,a.mime_type FROM learning.card_media_link ml JOIN media.asset a ON a.id=ml.asset_id WHERE ml.card_id=fv.id AND ml.role='primary_image' ORDER BY ml.created_at,ml.id LIMIT 1) img ON true
		WHERE fv.id=$1 AND (
			(fv.status='active' AND (
				(fv.source_type='lexeme' AND EXISTS (SELECT 1 FROM content.lexeme l WHERE l.id=fv.source_id AND l.status='active')) OR
				(fv.source_type='grammar' AND EXISTS (SELECT 1 FROM content.grammar_point g WHERE g.id=fv.source_id AND g.status='active')) OR
				(fv.source_type='kanji' AND EXISTS (SELECT 1 FROM content.kanji k WHERE k.id=fv.source_id AND k.status='active')) OR
				(fv.source_type='custom' AND EXISTS (SELECT 1 FROM learning.deck d WHERE d.id=$2 AND d.owner_user_id=$3 AND d.status='active' AND (fv.source_id=d.id OR EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.deck_id=d.id AND dc.card_id=fv.id AND dc.deleted_at IS NULL))))
			)) OR
			(fv.status='archived' AND fv.admin_takedown_at IS NULL AND fv.source_type='custom'
				AND EXISTS (SELECT 1 FROM learning.deck d WHERE d.id=$2 AND d.owner_user_id=$3 AND d.status='active' AND fv.source_id=d.id)
				AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.deck_id=$2 AND dc.card_id=fv.id AND dc.deleted_at IS NULL))
		)`
	var card DeckCardData
	var variantStatus string
	var imageID, mimeType *string
	if err := tx.QueryRow(ctx, q, cardID, deckID, userID).Scan(&card.ID, &card.FrontText, &card.BackText, &card.Reading, &card.Note, &card.SourceID, &card.SourceType, &variantStatus, &imageID, &mimeType); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return DeckCardData{}, ErrNotOwner
		}
		return DeckCardData{}, fmt.Errorf("flashcarddeck: load accessible card: %w", err)
	}
	if variantStatus != "active" {
		moderated, err := isVariantAdminModeratedTx(ctx, tx, card.ID)
		if err != nil {
			return DeckCardData{}, err
		}
		if moderated {
			return DeckCardData{}, ErrNotOwner
		}
	}
	if imageID != nil {
		card.PrimaryImage = &DeckCardImage{AssetID: *imageID, MimeType: *mimeType}
	}
	return card, nil
}

// UpdateDeck updates metadata for a learner-owned deck.
func (s *Store) UpdateDeck(ctx context.Context, userID, deckID string, input UpdateDeckInput) (*Deck, error) {
	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	// Verify ownership and canonicalize deckID to PostgreSQL lowercase uuid::text.
	const ownerQ = `SELECT id::text FROM learning.deck WHERE id = $1 AND owner_user_id = $2 AND status != 'archived' FOR UPDATE`
	var exists string
	if err := tx.QueryRow(ctx, ownerQ, deckID, userID).Scan(&exists); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotOwner
		}
		return nil, fmt.Errorf("flashcarddeck: verify ownership: %w", err)
	}
	deckID = exists
	// Apply only supplied metadata fields; preserve d.updated_at until AdvanceDeckWatermarkTx.
	if input.Name != nil {
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET title_vi=$3,raw_client_updated_at=NOW(),client_updated_at=NOW() WHERE id=$1 AND owner_user_id=$2`, deckID, userID, *input.Name); err != nil {
			return nil, fmt.Errorf("flashcarddeck: update name: %w", err)
		}
	}
	if input.TitleJa != nil {
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET title_ja=$3,raw_client_updated_at=NOW(),client_updated_at=NOW() WHERE id=$1 AND owner_user_id=$2`, deckID, userID, nullIfEmpty(*input.TitleJa)); err != nil {
			return nil, fmt.Errorf("flashcarddeck: update Japanese title: %w", err)
		}
	}
	if input.Description != nil {
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET description_vi=$3,raw_client_updated_at=NOW(),client_updated_at=NOW() WHERE id=$1 AND owner_user_id=$2`, deckID, userID, nullIfEmpty(*input.Description)); err != nil {
			return nil, fmt.Errorf("flashcarddeck: update description: %w", err)
		}
	}
	if input.Visibility != nil {
		visibility := *input.Visibility
		if visibility != "public" {
			visibility = "private"
		}
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET visibility=$3,raw_client_updated_at=NOW(),client_updated_at=NOW() WHERE id=$1 AND owner_user_id=$2`, deckID, userID, visibility); err != nil {
			return nil, fmt.Errorf("flashcarddeck: update visibility: %w", err)
		}
	}
	if input.Cards != nil {
		cards := append([]DeckCardInput(nil), (*input.Cards)...)
		// Load all existing deck_card rows (active and tombstoned) so surviving cards keep their
		// deck_card.id across edits/reorders and re-added tombstoned IDs revive cleanly in place.
		existingRows, err := tx.Query(ctx, `SELECT id::text, card_id::text, deleted_at IS NULL FROM learning.deck_card WHERE deck_id=$1`, deckID)
		if err != nil {
			return nil, fmt.Errorf("flashcarddeck: load existing deck cards: %w", err)
		}
		byDeckCardID := make(map[string]string)
		byCardID := make(map[string]string)
		activeByDeckCardID := make(map[string]bool)
		for existingRows.Next() {
			var dcID, cID string
			var active bool
			if err := existingRows.Scan(&dcID, &cID, &active); err != nil {
				existingRows.Close()
				return nil, fmt.Errorf("flashcarddeck: scan existing deck card: %w", err)
			}
			byDeckCardID[dcID] = cID
			activeByDeckCardID[dcID] = active
			if active {
				byCardID[cID] = dcID
			}
		}
		if err := existingRows.Err(); err != nil {
			existingRows.Close()
			return nil, fmt.Errorf("flashcarddeck: iterate existing deck cards: %w", err)
		}
		existingRows.Close()

		seenDeckCardIDs := make(map[string]struct{}, len(cards))
		claimedCardIDs := make(map[string]struct{}, len(cards))
		keptDeckCardIDs := make([]string, 0, len(cards))
		// Canonicalize CardID and PrimaryImageAssetID UUID casing so mixed-case / Swift uppercase
		// UUID strings match PostgreSQL lowercase uuid::text map keys consistently.
		for i := range cards {
			if cards[i].CardID != "" {
				if parsedCID, err := uuid.Parse(cards[i].CardID); err == nil {
					cards[i].CardID = parsedCID.String()
				}
			}
			cards[i].PrimaryImageAssetID = canonicalizeUUIDPtr(cards[i].PrimaryImageAssetID)
		}
		// Pass 1: validate and bind all explicit DeckCardID entries first so a CardID-only
		// entry earlier in the payload can never steal a DeckCardID explicitly claimed by
		// a later entry (which would otherwise fail with a deck_card_pkey 500).
		for i := range cards {
			if cards[i].DeckCardID == "" {
				continue
			}
			parsedDCID, err := uuid.Parse(cards[i].DeckCardID)
			if err != nil {
				return nil, fmt.Errorf("%w: invalid deckCardId", ErrInvalidInput)
			}
			cards[i].DeckCardID = parsedDCID.String()
			if _, dup := seenDeckCardIDs[cards[i].DeckCardID]; dup {
				return nil, fmt.Errorf("%w: duplicate deckCardId", ErrInvalidInput)
			}
			seenDeckCardIDs[cards[i].DeckCardID] = struct{}{}
			if existingCardID, ok := byDeckCardID[cards[i].DeckCardID]; ok {
				if cards[i].CardID != "" && cards[i].CardID != existingCardID {
					return nil, fmt.Errorf("%w: deckCardId conflicts with cardId", ErrInvalidInput)
				}
				cards[i].existingDeckCardID = cards[i].DeckCardID
				cards[i].revivingDeckCard = !activeByDeckCardID[cards[i].DeckCardID]
				if cards[i].CardID == "" {
					cards[i].CardID = existingCardID
				}
				claimedCardIDs[existingCardID] = struct{}{}
				keptDeckCardIDs = append(keptDeckCardIDs, cards[i].existingDeckCardID)
				delete(byDeckCardID, cards[i].DeckCardID)
				delete(byCardID, existingCardID)
			}
		}
		// Pass 2: match remaining entries that omit DeckCardID by their active CardID.
		for i := range cards {
			if cards[i].DeckCardID != "" || cards[i].CardID == "" {
				continue
			}
			if _, conflict := claimedCardIDs[cards[i].CardID]; conflict {
				return nil, fmt.Errorf("%w: cardId conflicts with deckCardId in request", ErrInvalidInput)
			}
			if dcID, ok := byCardID[cards[i].CardID]; ok {
				cards[i].existingDeckCardID = dcID
				seenDeckCardIDs[dcID] = struct{}{}
				keptDeckCardIDs = append(keptDeckCardIDs, dcID)
				delete(byCardID, cards[i].CardID)
				delete(byDeckCardID, dcID)
			}
		}

		for i := range cards {
			if cards[i].CardID == "" {
				continue
			}
			original, err := loadDeckCard(ctx, tx, userID, deckID, cards[i].CardID)
			if err != nil {
				return nil, err
			}
			cards[i].validatedForDeck = true
			if strings.TrimSpace(cards[i].FrontText) == "" {
				cards[i].FrontText = original.FrontText
			}
			if strings.TrimSpace(cards[i].BackText) == "" {
				cards[i].BackText = original.BackText
			}
			if cards[i].Reading == nil {
				cards[i].Reading = original.Reading
			}
			if cards[i].Note == nil {
				cards[i].Note = original.Note
			}
			if cards[i].PrimaryImageAssetID == nil && !cards[i].RemovePrimaryImage && original.PrimaryImage != nil {
				cards[i].PrimaryImageAssetID = &original.PrimaryImage.AssetID
				cards[i].retainedImage = true
			}
			imageChanged := (cards[i].RemovePrimaryImage && cards[i].PrimaryImageAssetID == nil && original.PrimaryImage != nil) || (cards[i].PrimaryImageAssetID != nil && (original.PrimaryImage == nil || *cards[i].PrimaryImageAssetID != original.PrimaryImage.AssetID))
			if !imageChanged && original.PrimaryImage != nil {
				cards[i].retainedImage = true
			}
			newReading := ""
			if cards[i].Reading != nil {
				newReading = *cards[i].Reading
			}
			oldReading := ""
			if original.Reading != nil {
				oldReading = *original.Reading
			}
			newNote := ""
			if cards[i].Note != nil {
				newNote = *cards[i].Note
			}
			oldNote := ""
			if original.Note != nil {
				oldNote = *original.Note
			}
			unchangedContent := original.FrontText == cards[i].FrontText && original.BackText == cards[i].BackText && oldReading == newReading && oldNote == newNote && !imageChanged
			if unchangedContent && !cards[i].revivingDeckCard {
				continue
			}
			var shared bool
			if err := tx.QueryRow(ctx, `SELECT EXISTS(SELECT 1 FROM learning.deck_card WHERE card_id=$1 AND deck_id<>$2 AND deleted_at IS NULL)`, cards[i].CardID, deckID).Scan(&shared); err != nil {
				return nil, fmt.Errorf("flashcarddeck: check shared card: %w", err)
			}
			if original.SourceType == "custom" && original.SourceID == deckID && !shared {
				if _, err := tx.Exec(ctx, `UPDATE learning.flashcard_variant SET front_text=$2,back_text=$3,reading=$4,note=$5,status='active',updated_at=NOW() WHERE id=$1`, cards[i].CardID, cards[i].FrontText, cards[i].BackText, nullIfEmpty(newReading), nullIfEmpty(newNote)); err != nil {
					return nil, fmt.Errorf("flashcarddeck: update custom card: %w", err)
				}
				if imageChanged {
					if cards[i].PrimaryImageAssetID == nil {
						if _, err := tx.Exec(ctx, `DELETE FROM learning.card_media_link WHERE card_id=$1 AND role='primary_image'`, cards[i].CardID); err != nil {
							return nil, fmt.Errorf("flashcarddeck: remove image: %w", err)
						}
					} else if err := setCardImage(ctx, tx, userID, cards[i].CardID, *cards[i].PrimaryImageAssetID, false); err != nil {
						return nil, err
					}
				}
				continue
			}
			if unchangedContent {
				continue
			}
			// Keep canonical/shared variants unchanged and carry the editor's schedule to the copy.
			cards[i].forkedFrom = cards[i].CardID
			cards[i].CardID = ""
		}
		// Soft-delete only deck_card rows omitted from the payload; surviving rows keep their deck_card.id.
		if len(keptDeckCardIDs) == 0 {
			if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET deleted_at=NOW(), raw_deleted_at=NOW(), raw_client_updated_at=NOW(), client_updated_at=NOW(), updated_at=NOW() WHERE deck_id=$1 AND deleted_at IS NULL`, deckID); err != nil {
				return nil, fmt.Errorf("flashcarddeck: remove omitted deck cards: %w", err)
			}
		} else {
			if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET deleted_at=NOW(), raw_deleted_at=NOW(), raw_client_updated_at=NOW(), client_updated_at=NOW(), updated_at=NOW() WHERE deck_id=$1 AND deleted_at IS NULL AND NOT (id = ANY($2::uuid[]))`, deckID, keptDeckCardIDs); err != nil {
				return nil, fmt.Errorf("flashcarddeck: remove omitted deck cards: %w", err)
			}
		}
		// Temporarily vacate non-negative positions on active rows so in-place reorders never collide on uq_deck_card_position.
		if _, err := tx.Exec(ctx, `UPDATE learning.deck_card SET position = -(position + 1000000) WHERE deck_id=$1 AND deleted_at IS NULL`, deckID); err != nil {
			return nil, fmt.Errorf("flashcarddeck: shift deck card positions: %w", err)
		}
		if err := insertDeckCards(ctx, tx, userID, deckID, cards); err != nil {
			return nil, err
		}
		if _, err := tx.Exec(ctx, `UPDATE learning.deck SET raw_client_updated_at=NOW(), client_updated_at=NOW() WHERE id=$1 AND owner_user_id=$2`, deckID, userID); err != nil {
			return nil, fmt.Errorf("flashcarddeck: touch deck client_updated_at: %w", err)
		}
		if err := archiveOrphanedCustomCards(ctx, tx, deckID); err != nil {
			return nil, err
		}
	}
	if input.Name != nil || input.TitleJa != nil || input.Description != nil || input.Visibility != nil || input.Cards != nil {
		if _, err := AdvanceDeckWatermarkTx(ctx, tx, userID, deckID); err != nil {
			return nil, err
		}
	}
	// Return updated deck
	const getQ = `SELECT d.id, d.owner_user_id, d.title_vi, d.title_ja, d.description_vi, d.description_ja, d.direction, d.client_deck_key, d.visibility, d.status, d.share_token, d.created_at, d.updated_at,
		(SELECT COUNT(*) FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id = dc.card_id WHERE dc.deck_id = d.id AND dc.deleted_at IS NULL AND fv.status = 'active') as card_count
	FROM learning.deck d WHERE d.id = $1`
	var d Deck
	if err := tx.QueryRow(ctx, getQ, deckID).Scan(&d.ID, &d.UserID, &d.Name, &d.TitleJa, &d.Description, &d.DescriptionJa, &d.Direction, &d.ClientDeckKey, &d.Visibility, &d.Status, &d.ShareToken, &d.CreatedAt, &d.UpdatedAt, &d.CardCount); err != nil {
		return nil, fmt.Errorf("flashcarddeck: reload deck: %w", err)
	}
	d.Count.Cards = d.CardCount
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return &d, nil
}

func archiveOrphanedCustomCards(ctx context.Context, tx pgx.Tx, deckID string) error {
	const q = `UPDATE learning.flashcard_variant fv SET status='archived',updated_at=NOW()
		WHERE fv.source_type='custom' AND fv.source_id=$1 AND fv.status='active'
		AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.card_id=fv.id AND dc.deleted_at IS NULL)`
	if _, err := tx.Exec(ctx, q, deckID); err != nil {
		return fmt.Errorf("flashcarddeck: archive orphaned custom cards: %w", err)
	}
	// Preserve card_media_link rows while any tombstoned deck_card still references the variant
	// so reversible deletions via PATCH or sync retain primary image attachments on resurrection.
	const unlinkMedia = `DELETE FROM learning.card_media_link ml
		USING learning.flashcard_variant fv
		WHERE ml.card_id = fv.id AND fv.source_type = 'custom' AND fv.source_id = $1 AND fv.status = 'archived'
		AND NOT EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.card_id = fv.id)`
	if _, err := tx.Exec(ctx, unlinkMedia, deckID); err != nil {
		return fmt.Errorf("flashcarddeck: unlink media for archived custom cards: %w", err)
	}
	return nil
}

func nullIfEmpty(value string) any {
	if value == "" {
		return nil
	}
	return value
}

// ArchiveDeck soft-deletes a learner-owned deck and prunes orphaned user_flashcard rows.
func (s *Store) ArchiveDeck(ctx context.Context, userID, deckID string) error {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	// Verify ownership
	const ownerQ = `SELECT id::text FROM learning.deck WHERE id = $1 AND owner_user_id = $2 AND status != 'archived' FOR UPDATE`
	var exists string
	if err := tx.QueryRow(ctx, ownerQ, deckID, userID).Scan(&exists); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return ErrNotOwner
		}
		return fmt.Errorf("flashcarddeck: verify ownership: %w", err)
	}
	// Archive the deck (preserve updated_at floor until AdvanceDeckWatermarkTx).
	const archiveQ = `UPDATE learning.deck SET status = 'archived', raw_client_updated_at = NOW(), client_updated_at = NOW() WHERE id = $1`
	if _, err := tx.Exec(ctx, archiveQ, exists); err != nil {
		return fmt.Errorf("flashcarddeck: archive deck: %w", err)
	}
	// Soft-delete deck-card links so delta sync receives tombstones.
	const unlinkQ = `UPDATE learning.deck_card SET deleted_at = NOW(), raw_deleted_at = NOW(), raw_client_updated_at = NOW(), client_updated_at = NOW(), updated_at = NOW() WHERE deck_id = $1 AND deleted_at IS NULL`
	if _, err := tx.Exec(ctx, unlinkQ, exists); err != nil {
		return fmt.Errorf("flashcarddeck: unlink cards: %w", err)
	}
	if err := archiveOrphanedCustomCards(ctx, tx, exists); err != nil {
		return err
	}
	if _, err := AdvanceDeckWatermarkTx(ctx, tx, userID, exists); err != nil {
		return err
	}
	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return nil
}

// ShareDeck generates or returns an existing share token for a learner-owned deck.
func (s *Store) ShareDeck(ctx context.Context, userID, deckID string) (*string, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	const ownerQ = `SELECT id::text, share_token FROM learning.deck WHERE id = $1 AND owner_user_id = $2 AND status = 'active' FOR UPDATE`
	var canonicalDeckID string
	var existingToken *string
	if err := tx.QueryRow(ctx, ownerQ, deckID, userID).Scan(&canonicalDeckID, &existingToken); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotOwner
		}
		return nil, fmt.Errorf("flashcarddeck: verify ownership: %w", err)
	}
	token, err := generateShareToken()
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: generate share token: %w", err)
	}
	const q = `UPDATE learning.deck SET share_token = COALESCE(NULLIF(share_token,''), $3)
		WHERE id = $1 AND owner_user_id = $2 AND status = 'active' RETURNING share_token`
	if err := tx.QueryRow(ctx, q, canonicalDeckID, userID, token).Scan(&token); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotOwner
		}
		return nil, fmt.Errorf("flashcarddeck: set share token: %w", err)
	}
	if existingToken == nil || *existingToken == "" {
		if _, err := AdvanceDeckWatermarkTx(ctx, tx, userID, canonicalDeckID); err != nil {
			return nil, err
		}
	}
	// Commit observes deferred publication screening before exposing a token to the caller.
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return &token, nil
}

// UnshareDeck removes the share token from a learner-owned deck.
func (s *Store) UnshareDeck(ctx context.Context, userID, deckID string) error {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	var canonicalDeckID string
	if err := tx.QueryRow(ctx, `SELECT id::text FROM learning.deck WHERE id = $1 AND owner_user_id = $2 AND status != 'archived' FOR UPDATE`, deckID, userID).Scan(&canonicalDeckID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return ErrNotOwner
		}
		return fmt.Errorf("flashcarddeck: unshare lock deck: %w", err)
	}
	if _, err := tx.Exec(ctx, `UPDATE learning.deck SET share_token = NULL WHERE id = $1 AND owner_user_id = $2`, canonicalDeckID, userID); err != nil {
		return fmt.Errorf("flashcarddeck: unshare deck: %w", err)
	}
	if _, err := AdvanceDeckWatermarkTx(ctx, tx, userID, canonicalDeckID); err != nil {
		return err
	}
	if err := tx.Commit(ctx); err != nil {
		return fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return nil
}

// GetSharedDeckPreview returns only public fields for an active shared deck.
func (s *Store) GetSharedDeckPreview(ctx context.Context, token, viewerID string) (*SharedDeckPreview, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	preview := &SharedDeckPreview{}
	var blocked bool
	const q = `SELECT CASE WHEN $2<>'' THEN p.moderation_id::text END, d.title_vi, d.title_ja, d.description_vi, d.description_ja,
		(SELECT count(*) FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id=dc.card_id WHERE dc.deck_id=d.id AND dc.deleted_at IS NULL AND fv.status='active'),
		d.clone_count, EXISTS (SELECT 1 FROM ops.deck_author_block b
			WHERE b.blocker_user_id=NULLIF($2,'')::uuid AND b.blocked_user_id=d.owner_user_id),
		COALESCE((SELECT jsonb_agg(to_jsonb(sample) ORDER BY sample.position, sample.link_id) FROM (
			SELECT fv.id, fv.front_text AS "frontText", fv.reading, dc.position, dc.id AS link_id
			FROM learning.deck_card dc JOIN learning.flashcard_variant fv ON fv.id=dc.card_id
			WHERE dc.deck_id=d.id AND dc.deleted_at IS NULL AND fv.status='active'
			ORDER BY dc.position, dc.id LIMIT 5
		) sample), '[]'::jsonb)
		FROM learning.deck d LEFT JOIN profile.user_profile p ON p.id=d.owner_user_id
		WHERE d.share_token=$1 AND d.status='active'`
	err := s.db.QueryRow(ctx, q, token, viewerID).Scan(&preview.AuthorID, &preview.TitleVi, &preview.TitleJa,
		&preview.DescriptionVi, &preview.DescriptionJa, &preview.CardCount, &preview.CloneCount, &blocked, &preview.SampleCards)
	if errors.Is(err, pgx.ErrNoRows) {
		return nil, ErrNotFound
	}
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: get shared preview: %w", err)
	}
	if blocked {
		return nil, ErrAuthorBlocked
	}
	return preview, nil
}

// CloneDeck clones a shared deck into the authenticated user's collection using the share token.
func (s *Store) CloneDeck(ctx context.Context, userID, token string) (*Deck, error) {
	ctx, cancel := context.WithTimeout(ctx, 10*time.Second)
	defer cancel()
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	// Erasure takes the profile lock before locking the user's decks.
	if _, err := tx.Exec(ctx, `SELECT id FROM profile.user_profile WHERE id=$1 FOR KEY SHARE`, userID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: lock cloning learner: %w", err)
	}
	const findQ = `SELECT id, title_vi, description_vi, owner_user_id::text FROM learning.deck WHERE share_token = $1 AND status = 'active' FOR UPDATE`
	var srcID, srcName string
	var srcDesc, srcAuthor *string
	if err := tx.QueryRow(ctx, findQ, token).Scan(&srcID, &srcName, &srcDesc, &srcAuthor); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotFound
		}
		return nil, fmt.Errorf("flashcarddeck: find source deck: %w", err)
	}
	var blocked bool
	if err := tx.QueryRow(ctx, `SELECT EXISTS (SELECT 1 FROM ops.deck_author_block
		WHERE blocker_user_id=$1 AND blocked_user_id=$2)`, userID, srcAuthor).Scan(&blocked); err != nil {
		return nil, fmt.Errorf("flashcarddeck: check shared deck author block: %w", err)
	}
	if blocked {
		return nil, ErrAuthorBlocked
	}
	// Create cloned deck
	clonedName := srcName + " (copy)"
	const createQ = `INSERT INTO learning.deck (owner_user_id, title_vi, description_vi, visibility, status, source_deck_id, updated_at)
		VALUES ($1, $2, $3, 'private', 'active', $4, NOW()) RETURNING id, created_at, updated_at`
	var d Deck
	d.UserID = &userID
	d.Name = clonedName
	d.Visibility = "private"
	d.Description = srcDesc
	d.Status = "active"
	if err := tx.QueryRow(ctx, createQ, userID, clonedName, srcDesc, srcID).Scan(&d.ID, &d.CreatedAt, &d.UpdatedAt); err != nil {
		return nil, fmt.Errorf("flashcarddeck: create cloned deck: %w", err)
	}
	// Copy active deck-card links whose variants are active
	const copyLinksQ = `INSERT INTO learning.deck_card (deck_id, card_id, position, updated_at)
		SELECT $1, dc.card_id, (ROW_NUMBER() OVER (ORDER BY dc.position, dc.id) - 1)::int, NOW()
		FROM learning.deck_card dc
		JOIN learning.flashcard_variant fv ON fv.id = dc.card_id
		WHERE dc.deck_id = $2 AND dc.deleted_at IS NULL AND fv.status = 'active'`
	if _, err := tx.Exec(ctx, copyLinksQ, d.ID, srcID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: copy deck-card links: %w", err)
	}
	// Create user_flashcard entries for new cards
	const createUserFlashcardsQ = `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
		SELECT $1, dc.card_id, 'new', NOW(), NOW()
		FROM learning.deck_card dc
		WHERE dc.deck_id = $2 AND dc.deleted_at IS NULL
		ON CONFLICT (user_id, card_id) DO NOTHING`
	if _, err := tx.Exec(ctx, createUserFlashcardsQ, userID, d.ID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: create user flashcards: %w", err)
	}
	// Get card count
	const countQ = `SELECT COUNT(*) FROM learning.deck_card WHERE deck_id = $1 AND deleted_at IS NULL`
	if err := tx.QueryRow(ctx, countQ, d.ID).Scan(&d.CardCount); err != nil {
		return nil, fmt.Errorf("flashcarddeck: count cards: %w", err)
	}
	if _, err := tx.Exec(ctx, `UPDATE learning.deck SET clone_count = clone_count + 1 WHERE id = $1`, srcID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: increment source clone count: %w", err)
	}
	watermark, err := AdvanceDeckWatermarkTx(ctx, tx, userID, d.ID)
	if err != nil {
		return nil, err
	}
	d.UpdatedAt = watermark
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return &d, nil
}

// PreviewGenerateCount returns the number of canonical content items matching the generation filters.
func (s *Store) PreviewGenerateCount(ctx context.Context, input GenerateDeckInput) (*PreviewCountResult, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	jlptLevels, kanjiLevels := normalizeLevels(input.Levels)
	const countQ = `WITH candidates AS (
		SELECT 'lexeme'::text AS source_type, l.id, l.headword AS front,
			COALESCE(NULLIF(l.short_meaning_vi,''),NULLIF(l.kanji_meaning_vi,''),'') AS back, COALESCE(l.reading,'') AS reading
		FROM content.lexeme l
		WHERE l.status='active' AND ($1::text[] IS NULL OR 'lexeme'=ANY($1))
			AND ($2::text[] IS NULL OR string_to_array(l.jlpt_level,',') && $2)
		UNION ALL
		SELECT 'grammar', g.id, g.pattern, g.meaning_vi, ''
		FROM content.grammar_point g
		WHERE g.status='active' AND ($1::text[] IS NULL OR 'grammar'=ANY($1))
			AND ($2::text[] IS NULL OR string_to_array(g.jlpt_level,',') && $2)
		UNION ALL
		SELECT 'kanji', k.id, k.character, concat_ws('; ', NULLIF(k.meaning_vi,''), NULLIF(k.gloss_vi,'')),
			CASE WHEN NULLIF(k.onyomi,'') IS NOT NULL AND NULLIF(k.kunyomi,'') IS NOT NULL THEN k.onyomi || ' / ' || k.kunyomi
				ELSE COALESCE(NULLIF(k.onyomi,''),k.kunyomi,'') END
		FROM content.kanji k
		WHERE k.status='active' AND ($1::text[] IS NULL OR 'kanji'=ANY($1))
			AND ($3::int[] IS NULL OR k.level=ANY($3))
	) SELECT COUNT(*) FROM candidates`
	var count int
	if err := s.db.QueryRow(ctx, countQ, input.SourceTypes, jlptLevels, kanjiLevels).Scan(&count); err != nil {
		return nil, fmt.Errorf("flashcarddeck: preview count: %w", err)
	}
	return &PreviewCountResult{AvailableCount: count}, nil
}

func normalizeLevels(levels []string) ([]string, []int) {
	if len(levels) == 0 {
		return nil, nil
	}
	jlptSet := make(map[string]struct{})
	kanjiSet := make(map[int]struct{})
	for _, raw := range levels {
		level := strings.ToUpper(strings.TrimSpace(raw))
		level = strings.TrimSuffix(level, "+")
		digits := strings.TrimLeft(level, "JN")
		if digits == "" {
			digits = level
		}
		var n int
		if _, err := fmt.Sscanf(digits, "%d", &n); err != nil || n < 1 || n > 5 {
			continue
		}
		kanjiSet[n] = struct{}{}
		jlptSet[fmt.Sprintf("N%d", n)] = struct{}{}
		jlptSet[fmt.Sprintf("J%d", n)] = struct{}{}
	}
	if len(jlptSet) == 0 {
		return nil, nil
	}
	jlptLevels := make([]string, 0, len(jlptSet))
	for level := range jlptSet {
		jlptLevels = append(jlptLevels, level)
	}
	kanjiLevels := make([]int, 0, len(kanjiSet))
	for level := range kanjiSet {
		kanjiLevels = append(kanjiLevels, level)
	}
	return jlptLevels, kanjiLevels
}

// candidate is canonical content chosen for generation, with the curated variant that overrides its wording, if any.
type candidate struct {
	sourceType, sourceID, front, back, reading           string
	variantID, variantFront, variantBack, variantReading *string
}

// GenerateDeck auto-generates a deck from canonical dictionary content matching the filters.
// A curated active variant keeps its wording; otherwise the canonical headword and meaning are used.
// Reversed directions reuse or create the matching variant. It returns ErrNoMatches without creating
// a deck when the filters match no content.
func (s *Store) GenerateDeck(ctx context.Context, input GenerateDeckInput) (*Deck, error) {
	ctx, cancel := context.WithTimeout(ctx, 15*time.Second)
	defer cancel()
	limit := input.Limit
	if limit <= 0 || limit > 500 {
		limit = 50
	}
	jlptLevels, kanjiLevels := normalizeLevels(input.Levels)
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	const selectQ = `WITH candidates AS (
		SELECT 'lexeme'::text AS source_type, l.id, l.headword AS front,
			COALESCE(NULLIF(l.short_meaning_vi,''),NULLIF(l.kanji_meaning_vi,''),'') AS back, COALESCE(l.reading,'') AS reading
		FROM content.lexeme l
		WHERE l.status='active' AND ($1::text[] IS NULL OR 'lexeme'=ANY($1))
			AND ($2::text[] IS NULL OR string_to_array(l.jlpt_level,',') && $2)
		UNION ALL
		SELECT 'grammar', g.id, g.pattern, g.meaning_vi, ''
		FROM content.grammar_point g
		WHERE g.status='active' AND ($1::text[] IS NULL OR 'grammar'=ANY($1))
			AND ($2::text[] IS NULL OR string_to_array(g.jlpt_level,',') && $2)
		UNION ALL
		SELECT 'kanji', k.id, k.character, concat_ws('; ', NULLIF(k.meaning_vi,''), NULLIF(k.gloss_vi,'')),
			CASE WHEN NULLIF(k.onyomi,'') IS NOT NULL AND NULLIF(k.kunyomi,'') IS NOT NULL THEN k.onyomi || ' / ' || k.kunyomi
				ELSE COALESCE(NULLIF(k.onyomi,''),k.kunyomi,'') END
		FROM content.kanji k
		WHERE k.status='active' AND ($1::text[] IS NULL OR 'kanji'=ANY($1))
			AND ($3::int[] IS NULL OR k.level=ANY($3))
	) SELECT c.source_type, c.id::text, c.front, c.back, c.reading,
			v.id::text, v.front_text, v.back_text, v.reading
		FROM (SELECT * FROM candidates ORDER BY RANDOM() LIMIT $4) c
		LEFT JOIN LATERAL (
			SELECT fv.id, fv.front_text, fv.back_text, fv.reading FROM learning.flashcard_variant fv
			WHERE fv.source_type = c.source_type AND fv.source_id = c.id AND fv.status = 'active'
			ORDER BY fv.updated_at DESC, fv.id LIMIT 1
		) v ON TRUE`
	rows, err := tx.Query(ctx, selectQ, input.SourceTypes, jlptLevels, kanjiLevels, limit)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: select content: %w", err)
	}
	defer rows.Close()
	var candidates []candidate
	for rows.Next() {
		var c candidate
		if err := rows.Scan(&c.sourceType, &c.sourceID, &c.front, &c.back, &c.reading,
			&c.variantID, &c.variantFront, &c.variantBack, &c.variantReading); err != nil {
			return nil, fmt.Errorf("flashcarddeck: scan content: %w", err)
		}
		candidates = append(candidates, c)
	}
	if err := rows.Err(); err != nil {
		return nil, fmt.Errorf("flashcarddeck: iterate content: %w", err)
	}
	rows.Close()
	if len(candidates) == 0 {
		return nil, ErrNoMatches
	}
	// Create the deck
	const createQ = `INSERT INTO learning.deck (owner_user_id, title_vi, visibility, status, updated_at)
		VALUES ($1, $2, 'private', 'active', NOW()) RETURNING id, created_at, updated_at`
	var d Deck
	d.UserID = &input.UserID
	d.Name = input.Name
	d.Status = "active"
	if err := tx.QueryRow(ctx, createQ, input.UserID, input.Name).Scan(&d.ID, &d.CreatedAt, &d.UpdatedAt); err != nil {
		return nil, fmt.Errorf("flashcarddeck: create generated deck: %w", err)
	}
	// Insert deck-card links and user_flashcard entries
	for i, c := range candidates {
		reverse := input.Direction == "vn_to_jp" || (input.Direction == "both" && i%2 == 1)
		cardID, err := resolveCardVariant(ctx, tx, c, reverse)
		if err != nil {
			return nil, fmt.Errorf("flashcarddeck: resolve card for %s %s: %w", c.sourceType, c.sourceID, err)
		}
		const linkQ = `INSERT INTO learning.deck_card (deck_id, card_id, position) VALUES ($1, $2, $3)`
		if _, err := tx.Exec(ctx, linkQ, d.ID, cardID, i); err != nil {
			return nil, fmt.Errorf("flashcarddeck: link card: %w", err)
		}
		const ufQ = `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
			VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`
		if _, err := tx.Exec(ctx, ufQ, input.UserID, cardID); err != nil {
			return nil, fmt.Errorf("flashcarddeck: create user flashcard: %w", err)
		}
	}
	d.CardCount = len(candidates)
	d.Count.Cards = d.CardCount
	watermark, err := AdvanceDeckWatermarkTx(ctx, tx, input.UserID, d.ID)
	if err != nil {
		return nil, err
	}
	d.UpdatedAt = watermark
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return &d, nil
}

// resolveCardVariant returns the active variant that carries the candidate's card. The curated variant
// is reused when it exists and the direction is not reversed; otherwise the matching texts are reused or created.
func resolveCardVariant(ctx context.Context, tx pgx.Tx, c candidate, reverse bool) (string, error) {
	if c.variantID != nil && !reverse {
		return *c.variantID, nil
	}
	front, back, reading := c.front, c.back, c.reading
	if c.variantID != nil {
		front, back, reading = *c.variantFront, *c.variantBack, stringOrEmpty(c.variantReading)
	}
	if reverse {
		front, back = back, front
	}
	return ensureCardVariant(ctx, tx, c.sourceType, c.sourceID, front, back, reading)
}

// ensureCardVariant returns the active variant with these texts, creating it when absent.
func ensureCardVariant(ctx context.Context, tx pgx.Tx, sourceType, sourceID, front, back, reading string) (string, error) {
	const findQ = `SELECT id::text FROM learning.flashcard_variant
		WHERE source_type=$1 AND source_id=$2 AND front_text=$3 AND back_text=$4 AND status='active' LIMIT 1`
	var id string
	err := tx.QueryRow(ctx, findQ, sourceType, sourceID, front, back).Scan(&id)
	if err == nil {
		return id, nil
	}
	if !errors.Is(err, pgx.ErrNoRows) {
		return "", fmt.Errorf("find variant: %w", err)
	}
	const insertQ = `INSERT INTO learning.flashcard_variant (source_type,source_id,front_text,back_text,reading,status,updated_at)
		VALUES ($1,$2,$3,$4,$5,'active',NOW()) RETURNING id::text`
	if err := tx.QueryRow(ctx, insertQ, sourceType, sourceID, front, back, nullIfEmpty(reading)).Scan(&id); err != nil {
		return "", fmt.Errorf("insert variant: %w", err)
	}
	return id, nil
}

func stringOrEmpty(value *string) string {
	if value == nil {
		return ""
	}
	return *value
}

// SuggestCards returns card suggestions for manual deck composition.
func (s *Store) SuggestCards(ctx context.Context, input SuggestCardsInput) ([]SuggestedCard, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	limit := input.Limit
	if limit <= 0 || limit > 50 {
		limit = 20
	}
	const q = `SELECT id, source_type, source_id, front_text, back_text, reading
		FROM learning.flashcard_variant
		WHERE status = 'active'
		AND ((source_type='lexeme' AND EXISTS (SELECT 1 FROM content.lexeme l WHERE l.id=source_id AND l.status='active')) OR
			(source_type='grammar' AND EXISTS (SELECT 1 FROM content.grammar_point g WHERE g.id=source_id AND g.status='active')) OR
			(source_type='kanji' AND EXISTS (SELECT 1 FROM content.kanji k WHERE k.id=source_id AND k.status='active')))
		AND ($1::text[] IS NULL OR source_type = ANY($1))
		AND ($2 = '' OR front_text ILIKE '%' || $2 || '%' OR back_text ILIKE '%' || $2 || '%')
		ORDER BY RANDOM() LIMIT $3`
	rows, err := s.db.Query(ctx, q, input.SourceTypes, input.Query, limit)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: suggest cards: %w", err)
	}
	defer rows.Close()
	var cards []SuggestedCard
	for rows.Next() {
		var c SuggestedCard
		if err := rows.Scan(&c.VariantID, &c.SourceType, &c.SourceID, &c.FrontText, &c.BackText, &c.Reading); err != nil {
			return nil, fmt.Errorf("flashcarddeck: scan suggested card: %w", err)
		}
		cards = append(cards, c)
	}
	if cards == nil {
		cards = []SuggestedCard{}
	}
	return cards, nil
}

// CreateCardFromContent creates a single flashcard variant and links it to a deck.
func (s *Store) CreateCardFromContent(ctx context.Context, input CreateCardFromContentInput) (*SuggestedCard, error) {
	ctx, cancel := context.WithTimeout(ctx, 5*time.Second)
	defer cancel()
	tx, err := s.db.Begin(ctx)
	if err != nil {
		return nil, fmt.Errorf("flashcarddeck: begin tx: %w", err)
	}
	defer tx.Rollback(ctx)
	var canonicalDeckID string
	if err := tx.QueryRow(ctx, `SELECT id::text FROM learning.deck WHERE id=$1 AND owner_user_id=$2 AND status='active' FOR UPDATE`, input.DeckID, input.UserID).Scan(&canonicalDeckID); err != nil {
		if errors.Is(err, pgx.ErrNoRows) {
			return nil, ErrNotOwner
		}
		return nil, fmt.Errorf("flashcarddeck: verify deck ownership: %w", err)
	}
	input.DeckID = canonicalDeckID
	var canonicalSource bool
	if err := tx.QueryRow(ctx, `SELECT
		($1='lexeme' AND EXISTS (SELECT 1 FROM content.lexeme WHERE id=$2 AND status='active')) OR
		($1='grammar' AND EXISTS (SELECT 1 FROM content.grammar_point WHERE id=$2 AND status='active')) OR
		($1='kanji' AND EXISTS (SELECT 1 FROM content.kanji WHERE id=$2 AND status='active')) OR
		($1='magazine_vocab' AND EXISTS (SELECT 1 FROM daily.magazine_vocab_item v
			JOIN daily.magazine_article a ON a.id=v.article_id WHERE v.id=$2 AND a.status='published'))`, input.SourceType, input.SourceID).Scan(&canonicalSource); err != nil {
		return nil, fmt.Errorf("flashcarddeck: verify canonical source: %w", err)
	}
	if !canonicalSource {
		return nil, ErrNotFound
	}
	// Keep card text private to this learner's deck; the validated canonical row is only its source.
	const insertQ = `INSERT INTO learning.flashcard_variant (source_type, source_id, front_text, back_text, reading, status, updated_at)
		VALUES ('custom', $1, $2, $3, $4, 'active', NOW()) RETURNING id`
	var variantID string
	if err := tx.QueryRow(ctx, insertQ, input.DeckID, input.FrontText, input.BackText, input.Reading).Scan(&variantID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: create variant: %w", err)
	}
	// Link to deck
	const linkQ = `INSERT INTO learning.deck_card (deck_id, card_id, position, client_updated_at, updated_at)
		VALUES ($1, $2, COALESCE((SELECT MAX(position)+1 FROM learning.deck_card WHERE deck_id = $1 AND deleted_at IS NULL), 0), NOW(), NOW())`
	if _, err := tx.Exec(ctx, linkQ, input.DeckID, variantID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: link to deck: %w", err)
	}
	// Bump deck client_updated_at; AdvanceDeckWatermarkTx advances updated_at monotonically at commit.
	if _, err := tx.Exec(ctx, `UPDATE learning.deck SET raw_client_updated_at = NOW(), client_updated_at = NOW() WHERE id = $1`, input.DeckID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: touch deck after adding content card: %w", err)
	}
	// Create user flashcard entry
	const ufQ = `INSERT INTO learning.user_flashcard (user_id, card_id, state, due_at, updated_at)
		VALUES ($1, $2, 'new', NOW(), NOW()) ON CONFLICT (user_id, card_id) DO NOTHING`
	if _, err := tx.Exec(ctx, ufQ, input.UserID, variantID); err != nil {
		return nil, fmt.Errorf("flashcarddeck: create user flashcard: %w", err)
	}
	if _, err := AdvanceDeckWatermarkTx(ctx, tx, input.UserID, input.DeckID); err != nil {
		return nil, err
	}
	if err := tx.Commit(ctx); err != nil {
		return nil, fmt.Errorf("flashcarddeck: commit: %w", err)
	}
	return &SuggestedCard{
		VariantID:  variantID,
		SourceType: "custom",
		SourceID:   input.DeckID,
		FrontText:  input.FrontText,
		BackText:   input.BackText,
		Reading:    input.Reading,
	}, nil
}

func generateShareToken() (string, error) {
	data := make([]byte, 32)
	if _, err := rand.Read(data); err != nil {
		return "", err
	}
	return base64.RawURLEncoding.EncodeToString(data), nil
}
