"""Lab29 の表示名チェックを、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

  1. ふつうの名前「Taro Yamada」
  2. 攻撃：「a を n 個 + !」（最後の 1 文字だけ合わない）を、n = 16〜26 で渡して、かかった時間を測る
  3. 直す前だけ、クイズの A「a を 26 個」（最後まで合う）も渡す
  4. 直した後だけ、10000 文字の同じ形の文字列も渡す
を記録する。動かすのは、このプロセスの中の関数だけ。結果は videos/recorded/lab29.json。

    python3 -I videos/scripts/record-lab29.py
"""
import importlib.util
import json
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab29_redos"
OUT = ROOT / "videos" / "recorded" / "lab29.json"
NS = [16, 18, 20, 22, 24, 26]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab29_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def timed(m, s):
    t0 = time.perf_counter()
    ok = m.is_valid_name(s)
    return {"len": len(s), "ok": ok, "ms": round((time.perf_counter() - t0) * 1000, 3)}


record = {"pattern": {}, "normal": "Taro Yamada"}
for name in ("exercise", "solution"):
    m = load(name)
    record["pattern"][name] = m.NAME.pattern
    record[name] = {
        "normal": timed(m, "Taro Yamada"),
        "evil": [dict(n=n, **timed(m, "a" * n + "!")) for n in NS],
    }
    if name == "exercise":
        record[name]["quizA"] = timed(m, "a" * 26)  # クイズの A（最後まで合う）
    if name == "solution":
        record[name]["huge"] = timed(m, "a" * 10000 + "!")
        record[name]["fixed30"] = timed(m, "a" * 29 + "!")

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False))
