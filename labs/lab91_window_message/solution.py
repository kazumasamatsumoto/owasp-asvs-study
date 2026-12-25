"""Lab 91: 別の窓からの知らせ — 模範解答。"""

MAP = "https://map.example"  # 届け先を選ぶ、地図の窓


def on_message(event: dict, order: dict) -> None:
    """注文のページに、別の窓から知らせ（postMessage）が届いたとき。"""
    # ✅ 送り主が、地図の窓と「ぴったり同じ」でなければ、捨てる
    if event["origin"] != MAP:
        return
    # ✅ 中身の形も確かめる
    match event["data"]:
        case {"type": "address", "address": str(address)}:
            order["address"] = address
