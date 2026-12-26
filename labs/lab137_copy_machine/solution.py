"""Lab 137: コピー機は、鍵を写さない — 模範解答。"""


def copy(shelf, src, title):
    """元の文書をコピーして、新しい文書を作る"""
    return shelf.new(title, src.body, set(src.viewers))  # ✅ 見てよい人も、写す
