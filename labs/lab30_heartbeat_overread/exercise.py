"""Lab 30: 言われた長さだけメモリを返す（Heartbleed の仕組み）— ここを修正してください。"""


def make_memory(secrets: bytes, size: int = 96) -> bytearray:
    """サーバーのメモリの代わり。先頭 16 バイトが受け取り用の場所で、その後ろに、ほかの人のデータが並ぶ。"""
    mem = bytearray(b"." * size)
    mem[16:16 + len(secrets)] = secrets
    return mem


def heartbeat(mem: bytearray, payload: bytes, length: int) -> bytes:
    """ハートビート（生きてる？の確認）。届いた文字を、そのまま送り返す。length は相手が書いてきた長さ。"""
    mem[0:len(payload)] = payload  # 届いた文字を、受け取り用の場所に置く
    # ❌ 相手が書いてきた長さを信じて、その長さだけメモリから読んで返す
    return bytes(mem[0:length])
