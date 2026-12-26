import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab102_leftover_signpost/exercise.py',
  start: 4,
  code: `def open_page(cloud, dns):  # 福袋のページを、クラウドに作って案内する
    dns["fuku.mochi.example"] = cloud.create("mochi-fuku", lambda c, f: ("2026 年の福袋", None))


def close_page(cloud, dns):  # 福袋が終わったので、片付ける
    cloud.delete("mochi-fuku")  # ❌ ページは消したが、dns の案内が残っている


def login_cookie(sid):  # ❌ mochi.example で終わる、すべてのサイトに送られる
    return f"sid={sid}; Domain=mochi.example; Path=/; Secure; HttpOnly"`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab102_leftover_signpost/halfway.py',
  start: 8,
  code: `def close_page(cloud, dns):
    cloud.delete("mochi-fuku")  # dns の案内は、残したまま


def login_cookie(sid):  # Cookie だけ直した
    return f"__Host-sid={sid}; Path=/; Secure; HttpOnly"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab102_leftover_signpost/solution.py',
  start: 8,
  code: `def close_page(cloud, dns):
    del dns["fuku.mochi.example"]  # ✅ 先に、案内を消す
    cloud.delete("mochi-fuku")  # それから、ページを消す


def login_cookie(sid):  # ✅ ログインした www にだけ送られる
    return f"__Host-sid={sid}; Path=/; Secure; HttpOnly"`,
};
