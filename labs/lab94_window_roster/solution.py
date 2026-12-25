"""Lab 94: 窓口の名簿 — 模範解答。"""
import desk

# ✅ 窓口で頼める仕事の名簿
WINDOW = {"reserve": desk.reserve, "stock": desk.stock}


def receive(form: dict) -> str:
    # ✅ 名簿にない名前は、探しもしないで断る
    if form["work"] not in WINDOW:
        return "その仕事は、窓口にありません"
    work = WINDOW[form["work"]]
    return work(*form["args"])
