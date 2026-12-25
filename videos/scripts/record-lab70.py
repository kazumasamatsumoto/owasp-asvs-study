"""Lab70 の「写真の tar を受け取る」を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  photos … ふつうの写真 2 枚    dotdot … 名前に ../ が入った写真    link … 2 枚目が、決済の鍵を指すリンク
  twice … リンクのあとに、同じ名前のふつうの写真（クイズの答え。鍵のファイルが上書きされるか）
お店のフォルダは一時フォルダに作り、終わったら消す。通信はしない。結果は videos/recorded/lab70.json。

    python3 -I videos/scripts/record-lab70.py
"""
import importlib.util
import io
import json
import sys
import tarfile
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab70_symlink_in_archive"
OUT = ROOT / "videos" / "recorded" / "lab70.json"
sys.path.insert(0, str(LAB))
import _shop  # noqa: E402

LINK = "../../secret/pay.key"
CASES = {
    "photos": [("cake1.jpg", _shop.PHOTO), ("cake2.jpg", _shop.PHOTO)],
    "dotdot": [("../cake2.jpg", _shop.PHOTO)],
    "link": [("cake1.jpg", _shop.PHOTO), ("cake2.jpg", LINK)],
    "twice": [("cake2.jpg", LINK), ("cake2.jpg", _shop.PHOTO)],
}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab70_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def text(body):
    return "（写真）" if body == _shop.PHOTO else body.decode().strip()


def run(receive, items):
    data = _shop.pack(*items)
    with tarfile.open(fileobj=io.BytesIO(data)) as tar:
        listing = [{"name": m.name, "link": m.linkname, "size": m.size} for m in tar.getmembers()]
    with tempfile.TemporaryDirectory() as tmp:
        folder, key = _shop.open_shop(Path(tmp))
        code, body = receive(data, folder)
        pages = {}
        for name in ("cake1.jpg", "cake2.jpg"):
            c, b = _shop.show(folder, name)
            pages[name] = {"code": c, "body": text(b)}
        return {"tar": listing, "code": code, "body": body, "pages": pages, "key_after": text(key.read_bytes())}


record = {"python": sys.version.split()[0]}
for target in ("exercise", "solution"):
    receive = load(target).receive
    record[target] = {name: run(receive, items) for name, items in CASES.items()}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
