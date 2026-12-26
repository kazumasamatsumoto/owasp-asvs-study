import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _bank import BAKERY_CARD, HANAKO_BOX, LEDGER, LOG, LOST, Refused, check, door  # noqa: E402

M = load(__file__)


class TestRedSlip(unittest.TestCase):
    # この 3 つだけだと、直す前でも通ってしまう
    def test_owner_can_open(self):
        self.assertTrue(door(M.may_open, HANAKO_BOX, LEDGER[HANAKO_BOX]))

    def test_check_alone_refuses(self):
        with self.assertRaises(Refused):
            check(HANAKO_BOX, BAKERY_CARD)

    def test_log_is_written_even_when_refused(self):
        LOG.clear()
        door(M.may_open, HANAKO_BOX, BAKERY_CARD)
        self.assertEqual(LOG, [(HANAKO_BOX, BAKERY_CARD)])

    # V16.5.3 確かめに失敗したら、開けない：だめなカードで、扉まで通して試す
    def test_bakery_card_opens_nothing(self):
        self.assertEqual([box for box in LEDGER if door(M.may_open, box, BAKERY_CARD)], [])

    def test_lost_cards_are_refused(self):
        self.assertEqual([box for box, card in LEDGER.items() if card in LOST and door(M.may_open, box, card)], [])

    def test_refused_when_ledger_is_down(self):
        with mock.patch.dict(M.may_open.__globals__, check=mock.Mock(side_effect=ConnectionError("台帳につながらない"))):
            self.assertFalse(door(M.may_open, HANAKO_BOX, LEDGER[HANAKO_BOX]))


if __name__ == "__main__":
    unittest.main()
