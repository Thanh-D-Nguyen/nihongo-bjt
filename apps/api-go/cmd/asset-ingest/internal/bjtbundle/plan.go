package bjtbundle

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"path/filepath"
	"slices"
	"strings"
	"unicode"

	"github.com/google/uuid"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/optionshuffle"
)

type Counts struct{ Audio, Images, PriorImages int }
type Item struct {
	ID, QuestionID, Path, SHA256, MIME, Provider string
	Bytes                                        int
	Provenance                                   json.RawMessage
	// Alt is learner alt text to write when the question has none.
	Alt string `json:",omitempty"`
}
type Plan struct {
	ManifestSHA, SourceSHA string
	Evidence
	LCMismatches int
	Questions    []Question `json:"-"`
	QuestionIDs  []string   `json:"-"`
	Complete     bool
	Sections     map[string]Counts
	Items        []Item `json:"-"`
}

// Inspect allows missing files only on an offline inventory. Bad files always fail.
func Inspect(root, source string, partial bool, pin ...string) (Plan, error) {
	return inspect(root, source, io.Discard, partial, pin...)
}

func stagePlan(original []bundleSource, rows []bundleRow, sha string, source ...string) (Plan, error) {
	p := Plan{ManifestSHA: sha, Sections: map[string]Counts{}}
	p.SourceSHA = PublishedSHA
	if len(source) > 0 {
		p.SourceSHA = source[0]
	}
	if len(source) > 1 {
		p.SidecarSHA = source[1]
	}
	p.Questions = original
	for i, q := range rows {
		original[i].Sort()
		if original[i].Flags.Order != nil {
			if _, err := displayOptions(original[i]); err != nil {
				return Plan{}, err
			}
		}
		if strings.HasPrefix(q.Section, "LC_") && !readingMatches(original[i], q) {
			p.LCMismatches++
		}
		p.QuestionIDs = append(p.QuestionIDs, q.ID)
		c := p.Sections[q.Section]
		for _, f := range []*bundleFile{q.Audio, q.Image} {
			if f == nil {
				continue
			}
			if !bjtBoundText(f.Provider, 64) {
				return Plan{}, errors.New("invalid media.asset provider")
			}
			mime := "image/webp"
			transcript, alt := "", ""
			if f == q.Audio {
				mime = "audio/mpeg"
				c.Audio++
				transcript = q.Script
			} else {
				c.Images++
				// Coordinator R2: keep the legacy J5 links; never stage a replacement.
				if original[i].ImageURL != nil && *original[i].ImageURL != "" {
					c.PriorImages++
					continue
				}
				if original[i].Alt == "" {
					alt = f.Alt
				}
			}
			id := uuid.NewSHA1(uuid.NameSpaceURL, []byte("bjt-staging:"+sha+":"+f.Path)).String()
			provenance, err := json.Marshal(map[string]any{"sidecar": p.SidecarSHA, "source": p.SourceSHA, "manifest": sha, "questionId": q.ID, "section": q.Section, "test": q.Test, "file": f, "script": transcript})
			if err != nil {
				return Plan{}, err
			}
			p.Items = append(p.Items, Item{ID: id, QuestionID: q.ID, Path: f.Path, SHA256: f.SHA256, MIME: mime, Provider: f.Provider, Bytes: f.Bytes, Provenance: provenance, Alt: alt})
		}
		p.Sections[q.Section] = c
	}
	return p, nil
}

// Read rechecks the bytes immediately before exclusive publication.
func (x Item) Read(root string) ([]byte, error) {
	data, err := readBundleFile(filepath.Join(root, x.Path), 12<<20)
	if err != nil || len(data) != x.Bytes || bundleSHA(data) != x.SHA256 {
		return nil, errors.New("BJT file changed: " + x.Path)
	}
	return data, nil
}

func (p Plan) Blockers() []string {
	var reasons []string
	if p.LCMismatches != 0 {
		reasons = append(reasons, fmt.Sprintf("LC reading order: %d/303 mismatches", p.LCMismatches))
	}
	if !p.Complete {
		reasons = append(reasons, "incomplete bundle")
	}
	if p.SidecarRows != 504 || p.VerifiedAudio != 504 || p.SidecarSHA == "" {
		reasons = append(reasons, fmt.Sprintf("audio rights: %d/504 sidecar rows, %d verified", p.SidecarRows, p.VerifiedAudio))
	}
	if p.VerifiedImages != 600 {
		reasons = append(reasons, fmt.Sprintf("image rights: %d/600 verified", p.VerifiedImages))
	}
	return reasons
}

func (q Question) Sort() {
	slices.SortFunc(q.Options, func(a, b Option) int { return strings.Compare(a.Key, b.Key) })
}

var spokenForms = strings.NewReplacer("○○", "まるまる", "△△", "さんかくさんかく", "USB", "ユーエスビー")

func spoken(s string) string {
	return strings.Map(func(r rune) rune {
		if unicode.IsSpace(r) || unicode.IsPunct(r) || r == '→' {
			return -1
		}
		return r
	}, spokenForms.Replace(s))
}

func displayOptions(q Question) ([]Option, error) {
	return optionshuffle.Display(q.Options, q.ID, q.Flags.Order, func(o Option) string { return o.Key })
}

func readingMatches(q Question, m bundleRow) bool {
	if len(q.Options) != 4 || len(m.Turns) < 4 {
		return false
	}
	var lines []string
	for _, turn := range m.Turns {
		lines = append(lines, turn.Text)
	}
	if strings.Join(lines, "\n") != m.Script {
		return false
	}
	seen := map[string]bool{}
	options, err := displayOptions(q)
	if err != nil {
		return false
	}
	for i, o := range options {
		text, ok := strings.CutPrefix(lines[len(lines)-4+i], fmt.Sprintf("%d番。", i+1))
		key := spoken(o.Text)
		if !ok || key == "" || seen[key] || key != spoken(text) || q.Options[i].Key != string("ABCD"[i]) {
			return false
		}
		seen[key] = true
	}
	return true
}
