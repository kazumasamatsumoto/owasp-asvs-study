"""架空の、家族アルバムのサービス。手元（127.0.0.1）だけで動く。

- 3,000 家族が、1 冊ずつアルバムを置いている。開くのに、ログインは要らない。リンクを知っている人だけが見られる、という作り。
- 家族も写真も架空のもの。記録はメモリの中だけにある。
"""
import json
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

FAMILIES = 3000
NAMES = ["ゆい", "そうた", "はな", "れん", "めい", "みなと", "あかり", "ひなた"]
TITLES = ["七五三", "運動会", "家の前で", "おばあちゃんの家", "入園式", "引っ越し", "海水浴", "誕生日"]


def make_albums(gate):
    """3,000 冊のアルバムを作る（リンクの文字 → アルバム）。最初の 1 冊が、花子さんのもの"""
    albums = {}
    for n in range(FAMILIES):
        title = "花子さんの家族：はじめての誕生日" if n == 0 else f"{NAMES[n % 8]}ちゃんの{TITLES[n // 8 % 8]}"
        albums[gate.new_link(albums)] = {"no": n, "title": title, "photos": 12 + n * 7 % 40}
    return albums


def start(gate):
    """GET /a/◯◯（アルバムを開く）のサーバーを動かす"""
    albums = make_albums(gate)

    class Handler(BaseHTTPRequestHandler):
        protocol_version = "HTTP/1.1"
        disable_nagle_algorithm = True
        wbufsize = 65536

        def do_GET(self):
            album = albums.get(self.path.removeprefix("/a/"))
            data = json.dumps(album or {"message": "アルバムがありません"}, ensure_ascii=False).encode()
            self.send_response(200 if album else 404)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    server.albums = albums  # テストと記録で、答え合わせに使う
    threading.Thread(target=server.serve_forever, args=(0.02,), daemon=True).start()
    return server
