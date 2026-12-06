package httpserver

import (
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http"

	"github.com/go-chi/chi/v5"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcarddeck"
)

type deckReportSurface int

const (
	reportPublicDeck deckReportSurface = iota
	reportSharedDeck
	reportCard
)

func reportDeckHandler(store *flashcarddeck.Store, logger *slog.Logger) http.HandlerFunc {
	return reportUGCHandler(store, logger, reportPublicDeck)
}

func reportUGCHandler(store *flashcarddeck.Store, logger *slog.Logger, surface deckReportSurface) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		var req struct {
			Reason     string  `json:"reason"`
			ShareToken *string `json:"shareToken"`
			DeckID     *string `json:"deckId"`
		}
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1024))
		dec.DisallowUnknownFields()
		if err := dec.Decode(&req); err != nil || (req.Reason != "spam" && req.Reason != "abuse" && req.Reason != "sexual" && req.Reason != "other") {
			writeJSONError(w, "invalid reason", http.StatusBadRequest)
			return
		}
		var trailing json.RawMessage
		if err := dec.Decode(&trailing); !errors.Is(err, io.EOF) {
			writeJSONError(w, "invalid body", http.StatusBadRequest)
			return
		}
		if req.ShareToken != nil && (surface != reportCard || *req.ShareToken == "" || len(*req.ShareToken) > 64) {
			writeJSONError(w, "invalid shareToken", http.StatusBadRequest)
			return
		}
		if req.DeckID != nil {
			deckID, err := uuid.Parse(*req.DeckID)
			if surface != reportCard || err != nil {
				writeJSONError(w, "invalid deckId", http.StatusBadRequest)
				return
			}
			canonical := deckID.String()
			req.DeckID = &canonical
		}
		ctx := r.Context()
		var err error
		switch surface {
		case reportPublicDeck:
			deckID, parseErr := uuid.Parse(extractPathParam(r.URL.Path, "decks", 1))
			if parseErr != nil {
				writeJSONError(w, "invalid deckId", http.StatusBadRequest)
				return
			}
			err = store.ReportDeck(ctx, identity.UserID, deckID.String(), req.Reason)
		case reportSharedDeck:
			err = store.ReportSharedDeck(ctx, identity.UserID, chi.URLParam(r, "token"), req.Reason)
		case reportCard:
			cardID, parseErr := uuid.Parse(chi.URLParam(r, "cardId"))
			if parseErr != nil {
				writeJSONError(w, "invalid cardId", http.StatusBadRequest)
				return
			}
			err = store.ReportCard(ctx, identity.UserID, cardID.String(), req.DeckID, req.ShareToken, req.Reason)
		}
		if err != nil {
			writeDeckModerationError(w, logger, "report flashcard content", err)
			return
		}
		writeJSON(w, http.StatusOK, map[string]bool{"success": true})
	}
}

func blockDeckAuthorHandler(store *flashcarddeck.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		deckID := extractPathParam(r.URL.Path, "decks", 1)
		if _, err := uuid.Parse(deckID); err != nil {
			writeJSONError(w, "invalid deckId", http.StatusBadRequest)
			return
		}
		if err := store.BlockDeckAuthor(r.Context(), identity.UserID, deckID); err != nil {
			writeDeckModerationError(w, logger, "block deck author", err)
			return
		}
		writeJSON(w, http.StatusOK, map[string]bool{"success": true})
	}
}

func blockSharedDeckAuthorHandler(store *flashcarddeck.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		if err := store.BlockSharedDeckAuthor(r.Context(), identity.UserID, chi.URLParam(r, "token")); err != nil {
			writeDeckModerationError(w, logger, "block shared deck author", err)
			return
		}
		writeJSON(w, http.StatusOK, map[string]bool{"success": true})
	}
}

func listAuthorBlocksHandler(store *flashcarddeck.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		blocks, err := store.ListAuthorBlocks(r.Context(), identity.UserID)
		if err != nil {
			writeDeckModerationError(w, logger, "list blocked authors", err)
			return
		}
		if blocks == nil {
			blocks = []flashcarddeck.AuthorBlock{}
		}
		writeJSON(w, http.StatusOK, map[string]any{"blocks": blocks})
	}
}

func unblockAuthorHandler(store *flashcarddeck.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		authorID, err := uuid.Parse(chi.URLParam(r, "authorId"))
		if err != nil {
			writeJSONError(w, "invalid authorId", http.StatusBadRequest)
			return
		}
		if err := store.UnblockAuthor(r.Context(), identity.UserID, authorID.String()); err != nil {
			writeDeckModerationError(w, logger, "unblock author", err)
			return
		}
		w.WriteHeader(http.StatusNoContent)
	}
}

func writePublicationRejection(w http.ResponseWriter, err error) bool {
	if flashcarddeck.IsPublicationTooLong(err) {
		writeJSON(w, http.StatusUnprocessableEntity, map[string]string{
			"code":  "deck_publication_too_long",
			"error": "Public deck text is limited to 8192 bytes for the titles and descriptions together, 8192 bytes per card, and 131072 bytes across all text in a published deck. Shorten the text or keep the deck private.",
		})
		return true
	}
	if !flashcarddeck.IsPublicationRejected(err) {
		return false
	}
	writeJSON(w, http.StatusUnprocessableEntity, map[string]string{
		"code":  "deck_publication_rejected",
		"error": "This deck contains text or images that cannot be published. Edit the content or keep the deck private.",
	})
	return true
}

func writeDeckModerationError(w http.ResponseWriter, logger *slog.Logger, operation string, err error) {
	if errors.Is(err, flashcarddeck.ErrNotFound) {
		writeJSONError(w, "deck not found", http.StatusNotFound)
		return
	}
	logger.Error(operation, "error", err)
	writeJSONError(w, "internal error", http.StatusInternalServerError)
}
