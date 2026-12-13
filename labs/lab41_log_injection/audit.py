"""Lab 41 用の、ログを読む監査の仕組みのまね（編集しない）。

ログのファイルを 1 行ずつ読み、「いつ・誰が・ログインできたか」を数える。
本番では、ログを集めるサービスや、不正を見張る仕組みが同じように 1 行ずつ読む。
"""
import re

LINE = re.compile(r"^(\S+ \S+) login (ok|failed) user=(.*)$")


def read(log: str) -> list:
    """ログを 1 行ずつ読み、(時刻, 結果, 利用者) の並びにする。"""
    events = []
    for line in log.splitlines():
        m = LINE.match(line)
        if m:
            events.append((m.group(1), m.group(2), m.group(3).strip("'")))
    return events


def logins(log: str) -> list:
    """ログインできた利用者を、時刻つきで並べる。"""
    return [f"{t} {u}" for t, r, u in read(log) if r == "ok"]
