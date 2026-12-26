"""Lab 102: 消したページの案内 — 模範解答。"""


def open_page(cloud, dns):
    dns["fuku.mochi.example"] = cloud.create("mochi-fuku", lambda c, f: ("2026 年の福袋", None))


def close_page(cloud, dns):
    del dns["fuku.mochi.example"]  # ✅ 先に、案内を消す
    cloud.delete("mochi-fuku")  # それから、ページを消す


def login_cookie(sid):  # ✅ ログインした www にだけ送られる
    return f"__Host-sid={sid}; Path=/; Secure; HttpOnly"
