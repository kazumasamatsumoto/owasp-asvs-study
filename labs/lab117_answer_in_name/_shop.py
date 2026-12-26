"""架空のライブのチケット売り場。手元（127.0.0.1）だけで動く。

- 会場は 300 席。1 回に買えるのは 2 枚まで。買う前に、絵の文字（CAPTCHA）を入れてもらう。
- お店も人も架空のもの。お金は動かず、記録はメモリの中だけにある。
"""
import json
import random
import secrets
import struct
import threading
import zlib
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs

SEATS = 300
PER_ORDER = 2
# 5×7 の点で描いた文字（見間違えやすい 0 と O、1 と I などは使わない）
FONT = {
    "2": "01110 10001 00001 00110 01000 10000 11111", "3": "11110 00001 00001 01110 00001 00001 11110",
    "4": "00010 00110 01010 10010 11111 00010 00010", "6": "01110 10000 10000 11110 10001 10001 01110",
    "7": "11111 00001 00010 00100 01000 01000 01000", "9": "01110 10001 10001 01111 00001 00001 01110",
    "A": "01110 10001 10001 11111 10001 10001 10001", "C": "01110 10001 10000 10000 10000 10001 01110",
    "E": "11111 10000 10000 11110 10000 10000 11111", "H": "10001 10001 10001 11111 10001 10001 10001",
    "K": "10001 10010 10100 11000 10100 10010 10001", "M": "10001 11011 10101 10101 10001 10001 10001",
    "P": "11110 10001 10001 11110 10000 10000 10000", "R": "11110 10001 10001 11110 10100 10010 10001",
    "T": "11111 00100 00100 00100 00100 00100 00100", "X": "10001 10001 01010 00100 01010 10001 10001",
}


def new_word():
    """絵に描く 5 文字を、くじ引きで決める"""
    return "".join(secrets.choice("".join(FONT)) for _ in range(5))


def draw(word):
    """文字を、傾けて、線と点で汚した PNG の絵にする（文字のデータは、絵の中に残らない）"""
    w, h, dot = 300, 100, 8
    px = [[(236, 240, 246)] * w for _ in range(h)]
    rnd = random.Random()
    for n, letter in enumerate(word):
        left, top, lean = 18 + n * 55 + rnd.randint(-3, 3), 18 + rnd.randint(-8, 8), rnd.uniform(-0.25, 0.25)
        ink = rnd.choice([(30, 64, 140), (150, 40, 50), (25, 100, 60), (90, 50, 130)])
        for y in range(7 * dot):
            for x in range(5 * dot):
                if FONT[letter].split()[y // dot][x // dot] == "1":
                    px[top + y][min(w - 1, max(0, int(left + x + lean * (28 - y))))] = ink
    for _ in range(4):  # 線
        a, b = rnd.randint(5, h - 6), rnd.randint(5, h - 6)
        for x in range(w):
            y = a + (b - a) * x // w
            px[y][x] = px[y + 1][x] = (110, 120, 140)
    for _ in range(500):  # 点
        px[rnd.randrange(h)][rnd.randrange(w)] = (120, 130, 150)

    def chunk(kind, data):
        return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))
    raw = b"".join(b"\0" + bytes(v for p in row for v in p) for row in px)
    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(raw)) + chunk(b"IEND", b""))


def page(name):
    """買う画面。name は、絵のファイル名"""
    return f"""<h1>初夢ライブ 2 枚まで</h1>
<form method="post" action="/buy">
<img src="/captcha/{name}.png" alt="絵の文字">
<input type="hidden" name="picture" value="{name}">
<input name="answer"> <input name="email">
<button>買う</button>
</form>"""


def start(gate):
    """GET /（買う画面）・GET /captcha/◯◯.png（絵）・POST /buy（買う）のサーバーを動かす"""
    answers = {}  # 絵の名前 → 答え（サーバーの中だけにある）
    sold = []     # 買えた人のメールアドレス（1 件 = 2 枚）

    class Handler(BaseHTTPRequestHandler):
        def reply(self, status, kind, data):
            self.send_response(status)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            name = self.path.removeprefix("/captcha/").removesuffix(".png")
            if self.path == "/":
                self.reply(200, "text/html; charset=utf-8", page(gate.new_picture(answers)).encode())
            elif name in answers:
                self.reply(200, "image/png", draw(answers[name]))
            else:
                self.reply(404, "text/plain", b"")

        def do_POST(self):
            form = parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode())
            picture, answer, email = (form.get(k, [""])[0] for k in ("picture", "answer", "email"))
            if not gate.passes(answers, picture, answer):
                status, message = 403, "絵の文字が違います"
            elif len(sold) * PER_ORDER >= SEATS:
                status, message = 409, "売り切れました"
            else:
                sold.append(email)
                status, message = 200, f"{PER_ORDER} 枚 買えました"
            self.reply(status, "application/json", json.dumps({"message": message}, ensure_ascii=False).encode())

        def log_message(self, *args):
            pass

    server = HTTPServer(("127.0.0.1", 0), Handler)
    server.answers, server.sold = answers, sold  # テストと記録で、答え合わせに使う
    threading.Thread(target=server.serve_forever, args=(0.02,), daemon=True).start()
    return server
