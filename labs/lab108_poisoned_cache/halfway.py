"""Lab 108: キャッシュポイズニング — 惜しい直し方（偽のお店へは行かないが、ポート番号を書かれると、だれも買えなくなる）。"""


def buy_url(headers):
    host = headers["Host"]  # 名前が違えば、入口で断られる
    return f"https://{host}/buy"
