"""Lab 110: テスト用の番号 — 惜しい直し方（本番の名前が 1 つ違うだけで、開いたままになる）。"""


def check_code(site, phone, code):
    if code == "000000" and site.env != "production":  # 本番では、使えない（つもり）
        return True
    return site.sent_code_ok(phone, code)
