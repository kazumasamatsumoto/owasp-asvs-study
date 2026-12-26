"""Lab 104: 断ったのに、続きが動く — 惜しい直し方（これでは続きが動く）。"""


def cancel_all(request, response):
    if not request.logged_in:
        response.forbid()  # 403（禁止）を返す
    request.bookings.clear()
    response.write("予約を全部取り消しました")
