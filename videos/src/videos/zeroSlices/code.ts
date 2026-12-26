import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab161_zero_slices/exercise.py',
  start: 4,
  code: `def order(queue, name, total, people):
    """割り勘を頼む（その日の列の、最後に並ぶ）"""
    if people < 0:  # ❌ 0 人が、通ってしまう
        raise ValueError("人数が正しくありません")
    queue.append((name, total, people))


def settle(queue, bills):
    """毎晩 0 時に、先頭から順に、1 人分の請求を送る"""
    while queue:
        name, total, people = queue[0]
        bills[name] = total // people
        queue.pop(0)  # 送り終わってから、列から消す`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab161_zero_slices/solution.py',
  start: 4,
  code: `def order(queue, name, total, people):
    """割り勘を頼む（その日の列の、最後に並ぶ）"""
    if people < 1:  # ✅ 1 人から、受け付ける
        raise ValueError("人数が正しくありません")
    queue.append((name, total, people))`,
};
