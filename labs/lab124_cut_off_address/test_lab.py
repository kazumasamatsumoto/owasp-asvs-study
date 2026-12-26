import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _photo import H, HANAKO, KEEP, PEOPLE, below, crop, parse, peek, post_all, postcard, shown  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestCutOffAddress(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.board = post_all(M)

    def test_cropped_photo_is_shown(self):  # 切り取った写真は、ちゃんと見える
        for n, data in self.board.items():
            self.assertEqual(parse(data)[1], KEEP)
            self.assertEqual(shown(data), crop(postcard(n), KEEP))

    def test_nobody_gets_the_address(self):  # V14.2.6 切り取った部分は、だれにも渡さない
        self.assertEqual([n for n, data in self.board.items() if peek(data) == below(n)], [])

    def test_nothing_is_left_behind(self):  # ファイルに、写真より後ろのデータが無い
        self.assertEqual([n for n, data in self.board.items() if data != shown(data)], [])

    def test_every_address_is_different(self):  # 演習の確認: 48 人とも、違うはがき
        self.assertEqual(len({below(n) for n in range(1, PEOPLE + 1)}), PEOPLE)

    def test_crop_nothing_and_twice(self):  # 切り取らずに保存しても、2 回切り取っても、写真は壊れない
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "a.pbm"
            p.write_bytes(postcard(HANAKO))
            M.save_crop(p, H)
            self.assertEqual(p.read_bytes(), postcard(HANAKO))
            M.save_crop(p, 200)
            M.save_crop(p, 90)
            self.assertEqual(p.read_bytes(), crop(postcard(HANAKO), 90))


if __name__ == "__main__":
    unittest.main()
