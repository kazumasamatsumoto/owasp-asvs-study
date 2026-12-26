"""架空の「ひだまり銀行」の口座と、お金を送るページ。手元（127.0.0.1）だけで動く。

- 銀行も人も架空のもの。口座と残高は、この演習で決めた値で、メモリの中だけにある。
- 送るのは太郎さん。ログインの確認は済んでいて、自分の口座からだけ送れるものとする。
- 同時の送金（競合）はこの演習の題ではないので、サーバーは 1 件ずつ順番に受け付ける。
"""
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs

START = {"太郎の普通": 0, "太郎の貯金": 0, "花子の普通": 1_300_000, "お店": 3_000_000}
MINE = ("太郎の普通", "太郎の貯金")


class Refused(Exception):
    """送れないので、断る"""


class Account:
    def __init__(self, name, balance):
        self.name = name
        self.balance = balance


def withdraw(account, yen):
    """口座から引き出す。できたら True、できなければ False を返す"""
    if not 0 < yen <= account.balance:
        return False
    account.balance -= yen
    return True


def deposit(account, yen):
    """口座に入れる"""
    account.balance += yen


def open_bank():
    return {name: Account(name, yen) for name, yen in START.items()}


def start(send, bank):
    """POST /send を send に渡すサーバーを、127.0.0.1 の空いている番号で動かす"""

    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            form = parse_qs(self.rfile.read(int(self.headers["Content-Length"])).decode())
            try:
                source, target, yen = form["from"][0], form["to"][0], int(form["yen"][0])
                if source not in MINE:
                    raise Refused("自分の口座ではありません")
                status, message = 200, send(bank[source], bank[target], yen)
            except Refused as e:
                status, message = 409, str(e)
            except (KeyError, ValueError):
                status, message = 400, "入力を確かめてください"
            data = json.dumps({"message": message}, ensure_ascii=False).encode()
            self.send_response(status)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *args):
            pass

    server = HTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, args=(0.02,), daemon=True).start()
    return server
