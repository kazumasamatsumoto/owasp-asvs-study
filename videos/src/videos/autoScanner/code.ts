import type { Snippet } from '../../parts/snippet';

export const SITE: Snippet = {
  repo: 'labs',
  file: 'lab31_auto_scanner/exercise.py',
  start: 17,
  code: `        headers = {"Content-Type": "text/html"}  # ❌ 守りのヘッダがない
        if path == "/":
            return 200, headers, '<a href="/search?q=cat">検索</a> <a href="/post?id=1">記事 1</a>'
        if path == "/search":
            return 200, headers, f"<p>{params['q']} の検索結果</p>"  # ❌ 入力をそのまま HTML に入れる
        if path == "/post":
            try:
                row = self.db.execute(f"SELECT owner, state, title FROM posts WHERE id = {params['id']}").fetchone()  # ❌ 文字をつなげて SQL を作る
            except sqlite3.Error as e:
                return 500, headers, f"エラー: {e!r}"  # ❌ DB のエラーをそのまま返す
            if row is None:
                return 404, headers, "ありません"
            return 200, headers, f"<h1>{row[2]}</h1>"  # ❌ 下書きでも、持ち主かどうかを確かめない
        if path == "/admin":  # どこからもリンクされていない管理画面
            return 200, headers, "管理画面：全員のパスワードを初期化する"  # ❌ 誰でも開ける`,
};

export const SPIDER: Snippet = {
  repo: 'labs',
  file: 'lab31_auto_scanner/scanner.py',
  start: 22,
  code: `def spider(app) -> list:
    """巡回：トップページからリンクをたどり、見つかった URL を並べる。"""
    todo, seen = ["/"], []
    while todo:
        url = todo.pop(0)
        if url in seen:
            continue
        seen.append(url)
        status, headers, body = app.handle(USER, *split(url))
        todo += re.findall(r'href="([^"]+)"', body)
    return seen`,
};

export const PASSIVE: Snippet = {
  repo: 'labs',
  file: 'lab31_auto_scanner/scanner.py',
  start: 35,
  code: `def passive(app, urls: list) -> list:
    """受け身の検査：ふつうに開いたときの応答を見るだけ（攻撃の入力は送らない）。"""
    missing = [u for u in urls if "Content-Security-Policy" not in app.handle(USER, *split(u))[1]]
    return [("中", "CWE-693", "CSP ヘッダがない", f"{len(missing)} ページ", "—")] if missing else []`,
};

export const PAYLOADS: Snippet = {
  repo: 'labs',
  file: 'lab31_auto_scanner/scanner.py',
  start: 10,
  code: `PAYLOADS = [  # 攻撃の検査：見つけたパラメータに 1 つずつ入れて、返事を見る
    ("高", "CWE-79", "入力がそのまま HTML に出る", "<i>zap</i>", lambda s, b: "<i>zap</i>" in b),
    ("高", "CWE-89", "SQL のエラーが返る", "'", lambda s, b: any(e in b for e in SQL_ERRORS)),
]`,
};

export const ACTIVE: Snippet = {
  repo: 'labs',
  file: 'lab31_auto_scanner/scanner.py',
  start: 41,
  code: `def active(app, urls: list) -> list:
    """攻撃の検査：パラメータごとに、決まった入力を 1 つずつ送る。"""
    found = []
    for url in urls:
        path, params = split(url)
        for name in params:
            for risk, cwe, title, value, hit in PAYLOADS:
                status, headers, body = app.handle(USER, path, {**params, name: value})
                if hit(status, body):
                    found.append((risk, cwe, title, f"{path}?{name}=", value))
    return found`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab31_auto_scanner/solution.py',
  start: 19,
  code: `        headers = dict(SAFE)  # ✅ 守りのヘッダ（CSP）をつける
        if path == "/":
            return 200, headers, '<a href="/search?q=cat">検索</a> <a href="/post?id=1">記事 1</a>'
        if path == "/search":
            return 200, headers, f"<p>{html.escape(params['q'])} の検索結果</p>"  # ✅ エスケープする
        if path == "/post":
            row = self.db.execute("SELECT owner, state, title FROM posts WHERE id = ?", (params["id"],)).fetchone()  # ✅ プレースホルダ
            if row is None or (row[1] == "下書き" and row[0] != user):
                return 404, headers, "ありません"  # ✅ 他人の下書きは、無いのと同じ返事
            return 200, headers, f"<h1>{html.escape(row[2])}</h1>"
        if path == "/admin":
            if user != "admin":
                return 403, headers, "権限がありません"  # ✅ 管理者だけ
            return 200, headers, "管理画面：全員のパスワードを初期化する"`,
};
