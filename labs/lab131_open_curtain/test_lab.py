import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _board import BEFORE, HOMES, SHOP, App, exposed, play  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestOpenCurtain(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.app = play(M)

    def test_new_boards_start_closed(self):  # V8.2.2 選ばずに作ったボードは、知らない人に見えない
        self.assertEqual(len(exposed(self.app.boards[BEFORE:])), 0)

    def test_old_boards_are_closed_too(self):  # V8.2.2 前からあるボードも、選んでいなければ閉じる
        self.assertEqual(len(exposed(self.app.boards[:BEFORE])), 0)
        self.assertEqual(self.app.search("鍵"), [])

    def test_owner_is_told(self):  # 閉じたことを、持ち主に知らせる
        self.assertIn(SHOP, [to for to, _ in self.app.mails])

    def test_members_still_read(self):  # 仲間は、これまでどおり読める
        self.assertEqual(len(self.app.search("鍵", viewer="太郎")), HOMES)

    def test_choice_is_kept(self):  # 自分で選んだ人の設定は、変えない
        app = App()
        for v in ("public", "private"):
            M.create_board(app, "花子", {"title": "お知らせ", "visibility": v})
        M.on_update(app)
        self.assertEqual([b.visibility for b in app.boards], ["public", "private"])


if __name__ == "__main__":
    unittest.main()
