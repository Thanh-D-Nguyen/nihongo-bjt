"""Prepare the coordinator's private R3 export. Replay from the saved R3 export to reproduce its exact bytes."""
import argparse
import hashlib
import json
from pathlib import Path
import secrets
import tempfile

KEY = "bjtDisplayPermutation"
BASE = "1dfa348161838a5c55a1676442ae743a375ffbe9ea1d3608ebeac808243f293a"
LC = "ad06a38962fa8109c1969ec03c5989e5ee172c5a4eeeac324429f23e9f2b5f85"


def sha(data):
    return hashlib.sha256(data).hexdigest()


def write(path, data):
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as tmp:
        tmp.write(data)
    Path(tmp.name).replace(path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    parser.add_argument("--replay", type=Path, help="previously generated private export-v2.json")
    args = parser.parse_args()
    export = args.bundle / "export-v2.json"
    log = args.bundle / "changelog-v2.json"
    raw = export.read_bytes()
    rows = json.loads(raw)
    changes = json.loads(log.read_bytes())
    audio = (args.bundle / "bjt-lc-option-permutation.json").read_bytes()
    lc = json.loads(audio)
    if sha(audio) != LC or len(rows) != 846 or len({q["id"] for q in rows}) != 846:
        raise ValueError("unexpected LC map or question inventory")
    if {q["id"] for q in rows if q["section_code"].startswith("LC_")} != set(lc):
        raise ValueError("LC inventory mismatch")
    if changes["export_v2_sha256"] != sha(raw):
        raise ValueError("stale changelog")
    replay = args.replay.read_bytes() if args.replay else None
    if sha(raw) != BASE:
        if changes.get("r3_display", {}).get("after") != sha(raw):
            raise ValueError("unexpected source")
        replay = replay or raw
    saved = {q["id"]: q["quality_flags"][KEY] for q in json.loads(replay)} if replay else {}
    random = secrets.SystemRandom()
    for q in rows:
        uid = q["id"]
        keys = sorted(o["key"] for o in q["options"])
        flags = {} if q["quality_flags"] is None else q["quality_flags"]
        order = saved[uid] if replay else lc[uid] if uid in lc else random.sample(keys, 4)
        if keys != list("ABCD") or sorted(order) != keys or order != lc.get(uid, order):
            raise ValueError(f"invalid permutation for {uid}")
        if KEY in flags and flags[KEY] != order:
            raise ValueError(f"refusing to rotate existing order for {uid}")
        q["quality_flags"] = {**flags, KEY: order}
    result = json.dumps(rows, ensure_ascii=False, separators=(",", ":")).encode() + (b"\n" if raw.endswith(b"\n") else b"")
    if replay and result != replay:
        raise ValueError("replay does not match source content")
    if result != raw:
        changes["export_v2_sha256"] = sha(result)
        changes["r3_display"] = dict(before=BASE, after=sha(result), field="quality_flags."+KEY,
                                     LC=303, lc_map_sha256=LC, LR_RC=543,
                                     method="LC recorded order, LR/RC SystemRandom.sample without replacement")
        write(export, result)
        write(log, (json.dumps(changes, ensure_ascii=False, indent=1)+"\n").encode())
    print(sha(result))


if __name__ == "__main__":
    main()
