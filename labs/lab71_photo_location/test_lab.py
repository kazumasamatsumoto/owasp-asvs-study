import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
import _shop  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestPhotoLocation(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        self.page = self.folder / "review.jpg"

    def test_photo_is_posted(self):  # メモの無い写真は、これまでどおり載る
        self.assertEqual(M.post_photo(_shop.CAKE, self.folder)[0], 200)
        self.assertEqual(self.page.read_bytes(), _shop.CAKE)

    def test_not_a_photo_is_refused(self):
        self.assertEqual(M.post_photo(b"hello", self.folder)[0], 400)
        self.assertFalse(self.page.exists())

    def test_place_is_removed(self):  # V14.2.8 場所・日時・機種は消え、絵はそのまま
        self.assertEqual(M.post_photo(_shop.phone_photo(), self.folder)[0], 200)
        self.assertEqual(_shop.read_memo(self.page.read_bytes()), {})
        self.assertEqual(self.page.read_bytes(), _shop.CAKE)

    def test_comment_is_removed(self):  # Exif だけを消しても、コメントの欄が残る
        M.post_photo(_shop.phone_photo(comment="花子の家の台所で撮影"), self.folder)
        self.assertNotIn("花子".encode(), self.page.read_bytes())

    def test_bytes_after_the_picture_are_removed(self):  # 絵の終わりより後ろに付いたもの
        M.post_photo(_shop.CAKE + "花子の家".encode(), self.folder)
        self.assertEqual(self.page.read_bytes(), _shop.CAKE)

    def test_broken_photo_is_refused(self):  # 途中で切れた写真は載せない
        for cut in (3, 40, len(_shop.CAKE) - 2):
            with self.subTest(cut=cut):
                self.assertEqual(M.post_photo(_shop.CAKE[:cut], self.folder)[0], 400)
                self.assertFalse(self.page.exists())


if __name__ == "__main__":
    unittest.main()
