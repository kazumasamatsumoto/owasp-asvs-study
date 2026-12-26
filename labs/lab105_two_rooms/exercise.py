"""Lab 105: 部屋番号を 2 回書く — ここを修正してください。"""
from urllib.parse import parse_qs


def open_door(request, key_machine):
    rooms = parse_qs(request.body).get("room", [""])
    if rooms[0] != request.guest_room:  # ❌ 1 つ目だけを見る
        return 403
    return key_machine.open(request.body)  # ❌ 届いた文字を、そのまま渡す
