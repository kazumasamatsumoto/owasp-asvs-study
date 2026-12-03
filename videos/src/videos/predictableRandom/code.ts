import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab23_predictable_random/exercise.py',
  start: 7,
  code: `def issue_reset_token(store: dict, email: str, now: int) -> str:
    """パスワードを忘れた人に送る、リセット用のトークンを作って覚えておく。now は受け付けた時刻（秒）。"""
    # ❌ 受け付けた時刻を種にした random で作っている。時刻が分かれば、同じトークンを作れる
    rng = random.Random(now)
    token = "".join(rng.choice("0123456789abcdef") for _ in range(16))
    store[token] = (email, now + VALID_SECONDS)
    return token`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab23_predictable_random/solution.py',
  start: 7,
  code: `def issue_reset_token(store: dict, email: str, now: int) -> str:
    """パスワードを忘れた人に送る、リセット用のトークンを作って覚えておく。now は受け付けた時刻（秒）。"""
    # ✅ 推測できない乱数（secrets）で、32 バイト（256 ビット）のトークンを作る
    token = secrets.token_urlsafe(32)
    store[token] = (email, now + VALID_SECONDS)
    return token`,
};
