package grammarart

import "github.com/google/uuid"

// DirName is the directory for grammar illustrations on the media volume.
const DirName = "grammar-illustrations"

// ExampleDirName is the media directory for grammar example scenes.
const ExampleDirName = "example-illustrations"

// Filename returns the image name for a canonical PostgreSQL grammar UUID.
func Filename(id string) string {
	value, err := uuid.Parse(id)
	if err != nil || value.String() != id {
		return ""
	}
	return id + ".webp"
}
