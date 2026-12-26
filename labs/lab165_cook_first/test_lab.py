import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import BUDGET, FEVER, FROG, HANAKO, KAGEROU, PRICE, new_clinic, voice  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)


class TestCookFirst(unittest.TestCase):
    # この 2 つだけだと、直す前でも通ってしまう
    def test_registered_voice_reaches_the_desk(self):
        clinic = new_clinic()
        m.receive(clinic, HANAKO, voice(FEVER))
        self.assertEqual(clinic.inbox, [(HANAKO, FEVER)])
        self.assertEqual(clinic.budget, BUDGET - PRICE)

    def test_unregistered_voice_is_refused(self):
        clinic = new_clinic()
        with self.assertRaises(PermissionError):
            m.receive(clinic, KAGEROU, voice(FROG))
        self.assertEqual(clinic.inbox, [])

    # V2.4.1 登録の無い人には、1 円も使わない
    def test_refusing_costs_nothing(self):
        clinic = new_clinic()
        for _ in range(50):
            with self.assertRaises(PermissionError):
                m.receive(clinic, KAGEROU, voice(FROG, 60))
        self.assertEqual(clinic.budget, BUDGET)
        m.receive(clinic, HANAKO, voice(FEVER))
        self.assertEqual(clinic.inbox, [(HANAKO, FEVER)])


if __name__ == "__main__":
    unittest.main()
