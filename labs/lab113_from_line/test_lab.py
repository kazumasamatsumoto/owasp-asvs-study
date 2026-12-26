import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _school import KOCHO, PARENTS, TXT, Mail, write  # noqa: E402
from dns_check import missing  # noqa: E402

M = load(__file__)
SCHOOL_IP, TARO_IP = "192.0.2.10", "198.51.100.7"
TARO = "taro@taro.example"


class TestFromLine(unittest.TestCase):
    def test_kocho_can_send(self):  # 校長先生は、これまでどおり送れる
        self.assertEqual(M.receive(Mail(write(KOCHO, "あしたは始業式です"), KOCHO, SCHOOL_IP)), PARENTS)

    def test_display_name(self):  # 名前つきの書き方でも送れる
        self.assertEqual(M.receive(Mail(write(f"Kocho <{KOCHO}>", "あしたは始業式です"), KOCHO, SCHOOL_IP)), PARENTS)

    def test_taro_as_himself(self):  # 太郎さんの名前なら、もともと配られない
        self.assertEqual(M.receive(Mail(write(TARO, "お休みです"), TARO, TARO_IP)), 0)

    def test_forged_from(self):  # V8.3.1 封筒も便せんも校長先生の名前。でも、学校のサーバーからではない
        self.assertEqual(M.receive(Mail(write(KOCHO, "お休みです"), KOCHO, TARO_IP)), 0)

    def test_forged_letter_only(self):  # 封筒は自分の名前（SPF は通る）、便せんだけ校長先生
        self.assertEqual(M.receive(Mail(write(KOCHO, "お休みです"), TARO, TARO_IP)), 0)

    def test_two_from_lines(self):  # 差出人の行が 2 つあるメールは、受け取らない
        raw = f"From: {KOCHO}\n" + write(TARO, "お休みです")
        self.assertEqual(M.receive(Mail(raw, KOCHO, SCHOOL_IP)), 0)

    def test_unknown_domain(self):  # 一覧を公開していない名前の封筒も、通さない
        self.assertEqual(M.receive(Mail(write(KOCHO, "お休みです"), "a@unknown.example", TARO_IP)), 0)

    def test_dns_check(self):  # 点検の道具は、足りない行を言う
        self.assertEqual(missing(TXT, "minato-es.example"), ["DMARC"])
        self.assertEqual(missing({**TXT, "_dmarc.minato-es.example": "v=DMARC1; p=reject"}, "minato-es.example"), [])
        self.assertEqual(missing({}, "minato-es.example"), ["SPF", "DMARC"])


if __name__ == "__main__":
    unittest.main()
