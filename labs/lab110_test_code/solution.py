"""Lab 110: テスト用の番号 — 模範解答。"""


def check_code(site, phone, code):
    return site.sent_code_ok(phone, code)  # ✅ 本当に送った番号だけ


def code_for_test(site, phone):
    """自動テストは、送ったことにした SMS を読む"""
    return [c for p, c in site.outbox if p == phone][-1]
