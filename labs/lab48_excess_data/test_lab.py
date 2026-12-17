import json
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _shop import USERS, add_address, make_db  # noqa: E402
from _target import load  # noqa: E402

M = load(__file__)

PUBLIC = {"nickname", "stars", "comment"}


class TestExcessData(unittest.TestCase):
    def setUp(self):
        self.db = make_db()

    def tearDown(self):
        self.db.close()

    def test_page_still_works(self):  # 画面に要る 3 項目は、今までどおり届く
        reviews = json.loads(M.reviews_api(self.db, 42))
        self.assertEqual(
            [(r["nickname"], r["stars"], r["comment"]) for r in reviews],
            [("ねこ好き", 5, "とても軽くて使いやすい"), ("山の人", 4, "色がきれい"), ("コーヒー党", 2, "少し小さかった")],
        )

    def test_item_without_reviews(self):
        self.assertEqual(json.loads(M.reviews_api(self.db, 999)), [])

    def test_only_public_fields(self):  # V15.3.1 必要な項目だけを返す
        for review in json.loads(M.reviews_api(self.db, 42)):
            self.assertEqual(set(review), PUBLIC)

    def test_personal_data_is_not_in_body(self):  # V14.2.6 返事の文字の中にも無い
        body = M.reviews_api(self.db, 42)
        for _, _, *private in USERS:
            for value in private:
                with self.subTest(value=value):
                    self.assertNotIn(value, body)

    def test_new_column_does_not_leak(self):  # 列が増えても、勝手に外へ出ない
        add_address(self.db)
        for review in json.loads(M.reviews_api(self.db, 42)):
            self.assertEqual(set(review), PUBLIC)


if __name__ == "__main__":
    unittest.main()
