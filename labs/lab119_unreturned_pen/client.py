"""予約を送る部品（テストと記録で使う。手元のサーバーだけに向ける）。"""
import json
from concurrent.futures import ThreadPoolExecutor
from http.client import HTTPConnection


def reserve(server, name, month, day):
    """予約を 1 件送って、（番号, 画面の文）を返す"""
    connection = HTTPConnection("127.0.0.1", server.server_port, timeout=30)
    try:
        connection.request("POST", "/reserve", json.dumps({"name": name, "month": month, "day": day}))
        r = connection.getresponse()
        return r.status, json.loads(r.read())["message"]
    finally:
        connection.close()


def morning(server, people):
    """大勢の患者さんが、いっせいに 2 月 10 日を予約する。返ってきた番号の一覧"""
    with ThreadPoolExecutor(people) as crowd:
        return [status for status, _ in crowd.map(lambda n: reserve(server, f"患者{n}", 2, 10), range(1, people + 1))]
