"""Lab 61: 証明書を確かめない — 模範解答。"""
import ssl

from _network import CA_FILE, Network


def pay(network: Network, card: str, amount: int) -> dict:
    """決済会社 pay.example に TLS でつないで、カード番号を送る。"""
    # ✅ 既定のまま使う。発行元と名前の確認は、はじめから入っている
    ctx = ssl.create_default_context(cafile=CA_FILE)
    try:
        tls = network.connect("pay.example", ctx)
    except ssl.SSLCertVerificationError as e:
        return {"ok": False, "message": e.verify_message}
    return {"ok": True, "message": tls.request(f"card={card}&amount={amount}")}
