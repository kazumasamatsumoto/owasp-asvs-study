"""Lab23 のリセット用トークンを、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

作り物の会員「hanako@example.com」のパスワードリセットを、作り物の時刻 2026-12-05 10:00:00（日本時間）に受け付ける。
  1. 攻撃：攻撃者は自分で「パスワードを忘れた」を押し、手元の時計（10:00:02）の前後 30 秒を種にして
     同じ作り方でトークンを作り、1 つずつ試す（このメモリ上の store にだけ試す）
  2. クイズ用：同じ秒に 2 人（hanako と jiro）がリセットを頼んだときのトークン
を記録する。結果は videos/recorded/lab23.json。

    python3 -I videos/scripts/record-lab23.py
"""
import importlib.util
import json
import random
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab23_predictable_random"
OUT = ROOT / "videos" / "recorded" / "lab23.json"
T = 1_796_432_400  # 2026-12-05 10:00:00 +09:00（作り物）
ATTACKER_CLOCK = T + 2
WINDOW = 30


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab23_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def guess_from_time(seed: int) -> str:
    rng = random.Random(seed)
    return "".join(rng.choice("0123456789abcdef") for _ in range(16))


def hhmmss(t: int) -> str:
    s = (t - T) + 36000
    return f"{s // 3600:02d}:{s % 3600 // 60:02d}:{s % 60:02d}"


record = {"requestedAt": hhmmss(T), "attackerClock": hhmmss(ATTACKER_CLOCK), "window": WINDOW}
for name in ("exercise", "solution"):
    m = load(name)
    store = {}
    mail = m.issue_reset_token(store, "hanako@example.com", T)
    tries = []
    hit = None
    for i, seed in enumerate(range(ATTACKER_CLOCK - WINDOW, ATTACKER_CLOCK + WINDOW + 1), 1):
        guess = guess_from_time(seed)
        got = m.use_reset_token(store, guess, T + 60)
        tries.append({"n": i, "seed": hhmmss(seed), "token": guess, "result": got})
        if got:
            hit = tries[-1]
            break
    # 攻撃のあと、本人がメールのトークンを使えたか
    owner = m.use_reset_token(store, mail, T + 90)
    q = {}
    a = m.issue_reset_token(q, "hanako@example.com", T)
    b = m.issue_reset_token(q, "jiro@example.com", T)
    record[name] = {
        "mail": mail,
        "tries": len(tries),
        "first": tries[:3],
        "hit": hit,
        "owner": owner,
        "quiz": {"hanako": a, "jiro": b, "same": a == b},
    }

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
