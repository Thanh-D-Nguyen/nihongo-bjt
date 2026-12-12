# Grammar example scene images

## Design

The example lot contains 2,161 scenes keyed to grammar source IDs. New **-example-index** and **-example-missing** flags share the grammar ingest pipeline for factory manifest validation, QC, WebP decoding, missing-set reconciliation, provenance, and repeatable publishing. Example rows require canonical example-n1 through example-n5 IDs. Both modes reject the other mode’s IDs. Each approved, mapped scene is published as **media/example-illustrations/{grammar UUID}.webp**.

Grammar list, grammar detail, and level grammar responses independently check the grammar and example files. They omit **exampleImageUrl** when no example WebP is available. The existing media handler serves GET and HEAD with UUID and WebP validation. The search endpoint has no grammar image URL field. OpenAPI describes the new field and routes.

FlashcardApp decodes the optional scene URL on grammar detail and level grammar DTOs. The dictionary grammar screen shows it at the top of the example section using the existing Kingfisher view and localized image label. The scene belongs to the grammar entry, since the example text shown on that screen comes from the existing sentence search. The level summary has explanations and links to dictionary detail.

## Files

- Go ingest and fixture coverage in **apps/api-go/cmd/asset-ingest/{main.go,grammar.go,grammar_test.go}**.
- Media directory identity in **apps/api-go/internal/grammarart/identity.go**.
- Media routes and grammar API coverage in **apps/api-go/internal/httpserver/{server.go,grammar_images.go,grammar_images_test.go,handler_levels.go,handler_career_content_gamification_misc.go}**.
- API contract in **docs/openapi.json** and **docs/api-route-inventory.json**, with local lifecycle evidence in **tasks/EXIMG-401.json**.
- iOS grammar DTOs, dictionary model and section rendering, plus fixture tests in **DictionaryEntryPresenterTests** and **LevelAPITests**.

## Coordinator ingest

### Flagged scenes

The owner approved the 780 `FLAGGED_REVIEW` rows for inclusion. Pass `-include-flagged` to publish mapped flagged scenes in either example or grammar mode. Their original QC status stays in the registry and the `flagged` log count, and the CLI still validates manifest QC totals and the reviewed missing list. The default CLI run withholds flagged scenes.

The opt-in example run writes `example-scenes-20261210.include-flagged.registry.json` alongside the existing registry. It reuses matching WebPs from the previous ingest and rejects conflicting files. Review `publishable`, `flagged`, `missing`, and `pending` on the dry run before applying.

After deploying the new binary, stage the Drive package **example-scenes-20261210/complete.zip** in **/srv/kotobawork/data/media/staging/example-scenes-20261210/complete.zip** and keep a local copy of that same ZIP. The function below follows **ingest-grammar.sh**, including the same active grammar provenance query and API container. It intersects the 14 reviewed production absences with the actual example manifest. The example lot has two fewer rows than the grammar lot, so the grammar missing list should not be passed through unchanged. The Go preflight will reject any drift from the resulting set.

```bash
ingest_example() {
  local mode="${1:?expected dry or apply}" zip="${2:?expected local path to staged ZIP}" missing
  case "$mode" in dry|apply) ;; *) return 2 ;; esac

  missing=$(python3 - "$zip" <<'PY'
import json
import re
import sys
from zipfile import ZipFile

reviewed = "5101,5243,5251,5269,5318,5450,5457,5469,5494,5497,5553,5629,5642,5651"
with ZipFile(sys.argv[1]) as archive:
    manifest = json.loads(archive.read("results_manifest.json"))
if manifest["batchId"] != "example-scenes-20261210" or len(manifest["items"]) != 2161:
    sys.exit("Expected the complete example-scenes-20261210 ZIP")

keys = set()
for item in manifest["items"]:
    match = re.fullmatch(r"example-n[1-5]-([1-9][0-9]*)", item["itemId"])
    if not match:
        sys.exit(f"Unexpected factory ID: {item['itemId']!r}")
    keys.add(match[1])
print(",".join(key for key in reviewed.split(",") if key in keys))
PY
  ) || return

  ssh -o ConnectTimeout=20 kotobawork-prod "bash -s -- '$missing' '$mode'" <<'REMOTE'
set -euo pipefail
index=$(docker exec oci-postgres-1 psql -X -q -v ON_ERROR_STOP=1 -U postgres -d nihongo_bjt -c \
  "COPY (SELECT coalesce(p.source_key, ''), g.id FROM content.grammar_point g LEFT JOIN content.entity_import_provenance p ON p.entity_id=g.id AND p.entity_type='grammar_point' AND p.source_type='grammar' WHERE g.status='active' ORDER BY g.id) TO STDOUT")
missing=$1
mode=$2
set --
if [[ $mode == apply ]]; then set -- -apply; fi
printf '%s\n' "$index" | docker exec -i oci-api-1 /app/asset-ingest \
  -zip /srv/kotobawork/data/media/staging/example-scenes-20261210/complete.zip \
  -target /srv/kotobawork/data/media/example-illustrations \
  -example-index - -example-missing "$missing" -include-flagged "$@"
REMOTE
}
```

Dry-run the staged archive.

```bash
ingest_example dry /path/to/example-scenes-20261210/complete.zip
```

After reviewing the dry-run counts and QC, apply the staged archive.

```bash
ingest_example apply /path/to/example-scenes-20261210/complete.zip
```

## Test evidence

Go tests used a disposable PostgreSQL 17 and Redis from **scripts/quality/with-test-db.sh**. Counts include subtests.

- **cmd/asset-ingest** passed 15 tests.
- **internal/httpserver** passed 2,081 tests.
- **internal/grammarart** has no test files. Its UUID naming is exercised by the ingest and HTTP tests.
- **go vet ./cmd/asset-ingest ./internal/grammarart ./internal/httpserver** exited 0.
- **go run ./cmd/route-contract -check** exited 0.

Commands run from the backend worktree root:

```bash
pnpm quality red --go ./cmd/asset-ingest:TestExampleSceneIngest --expect 'flag provided but not defined: -example-index'
bash scripts/quality/with-test-db.sh pnpm quality red --go ./internal/httpserver:TestPublicGrammarImageContract --expect 'exampleImageUrl for installed example = <nil>'
bash scripts/quality/with-test-db.sh bash -c 'set -e; pnpm quality green; cd apps/api-go; go test -count=1 -p 1 -json ./cmd/asset-ingest ./internal/grammarart ./internal/httpserver > /tmp/fc-example-img-go-test.json; go vet ./cmd/asset-ingest ./internal/grammarart ./internal/httpserver'
(cd apps/api-go && go run ./cmd/route-contract -check)
```

Output excerpts:

```text
  VALID   go:./cmd/asset-ingest:TestExampleSceneIngest — FAIL: failed for the declared reason
  VALID   go:./internal/httpserver:TestPublicGrammarImageContract — FAIL: failed for the declared reason
VALID_RED recorded (in_place). Production edits are now allowed for EXIMG-401.
$ node scripts/quality/harness/cli.mjs green
  PASS       go:./cmd/asset-ingest:TestExampleSceneIngest
  PASS       go:./internal/httpserver:TestPublicGrammarImageContract
GREEN recorded.
ok  	github.com/kiokoto/nihongo-bjt/api-go/cmd/asset-ingest	8.779s
?   	github.com/kiokoto/nihongo-bjt/api-go/internal/grammarart	[no test files]
ok  	github.com/kiokoto/nihongo-bjt/api-go/internal/httpserver	175.867s
```

The iPhone 17 simulator ran **FlashcardApp-Local** in light appearance. The three suite selectors were **FlashcardAppTests/DictionaryEntryMapperTests**, **FlashcardAppTests/DictionaryEntryPresenterTests**, and **FlashcardAppTests/LevelAPITests**. The RED test found zero illustration views where the fixture expected one. GREEN XCTest output:

```text
	 Executed 12 tests, with 0 failures (0 unexpected) in 0.022 (0.029) seconds
	 Executed 29 tests, with 0 failures (0 unexpected) in 3.428 (3.443) seconds
	 Executed 13 tests, with 0 failures (0 unexpected) in 0.542 (0.546) seconds
	 Executed 54 tests, with 0 failures (0 unexpected) in 3.992 (4.024) seconds
** TEST EXECUTE SUCCEEDED **
```

The two fixture screenshots are **/tmp/fc-example-img-evidence/grammar-with-example-image.png** and **/tmp/fc-example-img-evidence/grammar-without-example-image.png**. The image uses the test-only Kingfisher cache fixture. The app rendered and preserved the sentence in both states.

## NOT_VERIFIED

- Production dry run and apply with `-include-flagged` (coordinator).
- Real example ZIP and production ingestion, including publishable counts and the exact missing-list intersection.
- Live API and media responses after deployment.
- Physical iOS device rendering.
