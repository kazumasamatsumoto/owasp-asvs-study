import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab176_owl_basket/exercise.py',
  start: 14,
  code: `    def scan(self, data):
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
        return f"検査ずみ ウイルス {len(found)} 件"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab176_owl_basket/solution.py',
  start: 18,
  code: `    def scan(self, data):
        """ZIP の中を調べて、見つけたウイルスの名前を返す"""
        found = []
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as box:
                for name in box.namelist():
                    body = box.read(name)
                    found += [SIGNS[sign] for sign in SIGNS if sign in body]
        except Exception as why:
            self.log.append(f"開けません: {why}")
            raise CannotScan from why  # ✅ 頼んだ人に、伝える
        return found

    def post(self, title, data):
        """調べてから、棚に置く。みんなに見せる札を返す"""
        try:
            found = self.scan(data)
        except CannotScan:
            raise Refused("調べられないので、置けません")  # ✅ 理由は、問わない
        if found:
            raise Refused(f"ウイルスが {len(found)} 件、見つかりました")
        self.items[title] = data
        return f"検査ずみ ウイルス {len(found)} 件"`,
};
