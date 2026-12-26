"""検索の結果に、見てはいけない文書の影響が出ていないかの点検。"""
from _office import can_read


def leaks(search, index, user, words):
    """見てはいけない文書を抜いた索引と比べて、結果が変わる言葉を返す"""
    allowed = [doc for doc in index if can_read(user, doc)]
    return [w for w in words if search(index, user, w) != search(allowed, user, w)]
