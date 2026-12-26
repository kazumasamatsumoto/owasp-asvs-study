import json
import sys
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _bank import open_bank, start  # noqa: E402
from unread_check import unread  # noqa: E402

M = load(__file__)


class TestUnreadReply(unittest.TestCase):
    def setUp(self):
        self.bank = open_bank()
        self.total = self.sum()
        self.server = start(M.send, self.bank)
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def sum(self):
        return sum(a.balance for a in self.bank.values())

    def send(self, source, target, yen):
        data = urlencode({"from": source, "to": target, "yen": yen}).encode()
        try:
            with urlopen(f"http://127.0.0.1:{self.server.server_port}/send", data) as r:
                return r.status, json.load(r)["message"]
        except HTTPError as e:
            with e:
                return e.code, json.load(e)["message"]

    def test_normal(self):  # 残高があれば、これまでどおり送れる
        self.bank["太郎の普通"].balance = 5000
        self.assertEqual(self.send("太郎の普通", "お店", 3000), (200, "送りました"))
        self.assertEqual(self.bank["太郎の普通"].balance, 2000)
        self.assertEqual(self.bank["お店"].balance, 3_003_000)
        self.assertEqual(self.send("太郎の普通", "お店", 2000)[0], 200)  # ちょうど全部も送れる

    def test_empty_account(self):  # V16.5.3 引き出しに失敗したら、入れない
        status, _ = self.send("太郎の普通", "太郎の貯金", 1_000_000)
        self.assertNotEqual(status, 200)
        self.assertEqual(self.bank["太郎の貯金"].balance, 0)

    def test_total_never_changes(self):  # V2.3.3 全部できるか、何もしないか。銀行全体のお金は増えない
        self.bank["太郎の普通"].balance = 5000
        for yen in (5001, 0, -1000, 1_000_000):
            self.assertNotEqual(self.send("太郎の普通", "太郎の貯金", yen)[0], 200, yen)
            self.assertEqual(self.sum(), self.total + 5000, yen)

    def test_unread_check(self):  # 点検の道具は、返事を捨てた行を見つける
        self.assertEqual(unread("withdraw(a, 1)\nx = withdraw(a, 1)\n", {"withdraw"}), [1])
        self.assertEqual(unread("if withdraw(a, 1):\n    deposit(b, 1)\n", {"withdraw"}), [])


if __name__ == "__main__":
    unittest.main()
