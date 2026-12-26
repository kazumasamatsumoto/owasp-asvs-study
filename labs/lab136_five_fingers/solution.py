"""Lab 136: 5 本の指 — 模範解答。"""
from datetime import timedelta


def nights(check_in, check_out):
    """この鍵で開く、夜の一覧"""
    count = (check_out - check_in).days  # ✅ 夜は、日と日のすき間
    return [check_in + timedelta(days=i) for i in range(count)]
