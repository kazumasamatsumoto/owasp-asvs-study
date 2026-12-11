import type { Snippet } from '../../parts/snippet';

export const TOP: Snippet = {
  repo: 'labs',
  file: 'lab37_source_code_scan/exercise.py',
  start: 5,
  code: `TABLE = "orders"  # 決まった表の名前（利用者の入力ではない）
ADMIN_PASSWORD = "shop-admin-2024"  # ❌ パスワードをコードに書く`,
};

export const SHOP: Snippet = {
  repo: 'labs',
  file: 'lab37_source_code_scan/exercise.py',
  start: 18,
  code: `def find_user(db, name: str) -> list:
    return db.execute(f"SELECT name, email FROM users WHERE name = '{name}'").fetchall()  # ❌ 入力を SQL に入れる


def count_orders(db) -> int:
    return db.execute(f"SELECT COUNT(*) FROM {TABLE}").fetchone()[0]


def label(text: str) -> str:
    """出荷ラベルの文字を、外のコマンド（echo）で作る。"""
    return subprocess.run(f"echo {text}", shell=True, capture_output=True, text=True).stdout  # ❌ 入力をシェルに渡す


def is_admin(password: str) -> bool:
    return password == ADMIN_PASSWORD


def get_order(db, user: str, order_id: int):
    row = db.execute("SELECT owner, item FROM orders WHERE id = ?", (order_id,)).fetchone()
    return row[1] if row else None  # ❌ 持ち主かどうかを確かめない`,
};

export const RULE: Snippet = {
  repo: 'labs',
  file: 'lab37_source_code_scan/sast.py',
  start: 11,
  code: `def sql_fstring(node):  # $DB.execute(f"...")
    return isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute) and node.func.attr == "execute" \\
        and bool(node.args) and isinstance(node.args[0], ast.JoinedStr)`,
};

export const RULES: Snippet = {
  repo: 'labs',
  file: 'lab37_source_code_scan/sast.py',
  start: 25,
  code: `RULES = [  # (危険度, CWE, ルールの名前, 当てはまるか)
    ("高", "CWE-89", "sql-fstring", sql_fstring),
    ("高", "CWE-78", "shell-true", shell_true),
    ("中", "CWE-798", "hardcoded-secret", hardcoded_secret),
]`,
};

export const SCAN: Snippet = {
  repo: 'labs',
  file: 'lab37_source_code_scan/sast.py',
  start: 33,
  code: `def scan_source(source: str) -> dict:
    lines = source.splitlines()
    alerts, ignored = [], []
    for node in ast.walk(ast.parse(source)):
        for risk, cwe, rule, hit in RULES:
            if hit(node):
                line = lines[node.lineno - 1]
                (ignored if "# nosast" in line else alerts).append((risk, cwe, rule, node.lineno))
    key = lambda a: (ORDER[a[0]], a[3])  # noqa: E731
    return {"lines": len(lines), "alerts": sorted(alerts, key=key), "ignored": sorted(ignored, key=key)}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab37_source_code_scan/solution.py',
  start: 20,
  code: `def find_user(db, name: str) -> list:
    return db.execute("SELECT name, email FROM users WHERE name = ?", (name,)).fetchall()  # ✅ プレースホルダ


def count_orders(db) -> int:
    return db.execute(f"SELECT COUNT(*) FROM {TABLE}").fetchone()[0]  # nosast: TABLE は定数（人が確かめた）


def label(text: str) -> str:
    """出荷ラベルの文字を、外のコマンド（echo）で作る。"""
    return subprocess.run(["echo", text], capture_output=True, text=True).stdout  # ✅ シェルを通さない


def is_admin(password: str) -> bool:
    return bool(ADMIN_PASSWORD) and hmac.compare_digest(password, ADMIN_PASSWORD)


def get_order(db, user: str, order_id: int):
    row = db.execute("SELECT owner, item FROM orders WHERE id = ? AND owner = ?", (order_id, user)).fetchone()
    return row[1] if row else None  # ✅ 自分の注文だけ`,
};
