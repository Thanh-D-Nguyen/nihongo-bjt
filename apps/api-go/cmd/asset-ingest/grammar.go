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

const (
	grammarSceneBatch = "grammar-scenes-20261210"
	grammarSceneCount = 2163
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

func grammarSceneAssets(members map[string]*zip.File, indexPath, reviewedMissing string) ([]asset, error) {
	raw, err := readMember(members["results_manifest.json"], 16<<20)
	if err != nil {
		return nil, fmt.Errorf("read results_manifest.json: %w", err)
	}
	var manifest sceneManifest
	if err := json.Unmarshal(raw, &manifest); err != nil {
		return nil, fmt.Errorf("decode results_manifest.json: %w", err)
	}
	if manifest.Batch != grammarSceneBatch || manifest.Total != grammarSceneCount ||
		manifest.Completed != grammarSceneCount || len(manifest.Items) != grammarSceneCount {
		return nil, fmt.Errorf("expected %d completed images for %s, got batch=%q total=%d completed=%d rows=%d",
			grammarSceneCount, grammarSceneBatch, manifest.Batch, manifest.Total, manifest.Completed, len(manifest.Items))
	}
	index, err := loadGrammarIndex(indexPath)
	if err != nil {
		return nil, fmt.Errorf("read active grammar index: %w", err)
	}
	expectedMissing := make(map[string]bool)
	if reviewedMissing != "" {
		for _, entry := range strings.Split(reviewedMissing, ",") {
			key := grammarItemKey(entry)
			if key == "" || expectedMissing[key] {
				return nil, fmt.Errorf("invalid or duplicate reviewed missing grammar ID %q", entry)
			}
			expectedMissing[key] = true
		}
	}
	return mapGrammarScenes(manifest, members, index, expectedMissing, sha256.Sum256(raw))
}

func mapGrammarScenes(manifest sceneManifest, members map[string]*zip.File, index map[string]string, expectedMissing map[string]bool, digest [sha256.Size]byte) ([]asset, error) {
	registry := sceneRegistry{Batch: manifest.Batch, License: "Kiokoto Original (All Rights Reserved)", ManifestSHA256: fmt.Sprintf("%x", digest)}
	assets := make([]asset, 0, len(manifest.Items)+1)
	seenKeys, seenIDs, imageMembers := make(map[string]bool), make(map[string]bool), make(map[string]bool)
	missing := make(map[string]bool)
	pass, flagged := 0, 0
	for _, item := range manifest.Items {
		key := grammarItemKey(item.ID)
		if key == "" {
			return nil, fmt.Errorf("unrecognized grammar item ID %q", item.ID)
		}
		id := index[key]
		if seenKeys[key] || (id != "" && seenIDs[id]) {
			return nil, fmt.Errorf("duplicate grammar item or target UUID: %q", item.ID)
		}
		seenKeys[key] = true
		if id == "" {
			missing[key] = true
			fmt.Printf("unknown or inactive grammar item: %q\n", item.ID)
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
			if id != "" {
				entry.name = grammarart.Filename(id)
				registry.Entries = append(registry.Entries, sceneRegistryEntry{GrammarID: id, File: entry.name, imageResult: item})
			}
		case "FLAGGED_REVIEW":
			flagged++
			fmt.Printf("grammar item withheld by factory QC: %q\n", item.ID)
		default:
			return nil, fmt.Errorf("unrecognized QC status %q for grammar item %q", item.QC, item.ID)
		}
		assets = append(assets, entry)
	}
	if pass != manifest.Pass || flagged != manifest.Flagged {
		return nil, fmt.Errorf("grammar manifest QC totals differ: observed %d approved, %d flagged", pass, flagged)
	}
	if !maps.Equal(missing, expectedMissing) {
		return nil, fmt.Errorf("missing IDs differ from -grammar-missing: unreviewed=%v not-missing=%v",
			keysOnlyIn(missing, expectedMissing), keysOnlyIn(expectedMissing, missing))
	}
	if len(registry.Entries) == 0 {
		return nil, fmt.Errorf("no approved grammar images mapped to active content")
	}
	for name, file := range members {
		if strings.HasPrefix(name, "images/") && !file.FileInfo().IsDir() && !imageMembers[name] {
			return nil, fmt.Errorf("unlisted image ZIP member %q", name)
		}
	}
	fmt.Printf("grammar rows=%d matched=%d publishable=%d flagged=%d missing=%d\n",
		len(manifest.Items), len(seenIDs), len(registry.Entries), flagged, len(missing))
	data, err := json.MarshalIndent(registry, "", "  ")
	if err != nil {
		return nil, fmt.Errorf("encode grammar image provenance: %w", err)
	}
	provenance := asset{member: "generated grammar scene provenance", name: manifest.Batch + ".registry.json",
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
