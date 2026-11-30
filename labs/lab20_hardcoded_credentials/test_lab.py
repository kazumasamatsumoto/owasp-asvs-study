import os
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
TARGET = Path(__file__).resolve().parent / f"{os.environ.get('ASVS_LAB_TARGET', 'exercise')}.py"
SECRET = "tangerine-ladder-58-orbit"


def env_for(pw: str) -> dict:
    return {"ADMIN_PASSWORD_HASH": M.make_hash(pw, b"0123456789abcdef")}


class TestHardcodedCredentials(unittest.TestCase):
    def test_right_password_from_env(self):
        self.assertTrue(M.admin_login("admin", SECRET, env_for(SECRET)))

    def test_wrong_password(self):
        self.assertFalse(M.admin_login("admin", "nope", env_for(SECRET)))
        self.assertFalse(M.admin_login("bob", SECRET, env_for(SECRET)))

    def test_leaked_code_password_does_not_work(self):  # V13.3.1
        self.assertFalse(M.admin_login("admin", "Shop-Admin-2024", env_for(SECRET)))

    def test_no_config_means_no_login(self):
        self.assertFalse(M.admin_login("admin", "Shop-Admin-2024", {}))
        self.assertFalse(M.admin_login("admin", "", {}))

    def test_no_password_literal_in_source(self):
        src = TARGET.read_text()
        self.assertIsNone(re.search(r"PASSWORD\s*=\s*['\"]", src))


if __name__ == "__main__":
    unittest.main()
