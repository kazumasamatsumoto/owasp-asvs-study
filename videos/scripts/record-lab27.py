"""Lab27 の受け取りページを、直す前（exercise.py）と直した後（solution.py）で実際に動かして記録する。

データベースはメモリ上の SQLite。会社名・ファイル名・API キーは作り物。
  1. ふつうの受け取り：番号 K7Q2-A
  2. 攻撃：番号の欄に x' OR '1'='1（全部の会社のファイル）
  3. 攻撃：番号の欄に x' UNION SELECT name, api_key FROM admins --（管理者の API キー）
  4. クイズ用：番号の欄に x' OR owner = 'B社
を記録する（実際に組み立てられた SQL の文も残す）。結果は videos/recorded/lab27.json。

    python3 -I videos/scripts/record-lab27.py
"""
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab27_file_transfer_sqli"
OUT = ROOT / "videos" / "recorded" / "lab27.json"
FILES = [
    ("K7Q2-A", "A社", "請求書_11月.pdf"),
    ("M3X9-B", "B社", "社員名簿.xlsx"),
    ("P5R1-B", "B社", "契約書.pdf"),
    ("T8W4-C", "C社", "設計図.zip"),
]
ADMINS = [("admin", "fake-key-1234")]
CASES = [
    ("normal", "K7Q2-A"),
    ("all", "x' OR '1'='1"),
    ("union", "x' UNION SELECT name, api_key FROM admins --"),
    ("quiz", "x' OR owner = 'B社"),
]


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab27_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


record = {"files": FILES, "admins": ADMINS, "cases": dict(CASES)}
for name in ("exercise", "solution"):
    m = load(name)
    side = {}
    for key, code in CASES:
        conn = m.make_db(FILES, ADMINS)
        sent = []
        conn.set_trace_callback(sent.append)  # DB に実際に届いた SQL の文
        rows = m.receive_page(conn, code)
        side[key] = {"rows": [list(r) for r in rows], "sql": [s for s in sent if s.startswith("SELECT")]}
    record[name] = side

OUT.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
