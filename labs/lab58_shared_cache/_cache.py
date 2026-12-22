"""手元のメモリの中だけの「共有キャッシュ（CDN やリバースプロキシ）」（通信はしない）。

一度もらった返事を URL（パス）ごとに置いておき、次に同じ URL が来たら、アプリに聞かずにそれを返す。
だれが来たか（Cookie）は見ない。返事の Cache-Control に no-store か private があれば、置かない。
書いていなければ置く、という設定にしてある（nginx の proxy_cache_valid 200 60s; と同じ考え方。
時間がたつと捨てる動きは、このまねでは省いた）。
"""


class SharedCache:
    def __init__(self, app):
        self.app = app
        self.box = {}  # パス → 返事
        self.log = []  # 1 回ごとの記録

    def get(self, path: str, sid: str | None = None) -> dict:
        if path in self.box:
            res, mark = self.box[path], "HIT"  # アプリには聞かない
        else:
            res, mark = self.app(path, sid), "MISS"
            rule = res["headers"].get("Cache-Control", "")
            if res["status"] == 200 and "no-store" not in rule and "private" not in rule:
                self.box[path] = res
        self.log.append({"path": path, "sid": sid, "cache": mark, "status": res["status"], "body": res["body"]})
        return res
