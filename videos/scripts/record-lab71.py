"""Lab71 の「口コミの写真を載せる」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  plain … メモの無い写真    text … 写真ではないファイル    phone … 日時・機種・場所のメモが入った写真
  exif_only … 直した後の「残すもの」を「Exif 以外は全部」に変えたとき（クイズの答え。コメントの欄が残るか）
写真は一時フォルダに置き、終わったら消す。通信はしない。結果は videos/recorded/lab71.json。

    python3 -I videos/scripts/record-lab71.py
"""
import importlib.util
import json
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab71_photo_location"
OUT = ROOT / "videos" / "recorded" / "lab71.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402

COMMENT = "花子の家の台所で撮影"
CASES = {"plain": _shop.CAKE, "text": "ケーキおいしかった".encode(), "phone": _shop.phone_photo()}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab71_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(post_photo, data):
    with tempfile.TemporaryDirectory() as tmp:
        code, body = post_photo(data, Path(tmp))
        page = Path(tmp) / "review.jpg"
        shown = page.read_bytes() if page.exists() else None
    record = {"sent": len(data), "code": code, "body": body}
    if shown is not None:
        record |= {"shown": len(shown), "memo": _shop.read_memo(shown), "picture_same": shown.endswith(_shop.CAKE[20:]),
                   "segments": [{"kind": f"{k:02X}", "size": len(b) + 4} for k, b in _shop.segments(shown)]}
    return record


record = {"python": sys.version.split()[0]}
for target in ("exercise", "solution"):
    record[target] = {name: run(load(target).post_photo, data) for name, data in CASES.items()}
only = load("solution")
only.KEEP = set(range(256)) - {0xE1}
record["exif_only"] = {"before": _shop.read_memo(_shop.phone_photo(comment=COMMENT)),
                       **run(only.post_photo, _shop.phone_photo(comment=COMMENT))}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False))
