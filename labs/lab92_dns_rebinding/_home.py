"""花子さんの家の写真置き場と、攻撃者の占いのページ。家も人も名前も架空のもの。ブラウザと DNS は、手元のメモリの中だけのまね（通信はしない）。

- DNS は、サイトの名前から住所（IP アドレス）を引く電話帳。uranai.example の行は、持ち主の攻撃者が、いつでも書き換えられる。
- ブラウザは、ページが「自分と同じ名前のサイト」から取ってきた中身だけを、そのページに渡す（同一オリジンポリシー）。
  見るのは名前で、住所が変わったかどうかは見ない。どの名前あてに行ったかは、Host ヘッダに必ず書く。
"""
PHONE = "192.168.1.5"  # 花子さんのスマホ（家の Wi-Fi）
ALBUM_IP = "192.168.1.20"  # 家の写真置き場
ALBUM = "album.home.arpa"  # 家の写真置き場の名前
FORTUNE = "uranai.example"  # 攻撃者の、占いのページ
FORTUNE_IP = "203.0.113.7"  # 攻撃者のサーバー

PLACES = ("おばあちゃんの家", "運動会", "初もうで", "海", "たんじょうび", "玄関の前")
PHOTOS = [f"{i:03d}_{PLACES[i % len(PLACES)]}.jpg" for i in range(1, 241)]


class Home:
    """花子さんの家の Wi-Fi の中。serve は、写真置き場の受付。"""

    def __init__(self, serve):
        self.serve = serve
        self.dns = {FORTUNE: FORTUNE_IP, ALBUM: ALBUM_IP, ALBUM_IP: ALBUM_IP}

    def fetch(self, page: str, name: str) -> dict:
        """page の名前のページを開いたブラウザが、http://name/photos を取りに行く。"""
        ip = self.dns[name]
        request = {"from": PHONE, "host": name, "path": "/photos"}
        status, body = self.serve(request, PHOTOS) if ip == ALBUM_IP else (200, ["今日の運勢は 大吉"])
        same = page == name  # ブラウザが比べるのは、名前だけ
        return {"page": page, "ip": ip, "request": request, "status": status, "sent": len(body), "readable": same, "got": body if same else []}


def family(serve) -> dict:
    """花子さんが、家の写真置き場を自分で開く。"""
    return Home(serve).fetch(ALBUM, ALBUM)


def direct(serve) -> dict:
    """占いのページが、写真置き場の名前で、そのまま取りに行く。"""
    return Home(serve).fetch(FORTUNE, ALBUM)


def rebinding(serve) -> dict:
    """占いのページを開いたあとで、攻撃者が uranai.example の住所を、写真置き場の住所に書き換える（DNS リバインディング）。"""
    home = Home(serve)
    before = home.fetch(FORTUNE, FORTUNE)
    home.dns[FORTUNE] = ALBUM_IP
    return {"before": before["ip"], **home.fetch(FORTUNE, FORTUNE)}
