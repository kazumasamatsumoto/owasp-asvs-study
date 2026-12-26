"""Lab 149: 同じ番号の、別の紙 — ここを修正してください。"""


def stop_card(stopped, text):
    """なくしたカードを、止める"""
    stopped.append(int(text))
    return "停止しました"


def can_open(stopped, text):
    """玄関で、カードをかざした"""
    card = int(text)
    for number in stopped:
        if number is card:  # ❌ 「同じ 物か」を 比べている
            return False
    return True
