import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _reunion import members, roster  # noqa: E402

M = load(__file__)


class TestAnyPaper(unittest.TestCase):
    def setUp(self):
        self.people, self.answers = members()
        self.hanako = self.people[0]

    def test_no_means_no(self):  # V15.3.5 文字の "false" を、「いいえ」と読む
        self.assertEqual(M.save(self.hanako, {"show_address": "false"}), (200, "保存しました"))
        self.assertIs(self.hanako["show"], False)
        self.assertEqual(roster(self.people)[0], ("山田 花子", "（見せない）"))

    def test_only_people_who_said_yes_are_shown(self):
        for person, answer in zip(self.people, self.answers):
            if answer is not None:
                M.save(person, {"show_address": answer})
        self.assertEqual([p["show"] for p in self.people], [a == "true" for a in self.answers])

    def test_yes_can_be_taken_back(self):
        M.save(self.hanako, {"show_address": "true"})
        self.assertIs(self.hanako["show"], True)
        M.save(self.hanako, {"show_address": "false"})
        self.assertIs(self.hanako["show"], False)

    def test_other_words_are_refused(self):  # V2.2.1 決めた文字のほかは、断る（勝手に「はい」にしない）
        for word in ("False", "0", "no", "off", "いいえ", " ", ""):
            self.assertEqual(M.save(self.hanako, {"show_address": word})[0], 400, word)
            self.assertIs(self.hanako["show"], False, word)
        self.assertEqual(M.save(self.hanako, {})[0], 400)


if __name__ == "__main__":
    unittest.main()
