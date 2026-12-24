import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from _target import load  # noqa: E402
from _network import Network  # noqa: E402

M = load(__file__)
CARD = "4111-1111-1111-1111"


class TestCertificateCheck(unittest.TestCase):
    def pay(self, server):
        net = Network(server)
        return net, M.pay(net, CARD, 9800)

    def test_real_server_gets_payment(self):  # 正しい決済会社には、これまでどおり払える
        net, res = self.pay("real")
        self.assertTrue(res["ok"])
        self.assertEqual(net.received, [f"card={CARD}&amount=9800"])

    def test_self_made_certificate_is_refused(self):  # V12.3.2 手作りの証明書の相手には、送らない
        net, res = self.pay("self")
        self.assertFalse(res["ok"])
        self.assertEqual(net.received, [])

    def test_certificate_of_another_host_is_refused(self):  # V12.3.2 別の会社宛ての証明書の相手にも、送らない
        net, res = self.pay("other")
        self.assertFalse(res["ok"])
        self.assertEqual(net.received, [])

    def test_card_is_encrypted_on_the_wire(self):  # 通信路には、カード番号がそのまま流れない
        net, _ = self.pay("real")
        self.assertNotIn(CARD.encode(), net.wire)


if __name__ == "__main__":
    unittest.main()
