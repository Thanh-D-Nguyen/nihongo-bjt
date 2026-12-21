package bjtbundle

import (
	"io"
	"os"
	"path/filepath"
	"testing"
)

func TestStageCounts(t *testing.T) {
	a := &bundleFile{Path: "audio/q.mp3", Provider: "macOS say", License: "original-generated"}
	f := &bundleFile{Path: "visuals/q.webp", Provider: "kiokoto-editorial", License: "original-generated"}
	rows := []bundleRow{{ID: "q", Section: "LR_DOCUMENT", Audio: a, Image: f}, {ID: "x", Section: "RC_VOCAB_GRAMMAR"}}
	existing := "existing"
	p, err := stagePlan([]bundleSource{{ID: "q", ImageURL: &existing}, {ID: "x"}}, rows, "abc")
	// R2: the image of a question with an existing link is counted but not staged.
	if err != nil || len(p.Items) != 1 || p.Items[0].MIME != "audio/mpeg" || p.Sections["LR_DOCUMENT"] != (Counts{Audio: 1, Images: 1, PriorImages: 1}) || len(p.Sections) != 2 {
		t.Fatalf("stagePlan(pilot) = %+v, %v, want the audio candidate, one kept binding and two sections", p, err)
	}
	if err := checkBundleRows("", []bundleSource{{ID: "q", Section: "LR_DOCUMENT"}}, []bundleRow{{ID: "q", Section: "LR_DOCUMENT", AudioRequired: true, ImageRequired: true}}, io.Discard); err != errIncomplete {
		t.Errorf("missing files = %v, want incomplete", err)
	}
}

func TestStageRead(t *testing.T) {
	root := t.TempDir()
	if _, err := Inspect(root, "", true); err == nil {
		t.Error("Inspect(empty) succeeded, want missing manifest")
	}
	x := Item{Path: "clip", Bytes: 3, SHA256: bundleSHA([]byte("abc"))}
	if err := os.WriteFile(filepath.Join(root, x.Path), []byte("abc"), 0600); err != nil {
		t.Fatal(err)
	}
	if data, err := x.Read(root); string(data) != "abc" || err != nil {
		t.Fatalf("Read(clip)=%q,%v, want abc,nil", data, err)
	}
	x.SHA256 = "changed"
	if _, err := x.Read(root); err == nil {
		t.Error("Read(drifted) succeeded, want checksum error")
	}
}

// Coordinator decision R2: the five legacy J5 image links stay bound, so their
// bundle images are never staged or published. Empty learner alt text is filled
// from the manifest; existing editorial alt text wins.
func TestBJTR2_N1F3StagePlan(t *testing.T) {
	img := func(name, alt string) *bundleFile {
		return &bundleFile{Path: "visuals/" + name + ".webp", Provider: "kiokoto-editorial", License: "original-generated", Alt: alt}
	}
	legacy := "/api/media/496b44ee-b3b3-5884-816f-2df598e4987e/stream"
	rows := []bundleRow{
		{ID: "legacy", Section: "LC_SCENE", Image: img("legacy", "manifest alt")},
		{ID: "empty", Section: "LC_SCENE", Image: img("empty", "受付→総務部")},
		{ID: "edited", Section: "LC_SCENE", Image: img("edited", "manifest alt")},
	}
	src := []bundleSource{{ID: "legacy", ImageURL: &legacy, Alt: "既存"}, {ID: "empty"}, {ID: "edited", Alt: "編集済み"}}
	p, err := stagePlan(src, rows, "abc")
	if err != nil {
		t.Fatal(err)
	}
	if len(p.Items) != 2 || p.Items[0].QuestionID != "empty" || p.Items[1].QuestionID != "edited" {
		var got []string
		for _, x := range p.Items {
			got = append(got, x.QuestionID)
		}
		t.Fatalf("items for %v, want only the two questions without a legacy image link", got)
	}
	if c := p.Sections["LC_SCENE"]; c != (Counts{Images: 3, PriorImages: 1}) {
		t.Errorf("counts %+v, want 3 bundle images with 1 kept legacy link", c)
	}
	if p.Items[0].ID == p.Items[1].ID {
		t.Error("stagePlan issued identical asset IDs")
	}
	if p.Items[0].Alt != "受付→総務部" || p.Items[1].Alt != "" {
		t.Errorf("alt fill = %q/%q, want manifest alt only where the source alt is empty", p.Items[0].Alt, p.Items[1].Alt)
	}
}

func TestBJTR4_PriorImageOutsideBundle(t *testing.T) {
	url := "/api/media/496b44ee-b3b3-5884-816f-2df598e4987e/stream"
	q := Question{ID: "q", Section: "RC_VOCAB_GRAMMAR", ImageURL: &url, Alt: "既存"}
	row := bundleRow{ID: q.ID, Section: q.Section}
	if err := checkBundleRows("", []Question{q}, []bundleRow{row}, io.Discard); err != nil {
		t.Fatalf("unrelated linked image changed bundle requirements: %v", err)
	}
	p, err := stagePlan([]Question{q}, []bundleRow{row}, "abc")
	if err != nil || len(p.Items) != 0 || p.Sections[q.Section].PriorImages != 0 {
		t.Fatalf("unrelated image counted against bundle: %+v, %v", p, err)
	}
}
