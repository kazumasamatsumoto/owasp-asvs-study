"""架空の「学校の連絡板」。全部、手元のメモリの中だけで動く。

- 学校も、書き込みも、人数も、この演習で決めたもの。
- 1 つのページに、全部の書き込みと、その返信が出る。返信には、また返信できる。
"""
NOTICE = "雨のため、運動会は来週に延期します"
FAMILIES = 320
WORDS = ["りんご", "ごりら", "らっこ", "こあら", "らくだ", "だるま", "まり"]  # 「まり」の次は「りんご」に戻る


class Board:
    def __init__(self):
        self.posts, self.children, self.tops = [], {}, []

    def write(self, who, text, to=None):
        """書き込む。to を渡すと、その書き込みへの返信になる"""
        post = {"id": len(self.posts), "who": who, "text": text}
        self.posts.append(post)
        (self.tops if to is None else self.children.setdefault(to["id"], [])).append(post)
        return post

    def replies(self, post):
        return self.children.get(post["id"], [])


def make_board(shiritori=0):
    """学校のお知らせと、しりとりが shiritori 回 続いた連絡板"""
    b = Board()
    n = b.write("学校", NOTICE)
    b.write("保護者", "わかりました", to=n)
    last = b.write("太郎", "しりとりしよう。しりとり")
    for i in range(shiritori):
        last = b.write("花子" if i % 2 == 0 else "太郎", WORDS[i % len(WORDS)], to=last)
    return b


def open_page(target, board):
    """連絡板のページを開く。1 つでも出せない書き込みがあると、ページごと 500 になる"""
    try:
        rows = [row for top in board.tops for row in target.draw(board, top)]
    except RecursionError as e:
        return {"status": 500, "rows": [], "error": type(e).__name__}
    return {"status": 200, "rows": rows, "error": None}
