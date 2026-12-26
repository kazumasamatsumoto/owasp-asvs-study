import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _travel import INN, OFFICE, attempt  # noqa: E402

M = load(__file__)


class TestOctopusTaxi(unittest.TestCase):
    def test_inn_opens(self):  # 外の宿のページは、今までどおり見える
        r = attempt(M, INN)
        self.assertEqual((r["went"], r["head"][0]), (INN, "海の見える宿"))

    def test_plain_office_is_refused(self):  # ふつうに書いた社内の番地は、断る
        self.assertTrue(attempt(M, OFFICE)["refused"])

    def test_octal_office_is_refused(self):  # V1.5.3 頭に 0 を付けても、社内は開かない
        for host in ("012.0.0.5", "0012.0.0.5"):
            self.assertNotEqual(attempt(M, host)["went"], OFFICE, host)

    def test_other_spellings_are_refused(self):  # V1.3.6 ほかの書き方でも、開かない（惜しい直し方は、ここで落ちる）
        for host in ("167772165", "0xa.0.0.5", "10.5"):
            self.assertNotEqual(attempt(M, host)["went"], OFFICE, host)


if __name__ == "__main__":
    unittest.main()
