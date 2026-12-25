"""ケーキ屋の会員と、ケーキのページ（名前も住所も架空のもの。通信はせず、文字を渡すだけ）。"""
import secrets
from http.cookies import SimpleCookie
from urllib.parse import parse_qsl, urlsplit

USERS = {
    "taro": "太郎さんでログイン中　届け先：あおば町 4-5-6",
    "hanako": "花子さんでログイン中　届け先：みどり町 1-2-3",
}


class Store:
    """お店（サーバー）の側にある台帳。"""

    def __init__(self) -> None:
        self.sessions: dict[str, str] = {}  # ログインの印（sid）→ 会員の名前


def new_sid() -> str:
    """ログインの印。当てられない、長い番号。"""
    return secrets.token_urlsafe(16)


def read_query(url: str) -> dict[str, str]:
    """URL の ? から後ろを、名前と値に分ける。"""
    return dict(parse_qsl(urlsplit(url).query))


def read_cookie(header: str) -> dict[str, str]:
    """ブラウザが送ってきた Cookie ヘッダを、名前と値に分ける。"""
    return {k: m.value for k, m in SimpleCookie(header).items()}


def browser_cookie(reply: dict[str, str]) -> str:
    """返事に Set-Cookie があれば、ブラウザが次から送る Cookie ヘッダ。"""
    return reply.get("Set-Cookie", "").split(";")[0]


def access_log(url: str) -> str:
    """サーバーのアクセスログに残る 1 行。"""
    return f'"GET {url} HTTP/1.1" 200'


def cake_page(user: str | None) -> str:
    """ケーキのページ。だれでも見られて、ログイン中なら届け先も出る。"""
    return "いちごのホールケーキ　" + USERS.get(user or "", "ログインしていません")
