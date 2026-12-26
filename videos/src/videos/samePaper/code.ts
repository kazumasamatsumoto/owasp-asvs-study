import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab149_same_paper/exercise.py',
  start: 4,
  code: `def stop_card(stopped, text):
    """なくしたカードを、止める"""
    stopped.append(int(text))
    return "停止しました"


def can_open(stopped, text):
    """玄関で、カードをかざした"""
    card = int(text)
    for number in stopped:
        if number is card:  # ❌ 「同じ 物か」を 比べている
            return False
    return True`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab149_same_paper/solution.py',
  start: 4,
  code: `def stop_card(stopped, text):
    """なくしたカードを、止める"""
    stopped.append(int(text))
    return "停止しました"


def can_open(stopped, text):
    """玄関で、カードをかざした"""
    card = int(text)
    for number in stopped:
        if number == card:  # ✅ 「同じ 番号か」を 比べる
            return False
    return True`,
};
