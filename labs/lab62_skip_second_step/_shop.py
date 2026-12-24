"""お店のサーバーと、ブラウザのまね（手元のメモリの中だけ。通信はしない）。名前・住所・番号は架空のもの。"""
import hmac


class Shop:
    def __init__(self, pages):
        self.pages = pages  # exercise.py / solution.py
        self.users = {
            "hanako": {"password": "sakura-2019", "page": "花子さんの住所：みなと町 1-2-3", "orders": "花子さんの注文：腕時計 9,800 円"},
            "taro": {"password": "yama-7788", "page": "太郎さんの住所：やま町 4-5-6", "orders": "太郎さんの注文：登山靴 12,000 円"},
        }
        self.codes = {}  # 会員 → 携帯に送った番号と、残りの回数

    def check_password(self, user: str, password: str) -> bool:
        """1 段階目。合っていたら、その人の携帯に 6 桁の番号を送る（番号はまねなので決まった値）。"""
        u = self.users.get(user)
        if u is None or not hmac.compare_digest(u["password"], password):
            return False
        self.codes[user] = {"number": {"hanako": "402913", "taro": "775120"}[user], "left": 5}
        return True

    def check_code(self, user: str, number: str) -> bool:
        """2 段階目。番号は 1 回だけ使え、5 回まちがえると捨てる。"""
        c = self.codes.get(user)
        if c is None:
            return False
        c["left"] -= 1
        ok = hmac.compare_digest(c["number"], number)
        if ok or c["left"] == 0:
            del self.codes[user]
        return ok


class Browser:
    """1 つのブラウザ。session は、サーバーがこのブラウザのために覚えていること。"""

    def __init__(self, shop: Shop):
        self.shop, self.session, self.log = shop, {}, []

    def _do(self, request: str, res: dict) -> dict:
        self.log.append({"request": request, **res, "session": dict(self.session)})
        return res

    def login(self, user, password):
        return self._do("POST /login", self.shop.pages.login(self.shop, self.session, user, password))

    def code(self, number):
        return self._do("POST /code", self.shop.pages.code(self.shop, self.session, number))

    def mypage(self):
        return self._do("GET /mypage", self.shop.pages.mypage(self.shop, self.session))

    def orders(self):
        return self._do("GET /orders", self.shop.pages.orders(self.shop, self.session))
