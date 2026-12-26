"""架空の「みなと中学校」の、合格発表のページ。受験番号と、受験票の暗証番号（8 けた）を入れた人に、本人の結果だけを見せるはずのもの。

- 学校も人も架空のもの。手元だけで動き、外とは通信しない。
- 受験生 320 人・合格 120 人は、この演習で決めた値。暗証番号は、演習で毎回同じになるように、種を決めて作っている。
"""
import random

EXAMINEES, PASSED = 320, 120
HANAKO = "0127"


def make_rows():
    rnd = random.Random(112)
    passed = set(rnd.sample([i for i in range(1, EXAMINEES + 1) if i != int(HANAKO)], PASSED - 1)) | {int(HANAKO)}
    return [
        {
            "no": f"{i:04}",
            "name": "花子" if f"{i:04}" == HANAKO else f"受験生 {i:03}",
            "code": f"{rnd.randrange(10**8):08}",
            "result": "合格" if i in passed else "不合格",
        }
        for i in range(1, EXAMINEES + 1)
    ]
