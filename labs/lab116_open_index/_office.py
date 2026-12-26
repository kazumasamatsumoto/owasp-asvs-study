"""架空の会社「あおぞら物産」の、社内の文書と検索のページ。手元（127.0.0.1）だけで動く。

- 会社も人も文書も架空のもの。文書は、この演習で決めた中身で、メモリの中だけにある。
- ログインの確認は済んでいるものとし、だれが使っているかは start の user で決める。
"""
import json
import threading
from http.server import BaseHTTPRequestHandler, HTTPServer
from typing import NamedTuple
from urllib.parse import parse_qs, urlsplit

OFFICES = ("札幌支店", "仙台支店", "名古屋支店", "大阪支店", "福岡支店", "東京本社")
PEOPLE = ("花子", "健太", "美咲", "大輔", "由美", "翔", "直樹", "恵", "拓也", "彩", "誠", "千夏",
          "亮", "真由", "和也", "里奈", "剛", "友美", "浩二", "早紀", "隆", "麻衣", "学", "久美")
SECTION = {"太郎": "営業", "佐藤": "人事"}


class Doc(NamedTuple):
    id: int
    title: str
    text: str
    readers: tuple  # 見てよい部署。「全員」なら、だれでも


def can_read(user, doc):
    """この人は、この文書を見てよいか"""
    return "全員" in doc.readers or SECTION[user] in doc.readers


def around(text, word):
    """見つけた言葉と、その前後 14 文字（検索の結果に出す抜粋）"""
    at = text.index(word)
    return text[max(0, at - 14):at + len(word) + 14]


def build_index():
    """社内の文書を全部集めた、検索用の索引"""
    docs = [Doc(1, "異動したときの手続き", "異動したら、新しい通勤の道順を総務に出す。", ("全員",)),
            Doc(2, "社員食堂のメニュー", "今週の日替わりは、さばの味噌煮。", ("全員",))]
    for n, name in enumerate(PEOPLE):
        office = OFFICES[(n * 5 + 4) % len(OFFICES)]
        docs.append(Doc(101 + n, f"内示 {n + 1:02}", f"本人に伝える前。{name}さんは{office}へ異動。4月1日から。", ("人事",)))
    return docs


def start(search, user):
    """GET /doc（文書を開く）と GET /search（検索）のサーバーを、127.0.0.1 の空いている番号で動かす"""
    index = build_index()

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            url = urlsplit(self.path)
            query = parse_qs(url.query)
            status, body = 404, {"message": "ありません"}
            if url.path == "/search" and query.get("q"):
                status, body = 200, search(index, user, query["q"][0])
            elif url.path == "/doc":
                for doc in index:
                    if [str(doc.id)] == query.get("id"):
                        ok = can_read(user, doc)
                        status, body = (200, {"text": doc.text}) if ok else (403, {"message": "見る権限がありません"})
            data = json.dumps(body, ensure_ascii=False).encode()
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
