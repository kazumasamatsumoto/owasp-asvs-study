import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402

M = load(__file__)


def finishes_in_time(name: str, seconds: float = 2.0) -> bool:
    """別のプロセスで is_valid_name(name) を動かし、時間内に終わるかを見る。"""
    code = (
        "import importlib.util,sys\n"
        "spec = importlib.util.spec_from_file_location('m', sys.argv[1])\n"
        "m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)\n"
        "m.is_valid_name(sys.argv[2])\n"
    )
    try:
        subprocess.run([sys.executable, "-I", "-c", code, M.__file__, name], timeout=seconds, check=True)
        return True
    except subprocess.TimeoutExpired:
        return False


class TestReDoS(unittest.TestCase):
    def test_valid_names(self):
        for name in ("Taro", "Taro Yamada", "user01", "A B C"):
            self.assertTrue(M.is_valid_name(name), name)

    def test_invalid_names(self):
        for name in ("", "Taro  Yamada", " Taro", "Taro ", "Taro!", "太郎"):
            self.assertFalse(M.is_valid_name(name), name)

    def test_long_name_refused(self):  # V1.3.12 の多層防御（長さの上限）
        self.assertFalse(M.is_valid_name("a" * 31))

    def test_evil_input_finishes(self):  # V1.3.12（時間がかかる正規表現を使わない）
        self.assertTrue(finishes_in_time("a" * 28 + "!"))
        self.assertFalse(M.is_valid_name("a" * 28 + "!"))


if __name__ == "__main__":
    unittest.main()
