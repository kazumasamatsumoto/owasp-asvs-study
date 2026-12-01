import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


def try_update(member, form):
    try:
        M.update_profile(member, form)
    except ValueError:
        pass
    return member


class TestMassAssignment(unittest.TestCase):
    def test_normal_edit(self):
        m = M.new_member("たろう", "taro@example.com")
        M.update_profile(m, {"name": "たろう２", "email": "taro2@example.com"})
        self.assertEqual((m["name"], m["email"]), ("たろう２", "taro2@example.com"))

    def test_cannot_become_admin(self):  # V15.3.3
        m = try_update(M.new_member("たろう", "taro@example.com"), {"name": "たろう", "role": "admin"})
        self.assertEqual(m["role"], "member")

    def test_cannot_add_points(self):  # V15.3.3
        m = try_update(M.new_member("たろう", "taro@example.com"), {"points": 999999})
        self.assertEqual(m["points"], 0)

    def test_unknown_field_not_stored(self):
        m = try_update(M.new_member("たろう", "taro@example.com"), {"is_staff": True})
        self.assertNotIn("is_staff", m)

    def test_mixed_form_changes_nothing(self):
        m = try_update(M.new_member("たろう", "taro@example.com"), {"name": "じろう", "role": "admin"})
        self.assertEqual(m["name"], "たろう")


if __name__ == "__main__":
    unittest.main()
