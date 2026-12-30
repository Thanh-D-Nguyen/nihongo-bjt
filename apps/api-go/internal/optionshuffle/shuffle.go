// Package optionshuffle provides deterministic serve-time option shuffling.
package optionshuffle

import (
	"crypto/sha256"
	"fmt"
	"math/rand/v2"
)

// Deterministic returns a deterministically Fisher-Yates shuffled copy of items
// driven by a SHA-256 + ChaCha8 PRNG seeded from seedParts.
//
// Callers must pass items in a canonical pre-shuffle order (for example SQL
// ORDER BY option_key) so repeated calls with the same seedParts always return
// the identical order without mutating the input slice.
func Deterministic[T any](items []T, seedParts ...string) []T {
	out := make([]T, len(items))
	copy(out, items)
	if len(out) <= 1 {
		return out
	}

	h := sha256.New()
	for i, part := range seedParts {
		if i > 0 {
			_, _ = h.Write([]byte{0})
		}
		_, _ = h.Write([]byte(part))
	}
	var seed [32]byte
	h.Sum(seed[:0])

	rng := rand.New(rand.NewChaCha8(seed))
	for i := len(out) - 1; i > 0; i-- {
		j := rng.IntN(i + 1)
		out[i], out[j] = out[j], out[i]
	}
	return out
}

// BJT fixes the displayed order to the narrated question across all sessions.
// Supply options in ascending original key order, including for history and print.
func BJT[T any](items []T, questionID string) []T {
	return Deterministic(items, "bjt-question", questionID)
}

// Display uses the private stored order when present. Legacy questions retain
// their UUID order. An invalid binding must never silently change grading.
func Display[T any](items []T, id string, order []string, key func(T) string) ([]T, error) {
	if order == nil {
		return BJT(items, id), nil
	}
	invalid := fmt.Errorf("invalid bjtDisplayPermutation for %s", id)
	if len(items) != 4 || len(order) != 4 {
		return nil, invalid
	}
	out := make([]T, 4)
	var used [4]bool
	for i, k := range order {
		if len(k) != 1 || k[0] < 'A' || k[0] > 'D' {
			return nil, invalid
		}
		j := k[0] - 'A'
		if used[j] || key(items[j]) != k {
			return nil, invalid
		}
		used[j] = true
		out[i] = items[j]
	}
	return out, nil
}
