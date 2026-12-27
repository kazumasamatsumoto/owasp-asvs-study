import sys
import unittest
from dataclasses import replace
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import new_key, spare  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)
NOW, END = "2026-12-27 21:00", "2027-03-31 23:59"


class TestCrowInvite(unittest.TestCase):
    def setUp(self):
        m.stopped.clear()
        self.hanako = new_key("花子さん", None, END)

    # この 4 つだけだと、直す前でも通ってしまう
    def test_key_and_spare_open(self):
        self.assertTrue(m.can_open(self.hanako, 52, NOW))
        self.assertTrue(m.can_open(spare(self.hanako, "手伝いの人", END), 52, NOW))

    def test_stopped_key_is_refused(self):
        m.stop(self.hanako.number)
        self.assertFalse(m.can_open(self.hanako, 52, NOW))

    def test_range_of_the_parent_is_kept(self):
        guest = new_key("太郎さん", 52, "2026-12-28 10:00")
        friend = spare(guest, "友だち", END)
        self.assertTrue(m.can_open(friend, 52, NOW))
        self.assertFalse(m.can_open(friend, 53, NOW))
        self.assertFalse(m.can_open(friend, 52, "2026-12-29 10:00"))

    def test_rewritten_key_is_refused(self):
        s = spare(self.hanako, "カゲロウさん", END)
        self.assertFalse(m.can_open(replace(s, links=s.links[1:]), 52, NOW))

    # V12.1.4 / V7.4.1 親の鍵を止めたら、その鍵から作った合鍵も使えない
    def test_spare_of_stopped_key(self):
        s = spare(self.hanako, "カゲロウさん", END)
        m.stop(self.hanako.number)
        self.assertFalse(m.can_open(s, 52, NOW), "止めた鍵の合鍵で、ドアが開いた")

    def test_spare_of_spare_and_made_after_stop(self):
        m.stop(self.hanako.number)
        s = spare(spare(self.hanako, "カゲロウさん", END), "仲間", END)
        self.assertFalse(m.can_open(s, 52, NOW), "止めた後に作った合鍵で、ドアが開いた")

    def test_other_keys_still_open(self):
        m.stop(self.hanako.number)
        self.assertTrue(m.can_open(new_key("花子さんの新しい鍵", None, END), 52, NOW))


if __name__ == "__main__":
    unittest.main()
