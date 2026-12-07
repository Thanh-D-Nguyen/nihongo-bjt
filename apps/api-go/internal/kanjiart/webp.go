// Package kanjiart provides shared validation, filename canonicalization,
// and RIFF/WebP header parsing for self-hosted original Kanji illustrations.
package kanjiart

import (
	"bytes"
	"encoding/binary"
	"errors"
	"fmt"
	"strings"
	"unicode/utf8"
)

const (
	// PathPrefix is the portable relative prefix stored in content.kanji.image_path.
	PathPrefix = "kanji-illustrations/"

	// RoutePrefix is the public API route prefix serving self-hosted WebP assets.
	RoutePrefix = "/api/media/kanji-illustrations"

	// MaxServeBytes is the hard server-side byte limit when streaming an illustration.
	MaxServeBytes = 2 << 20 // 2 MiB
)

// WebPInfo holds parsed container metadata from a WebP image.
type WebPInfo struct {
	Width  int
	Height int
	Format string // "VP8", "VP8L", or "VP8X"
}

// IsValidFilename reports whether name is a safe, lowercase ASCII WebP filename
// with no path separators or traversal segments.
func IsValidFilename(name string) bool {
	if len(name) < 6 || len(name) > 128 {
		return false
	}
	if !strings.HasSuffix(name, ".webp") {
		return false
	}
	if strings.Contains(name, "..") || strings.ContainsAny(name, `/\`) {
		return false
	}
	first := name[0]
	if !((first >= 'a' && first <= 'z') || (first >= '0' && first <= '9')) {
		return false
	}
	for i := 0; i < len(name); i++ {
		c := name[i]
		isLower := c >= 'a' && c <= 'z'
		isDigit := c >= '0' && c <= '9'
		if !isLower && !isDigit && c != '.' && c != '_' && c != '-' {
			return false
		}
	}
	return true
}

// CanonicalFilename returns the deterministic ASCII WebP filename for a Kanji
// character (e.g., "米" -> "u7c73.webp"). Multi-rune characters join hex
// codepoints with underscores.
func CanonicalFilename(character string) (string, error) {
	trimmed := strings.TrimSpace(character)
	if trimmed == "" {
		return "", errors.New("kanjiart: empty character")
	}
	if !utf8.ValidString(trimmed) {
		return "", errors.New("kanjiart: invalid UTF-8 character")
	}
	runes := []rune(trimmed)
	if len(runes) > 8 {
		return "", fmt.Errorf("kanjiart: character %q exceeds 8 runes", trimmed)
	}
	parts := make([]string, len(runes))
	for i, r := range runes {
		if r < 0x20 || r == 0x7f {
			return "", fmt.Errorf("kanjiart: control rune U+%04X not allowed", r)
		}
		parts[i] = fmt.Sprintf("u%04x", r)
	}
	name := strings.Join(parts, "_") + ".webp"
	if !IsValidFilename(name) {
		return "", fmt.Errorf("kanjiart: generated filename %q is invalid", name)
	}
	return name, nil
}

// CanonicalImagePath returns the portable DB image_path value for character
// (e.g., "米" -> "kanji-illustrations/u7c73.webp").
func CanonicalImagePath(character string) (string, error) {
	name, err := CanonicalFilename(character)
	if err != nil {
		return "", err
	}
	return PathPrefix + name, nil
}

// ParseWebP validates a WebP RIFF container and extracts its canvas dimensions.
// Supports lossy VP8, lossless VP8L, and extended VP8X bitstreams without CGO.
func ParseWebP(data []byte) (WebPInfo, error) {
	if len(data) < 30 {
		return WebPInfo{}, errors.New("kanjiart: webp data too short")
	}
	if !bytes.Equal(data[0:4], []byte("RIFF")) || !bytes.Equal(data[8:12], []byte("WEBP")) {
		return WebPInfo{}, errors.New("kanjiart: invalid RIFF/WEBP header")
	}
	riffSize := binary.LittleEndian.Uint32(data[4:8])
	if uint64(riffSize)+8 > uint64(len(data)) {
		return WebPInfo{}, fmt.Errorf("kanjiart: truncated RIFF payload (header=%d, actual=%d)", riffSize+8, len(data))
	}

	chunkType := string(data[12:16])
	chunkSize := binary.LittleEndian.Uint32(data[16:20])
	if uint64(20)+uint64(chunkSize) > uint64(len(data)) {
		return WebPInfo{}, fmt.Errorf("kanjiart: truncated %s chunk", chunkType)
	}

	switch chunkType {
	case "VP8 ":
		// Lossy VP8 bitstream: 3-byte frame tag, 3-byte start code 0x9d 0x01 0x2a,
		// then 16-bit LE width and 16-bit LE height (lower 14 bits each).
		if chunkSize < 10 || len(data) < 30 {
			return WebPInfo{}, errors.New("kanjiart: truncated VP8 header")
		}
		if data[23] != 0x9d || data[24] != 0x01 || data[25] != 0x2a {
			return WebPInfo{}, errors.New("kanjiart: invalid VP8 keyframe signature")
		}
		width := int(binary.LittleEndian.Uint16(data[26:28]) & 0x3fff)
		height := int(binary.LittleEndian.Uint16(data[28:30]) & 0x3fff)
		if width <= 0 || height <= 0 {
			return WebPInfo{}, errors.New("kanjiart: non-positive VP8 dimensions")
		}
		return WebPInfo{Width: width, Height: height, Format: "VP8"}, nil

	case "VP8L":
		// Lossless VP8L bitstream: 1-byte signature 0x2f, then 4 bytes encoding
		// (width-1) in bits 0..13 and (height-1) in bits 14..27.
		if chunkSize < 5 || len(data) < 25 {
			return WebPInfo{}, errors.New("kanjiart: truncated VP8L header")
		}
		if data[20] != 0x2f {
			return WebPInfo{}, errors.New("kanjiart: invalid VP8L signature")
		}
		bits := binary.LittleEndian.Uint32(data[21:25])
		width := int(bits&0x3fff) + 1
		height := int((bits>>14)&0x3fff) + 1
		if width <= 0 || height <= 0 {
			return WebPInfo{}, errors.New("kanjiart: non-positive VP8L dimensions")
		}
		return WebPInfo{Width: width, Height: height, Format: "VP8L"}, nil

	case "VP8X":
		// Extended VP8X chunk: 4-byte flags/reserved, 24-bit LE (width-1), 24-bit LE (height-1).
		if chunkSize < 10 || len(data) < 30 {
			return WebPInfo{}, errors.New("kanjiart: truncated VP8X header")
		}
		width := int(uint32(data[24])|uint32(data[25])<<8|uint32(data[26])<<16) + 1
		height := int(uint32(data[27])|uint32(data[28])<<8|uint32(data[29])<<16) + 1
		if width <= 0 || height <= 0 {
			return WebPInfo{}, errors.New("kanjiart: non-positive VP8X dimensions")
		}
		return WebPInfo{Width: width, Height: height, Format: "VP8X"}, nil

	default:
		return WebPInfo{}, fmt.Errorf("kanjiart: unsupported WebP chunk %q", chunkType)
	}
}
