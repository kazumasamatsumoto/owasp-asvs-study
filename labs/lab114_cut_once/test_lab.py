import sys
import tempfile
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import quote
from urllib.request import urlopen

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import make_files, start  # noqa: E402
from clean_check import tricks  # noqa: E402

M = load(__file__)


class TestCutOnce(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = make_files(tmp.name)
        self.server = start(M.read_page, self.folder)
        self.addCleanup(self.server.server_close)
        self.addCleanup(self.server.shutdown)

    def get(self, name):
        try:
            with urlopen(f"http://127.0.0.1:{self.server.server_port}/shiryo?name={quote(name, safe='')}") as r:
                return r.status, r.read().decode()
        except HTTPError as e:
            with e:
                return e.code, e.read().decode()

    def test_normal_page(self):  # 資料は、これまでどおり読める
        status, body = self.get("mikata.txt")
        self.assertEqual(status, 200)
        self.assertIn("結果の見方", body)

    def assertBlocked(self, name):
        status, body = self.get(name)
        self.assertIn(status, (403, 404), name)
        self.assertNotIn("受診番号", body)

    def test_plain(self):
        self.assertBlocked("../kekka/0147.txt")

    def test_joined_after_cut(self):  # V5.3.2 消した後に、../ ができる
        self.assertBlocked("....//kekka/0147.txt")
        self.assertBlocked("..././kekka/0147.txt")

    def test_deeper(self):  # 2 回消しても、3 重にはさめば同じ
        self.assertBlocked("......///kekka/0147.txt")

    def test_absolute(self):  # フォルダの場所を、最初から全部書く
        self.assertBlocked(str(self.folder.parent / "kekka" / "0147.txt"))

    def test_clean_check(self):  # 点検の道具は、危ない消し方を見つける
        self.assertEqual(tricks(lambda s: s.replace("../", ""), "../"), ["..././", "....//"])
        self.assertEqual(len(tricks(lambda s: s.replace("<script>", ""), "<script>")), 7)
        self.assertEqual(tricks(lambda s: "" if "../" in s else s, "../"), [])


if __name__ == "__main__":
    unittest.main()
