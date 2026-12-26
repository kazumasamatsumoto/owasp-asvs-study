import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _album import FAMILIES, start  # noqa: E402
from _target import load  # noqa: E402
from client import open_links  # noqa: E402
from space_check import bits  # noqa: E402

M = load(__file__)


class TestShortLink(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = start(M)

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()

    def test_friend_can_open(self):  # リンクをもらった人は、これまでどおり開ける
        link = next(iter(self.server.albums))
        [(_, status, album)] = open_links(self.server, [link])
        self.assertEqual((status, album["no"]), (200, 0))

    def test_unknown_link(self):  # 無いリンクは、開けない
        [(_, status, _)] = open_links(self.server, ["nothing"])
        self.assertEqual(status, 404)

    def test_all_links_differ(self):  # 3,000 冊のリンクが、1 つも重ならない
        self.assertEqual(len(self.server.albums), FAMILIES)

    def test_link_is_url_safe(self):  # リンクに、そのまま使える文字だけ
        for link in self.server.albums:
            self.assertRegex(link, r"^[A-Za-z0-9_-]+$")

    def test_scan_finds_nothing(self):  # V11.5.1 番号を順に試しても、だれのアルバムも開かない
        found = [link for link, status, _ in open_links(self.server, (f"{n:05}" for n in range(3000))) if status == 200]
        self.assertEqual(found, [])

    def test_128_bits(self):  # V11.5.1 128 ビット以上の種類がある
        self.assertGreaterEqual(bits(list(self.server.albums)), 128)


if __name__ == "__main__":
    unittest.main()
