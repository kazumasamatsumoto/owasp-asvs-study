import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab61_certificate_check/exercise.py',
  start: 7,
  code: `def pay(network: Network, card: str, amount: int) -> dict:
    """決済会社 pay.example に TLS でつないで、カード番号を送る。"""
    ctx = ssl.create_default_context(cafile=CA_FILE)
    # ❌ テスト環境で証明書のエラーが出たので、確認を切ったまま
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    try:
        tls = network.connect("pay.example", ctx)
    except ssl.SSLCertVerificationError as e:
        return {"ok": False, "message": e.verify_message}
    return {"ok": True, "message": tls.request(f"card={card}&amount={amount}")}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab61_certificate_check/solution.py',
  start: 7,
  code: `def pay(network: Network, card: str, amount: int) -> dict:
    """決済会社 pay.example に TLS でつないで、カード番号を送る。"""
    # ✅ 既定のまま使う。発行元と名前の確認は、はじめから入っている
    ctx = ssl.create_default_context(cafile=CA_FILE)
    try:
        tls = network.connect("pay.example", ctx)
    except ssl.SSLCertVerificationError as e:
        return {"ok": False, "message": e.verify_message}
    return {"ok": True, "message": tls.request(f"card={card}&amount={amount}")}`,
};
