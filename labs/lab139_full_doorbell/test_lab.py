import sys
import tempfile
import unittest
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _payroll import Log, december  # noqa: E402

M = load(__file__)


class TestFullDoorbell(unittest.TestCase):
    def test_quiet_month_keeps_proof(self):  # V16.3.1 ふつうの月は、ログインと変更の記録が残る
        self.assertEqual(len(december(M, 0)["proof"]), 2)

    def test_flood_keeps_proof(self):  # V16.4.2 無いページを何度開かれても、大事な記録は残る
        self.assertEqual(len(december(M, 5_000)["proof"]), 2)

    def test_ten_times_flood_keeps_proof(self):  # 10 倍開かれても、残る（惜しい直し方は、ここで落ちる）
        self.assertEqual(len(december(M, 50_000)["proof"]), 2)

    def test_page_log_stays_small(self):  # ページの記録で、ディスクをいっぱいにしない
        with tempfile.TemporaryDirectory() as folder:
            log = Log(M, Path(folder))
            for n in range(20_000):
                log.write("page", datetime(2026, 12, 16), f"ページが無い /{n}")
            log.close()
            self.assertLess(sum(p.stat().st_size for p in Path(folder).iterdir()), 2_600_000)


if __name__ == "__main__":
    unittest.main()
