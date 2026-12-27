import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import ROOMS, Refused  # noqa: E402
from _target import load  # noqa: E402


class TestHedgehogGate(unittest.TestCase):
    def setUp(self):
        self.m = load(__file__)
        self.one, self.two = self.m.Door("1 号館"), self.m.Door("2 号館")

    def assertClosed(self, message, question, reply):
        try:
            self.one.open_all(question, reply)
        except Refused:
            self.assertEqual(self.one.log, [])
            return
        self.fail(message)

    def ask_door(self, helper, question):
        """扉に答えを聞く。答えない扉でもよい"""
        try:
            return helper.prove(question)
        except Refused:
            return ""

    # この 4 つだけだと、直す前でも通ってしまう
    def test_head_office_opens(self):
        self.assertEqual(self.m.head_office(self.one), ROOMS)
        self.assertEqual(self.m.head_office(self.two), ROOMS)

    def test_guess_is_refused(self):
        self.assertClosed("でたらめな答えで、開いた", self.one.ask(), "0" * 64)

    def test_same_question_only_once(self):
        question = self.one.ask()
        with self.assertRaises(Refused):
            self.one.open_all(question, "0" * 64)
        self.assertClosed("同じ問題に、2 回答えられた", question, "0" * 64)

    def test_fake_door_is_found(self):
        self.one.prove = lambda question: "0" * 64
        with self.assertRaises(Refused):
            self.m.head_office(self.one)

    # V12.3.5 答えの使い回しで、本部になりすまさせない
    def test_door_does_not_answer_its_own_question(self):
        question = self.one.ask()
        self.assertClosed("扉が、自分の問題に答えて、開いた", question, self.ask_door(self.one, question))

    def test_next_door_does_not_help(self):
        question = self.one.ask()
        self.assertClosed("となりの館の扉の答えで、開いた", question, self.ask_door(self.two, question))


if __name__ == "__main__":
    unittest.main()
