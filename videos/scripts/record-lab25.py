"""Lab25 の会員サイトに、2 つの検査スクリプト（checks.py）を手元で向けて記録する。

  1. 診断（assess）：直す前・直した後
  2. ペネトレーションテスト（pentest）：直す前・直した後
  3. クイズ用：直す前のサイトで「他人のメモ」だけ直したもの（solution の note を使う）に pentest
を記録する。パスワードはすべて作り物。よそのサイトには何も送らない。結果は videos/recorded/lab25.json。

    python3 -I videos/scripts/record-lab25.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab25_assessment_vs_pentest"
OUT = ROOT / "videos" / "recorded" / "lab25.json"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab25_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


checks = load("checks")
ex, so = load("exercise"), load("solution")


class OnlyNoteFixed(ex.App):
    """直す前のサイトで、メモの持ち主の確認だけを直したもの（クイズ用）。"""
    note = so.App.note


def run(App):
    return {"assess": checks.assess(App), "pentest": checks.pentest(App())}


record = {"exercise": run(ex.App), "solution": run(so.App), "quiz": run(OnlyNoteFixed),
          "common": checks.COMMON, "guessUsers": checks.GUESS_USERS}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
