"""ケーキのお店の会員名簿（お店も名前も架空のもの。通信はせず、手元のメモリの中だけ）。"""
import hashlib
import hmac
import os


class Members:
    """名前ごとに、パスワード（ハッシュ）と、会員ページの中身を持つ。"""

    def __init__(self) -> None:
        self._hashes: dict[str, tuple[bytes, bytes]] = {}
        self._pages: dict[str, str] = {}
        self.add("hanako", "sakura-to-neko-7", "お届け先 みどり町 1-2-3")

    def has(self, name: str) -> bool:
        return name in self._hashes

    def add(self, name: str, password: str, page: str = "お届け先 まだありません") -> None:
        salt = os.urandom(16)
        self._hashes[name] = (salt, self._hash(password, salt))
        self._pages[name] = page

    def check(self, name: str, password: str) -> bool:
        if name not in self._hashes:
            return False
        salt, saved = self._hashes[name]
        return hmac.compare_digest(saved, self._hash(password, salt))

    def page(self, name: str) -> str:
        return f"{name} さんのページ　{self._pages[name]}"

    @staticmethod
    def _hash(password: str, salt: bytes) -> bytes:
        return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)
