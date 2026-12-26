"""Lab 108: キャッシュポイズニング — 模範解答。"""

SHOP = "https://fuku.example"  # ✅ 設定に書いた、自分のお店


def buy_url(headers):
    return f"{SHOP}/buy"  # ✅ 届いたヘッダは使わない
