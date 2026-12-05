import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


def try_merge(user, data) -> None:
    """断られた（ValueError）ときは、何もしなかったものとして続ける。"""
    try:
        M.merge(user, data)
    except ValueError:
        pass


class TestPrototypePollution(unittest.TestCase):
    def tearDown(self):
        if "is_admin" in vars(M.User):  # 汚されたひな形を、次のテストのために戻す
            M.User.is_admin = False

    def test_normal_update(self):
        u = M.User("alice")
        M.merge(u, {"name": "Alice", "prefs": {"theme": "dark"}})
        self.assertEqual((u.name, u.prefs.theme, u.prefs.lang), ("Alice", "dark", "ja"))

    def test_class_pollution(self):  # V15.3.6（ひな形を書き換えさせない）
        alice = M.User("alice")
        mallory = M.User("mallory")
        try_merge(mallory, {"__class__": {"is_admin": True}})
        self.assertFalse(M.can_open_admin(alice))
        self.assertFalse(M.can_open_admin(mallory))
        self.assertFalse(M.can_open_admin(M.User("bob")))

    def test_direct_admin_refused(self):  # V15.3.3（決めた項目だけ）
        mallory = M.User("mallory")
        try_merge(mallory, {"is_admin": True})
        self.assertFalse(M.can_open_admin(mallory))

    def test_nested_dunder_refused(self):
        mallory = M.User("mallory")
        try_merge(mallory, {"prefs": {"__class__": {"theme": "hacked"}}})
        self.assertEqual(M.User("bob").prefs.theme, "light")


if __name__ == "__main__":
    unittest.main()
