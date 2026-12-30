// Command bjt-lc-map emits original keys in the order used by the LC player.
package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"log"
	"os"
	"slices"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/optionshuffle"
)

type question struct {
	ID      string
	Section string `json:"section_code"`
	Options []struct{ Key string }
}

func permutation(rows []question) (map[string][]string, error) {
	want := map[string]int{"LC_SCENE": 105, "LC_STATEMENT": 108, "LC_INTEGRATED": 90}
	result := make(map[string][]string, 303)
	for _, q := range rows {
		if _, ok := want[q.Section]; !ok {
			continue
		}
		id, err := uuid.Parse(q.ID)
		if err != nil || id.String() != q.ID || result[q.ID] != nil {
			return nil, fmt.Errorf("invalid or duplicate LC id %q", q.ID)
		}
		var keys []string
		for _, o := range q.Options {
			keys = append(keys, o.Key)
		}
		slices.Sort(keys)
		if !slices.Equal(keys, []string{"A", "B", "C", "D"}) {
			return nil, fmt.Errorf("invalid keys for %s", q.ID)
		}
		result[q.ID] = optionshuffle.BJT(keys, q.ID)
		want[q.Section]--
	}
	for section, missing := range want {
		if missing != 0 {
			return nil, fmt.Errorf("%s count off by %d", section, missing)
		}
	}
	return result, nil
}

func main() {
	source := flag.String("source", "/tmp/bjt_published_20261221.json", "published BJT JSON")
	flag.Parse()
	b, err := os.ReadFile(*source)
	if err != nil {
		log.Fatal(err)
	}
	var rows []question
	if err = json.Unmarshal(b, &rows); err != nil {
		log.Fatal(err)
	}
	m, err := permutation(rows)
	if err != nil {
		log.Fatal(err)
	}
	enc := json.NewEncoder(os.Stdout)
	enc.SetIndent("", "  ")
	if err = enc.Encode(m); err != nil {
		log.Fatal(err)
	}
}
