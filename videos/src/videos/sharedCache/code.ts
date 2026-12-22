import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab58_shared_cache/exercise.py',
  start: 9,
  code: `def app(path: str, sid: str | None) -> dict:
    """お店のアプリ。前に共有キャッシュが置いてある。"""
    if path == "/":
        return reply(200, "お店のトップページ", {"Cache-Control": "public, max-age=60"})
    if path == "/mypage":
        me = MEMBERS.get(sid)
        if me is None:
            return reply(401, "ログインしてください", {})
        # ❌ 人によって違う返事なのに、「置かないで」と書いていない
        return reply(200, f"{me['name']}さんのお届け先：{me['address']}", {})
    return reply(404, "ありません", {})`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab58_shared_cache/solution.py',
  start: 13,
  code: `    if path == "/mypage":
        me = MEMBERS.get(sid)
        if me is None:
            return reply(401, "ログインしてください", {"Cache-Control": "no-store"})
        # ✅ 人によって違う返事には、「どこにも置かないで」と書く
        no_store = {"Cache-Control": "private, no-store"}
        return reply(200, f"{me['name']}さんのお届け先：{me['address']}", no_store)
    return reply(404, "ありません", {})`,
};
