"""Lab 117: 答えが書いてある、絵の名前 — 模範解答。"""
import secrets

from _shop import new_word


def new_picture(answers):
    """絵を 1 枚用意して、その名前を返す（名前は、絵のファイル名になる）"""
    name = secrets.token_hex(8)  # ✅ 答えと関係の無い、くじ引きの名前
    answers[name] = new_word()
    return name


def passes(answers, picture, answer):
    """入れた文字が、絵の答えと同じなら True"""
    word = answers.pop(picture, None)  # ✅ 合っていても違っていても、1 回で捨てる
    return word is not None and word == answer
