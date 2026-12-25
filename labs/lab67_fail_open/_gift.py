"""ギフト券の残高を調べる係（番号も残高も架空のもの）。"""

CARDS = {1001: 5000, 1002: 300}
state = {"down": False}  # True にすると、係が止まった日になる


def balance(number: str) -> int:
    if state["down"]:
        raise ConnectionError("残高の係につながらない")
    # 数字に読めない番号だと、int がエラーを出す
    return CARDS.get(int(number), 0)
