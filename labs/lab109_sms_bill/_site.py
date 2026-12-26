"""初売りのお店 yuki-shop.example の、会員登録の「確認コードを SMS で送る」ボタン。お店も人も架空のもの。手元だけで動き、外とは通信しない。

- SMS は 1 通ごとに料金がかかり、送ったお店が払う。料金（日本 10 円、海外 40 円）は、この演習で決めた値。
- 実際には何も送らない。sms() は、送ったことを記録して、料金を足すだけ。
- 海外の番号は、どの国にも割り当てられていない +999 で始まる、架空のもの。日本の番号も、使われていない 090-0 で始まるもの。
- 時計（site.now、秒）は、テストと記録のスクリプトが進める。
"""
import re
from bisect import bisect_right
from collections import defaultdict

HOUR = 60 * 60
PRICE_JAPAN, PRICE_ABROAD = 10, 40


class Site:
    def __init__(self):
        self.now, self.yen = 0, 0
        self.times, self.by_phone = [], defaultdict(list)

    def sms(self, phone, text):
        """SMS を 1 通送る（ことにする）。料金は、お店が払う。"""
        self.times.append(self.now)
        self.by_phone[phone].append(self.now)
        self.yen += PRICE_JAPAN if phone.startswith("+81") else PRICE_ABROAD

    # --- この 1 時間に送った数
    def count(self, phone):
        return self._recent(self.by_phone.get(phone, []))

    def count_all(self):
        return self._recent(self.times)

    def _recent(self, times):
        return len(times) - bisect_right(times, self.now - HOUR)


def post_code(app, site, phone):
    """「確認コードを送る」ボタン。ログインの前なので、だれでも押せる。app は exercise.py など。"""
    if not re.fullmatch(r"\+[1-9][0-9]{7,14}", phone):
        return 400
    return app.send_code(site, phone)
