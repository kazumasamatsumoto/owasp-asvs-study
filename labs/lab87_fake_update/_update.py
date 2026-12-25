"""年賀状ソフト「はがき屋」の、自動更新のまわりの部品。ソフトもサーバーも架空のもの。通信はせず、メモリの中だけで動く。

署名は RSA 2048・SHA-256（PKCS #1 v1.5）。作者の秘密の鍵は、署名を作ったあとに捨てた。この Lab には、確かめるための公開の鍵だけがある。
本物のソフトでは、verify のような計算を自分で書かず、実績のあるライブラリや OS の機能を使うこと。
"""
import base64
import hashlib
import json

# 作者の公開の鍵。ソフトを初めて入れたときから、ソフトの中に入っている
AUTHOR_KEY = int((
    "a2e397628181b9ce0064780737e6a240f3426f6d962efd99dee145c48685bd582bd1144ed17a44bb1153f689a44d9afa740b"
    "5201f6531dd2299f1aa0e754a98a4fe06ad75ef1adb3f20cb23ea14ddb88c7cd34dbe689987b84b0ec01a96ca2378ffe5406"
    "58b956f30efe72f998d6226989cb006a71b20de5c2aed7aced62ac87f4cb4f9803d1b96fd6855a39a034b6fe4d4ebb16e832"
    "4dd3851d035fd2bca340e7bdeeeb4c56117d0032785a419215f5c0143cee85e8570f3ea4b577d4d56d2e2ca71319b313a8bd"
    "15ac3ae8b79e9917407dc297da898028cae53605bfec69619289c8cca4b687797f5b06ee340a8f451f6f299257a4e03f3779"
    "33b550265db9"
), 16)

OLD = '{"app": "はがき屋", "version": "1.9", "adds": "干支の絵"}'.encode()  # 前に配った、本物の古い版
REAL = '{"app": "はがき屋", "version": "2.1", "adds": "新しい年賀状の絵"}'.encode()  # 作者が出した、本物の新しい版
FAKE = '{"app": "はがき屋", "version": "2.1", "adds": "新しい年賀状の絵", "sends": "保存したパスワード"}'.encode()  # 攻撃者が作った、偽物

OLD_SIGN = (
    "J12mZNhUQQc09smWM5OGT6SqaCbWL3HybEGwguMCD2O1BjgyJUTC3bcnlf37XhLbwSRxdtf/pKCC4oJoPGhHMYxbsT0WC8SigPZb"
    "WA6GsAkNpVvc93v3Re0q2uWghELLuz59uF7c3uZr0ZwmyKU+ym/w71hLX0BRnPQ471J7Jn7Il67yEe7dZOxQOP0NeXa2vuJsn8P8"
    "a6cnJxnVS2HYQOcspWGtgiASz7mFLUn38BEOuC07B5WL2uOG99tWb7h0znI3OVKGoWMZ156R8J1OexR2DneSHWj8N98zfu+/2p5y"
    "P1vRuA/52e6RpbXQN3HdQ76wnXTNs9Ahfli73Lnj1A=="
)
REAL_SIGN = (
    "XIt+q7wpBcChYO1IyYLCAxfCcA+Skrb8qTMme46wZ6xJidZd4rO9SKnzld5wKSJDybt4xMbynt49sBptLds5Hzv8XSOZDl1g3Ci8"
    "wUYg2SNxqNuORwhj/rRn4qx3VJE4fq3FkEnBdKTSUfEvSEEPUlnvdK+ArWBKxtjR/f7voLTnR9xRnbD7hJskmYpd7iYrdZA+FxKI"
    "GSLsppD+hxZjzxnfoV2OCc7eNT8rBYyYUjuCntrq99/w/mCnVsFgbVBibs+X3WNkONc3R8/pLRYjI0PY0NoiBV3cIhU6MJvBygri"
    "CWf13oMBtvpmNw1RbR1NRSrPX3a6VJWui5dyaVj4tQ=="
)
THIEF_SIGN = (
    "JCVBeD50BhkzCPKFkvOQ1SzUPukW7vNmM8OvfMSDZHlQrzMH2F45bUVX5viKeBoL+u86yAmhdiDooQqCet4ZUZreg8Y/emq7M0Bh"
    "h+cSH4iq0BDBkHvvEzyMoQQrvR79PpufoPto4pZtFTI7NVuN08BScBptIYLFz7IKOX8WZJdFVG/G5HwiiGdVeiolsw9aqoG/orDt"
    "BO0/rvaM2Iq5qeV5jqyYeTEvgH54ITCdl3a9DGyWVUGhaZObizyzL6+qWbEn4arWSg/9IgpBSTzT50j94cdzKc4TkPD043Y52u2u"
    "bYjjIMv8+9EaoyquFGH10Vc8RhZCYZmRHjvGhcs6SA=="
)  # 攻撃者が、自分の鍵で付けた署名


def verify(key: int, data: bytes, sign: str) -> bool:
    """data に付いた署名 sign が、key の持ち主のものなら True。"""
    try:
        raw = base64.b64decode(sign, validate=True)
    except ValueError:
        return False
    if len(raw) != 256 or int.from_bytes(raw, "big") >= key:
        return False
    head = bytes.fromhex("3031300d060960864801650304020105000420")  # 「SHA-256 です」という印
    want = b"\x00\x01" + b"\xff" * 202 + b"\x00" + head + hashlib.sha256(data).digest()
    return pow(int.from_bytes(raw, "big"), 65537, key).to_bytes(256, "big") == want


def newer(a: str, b: str) -> bool:
    """版 a が、版 b より新しければ True。"""
    return [int(x) for x in a.split(".")] > [int(x) for x in b.split(".")]


class Server:
    """更新サーバー。乗っ取られると、案内（latest）も、渡すファイルも、攻撃者の思いどおりになる。"""

    def __init__(self, version: str = "2.1", data: bytes = REAL, sign: str = REAL_SIGN):
        self.info = {"version": version, "url": "https://hagaki.example/update", "sha256": hashlib.sha256(data).hexdigest(), "sign": sign}
        self.data = data

    def latest(self) -> dict:
        return dict(self.info)

    def download(self, url: str) -> bytes:
        return self.data


class PC:
    """花子さんのパソコン。run は、インストーラーを動かしたことにする（本物のプログラムは動かさない）。"""

    def __init__(self, version: str = "2.0"):
        self.version, self.passwords, self.leaked = version, 32, 0

    def run(self, data: bytes) -> str:
        app = json.loads(data)
        self.version = app["version"]
        if "sends" in app:
            self.leaked = self.passwords
        return f"{self.version} に更新しました"
