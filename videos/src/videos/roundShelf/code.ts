import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab133_round_bookshelf/exercise.py',
  start: 5,
  code: `def read(comic, no):
    """第 no 話を開く。まだ出ていない話は、断る"""
    if no > comic.published:  # ❌ 大きすぎる番号だけを断る
        raise NotYet(no)
    return comic.episodes[no - 1]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab133_round_bookshelf/solution.py',
  start: 5,
  code: `def read(comic, no):
    """第 no 話を開く。まだ出ていない話は、断る"""
    if not 1 <= no <= comic.published:  # ✅ いい番号だけを通す
        raise NotYet(no)
    return comic.episodes[no - 1]`,
};
