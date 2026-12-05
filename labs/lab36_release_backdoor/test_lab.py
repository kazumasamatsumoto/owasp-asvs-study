import base64
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
PAYLOAD = base64.b64encode(b"attacker-key").decode()  # テスト用ファイルに見せかけた中身（作り物）
GIT = {
    "build.cfg": "compile src/keys.txt",
    "src/keys.txt": "alice-key bob-key",
    "tests/files/bad-3.xz": PAYLOAD,
}
RELEASE = dict(GIT, **{"build.cfg": "compile src/keys.txt\nunpack tests/files/bad-3.xz"})


class TestReleaseBackdoor(unittest.TestCase):
    def test_clean_build_works(self):
        lib = M.build(dict(GIT), GIT)
        self.assertEqual(M.login(lib, "alice-key"), "ログインできた")
        self.assertEqual(M.login(lib, "attacker-key"), "拒否")

    def test_release_differs_from_git(self):  # V15.2.4（決めた出どころの中身だけを使う）
        with self.assertRaises(ValueError):
            M.build(RELEASE, GIT)

    def test_test_files_not_used_in_build(self):  # V15.2.4・V15.2.3（テスト用の物を本番に混ぜない）
        both = dict(RELEASE)
        with self.assertRaises(ValueError):
            M.build(both, dict(both))


if __name__ == "__main__":
    unittest.main()
