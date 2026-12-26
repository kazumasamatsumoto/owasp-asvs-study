import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _shop import start  # noqa: E402
from answer_check import leaks  # noqa: E402
from client import buy, open_page  # noqa: E402

M = load(__file__)


class TestAnswerInName(unittest.TestCase):
    def setUp(self):
        self.server = start(M)

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()

    def test_human_can_buy(self):  # 絵を読んで入れた人は、これまでどおり買える
        name, _, image = open_page(self.server)
        self.assertTrue(image.startswith(b"\x89PNG"))
        self.assertEqual(buy(self.server, name, self.server.answers[name], "hanako@example.com")[0], 200)

    def test_wrong_answer(self):  # 違う文字と、知らない絵の名前は、断る
        name, _, _ = open_page(self.server)
        self.assertEqual(buy(self.server, name, "?????", "hanako@example.com")[0], 403)
        self.assertEqual(buy(self.server, "nothing", "", "hanako@example.com")[0], 403)

    def test_name_is_not_answer(self):  # V2.4.1 絵の名前を写しても、買えない
        for n in range(20):
            name, _, _ = open_page(self.server)
            self.assertEqual(buy(self.server, name, name, f"taro{n}@example.com")[0], 403)
        self.assertEqual(self.server.sold, [])

    def test_answer_is_not_sent(self):  # V2.4.1 届いたもののどこにも、答えが無い
        name, received, _ = open_page(self.server)
        self.assertEqual(leaks(received, self.server.answers[name]), [])

    def test_one_picture_one_time(self):  # V2.4.1 1 回読んだ絵を、使い回せない
        name, _, _ = open_page(self.server)
        word = self.server.answers[name]
        results = [buy(self.server, name, word, f"taro{n}@example.com")[0] for n in range(5)]
        self.assertEqual(results, [200, 403, 403, 403, 403])

    def test_no_second_guess(self):  # V2.4.1 間違えた絵で、もう一度は試せない
        name, _, _ = open_page(self.server)
        word = self.server.answers[name]
        buy(self.server, name, "?????", "taro@example.com")
        self.assertEqual(buy(self.server, name, word, "taro@example.com")[0], 403)


if __name__ == "__main__":
    unittest.main()
