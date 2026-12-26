"""Lab 132: はさみとテープ — 模範解答。"""


async def transfer(bank, src, dst, yen):
    """src の口座から dst の口座へ送る"""
    if src == dst:
        raise ValueError("自分には送れません")
    first, second = sorted([src, dst])  # ✅ 番号の小さい方が先
    async with bank.lock[first]:
        async with bank.lock[second]:
            await bank.check(src, yen)
            await bank.move(src, dst, yen)
