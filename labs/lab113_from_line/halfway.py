"""Lab 113: 差出人の欄を信じる — 惜しい直し方（封筒と消印は確かめたが、便せんの名前と比べていない）。"""
from email import message_from_string
from email.utils import parseaddr

from _school import KOCHO, PARENTS, domain_of, spf_ok


def receive(mail):
    """届いたメールを、保護者に配る。配った人数を返す"""
    msg = message_from_string(mail.raw)
    if parseaddr(msg["From"])[1] != KOCHO:
        return 0
    if not spf_ok(mail.ip, domain_of(mail.envelope)):  # 封筒の差出人と、消印は合っている？
        return 0
    return PARENTS
