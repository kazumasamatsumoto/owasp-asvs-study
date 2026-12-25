"""Lab 98: 全員で 1 つのメモ — 模範解答。"""


async def my_slip(office, cookie):
    name = office.who(cookie)  # ✅ 関数の中の変数。呼ばれるたびに、新しく作られる
    await office.is_open(cookie)
    return office.slip(name)  # ✅ 待っている間に、だれが来ても変わらない
