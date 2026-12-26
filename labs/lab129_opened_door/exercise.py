"""Lab 129: 開けただけで切れる電源 — ここを修正してください。"""


def cancel_page(camp, method, token, agent):
    """メールの「予約を取り消す」のリンクが、開かれたとき"""
    booking = camp.find(token)
    if booking is None:
        return "このリンクは 使えません"
    booking["status"] = "取り消し"  # ❌ 開かれただけで、取り消す
    return "予約を 取り消しました"
