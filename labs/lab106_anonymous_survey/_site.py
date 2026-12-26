"""会社 yuki-works.example の「匿名アンケート」の、結果を見るページ。会社も人も架空のもの。手元だけで動き、外とは通信しない。

- 社員は 40 人（この演習で決めた数）。答えには、部署と年代だけが付いていて、名前は入っていない。
- 質問は「転職を考えていますか？」。結果のページは、チェックを入れた部署と年代の人だけで、人数と「はい」の割合を出す。
- ROSTER は、社員ならだれでも知っていること（その部署に、その年代の人が 1 人しかいない）。アンケートの答えとは別のもの。
"""
from collections import namedtuple

Answer = namedtuple("Answer", "dept age leaving")
DEPTS = ["経理", "営業", "製造", "総務"]
AGES = ["20代", "30代", "40代", "50代"]
TABLE = {  # 部署ごとに、年代の順で（人数, 「はい」の人数）。この演習で決めた値
    "経理": [(3, 1), (1, 1), (2, 0), (2, 1)],
    "営業": [(5, 2), (5, 1), (3, 1), (1, 1)],
    "製造": [(1, 0), (4, 1), (4, 1), (3, 1)],
    "総務": [(1, 1), (2, 0), (2, 1), (1, 0)],
}
ANSWERS = [Answer(d, a, i < yes) for d in DEPTS for a, (n, yes) in zip(AGES, TABLE[d]) for i in range(n)]
ROSTER = {("経理", "30代"): "花子さん", ("営業", "50代"): "次郎さん", ("製造", "20代"): "さくらさん", ("総務", "20代"): "健太さん", ("総務", "50代"): "和子さん"}


def handle(app, depts, ages):
    """結果のページ。返事の番号と、画面に出る数字を返す。app は exercise.py など。"""
    depts, ages = [d for d in DEPTS if d in depts], [a for a in AGES if a in ages]  # 順番をそろえ、知らない値は捨てる
    result = app.show_result(ANSWERS, depts, ages)
    return (403, None) if result is None else (200, result)
