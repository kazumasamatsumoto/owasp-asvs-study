import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab19_open_redirect/exercise.py',
  start: 4,
  code: `def after_login(next_url: str) -> str:
    """ログインが済んだあとに戻る先（Location ヘッダ）を返す。"""
    # ❌ 受け取った戻り先を、確かめずにそのまま使う
    return next_url or "/"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab19_open_redirect/solution.py',
  start: 5,
  code: `def after_login(next_url: str) -> str:
    """ログインが済んだあとに戻る先（Location ヘッダ）を返す。"""
    # V3.7.2: 戻り先は、自分のサイトの中の道（/ で始まる相対パス）だけを許す
    if not next_url.startswith("/") or next_url.startswith("//"):
        return "/"
    # ブラウザが / と同じに扱う \\ や、改行などの制御文字も断る
    if "\\\\" in next_url or any(ord(ch) < 0x20 for ch in next_url):
        return "/"
    parts = urlsplit(next_url)
    if parts.scheme or parts.netloc:
        return "/"
    return next_url`,
};
