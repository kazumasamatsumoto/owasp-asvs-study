"""Lab55 の署名の比べ方を、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  message … 支払っていない注文を「支払い済み」にする知らせ
  real    … お店が計算する正しい署名（攻撃する側には見えない。答え合わせ用）
  guess   … 返事の遅さ（比べた文字の数）だけで署名を当てた結果。1〜2 文字目の 16 通りの表、送った回数、受け付けたか
  quiz    … 最後の 1 文字だけ違う署名と、1 文字目から違う署名で、比べた文字の数
知らせを送るのも当てるのも、手元のメモリの中だけで行う（通信はしない）。
結果は videos/recorded/lab55.json。

    python3 -I videos/scripts/record-lab55.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab55_timing_compare"
OUT = ROOT / "videos" / "recorded" / "lab55.json"
sys.path.insert(0, str(LAB))
from _clock import Clock  # noqa: E402
from _guess import guess_mac  # noqa: E402

MESSAGE = "order=1042&amount=5000&status=paid"


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab55_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def ticks(m, mac):
    c = Clock()
    ok = m.accept_payment(MESSAGE, mac, c)
    return {"mac": mac, "accepted": ok, "ticks": c.ticks}


record = {"message": MESSAGE}
for name in ("exercise", "solution"):
    m = load(name)
    real = m.sign(MESSAGE)
    record["real"] = real
    g = guess_mac(m.accept_payment, MESSAGE)
    flip = lambda ch: "0" if ch != "0" else "1"  # noqa: E731
    record[name] = {
        "guess": {
            "mac": g["mac"],
            "accepted": g["accepted"],
            "tries": g["tries"],
            "matchesReal": g["mac"] == real,
            "rows": [[{"ch": ch, "ticks": t} for ch, t in row] for row in g["table"][:2]],
        },
        "quiz": {
            "lastWrong": ticks(m, real[:-1] + flip(real[-1])),
            "firstWrong": ticks(m, flip(real[0]) + real[1:]),
        },
    }
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps({k: (v if k in ("message", "real") else {"guess": {x: y for x, y in v["guess"].items() if x != "rows"}, "row0": v["guess"]["rows"][0], "quiz": v["quiz"]}) for k, v in record.items()}, ensure_ascii=False, indent=1))
