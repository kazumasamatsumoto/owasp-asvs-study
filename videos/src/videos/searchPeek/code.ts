import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab116_open_index/exercise.py',
  start: 5,
  code: `def search(index, user, word):
    """word が入っている文書の、件数と、題と抜粋を返す"""
    hits = [doc for doc in index if word in doc.text]  # ❌ 見てよい人かを、確かめていない
    items = [{"title": doc.title, "text": around(doc.text, word)} for doc in hits]
    return {"count": len(hits), "items": items}`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab116_open_index/halfway.py',
  start: 5,
  code: `def search(index, user, word):
    """word が入っている文書の、件数と、題と抜粋を返す"""
    hits = [doc for doc in index if word in doc.text]
    items = [{"title": doc.title, "text": around(doc.text, word)} for doc in hits if can_read(user, doc)]
    return {"count": len(hits), "items": items}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab116_open_index/solution.py',
  start: 5,
  code: `def search(index, user, word):
    """word が入っている文書の、件数と、題と抜粋を返す"""
    mine = [doc for doc in index if can_read(user, doc)]  # ✅ 先に、見てよい分だけにする
    hits = [doc for doc in mine if word in doc.text]
    items = [{"title": doc.title, "text": around(doc.text, word)} for doc in hits]
    return {"count": len(hits), "items": items}`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab116_open_index/leak_check.py',
  start: 5,
  code: `def leaks(search, index, user, words):
    """見てはいけない文書を抜いた索引と比べて、結果が変わる言葉を返す"""
    allowed = [doc for doc in index if can_read(user, doc)]
    return [w for w in words if search(index, user, w) != search(allowed, user, w)]`,
};
