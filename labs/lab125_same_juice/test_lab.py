import hashlib
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _library import HANAKO, LOANS, PEOPLE, loans, look_up, publish  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestSameJuice(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.rows = loans()
        cls.table = publish(M, cls.rows)

    def test_research_still_works(self):  # 日付と本はそのまま。同じ人の行は同じ印、違う人は違う印
        self.assertEqual([r[1:] for r in self.table], [r[1:] for r in self.rows])
        pairs = {(phone, m) for (phone, _, _), (m, _, _) in zip(self.rows, self.table)}
        self.assertEqual((len(self.table), len(pairs), len({m for _, m in pairs})), (LOANS, PEOPLE, PEOPLE))

    def test_number_is_not_in_the_table(self):  # 電話番号そのものが載っていない
        self.assertFalse(any(phone in m for (phone, _, _), (m, _, _) in zip(self.rows, self.table)))

    def test_hashing_the_number_finds_nothing(self):  # V14.2.6 番号をハッシュにしても、その人の行が見つからない
        for name in ("md5", "sha1", "sha256", "sha512", "sha3_256", "blake2b"):
            self.assertEqual(look_up(self.table, hashlib.new(name, HANAKO.encode()).hexdigest()), [], name)

    def test_knowing_the_code_does_not_help(self):  # コードを知っている人が同じ計算をしても、同じ印にならない
        self.assertEqual(look_up(self.table, load(__file__).mask([HANAKO])[HANAKO]), [])


if __name__ == "__main__":
    unittest.main()
