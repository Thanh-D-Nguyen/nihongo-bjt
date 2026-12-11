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

func getGrammarImageHandler(cfg *config.Config, logger *slog.Logger) http.HandlerFunc {
	const route = "/api/media/" + grammarart.DirName
	return getHostedWebPHandler(hostedImageDirectory(cfg, grammarart.DirName), route, func(name string) bool {
		id, ok := strings.CutSuffix(name, ".webp")
		return ok && grammarart.Filename(id) == name
	}, validHostedWebPPayload, logger)
}
