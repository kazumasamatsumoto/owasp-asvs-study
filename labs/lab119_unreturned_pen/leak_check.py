"""わざとエラーを起こして、接続が返ってくるかを数える点検。"""
import tempfile

from _clinic import make_pool

CASES = {
    "ふつうの予約": ("花子", 2, 10),
    "2 月 30 日": ("花子", 2, 30),
    "日が空のまま": ("花子", 2, None),
    "同じ予約を 2 回": ("花子", 2, 10),
}


def leaks(gate):
    """それぞれの入力を 1 回ずつ送り、返ってこなかった接続の本数を数える"""
    result = {}
    with tempfile.TemporaryDirectory() as folder:
        pool = make_pool(folder)
        connections = list(pool.queue)
        for title, (name, month, day) in CASES.items():
            before = pool.qsize()
            try:
                gate.reserve(pool, {"name": name, "month": month, "day": day})
            except Exception:  # エラーになるのは、かまわない。見るのは本数だけ
                pass
            result[title] = before - pool.qsize()
        for db in connections:
            db.close()
    return result
