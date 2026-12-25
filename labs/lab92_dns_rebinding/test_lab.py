import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _home import ALBUM, ALBUM_IP, PHONE, PHOTOS, Home, direct, family, rebinding  # noqa: E402

M = load(__file__)


class TestDnsRebinding(unittest.TestCase):
    def test_family_can_see(self):  # 家族は、名前でも住所でも、今までどおり見られる
        self.assertEqual(family(M.serve)["got"], PHOTOS)
        self.assertEqual(Home(M.serve).fetch(ALBUM_IP, ALBUM_IP)["got"], PHOTOS)

    def test_rebinding_gets_nothing(self):  # 占いのページには、1 枚も渡らない
        self.assertEqual(rebinding(M.serve)["got"], [])

    def test_direct_gets_nothing(self):  # 写真置き場の名前のままなら、ブラウザが渡さない
        self.assertEqual(direct(M.serve)["got"], [])

    def test_similar_names_are_refused(self):  # 含む・前が同じ・後ろが同じ・空・無し も、断る
        for host in ("album.home.arpa.uranai.example", "my-album.home.arpa", "192.168.1.20.uranai.example", "", None):
            with self.subTest(host=host):
                status, body = M.serve({"from": PHONE, "host": host, "path": "/photos"}, PHOTOS)
                self.assertEqual((status, body), (421, []))

    def test_missing_host_is_refused(self):
        self.assertEqual(M.serve({"from": PHONE, "path": "/photos"}, PHOTOS), (421, []))


if __name__ == "__main__":
    unittest.main()
