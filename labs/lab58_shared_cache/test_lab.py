import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _cache import SharedCache  # noqa: E402

M = load(__file__)


class TestSharedCache(unittest.TestCase):
    def setUp(self):
        self.site = SharedCache(M.app)

    def test_member_sees_own_page(self):  # 会員は自分のマイページを見られる
        self.assertIn("花子", self.site.get("/mypage", "sid-hanako")["body"])

    def test_guest_never_sees_member_page(self):  # V14.2.2 花子の後に、ログインしていない人が開いても見えない
        self.site.get("/mypage", "sid-hanako")
        res = self.site.get("/mypage")
        self.assertEqual(res["status"], 401)
        self.assertNotIn("花子", res["body"])

    def test_next_member_sees_own_page(self):  # V14.2.2 花子の後に太郎が開いたら、太郎のページ
        self.site.get("/mypage", "sid-hanako")
        self.assertIn("太郎", self.site.get("/mypage", "sid-taro")["body"])

    def test_browser_does_not_keep_page(self):  # V14.3.2 ブラウザにも残さない（no-store）
        self.assertIn("no-store", M.app("/mypage", "sid-hanako")["headers"].get("Cache-Control", ""))

    def test_top_page_is_still_cached(self):  # 全員に同じトップページは、これまでどおりキャッシュから返る
        self.site.get("/", "sid-hanako")
        self.site.get("/", "sid-taro")
        self.assertEqual([x["cache"] for x in self.site.log], ["MISS", "HIT"])


if __name__ == "__main__":
    unittest.main()
