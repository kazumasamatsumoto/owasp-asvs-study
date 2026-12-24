import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _shop import KEY, build  # noqa: E402
from _visitor import recover  # noqa: E402

M = load(__file__)


class TestExposedGit(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tmp = tempfile.TemporaryDirectory()
        cls.addClassCleanup(tmp.cleanup)
        cls.repo = build(Path(tmp.name) / "repo")
        cls.site = Path(tmp.name) / "site"
        M.deploy(cls.repo, cls.site)

    def get(self, path):
        return M.serve(self.site, path)

    def test_pages_still_work(self):  # お店のページは、これまでどおり見られる
        self.assertIn("みなと商店", self.get("/index.html")[1].decode())
        self.assertEqual(self.get("/style.css")[0], 200)
        self.assertEqual(self.get("/nothing.html")[0], 404)

    def test_git_is_not_deployed(self):  # V13.4.1 公開フォルダに .git を置かない
        self.assertFalse((self.site / ".git").exists())

    def test_only_public_files(self):  # 設定ファイルも、公開フォルダに置かない
        self.assertFalse((self.site / "settings.json").exists())

    def test_history_cannot_be_recovered(self):
        found = recover(self.get)
        self.assertEqual(found["commits"], [])
        self.assertNotIn(KEY, str(found))

    def test_server_refuses_dot_names(self):  # もし .git が紛れ込んでも、サーバーが返さない
        for path in ("/.git/HEAD", "/.git/config", "/.git/refs/heads/main", "//.git/HEAD"):
            with self.subTest(path=path):
                self.assertEqual(M.serve(self.repo, path)[0], 404)


if __name__ == "__main__":
    unittest.main()
