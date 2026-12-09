package vocabart

import (
	"crypto/sha256"
	"encoding/hex"
	"strings"

	"golang.org/x/text/unicode/norm"
)

const DirName = "vocab-illustrations"

// Filename matches the same headword and reading in the approved factory
// manifest and dictionary. Kana-only headwords may have no separate reading.
func Filename(headword string, reading *string) string {
	word := norm.NFC.String(strings.TrimSpace(headword))
	if word == "" || strings.ContainsRune(word, 0) {
		return ""
	}
	kana := word
	if reading != nil && strings.TrimSpace(*reading) != "" {
		kana = norm.NFC.String(strings.TrimSpace(*reading))
	}
	if strings.ContainsRune(kana, 0) {
		return ""
	}
	sum := sha256.Sum256([]byte("vocab-core-20261208\x00" + word + "\x00" + kana))
	return hex.EncodeToString(sum[:]) + ".webp"
}
