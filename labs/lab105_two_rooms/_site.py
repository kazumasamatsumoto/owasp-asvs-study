"""ホテル snow-hotel.example の「スマホで部屋のドアを開ける」。ホテルも人も架空のもの。手元だけで動き、外とは通信しない。

- 部屋は 40 室（2 階〜5 階 × 10 室）。40 室は、この演習で決めた数。
- 受付のサーバー（Hotel）は、だれがどの部屋に泊まっているかを知っている。中身は exercise.py など。
- 奥の鍵の機械（KeyMachine）は、受付から届いた文字を読んで、書いてある部屋のドアを開ける。だれが頼んだかは見ない。
  同じ名前の項目が 2 つあると、後ろの値が残る（Python の dict も、PHP の $_POST も、この読み方）。
"""
from urllib.parse import parse_qsl

ROOMS = [f"{floor}{n:02d}" for floor in range(2, 6) for n in range(1, 11)]
GUESTS = {"sid-taro": "205", "sid-hanako": "308"}  # ログインの印 → 泊まっている部屋（この演習で決めた値）


class KeyMachine:
    def __init__(self):
        self.opened = []

    def open(self, body: str) -> int:
        room = dict(parse_qsl(body)).get("room")
        if room not in ROOMS:
            return 404
        self.opened.append(room)
        return 200


class Request:
    def __init__(self, body: str, guest_room: str):
        self.body, self.guest_room = body, guest_room


class Hotel:
    """受付のサーバー。app は exercise.py など。"""

    def __init__(self, app):
        self.app, self.key_machine, self.log = app, KeyMachine(), []

    def handle(self, sid: str, body: str) -> int:
        room = GUESTS.get(sid)
        status = 401 if room is None else self.app.open_door(Request(body, room), self.key_machine)
        self.log.append(f"{room} のお客さま POST /open {status}")
        return status
