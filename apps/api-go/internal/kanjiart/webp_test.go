package kanjiart

import (
	"encoding/binary"
	"os"
	"path/filepath"
	"testing"
)

func TestIsValidFilename(t *testing.T) {
	valid := []string{"u7c73.webp", "u6c34.webp", "u5c71_v2.webp", "kanji-01.webp"}
	for _, name := range valid {
		if !IsValidFilename(name) {
			t.Errorf("expected valid filename %q", name)
		}
	}
	invalid := []string{
		"",
		".webp",
		"u7c73.png",
		"U7C73.webp",
		"../u7c73.webp",
		"sub/u7c73.webp",
		"sub\\u7c73.webp",
		"u7c73..webp",
		"-u7c73.webp",
		"u7c73 .webp",
	}
	for _, name := range invalid {
		if IsValidFilename(name) {
			t.Errorf("expected invalid filename %q", name)
		}
	}
}

func TestCanonicalFilenameAndImagePath(t *testing.T) {
	tests := []struct {
		char     string
		wantFile string
		wantPath string
	}{
		{"米", "u7c73.webp", "kanji-illustrations/u7c73.webp"},
		{"水", "u6c34.webp", "kanji-illustrations/u6c34.webp"},
		{"山", "u5c71.webp", "kanji-illustrations/u5c71.webp"},
		{"猫", "u732b.webp", "kanji-illustrations/u732b.webp"},
	}
	for _, tc := range tests {
		gotFile, err := CanonicalFilename(tc.char)
		if err != nil {
			t.Fatalf("CanonicalFilename(%q): %v", tc.char, err)
		}
		if gotFile != tc.wantFile {
			t.Fatalf("CanonicalFilename(%q)=%q want %q", tc.char, gotFile, tc.wantFile)
		}
		gotPath, err := CanonicalImagePath(tc.char)
		if err != nil {
			t.Fatalf("CanonicalImagePath(%q): %v", tc.char, err)
		}
		if gotPath != tc.wantPath {
			t.Fatalf("CanonicalImagePath(%q)=%q want %q", tc.char, gotPath, tc.wantPath)
		}
	}
	if _, err := CanonicalFilename(""); err == nil {
		t.Fatal("empty character should fail")
	}
}

func makeSyntheticVP8(width, height uint16) []byte {
	vp8 := make([]byte, 30)
	copy(vp8[0:4], "RIFF")
	binary.LittleEndian.PutUint32(vp8[4:8], uint32(len(vp8)-8))
	copy(vp8[8:12], "WEBP")
	copy(vp8[12:16], "VP8 ")
	binary.LittleEndian.PutUint32(vp8[16:20], 10)
	vp8[23], vp8[24], vp8[25] = 0x9d, 0x01, 0x2a
	binary.LittleEndian.PutUint16(vp8[26:28], width)
	binary.LittleEndian.PutUint16(vp8[28:30], height)
	return vp8
}

func makeSyntheticVP8L(width, height uint32) []byte {
	vp8l := make([]byte, 30)
	copy(vp8l[0:4], "RIFF")
	binary.LittleEndian.PutUint32(vp8l[4:8], uint32(len(vp8l)-8))
	copy(vp8l[8:12], "WEBP")
	copy(vp8l[12:16], "VP8L")
	binary.LittleEndian.PutUint32(vp8l[16:20], 10)
	vp8l[20] = 0x2f
	bits := (width - 1) | ((height - 1) << 14)
	binary.LittleEndian.PutUint32(vp8l[21:25], bits)
	return vp8l
}

func makeSyntheticVP8X(width, height uint32) []byte {
	vp8x := make([]byte, 30)
	copy(vp8x[0:4], "RIFF")
	binary.LittleEndian.PutUint32(vp8x[4:8], uint32(len(vp8x)-8))
	copy(vp8x[8:12], "WEBP")
	copy(vp8x[12:16], "VP8X")
	binary.LittleEndian.PutUint32(vp8x[16:20], 10)
	wMinus1, hMinus1 := width-1, height-1
	vp8x[24], vp8x[25], vp8x[26] = byte(wMinus1), byte(wMinus1>>8), byte(wMinus1>>16)
	vp8x[27], vp8x[28], vp8x[29] = byte(hMinus1), byte(hMinus1>>8), byte(hMinus1>>16)
	return vp8x
}

func TestParseWebPFormatsAndRejection(t *testing.T) {
	// Synthetic VP8 lossy 768x768
	info, err := ParseWebP(makeSyntheticVP8(768, 768))
	if err != nil || info.Width != 768 || info.Height != 768 || info.Format != "VP8" {
		t.Fatalf("VP8 parse failed: info=%+v err=%v", info, err)
	}

	// Synthetic VP8L lossless 512x512
	info, err = ParseWebP(makeSyntheticVP8L(512, 512))
	if err != nil || info.Width != 512 || info.Height != 512 || info.Format != "VP8L" {
		t.Fatalf("VP8L parse failed: info=%+v err=%v", info, err)
	}

	// Synthetic VP8X extended 1024x768
	info, err = ParseWebP(makeSyntheticVP8X(1024, 768))
	if err != nil || info.Width != 1024 || info.Height != 768 || info.Format != "VP8X" {
		t.Fatalf("VP8X parse failed: info=%+v err=%v", info, err)
	}

	// Reject non-WebP PNG bytes
	if _, err := ParseWebP([]byte("\x89PNG\r\n\x1a\n00000000000000000000000000")); err == nil {
		t.Fatal("PNG payload must be rejected")
	}
}

func TestParsePilotSamplesIfPresent(t *testing.T) {
	var sampleFiles []string
	if home, err := os.UserHomeDir(); err == nil {
		dir := filepath.Join(home, "kanji-art-samples")
		if entries, err := os.ReadDir(dir); err == nil {
			for _, entry := range entries {
				if !entry.IsDir() && filepath.Ext(entry.Name()) == ".webp" {
					sampleFiles = append(sampleFiles, filepath.Join(dir, entry.Name()))
				}
			}
		}
	}

	// Fall back to synthetic VP8/VP8L/VP8X 768x768 fixtures when ~/kanji-art-samples
	// is absent (e.g. CI runners) so this test always executes without skipping.
	if len(sampleFiles) == 0 {
		dir := t.TempDir()
		fixtures := map[string][]byte{
			"u7c73_vp8.webp":  makeSyntheticVP8(768, 768),
			"u6c34_vp8l.webp": makeSyntheticVP8L(768, 768),
			"u5c71_vp8x.webp": makeSyntheticVP8X(768, 768),
		}
		for name, payload := range fixtures {
			p := filepath.Join(dir, name)
			if err := os.WriteFile(p, payload, 0o644); err != nil {
				t.Fatalf("write synthetic fixture %s: %v", name, err)
			}
			sampleFiles = append(sampleFiles, p)
		}
	}

	for _, samplePath := range sampleFiles {
		data, err := os.ReadFile(samplePath)
		if err != nil {
			t.Fatalf("read %s: %v", samplePath, err)
		}
		info, err := ParseWebP(data)
		if err != nil {
			t.Fatalf("ParseWebP(%s): %v", samplePath, err)
		}
		if info.Width != 768 || info.Height != 768 {
			t.Fatalf("%s dimensions = %dx%d, want 768x768", samplePath, info.Width, info.Height)
		}
	}
}
