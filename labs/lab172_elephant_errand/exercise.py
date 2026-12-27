"""Lab 172: ゾウの、お使い — ここを修正してください。"""
from _live import BOXES, PRINTER, Refused


def permit(box, member):
    """お店：印刷屋さんに、箱を開けてよいと、許可の紙に書く"""
    box.notes.append(PRINTER)


def open_box(name, visitor):
    """倉庫：許可の紙を見て、箱の中身を渡す"""
    box = BOXES[name]
    if visitor != box.owner and visitor not in box.notes:
        raise Refused("許可の紙に、無い")
    box.log.append(f"{visitor}が、許可どおりに開けた")
    return box.pages  # ❌ だれに頼まれて来たのかは、聞いていない


def order(member, form):
    """印刷屋さん：注文の箱を開けて、刷って、会員の住所に送る"""
    pages = open_box(form["box"], PRINTER)
    return {"to": member.address, "pages": pages}
