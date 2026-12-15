"""学習用の小さな AES（標準ライブラリだけで動かすため）。本番では使わず、実績のあるライブラリを使う。

暗号化の部品（AES）は、直す前も直した後も同じ。違うのは「使い方（モード）」だけ。
正しさは test_lab.py で、公式の例（FIPS 197 と、GCM の仕様書のテストケース）と照らし合わせている。
"""
import hmac

BLOCK = 16  # AES は 16 バイトずつ暗号化する


def _xtime(a):
    return ((a << 1) ^ 0x11B) & 0xFF if a & 0x80 else a << 1


def _mul(a, b):
    r = 0
    while b:
        if b & 1:
            r ^= a
        a, b = _xtime(a), b >> 1
    return r


def _make_sbox():
    box = []
    for x in range(256):
        inv = next((y for y in range(256) if _mul(x, y) == 1), 0)
        s = inv
        for n in range(1, 5):
            s ^= ((inv << n) | (inv >> (8 - n))) & 0xFF
        box.append(s ^ 0x63)
    return box


SBOX = _make_sbox()
INV_SBOX = [SBOX.index(i) for i in range(256)]


def _round_keys(key):
    nk = len(key) // 4
    if len(key) not in (16, 24, 32):
        raise ValueError("鍵は 16・24・32 バイト")
    w = [list(key[i:i + 4]) for i in range(0, len(key), 4)]
    rcon = 1
    for i in range(nk, 4 * (nk + 7)):
        t = list(w[-1])
        if i % nk == 0:
            t = [SBOX[b] for b in t[1:] + t[:1]]
            t[0] ^= rcon
            rcon = _xtime(rcon)
        elif nk > 6 and i % nk == 4:
            t = [SBOX[b] for b in t]
        w.append([a ^ b for a, b in zip(w[i - nk], t)])
    return [sum(w[i:i + 4], []) for i in range(0, len(w), 4)]


def _mix(s, m):
    return [
        _mul(s[c], m[(0 - r) % 4]) ^ _mul(s[c + 1], m[(1 - r) % 4]) ^ _mul(s[c + 2], m[(2 - r) % 4]) ^ _mul(s[c + 3], m[(3 - r) % 4])
        for c in range(0, 16, 4) for r in range(4)
    ]


def _xor(a, b):
    return [x ^ y for x, y in zip(a, b)]


def _encrypt_block(rk, block):
    s = _xor(block, rk[0])
    for i in range(1, len(rk)):
        s = [SBOX[s[(j + 4 * (j % 4)) % 16]] for j in range(16)]
        if i < len(rk) - 1:
            s = _mix(s, (2, 3, 1, 1))
        s = _xor(s, rk[i])
    return bytes(s)


def _decrypt_block(rk, block):
    s = _xor(block, rk[-1])
    for i in range(len(rk) - 2, -1, -1):
        s = [INV_SBOX[s[(j - 4 * (j % 4)) % 16]] for j in range(16)]
        s = _xor(s, rk[i])
        if i:
            s = _mix(s, (14, 11, 13, 9))
    return bytes(s)


def blocks(data):
    return [data[i:i + BLOCK] for i in range(0, len(data), BLOCK)]


def ecb_encrypt(key, data):
    """16 バイトずつ、それぞれ別々に、同じ鍵で暗号化する。"""
    if len(data) % BLOCK:
        raise ValueError("長さは 16 の倍数")
    rk = _round_keys(key)
    return b"".join(_encrypt_block(rk, b) for b in blocks(data))


def ecb_decrypt(key, data):
    if len(data) % BLOCK:
        raise ValueError("長さは 16 の倍数")
    rk = _round_keys(key)
    return b"".join(_decrypt_block(rk, b) for b in blocks(data))


def _ctr(rk, nonce, data):
    """番号（2, 3, 4 …）を暗号化して作った、毎回ちがう値を重ねる。"""
    return b"".join(
        bytes(_xor(b, _encrypt_block(rk, nonce + n.to_bytes(4, "big")))) for n, b in enumerate(blocks(data), 2)
    )


def _tag(rk, nonce, ct):
    h = int.from_bytes(_encrypt_block(rk, bytes(16)), "big")
    y = 0
    for b in blocks(ct) + [bytes(8) + (len(ct) * 8).to_bytes(8, "big")]:
        x, v, y = y ^ int.from_bytes(b.ljust(16, b"\0"), "big"), h, 0
        for i in range(127, -1, -1):
            if x >> i & 1:
                y ^= v
            v = v >> 1 ^ (0xE1 << 120 if v & 1 else 0)
    return bytes(_xor(y.to_bytes(16, "big"), _encrypt_block(rk, nonce + b"\0\0\0\1")))


def gcm_encrypt(key, nonce, data):
    """暗号文の後ろに、改ざんを見つけるための 16 バイトの印（タグ）を付けて返す。"""
    if len(nonce) != 12:
        raise ValueError("nonce は 12 バイト")
    rk = _round_keys(key)
    ct = _ctr(rk, nonce, data)
    return ct + _tag(rk, nonce, ct)


def gcm_decrypt(key, nonce, data):
    if len(nonce) != 12 or len(data) < 16:
        raise ValueError("形が正しくない")
    rk = _round_keys(key)
    ct, tag = data[:-16], data[-16:]
    if not hmac.compare_digest(tag, _tag(rk, nonce, ct)):
        raise ValueError("改ざんされている")
    return _ctr(rk, nonce, ct)
