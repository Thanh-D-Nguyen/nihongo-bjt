package vocabart

import (
	"crypto/sha256"
	"encoding/binary"
	"encoding/hex"
	"io"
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

// HasWebPImage checks for a bounded, static WebP image chunk, including in
// extended containers. It reads headers only, so list responses need not load
// each illustration into memory.
func HasWebPImage(file io.ReaderAt, size int64) bool {
	var riff [12]byte
	if _, err := file.ReadAt(riff[:], 0); err != nil || string(riff[:4]) != "RIFF" || string(riff[8:]) != "WEBP" {
		return false
	}
	end := int64(binary.LittleEndian.Uint32(riff[4:8])) + 8
	if end > size {
		return false
	}
	var chunk [8]byte
	for offset := int64(len(riff)); offset+int64(len(chunk)) <= end; {
		if _, err := file.ReadAt(chunk[:], offset); err != nil {
			return false
		}
		length := int64(binary.LittleEndian.Uint32(chunk[4:]))
		start := offset + int64(len(chunk))
		offset = start + length + length%2
		if offset > end {
			return false
		}
		switch string(chunk[:4]) {
		case "VP8 ":
			var frame [10]byte
			if length <= int64(len(frame)) {
				return false
			}
			_, err := file.ReadAt(frame[:], start)
			return err == nil && string(frame[3:6]) == "\x9d\x01\x2a" &&
				binary.LittleEndian.Uint16(frame[6:8])&0x3fff != 0 && binary.LittleEndian.Uint16(frame[8:])&0x3fff != 0
		case "VP8L":
			var signature [1]byte
			if length <= 5 {
				return false
			}
			_, err := file.ReadAt(signature[:], start)
			return err == nil && signature[0] == 0x2f
		case "VP8X":
			if start != 20 || length != 10 {
				return false
			}
		case "ALPH", "ICCP":
			// Optional chunks preceding a static image.
			if start == 20 || length == 0 {
				return false
			}
		default:
			return false
		}
	}
	return false
}
