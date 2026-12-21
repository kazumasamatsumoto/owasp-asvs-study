import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
import _cdn  # noqa: E402
from _browser import fingerprint, open_page  # noqa: E402

M = load(__file__)
CARD = "4111 1111 1111 1111"


class TestScriptIntegrity(unittest.TestCase):
    def test_original_still_runs(self):  # いつもの中身なら、今までどおり部品が動く
        r = open_page(M.checkout_page(), _cdn.cdn(_cdn.ORIGINAL), CARD)
        self.assertEqual([x["src"] for x in r["ran"]], [_cdn.URL])
        self.assertEqual(r["sent"], [])

    def test_tampered_does_not_run(self):  # V3.6.1 CDN の中身が差し替わったら、動かさない
        r = open_page(M.checkout_page(), _cdn.cdn(_cdn.TAMPERED), CARD)
        self.assertEqual(r["ran"], [])
        self.assertEqual(r["sent"], [])
        self.assertEqual([x["src"] for x in r["blocked"]], [_cdn.URL])

    def test_fingerprint_is_sha384_of_original(self):  # V3.6.1 指紋は、使い始めたときの中身の SHA-384
        html = M.checkout_page()
        self.assertIn(f'integrity="{fingerprint(_cdn.ORIGINAL)}"', html)
        self.assertIn('crossorigin="anonymous"', html)

    def test_form_is_kept(self):  # カード番号の欄は、そのまま
        self.assertIn('<input name="number">', M.checkout_page())


if __name__ == "__main__":
    unittest.main()
