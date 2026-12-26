"""Lab 132: はさみとテープ — 惜しい直し方。3 秒待ってだめなら、手放して、やり直す。"""
import asyncio


async def transfer(bank, src, dst, yen):
    """src の口座から dst の口座へ送る"""
    while True:
        async with bank.lock[src]:
            await bank.check(src, yen)
            try:
                await asyncio.wait_for(bank.lock[dst].acquire(), 3)
            except TimeoutError:
                bank.retries = getattr(bank, "retries", 0) + 1
                continue  # 手放して、最初から
            try:
                return await bank.move(src, dst, yen)
            finally:
                bank.lock[dst].release()
