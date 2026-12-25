import subprocess
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


class TestArgumentInjection(unittest.TestCase):
    def test_right_password(self):  # 正しいパスワードなら、これまでどおり入れる
        self.assertEqual(M.sign_in("hanako", "sakura-2031"), "ログイン：hanako")

    def test_wrong_password(self):
        self.assertNotIn("ログイン：", M.sign_in("tencho", "xxxx"))

    def test_name_is_not_an_option(self):  # V1.2.5 名前が、コマンドへの指示として読まれない
        for name in ("-ftencho", "-f=tencho", "-fhanako"):
            with self.subTest(name=name):
                self.assertNotIn("ログイン：", M.sign_in(name, ""))

    def test_bad_name_never_reaches_the_command(self):  # 形のおかしい名前では、コマンドを動かさない
        for name in ("-ftencho", "--", "tencho; id", "hanako\n", ""):
            with self.subTest(name=name), mock.patch.object(subprocess, "run") as run:
                M.sign_in(name, "")
                run.assert_not_called()

    def test_separator_before_name(self):  # 名前の前に -- を置く
        with mock.patch.object(subprocess, "run", wraps=subprocess.run) as run:
            M.sign_in("hanako", "sakura-2031")
        self.assertEqual(run.call_args.args[0][-2:], ["--", "hanako"])


if __name__ == "__main__":
    unittest.main()
