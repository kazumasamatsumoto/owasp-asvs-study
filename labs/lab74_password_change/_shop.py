"""ケーキ屋の会員と、ログイン（名前もパスワードも架空のもの。通信はせず、文字を渡すだけ）。"""
import hashlib
import hmac
import secrets

OLD = "ichigo-daisuki-0214"  # 花子さんの、今のパスワード
NAMES = {"hanako": "花子さん"}


def _hash(password: str, salt: bytes) -> bytes:
    return hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 600_000)


class Store:
    """お店（サーバー）の側にある台帳。"""

    def __init__(self) -> None:
        self.passwords: dict[str, tuple[bytes, bytes]] = {}  # 会員 → (ソルト, ハッシュ)
        self.sessions: dict[str, str] = {}  # ログインの印（sid）→ 会員
        self.mails: list[tuple[str, str]] = []  # 送ったお知らせ（会員, 本文）
        self.set_password("hanako", OLD)

    def set_password(self, user: str, password: str) -> None:
        salt = secrets.token_bytes(16)
        self.passwords[user] = (salt, _hash(password, salt))

    def is_password(self, user: str, password: str) -> bool:
        """台帳のパスワードと同じか。"""
        salt, want = self.passwords[user]
        return hmac.compare_digest(want, _hash(password, salt))

    def login(self, user: str, password: str) -> str | None:
        """合っていれば、新しいログインの印を返す。"""
        if user not in self.passwords or not self.is_password(user, password):
            return None
        sid = secrets.token_urlsafe(16)
        self.sessions[sid] = user
        return sid

    def logout_others(self, user: str, keep: str) -> None:
        """この画面（keep）のほかの、その会員のログインを全部切る。"""
        self.sessions = {s: u for s, u in self.sessions.items() if u != user or s == keep}

    def mail(self, user: str, text: str) -> None:
        self.mails.append((user, text))


def login_page(store: Store, user: str, password: str) -> str:
    """ログイン画面が返す文字。"""
    sid = store.login(user, password)
    return f"{NAMES[user]}でログイン中" if sid else "パスワードが違います"
