import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab108_poisoned_cache/exercise.py',
  start: 4,
  code: `def buy_url(headers):
    host = headers.get("X-Forwarded-Host")  # ❌ 送った人が書ける
    if not host:
        host = headers["Host"]
    return f"https://{host}/buy"`,
};

export const CACHE: Snippet = {
  repo: 'labs',
  file: 'lab108_poisoned_cache/_site.py',
  start: 27,
  code: `        key = (name, path)  # 同じページか。ほかのヘッダは見ない
        if key in self.shelf and self.now < self.shelf[key][0]:
            return 200, "HIT", self.shelf[key][1]  # 置いてある返事
        body = page(self.app, headers)  # お店に聞く
        self.shelf[key] = (self.now + KEEP_SECONDS, body)
        return 200, "MISS", body`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab108_poisoned_cache/halfway.py',
  start: 4,
  code: `def buy_url(headers):
    host = headers["Host"]  # 名前が違えば、入口で断られる
    return f"https://{host}/buy"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab108_poisoned_cache/solution.py',
  start: 3,
  code: `SHOP = "https://fuku.example"  # ✅ 設定に書いた、自分のお店


def buy_url(headers):
    return f"{SHOP}/buy"  # ✅ 届いたヘッダは使わない`,
};
