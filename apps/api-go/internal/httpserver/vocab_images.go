package httpserver

import (
	"bytes"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"unicode"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/vocabart"
)

const vocabImageRoute = "/api/media/" + vocabart.DirName

var vocabImageName = regexp.MustCompile(`^[0-9a-f]{64}\.webp$`)

func validVocabImageFilename(name string) bool { return vocabImageName.MatchString(name) }

func validHostedWebPPayload(data []byte) bool {
	return vocabart.HasWebPImage(bytes.NewReader(data), int64(len(data)))
}

func vocabImageDirectory(cfg *config.Config) string {
	return hostedImageDirectory(cfg, vocabart.DirName)
}

func hostedImageDirectory(cfg *config.Config, dirname string) string {
	base := strings.TrimSpace(os.Getenv("MEDIA_BASE_PATH"))
	if cfg != nil && cfg.MediaBasePath != "" {
		base = cfg.MediaBasePath
	}
	if base == "" {
		base = "/srv/kotobawork/data/media"
	}
	return filepath.Join(base, dirname)
}

func vocabImageURL(cfg *config.Config, headword string, reading *string) *string {
	lookup := func(r *string) *string { return hostedImageURL(cfg, vocabart.DirName, vocabart.Filename(headword, r)) }
	if url := lookup(reading); url != nil || reading == nil || strings.TrimSpace(*reading) == "" {
		return url
	}
	for _, token := range strings.FieldsFunc(*reading, func(r rune) bool { return unicode.IsSpace(r) || strings.ContainsRune("、,;；，", r) }) {
		if token != *reading {
			if url := lookup(&token); url != nil {
				return url
			}
		}
	}
	if *reading == headword {
		return nil
	}
	return lookup(&headword)
}

func hostedImageURL(cfg *config.Config, dirname, name string) *string {
	if name == "" {
		return nil
	}
	path := filepath.Join(hostedImageDirectory(cfg, dirname), name)
	info, err := os.Lstat(path)
	if err != nil || !info.Mode().IsRegular() || info.Size() <= 0 || info.Size() > kanjiart.MaxServeBytes {
		return nil
	}
	file, err := os.Open(path)
	if err != nil {
		return nil
	}
	defer file.Close()
	if !vocabart.HasWebPImage(file, info.Size()) {
		return nil
	}
	origin := strings.TrimRight(strings.TrimSpace(os.Getenv("WEB_PUBLIC_URL")), "/")
	if cfg != nil && cfg.WebPublicURL != "" {
		origin = strings.TrimRight(cfg.WebPublicURL, "/")
	}
	url := origin + "/api/media/" + dirname + "/" + name
	return &url
}

func mediaAlt(url *string, label string, meaning *string) *string {
	if url == nil {
		return nil
	}
	if meaning != nil && strings.TrimSpace(*meaning) != "" {
		chars := []rune(strings.TrimSpace(*meaning))
		label += " — " + string(chars[:min(60, len(chars))])
	}
	return &label
}
func wordAlt(url *string, word string, reading, meaning *string) *string {
	if reading != nil && *reading != "" {
		word += " (" + *reading + ")"
	}
	return mediaAlt(url, "Ảnh minh họa cho từ "+word, meaning)
}
func kanjiAlt(url *string, character string, gloss *string) *string {
	return mediaAlt(url, "Ảnh minh họa kanji "+character, gloss)
}
