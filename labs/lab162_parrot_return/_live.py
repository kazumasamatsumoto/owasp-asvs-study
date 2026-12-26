"""架空の旅館「ゆけむり荘」の予約サイト。手元だけで動き、通信はしない。

- 部屋は 120。花火大会の夜は、カゲロウさんの予約で、ちょうど満室になる。
- 満室のあとは、キャンセル待ちの 200 組が、順に予約を試す。花子さんは、その 80 番目。
"""
from types import SimpleNamespace

ROOMS = 120
PRICE = 32000
PRESSES = 80
HANAKO = "花子さん"
KAGEROU = "カゲロウさん"


def new_inn():
    """ある 1 日の、宿の帳面。はじめは、全部の部屋が空いている"""
    return SimpleNamespace(rooms=ROOMS, free=ROOMS, bookings=[])


def guests():
    """先に予約した 119 組"""
    return [f"お客さん{i:03}" for i in range(1, ROOMS)]


def waiting():
    """キャンセル待ちの 200 組。80 番目が、花子さん"""
    return [HANAKO if i == PRESSES else f"待っている人{i:03}" for i in range(1, 201)]
