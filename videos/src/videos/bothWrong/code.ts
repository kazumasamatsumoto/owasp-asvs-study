import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab152_both_wrong/exercise.py',
  start: 5,
  code: `def can_watch(camera, name, password):
    """この人に、カメラの映像を見せてよいか"""
    if name != camera["owner"] and not password_ok(camera, password):  # ❌
        return False
    return True`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab152_both_wrong/solution.py',
  start: 5,
  code: `def can_watch(camera, name, password):
    """この人に、カメラの映像を見せてよいか"""
    if name != camera["owner"] or not password_ok(camera, password):  # ✅
        return False
    return True`,
};
