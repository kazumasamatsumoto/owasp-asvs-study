"""ブラウザに届いたものの中に、答えが書いていないかの点検。"""


def leaks(received, word):
    """届いたもの（場所の名前 → 中身）のうち、答えが入っている場所を返す"""
    return [place for place, data in received.items() if word.lower() in data.lower()]
