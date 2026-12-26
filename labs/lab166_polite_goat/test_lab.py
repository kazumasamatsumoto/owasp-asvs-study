import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import ACTIONS, HANAKO, KAGEROU, STRANGER, morning, new_account, request  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


class TestPoliteGoat(unittest.TestCase):
    def setUp(self):
        self.account = new_account(HANAKO, 1_200_000, [KAGEROU])

    # この 3 つだけだと、直す前でも通ってしまう
    def test_viewer_can_look(self):
        self.assertEqual(request(m, self.account, KAGEROU, "balance"), 1_200_000)
        self.assertEqual(request(m, self.account, KAGEROU, "history"), [])

    def test_viewer_cannot_send_withdraw_limit_close(self):
        for action, details in [("send", {"yen": 1, "to": KAGEROU}), ("withdraw", {"yen": 1}), ("limit", {"yen": 1}), ("close", {})]:
            with self.assertRaises(PermissionError):
                request(m, self.account, KAGEROU, action, **details)

    def test_owner_can_schedule_and_stranger_cannot_look(self):
        request(m, self.account, HANAKO, "schedule", yen=80_000, to="大家さん")
        self.assertEqual(morning([self.account]), 80_000)
        with self.assertRaises(PermissionError):
            request(m, self.account, STRANGER, "balance")

    # V8.2.1 「見るだけ」の人は、後から足した予約振込も使えない
    def test_viewer_cannot_schedule(self):
        with self.assertRaises(PermissionError):
            request(m, self.account, KAGEROU, "schedule", yen=1_200_000, to=KAGEROU)
        morning([self.account])
        self.assertEqual(self.account.yen, 1_200_000)

    # V2.2.1 これから足す機能も、許すと決めるまでは使えない
    def test_viewer_cannot_use_a_feature_added_later(self):
        with mock.patch.dict(ACTIONS, {"new_feature": lambda account: "動いた"}):
            self.assertEqual(request(m, self.account, HANAKO, "new_feature"), "動いた")
            with self.assertRaises(PermissionError):
                request(m, self.account, KAGEROU, "new_feature")


if __name__ == "__main__":
    unittest.main()
