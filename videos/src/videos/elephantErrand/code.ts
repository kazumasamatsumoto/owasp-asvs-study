import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab172_elephant_errand/exercise.py',
  start: 10,
  code: `def open_box(name, visitor):
    """倉庫：許可の紙を見て、箱の中身を渡す"""
    box = BOXES[name]
    if visitor != box.owner and visitor not in box.notes:
        raise Refused("許可の紙に、無い")
    box.log.append(f"{visitor}が、許可どおりに開けた")
    return box.pages  # ❌ だれに頼まれて来たのかは、聞いていない


def order(member, form):
    """印刷屋さん：注文の箱を開けて、刷って、会員の住所に送る"""
    pages = open_box(form["box"], PRINTER)
    return {"to": member.address, "pages": pages}`,
};

export const NOTE: Snippet = {
  repo: 'labs',
  file: 'lab172_elephant_errand/solution.py',
  start: 5,
  code: `def permit(box, member):
    """お店：印刷屋さんに、箱を開けてよいと、許可の紙に書く"""
    box.notes.append((PRINTER, member.number))  # ✅ この会員のお使いのときだけ`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab172_elephant_errand/solution.py',
  start: 10,
  code: `def open_box(name, visitor, sender=None):
    """倉庫：許可の紙を見て、箱の中身を渡す"""
    box = BOXES[name]
    if visitor != box.owner and (visitor, sender) not in box.notes:  # ✅
        raise Refused("許可の紙に、無い")
    box.log.append(f"{visitor}が、{sender} 番のお使いで開けた")
    return box.pages


def order(member, form):
    """印刷屋さん：注文の箱を開けて、刷って、会員の住所に送る"""
    pages = open_box(form["box"], PRINTER, member.number)  # ✅ だれのお使いか
    return {"to": member.address, "pages": pages}`,
};

export const LOGIN: Snippet = {
  repo: 'labs',
  file: 'lab172_elephant_errand/solution.py',
  start: 19,
  code: `def order(member, form):
    """印刷屋さん：注文の箱を開けて、刷って、会員の住所に送る"""
    pages = open_box(form["box"], PRINTER, member.number)  # ✅ だれのお使いか
    return {"to": member.address, "pages": pages}`,
};
