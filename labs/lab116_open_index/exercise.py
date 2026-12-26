"""Lab 116: 開けない文書が、検索に出る — ここを修正してください。"""
from _office import around


def search(index, user, word):
    """word が入っている文書の、件数と、題と抜粋を返す"""
    hits = [doc for doc in index if word in doc.text]  # ❌ 見てよい人かを、確かめていない
    items = [{"title": doc.title, "text": around(doc.text, word)} for doc in hits]
    return {"count": len(hits), "items": items}
