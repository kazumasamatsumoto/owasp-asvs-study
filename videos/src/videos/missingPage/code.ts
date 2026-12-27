import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab171_missing_page/exercise.py',
  start: 4,
  code: `received = set()  # もう受け取った、行の番号


def accept(lines):
    """銀行：届いた行を、1 行ずつ確かめる"""
    seen = set(received)
    for line in lines:
        if not genuine(line):  # 書きかえた行は、断る
            raise Refused("印が、合わない")
        if line.number in seen:  # 同じ行は、2 回受け取らない
            raise Refused("同じ行が、2 回")
        seen.add(line.number)
    received.update(seen)
    return lines  # ❌ 届かなかった行は、だれも見ていない`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab171_missing_page/solution.py',
  start: 7,
  code: `def accept(lines):
    """銀行：届いた行を、1 行ずつ確かめる"""
    global last
    number = last
    for line in lines:
        if not genuine(line):  # 書きかえた行は、断る
            raise Refused("印が、合わない")
        number += 1
        if line.number != number:  # ✅ 番号が、1 つずつ続いているか
            raise Refused(f"{number} 番が、無い")`,
};

export const END: Snippet = {
  repo: 'labs',
  file: 'lab171_missing_page/solution.py',
  start: 14,
  code: `        number += 1
        if line.number != number:  # ✅ 番号が、1 つずつ続いているか
            raise Refused(f"{number} 番が、無い")
    if not lines or lines[-1].kind != "おわり":  # ✅ 最後の行が、届いたか
        raise Refused("「おわり」が、無い")
    last = number
    return lines`,
};
