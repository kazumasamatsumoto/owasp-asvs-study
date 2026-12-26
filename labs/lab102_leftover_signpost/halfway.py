"""Lab 102: 消したページの案内 — 惜しい直し方（これでは偽物のページが出る）。"""


def open_page(cloud, dns):
    dns["fuku.mochi.example"] = cloud.create("mochi-fuku", lambda c, f: ("2026 年の福袋", None))


def close_page(cloud, dns):
    cloud.delete("mochi-fuku")  # dns の案内は、残したまま


def login_cookie(sid):  # Cookie だけ直した
    return f"__Host-sid={sid}; Path=/; Secure; HttpOnly"
