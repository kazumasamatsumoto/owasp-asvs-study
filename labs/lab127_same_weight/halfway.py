"""Lab 127: 同じ重さの箱 — 惜しい直し方。MD5 に、ファイルの大きさを足しただけ。"""
import hashlib


def stamp(data):
    """「この内容で申し込む」を押したとき。申込書の指紋を覚える"""
    return f"{hashlib.md5(data).hexdigest()}-{len(data)}"


def same(data, saved):
    """申込書が出てきたとき。本人が認めた物と、同じかを確かめる"""
    return stamp(data) == saved
