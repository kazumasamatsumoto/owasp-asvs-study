"""Lab 113: 差出人の欄を信じる — 模範解答。"""
from email import message_from_string
from email.utils import getaddresses

from _school import KOCHO, PARENTS, domain_of, spf_ok


def receive(mail):
    """届いたメールを、保護者に配る。配った人数を返す"""
    msg = message_from_string(mail.raw)
    names = [a for _, a in getaddresses(msg.get_all("From", []))]
    if names != [KOCHO]:  # ✅ 差出人は、校長先生ただ 1 人
        return 0
    if domain_of(mail.envelope) != domain_of(KOCHO):  # ✅ 封筒も、同じ学校の名前
        return 0
    if not spf_ok(mail.ip, domain_of(KOCHO)):  # ✅ 学校のサーバーから届いた
        return 0
    return PARENTS
