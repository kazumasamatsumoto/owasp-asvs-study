"""Lab59 のチャットに、直す前（exercise.py）と直した後（solution.py）でつないで記録する。

  shop  … 花子さんが、お店の画面からつなぐ
  guest … ログインしていない人が、お店の画面からつなぐ
  evil  … ログイン中の花子さんが占いのページを開き、そのページのプログラムがつないで、1 行送る
  tool  … 攻撃者が自分の道具で、Origin をお店と偽ってつなぐ（花子さんの Cookie は無い。クイズの答え）
ブラウザもチャットも手元のメモリの中だけのまね（labs/lab59_websocket_origin/_chat.py）で、通信はしない。
結果は videos/recorded/lab59.json。

    python3 -I videos/scripts/record-lab59.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab59_websocket_origin"
OUT = ROOT / "videos" / "recorded" / "lab59.json"
sys.path.insert(0, str(LAB))
from _chat import Browser, Chat  # noqa: E402

SHOP, EVIL = "https://shop.example", "https://uranai.example"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab59_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "solution"):
    mod = load(name)
    record[name] = {
        "shop": Browser("sid-hanako").open_chat(SHOP, Chat(mod.connect)),
        "guest": Browser(None).open_chat(SHOP, Chat(mod.connect)),
        "evil": Browser("sid-hanako").open_chat(EVIL, Chat(mod.connect), "届け先を、やま町 9-9-9 に変えてください"),
        "tool": Chat(mod.connect).open({"Upgrade": "websocket", "Origin": SHOP}),
    }
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
