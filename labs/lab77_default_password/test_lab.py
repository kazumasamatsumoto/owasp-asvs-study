import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _camera  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
MINE = "hanako-cake-2026"


class TestDefaultPassword(unittest.TestCase):
    def setUp(self):
        self.camera = M.ship("ケーキ屋")

    def test_manual_password_does_not_open(self):  # 説明書のパスワードでは入れない
        status, text = M.open_live(self.camera, _camera.MANUAL)
        self.assertNotEqual(status, 200)
        self.assertNotIn("映像", text)

    def test_initial_password_differs_per_camera(self):  # V6.4.1 1 台ごとに違う
        labels = {M.ship("花屋").label for _ in range(20)}
        self.assertEqual(len(labels), 20)
        self.assertTrue(all(len(x) >= 12 for x in labels))

    def test_initial_password_only_leads_to_setup(self):  # V6.4.1 決めるまで映像は見せない
        self.assertEqual(M.open_live(self.camera, self.camera.label)[0], 403)

    def test_cannot_keep_initial_password(self):  # V6.4.1 そのまま使い続けられない
        label = self.camera.label
        self.assertEqual(M.set_password(self.camera, label, label)[0], 400)
        self.assertNotEqual(M.open_live(self.camera, label)[0], 200)

    def test_short_password_is_refused(self):
        self.assertEqual(M.set_password(self.camera, self.camera.label, "1234")[0], 400)

    def test_owner_can_set_and_open(self):  # 持ち主は、これまでどおり見られる
        self.assertEqual(M.set_password(self.camera, self.camera.label, MINE)[0], 200)
        self.assertEqual(M.open_live(self.camera, MINE), (200, "ケーキ屋の店内の映像"))
        self.assertEqual(M.open_live(self.camera, self.camera.label)[0], 401)

    def test_wrong_old_password_is_refused(self):
        self.assertEqual(M.set_password(self.camera, "chigau-mono", MINE)[0], 401)


if __name__ == "__main__":
    unittest.main()
