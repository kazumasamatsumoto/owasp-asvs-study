"""Lab 136: 5 本の指 — 惜しい直し方。数を合わせるために、1 つ目を飛ばす。"""
from datetime import timedelta


def nights(check_in, check_out):
    """この鍵で開く、夜の一覧"""
    count = (check_out - check_in).days + 1
    return [check_in + timedelta(days=i) for i in range(1, count)]
