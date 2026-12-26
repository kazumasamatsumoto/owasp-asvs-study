"""Lab 127: 同じ重さの箱 — ここを修正してください。"""
import hashlib


def stamp(data):
    """「この内容で申し込む」を押したとき。申込書の指紋を覚える"""
    return hashlib.md5(data).hexdigest()  # ❌ MD5 は、同じ指紋の別の物を作れる


def same(data, saved):
    """申込書が出てきたとき。本人が認めた物と、同じかを確かめる"""
    return stamp(data) == saved
