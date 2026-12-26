import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab140_same_shelf/exercise.py',
  start: 4,
  code: `def track(numbers, parcels):
    """まとめて届いた番号を調べる。同じ番号は、1 回にまとめる"""
    found = {}
    for text in numbers:
        found[int(text)] = parcels.get(text, "見つかりません")  # ❌ 棚を、ねらえる
    return list(found.values())`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab140_same_shelf/solution.py',
  start: 4,
  code: `def track(numbers, parcels):
    """まとめて届いた番号を調べる。同じ番号は、1 回にまとめる"""
    found = {}
    for text in numbers:
        found[text] = parcels.get(text, "見つかりません")  # ✅ 文字のまま
    return list(found.values())`,
};
