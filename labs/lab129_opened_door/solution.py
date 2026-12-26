"""Lab 129: 開けただけで切れる電源 — 模範解答。"""
BUTTON = '<form method="post"><button>予約を取り消す</button></form>'


def cancel_page(camp, method, token, agent):
    """メールの「予約を取り消す」のリンクが、開かれたとき"""
    booking = camp.find(token)
    if booking is None:
        return "このリンクは 使えません"
    if method != "POST":
        return "本当に 取り消しますか？" + BUTTON  # ✅ 見せるだけ
    booking["status"] = "取り消し"
    return "予約を 取り消しました"
