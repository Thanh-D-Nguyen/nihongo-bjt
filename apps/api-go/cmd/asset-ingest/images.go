package main

import (
	"archive/zip"
	"bytes"
	"encoding/json"
	"fmt"
	"path"
	"regexp"
	"sort"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/vocabart"
)

var imageManifestName = regexp.MustCompile(`^manifests/part_[0-9]{4}_manifest\.json$`)
var imagePath = regexp.MustCompile(`^[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+\.webp$`)

type imageResult struct {
	ID     string `json:"itemId"`
	Path   string `json:"relFile"`
	QC     string `json:"qcStatus"`
	Bytes  int    `json:"bytes"`
	Width  int    `json:"width"`
	Height int    `json:"height"`
}

func imageAssets(members map[string]*zip.File, vocab string) ([]asset, error) {
	z, err := zip.OpenReader(vocab)
	if err != nil {
		return nil, err
	}
	defer z.Close()
	metadata := make(map[string]*zip.File)
	for _, file := range z.File {
		if file.Name == "manifest.json" || file.Name == "generation.json" {
			if metadata[file.Name] != nil {
				return nil, fmt.Errorf("duplicate %s in vocab ZIP", file.Name)
			}
			metadata[file.Name] = file
		}
	}
	batch, items, err := readAudioManifest(metadata)
	if err != nil {
		return nil, err
	}
	if batch != "audio-vocab" {
		return nil, fmt.Errorf("expected audio-vocab identity manifest, got %s", batch)
	}
	names := make(map[string]string, len(items))
	for _, item := range items {
		if names[item.ID] != "" {
			return nil, fmt.Errorf("duplicate vocabulary item %s", item.ID)
		}
		names[item.ID] = vocabart.Filename(item.Word, &item.Reading)
	}
	var manifests []string
	for name := range members {
		if imageManifestName.MatchString(name) {
			manifests = append(manifests, name)
		}
	}
	if len(manifests) == 0 {
		return nil, fmt.Errorf("ZIP has no factory QC part manifests")
	}
	sort.Strings(manifests)
	var assets []asset
	for _, member := range manifests {
		data, err := readMember(members[member], 4<<20)
		if err != nil {
			return nil, err
		}
		var results []imageResult
		if err := json.Unmarshal(data, &results); err != nil {
			return nil, fmt.Errorf("%s: %w", member, err)
		}
		for _, result := range results {
			if result.QC != "PASS" && result.QC != "PASS_RETRY" {
				continue
			}
			name, found := names[result.ID]
			if !found || name == "" || !imagePath.MatchString(result.Path) || path.Ext(result.Path) != ".webp" {
				return nil, fmt.Errorf("unmapped or unsafe approved image: %s %q", result.ID, result.Path)
			}
			assets = append(assets, asset{member: "images/" + result.Path, name: name, validate: result.valid, max: kanjiart.MaxServeBytes, format: "webp_pipe"})
		}
	}
	if len(assets) == 0 {
		return nil, fmt.Errorf("ZIP has no QC PASS images")
	}
	return assets, nil
}

func (r imageResult) valid(data []byte) bool {
	info, err := kanjiart.ParseWebP(data)
	return err == nil && len(data) == r.Bytes && info.Width == r.Width && info.Height == r.Height &&
		vocabart.HasWebPImage(bytes.NewReader(data), int64(len(data)))
}
