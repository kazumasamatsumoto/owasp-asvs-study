"""Lab 102: 消したページの案内 — ここを修正してください。"""


def open_page(cloud, dns):  # 福袋のページを、クラウドに作って案内する
    dns["fuku.mochi.example"] = cloud.create("mochi-fuku", lambda c, f: ("2026 年の福袋", None))


def close_page(cloud, dns):  # 福袋が終わったので、片付ける
    cloud.delete("mochi-fuku")  # ❌ ページは消したが、dns の案内が残っている


def login_cookie(sid):  # ❌ mochi.example で終わる、すべてのサイトに送られる
    return f"sid={sid}; Domain=mochi.example; Path=/; Secure; HttpOnly"
