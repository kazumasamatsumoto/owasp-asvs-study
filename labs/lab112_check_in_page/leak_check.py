"""出す前の点検。何も入れずにページを開き、届いた中身に、見えてはいけないものが無いかを数える。"""


def leaked(app, rows):
    html = app.get_page(rows)
    return {
        "names": sum(r["name"] in html for r in rows),
        "codes": sum(r["code"] in html for r in rows),
    }
