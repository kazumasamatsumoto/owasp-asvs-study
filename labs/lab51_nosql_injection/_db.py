"""手元のメモリの中だけで動く、MongoDB の find_one に似た小さな検索（通信はしない）。

条件の値が {"$ne": ...} のような辞書なら「演算子」として読む（$ne・$gt・$regex だけ）。
"""
import re


def _match(value, cond) -> bool:
    if isinstance(cond, dict):  # {"$ne": ""} のような演算子
        for op, arg in cond.items():
            if op == "$ne":
                ok = value != arg
            elif op == "$gt":
                ok = type(value) is type(arg) and value > arg
            elif op == "$regex":
                ok = isinstance(value, str) and re.search(arg, value) is not None
            else:
                raise ValueError(f"unknown operator: {op}")
            if not ok:
                return False
        return True
    return value == cond


class Collection:
    def __init__(self, docs: list[dict]):
        self.docs = docs
        self.queries: list[dict] = []  # 届いた検索の条件（記録用）

    def find_one(self, query: dict) -> dict | None:
        self.queries.append(query)
        for doc in self.docs:
            if all(_match(doc.get(k), c) for k, c in query.items()):
                return doc
        return None


# 注文（名前・住所・電話番号は架空）
ORDERS = Collection([
    {"order_no": "A-1001", "phone": "09000001111", "name": "山田 一郎", "address": "東京都〇〇区 1-1-1", "item": "ノート PC"},
    {"order_no": "A-1002", "phone": "08000002222", "name": "鈴木 二郎", "address": "大阪府〇〇市 2-2-2", "item": "イヤホン"},
    {"order_no": "A-1003", "phone": "07000003333", "name": "攻撃者", "address": "〇〇県 3-3-3", "item": "ケーブル"},
])
