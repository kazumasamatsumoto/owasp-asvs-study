"""架空の「まんがアプリ」。全部、手元のメモリの中だけで動く。

- 作品も登場人物も、話の数も、この演習で決めたもの。
- 60 話ぶんが、もう入っている。毎週 1 話ずつ出していて、今は 48 話まで。最終回は 12 週間先。
"""
TITLE = "時計塔の探偵"
TOTAL, PUBLISHED = 60, 48
CULPRIT = "犯人は、時計屋のおじいさん"


class NotYet(Exception):
    """まだ読めない話"""


class Comic:
    def __init__(self):
        self.title = TITLE
        self.published = PUBLISHED
        self.episodes = [{"no": n, "text": f"第 {n} 話の本文"} for n in range(1, TOTAL + 1)]
        self.episodes[-1]["text"] = CULPRIT


def visit(target, path):
    """/comic/7/48 のような URL を開く。最後の数字が、何話か"""
    no = int(path.rsplit("/", 1)[1])
    try:
        page = target.read(Comic(), no)
    except NotYet:
        return {"path": path, "status": 403, "no": None, "text": "この話は、読めません"}
    except IndexError:
        return {"path": path, "status": 500, "no": None, "text": "エラーが起きました"}
    return {"path": path, "status": 200, "no": page["no"], "text": page["text"]}


def sweep(target, low=-70, high=70):
    """low から high までの番号を、全部 1 回ずつ開いてみる"""
    return [visit(target, f"/comic/7/{no}") for no in range(low, high + 1)]
