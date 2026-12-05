"""Lab 31 の小さな自動スキャナ。OWASP ZAP と同じ順に動く：巡回 → 受け身の検査 → 攻撃の検査 → 警告の一覧。

手元の App にだけ向ける（よそのサイトには使わない）。
"""
import re
from urllib.parse import parse_qsl, urlsplit

USER = "alice"  # 依頼主から受け取ったテスト用アカウント
SQL_ERRORS = ("OperationalError", "syntax error", "unrecognized token")
PAYLOADS = [  # 攻撃の検査：見つけたパラメータに 1 つずつ入れて、返事を見る
    ("高", "CWE-79", "入力がそのまま HTML に出る", "<i>zap</i>", lambda s, b: "<i>zap</i>" in b),
    ("高", "CWE-89", "SQL のエラーが返る", "'", lambda s, b: any(e in b for e in SQL_ERRORS)),
]
ORDER = {"高": 0, "中": 1, "低": 2}


def split(url: str) -> tuple:
    u = urlsplit(url)
    return u.path, dict(parse_qsl(u.query))


def spider(app) -> list:
    """巡回：トップページからリンクをたどり、見つかった URL を並べる。"""
    todo, seen = ["/"], []
    while todo:
        url = todo.pop(0)
        if url in seen:
            continue
        seen.append(url)
        status, headers, body = app.handle(USER, *split(url))
        todo += re.findall(r'href="([^"]+)"', body)
    return seen


def passive(app, urls: list) -> list:
    """受け身の検査：ふつうに開いたときの応答を見るだけ（攻撃の入力は送らない）。"""
    missing = [u for u in urls if "Content-Security-Policy" not in app.handle(USER, *split(u))[1]]
    return [("中", "CWE-693", "CSP ヘッダがない", f"{len(missing)} ページ", "—")] if missing else []


def active(app, urls: list) -> list:
    """攻撃の検査：パラメータごとに、決まった入力を 1 つずつ送る。"""
    found = []
    for url in urls:
        path, params = split(url)
        for name in params:
            for risk, cwe, title, value, hit in PAYLOADS:
                status, headers, body = app.handle(USER, path, {**params, name: value})
                if hit(status, body):
                    found.append((risk, cwe, title, f"{path}?{name}=", value))
    return found


def scan(app) -> dict:
    urls = spider(app)
    alerts = sorted(passive(app, urls) + active(app, urls), key=lambda a: ORDER[a[0]])
    return {"urls": urls, "alerts": alerts, "requests": len(app.access_log)}
