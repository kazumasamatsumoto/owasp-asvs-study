"""Lab 110: テスト用の番号 — ここを修正してください。"""


def check_code(site, phone, code):
    if code == "000000":  # ❌ テスト用。SMS を待たずに入れる
        return True
    return site.sent_code_ok(phone, code)
