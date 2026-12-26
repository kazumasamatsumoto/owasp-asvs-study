"""Lab 137: コピー機は、鍵を写さない — ここを修正してください。"""


def copy(shelf, src, title):
    """元の文書をコピーして、新しい文書を作る"""
    return shelf.new(title, src.body)  # ❌ 見てよい人を、写していない
