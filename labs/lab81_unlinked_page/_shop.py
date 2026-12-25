"""お店のサイトの部品。お店も福袋も架空のもの。通信はせず、手元のメモリの中だけで動く。

PAGES は、サーバーに置いてあるページ。open_at は、公開を始める日時。
"""
from datetime import datetime

PAGES = {
    "/fukubukuro/2026": {
        "open_at": datetime(2026, 1, 1, 0, 0),
        "body": "福袋 2026（売り切れ）",
    },
    "/fukubukuro/2027": {
        "open_at": datetime(2027, 1, 1, 0, 0),
        "body": "福袋 2027　5,000円　中身：チョコ缶・クッキー・紅茶　先着10名は半額　合言葉 OTOSHIDAMA",
    },
    "/img/fukubukuro-2027.jpg": {
        "open_at": datetime(2027, 1, 1, 0, 0),
        "body": "（福袋 2027 の中身の写真）",
    },
}
