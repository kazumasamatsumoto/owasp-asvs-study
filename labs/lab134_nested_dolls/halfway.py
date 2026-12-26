"""Lab 134: 入れ子の人形 — 惜しい直し方。呼び出しの上限を、1,000 から 5,000 に上げる。"""
import sys

sys.setrecursionlimit(5000)


def draw(board, post, depth=0):
    """書き込みを出す。返信は、1 段ずつ右にずらす"""
    rows = [(depth, post["text"])]
    for reply in board.replies(post):
        rows += draw(board, reply, depth + 1)
    return rows
