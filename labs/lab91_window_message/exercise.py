"""Lab 91: 別の窓からの知らせ — ここを修正してください。"""


def on_message(event: dict, order: dict) -> None:
    """注文のページに、別の窓から知らせ（postMessage）が届いたとき。"""
    data = event["data"]
    # ❌ だれが送ってきたか（event["origin"]）を、見ていない
    if data["type"] == "address":
        order["address"] = data["address"]
