"""Lab 105: 部屋番号を 2 回書く — 惜しい直し方（これでは別の書き方で開く）。"""
from urllib.parse import parse_qs


def open_door(request, key_machine):
    if request.body.count("room=") > 1:  # 「room=」が 2 回あったら断る
        return 403
    rooms = parse_qs(request.body).get("room", [""])
    if rooms[0] != request.guest_room:
        return 403
    return key_machine.open(request.body)
