"""Lab 135: 0 駅先 — 模範解答。"""


def mark(made_of, food):
    """献立表の印。原材料の文の中に、その食べ物があるか"""
    if food in made_of:  # ✅ 場所ではなく、「あるか、無いか」を聞く
        return "あり"
    return "なし"
