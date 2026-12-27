import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _live import Down, new_office, print_all  # noqa: E402
from _target import load  # noqa: E402

m = load(__file__)
SMALL = 300_000  # テストが早く終わるように、機械のメモリを小さくする


def doc(words, body):
    return "<!DOCTYPE d [" + "".join(f'<!ENTITY {k} "{v}">' for k, v in words.items()) + f"]><d>{body}</d>"


def laughs(levels, times=10):
    names = "abcdefghi"[:levels]
    words = {"a": "笑" * times} | {n: f"&{p};" * times for p, n in zip(names, names[1:])}
    return doc(words, f"&{names[-1]};")


HAPPY = doc({"h": "花子さん", "o": "&h;、おめでとう"}, "&o;。&h;、お幸せに。")
WANT = "花子さん、おめでとう。花子さん、お幸せに。"


class TestHamsterSeeds(unittest.TestCase):
    def morning(self, *queue):
        office = new_office(*queue)
        try:
            print_all(office, m.write_out, SMALL)
        except Down:
            self.fail(f"機械が止まり、{len(office.queue)} 通が残った")
        return office

    # この 3 つだけだと、直す前でも通ってしまう
    def test_words_are_replaced(self):
        self.assertEqual([p.head for p in self.morning(HAPPY).printed], [WANT])

    def test_long_input_and_loops_are_refused(self):
        office = self.morning(doc({}, "笑" * 2_000), doc({"a": "&a;"}, "&a;"), doc({"a": "&b;", "b": "&a;"}, "&a;"), HAPPY)
        self.assertEqual((len(office.refused), len(office.printed)), (3, 1))

    def test_nested_words_within_the_limit_are_printed(self):
        self.assertEqual([len(p) for p in self.morning(laughs(3)).printed], [1_000])

    # V1.5.1 / V15.2.2 短い電報が、大きくふくらんでも、その 1 通だけを断る
    def test_billion_laughs_is_refused_and_others_are_printed(self):
        office = self.morning(laughs(9), HAPPY, HAPPY)
        self.assertEqual([p.head for p in office.printed], [WANT, WANT])
        self.assertEqual(len(office.refused), 1)

    def test_few_levels_but_many_words_are_refused(self):
        office = self.morning(laughs(3, times=100), HAPPY)
        self.assertEqual((len(office.refused), len(office.printed)), (1, 1))


if __name__ == "__main__":
    unittest.main()
