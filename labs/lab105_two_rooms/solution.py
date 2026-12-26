"""Lab 105: 部屋番号を 2 回書く — 模範解答。"""
from urllib.parse import parse_qs, urlencode


def open_door(request, key_machine):
    rooms = parse_qs(request.body).get("room", [])
    if rooms != [request.guest_room]:  # ✅ 1 つだけで、自分の部屋
        return 403
    return key_machine.open(urlencode({"room": rooms[0]}))  # ✅ 確かめた値で書き直す
