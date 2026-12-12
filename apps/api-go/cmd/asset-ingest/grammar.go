package main

import (
	"archive/zip"
	"bufio"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"maps"
	"os"
	"path"
	"regexp"
	"slices"
	"strconv"
	"strings"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/grammarart"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
)

type sceneKind string

const (
	grammarScenes sceneKind = "grammar"
	exampleScenes sceneKind = "example"
)

type sceneManifest struct {
	Batch     string        `json:"batchId"`
	Total     int           `json:"totalCount"`
	Completed int           `json:"completedCount"`
	Pass      int           `json:"passCount"`
	Flagged   int           `json:"flaggedCount"`
	Items     []imageResult `json:"items"`
}

type sceneRegistryEntry struct {
	GrammarID string `json:"grammarId"`
	File      string `json:"file"`
	imageResult
}

type sceneRegistry struct {
	Batch          string               `json:"batch"`
	License        string               `json:"license"`
	ManifestSHA256 string               `json:"manifestSha256"`
	Entries        []sceneRegistryEntry `json:"entries"`
}

func sceneAssets(kind sceneKind, members map[string]*zip.File, indexPath, reviewedMissing string, includeFlagged bool) ([]asset, error) {
	raw, err := readMember(members["results_manifest.json"], 16<<20)
	if err != nil {
		return nil, fmt.Errorf("read results_manifest.json: %w", err)
	}
	var manifest sceneManifest
	if err := json.Unmarshal(raw, &manifest); err != nil {
		return nil, fmt.Errorf("decode results_manifest.json: %w", err)
	}
	batch := string(kind) + "-scenes-20261210"
	count := 2163
	if kind == exampleScenes {
		count = 2161
	}
	if manifest.Batch != batch || manifest.Total != count ||
		manifest.Completed != count || len(manifest.Items) != count {
		return nil, fmt.Errorf("expected %d completed images for %s, got batch=%q total=%d completed=%d rows=%d",
			count, batch, manifest.Batch, manifest.Total, manifest.Completed, len(manifest.Items))
	}
	index, err := loadGrammarIndex(indexPath)
	if err != nil {
		return nil, fmt.Errorf("read active grammar index: %w", err)
	}
	expectedMissing := make(map[string]bool)
	if reviewedMissing != "" {
		for _, entry := range strings.Split(reviewedMissing, ",") {
			key := grammarItemKey(entry)
			if kind == exampleScenes {
				key = grammarSourceNumber(entry)
			}
			if key == "" || expectedMissing[key] {
				return nil, fmt.Errorf("invalid or duplicate reviewed missing %s ID %q", kind, entry)
			}
			expectedMissing[key] = true
		}
	}
	return mapScenes(kind, manifest, members, index, expectedMissing, sha256.Sum256(raw), includeFlagged)
}

func mapScenes(kind sceneKind, manifest sceneManifest, members map[string]*zip.File, index map[string]string, expectedMissing map[string]bool, digest [sha256.Size]byte, includeFlagged bool) ([]asset, error) {
	registry := sceneRegistry{Batch: manifest.Batch, License: "Kiokoto Original (All Rights Reserved)", ManifestSHA256: fmt.Sprintf("%x", digest)}
	assets := make([]asset, 0, len(manifest.Items)+1)
	seenKeys, seenIDs, imageMembers := make(map[string]bool), make(map[string]bool), make(map[string]bool)
	missing := make(map[string]bool)
	pass, flagged := 0, 0
	for _, item := range manifest.Items {
		key := kind.itemKey(item.ID)
		if key == "" {
			return nil, fmt.Errorf("unrecognized %s item ID %q", kind, item.ID)
		}
		id := index[key]
		if seenKeys[key] || (id != "" && seenIDs[id]) {
			return nil, fmt.Errorf("duplicate %s item or target UUID: %q", kind, item.ID)
		}
		seenKeys[key] = true
		if id == "" {
			missing[key] = true
			fmt.Printf("unknown or inactive %s item: %q\n", kind, item.ID)
		} else {
			seenIDs[id] = true
		}

		member := "images/" + item.Path
		if !validScenePath(item) || imageMembers[member] {
			return nil, fmt.Errorf("unsafe image path or duplicate image: %q for %q", item.Path, item.ID)
		}
		imageMembers[member] = true
		entry := asset{member: member, validate: item.valid, max: kanjiart.MaxServeBytes, format: "webp_pipe"}
		switch item.QC {
		case "PASS", "PASS_RETRY":
			pass++
		case "FLAGGED_REVIEW":
			flagged++
			if !includeFlagged {
				fmt.Printf("%s item withheld by factory QC: %q\n", kind, item.ID)
			}
		default:
			return nil, fmt.Errorf("unrecognized QC status %q for %s item %q", item.QC, kind, item.ID)
		}
		if id != "" && (item.QC != "FLAGGED_REVIEW" || includeFlagged) {
			entry.name = grammarart.Filename(id)
			registry.Entries = append(registry.Entries, sceneRegistryEntry{GrammarID: id, File: entry.name, imageResult: item})
		}
		assets = append(assets, entry)
	}
	if pass != manifest.Pass || flagged != manifest.Flagged {
		return nil, fmt.Errorf("%s manifest QC totals differ: observed %d approved, %d flagged", kind, pass, flagged)
	}
	if !maps.Equal(missing, expectedMissing) {
		return nil, fmt.Errorf("missing IDs differ from -%s-missing: unreviewed=%v not-missing=%v", kind,
			keysOnlyIn(missing, expectedMissing), keysOnlyIn(expectedMissing, missing))
	}
	if len(registry.Entries) == 0 {
		return nil, fmt.Errorf("no approved %s images mapped to active content", kind)
	}
	for name, file := range members {
		if strings.HasPrefix(name, "images/") && !file.FileInfo().IsDir() && !imageMembers[name] {
			return nil, fmt.Errorf("unlisted image ZIP member %q", name)
		}
	}
	fmt.Printf("%s rows=%d matched=%d publishable=%d flagged=%d missing=%d\n",
		kind, len(manifest.Items), len(seenIDs), len(registry.Entries), flagged, len(missing))
	data, err := json.MarshalIndent(registry, "", "  ")
	if err != nil {
		return nil, fmt.Errorf("encode %s image provenance: %w", kind, err)
	}
	registryName := manifest.Batch + ".registry.json"
	if includeFlagged {
		// Keep the opt-in provenance alongside any registry from the default ingest.
		registryName = manifest.Batch + ".include-flagged.registry.json"
	}
	provenance := asset{member: fmt.Sprintf("generated %s scene provenance", kind), name: registryName,
		generated: data, max: 16 << 20, validate: json.Valid}
	return append([]asset{provenance}, assets...), nil
}

// keysOnlyIn returns the sorted keys of a that are absent from b.
func keysOnlyIn(a, b map[string]bool) []string {
	var keys []string
	for key := range a {
		if !b[key] {
			keys = append(keys, key)
		}
	}
	slices.Sort(keys)
	return keys
}

func validScenePath(item imageResult) bool {
	// The factory emits <itemId>.webp with an optional level directory.
	basename := item.ID + ".webp"
	return item.Path == basename || (imagePath.MatchString(item.Path) && path.Base(item.Path) == basename)
}

// grammarLevelItemID matches the image factory item ID
// grammar-n<JLPT level>-<source key>; the source key is the captured number.
var grammarLevelItemID = regexp.MustCompile(`^grammar-n[1-5]-([0-9]+)$`)

var exampleLevelItemID = regexp.MustCompile(`^example-n[1-5]-([0-9]+)$`)

func (kind sceneKind) itemKey(id string) string {
	if kind == grammarScenes {
		return grammarItemKey(id)
	}
	if match := exampleLevelItemID.FindStringSubmatch(id); match != nil {
		return grammarSourceNumber(match[1])
	}
	return ""
}

// grammarItemKey returns the index key for a factory item ID: the numeric
// source key for grammar-n<level>-<n>, <n> or grammar-<n>, or the canonical
// UUID for <uuid> or grammar-<uuid>. It returns "" for any other form.
func grammarItemKey(itemID string) string {
	if match := grammarLevelItemID.FindStringSubmatch(itemID); match != nil {
		return grammarSourceNumber(match[1])
	}
	key := strings.TrimPrefix(itemID, "grammar-")
	if grammarart.Filename(key) != "" {
		return key
	}
	return grammarSourceNumber(key)
}

// grammarSourceNumber returns key if it is a canonical positive integer
// (no sign, no leading zero, fits uint64), otherwise "".
func grammarSourceNumber(key string) string {
	if number, err := strconv.ParseUint(key, 10, 64); err == nil && number > 0 && strconv.FormatUint(number, 10) == key {
		return key
	}
	return ""
}

func loadGrammarIndex(name string) (map[string]string, error) {
	if name == "-" {
		return readGrammarIndex(os.Stdin)
	}
	file, err := os.Open(name)
	if err != nil {
		return nil, err
	}
	defer file.Close()
	return readGrammarIndex(file)
}

func readGrammarIndex(reader io.Reader) (map[string]string, error) {
	index := make(map[string]string)
	scanner := bufio.NewScanner(reader)
	for line := 1; scanner.Scan(); line++ {
		source, id, ok := strings.Cut(scanner.Text(), "\t")
		if !ok || grammarart.Filename(id) == "" || (source != "" && grammarItemKey(source) != source) {
			return nil, fmt.Errorf("invalid grammar source key or UUID at index line %d", line)
		}
		if index[id] != "" || (source != "" && index[source] != "") {
			return nil, fmt.Errorf("duplicate source key or UUID at index line %d", line)
		}
		index[id] = id
		if source != "" {
			index[source] = id
		}
	}
	if err := scanner.Err(); err != nil {
		return nil, err
	}
	if len(index) == 0 {
		return nil, fmt.Errorf("active grammar index is empty")
	}
	return index, nil
}
