package main

import (
	"fmt"
	"slices"
	"testing"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/optionshuffle"
)

func TestLCMapping(t *testing.T) {
	var rows []question
	keys := []string{"A", "B", "C", "D"}
	for i := 0; i < 303; i++ {
		q := question{ID: fmt.Sprintf("00000000-0000-4000-8000-%012d", i), Section: "LC_SCENE"}
		if i >= 105 {
			q.Section = "LC_STATEMENT"
		}
		if i >= 213 {
			q.Section = "LC_INTEGRATED"
		}
		for j := 3; j >= 0; j-- {
			q.Options = append(q.Options, struct{ Key string }{keys[j]})
		}
		rows = append(rows, q)
	}
	m, err := permutation(rows)
	if err != nil || len(m) != 303 {
		t.Fatalf("LC count %d, err %v", len(m), err)
	}
	var positions [4]int
	for _, q := range rows {
		order := m[q.ID]
		if !slices.Equal(order, optionshuffle.BJT(keys, q.ID)) || !slices.Equal(slices.Sorted(slices.Values(order)), keys) {
			t.Fatalf("bad order %v for %s", order, q.ID)
		}
		positions[slices.Index(order, "B")]++
	}
	for _, n := range positions {
		if n < 45 || n > 107 {
			t.Fatalf("degenerate B positions %v", positions)
		}
	}
	rows[0].Options[1].Key = "A"
	if _, err = permutation(rows); err == nil {
		t.Fatal("accepted duplicate key")
	}
}
