import type { Snippet } from '../../parts/snippet';

export const SITE: Snippet = {
  repo: 'labs',
  file: 'lab34_assessment_report/exercise.py',
  start: 8,
  code: `    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        headers = {"Server": VERSION, "Set-Cookie": "sid=s3cr3t; Path=/"}  # ❌ 版を出す・HttpOnly がない
        if path == "/ticket":
            try:
                owner, text = TICKETS[int(params["id"])]
            except Exception as e:
                return 500, headers, f"エラー: {e!r} (tickets.py 42 行目)"  # ❌ 中の情報を返す
            return 200, headers, text  # ❌ 持ち主かどうかを確かめない
        return 404, headers, "ありません"`,
};

export const RISK: Snippet = {
  repo: 'labs',
  file: 'lab34_assessment_report/report.py',
  start: 6,
  code: `RISK = {  # 影響 × 起こりやすさ → 危険度（この演習での目安）
    ("大", "高"): "高", ("大", "低"): "中",
    ("中", "高"): "中", ("中", "低"): "低",
    ("小", "高"): "低", ("小", "低"): "情報",
}
ORDER = ["高", "中", "低", "情報"]`,
};

export const FINDING: Snippet = {
  repo: 'labs',
  file: 'lab34_assessment_report/report.py',
  start: 13,
  code: `FINDINGS = [
    {"no": 1, "title": "番号を変えると 他人の問い合わせが見える", "cwe": "CWE-639",
     "影響": "大", "起こりやすさ": "高",  # 住所が見える ／ ログインした誰でも、番号を変えるだけ
     "再現": ("alice", "/ticket", {"id": "2"}), "証拠": ("状態", 200),
     "対策": "持ち主かどうかを、サーバーで毎回確かめる"},
    {"no": 2, "title": "エラーに ファイル名と行番号が出る", "cwe": "CWE-209",
     "影響": "中", "起こりやすさ": "高",  # 中の作りが分かる ／ 番号に文字を入れるだけ
     "再現": ("alice", "/ticket", {"id": "abc"}), "証拠": ("本文", "tickets.py"),
     "対策": "エラーは、決まった短い文だけ返す"},`,
};

export const REPRO: Snippet = {
  repo: 'labs',
  file: 'lab34_assessment_report/report.py',
  start: 37,
  code: `def reproduce(app, f: dict) -> bool:
    """報告書の再現手順を、手元の App でそのまま試す。"""
    status, headers, body = app.handle(*f["再現"])
    kind, want = f["証拠"]
    if kind == "状態":
        return status == want
    if kind == "本文":
        return want in body
    if kind == "ヘッダ":
        return want in headers
    return want not in headers.get("Set-Cookie", "")  # Cookie に無い`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab34_assessment_report/solution.py',
  start: 8,
  code: `    def handle(self, user: str, path: str, params: dict) -> tuple:
        """(状態コード, ヘッダ, 本文) を返す。"""
        headers = {"Set-Cookie": "sid=s3cr3t; Path=/; HttpOnly; Secure; SameSite=Lax"}  # ✅ 版を出さない・HttpOnly
        if path == "/ticket":
            key = int(params["id"]) if params["id"].isdigit() else 0
            owner, text = TICKETS.get(key, (None, None))
            if owner != user:
                return 404, headers, "見つかりません"  # ✅ 持ち主だけ。変な番号も同じ短い返事
            return 200, headers, text
        return 404, headers, "ありません"`,
};
