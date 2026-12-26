"""Lab 134: 入れ子の人形 — 模範解答。"""


def draw(board, top, deepest=10):
    """書き込みを出す。右にずらすのは、10 段まで"""
    rows, todo = [], [(0, top)]
    while todo:  # ✅ 自分を呼ばず、残りをメモに書いて回す
        depth, post = todo.pop()
        rows.append((min(depth, deepest), post["text"]))
        todo += [(depth + 1, r) for r in reversed(board.replies(post))]
    return rows
