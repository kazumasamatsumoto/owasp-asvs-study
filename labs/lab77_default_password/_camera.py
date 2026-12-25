"""お店に置くネットワークカメラ（お店もカメラも架空のもの。通信はせず、文字を渡すだけ）。"""
import hmac

MANUAL = "admin1234"  # 説明書に載っている、買ったときのパスワード


class Camera:
    """カメラ 1 台。shop は置いてあるお店、initial は「まだ買ったときのパスワードのまま」の印。"""

    def __init__(self, shop: str, password: str) -> None:
        self.shop = shop
        self.label = password  # 買ったときのパスワード（本体の裏のシールに印刷する）
        self.password = password
        self.initial = True

    def check(self, password: str) -> bool:
        return hmac.compare_digest(self.password.encode(), password.encode())

    def change(self, password: str) -> None:
        self.password = password
        self.initial = False

    def live(self) -> str:
        return f"{self.shop}の店内の映像"
