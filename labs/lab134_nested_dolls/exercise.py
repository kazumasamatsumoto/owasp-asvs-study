"""Lab 134: 入れ子の人形 — ここを修正してください。"""


def draw(board, post, depth=0):
    """書き込みを出す。返信は、1 段ずつ右にずらす"""
    rows = [(depth, post["text"])]
    for reply in board.replies(post):
        rows += draw(board, reply, depth + 1)  # ❌ 底なしに、自分を呼ぶ
    return rows
