"""架空の「ゆき温泉ホテル」の、社員の掲示板。会社のメールアドレスの人だけが登録できる。人も会社も架空のもの。手元だけで動き、外とは通信しない。

- メールは送らない。送ったことにした文は、site.boxes の、届いた人の箱に入るだけ。
- メールがだれに届くかは、本物と同じで、@ の後ろの「いちばん右」で決まる。
- ドメインは、例のために取ってある .example だけを使う。電話番号は、使われていない 090-0 で始まるもの。
"""
import hmac
import secrets

STAFF = 214
OWNERS = {  # 後ろの 2 つの言葉 → 持ち主
    "yuki-onsen.example": "ホテル",
    "taro-mail.example": "太郎",
    "staff-yuki-onsen.example": "太郎",  # ハイフンの、別のドメイン。空いていたので、太郎さんが取った
}


class Site:
    def __init__(self):
        self.contacts = [{"name": f"社員 {i + 1:03}", "tel": f"0900000{i:04}"} for i in range(STAFF)]
        self.boxes = {"ホテル": [], "太郎": []}
        self.waiting, self.sessions = {}, {}

    def send(self, mail, code):
        """確認の番号を、メールで送る（ことにする）。返すのは、届いた人"""
        domain = mail.rpartition("@")[2]
        owner = OWNERS.get(".".join(domain.split(".")[-2:]))
        if owner:
            self.boxes[owner].append((mail, code))
        return owner


def post_signup(app, site, mail):
    """「登録する」ボタン。app は exercise.py など"""
    if not app.is_staff(mail):
        return 403
    code = f"{secrets.randbelow(10**6):06}"
    site.waiting[mail] = code
    site.send(mail, code)
    return 200


def post_confirm(site, mail, code):
    """メールで届いた番号を入れる。番号は 1 回きり。返すのは (番号, セッション)"""
    want = site.waiting.pop(mail, None)
    if not want or not hmac.compare_digest(want.encode(), code.encode()):
        return 401, None
    sid = secrets.token_urlsafe(16)
    site.sessions[sid] = mail
    return 200, sid


def get_contacts(site, sid):
    """社員の連絡先の一覧。登録が済んだ人だけ"""
    return (200, site.contacts) if sid in site.sessions else (401, [])
