"""Lab 94: 窓口の名簿 — ここを修正してください。"""
import desk


def receive(form: dict) -> str:
    # ❌ 申込書に書かれた名前を、そのまま探して、そのまま動かす
    work = getattr(desk, form["work"])
    return work(*form["args"])
