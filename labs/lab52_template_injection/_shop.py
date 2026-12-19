"""手元のメモリの中だけで動く、ギフトの注文と、Jinja に似た小さな差し込み（{{ a.b.c }} だけ）。通信はしない。

差し込みの名前は、点で区切って属性（なければ辞書のキー）をたどる。Jinja2 のサンドボックスのない使い方と同じで、
__init__ や __globals__ のような「_ で始まる名前」もたどれてしまう。
"""
import re

# サーバーの設定（架空の値。画面には出さないもの）
SECRET_KEY = "sk-demo-7f3a9c"
DB_PASSWORD = "p@ss-demo-2026"


class Order:
    def __init__(self, to: str, item: str, total: int):
        self.to = to  # 贈る相手
        self.item = item
        self.total = total


def _lookup(obj, name):
    if isinstance(obj, dict) and name in obj:
        return obj[name]
    return getattr(obj, name)


def render(template: str, **values) -> str:
    """template の {{ 名前.名前 }} を、values からたどった値に置き換える。"""
    def fill(m):
        names = m.group(1).split(".")
        obj = values[names[0]]
        for n in names[1:]:
            obj = _lookup(obj, n)
        return str(obj)
    return re.sub(r"\{\{\s*([\w.]+)\s*\}\}", fill, template)
