"""売り場の画面を開く・買うを、プログラムから行う部品（テストと記録で使う。手元の売り場だけに向ける）。"""
import json
import re
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen


def open_page(server):
    """買う画面を開いて、届いたものと、絵の名前を返す"""
    base = f"http://127.0.0.1:{server.server_port}"
    with urlopen(base + "/") as r:
        html, headers = r.read().decode(), str(r.headers)
    src = re.search(r'src="([^"]+)"', html)[1]
    with urlopen(base + src) as r:
        image, image_headers = r.read(), str(r.headers)
    name = src.split("/")[-1].removesuffix(".png")
    received = {"ページ": html, "ページのヘッダ": headers, "絵のURL": src, "絵のヘッダ": image_headers, "絵の中身": image.decode("latin-1")}
    return name, received, image


def buy(server, picture, answer, email):
    """「買う」を押す。返すのは（番号, お店の返事）"""
    data = urlencode({"picture": picture, "answer": answer, "email": email}).encode()
    try:
        with urlopen(f"http://127.0.0.1:{server.server_port}/buy", data) as r:
            return r.status, json.load(r)["message"]
    except HTTPError as e:
        with e:
            return e.code, json.load(e)["message"]
