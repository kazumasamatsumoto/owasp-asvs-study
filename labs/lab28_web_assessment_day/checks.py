"""Lab 28 の診断スクリプト。手元の App にだけ向ける（よそのサイトには使わない）。

ヒアリングで決めたこと（対象の画面・対象外・テスト用アカウント）を SCOPE に書き、
洗い出し → 検査（観点ごと）→ 報告書 → 再診断、の順に進める。
"""
SCOPE = {
    "対象": ["/search", "/order"],
    "対象外": {"/checkout": "本物の決済につながるので、ヒアリングで対象外にした"},
    "アカウント": "alice",  # 依頼主から受け取ったテスト用アカウント
}
MARK = "<i>x</i>"
ORDER = {"高": 0, "中": 1, "低": 2}


def inventory(App) -> dict:
    """洗い出し：サイトの画面を全部並べ、対象と対象外に分ける。"""
    return {"対象": [p for p in App.routes if p in SCOPE["対象"]],
            "対象外": [(p, SCOPE["対象外"][p]) for p in App.routes if p in SCOPE["対象外"]]}


def send(app, path: str, params: dict) -> tuple:
    """対象の画面にだけ送る。対象外に送ろうとしたら止める。"""
    if path not in SCOPE["対象"]:
        raise PermissionError(f"{path} は対象外なので送らない")
    return app.handle(SCOPE["アカウント"], path, params)


def assess(app) -> list:
    """観点ごとに確かめ、(危険度, CWE, 画面, 見つかったこと, 再現の入力) を返す。"""
    found = []
    status, headers, body = send(app, "/search", {"q": MARK})  # 観点 1: 入力がそのまま HTML に出るか
    if MARK in body:
        found.append(("高", "CWE-79", "/search", "入力が そのまま HTML に出る", f"q={MARK}"))
    if "Content-Security-Policy" not in headers:  # 観点 2: 守りのヘッダがあるか
        found.append(("低", "CWE-693", "/search", "CSP ヘッダがない", "応答ヘッダを見る"))
    status, headers, body = send(app, "/order", {"id": "102"})  # 観点 3: 他人の注文が見えるか
    if status == 200:
        found.append(("高", "CWE-639", "/order", "番号を変えると 他人の注文が見える", "id=102"))
    status, headers, body = send(app, "/order", {"id": "abc"})  # 観点 4: エラーで中の情報が出るか
    if "postgres://" in body:
        found.append(("中", "CWE-209", "/order", "エラーに DB の接続先が出る", "id=abc"))
    return found


def report(found: list) -> list:
    """報告書：危険度の高い順に並べ、番号をつける。"""
    rows = sorted(found, key=lambda f: ORDER[f[0]])
    return [(f"No.{i}", *row) for i, row in enumerate(rows, 1)]
