"""商店街の商品券アプリ yuki-ticket.example。電話番号と、SMS で届く 6 桁の番号で入る。お店も人も架空のもの。手元だけで動き、外とは通信しない。

- SMS は送らない。送ったことにした文は、site.outbox に入るだけ。
- 電話番号は、使われていない 090-0 で始まるもの。
- site.env は、動かす場所の設定。この会社では、本番を "prod"、テスト用を "test" と書いている。
- 時計（site.now、秒）は、テストと記録のスクリプトが進める。
"""
import hmac
import secrets

PEOPLE = 50
PHONES = [f"0900000{i:04}" for i in range(PEOPLE)]  # 町内会の名簿。0 番が花子さん
HANAKO = PHONES[0]
YEN = [30000, 10000, 20000, 5000, 25000]  # 商品券の残り。5 人ごとに同じ並び


class Site:
    def __init__(self, env="prod"):
        self.env, self.now = env, 0
        self.yen = {p: YEN[i % 5] for i, p in enumerate(PHONES)}
        self.codes, self.outbox, self.sessions = {}, [], {}

    def send_code(self, phone):
        """6 桁の番号を作って、SMS で送る（ことにする）"""
        code = f"{secrets.randbelow(10**6):06}"
        self.codes[phone] = {"code": code, "until": self.now + 300, "left": 5}
        self.outbox.append((phone, code))

    def sent_code_ok(self, phone, code):
        """送った番号と同じか。5 分まで、間違いは 5 回まで、使えるのは 1 回だけ"""
        c = self.codes.get(phone)
        if not c or self.now > c["until"] or c["left"] <= 0:
            return False
        c["left"] -= 1
        if not hmac.compare_digest(c["code"].encode(), code.encode()):
            return False
        del self.codes[phone]
        return True


def post_code(site, phone):
    """「番号を送る」ボタン"""
    if phone in site.yen:
        site.send_code(phone)
    return 200


def post_login(app, site, phone, code):
    """「ログイン」ボタン。app は exercise.py など。返すのは (番号, セッション)"""
    if phone not in site.yen or not app.check_code(site, phone, code):
        return 401, None
    sid = secrets.token_urlsafe(16)
    site.sessions[sid] = phone
    return 200, sid


def post_pay(site, sid, yen):
    """お店のレジで、商品券を使う。返すのは (番号, 残り)"""
    phone = site.sessions.get(sid)
    if not phone:
        return 401, None
    if not 0 < yen <= site.yen[phone]:
        return 400, site.yen[phone]
    site.yen[phone] -= yen
    return 200, site.yen[phone]
