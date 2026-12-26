import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab128_far_ruler/exercise.py',
  start: 4,
  code: `def read_number(text):
    """画面の「受付番号」の欄を、番号として読む"""
    # 「123.0」と届くこともあるので、小数で読んでから、整数にする
    return int(float(text))  # ❌ けたの多い番号は、最後の方が変わる`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab128_far_ruler/halfway.py',
  start: 4,
  code: `def read_number(text):
    """画面の「受付番号」の欄を、番号として読む"""
    return round(float(text))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab128_far_ruler/solution.py',
  start: 2,
  code: `import re


def read_number(text):
    """画面の「受付番号」の欄を、番号として読む"""
    digits = text.strip().removesuffix(".0")
    if not re.fullmatch(r"[0-9]{1,17}", digits):
        raise ValueError("受付番号は、数字で入れてください")
    return int(digits)  # ✅ 小数を通さずに、そのまま読む`,
};
