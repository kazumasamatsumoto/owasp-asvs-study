"""架空の「当選はがき」の写真と、それを載せる掲示板。全部、手元の一時フォルダの中だけで動く。

- 写真の形は PBM（P4）。先頭に「幅と高さ」、そのあとに点が上の行から順に並ぶ、圧縮しない白黒の画像。
- 人も住所も町も架空のもの。載せた人数（48 人）は、この演習で決めた値。
"""
import tempfile
from pathlib import Path

from _parts import load

W, H, KEEP = 400, 260, 136  # 写真の幅と高さ。上から 136 行（住所より上）だけ残す
PEOPLE, HANAKO = 48, 12
PARTS = load()


def pack(width, dots):
    rows = [dots[i:i + width] for i in range(0, len(dots), width)]
    body = b"".join(int(r, 2).to_bytes(width // 8, "big") for r in rows)
    return b"P4\n%d %d\n" % (width, len(rows)) + body


def parse(data):
    """(幅, 高さ, 点の始まる場所)。写真を見るアプリと同じで、先頭だけを読む"""
    _, size, _ = data.split(b"\n", 2)
    w, h = map(int, size.split())
    return w, h, len(b"P4\n" + size + b"\n")


def crop(data, keep):
    """上から keep 行だけの、新しい写真を作る"""
    w, h, at = parse(data)
    return b"P4\n%d %d\n" % (w, min(keep, h)) + data[at:at + w // 8 * keep]


def shown(data):
    """画面に出る写真。書いてある高さの分だけ描き、その後ろは見ない"""
    w, h, at = parse(data)
    return data[:at + w // 8 * h]


def address(n):
    return "3-12-5" if n == HANAKO else f"{n % 6 + 1}-{n * 7 % 30 + 1}-{n * 5 % 19 + 1}"


def postcard(n):
    """n 番の人に届いた、当選はがきの写真"""
    dots = [list(PARTS["BASE"][2][i:i + W]) for i in range(0, W * H, W)]

    def paste(name, x, y):
        w, h, b = PARTS[name]
        for r in range(h):
            dots[y + r][x:x + w] = b[r * w:r * w + w]

    paste("CRAB", 14, 20)
    for i, c in enumerate(address(n)):
        paste("D" + c, 228 + 17 * i, 174)
    paste("N0" if n == HANAKO else f"N{n % 7 + 1}", 22, 212)
    return pack(W, "".join(map("".join, dots)))


def post_all(app):
    """48 人が、住所を切り取ってから写真を載せる。返すのは {番号: 掲示板から保存したファイルの中身}"""
    board = {}
    with tempfile.TemporaryDirectory() as d:
        for n in range(1, PEOPLE + 1):
            path = Path(d) / f"{n}.pbm"
            path.write_bytes(postcard(n))
            app.save_crop(path, KEEP)
            board[n] = path.read_bytes()
    return board


def peek(data):
    """写真の終わりより後ろに残っているものを、写真として開いてみる。何も無ければ None"""
    w, _, _ = parse(data)
    rest = data[len(shown(data)):]
    rows = len(rest) // (w // 8)
    return b"P4\n%d %d\n" % (w, rows) + rest[:rows * (w // 8)] if rows else None


def below(n):
    """答え合わせ用。n 番の人が切り取った、下の部分だけの写真"""
    w, h, at = parse(postcard(n))
    return b"P4\n%d %d\n" % (w, h - KEEP) + postcard(n)[at + w // 8 * KEEP:]
