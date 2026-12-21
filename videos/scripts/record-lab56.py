"""Lab56 の支払いのページを、直す前（exercise.py）と直した後（solution.py）で、
CDN の中身がいつものとき・差し替わったときの 2 通りで開いて記録する。

  tag      … ページに書かれた script の行
  original … いつもの中身で開いた結果（動いた / 止めた / 送られた）
  tampered … 同じ URL のまま中身が差し替わったときの結果
  prints   … いつもの中身と差し替わった中身の指紋（SHA-384）
CDN もブラウザも手元のメモリの中だけのまね（labs/lab56_script_integrity/_cdn.py, _browser.py）で、通信はしない。
結果は videos/recorded/lab56.json。

    python3 -I videos/scripts/record-lab56.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab56_script_integrity"
OUT = ROOT / "videos" / "recorded" / "lab56.json"
sys.path.insert(0, str(LAB))
import _cdn  # noqa: E402
from _browser import fingerprint, open_page  # noqa: E402

CARD = "4111 1111 1111 1111"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab56_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {
    "url": _cdn.URL,
    "card": CARD,
    "original": _cdn.ORIGINAL,
    "added": _cdn.TAMPERED[len(_cdn.ORIGINAL):],
    "prints": {"original": fingerprint(_cdn.ORIGINAL), "tampered": fingerprint(_cdn.TAMPERED)},
}
for name in ("exercise", "solution"):
    html = load(name).checkout_page()
    record[name] = {
        "tag": next(line for line in html.splitlines() if line.startswith("<script")),
        "original": open_page(html, _cdn.cdn(_cdn.ORIGINAL), CARD),
        "tampered": open_page(html, _cdn.cdn(_cdn.TAMPERED), CARD),
    }
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
