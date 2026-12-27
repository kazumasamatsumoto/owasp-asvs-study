"""Lab 176: フクロウの、開かない箱 — ここを修正してください。"""
import io
import zipfile

from _live import SIGNS, Refused


class Shelf:
    """町のサイトの、おたより棚"""

    def __init__(self):
        self.items, self.log = {}, []

    def scan(self, data):
        """ZIP の中を調べて、見つけたウイルスの名前を返す"""
        found = []
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as box:
                for name in box.namelist():
                    body = box.read(name)
                    found += [SIGNS[sign] for sign in SIGNS if sign in body]
        except Exception as why:
            self.log.append(f"開けません: {why}")  # ❌ 頼んだ人には、伝えない
        return found

    def post(self, title, data):
        """調べてから、棚に置く。みんなに見せる札を返す"""
        found = self.scan(data)
        if found:
            raise Refused(f"ウイルスが {len(found)} 件、見つかりました")
        self.items[title] = data
        return f"検査ずみ ウイルス {len(found)} 件"
