import smtplib
import sys
import unittest
from email import message_from_bytes, policy
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _counsel import HANAKO, TARO, MailServer, members  # noqa: E402
from _target import load  # noqa: E402
from mail_check import most_seen, others_in  # noqa: E402

M = load(__file__)


class TestToEveryone(unittest.TestCase):
    def setUp(self):
        self.server = MailServer()
        self.addCleanup(self.server.close)
        self.people = members()
        with smtplib.SMTP("127.0.0.1", self.server.server_address[1]) as smtp:
            M.send_notice(smtp, self.people, "2 月の日程が変わります", "2 月 10 日の会は、17 日になりました。")

    def test_everyone_gets_one(self):  # お知らせは、全員に 1 通ずつ届く
        self.assertEqual({who: len(mails) for who, mails in self.server.boxes.items()}, {who: 1 for who in self.people})

    def test_contents(self):  # 件名と本文は、これまでどおり
        mail = message_from_bytes(self.server.boxes[HANAKO][0], policy=policy.default)
        self.assertEqual(mail["Subject"], "2 月の日程が変わります")
        self.assertIn("17 日になりました", mail.get_content())

    def test_taro_cannot_see_hanako(self):  # V14.2.6 同じ会社の太郎さんに、花子さんのことが見えない
        self.assertNotIn(HANAKO, others_in(self.server.boxes[TARO][0], TARO, self.people))

    def test_nobody_sees_others(self):  # V14.2.6 画面に出ない見出しの行も含めて、ほかの人は 0 人
        self.assertEqual(most_seen(self.server.boxes, self.people), 0)


if __name__ == "__main__":
    unittest.main()
