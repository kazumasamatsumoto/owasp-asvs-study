"""Lab124 の「切り取って保存」を、直す前（exercise）と直した後（solution）で動かして記録する。

全部、手元の一時フォルダの中だけ。人も住所も架空のもの。結果は videos/recorded/lab124.json（絵は PNG に直して入れる）。

    python3 -I videos/scripts/record-lab124.py
"""
import base64
import importlib.util
import json
import struct
import sys
import tempfile
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab124_cut_off_address"
OUT = ROOT / "videos" / "recorded" / "lab124.json"
sys.path.insert(0, str(LAB))
from _photo import HANAKO, KEEP, below, parse, peek, post_all, postcard, shown  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab124_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def png(pbm):
    """画面に出すために、PBM の点をそのまま PNG（1 ビット白黒）にする。PBM は 1 が黒、PNG は 0 が黒"""
    w, h, at = parse(pbm)
    row = w // 8
    raw = b"".join(b"\0" + bytes(b ^ 255 for b in pbm[at + y * row:at + (y + 1) * row]) for y in range(h))
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))  # noqa: E731
    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 1, 0, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    return "data:image/png;base64," + base64.b64encode(data).decode()


def result(board):
    return {"read": sum(peek(d) == below(n) for n, d in board.items()), "size": len(board[HANAKO]), "shown": len(shown(board[HANAKO])),
            "rest": len(board[HANAKO]) - len(shown(board[HANAKO])), "found": {n: png(peek(d)) for n, d in board.items() if peek(d)}}


bad, good = target("exercise"), target("solution")
old = post_all(bad)
ok = post_all(good)


def resave(board):  # 直す前に載せた写真を、直したアプリで、もう一度保存し直す
    out = {}
    with tempfile.TemporaryDirectory() as d:
        for n, data in board.items():
            p = Path(d) / f"{n}.pbm"
            p.write_bytes(data)
            good.save_crop(p, KEEP)
            out[n] = p.read_bytes()
    return out


record = {"people": len(old), "original": {"size": len(postcard(HANAKO)), "png": png(postcard(HANAKO))}, "shownPng": png(shown(old[HANAKO])),
          "exercise": result(old), "solution": {**result(ok), "png": png(shown(ok[HANAKO]))},
          "afterUpdate": sum(peek(d) == below(n) for n, d in old.items()), "resaved": sum(peek(d) == below(n) for n, d in resave(old).items())}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print({k: v for k, v in record.items() if isinstance(v, int)}, record["original"]["size"], *[(k, record[k]["read"], record[k]["size"], record[k]["shown"], record[k]["rest"]) for k in ("exercise", "solution")])
