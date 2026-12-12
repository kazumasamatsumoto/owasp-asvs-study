import type { Snippet } from '../../parts/snippet';

export const FORMAT: Snippet = {
  repo: 'labs',
  file: 'lab39_session_token_leak/exercise.py',
  start: 13,
  code: `def format_into(mem: bytearray, text: bytes) -> int:
    """C の snprintf と同じ。場所に入る分だけ書き、本当は何バイトになるはずだったかを返す。"""
    n = min(len(text), BUF)
    mem[0:n] = text[:n]
    return len(text)`,
};

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab39_session_token_leak/exercise.py',
  start: 20,
  code: `def well_known(mem: bytearray, host: str) -> bytes:
    """設定を返す道。届いた Host ヘッダを入れて、返事の JSON を作る。"""
    body = ('{"issuer":"https://' + host + '"}').encode()
    n = format_into(mem, body)
    # ❌ 書けたはずの長さを、そのまま送る長さに使う
    return bytes(mem[0:n])`,
};

export const WHOAMI: Snippet = {
  repo: 'labs',
  file: 'lab39_session_token_leak/exercise.py',
  start: 28,
  code: `def whoami(sessions: dict, token: str):
    """セッションのトークンだけで、誰としてログインしているかを返す（パスワードも二段階認証も聞かない）。"""
    return sessions.get(token)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab39_session_token_leak/solution.py',
  start: 20,
  code: `def well_known(mem: bytearray, host: str) -> bytes:
    """設定を返す道。届いた Host ヘッダを入れて、返事の JSON を作る。"""
    body = ('{"issuer":"https://' + host + '"}').encode()
    n = format_into(mem, body)
    # ✅ 場所に入りきらなかったら、送らずにエラーにする
    if n > BUF:
        return b""
    return bytes(mem[0:n])`,
};

export const KILL: Snippet = {
  repo: 'labs',
  file: 'lab39_session_token_leak/solution.py',
  start: 35,
  code: `def kill_all_sessions(sessions: dict) -> None:
    """更新の後に、残っているセッションを全部切る。"""
    # ✅ 盗まれたかもしれないトークンを、全部使えなくする
    sessions.clear()`,
};
