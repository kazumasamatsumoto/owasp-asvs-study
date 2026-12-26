import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab113_from_line/exercise.py',
  start: 8,
  code: `def receive(mail):
    """届いたメールを、保護者に配る。配った人数を返す"""
    msg = message_from_string(mail.raw)
    if parseaddr(msg["From"])[1] != KOCHO:  # ❌ 差出人の欄しか見ていない
        return 0
    return PARENTS`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab113_from_line/halfway.py',
  start: 11,
  code: `    if parseaddr(msg["From"])[1] != KOCHO:
        return 0
    if not spf_ok(mail.ip, domain_of(mail.envelope)):  # 封筒の差出人と、消印は合っている？
        return 0
    return PARENTS`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab113_from_line/solution.py',
  start: 8,
  code: `def receive(mail):
    """届いたメールを、保護者に配る。配った人数を返す"""
    msg = message_from_string(mail.raw)
    names = [a for _, a in getaddresses(msg.get_all("From", []))]
    if names != [KOCHO]:  # ✅ 差出人は、校長先生ただ 1 人
        return 0
    if domain_of(mail.envelope) != domain_of(KOCHO):  # ✅ 封筒も、同じ学校の名前
        return 0
    if not spf_ok(mail.ip, domain_of(KOCHO)):  # ✅ 学校のサーバーから届いた
        return 0
    return PARENTS`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab113_from_line/dns_check.py',
  start: 4,
  code: `def missing(txt, domain):
    spf = txt.get(domain, "")
    dmarc = txt.get("_dmarc." + domain, "")
    out = []
    if not (spf.startswith("v=spf1") and spf.endswith("-all")):
        out.append("SPF")
    if not (dmarc.startswith("v=DMARC1") and "p=reject" in dmarc):
        out.append("DMARC")
    return out`,
};
