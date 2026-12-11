"""Lab37 の小さなショップのソースに、同じフォルダの sast.py（Semgrep と同じ考え方の小さなルール検査）を手元で当てて記録する。

  1. 直す前（exercise）：検査した行数と、警告の一覧（アプリは動かさない）
  2. 警告の確かめ：手元のメモリ上の DB で、警告の行に入力を入れて、本当に起きるかを見る。count_orders は誤検知
  3. 見逃し：get_order で alice が bob の注文 2 を見る（ルールには当たらない）
  4. 直した後（solution）：再検査と、同じ確かめ
  5. クイズ用：直した後の count_orders を、表の名前を引数で受け取るように書き換える（# nosast の印は残す / 外す）
名前・メールはすべて作り物。よそには何も送らない。結果は videos/recorded/lab37.json。

    python3 -I videos/scripts/record-lab37.py
"""
import importlib.util
import json
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab37_source_code_scan"
OUT = ROOT / "videos" / "recorded" / "lab37.json"
os.environ.pop("SHOP_ADMIN_PASSWORD", None)


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab37_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


sast = load("sast")


def run(name):
    M = load(name)
    db = M.setup()
    result = sast.scan(LAB / f"{name}.py")
    result["checks"] = {
        "sql": M.find_user(db, "' OR '1'='1"),
        "count": M.count_orders(db),
        "shell": M.label("box; echo HACKED"),
        "secret": M.is_admin("shop-admin-2024"),
        "owner": M.get_order(db, "alice", 2),
    }
    return result


src = (LAB / "solution.py").read_text(encoding="utf-8")
old_def, old_sql = "def count_orders(db) -> int:", 'f"SELECT COUNT(*) FROM {TABLE}"'
assert old_def in src and old_sql in src
changed = src.replace(old_def, "def count_orders(db, table: str) -> int:").replace(old_sql, 'f"SELECT COUNT(*) FROM {table}"')
line = next(l for l in changed.splitlines() if "{table}" in l)
quiz = {
    "line": line.strip(),
    "kept": sast.scan_source(changed),
    "removed": sast.scan_source(changed.replace(line, line.split("  # nosast")[0])),
}

record = {"exercise": run("exercise"), "solution": run("solution"), "quiz": quiz}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
