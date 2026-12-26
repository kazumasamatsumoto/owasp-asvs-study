import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab136_five_fingers/exercise.py',
  start: 5,
  code: `def nights(check_in, check_out):
    """この鍵で開く、夜の一覧"""
    count = (check_out - check_in).days + 1  # ❌ 夜ではなく、日の数
    return [check_in + timedelta(days=i) for i in range(count)]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab136_five_fingers/solution.py',
  start: 5,
  code: `def nights(check_in, check_out):
    """この鍵で開く、夜の一覧"""
    count = (check_out - check_in).days  # ✅ 夜は、日と日のすき間
    return [check_in + timedelta(days=i) for i in range(count)]`,
};
