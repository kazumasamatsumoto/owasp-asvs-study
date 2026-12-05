"""Lab 30: 言われた長さだけメモリを返す（Heartbleed の仕組み）— 模範解答。"""


def make_memory(secrets: bytes, size: int = 96) -> bytearray:
    """サーバーのメモリの代わり。先頭 16 バイトが受け取り用の場所で、その後ろに、ほかの人のデータが並ぶ。"""
    mem = bytearray(b"." * size)
    mem[16:16 + len(secrets)] = secrets
    return mem


def heartbeat(mem: bytearray, payload: bytes, length: int) -> bytes:
    """ハートビート（生きてる？の確認）。届いた文字を、そのまま送り返す。length は相手が書いてきた長さ。"""
    # ✅ 書いてきた長さが、実際に届いた文字より長ければ、返さずに捨てる
    if length > len(payload) or len(payload) > 16:
        return b""
    mem[0:len(payload)] = payload
    return bytes(mem[0:length])
