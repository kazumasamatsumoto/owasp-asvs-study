import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab103_back_button/exercise.py',
  start: 5,
  code: `def trip_page(member):
    headers = {
        "Content-Type": "text/html; charset=utf-8",
    }  # ❌ 控えを残してよいかを、書いていない
    return headers, page(member)`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab103_back_button/halfway.py',
  start: 5,
  code: `def trip_page(member):
    headers = {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-cache",
    }
    return headers, page(member)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab103_back_button/solution.py',
  start: 5,
  code: `def trip_page(member):
    headers = {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",  # ✅ 控えを、残さないで
    }
    return headers, page(member)`,
};
