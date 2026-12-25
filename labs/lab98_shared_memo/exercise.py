"""Lab 98: 全員で 1 つのメモ — ここを修正してください。"""

now = {}  # ❌ 今の人の名前を書くメモ。サイト全体で 1 つだけ


async def my_slip(office, cookie):  # ボーナスの明細のページ
    now["name"] = office.who(cookie)  # Cookie から、ログイン中の人を調べる
    await office.is_open(cookie)  # 公開日を過ぎたか、データベースに聞いて待つ
    return office.slip(now["name"])  # メモの名前の人の、明細を返す
