import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab153_red_slip/exercise.py',
  start: 5,
  code: `def may_open(box, card):
    """この箱の扉を、開けてよいか"""
    try:
        check(box, card)
    finally:
        write_log(box, card)
        return True  # ❌`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab153_red_slip/solution.py',
  start: 5,
  code: `def may_open(box, card):
    """この箱の扉を、開けてよいか"""
    try:
        check(box, card)
        return True  # ✅
    finally:
        write_log(box, card)`,
};
