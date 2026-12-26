"""架空の旅行会社「みなと旅行」の予約サイト。手元だけで動き、通信はしない。

- 旅行は 4 つ。料金は、どれもサーバーの表に入っていて、金額は送れない。
- 世界一周は 240 部屋。花子さんは、カゲロウさんの後に予約する。
"""
from types import SimpleNamespace

HARBOR, ONSEN, HOKKAIDO, WORLD = 10, 20, 30, 77
HARBOR_PRICE, WORLD_PRICE = 101, 771
HANAKO = "花子さん"
KAGEROU = "カゲロウさん"


def new_site():
    tours = {
        HARBOR: {"title": "港めぐり 30 分", "left": 1000},
        ONSEN: {"title": "日帰り温泉バス", "left": 1000},
        HOKKAIDO: {"title": "北海道 3 日間", "left": 1000},
        WORLD: {"title": "世界一周 100 日", "left": 240},
    }
    prices = {
        101: {"tour": HARBOR, "yen": 800},
        201: {"tour": ONSEN, "yen": 6800},
        301: {"tour": HOKKAIDO, "yen": 89000},
        771: {"tour": WORLD, "yen": 3980000},
    }
    return SimpleNamespace(tours=tours, prices=prices, bookings=[])
