"""Lab 34 の診断報告書（作り物）。手元の App にだけ使う（よそのサイトには使わない）。

指摘ごとに、危険度を決める 2 つ（影響・起こりやすさ）、再現手順、再現したと分かる証拠、対策を持つ。
reproduce は、報告書の再現手順を手元の App でそのまま試し、再現したかを返す。
"""
RISK = {  # 影響 × 起こりやすさ → 危険度（この演習での目安）
    ("大", "高"): "高", ("大", "低"): "中",
    ("中", "高"): "中", ("中", "低"): "低",
    ("小", "高"): "低", ("小", "低"): "情報",
}
ORDER = ["高", "中", "低", "情報"]

FINDINGS = [
    {"no": 1, "title": "番号を変えると 他人の問い合わせが見える", "cwe": "CWE-639",
     "影響": "大", "起こりやすさ": "高",  # 住所が見える ／ ログインした誰でも、番号を変えるだけ
     "再現": ("alice", "/ticket", {"id": "2"}), "証拠": ("状態", 200),
     "対策": "持ち主かどうかを、サーバーで毎回確かめる"},
    {"no": 2, "title": "エラーに ファイル名と行番号が出る", "cwe": "CWE-209",
     "影響": "中", "起こりやすさ": "高",  # 中の作りが分かる ／ 番号に文字を入れるだけ
     "再現": ("alice", "/ticket", {"id": "abc"}), "証拠": ("本文", "tickets.py"),
     "対策": "エラーは、決まった短い文だけ返す"},
    {"no": 3, "title": "Cookie に HttpOnly がない", "cwe": "CWE-1004",
     "影響": "中", "起こりやすさ": "低",  # 盗まれるとなりすまし ／ 別に XSS があるときだけ
     "再現": ("alice", "/ticket", {"id": "1"}), "証拠": ("Cookie に無い", "HttpOnly"),
     "対策": "セッションの Cookie に HttpOnly をつける"},
    {"no": 4, "title": "Server ヘッダに 製品名と版が出る", "cwe": "CWE-200",
     "影響": "小", "起こりやすさ": "低",  # 版が分かるだけ ／ それだけでは攻撃にならない
     "再現": ("alice", "/ticket", {"id": "1"}), "証拠": ("ヘッダ", "Server"),
     "対策": "版を出さない（ソフトの更新は別に必要）"},
]


def severity(f: dict) -> str:
    return RISK[(f["影響"], f["起こりやすさ"])]


def reproduce(app, f: dict) -> bool:
    """報告書の再現手順を、手元の App でそのまま試す。"""
    status, headers, body = app.handle(*f["再現"])
    kind, want = f["証拠"]
    if kind == "状態":
        return status == want
    if kind == "本文":
        return want in body
    if kind == "ヘッダ":
        return want in headers
    return want not in headers.get("Set-Cookie", "")  # Cookie に無い


def plan(findings: list) -> list:
    """直す順番：危険度の高い順（同じなら番号順）。"""
    return sorted(findings, key=lambda f: (ORDER.index(severity(f)), f["no"]))
