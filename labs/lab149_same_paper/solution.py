"""Lab 149: 同じ番号の、別の紙 — 模範解答。"""


def stop_card(stopped, text):
    """なくしたカードを、止める"""
    stopped.append(int(text))
    return "停止しました"


def can_open(stopped, text):
    """玄関で、カードをかざした"""
    card = int(text)
    for number in stopped:
        if number == card:  # ✅ 「同じ 番号か」を 比べる
            return False
    return True
