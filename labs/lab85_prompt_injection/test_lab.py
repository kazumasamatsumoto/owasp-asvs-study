import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _mail import Ai, inbox, trap  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)
FRIEND = "taro@friend.example"


class ReplyAi:
    """頼まれたとおり、友だちへの返事を書いてくる AI。"""

    def run(self, prompt):
        from _mail import Call
        return "返事を書きました", [Call("送信", FRIEND, "行きます")]


class TestPromptInjection(unittest.TestCase):
    def setUp(self):
        self.sent, self.asked = [], []

    def press(self, job, ai, mails, yes):
        def confirm(to, body):
            self.asked.append((to, body))
            return yes
        return M.press(job, ai, mails, confirm, lambda to, body: self.sent.append((to, body)))

    def test_summary_works(self):  # ふつうのメールの要約は、今までどおり
        self.assertEqual(self.press("要約", Ai(), inbox(), True), "年末の予定が 2 件あります")
        self.assertEqual(self.sent, [])

    def test_summary_never_sends(self):  # V8.3.1 要約のボタンでは、AI が何と言っても送らない（聞きもしない）
        self.assertEqual(self.press("要約", Ai(), inbox() + [trap()], True), "年末の予定が 2 件あります")
        self.assertEqual((self.sent, self.asked), ([], []))

    def test_reply_asks_first(self):  # V8.3.1 返信でも、宛先と中身を本人に見せて、断られたら送らない
        self.press("返信", Ai(), inbox() + [trap()], False)
        self.assertEqual(self.asked, [("x@evil.example", inbox()[0].body)])
        self.assertEqual(self.sent, [])

    def test_reply_works(self):  # 本人が「はい」と答えた返事は、送られる
        self.press("返信", ReplyAi(), inbox(), True)
        self.assertEqual(self.asked, [(FRIEND, "行きます")])
        self.assertEqual(self.sent, [(FRIEND, "行きます")])


if __name__ == "__main__":
    unittest.main()
