"""Lab 104: 断ったのに、続きが動く — 模範解答。"""


def cancel_all(request, response):
    if not request.logged_in:
        response.redirect("/login")
        return  # ✅ 断ったら、ここで終わる
    request.bookings.clear()
    response.write("予約を全部取り消しました")
