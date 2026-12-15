"""金庫の番号を描いた、方眼紙の絵（作り物）。1 マスが 16 バイト＝ AES の 1 ブロック。"""
FONT = {
    "1": "00100 01100 00100 00100 00100 00100 01110",
    "2": "01110 10001 00001 00010 00100 01000 11111",
    "4": "00010 00110 01010 10010 11111 00010 00010",
    "7": "11111 00001 00010 00100 01000 01000 01000",
    "9": "01110 10001 10001 01111 00001 00010 01100",
}
WHITE, BLACK = b"\xff" * 16, b"\x00" * 16
WIDTH, HEIGHT = 25, 9


def cells(number):
    """番号を描いたとき、黒くなるマスを True にして、左上から順に並べる。"""
    rows = ["0" * WIDTH]
    for y in range(7):
        rows.append("0" + "0".join(FONT[n].split()[y] for n in number) + "0")
    rows.append("0" * WIDTH)
    return [c == "1" for row in rows for c in row]


def draw(number):
    return b"".join(BLACK if on else WHITE for on in cells(number))
