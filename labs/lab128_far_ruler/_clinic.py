"""架空の検査センターの「結果を見る」ページ。全部、手元のメモリの中だけで動く。

- 人も電話番号も検査の結果も架空のもの。人数と番号の付け方は、この演習で決めた値。
- 受付番号は 17 けた。日付 8 けた ＋ 会場 5 けた ＋ 順番 4 けた。
"""
DAY, PLACE, COUNT = "20270108", "00170", 240
HANAKO, NEIGHBOR = 123, 124
NAMES = {HANAKO: "山田 花子", NEIGHBOR: "佐藤 一郎"}


def slip(n, short=False):
    """受付の紙に印刷する番号。short は、開発中のテストで使っていた短い番号"""
    return f"{n:04d}" if short else f"{DAY}{PLACE}{n:04d}"


def person(n):
    return {"n": n, "name": NAMES.get(n, f"受診者 {n:03d}"), "tel": f"090-0000-{n:04d}", "result": "再検査が 必要です" if n % 10 == 3 else "異常は ありません"}


class Site:
    """検査センターのサイト。受付番号ごとに、結果を持っている"""

    def __init__(self, app, short=False):
        self.app = app
        self.results = {int(slip(n, short)): person(n) for n in range(1, COUNT + 1)}

    def show(self, text):
        """「結果を見る」を押したとき。無い番号や、読めない番号なら None"""
        try:
            number = self.app.read_number(text)
        except ValueError:
            return None
        return self.results.get(number)
