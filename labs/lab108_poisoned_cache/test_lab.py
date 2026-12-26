import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import KEEP_SECONDS, Cache  # noqa: E402

M = load(__file__)
RIGHT = "https://fuku.example/buy"


class TestPoisonedCache(unittest.TestCase):
    def setUp(self):
        self.cache = Cache(M)

    def button(self, **headers):
        status, hit, body = self.cache.get("/fukubukuro", {"Host": "fuku.example"} | {k.replace("_", "-"): v for k, v in headers.items()})
        self.assertEqual(status, 200)
        return hit, re.search(r'href="([^"]*)"', body)[1]

    def test_normal_page(self):  # ふだんのページ（直す前でも通る）
        self.assertEqual(self.button(), ("MISS", RIGHT))

    def test_still_cached(self):  # 2 人目からは、置いてある返事が返る。10 分たてば聞き直す（直す前でも通る）
        self.button()
        self.assertEqual(self.button(), ("HIT", RIGHT))
        self.cache.now += KEEP_SECONDS
        self.assertEqual(self.button(), ("MISS", RIGHT))

    def test_forwarded_host_does_not_reach_others(self):  # V4.1.3 1 人がヘッダを足しても、次の人のボタンは変わらない
        self.button(X_Forwarded_Host="nise.example")
        self.assertEqual({self.button() for _ in range(300)}, {("HIT", RIGHT)})

    def test_port_does_not_reach_others(self):  # Host の後ろに番号を書かれても、次の人のボタンは変わらない
        self.button(Host="fuku.example:1")
        self.assertEqual(self.button(), ("HIT", RIGHT))

    def test_other_names_are_refused(self):  # 知らない名前あては、入口で断る（直す前でも通る）
        self.assertEqual(self.cache.get("/fukubukuro", {"Host": "nise.example"})[0], 421)
        self.assertEqual(self.button(), ("MISS", RIGHT))


if __name__ == "__main__":
    unittest.main()
