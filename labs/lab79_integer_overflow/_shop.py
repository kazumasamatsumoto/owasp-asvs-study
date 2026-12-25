"""ポイントをギフト券に換えるお店（お店も会員も架空のもの。通信はせず、手元のメモリの中だけ）。"""


class Shop:
    """会員ごとの、持っているポイントと、渡したギフト券の枚数を持つ。"""

    PRICE = 1000  # 1,000 円分のギフト券 1 枚に要るポイント

    def __init__(self) -> None:
        self.points = {"taro": 800}
        self.gifts = {"taro": 0}

    def hand_over(self, member: str, count: int, total: int) -> None:
        self.points[member] -= total
        self.gifts[member] += count
