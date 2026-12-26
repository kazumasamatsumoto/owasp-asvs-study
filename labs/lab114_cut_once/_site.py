"""架空の「みなと健診センター」の、資料を開くページ。手元（127.0.0.1）だけで動く。

- 施設も人も架空のもの。健康診断の結果 260 人分は、この演習で決めた値を、一時フォルダに書いて使う。
- 置き場は 2 つ。shiryo/ はだれでも読んでよい資料、kekka/ は本人だけの健康診断の結果。
"""
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

PEOPLE = 260
HANAKO = 147
FAMILY = "佐藤 鈴木 高橋 田中 伊藤 渡辺 山本 中村 小林 加藤 吉田 山田 佐々木 山口 松本 井上 木村 林 清水 森".split()
GIVEN = "一郎 桜 健 葵 誠 結衣 大輔 陽菜 翔太 美咲 直樹 恵 蓮".split()


class Forbidden(Exception):
    """見せてはいけない場所"""


def person(no):
    if no == HANAKO:
        return "山田 花子"
    return f"{FAMILY[no % 20]} {GIVEN[no % 13]}"


def make_files(root):
    root = Path(root)
    (root / "shiryo").mkdir()
    (root / "kekka").mkdir()
    (root / "shiryo" / "mikata.txt").write_text("健康診断の結果の見方\nA は異常なし、C は再検査です。\n", "utf-8")
    for no in range(1, PEOPLE + 1):
        grade = "C 再検査" if no % 7 == 0 else "A 異常なし"
        (root / "kekka" / f"{no:04}.txt").write_text(f"受診番号 {no:04}\n名前 {person(no)}\n血圧 {grade}\n", "utf-8")
    return root / "shiryo"


def start(read_page, folder):
    """/shiryo?name=... を read_page に渡すサーバーを、127.0.0.1 の空いている番号で動かす"""

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            name = parse_qs(urlsplit(self.path).query).get("name", [""])[0]
            try:
                status, body = 200, read_page(folder, name)
            except Forbidden:
                status, body = 403, "その資料は開けません"
            except (OSError, ValueError):
                status, body = 404, "見つかりません"
            data = body.encode()
            self.send_response(status)
            self.send_header("Content-Type", "text/plain; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def log_message(self, *args):
            pass

    server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=server.serve_forever, args=(0.02,), daemon=True).start()
    return server
