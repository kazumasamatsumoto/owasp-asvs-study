import json
import sys
import unittest
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _office import build_index, start  # noqa: E402
from leak_check import leaks  # noqa: E402

M = load(__file__)


class TestOpenIndex(unittest.TestCase):
    def get(self, user, path, **query):
        server = start(M.search, user)
        try:
            with urlopen(f"http://127.0.0.1:{server.server_port}{path}?{urlencode(query)}") as r:
                return r.status, json.load(r)
        except HTTPError as e:
            with e:
                return e.code, json.load(e)
        finally:
            server.shutdown()
            server.server_close()

    def test_normal(self):  # 見てよい文書は、これまでどおり探せる
        self.assertEqual(self.get("太郎", "/search", q="味噌煮")[1]["count"], 1)
        titles = [i["title"] for i in self.get("太郎", "/search", q="異動")[1]["items"]]
        self.assertIn("異動したときの手続き", titles)

    def test_hr_can_search(self):  # 見てよい人（人事）には、全部出る
        found = self.get("佐藤", "/search", q="異動")[1]
        self.assertEqual((found["count"], len(found["items"])), (25, 25))

    def test_same_rule_as_page(self):  # V8.2.2 開けない文書は、検索にも出ない
        self.assertEqual(self.get("太郎", "/doc", id=101)[0], 403)
        self.assertNotIn("花子", json.dumps(self.get("太郎", "/search", q="異動")[1], ensure_ascii=False))

    def test_count_does_not_tell(self):  # V8.2.2 件数からも、分からない
        for place in ("福岡支店", "大阪支店"):
            self.assertEqual(self.get("太郎", "/search", q=f"花子さんは{place}")[1], {"count": 0, "items": []}, place)

    def test_leak_check(self):  # 見てはいけない文書を抜いても、結果が同じ
        self.assertEqual(leaks(M.search, build_index(), "太郎", ["異動", "花子", "4月1日", "味噌煮"]), [])


if __name__ == "__main__":
    unittest.main()
