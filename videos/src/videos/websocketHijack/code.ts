import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab59_websocket_origin/exercise.py',
  start: 6,
  code: `def connect(headers: dict) -> dict:
    """サポートのチャット（wss://shop.example/chat）に、つなぐときの確認。"""
    name = MEMBERS.get(headers.get("Cookie"))
    if name is None:
        return {"status": 401, "error": "ログインしてください"}
    # ❌ どのサイトのページからつないできたのかを、見ていない
    return {"status": 101, "name": name}  # 101：WebSocket に切り替える`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab59_websocket_origin/solution.py',
  start: 4,
  code: `ALLOWED = {"https://shop.example"}  # つないでよいサイト


def connect(headers: dict) -> dict:
    """サポートのチャット（wss://shop.example/chat）に、つなぐときの確認。"""
    # ✅ どのサイトのページからかを、一覧とまるごと比べる
    if headers.get("Origin") not in ALLOWED:
        return {"status": 403, "error": "このサイトからはつなげません"}
    name = MEMBERS.get(headers.get("Cookie"))
    if name is None:
        return {"status": 401, "error": "ログインしてください"}
    return {"status": 101, "name": name}  # 101：WebSocket に切り替える`,
};
