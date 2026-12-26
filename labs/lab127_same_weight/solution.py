"""Lab 127: 同じ重さの箱 — 模範解答。"""
import hashlib


def stamp(data):
    """「この内容で申し込む」を押したとき。申込書の指紋を覚える"""
    return hashlib.sha256(data).hexdigest()  # ✅ 同じ指紋の別の物が、見つかっていない


def same(data, saved):
    """申込書が出てきたとき。本人が認めた物と、同じかを確かめる"""
    return stamp(data) == saved
