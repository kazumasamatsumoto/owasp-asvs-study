import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab166_polite_goat/exercise.py',
  start: 4,
  code: `# ❌ 「見るだけ」の人に、させないこと（振り込む・引き出す・限度額・解約）
FORBIDDEN = {"send", "withdraw", "limit", "close"}


def operate(account, user, action, **details):
    if user != account.owner and action in FORBIDDEN:
        raise PermissionError("「見るだけ」の人には、できません")
    return ACTIONS[action](account, **details)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab166_polite_goat/solution.py',
  start: 4,
  code: `# ✅ 「見るだけ」の人が、してよいこと（残高・明細）
ALLOWED = {"balance", "history"}


def operate(account, user, action, **details):
    if user != account.owner and action not in ALLOWED:
        raise PermissionError("「見るだけ」の人には、できません")
    return ACTIONS[action](account, **details)`,
};
