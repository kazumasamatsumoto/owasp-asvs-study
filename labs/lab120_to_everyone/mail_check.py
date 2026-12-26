"""届いたメールの中に、ほかの会員のアドレスが何人分あるかを数える点検。"""


def others_in(raw, owner, members):
    """メール 1 通の、見出しと本文の全部から探す（画面に出ない行も見る）"""
    text = raw.decode()
    return [m for m in members if m != owner and m in text]


def most_seen(boxes, members):
    """いちばん多く見えてしまった人で、何人分か"""
    return max(len(others_in(raw, owner, members)) for owner, mails in boxes.items() for raw in mails)
