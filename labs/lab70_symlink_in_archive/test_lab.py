import sys
import tarfile
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
LINK = "../../secret/pay.key"


class TestSymlinkInArchive(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder, self.key = _shop.open_shop(Path(tmp.name))

    def test_photos_are_received(self):  # ふつうの写真は、これまでどおり受け取って見せる
        code, _ = M.receive(_shop.pack(("cake1.jpg", _shop.PHOTO), ("cake2.jpg", _shop.PHOTO)), self.folder)
        self.assertEqual(code, 200)
        for name in ("cake1.jpg", "cake2.jpg"):
            self.assertEqual(_shop.show(self.folder, name), (200, _shop.PHOTO))

    def test_bad_names_are_refused(self):
        for name in ("../cake.jpg", "/tmp/cake.jpg", "memo.txt"):
            with self.subTest(name=name):
                self.assertEqual(M.receive(_shop.pack((name, _shop.PHOTO)), self.folder)[0], 400)

    def test_symlink_is_refused(self):  # V5.2.5 リンクが 1 つでもあれば断り、何も置かない
        for target in (LINK, str(self.key), "cake1.jpg"):
            with self.subTest(target=target):
                data = _shop.pack(("cake1.jpg", _shop.PHOTO), ("cake2.jpg", target))
                self.assertEqual(M.receive(data, self.folder)[0], 400)
                self.assertEqual(list(self.folder.iterdir()), [])

    def test_hard_link_is_refused(self):
        data = _shop.pack(("cake1.jpg", _shop.PHOTO), ("cake2.jpg", "cake1.jpg"), kind=tarfile.LNKTYPE)
        self.assertEqual(M.receive(data, self.folder)[0], 400)

    def test_key_is_not_overwritten(self):  # リンクのあとに、同じ名前のファイルが続くとき
        M.receive(_shop.pack(("cake.jpg", LINK), ("cake.jpg", _shop.PHOTO)), self.folder)
        self.assertEqual(self.key.read_bytes(), _shop.PAY_KEY)


if __name__ == "__main__":
    unittest.main()
