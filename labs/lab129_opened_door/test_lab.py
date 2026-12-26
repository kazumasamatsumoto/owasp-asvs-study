import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _camp import COUNT, HANAKO, SITE, Camp  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestOpenedDoor(unittest.TestCase):
    def setUp(self):
        self.camp = Camp(M)
        self.hanako = next(t for t, b in self.camp.bookings.items() if b["n"] == HANAKO)

    def test_sending_mail_cancels_nothing(self):  # V3.5.3 メールの点検がリンクを開いても、予約は残る
        self.camp.send_all()
        self.assertEqual(self.camp.canceled(), [])

    def test_get_and_head_change_nothing(self):  # V3.5.3 だれがどう名乗っても、開いただけでは変わらない
        for method in ("GET", "HEAD", "OPTIONS"):
            self.camp.request(method, f"{SITE}/cancel?t={self.hanako}")
        self.assertEqual(self.camp.canceled(), [])

    def test_person_can_cancel(self):  # 本人は、取り消せる。ほかの人の予約は変わらない
        self.camp.send_all()
        self.assertIn("取り消しました", self.camp.person_cancels(self.hanako))
        self.assertEqual(self.camp.canceled(), [HANAKO])

    def test_wrong_token(self):  # でたらめなリンクでは、何も変わらない
        for method in ("GET", "POST"):
            self.assertIn("使えません", self.camp.request(method, f"{SITE}/cancel?t=xxxx"))
        self.assertEqual(self.camp.canceled(), [])
        self.assertEqual(len(self.camp.bookings), COUNT)


if __name__ == "__main__":
    unittest.main()
