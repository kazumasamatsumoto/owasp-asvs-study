"""Lab 135: 0 駅先 — ここを修正してください。"""


def mark(made_of, food):
    """献立表の印。原材料の文の中に、その食べ物があるか"""
    place = made_of.find(food)
    if place > 0:  # ❌ 0 は「無い」ではなく、「いちばん前にある」
        return "あり"
    return "なし"
