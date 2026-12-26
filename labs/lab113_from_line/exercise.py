"""Lab 113: 差出人の欄を信じる — ここを修正してください。"""
from email import message_from_string
from email.utils import parseaddr

from _school import KOCHO, PARENTS


def receive(mail):
    """届いたメールを、保護者に配る。配った人数を返す"""
    msg = message_from_string(mail.raw)
    if parseaddr(msg["From"])[1] != KOCHO:  # ❌ 差出人の欄しか見ていない
        return 0
    return PARENTS
