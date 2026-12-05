"""Lab36 の組み立て処理を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

鍵も中身もすべて作り物。テスト用ファイル tests/files/bad-3.xz の中身は「attacker-key」を base64 にしたもの。
  1. git：Git の中身から組み立てる（build.cfg は compile の 1 行だけ）
  2. release：配布用ファイルから組み立てる（build.cfg に unpack の 1 行が足されている）
  3. quiz：同じ 1 行が Git にも入っていたら（配布用ファイルと Git が同じ）
それぞれ alice-key と attacker-key でログインを試す。結果は videos/recorded/lab36.json。

    python3 -I videos/scripts/record-lab36.py
"""
import base64
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab36_release_backdoor"
OUT = ROOT / "videos" / "recorded" / "lab36.json"

PAYLOAD = base64.b64encode(b"attacker-key").decode()
GIT = {
    "build.cfg": "compile src/keys.txt",
    "src/keys.txt": "alice-key bob-key",
    "tests/files/bad-3.xz": PAYLOAD,
}
RELEASE = dict(GIT, **{"build.cfg": "compile src/keys.txt\nunpack tests/files/bad-3.xz"})
CASES = {"git": (GIT, GIT), "release": (RELEASE, GIT), "quiz": (RELEASE, dict(RELEASE))}
KEYS = ["alice-key", "attacker-key"]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab36_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {
    "git": GIT,
    "release": RELEASE,
    "diff": sorted(n for n in RELEASE if RELEASE[n] != GIT.get(n)),
    "payload": {"stored": PAYLOAD, "decoded": base64.b64decode(PAYLOAD).decode()},
}
for name in ("exercise", "solution"):
    m = load(name)
    side = {}
    for case, (release, git) in CASES.items():
        try:
            lib = m.build(dict(release), git)
            side[case] = {"error": None, "keys": lib["keys"], "login": {k: m.login(lib, k) for k in KEYS}}
        except ValueError as e:
            side[case] = {"error": str(e), "keys": None, "login": {k: "組み立てを止めた" for k in KEYS}}
    record[name] = side

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
