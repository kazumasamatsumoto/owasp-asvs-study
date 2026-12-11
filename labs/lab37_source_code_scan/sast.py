"""Lab 37 の小さなソースコード検査（SAST）。Semgrep と同じ考え方：決まった書き方（ルール）を、コードの形に当てて探す。

アプリは動かさない。ソースを読むだけ。行の終わりに「# nosast」があれば、人が確かめた誤検知として、警告から外す。
"""
import ast
import re

SECRET = re.compile(r"password|secret|token|api_key", re.I)


def sql_fstring(node):  # $DB.execute(f"...")
    return isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute) and node.func.attr == "execute" \
        and bool(node.args) and isinstance(node.args[0], ast.JoinedStr)


def shell_true(node):  # $F(..., shell=True)
    return isinstance(node, ast.Call) and any(k.arg == "shell" and getattr(k.value, "value", None) is True for k in node.keywords)


def hardcoded_secret(node):  # PASSWORD = "..."
    return isinstance(node, ast.Assign) and isinstance(node.value, ast.Constant) and isinstance(node.value.value, str) \
        and any(isinstance(t, ast.Name) and SECRET.search(t.id) for t in node.targets)


RULES = [  # (危険度, CWE, ルールの名前, 当てはまるか)
    ("高", "CWE-89", "sql-fstring", sql_fstring),
    ("高", "CWE-78", "shell-true", shell_true),
    ("中", "CWE-798", "hardcoded-secret", hardcoded_secret),
]
ORDER = {"高": 0, "中": 1, "低": 2}


def scan_source(source: str) -> dict:
    lines = source.splitlines()
    alerts, ignored = [], []
    for node in ast.walk(ast.parse(source)):
        for risk, cwe, rule, hit in RULES:
            if hit(node):
                line = lines[node.lineno - 1]
                (ignored if "# nosast" in line else alerts).append((risk, cwe, rule, node.lineno))
    key = lambda a: (ORDER[a[0]], a[3])  # noqa: E731
    return {"lines": len(lines), "alerts": sorted(alerts, key=key), "ignored": sorted(ignored, key=key)}


def scan(path) -> dict:
    with open(path, encoding="utf-8") as f:
        return scan_source(f.read())
