"""Lab 117: 答えが書いてある、絵の名前 — ここを修正してください。"""
from _shop import new_word


def new_picture(answers):
    """絵を 1 枚用意して、その名前を返す（名前は、絵のファイル名になる）"""
    word = new_word()
    answers[word] = word  # ❌ 答えを、そのまま絵の名前にしている
    return word


def passes(answers, picture, answer):
    """入れた文字が、絵の答えと同じなら True"""
    return picture in answers and answers[picture] == answer
