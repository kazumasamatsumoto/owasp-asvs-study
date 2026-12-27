"""架空の「ひばり町の、おたより棚」（町のサイト）。手元だけで動き、通信もしない。

- 町の人が、会の資料を ZIP で置く。サイトが中を調べて「ウイルス 0 件」の札を付けると、みんなが安心して開く。
- 「ウイルス」は、この Lab で決めた、ただの目印の文字。動く物ではない。
- pack() は、ふつうの ZIP・合言葉（パスワード）つきの ZIP・別の縮め方（Deflate64）の ZIP を作る。
"""
import io
import struct
import zipfile
import zlib

SIGNS = {b"SAMPLE-VIRUS-A": "見本のウイルス A", b"SAMPLE-VIRUS-B": "見本のウイルス B"}


class Refused(Exception):
    """できない"""


def _lock(data, crc, word):
    """昔からある、ZIP の合言葉のかけ方（ZipCrypto）"""
    step = lambda c, b: (c >> 8) ^ TABLE[(c ^ b) & 0xFF]  # noqa: E731
    keys = [0x12345678, 0x23456789, 0x34567890]

    def feed(byte):
        keys[0] = step(keys[0], byte)
        keys[1] = ((keys[1] + (keys[0] & 0xFF)) * 134775813 + 1) & 0xFFFFFFFF
        keys[2] = step(keys[2], keys[1] >> 24)

    for byte in word:
        feed(byte)
    out = bytearray()
    for byte in bytes(11) + bytes([crc >> 24]) + data:
        t = keys[2] | 2
        out.append(byte ^ (((t * (t ^ 1)) >> 8) & 0xFF))
        feed(byte)
    return bytes(out)


def _table():
    for i in range(256):
        for _ in range(8):
            i = (i >> 1) ^ (0xEDB88320 if i & 1 else 0)
        yield i


TABLE = list(_table())


def pack(name, body, word=None, method=zipfile.ZIP_DEFLATED):
    """1 つのファイルを ZIP にする。word は合言葉、method は縮め方の番号（9 は Deflate64）"""
    # くり返しを使わずに縮めるので、Deflate でも Deflate64 でも、同じように読める
    squeeze = zlib.compressobj(9, zlib.DEFLATED, -15, 9, zlib.Z_HUFFMAN_ONLY)
    data, crc, flag = squeeze.compress(body) + squeeze.flush(), zlib.crc32(body), 0x800
    if word:
        data, flag = _lock(data, crc, word), flag | 1
    title = name.encode()
    head = struct.pack("<HHHHHIIIHH", 21, flag, method, 0, 0x5C21, crc, len(data), len(body), len(title), 0)
    local = b"PK\x03\x04" + head + title + data
    central = b"PK\x01\x02" + struct.pack("<H", 21) + head + struct.pack("<HHHII", 0, 0, 0, 0, 0) + title
    return local + central + b"PK\x05\x06" + struct.pack("<HHHHIIH", 0, 0, 1, 1, len(central), len(local), 0)


def open_at_home(data, word=None):
    """家のパソコンで開く。合言葉つきも、別の縮め方も開ける。中に入っていたウイルスの名前を返す"""
    with zipfile.ZipFile(io.BytesIO(data)) as box:
        info = box.infolist()[0]
        if info.compress_type == 9:
            size = len(info.filename.encode())
            body = zlib.decompress(data[30 + size:30 + size + info.compress_size], -15)
        else:
            body = box.read(info, pwd=word)
    return [label for sign, label in SIGNS.items() if sign in body]
