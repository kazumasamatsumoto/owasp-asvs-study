"""Lab 135: 0 駅先 — 惜しい直し方。「> 0」を消して、返事をそのまま if に入れる。"""


def mark(made_of, food):
    """献立表の印。原材料の文の中に、その食べ物があるか"""
    place = made_of.find(food)
    if place:
        return "あり"
    return "なし"
