"""Lab95 の「ほかのサービスでログイン」を、直す前（exercise.py）・惜しい直し方（halfway.py）・直した後（solution.py）で動かして記録する。

  attack … 知らない人が、外のサービスに花子さんのアドレスで登録し（確認メールは開けない）、お店にログインして、ポイントを使う
  hanako … 花子さん本人が、確認メールを開いてからログインする
  number … 別のサービスの、花子さんと同じ番号の人がログインする
お店もサービスも手元のメモリの中だけのもの（labs/lab95_social_login/_shop.py）で、通信はしない。結果は videos/recorded/lab95.json。

    python3 -I videos/scripts/record-lab95.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab95_social_login"
OUT = ROOT / "videos" / "recorded" / "lab95.json"
sys.path.insert(0, str(LAB))
from _shop import attack, hanako, same_number  # noqa: E402


def login_of(name):
    spec = importlib.util.spec_from_file_location(f"lab95_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.login


record = {}
for name in ("exercise", "halfway", "solution"):
    login = login_of(name)
    record[name] = {"attack": attack(login), "hanako": hanako(login), "number": same_number(login)}
    print(name, json.dumps(record[name], ensure_ascii=False))
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
