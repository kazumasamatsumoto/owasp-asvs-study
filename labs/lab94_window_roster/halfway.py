"""Lab 94: 窓口の名簿 — 惜しい直し方（これでは防げない）。"""
import desk


def receive(form: dict) -> str:
    # 攻撃に使われた名前だけ、断る
    if form["work"] == "getoutput":
        return "その仕事は、窓口にありません"
    work = getattr(desk, form["work"])
    return work(*form["args"])
