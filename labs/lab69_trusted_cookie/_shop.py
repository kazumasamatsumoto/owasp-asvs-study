"""ケーキ屋の会員と、Cookie の読み書き（名前も住所も架空のもの）。"""
from http.cookies import SimpleCookie

USERS = {
    "taro": "太郎さん　届け先：あおば町 4-5-6",
    "hanako": "花子さん　届け先：みどり町 1-2-3",
}


class Store:
    """お店（サーバー）の側にだけある台帳。お客さんからは見えない。"""

    def __init__(self) -> None:
        self.tokens: dict[str, str] = {}  # 番号 → 会員の名前


def set_cookie(value: str) -> str:
    """ブラウザに渡す Set-Cookie の中身。"""
    return f"remember={value}; Max-Age=2592000; HttpOnly; Secure; SameSite=Lax"


def read_cookie(header: str) -> str:
    """ブラウザが送ってきた Cookie ヘッダから remember の値を取り出す。"""
    jar = SimpleCookie(header)
    return jar["remember"].value if "remember" in jar else ""
