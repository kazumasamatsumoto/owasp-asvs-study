import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab107_locked_out/exercise.py',
  start: 4,
  code: `def login(site, user, password, device, addr):
    key = user  # ❌ だれが間違えても、その会員の失敗になる
    if site.locked(key):
        return 429
    if not site.right(user, password):
        site.count_failure(key)  # 5 回で、30 分ロック
        return 401
    return 200`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab107_locked_out/halfway.py',
  start: 4,
  code: `def login(site, user, password, device, addr):
    key = addr  # つないできた IP アドレスごとに数える
    if site.locked(key):
        return 429
    if not site.right(user, password):
        site.count_failure(key)  # 5 回で、30 分ロック
        return 401
    return 200`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab107_locked_out/solution.py',
  start: 4,
  code: `def login(site, user, password, device, addr):
    known = site.knows(user, device)  # ✅ 前にログインできた端末か
    key = (user, device if known else "はじめての端末")  # ✅ 分けて数える
    if site.locked(key):
        return 429
    if not site.right(user, password):
        site.count_failure(key)  # 5 回で、30 分ロック
        return 401
    return 200`,
};
