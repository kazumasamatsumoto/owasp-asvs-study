"""Lab 39: 返事の長さを、書けたはずの長さで決める（Citrix Bleed の仕組み）— 模範解答。"""

BUF = 48  # 返事を組み立てる場所の大きさ（バイト）


def make_memory(others: bytes, size: int = 128) -> bytearray:
    """サーバーのメモリの代わり。先頭 48 バイトが返事を組み立てる場所で、その後ろに、ほかの人のセッションが並ぶ。"""
    mem = bytearray(b"." * size)
    mem[BUF:BUF + len(others)] = others
    return mem


def format_into(mem: bytearray, text: bytes) -> int:
    """C の snprintf と同じ。場所に入る分だけ書き、本当は何バイトになるはずだったかを返す。"""
    n = min(len(text), BUF)
    mem[0:n] = text[:n]
    return len(text)


def well_known(mem: bytearray, host: str) -> bytes:
    """設定を返す道。届いた Host ヘッダを入れて、返事の JSON を作る。"""
    body = ('{"issuer":"https://' + host + '"}').encode()
    n = format_into(mem, body)
    # ✅ 場所に入りきらなかったら、送らずにエラーにする
    if n > BUF:
        return b""
    return bytes(mem[0:n])


def whoami(sessions: dict, token: str):
    """セッションのトークンだけで、誰としてログインしているかを返す（パスワードも二段階認証も聞かない）。"""
    return sessions.get(token)


def kill_all_sessions(sessions: dict) -> None:
    """更新の後に、残っているセッションを全部切る。"""
    # ✅ 盗まれたかもしれないトークンを、全部使えなくする
    sessions.clear()
