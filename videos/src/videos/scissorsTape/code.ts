import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab132_scissors_and_tape/exercise.py',
  start: 4,
  code: `async def transfer(bank, src, dst, yen):
    """src の口座から dst の口座へ送る"""
    async with bank.lock[src]:  # ❌ 出す人の鍵が先
        await bank.check(src, yen)
        async with bank.lock[dst]:  # 受け取る人の鍵が後
            await bank.move(src, dst, yen)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab132_scissors_and_tape/solution.py',
  start: 4,
  code: `async def transfer(bank, src, dst, yen):
    """src の口座から dst の口座へ送る"""
    if src == dst:
        raise ValueError("自分には送れません")
    first, second = sorted([src, dst])  # ✅ 番号の小さい方が先
    async with bank.lock[first]:
        async with bank.lock[second]:
            await bank.check(src, yen)
            await bank.move(src, dst, yen)`,
};
