"""Lab97 の「こづち貯金のログイン」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  honest   … 花子さん本人が、自分のパスワードで入る
  wrong    … 1 文字だけ違うパスワード
  attack   … 名簿の控えにあるハッシュを、そのままパスワードの欄に貼り付ける
  everyone … 名簿の控えの 412 人全員に、同じことをする
アプリも人も手元のメモリの中だけのもの（labs/lab97_hash_login/_bank.py）で、通信はしない。結果は videos/recorded/lab97.json。
塩は毎回変わるので、halfway と solution のハッシュの文字は、録るたびに変わる。

    python3 -I videos/scripts/record-lab97.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab97_hash_login"
OUT = ROOT / "videos" / "recorded" / "lab97.json"
sys.path.insert(0, str(LAB))
from _bank import attack, everyone, honest, wrong  # noqa: E402


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab97_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {}
for name in ("exercise", "halfway", "solution"):
    m = target(name)
    record[name] = {"honest": honest(m), "wrong": wrong(m), "attack": attack(m), "everyone": everyone(m)}
    print(name, json.dumps(record[name], ensure_ascii=False))
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
