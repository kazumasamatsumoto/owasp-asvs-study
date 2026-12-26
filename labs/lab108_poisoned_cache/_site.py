"""福袋のお店 fuku.example のページと、その前に置いた共有キャッシュ（CDN のまね）。お店も人も架空のもの。手元だけで動き、外とは通信しない。

- 共有キャッシュは、一度もらった返事を 10 分置いておき、同じページを開いた人には、お店に聞かずに同じものを返す。
- 「同じページか」は、お店の名前と URL の道だけで見分ける。ほかのヘッダと、名前の後ろのポート番号は見ない（そのまま、お店には渡す）。
- 知らない名前のサイトあてに来たものは、421 で断る。
- 時計（cache.now、秒）は、テストと記録のスクリプトが進める。「10 分」は、この演習で決めた値。
"""
from html import escape

HOST = "fuku.example"
KEEP_SECONDS = 10 * 60


def page(app, headers):
    """福袋のページ。「買う」ボタンの行き先は app.buy_url が決める。app は exercise.py など。"""
    return f'<h1>元日の福袋</h1><p>10,000 円</p><a href="{escape(app.buy_url(headers))}">買う</a>'


class Cache:
    def __init__(self, app):
        self.app, self.now, self.shelf = app, 0, {}

    def get(self, path, headers):
        name = headers["Host"].split(":")[0].lower()
        if name != HOST:
            return 421, "-", ""
        key = (name, path)  # 同じページか。ほかのヘッダは見ない
        if key in self.shelf and self.now < self.shelf[key][0]:
            return 200, "HIT", self.shelf[key][1]  # 置いてある返事
        body = page(self.app, headers)  # お店に聞く
        self.shelf[key] = (self.now + KEEP_SECONDS, body)
        return 200, "MISS", body
