import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _proxy import direct, forward  # noqa: E402

M = load(__file__)
STAFF = "198.51.100.7"  # 社内の人
OUTSIDE = "203.0.113.50"  # 社外の人


class TestForwardedIp(unittest.TestCase):
    def test_staff_can_open(self):  # 社内から（プロキシ経由）は開ける
        self.assertEqual(M.admin_page(forward(STAFF, {}))[0], 200)

    def test_outside_is_blocked(self):  # 社外からは開けない
        self.assertEqual(M.admin_page(forward(OUTSIDE, {}))[0], 403)

    def test_forged_header_is_ignored(self):  # V4.1.3 来た人が書いた X-Forwarded-For は信じない
        req = forward(OUTSIDE, {"X-Forwarded-For": STAFF})
        self.assertEqual(M.client_ip(req), OUTSIDE)
        self.assertEqual(M.admin_page(req)[0], 403)

    def test_direct_with_header_is_ignored(self):  # V4.1.3 プロキシを通らずに来たら、ヘッダは見ない
        req = direct(OUTSIDE, {"X-Forwarded-For": STAFF})
        self.assertEqual(M.client_ip(req), OUTSIDE)
        self.assertEqual(M.admin_page(req)[0], 403)

    def test_staff_with_junk_header_still_works(self):  # 社内の人が余計なヘッダを付けても、本当の IP で判断する
        req = forward(STAFF, {"X-Forwarded-For": "192.0.2.99"})
        self.assertEqual(M.client_ip(req), STAFF)
        self.assertEqual(M.admin_page(req)[0], 200)


if __name__ == "__main__":
    unittest.main()
