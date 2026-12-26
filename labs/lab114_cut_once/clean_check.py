"""「危ない字を消す」関数の点検。消した後に、同じ字ができてしまう入力を探す。"""


def tricks(clean, bad):
    found = []
    for i in range(1, len(bad)):
        text = bad[:i] + bad + bad[i:]  # 危ない字の途中に、同じ字をはさむ
        if bad in clean(text):  # 消した後に、また危ない字がある
            found.append(text)
    return found
