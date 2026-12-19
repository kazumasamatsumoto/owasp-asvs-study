"""手元のメモリの中だけで動く、ログインの控え（セッション）。通信はしない。

時刻 now は秒の数で、テストや記録から渡す（本物の時計は使わない）。
"""
import secrets


class Store:
    def __init__(self):
        self.sessions = {}  # sid → {"user": 名前, "created": ログインした時刻, "last_seen": 最後に使った時刻}

    def login(self, user: str, now: float) -> str:
        """ログインして、ブラウザの Cookie に入れる sid を返す。"""
        sid = secrets.token_urlsafe(16)
        self.sessions[sid] = {"user": user, "created": now, "last_seen": now}
        return sid
