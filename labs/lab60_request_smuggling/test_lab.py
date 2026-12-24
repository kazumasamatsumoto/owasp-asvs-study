import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _site import HANAKO, Site, attack, request, review  # noqa: E402

M = load(__file__)


class TestRequestSmuggling(unittest.TestCase):
    def setUp(self):
        self.site = Site(M.read_request)

    def test_normal_requests_work(self):  # ふつうのリクエストは、続けて届いても 1 件ずつ読める
        self.assertEqual(self.site.send(review("good cake"))["reply"], "201 口コミを載せました")
        self.assertEqual(self.site.send(HANAKO)["reply"], "200 花子さんのマイページ")
        self.assertEqual(self.site.reviews, ["good cake"])

    def test_chunked_only_works(self):  # Transfer-Encoding だけなら、これまでどおり読める
        raw = request("POST /review", "Transfer-Encoding: chunked", body="9\r\ntext=good\r\n0\r\n\r\n")
        self.assertEqual(self.site.send(raw)["reply"], "201 口コミを載せました")
        self.assertEqual(self.site.reviews, ["good"])

    def test_two_lengths_are_refused(self):  # V4.2.1 長さの書き方が 2 つあれば断り、残りの文字を次の人に付けない
        for raw in (attack(5 + len(HANAKO)), attack(5 + len(HANAKO)).replace("Transfer-Encoding", "transfer-encoding")):
            with self.subTest(raw=raw):
                res = self.site.send(raw)
                self.assertTrue(res["reply"].startswith("400"))
                self.assertEqual(res["left"], "")

    def test_next_visitor_is_safe(self):  # V4.2.1 次の人のリクエストが、口コミに載らない
        self.site.send(attack(5 + len(HANAKO)))
        self.assertEqual(self.site.send(HANAKO)["reply"], "200 花子さんのマイページ")
        self.assertEqual(self.site.reviews, [])


if __name__ == "__main__":
    unittest.main()
