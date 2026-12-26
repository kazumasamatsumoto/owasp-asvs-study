"""架空の「中学校の、共有の本棚アプリ」。全部、手元のメモリの中だけで動く。

- 学校も、先生も、生徒も、テストの問題も、この演習で決めたもの。
- 見てよい人を決めずに作った文書は、学校の全員が見られる（お便りや時間割を置くための決まり）。
"""
import random
from dataclasses import dataclass

EVERYONE = {"先生", "生徒"}
TEACHERS = {"先生"}
STUDENTS = 360
SUBJECTS = ["国語", "数学", "英語", "理科", "社会", "音楽", "美術", "技術家庭"]
GRADES = [1, 2, 3]


@dataclass(eq=False)
class Doc:
    title: str
    body: str
    viewers: set


class Shelf:
    def __init__(self):
        self.docs = []

    def new(self, title, body, viewers=None):
        doc = Doc(title, body, set(EVERYONE) if viewers is None else viewers)
        self.docs.append(doc)
        return doc

    def read(self, group, doc):
        """文書を開く。見てよい人でなければ PermissionError"""
        if group not in doc.viewers:
            raise PermissionError("見る権限がありません")
        return doc.body

    def listing(self, group):
        """その人の画面に並ぶ、文書の一覧"""
        return [d for d in self.docs if group in d.viewers]


def can_read(shelf, group, doc):
    try:
        shelf.read(group, doc)
        return True
    except PermissionError:
        return False


def exam_season(target):
    """期末テストの準備。24 本のうち、去年のものをコピーして作る先生と、新しく作る先生がいる（種を固定した乱数）"""
    rnd = random.Random(137)
    shelf, exams = Shelf(), []
    for grade in GRADES:
        for subject in SUBJECTS:
            name = f"{grade} 年 {subject}"
            old = shelf.new(f"去年の 期末テスト {name}", f"去年の {name} の問題", set(TEACHERS))
            copied = name == "2 年 数学" or rnd.random() < 0.7
            if copied:
                now = target.copy(shelf, old, f"今年の 期末テスト {name}")
                now.body = f"今年の {name} の問題"  # コピーしてから、問題を書きかえる
            else:
                now = shelf.new(f"今年の 期末テスト {name}", f"今年の {name} の問題", set(TEACHERS))
            exams.append({"grade": grade, "subject": subject, "copied": copied, "old": old, "now": now})
    return shelf, exams


def publish_old(exams):
    """勉強用に、去年のテストだけを、生徒にも見せる"""
    for e in exams:
        e["old"].viewers.add("生徒")
