package httpserver

import (
	"context"
	"encoding/json"
	"strings"
	"time"
	"unicode/utf8"

	"github.com/kiokoto/nihongo-bjt/api-go/internal/media"
)

// bjtPracticeVideoBinding is persisted in the question's editorial
// quality_flags.bjtPracticeVideo. It never accepts a URL or learner input.
type bjtPracticeVideoBinding struct {
	VideoAssetID   string `json:"videoAssetId"`
	CaptionAssetID string `json:"captionAssetId"`
	DescriptionJA  string `json:"descriptionJa"`
	Credit         string `json:"credit"`
}

type bjtPracticeVideoResponse struct {
	URL           string `json:"url"`
	CaptionURL    string `json:"captionUrl"`
	DescriptionJA string `json:"descriptionJa"`
	Credit        string `json:"credit"`
}

type bjtPracticeAudioAttribution struct {
	Credit     string `json:"credit"`
	LicenseURL string `json:"licenseUrl"`
}

func isBJTPracticeListening(testType, sectionCode string) bool {
	return testType == "practice" && (strings.HasPrefix(sectionCode, "LC") || strings.HasPrefix(sectionCode, "LR"))
}

// Public short-form audio recovery is an explicit exception, not a mock reclassification.
func isBJTPublicShortAudio(testType, status, slug, sectionCode string) bool {
	return testType == "mock" && status == "published" &&
		(slug == "bjt-production-bjt-j5" || slug == "bjt-production-bjt-j4") &&
		(strings.HasPrefix(sectionCode, "LC") || strings.HasPrefix(sectionCode, "LR"))
}

func resolveBJTPracticeAudioAttribution(ctx context.Context, assets *media.Store, audioURL *string, eligible bool) (*bjtPracticeAudioAttribution, error) {
	if !eligible || audioURL == nil {
		return nil, nil
	}
	assetPath, ok := strings.CutPrefix(*audioURL, "/api/media/")
	id, stream := strings.CutSuffix(assetPath, "/stream")
	if !ok || !stream || !isValidUUID(id) {
		return nil, nil
	}
	ctx, cancel := context.WithTimeout(ctx, time.Second)
	defer cancel()
	asset, err := assets.GetAsset(ctx, id)
	if err != nil {
		return nil, err
	}
	if asset == nil || !asset.IsPublicBJTPractice() || asset.ContentType != "audio/mpeg" {
		return nil, nil
	}
	credit := strings.TrimSpace(asset.EditorialCredit)
	if credit == "" {
		return nil, nil
	}
	return &bjtPracticeAudioAttribution{Credit: credit, LicenseURL: media.BJTPracticeVoiceLicenseURL}, nil
}

func resolveBJTPracticeVideo(ctx context.Context, assets *media.Store, raw []byte, testType, sectionCode string) (*bjtPracticeVideoResponse, error) {
	if !isBJTPracticeListening(testType, sectionCode) ||
		len(raw) == 0 || len(raw) > 8192 {
		return nil, nil
	}
	var binding bjtPracticeVideoBinding
	if err := json.Unmarshal(raw, &binding); err != nil {
		return nil, nil
	}
	if !isValidUUID(binding.VideoAssetID) || !isValidUUID(binding.CaptionAssetID) || binding.VideoAssetID == binding.CaptionAssetID {
		return nil, nil
	}
	description, credit := strings.TrimSpace(binding.DescriptionJA), strings.TrimSpace(binding.Credit)
	if description == "" || credit == "" || utf8.RuneCountInString(description) > 600 || utf8.RuneCountInString(credit) > 500 {
		return nil, nil
	}
	ctx, cancel := context.WithTimeout(ctx, time.Second)
	defer cancel()
	video, err := assets.GetAsset(ctx, binding.VideoAssetID)
	if err != nil {
		return nil, err
	}
	if video == nil || !video.IsPublicBJTPractice() || video.ContentType != "video/mp4" {
		return nil, nil
	}
	captions, err := assets.GetAsset(ctx, binding.CaptionAssetID)
	if err != nil {
		return nil, err
	}
	if captions == nil || !captions.IsPublicBJTPractice() || captions.ContentType != "text/vtt" {
		return nil, nil
	}
	return &bjtPracticeVideoResponse{
		URL:           "/api/media/" + video.ID + "/stream",
		CaptionURL:    "/api/media/" + captions.ID + "/stream",
		DescriptionJA: description,
		Credit:        credit,
	}, nil
}
