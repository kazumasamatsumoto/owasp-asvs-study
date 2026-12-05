"""Lab 24: ログに書いた文字で乗っ取られる（Log4Shell の仕組み）— 模範解答。"""


class Logger:
    """1 行ずつログを書く小さなロガー。env は設定値、fetch は外のサーバーから物を取ってくる関数（演習では偽物）。"""

    def __init__(self, env: dict, fetch):
        self.env, self.fetch, self.lines = env, fetch, []

    def info(self, message: str) -> None:
        # ✅ メッセージは、ただの文字として書くだけ。${...} を調べない・外に取りに行かない
        self.lines.append(message)


def handle_request(log: Logger, path: str, user_agent: str) -> str:
    """Web サーバーの受付。届いたリクエストをログに書いてから、ページを返す。"""
    log.info(f"GET {path} ua={user_agent}")
    return "200 OK"
