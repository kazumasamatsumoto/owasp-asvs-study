"""トークアプリの外側の部品。お店もサイトも架空のもの（.example は、だれも使えない練習用の名前）。通信はしない。"""
from urllib.parse import urlsplit

SHOP = "https://osechi.example/pay"  # いつもの、おせちのお店
ONE = "https://\u043esechi.example/pay"  # 1 文字目だけ、ロシア語などで使うキリル文字の о
ALL = "https://\u043e\u0455\u0435\u0441\u04bb\u0456.example/pay"  # 6 文字ぜんぶ、キリル文字
WAGASHI = "https://おせち.example/"  # 日本語の名前の、ふつうのお店


class Browser:
    """押されたリンクを開く。機械は、見た目ではなく、文字の番号で行き先を決める。"""

    def __init__(self):
        self.cards = {"いつものお店": 0, "そっくりな偽物": 0, "日本語の名前のお店": 0}

    def visit(self, url: str) -> str:
        """花子さんは、開いたサイトでカード番号を入れる。着いた先に 1 件たまる。"""
        host = urlsplit(url).hostname.encode("idna").decode()
        site = {"osechi.example": "いつものお店", "xn--t8j8as.example": "日本語の名前のお店"}.get(host, "そっくりな偽物")
        self.cards[site] += 1
        return site
