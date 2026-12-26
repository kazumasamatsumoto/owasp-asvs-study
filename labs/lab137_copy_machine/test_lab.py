import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _school import TEACHERS, Shelf, can_read, exam_season, publish_old  # noqa: E402

M = load(__file__)


class TestCopyMachine(unittest.TestCase):
    def test_teacher_can_read(self):  # コピーした先生は、中身も題も使える
        shelf = Shelf()
        doc = M.copy(shelf, shelf.new("去年", "問題", set(TEACHERS)), "今年")
        self.assertEqual((doc.title, shelf.read("先生", doc)), ("今年", "問題"))

    def test_student_cannot_read_copy(self):  # V8.2.2 先生だけの文書は、コピーしても先生だけ
        shelf = Shelf()
        doc = M.copy(shelf, shelf.new("去年", "問題", set(TEACHERS)), "今年")
        self.assertFalse(can_read(shelf, "生徒", doc))
        self.assertEqual(shelf.listing("生徒"), [])

    def test_open_document_stays_open(self):  # お便りのコピーは、今までどおり全員が読める
        shelf = Shelf()
        self.assertTrue(can_read(shelf, "生徒", M.copy(shelf, shelf.new("お便り 1 月", "遠足"), "お便り 2 月")))

    def test_two_locks(self):  # 去年のテストを生徒に見せても、今年のは開かない（惜しい直し方は、ここで落ちる）
        shelf, exams = exam_season(M)
        publish_old(exams)
        for e in exams:
            self.assertTrue(can_read(shelf, "生徒", e["old"]))
            self.assertFalse(can_read(shelf, "生徒", e["now"]), e["now"].title)


if __name__ == "__main__":
    unittest.main()
