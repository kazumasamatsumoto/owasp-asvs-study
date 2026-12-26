import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import OWNER_SID, Salon  # noqa: E402

M = load(__file__)


class TestKeepsGoing(unittest.TestCase):
    def test_owner_can_cancel(self):  # 店長は、取り消せる（直す前でも通る）
        salon = Salon(M)
        r = salon.handle("POST", "/admin/cancel-all", f"sid={OWNER_SID}")
        self.assertEqual((r.status, len(salon.bookings)), (200, 0))

    def test_stranger_is_refused(self):  # ログインしていない人は、断られる（返事だけを見ているので、直す前でも通ってしまう）
        r = Salon(M).handle("POST", "/admin/cancel-all")
        self.assertIn(r.status, (303, 401, 403))
        self.assertEqual(r.body, "")

    def test_nothing_changes_when_refused(self):  # V8.2.1 断ったら、予約は 1 件も変わらない
        salon = Salon(M)
        before = list(salon.bookings)
        salon.handle("POST", "/admin/cancel-all")
        self.assertEqual(salon.bookings, before)

    def test_wrong_cookie(self):  # でたらめな Cookie でも、同じ
        salon = Salon(M)
        salon.handle("POST", "/admin/cancel-all", "sid=guess")
        self.assertEqual(len(salon.bookings), 48)


if __name__ == "__main__":
    unittest.main()
