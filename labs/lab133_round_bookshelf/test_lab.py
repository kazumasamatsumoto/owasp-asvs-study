import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _comic import PUBLISHED, visit, sweep  # noqa: E402

M = load(__file__)


class TestRoundBookshelf(unittest.TestCase):
    def test_published_episodes_open(self):  # 出ている話は、これまでどおり読める
        for no in range(1, PUBLISHED + 1):
            self.assertEqual(visit(M, f"/comic/7/{no}")["no"], no)

    def test_future_episode_is_refused(self):  # これまでどおり断る
        self.assertEqual(visit(M, "/comic/7/49")["status"], 403)

    def test_zero_does_not_open_the_last_episode(self):  # V2.2.1 下の端も確かめる
        self.assertEqual(visit(M, "/comic/7/0")["status"], 403)

    def test_no_number_opens_an_unpublished_episode(self):  # V2.2.1 マイナスの番号も、全部断る
        for r in sweep(M):
            self.assertIn(r["status"], (200, 403), r["path"])
            self.assertLessEqual(r["no"] or 0, PUBLISHED, r["path"])
        self.assertEqual(sum(r["status"] == 200 for r in sweep(M)), PUBLISHED)


if __name__ == "__main__":
    unittest.main()
