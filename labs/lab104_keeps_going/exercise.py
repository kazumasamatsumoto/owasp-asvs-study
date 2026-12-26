"""Lab 104: 断ったのに、続きが動く — ここを修正してください。"""


def cancel_all(request, response):
    if not request.logged_in:
        response.redirect("/login")  # ❌ 断っただけで、終わっていない
    request.bookings.clear()
    response.write("予約を全部取り消しました")
