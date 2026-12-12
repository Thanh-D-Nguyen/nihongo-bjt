package httpserver

import (
	"log/slog"
	"net/http"
	"strings"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/config"
	"github.com/kiokoto/nihongo-bjt/api-go/internal/grammarart"
)

func grammarImageURL(cfg *config.Config, id string) *string {
	return hostedImageURL(cfg, grammarart.DirName, grammarart.Filename(id))
}

func exampleImageURL(cfg *config.Config, id string) *string {
	return hostedImageURL(cfg, grammarart.ExampleDirName, grammarart.Filename(id))
}

// Sentence IDs and grammar-point IDs belong to different media collections.
const exampleSentenceIllustrationDir = "example-sentence-illustrations"

func sentenceIllustrationURL(cfg *config.Config, sentenceID string) *string {
	return hostedImageURL(cfg, exampleSentenceIllustrationDir, grammarart.Filename(sentenceID))
}

func getUUIDIllustrationHandler(cfg *config.Config, dirName string, logger *slog.Logger) http.HandlerFunc {
	route := "/api/media/" + dirName
	return getHostedWebPHandler(hostedImageDirectory(cfg, dirName), route, func(name string) bool {
		id, ok := strings.CutSuffix(name, ".webp")
		return ok && grammarart.Filename(id) == name
	}, validHostedWebPPayload, logger)
}
