import sys
import tempfile
import threading
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _box import PRIZES, connect, left, new_box  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestOneDraw(unittest.TestCase):
    def setUp(self):
        self.db = new_box()
        self.addCleanup(self.db.close)

    def test_first_draw(self):  # 1 回目は、今までどおり引ける
        status, prize, _ = M.draw(self.db, "taro", {})
        self.assertEqual(status, 200)
        self.assertIn(prize, PRIZES)
        self.assertEqual(left(self.db), 99)

    def test_second_draw_with_cookie(self):  # もらった Cookie を持って来たら、断る
        _, _, cookies = M.draw(self.db, "taro", {})
        self.assertEqual(M.draw(self.db, "taro", cookies)[0], 403)

    def test_second_draw_without_cookie(self):  # V2.3.2 Cookie を消しても、2 回目は引けない
        results = [M.draw(self.db, "taro", {})[0] for _ in range(100)]
        self.assertEqual(results, [200] + [403] * 99)
        self.assertEqual(left(self.db), 99)

    def test_other_member(self):  # ほかの会員は、そのあとも引ける
        M.draw(self.db, "taro", {})
        self.assertEqual(M.draw(self.db, "hanako", {})[0], 200)

    def test_same_moment(self):  # V2.3.4 同時に押しても、引けるのは 1 回
        with tempfile.TemporaryDirectory() as folder:
            path = str(Path(folder) / "box.db")
            new_box(path).close()
            start = threading.Barrier(8)
            results = []

            def push():
                db = connect(path)
                start.wait()
                results.append(M.draw(db, "taro", {})[0])
                db.close()

            threads = [threading.Thread(target=push) for _ in range(8)]
            for t in threads:
                t.start()
            for t in threads:
                t.join()
        self.assertEqual(sorted(results), [200] + [403] * 7)


if __name__ == "__main__":
    unittest.main()
