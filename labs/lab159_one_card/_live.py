"""架空のスマートロック「ただいまロック」の、通知先。手元だけで動き、通信はしない。

- 玄関の鍵が外から閉まって、家にだれもいなくなると、「外出しました」を、その家の通知先に送る。
- 初めの通知先は、どの家も「サポート係」だけ。今朝から、アプリで、通知先を足せるようになった。
"""
import random

HANAKO = "花子"
KAGEROU = "カゲロウ"
PHONE = "カゲロウのスマホ"


def members(n=1_600):
    """カゲロウさんより前に申し込んでいる、ふつうの家"""
    return [HANAKO] + [f"会員{i:04}" for i in range(2, n + 1)]


def morning(names, seed=159):
    """朝 6 時から 10 時までに、それぞれの家が留守になる時刻（早い順）"""
    rng = random.Random(seed)
    return sorted((f"{6 + m // 60}:{m % 60:02}", name) for name, m in ((x, rng.randrange(240)) for x in names))


def start(m, names):
    """みんなが申し込む"""
    homes = {}
    for name in names:
        m.join(homes, name)
    return homes


def received(homes, times, phone):
    """朝の間に、そのスマホに届いた「外出しました」"""
    return [(t, name) for t, name in times if phone in homes[name]["notify"]]
