import sys
import unittest
from dataclasses import replace
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _clinic import FORMS, Registry, build, link_all  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)


class TestSameBirthday(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.registry, cls.forms = build()
        cls.links = link_all(M, cls.registry, cls.forms)

    def test_hanako_gets_own_record(self):  # V8.2.2 花子さんの保険証には、花子さんの記録がつながる
        form, person = self.links[0]
        self.assertEqual(person.number, form.owner)
        self.assertEqual(person.allergy, "ペニシリン")

    def test_nobody_gets_someone_elses_record(self):  # V2.2.3 だれにも、別の人の記録がつながらない
        self.assertEqual([f.kana for f, p in self.links if p and p.number != f.owner], [])

    def test_most_people_are_linked(self):  # 正しく書いた人は、これまでどおり、つながる
        self.assertGreater(sum(p is not None for _, p in self.links), FORMS * 0.95)

    def test_stops_when_unsure(self):  # 住所が合わない人、4 つとも同じ人が 2 人いるときは、つながない
        form = self.forms[0]
        self.assertIsNone(M.find_person(self.registry, replace(form, address="ほしの町 9-9-9")))
        me = self.registry.by_number[form.owner]
        self.assertIsNone(M.find_person(Registry([me, replace(me, number=999_999)]), form))


if __name__ == "__main__":
    unittest.main()
