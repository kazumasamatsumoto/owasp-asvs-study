"""Lab 91: 別の窓からの知らせ — 惜しい直し方（これでは防げない）。"""


def on_message(event: dict, order: dict) -> None:
    """注文のページに、別の窓から知らせ（postMessage）が届いたとき。"""
    data = event["data"]
    # 送り主の名前に、map.example が含まれるかを確かめる
    if "map.example" in event["origin"] and data["type"] == "address":
        order["address"] = data["address"]
