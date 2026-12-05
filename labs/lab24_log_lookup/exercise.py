"""Lab 24: ログに書いた文字で乗っ取られる（Log4Shell の仕組み）— ここを修正してください。"""
import re

LOOKUP = re.compile(r"\$\{(\w+):([^${}]*)\}")


class Logger:
    """1 行ずつログを書く小さなロガー。env は設定値、fetch は外のサーバーから物を取ってくる関数（演習では偽物）。"""

    def __init__(self, env: dict, fetch):
        self.env, self.fetch, self.lines = env, fetch, []

    def info(self, message: str) -> None:
        # ❌ メッセージの中の ${...} を調べて置き換える。利用者が送った文字も、そのまま調べてしまう
        while m := LOOKUP.search(message):
            message = message[: m.start()] + self.lookup(m[1], m[2]) + message[m.end():]
        self.lines.append(message)

    def lookup(self, kind: str, key: str) -> str:
        if kind == "env":
            return self.env.get(key, "")
        if kind == "jndi":
            obj = self.fetch(key)  # 外のサーバーに取りに行き、
            return str(obj() if callable(obj) else obj)  # 届いたものがプログラムなら動かす
        return ""


def handle_request(log: Logger, path: str, user_agent: str) -> str:
    """Web サーバーの受付。届いたリクエストをログに書いてから、ページを返す。"""
    log.info(f"GET {path} ua={user_agent}")
    return "200 OK"
