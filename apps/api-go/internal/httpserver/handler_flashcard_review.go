package httpserver

import (
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/authn"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/flashcardreview"
)

// syncCapabilitiesHandler implements GET /api/flashcards/reviews/sync-capabilities.
func syncCapabilitiesHandler() http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if _, ok := authn.GetLearnerIdentity(r.Context()); !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(flashcardreview.DefaultSyncCapabilities())
	}
}

// getDueFlashcardsHandler implements GET /api/flashcards/reviews/due.
func getDueFlashcardsHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		limit := 50
		if l := r.URL.Query().Get("limit"); l != "" {
			if parsed, err := strconv.Atoi(l); err == nil && parsed > 0 {
				limit = parsed
			}
		}
		cards, err := store.GetDueFlashcards(r.Context(), identity.UserID, limit)
		if err != nil {
			logger.Error("get due flashcards", "error", err, "user_id", identity.UserID)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(cards)
	}
}

// submitReviewRequest is the JSON body for POST /api/flashcards/reviews/{userFlashcardId}.
type submitReviewRequest struct {
	Rating     string     `json:"rating"`
	ElapsedMs  *int       `json:"elapsedMs,omitempty"`
	ReviewedAt *time.Time `json:"reviewedAt,omitempty"`
}

// submitReviewHandler implements POST /api/flashcards/reviews/{userFlashcardId}.
func submitReviewHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		// Extract userFlashcardId from path
		parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")
		var ufID string
		for i, p := range parts {
			if p == "reviews" && i+1 < len(parts) &&
				parts[i+1] != "due" && parts[i+1] != "batch" &&
				parts[i+1] != "comeback-summary" && parts[i+1] != "sync-capabilities" &&
				parts[i+1] != "attempts" && parts[i+1] != "attempts:batch" {
				ufID = parts[i+1]
				break
			}
		}
		if ufID == "" {
			writeJSONError(w, "userFlashcardId required", http.StatusBadRequest)
			return
		}

		var req submitReviewRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeJSONError(w, "invalid request body", http.StatusBadRequest)
			return
		}
		validRatings := map[string]bool{"again": true, "hard": true, "good": true, "easy": true}
		if !validRatings[req.Rating] {
			writeJSONError(w, "invalid rating; must be again|hard|good|easy", http.StatusBadRequest)
			return
		}

		reviewedAt := time.Now()
		if req.ReviewedAt != nil {
			reviewedAt = *req.ReviewedAt
		}

		input := flashcardreview.ReviewInput{
			UserFlashcardID: ufID,
			Rating:          req.Rating,
			ElapsedMs:       req.ElapsedMs,
			ReviewedAt:      reviewedAt,
		}
		if err := store.SubmitReview(r.Context(), identity.UserID, input); err != nil {
			if errors.Is(err, flashcardreview.ErrNotFound) {
				writeJSONError(w, "user flashcard not found", http.StatusNotFound)
				return
			}
			logger.Error("submit flashcard review", "error", err, "user_flashcard_id", ufID)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]bool{"success": true})
	}
}

// batchReviewRequest is the JSON body for POST /api/flashcards/reviews/batch.
type batchReviewRequest struct {
	Items  []flashcardreview.BatchReviewItem `json:"items"`
	UserID string                            `json:"userId"`
}

// batchReviewHandler implements POST /api/flashcards/reviews/batch.
// Each item is processed idempotently in its own transaction using clientMutationId;
// returns {"results": [...]} matching both iOS BJTReviewSyncAPI and Web offline queue.
func batchReviewHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		var req batchReviewRequest
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeJSONError(w, "invalid request body", http.StatusBadRequest)
			return
		}
		if req.UserID != "" && req.UserID != identity.UserID {
			writeJSONError(w, "review batch learner does not match session", http.StatusConflict)
			return
		}
		if len(req.Items) == 0 || len(req.Items) > flashcardreview.MaxBatchItems {
			writeJSONError(w, "items array must contain between 1 and 100 entries", http.StatusBadRequest)
			return
		}

		now := time.Now().UTC()
		results := make([]flashcardreview.BatchReviewResult, 0, len(req.Items))
		for _, item := range req.Items {
			res := store.ApplyBatchReviewItem(r.Context(), identity.UserID, item, now)
			if !res.OK && res.Error == "internal error" {
				logger.Error("batch review item failed", "user_id", identity.UserID, "client_mutation_id", item.ClientMutationID)
			}
			results = append(results, res)
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{"results": results})
	}
}

// pushReviewAttemptsBatchHandler implements POST /api/flashcards/reviews/attempts:batch.
func pushReviewAttemptsBatchHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		var req struct {
			Items []flashcardreview.ReviewAttemptInput `json:"items"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
			writeJSONError(w, "invalid request body", http.StatusBadRequest)
			return
		}
		if len(req.Items) == 0 || len(req.Items) > flashcardreview.MaxBatchItems {
			writeJSONError(w, "items array must contain between 1 and 100 entries", http.StatusBadRequest)
			return
		}
		results := store.PushReviewAttemptsBatch(r.Context(), identity.UserID, req.Items, time.Now().UTC())
		for _, res := range results {
			if !res.OK && res.Error == "internal error" {
				logger.Error("review attempt batch item failed", "user_id", identity.UserID, "client_mutation_id", res.ClientMutationID)
			}
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(map[string]any{"results": results})
	}
}

// pullReviewAttemptsHandler implements GET /api/flashcards/reviews/attempts.
func pullReviewAttemptsHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		var afterSeq int64
		if raw := r.URL.Query().Get("afterSeq"); raw != "" {
			parsed, err := strconv.ParseInt(raw, 10, 64)
			if err != nil || parsed < 0 {
				writeJSONError(w, "invalid afterSeq", http.StatusBadRequest)
				return
			}
			afterSeq = parsed
		}
		limit := 500
		if raw := r.URL.Query().Get("limit"); raw != "" {
			parsed, err := strconv.Atoi(raw)
			if err != nil || parsed <= 0 {
				writeJSONError(w, "invalid limit", http.StatusBadRequest)
				return
			}
			limit = parsed
		}
		resp, err := store.PullReviewAttempts(r.Context(), identity.UserID, afterSeq, limit)
		if err != nil {
			logger.Error("pull review attempts", "error", err, "user_id", identity.UserID)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(resp)
	}
}

// getDistractorsHandler implements GET /api/flashcards/reviews/{userFlashcardId}/distractors.
func getDistractorsHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		// Extract userFlashcardId from path: .../reviews/{id}/distractors
		parts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")
		var ufID string
		for i, p := range parts {
			if p == "reviews" && i+2 < len(parts) && parts[i+2] == "distractors" {
				ufID = parts[i+1]
				break
			}
		}
		if ufID == "" {
			writeJSONError(w, "userFlashcardId required", http.StatusBadRequest)
			return
		}
		limit := 5
		requestedLimit := r.URL.Query().Get("n")
		if requestedLimit == "" {
			requestedLimit = r.URL.Query().Get("limit")
		}
		if requestedLimit != "" {
			if parsed, err := strconv.Atoi(requestedLimit); err == nil && parsed > 0 {
				limit = parsed
			}
		}
		distractors, err := store.GetDistractors(r.Context(), identity.UserID, ufID, limit)
		if err != nil {
			if errors.Is(err, flashcardreview.ErrNotFound) {
				writeJSONError(w, "user flashcard not found", http.StatusNotFound)
				return
			}
			logger.Error("get distractors", "error", err, "user_flashcard_id", ufID)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		items := make([]string, 0, len(distractors))
		for _, distractor := range distractors {
			items = append(items, distractor.Content)
		}
		_ = json.NewEncoder(w).Encode(map[string][]string{"items": items})
	}
}

// getComebackSummaryHandler implements GET /api/flashcards/reviews/comeback-summary.
func getComebackSummaryHandler(store *flashcardreview.Store, logger *slog.Logger) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		identity, ok := authn.GetLearnerIdentity(r.Context())
		if !ok {
			writeJSONError(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		summary, err := store.GetComebackSummary(r.Context(), identity.UserID)
		if err != nil {
			logger.Error("get comeback summary", "error", err, "user_id", identity.UserID)
			writeJSONError(w, "internal error", http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_ = json.NewEncoder(w).Encode(summary)
	}
}
