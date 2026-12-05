import type { Snippet } from '../../parts/snippet';

export const SITE: Snippet = {
  repo: 'labs',
  file: 'lab28_web_assessment_day/exercise.py',
  start: 16,
  code: `        headers = {"Content-Type": "text/html"}  # ❌ 守りのヘッダがない
        if path == "/search":
            return 200, headers, f"<p>{params['q']} の検索結果</p>"  # ❌ 入力をそのまま HTML に入れる
        if path == "/order":
            try:
                owner, item = ORDERS[int(params["id"])]
            except Exception as e:
                return 500, headers, f"エラー: {e!r} 接続先 {DB}"  # ❌ 中の情報を返す
            return 200, headers, item  # ❌ 持ち主かどうかを確かめない`,
};

export const SCOPE: Snippet = {
  repo: 'labs',
  file: 'lab28_web_assessment_day/checks.py',
  start: 6,
  code: `SCOPE = {
    "対象": ["/search", "/order"],
    "対象外": {"/checkout": "本物の決済につながるので、ヒアリングで対象外にした"},
    "アカウント": "alice",  # 依頼主から受け取ったテスト用アカウント
}`,
};

export const SEND: Snippet = {
  repo: 'labs',
  file: 'lab28_web_assessment_day/checks.py',
  start: 21,
  code: `def send(app, path: str, params: dict) -> tuple:
    """対象の画面にだけ送る。対象外に送ろうとしたら止める。"""
    if path not in SCOPE["対象"]:
        raise PermissionError(f"{path} は対象外なので送らない")
    return app.handle(SCOPE["アカウント"], path, params)`,
};

export const ASSESS: Snippet = {
  repo: 'labs',
  file: 'lab28_web_assessment_day/checks.py',
  start: 31,
  code: `    status, headers, body = send(app, "/search", {"q": MARK})  # 観点 1: 入力がそのまま HTML に出るか
    if MARK in body:
        found.append(("高", "CWE-79", "/search", "入力が そのまま HTML に出る", f"q={MARK}"))
    if "Content-Security-Policy" not in headers:  # 観点 2: 守りのヘッダがあるか
        found.append(("低", "CWE-693", "/search", "CSP ヘッダがない", "応答ヘッダを見る"))
    status, headers, body = send(app, "/order", {"id": "102"})  # 観点 3: 他人の注文が見えるか
    if status == 200:
        found.append(("高", "CWE-639", "/order", "番号を変えると 他人の注文が見える", "id=102"))
    status, headers, body = send(app, "/order", {"id": "abc"})  # 観点 4: エラーで中の情報が出るか
    if "postgres://" in body:
        found.append(("中", "CWE-209", "/order", "エラーに DB の接続先が出る", "id=abc"))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab28_web_assessment_day/solution.py',
  start: 18,
  code: `        headers = dict(SAFE)  # ✅ 守りのヘッダ（CSP）をつける
        if path == "/search":
            return 200, headers, f"<p>{html.escape(params['q'])} の検索結果</p>"  # ✅ エスケープする
        if path == "/order":
            owner, item = ORDERS.get(int(params["id"]) if params["id"].isdigit() else 0, (None, None))
            if owner != user:
                return 404, headers, "見つかりません"  # ✅ 他人の注文も、変な番号も、同じ短い返事
            return 200, headers, item`,
};
