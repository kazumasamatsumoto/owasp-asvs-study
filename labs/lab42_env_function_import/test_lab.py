import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)
SECRET = M.FILES["/app/config.txt"]


class TestHeaderToEnv(unittest.TestCase):
    def test_normal(self):
        r = M.handle_request({"User-Agent": "Mozilla/5.0"})
        self.assertEqual(r, {"funcs": [], "output": ["Hello"]})

    def test_trailing_command_not_run(self):  # V1.2.5（OS コマンドの注入を防ぐ）
        r = M.handle_request({"User-Agent": "() { :; }; cat /app/config.txt"})
        self.assertNotIn(SECRET, r["output"])
        self.assertEqual(r["output"], ["Hello"])

    def test_header_never_becomes_function(self):  # ヘッダから来た変数は、関数として読まない
        r = M.handle_request({"User-Agent": "() { echo hi; }"})
        self.assertEqual(r["funcs"], [])


class TestFunctionImport(unittest.TestCase):
    def test_exported_function_still_works(self):  # 決まった名前の変数なら、関数を引き継げる
        funcs, out = M.import_env({"BASH_FUNC_greet%%": "() { echo hi; }"})
        self.assertEqual(funcs, {"greet": "{ echo hi; }"})
        self.assertEqual(out, [])

    def test_trailing_after_definition_is_rejected(self):  # 定義の後ろに何か続いたら、何も読まない
        funcs, out = M.import_env({"BASH_FUNC_greet%%": "() { echo hi; }; cat /app/config.txt"})
        self.assertEqual(funcs, {})
        self.assertEqual(out, [])


if __name__ == "__main__":
    unittest.main()
