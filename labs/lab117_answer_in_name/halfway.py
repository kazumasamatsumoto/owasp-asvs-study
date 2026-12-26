"""Lab 117: 答えが書いてある、絵の名前 — 惜しい直し方（名前だけを変えた）。"""
import secrets

from _shop import new_word


def new_picture(answers):
    """絵を 1 枚用意して、その名前を返す（名前は、絵のファイル名になる）"""
    name = secrets.token_hex(8)
    answers[name] = new_word()
    return name


def passes(answers, picture, answer):
    """入れた文字が、絵の答えと同じなら True"""
    return picture in answers and answers[picture] == answer
