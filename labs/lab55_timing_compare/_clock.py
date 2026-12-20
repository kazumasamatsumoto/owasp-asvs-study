"""時間の代わりに「比べた文字の数」を数える時計（手元で、毎回同じ結果になるように）。

本物の攻撃は返事の速さをはかるが、速さは毎回ぶれる。ここでは 1 文字比べるたびに 1 進むだけにする。
"""


class Clock:
    def __init__(self):
        self.ticks = 0

    def tick(self):
        self.ticks += 1
