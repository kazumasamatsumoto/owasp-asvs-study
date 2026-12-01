import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
ORDER = "<order><item>りんご</item><note>玄関に置いてください</note></order>"


class TestXXE(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.secret = Path(self.tmp.name) / "config.ini"
        self.secret.write_text("db_password = lab-only-secret\n")

    def tearDown(self):
        self.tmp.cleanup()

    def test_normal_order(self):
        self.assertEqual(M.parse_order(ORDER), {"item": "りんご", "note": "玄関に置いてください"})

    def test_external_entity_does_not_read_files(self):  # V1.5.1
        evil = (
            f'<?xml version="1.0"?><!DOCTYPE order [<!ENTITY x SYSTEM "{self.secret.as_uri()}">]>'
            "<order><item>りんご</item><note>&x;</note></order>"
        )
        try:
            fields = M.parse_order(evil)
        except Exception:
            return  # 断るのは正しい
        self.assertNotIn("lab-only-secret", fields.get("note", ""))

    def test_entity_expansion_is_refused(self):  # V1.5.1（実体を何重にも増やす攻撃）
        bomb = (
            '<?xml version="1.0"?><!DOCTYPE order [<!ENTITY a "aaaaaaaaaa">'
            '<!ENTITY b "&a;&a;&a;&a;&a;&a;&a;&a;&a;&a;"><!ENTITY c "&b;&b;&b;&b;&b;&b;&b;&b;&b;&b;">]>'
            "<order><note>&c;</note></order>"
        )
        with self.assertRaises(Exception):
            M.parse_order(bomb)


if __name__ == "__main__":
    unittest.main()
