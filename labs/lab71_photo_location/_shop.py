"""口コミの写真（小さな JPEG と、写真の中のメモを書く・読む手伝い。人もメモの中身も架空のもの）。"""
import base64
import struct

# 16×16 の小さなケーキの絵（メモは何も入っていない、本物の JPEG）
CAKE = base64.b64decode(
    "/9j/4AAQSkZJRgABAQAASABIAAD/wAARCAAQABADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QA"
    "tRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6"
    "Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJ"
    "ytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQD"
    "BAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElK"
    "U1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX"
    "2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9sAQwAJCQkJCQkQCQkQFhAQEBYeFhYWFh4mHh4eHh4mLiYmJiYmJi4uLi4uLi4uNzc3Nzc3"
    "QEBAQEBISEhISEhISEhI/9sAQwELDAwSERIfEREfSzMqM0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tL"
    "S0tLS0tLS0tL/90ABAAB/9oADAMBAAIRAxEAPwD1XV7ea606WCBdzttwMgdGB70aRbzWunRQTrtdd2RkHqxPasb+0r3/AJ6foP8A"
    "Cj+0r3/np+g/wri9tG9z0LT9n7Ppe5//2Q=="
)
STATION = (35.6812, 139.7671)  # 例に使う場所（だれの家でもない、東京駅）


def _ifd(entries: list[tuple[int, int, int, bytes]], start: int) -> bytes:
    """Exif の表を 1 つ作る。4 バイトに入らない値は、表のすぐ後ろに置く。"""
    table, extra = struct.pack(">H", len(entries)), b""
    after = start + 2 + 12 * len(entries) + 4
    for tag, kind, count, value in entries:
        if len(value) > 4:
            value, extra = struct.pack(">I", after + len(extra)), extra + value + b"\0" * (len(value) % 2)
        table += struct.pack(">HHI", tag, kind, count) + value.ljust(4, b"\0")
    return table + b"\0" * 4 + extra


def _dms(x: float) -> bytes:
    """35.6812 → 35 度 40 分 52.32 秒（Exif の書き方）。"""
    sec = round(x * 360000)
    return struct.pack(">6I", sec // 360000, 1, sec // 6000 % 60, 1, sec % 6000, 100)


def _segment(kind: int, body: bytes) -> bytes:
    return struct.pack(">BBH", 0xFF, kind, len(body) + 2) + body


def phone_photo(place: tuple[float, float] = STATION, comment: str = "") -> bytes:
    """スマホで撮った写真。日時・機種・場所のメモ（Exif）と、あればコメントを書き込む。"""
    def ifd0(gps_at: int) -> bytes:
        return _ifd([(0x0110, 2, 12, b"DemoPhone 1\0"), (0x0132, 2, 20, b"2026:12:24 19:05:00\0"),
                     (0x8825, 4, 1, struct.pack(">I", gps_at))], 8)
    gps_at = 8 + len(ifd0(0))
    gps = _ifd([(1, 2, 2, b"N\0"), (2, 5, 3, _dms(place[0])), (3, 2, 2, b"E\0"), (4, 5, 3, _dms(place[1]))], gps_at)
    memo = _segment(0xE1, b"Exif\0\0MM\0*" + struct.pack(">I", 8) + ifd0(gps_at) + gps)
    if comment:
        memo += _segment(0xFE, comment.encode())
    return CAKE[:20] + memo + CAKE[20:]


def segments(jpeg: bytes) -> list[tuple[int, bytes]]:
    """JPEG を区画に分ける（種類の番号, 中身）。絵の本体（0xDA）の手前まで。"""
    i, found = 2, []
    while jpeg[i + 1] != 0xDA:
        size = int.from_bytes(jpeg[i + 2:i + 4], "big")
        found.append((jpeg[i + 1], jpeg[i + 4:i + 2 + size]))
        i += 2 + size
    return found


def read_memo(jpeg: bytes) -> dict[str, str]:
    """写真を保存した人が、中のメモを読む（写真アプリの「情報」と同じことをする）。"""
    memo = {}
    for kind, body in segments(jpeg):
        if kind == 0xFE:
            memo["コメント"] = body.decode()
        if kind != 0xE1 or not body.startswith(b"Exif\0\0"):
            continue
        t = body[6:]

        def table(at: int) -> dict[int, bytes]:
            rows = {}
            for n in range(struct.unpack_from(">H", t, at)[0]):
                tag, typ, count = struct.unpack_from(">HHI", t, at + 2 + 12 * n)
                size, pos = count * {2: 1, 4: 4, 5: 8}[typ], at + 10 + 12 * n
                if size > 4:
                    pos = struct.unpack_from(">I", t, pos)[0]
                rows[tag] = t[pos:pos + size]
            return rows

        top = table(8)
        gps = table(struct.unpack(">I", top[0x8825])[0])
        place = []
        for tag in (2, 4):
            d, dn, m, mn, s, sn = struct.unpack(">6I", gps[tag])
            place.append(f"{d / dn + m / mn / 60 + s / sn / 3600:.4f}")
        memo |= {"日時": top[0x0132].rstrip(b"\0").decode(), "機種": top[0x0110].rstrip(b"\0").decode(),
                 "場所": ", ".join(place)}
    return memo
