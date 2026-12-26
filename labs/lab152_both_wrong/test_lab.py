import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _home import CAMERAS, HANAKO, HANAKO_CAMERA, PASSWORDS, WRONG_NAME, WRONG_PASSWORD  # noqa: E402

M = load(__file__)


class TestBothWrong(unittest.TestCase):
    # この 2 つだけだと、直す前でも通ってしまう
    def test_owner_can_watch(self):
        self.assertTrue(M.can_watch(HANAKO_CAMERA, HANAKO, PASSWORDS[HANAKO]))

    def test_both_wrong_is_refused(self):
        self.assertFalse(M.can_watch(HANAKO_CAMERA, WRONG_NAME, WRONG_PASSWORD))

    # V8.2.2 持ち主だけに見せる：1 つだけ間違えて試す
    def test_right_name_wrong_password(self):
        self.assertFalse(M.can_watch(HANAKO_CAMERA, HANAKO, WRONG_PASSWORD))

    def test_wrong_name_right_password(self):
        self.assertFalse(M.can_watch(HANAKO_CAMERA, WRONG_NAME, PASSWORDS[HANAKO]))

    def test_every_camera(self):
        self.assertEqual([c["no"] for c in CAMERAS if M.can_watch(c, c["owner"], WRONG_PASSWORD)], [])


if __name__ == "__main__":
    unittest.main()
