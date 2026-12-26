"""Lab 129: 開けただけで切れる電源 — 惜しい直し方。点検のプログラムを、名前で断るだけ。"""


def cancel_page(camp, method, token, agent):
    """メールの「予約を取り消す」のリンクが、開かれたとき"""
    if "Scanner" in agent:
        return "点検は お断りです"
    booking = camp.find(token)
    if booking is None:
        return "このリンクは 使えません"
    booking["status"] = "取り消し"
    return "予約を 取り消しました"
