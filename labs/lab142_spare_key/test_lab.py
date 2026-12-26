import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _club import FUND, Club  # noqa: E402

M = load(__file__)


class TestSpareKey(unittest.TestCase):
    def test_helper_cannot_make_a_stronger_role(self):  # V8.2.1 係は、会計も代表も作れない
        for role in ("treasurer", "owner"):
            club = Club()
            self.assertEqual(M.invite(club, "taro", "taro2", role)[0], 403, role)
            self.assertNotIn("taro2", club.members)
            self.assertEqual(club.fund, FUND)

    def test_treasurer_cannot_make_an_owner(self):  # V8.2.1 会計も、代表は作れない
        self.assertEqual(M.invite(Club(), "hanako", "x", "owner")[0], 403)

    def test_unknown_role_is_refused(self):  # 決まりに無い役は、断る
        club = Club()
        self.assertEqual(M.invite(club, "taro", "x", "super-owner")[0], 403)

    def test_member_cannot_invite(self):
        club = Club()
        club.join("jiro", "member", "sato")
        self.assertEqual(M.invite(club, "jiro", "x", "member")[0], 403)

    def test_normal_invites_still_work(self):  # 手伝う人の招待と、代表の交代は、今までどおり
        club = Club()
        self.assertEqual(M.invite(club, "taro", "jiro", "member")[0], 200)
        self.assertEqual(M.invite(club, "taro", "yuki", "helper")[0], 200)
        self.assertEqual(M.invite(club, "sato", "mari", "owner")[0], 200)
        self.assertEqual(club.role_of("mari"), "owner")


if __name__ == "__main__":
    unittest.main()
