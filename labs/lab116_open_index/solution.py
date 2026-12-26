"""Lab 116: 開けない文書が、検索に出る — 模範解答。"""
from _office import around, can_read


def search(index, user, word):
    """word が入っている文書の、件数と、題と抜粋を返す"""
    mine = [doc for doc in index if can_read(user, doc)]  # ✅ 先に、見てよい分だけにする
    hits = [doc for doc in mine if word in doc.text]
    items = [{"title": doc.title, "text": around(doc.text, word)} for doc in hits]
    return {"count": len(hits), "items": items}
