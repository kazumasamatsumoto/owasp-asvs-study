import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _wallet import LUNCH, SHOP, START, TARO, lunch, pair, unpaid  # noqa: E402

M = load(__file__)


class TestScissorsAndTape(unittest.TestCase):
    def test_opposite_transfers_both_finish(self):  # V15.4.3 送り合っても、待ち合いにならない
        bank = pair(M)
        self.assertTrue(all(e["done"] is not None for e in bank.log), "送金が、終わりません")
        self.assertEqual(bank.held, [])

    def test_everyone_can_pay(self):  # V15.4.3 1 人のせいで、ほかの人が止まらない
        bank = lunch(M)
        self.assertEqual(len(unpaid(bank, "昼ごはん")), 0)
        self.assertEqual(len(unpaid(bank, "帰りのバス")), 0)

    def test_money_is_right(self):  # 金額は、これまでどおり正しい
        bank = pair(M, same=False)
        self.assertEqual(bank.yen, {SHOP: START, TARO: START})
        bank = lunch(M, trouble=False)
        self.assertEqual(bank.yen[SHOP], START + 200 * LUNCH)

    def test_locks_are_kept(self):  # 鍵をなくして直さない（送っている間は、両方の口座に鍵がかかっている）
        seen = []

        def watch(bank):
            move = bank.move

            async def wrapped(src, dst, yen):
                seen.append(bank.lock[src].locked() and bank.lock[dst].locked())
                await move(src, dst, yen)
            return wrapped

        class Watched:
            @staticmethod
            async def transfer(bank, src, dst, yen):
                if "move" not in vars(bank):
                    bank.move = watch(bank)
                await M.transfer(bank, src, dst, yen)

        pair(Watched, same=False)
        self.assertEqual(seen, [True, True])


if __name__ == "__main__":
    unittest.main()
