import type { Snippet } from '../../parts/snippet';

export const APP: Snippet = {
  repo: 'labs',
  file: 'lab43_common_findings/exercise.py',
  start: 20,
  code: `def handle(path: str, params: dict) -> tuple:
    """すべての応答が通る、共通の後処理。(状態コード, ヘッダ, 本文) を返す。"""
    headers = {"Content-Type": "text/html; charset=utf-8", "Server": "Kaiin/2.4.1 Python/3.8.10"}  # ❌ 版を出す
    try:
        status, body, sid = page(path, params)
    except Exception as e:
        status, body, sid = 500, f"Traceback: {type(e).__name__}: {e} (page, Python 3.8.10)", None  # ❌ 中の情報
    if sid:
        headers["Set-Cookie"] = f"session={sid}; Path=/"  # ❌ Secure・HttpOnly・SameSite がない
    return status, headers, body  # ❌ 守りのヘッダを 1 つも付けない`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab43_common_findings/check.py',
  start: 7,
  code: `PAGES = ["/", "/login", "/mypage", "/item?id=1", "/item?id=abc"]
NEED = ["Content-Security-Policy", "X-Content-Type-Options", "Strict-Transport-Security"]
FLAGS = [("Secure", "CWE-614"), ("HttpOnly", "CWE-1004"), ("SameSite", "CWE-1275")]
ORDER = {"中": 0, "低": 1, "情報": 2}


def look(status: int, headers: dict, body: str) -> list:
    """1 つの応答を見て、指摘を (危険度, CWE, 指摘) で返す。"""
    found = [("低", "CWE-693", f"{h} がない") for h in NEED if h not in headers]
    if re.search(r"\\d+\\.\\d+", headers.get("Server", "")):
        found.append(("情報", "CWE-200", "Server ヘッダに版が出る"))
    cookie = headers.get("Set-Cookie")
    if cookie:
        found += [("低", cwe, f"Cookie に {flag} がない") for flag, cwe in FLAGS if flag not in cookie]
    if status >= 500 and "Traceback" in body:
        found.append(("中", "CWE-209", "エラーで中の情報が出る"))
    return found`,
};

export const HDRS: Snippet = {
  repo: 'labs',
  file: 'lab43_common_findings/solution.py',
  start: 6,
  code: `ERROR_LOG = []  # 中の情報は、ここ（サーバーのログ）にだけ残す

SECURITY_HEADERS = {
    "Content-Security-Policy": "default-src 'self'; frame-ancestors 'none'",
    "X-Content-Type-Options": "nosniff",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab43_common_findings/solution.py',
  start: 28,
  code: `def handle(path: str, params: dict) -> tuple:
    """すべての応答が通る、共通の後処理。(状態コード, ヘッダ, 本文) を返す。"""
    headers = {"Content-Type": "text/html; charset=utf-8", **SECURITY_HEADERS}  # ✅ 版は出さず、守りのヘッダを全部に
    try:
        status, body, sid = page(path, params)
    except Exception:
        ERROR_LOG.append(traceback.format_exc())
        status, body, sid = 500, f"エラーが起きました（問い合わせ番号 {len(ERROR_LOG):04d}）", None  # ✅ 番号だけ
    if sid:
        headers["Set-Cookie"] = f"session={sid}; Path=/; Secure; HttpOnly; SameSite=Lax"  # ✅ 3 つの印
    return status, headers, body`,
};
