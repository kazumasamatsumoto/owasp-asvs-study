"""Lab20 の admin_login を、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

作り物の 2 つのお店（A 店・B 店）が、同じプログラムを使い、それぞれ自分の環境変数に
別々の管理者パスワード（のハッシュ）を置いている、という設定で、
  1. 攻撃者がプログラムのソースから PASSWORD = "…" の行を探す
  2. 見つけたパスワード（見つからなければ、直す前の版にあった Shop-Admin-2024）で、A 店・B 店の管理者に入れるか
  3. 各店の本当の管理者が、自分の店のパスワードで入れるか
  4. 環境変数が空のお店で、見つけたパスワードで入れるか（クイズ用）
を記録する。結果は videos/recorded/lab20.json。

    python3 -I videos/scripts/record-lab20.py
"""
import importlib.util
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab20_hardcoded_credentials"
OUT = ROOT / "videos" / "recorded" / "lab20.json"
OLD = "Shop-Admin-2024"
SHOPS = {"A": "tangerine-ladder-58-orbit", "B": "marble-quiet-71-harbor"}


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab20_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def run(name):
    m = load(name)
    src = (LAB / f"{name}.py").read_text().split("\n")
    found = [(i + 1, l.strip()) for i, l in enumerate(src) if re.search(r"PASSWORD\s*=\s*['\"]", l)]
    leaked = re.search(r"['\"](.+)['\"]", found[0][1]).group(1) if found else None
    envs = {k: {"ADMIN_PASSWORD_HASH": m.make_hash(pw, f"salt-for-shop-{k}".encode())} for k, pw in SHOPS.items()}
    return {
        "found": [{"line": n, "text": t} for n, t in found],
        "leaked": leaked,
        "tried": leaked or OLD,
        "attacker": {k: m.admin_login("admin", leaked or OLD, envs[k]) for k in SHOPS},
        "owner": {k: m.admin_login("admin", SHOPS[k], envs[k]) for k in SHOPS},
        "quiz_empty_env": m.admin_login("admin", OLD, {}),
    }


record = {n: run(n) for n in ("exercise", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
