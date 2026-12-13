import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
import audit  # noqa: E402

M = load(__file__)


def pins(text):
    return dict(l.split("==") for l in text.split() if "==" in l)


class TestDependencies(unittest.TestCase):
    def test_requirements_clean(self):  # V15.2.1（既知の弱点のある版を使わない）
        self.assertEqual(audit.audit(M.REQUIREMENTS)["found"], [])

    def test_requirements_pinned(self):  # 版が決まっていないと、判定できない
        self.assertEqual(audit.audit(M.REQUIREMENTS)["unknown"], [])

    def test_installed_clean(self):  # 連れてきた部品（urllib3 など）も含めて
        self.assertEqual(audit.audit(M.INSTALLED)["found"], [])

    def test_lock_matches(self):  # V15.1.2（部品表と、実際に入っているものが一致する）
        installed = {k.lower(): v for k, v in pins(M.INSTALLED).items()}
        for name, v in pins(M.REQUIREMENTS).items():
            self.assertEqual(installed.get(name.lower()), v, name)

    def test_checker_finds(self):  # 直す前の部品表に、一覧が当たる所
        ex = {}
        exec((Path(__file__).with_name("exercise.py")).read_text(encoding="utf-8"), ex)
        req, inst = audit.audit(ex["REQUIREMENTS"]), audit.audit(ex["INSTALLED"])
        self.assertEqual([f[1] for f in req["found"]], ["Pillow", "PyYAML", "requests"])
        self.assertEqual(req["unknown"], ["Jinja2"])
        self.assertEqual([f[1] for f in inst["found"]], ["Pillow", "PyYAML", "urllib3", "requests", "Jinja2"])

if __name__ == "__main__":
    unittest.main()
