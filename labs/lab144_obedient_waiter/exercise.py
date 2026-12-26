"""Lab 144: 何でも聞く店員 — ここを修正してください。"""


def tap(shop, do, table):
    """席のタブレットから届いた「する事」を、動かす"""
    job = getattr(shop, do, None)  # ❌ 届いた名前の仕事を、何でも探してくる
    if not callable(job):
        return 404, "そのボタンは、ありません"
    return 200, job(table)
