"""架空の、病院の予約サイト。手元（127.0.0.1）だけで動く。

- データベースへの接続は 10 本だけ。予約のたびに 1 本借りて、終わったら返す。
- 病院も患者さんも架空のもの。データベースは一時フォルダに作り、終わったら消す。
"""
import json
import sqlite3
import tempfile
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from queue import Empty, Queue

CONNECTIONS = 10


def make_pool(folder):
    """接続 10 本の置き場を作る"""
    pool = Queue()
    for _ in range(CONNECTIONS):
        pool.put(sqlite3.connect(Path(folder) / "clinic.db", isolation_level=None, check_same_thread=False, timeout=20))
    db = pool.get()
    db.execute("CREATE TABLE visits (name TEXT, day TEXT, UNIQUE (name, day))")
    pool.put(db)
    return pool


class Clinic(ThreadingHTTPServer):
    request_queue_size = 256  # 朝の受付で、一度に大勢が来ても受け取れるように

    def __init__(self, gate):
        self.folder = tempfile.TemporaryDirectory()
        self.pool = make_pool(self.folder.name)
        self.connections = list(self.pool.queue)  # 後片付けのための控え
        self.gate = gate
        super().__init__(("127.0.0.1", 0), Handler)
        threading.Thread(target=self.serve_forever, args=(0.02,), daemon=True).start()

    def close(self):
        self.shutdown()
        self.server_close()
        for db in self.connections:
            db.close()
        self.folder.cleanup()


class Handler(BaseHTTPRequestHandler):
    """POST /reserve（予約を 1 件入れる）"""

    def do_POST(self):
        form = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
        try:
            status, message = 200, self.server.gate.reserve(self.server.pool, form)
        except Empty:  # 3 秒待っても、接続が 1 本も空かなかった
            status, message = 503, "ただいま混み合っています"
        except sqlite3.IntegrityError:
            status, message = 409, "その日は、もう予約があります"
        except (ValueError, TypeError):
            status, message = 400, "日付が正しくありません"
        data = json.dumps({"message": message}, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def log_message(self, *args):
        pass
