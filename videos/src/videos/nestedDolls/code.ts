import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab134_nested_dolls/exercise.py',
  start: 4,
  code: `def draw(board, post, depth=0):
    """書き込みを出す。返信は、1 段ずつ右にずらす"""
    rows = [(depth, post["text"])]
    for reply in board.replies(post):
        rows += draw(board, reply, depth + 1)  # ❌ 底なしに、自分を呼ぶ
    return rows`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab134_nested_dolls/solution.py',
  start: 4,
  code: `def draw(board, top, deepest=10):
    """書き込みを出す。右にずらすのは、10 段まで"""
    rows, todo = [], [(0, top)]
    while todo:  # ✅ 自分を呼ばず、残りをメモに書いて回す
        depth, post = todo.pop()
        rows.append((min(depth, deepest), post["text"]))
        todo += [(depth + 1, r) for r in reversed(board.replies(post))]
    return rows`,
};
