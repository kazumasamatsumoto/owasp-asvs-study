"""Lab 43 の小さな受け身の検査。診断でよく指摘される 3 つ（ヘッダ・Cookie・エラー表示）を、応答だけから見る。

攻撃の入力は送らず、ふつうに開いたときの応答を見るだけ。手元の App にだけ向ける（よそのサイトには使わない）。
"""
import re

PAGES = ["/", "/login", "/mypage", "/item?id=1", "/item?id=abc"]
NEED = ["Content-Security-Policy", "X-Content-Type-Options", "Strict-Transport-Security"]
FLAGS = [("Secure", "CWE-614"), ("HttpOnly", "CWE-1004"), ("SameSite", "CWE-1275")]
ORDER = {"中": 0, "低": 1, "情報": 2}


def look(status: int, headers: dict, body: str) -> list:
    """1 つの応答を見て、指摘を (危険度, CWE, 指摘) で返す。"""
    found = [("低", "CWE-693", f"{h} がない") for h in NEED if h not in headers]
    if re.search(r"\d+\.\d+", headers.get("Server", "")):
        found.append(("情報", "CWE-200", "Server ヘッダに版が出る"))
    cookie = headers.get("Set-Cookie")
    if cookie:
        found += [("低", cwe, f"Cookie に {flag} がない") for flag, cwe in FLAGS if flag not in cookie]
    if status >= 500 and "Traceback" in body:
        found.append(("中", "CWE-209", "エラーで中の情報が出る"))
    return found


def scan(app, pages=PAGES) -> dict:
    kinds = {}  # 同じ指摘は 1 つにまとめ、出たページを並べる
    for url in pages:
        path, _, query = url.partition("?")
        params = dict(p.split("=") for p in query.split("&") if p)
        for f in look(*app.handle(path, params)):
            kinds.setdefault(f, []).append(url)
    report = sorted(kinds.items(), key=lambda k: (ORDER[k[0][0]], k[0][1], k[0][2]))
    return {"pages": len(pages), "hits": sum(len(u) for u in kinds.values()), "kinds": [[*f, u] for f, u in report]}
