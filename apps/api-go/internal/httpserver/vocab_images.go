package httpserver

import (
	"bytes"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/kanjiart"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/vocabart"
)

const vocabImageRoute = "/api/media/" + vocabart.DirName

var vocabImageName = regexp.MustCompile(`^[0-9a-f]{64}\.webp$`)

func validVocabImageFilename(name string) bool { return vocabImageName.MatchString(name) }

func validVocabImagePayload(data []byte) bool {
	return vocabart.HasWebPImage(bytes.NewReader(data), int64(len(data)))
}

func vocabImageDirectory(cfg *config.Config) string {
	base := strings.TrimSpace(os.Getenv("MEDIA_BASE_PATH"))
	if cfg != nil && cfg.MediaBasePath != "" {
		base = cfg.MediaBasePath
	}
	if base == "" {
		base = "/srv/kotobawork/data/media"
	}
	return filepath.Join(base, vocabart.DirName)
}

func vocabImageURL(cfg *config.Config, headword string, reading *string) *string {
	name := vocabart.Filename(headword, reading)
	if name == "" {
		return nil
	}
	path := filepath.Join(vocabImageDirectory(cfg), name)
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
	url := origin + vocabImageRoute + "/" + name
	return &url
}
