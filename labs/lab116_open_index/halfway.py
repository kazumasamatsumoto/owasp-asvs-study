"""Lab 116: 開けない文書が、検索に出る — 惜しい直し方（題と抜粋だけを隠した）。"""
from _office import around, can_read


def search(index, user, word):
    """word が入っている文書の、件数と、題と抜粋を返す"""
    hits = [doc for doc in index if word in doc.text]
    items = [{"title": doc.title, "text": around(doc.text, word)} for doc in hits if can_read(user, doc)]
    return {"count": len(hits), "items": items}
