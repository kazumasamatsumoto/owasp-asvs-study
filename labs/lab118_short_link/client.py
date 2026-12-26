"""アルバムを開く・番号を順に試すを、プログラムから行う部品（テストと記録で使う。手元のサーバーだけに向ける）。"""
import json
from http.client import HTTPConnection


def open_links(server, links):
    """リンクを 1 つずつ開いて、（リンク, 番号, 中身）を返していく"""
    connection = HTTPConnection("127.0.0.1", server.server_port)
    try:
        for link in links:
            connection.request("GET", f"/a/{link}")
            r = connection.getresponse()
            yield link, r.status, json.loads(r.read())
    finally:
        connection.close()
