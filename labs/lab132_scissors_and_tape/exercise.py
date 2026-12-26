"""Lab 132: はさみとテープ — ここを修正してください。"""


async def transfer(bank, src, dst, yen):
    """src の口座から dst の口座へ送る"""
    async with bank.lock[src]:  # ❌ 出す人の鍵が先
        await bank.check(src, yen)
        async with bank.lock[dst]:  # 受け取る人の鍵が後
            await bank.move(src, dst, yen)
