"""Lab 61: 証明書を確かめない — ここを修正してください。"""
import ssl

from _network import CA_FILE, Network


def pay(network: Network, card: str, amount: int) -> dict:
    """決済会社 pay.example に TLS でつないで、カード番号を送る。"""
    ctx = ssl.create_default_context(cafile=CA_FILE)
    # ❌ テスト環境で証明書のエラーが出たので、確認を切ったまま
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    try:
        tls = network.connect("pay.example", ctx)
    except ssl.SSLCertVerificationError as e:
        return {"ok": False, "message": e.verify_message}
    return {"ok": True, "message": tls.request(f"card={card}&amount={amount}")}
