"""架空の「みなと心の相談室」の会員と、メールサーバー。手元（127.0.0.1）だけで動き、外にはメールを出さない。

- 相談室も人もドメインも架空のもの（.example は、説明用に決められた、だれも持っていない名前）。
- 会員 240 人は、この演習で決めた値。メールサーバーは、届いたメールを、人ごとの郵便受けに入れるだけ。
"""
import socketserver
import threading
from collections import defaultdict

HANAKO = "hanako.suzuki@minato-shoji.example"
TARO = "taro.tanaka@minato-shoji.example"  # 花子さんと同じ会社の人

FAMILY = "sato ito yamada kobayashi kato yoshida sasaki matsuda inoue kimura hayashi saito shimizu mori ikeda abe".split()
GIVEN = "yui aoi mei rin sora ren haru yuto kenji naoki emi kumi mari jun ken".split()


def members():
    """相談室に通う 240 人のメールアドレス"""
    others = [f"{given}.{family}@mail{n % 7}.example" for n, (family, given) in enumerate((f, g) for f in FAMILY for g in GIVEN)]
    people = others[:238]
    people.insert(57, HANAKO)
    people.insert(180, TARO)
    return people


class MailServer(socketserver.ThreadingTCPServer):
    """とても小さなメールサーバー（SMTP）。boxes[アドレス] に、届いたメールがそのまま入る"""
    daemon_threads = True

    def __init__(self):
        self.boxes = defaultdict(list)
        super().__init__(("127.0.0.1", 0), Handler)
        threading.Thread(target=self.serve_forever, args=(0.02,), daemon=True).start()

    def close(self):
        self.shutdown()
        self.server_close()


class Handler(socketserver.StreamRequestHandler):
    def say(self, line):
        self.wfile.write(line.encode() + b"\r\n")

    def handle(self):
        self.say("220 localhost")
        receivers = []
        for line in self.rfile:
            word = line.decode().strip()
            command = word[:4].upper()
            if command == "RCPT":  # 封筒の宛先。届け先は、これで決まる
                receivers.append(word[word.index("<") + 1:word.index(">")])
            elif command == "DATA":
                self.say("354 go ahead")
                raw = b""
                while (part := self.rfile.readline()) != b".\r\n":
                    raw += part[1:] if part.startswith(b"..") else part
                for receiver in receivers:
                    self.server.boxes[receiver].append(raw)
                receivers = []
            elif command == "QUIT":
                self.say("221 bye")
                return
            self.say("250 ok")
