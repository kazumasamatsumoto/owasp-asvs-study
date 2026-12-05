"""Lab 35 用の、ブラウザのまねをする小さな部品（編集しない）。

本物のブラウザと同じく、
- よそのページの枠（iframe）に入れてよいかを、返事のヘッダで決める（CSP の frame-ancestors。無ければ X-Frame-Options）
- クリックは、見えるかどうか（opacity）に関係なく、いちばん上に重なった物に届く
- 枠の中のページには、ログイン中の Cookie がついて届く（SameSite=None の Cookie と同じ）
"""


def can_frame(headers: dict, page_origin: str, parent_origin: str) -> bool:
    """page_origin のページを、parent_origin のページの枠に表示してよいか。"""
    for part in headers.get("Content-Security-Policy", "").split(";"):
        words = part.split()
        if words and words[0] == "frame-ancestors":
            sources = words[1:]
            if "'none'" in sources:
                return False
            return any(s == "*" or s == parent_origin or (s == "'self'" and parent_origin == page_origin) for s in sources)
    xfo = headers.get("X-Frame-Options", "").upper()
    if xfo == "DENY":
        return False
    if xfo == "SAMEORIGIN":
        return parent_origin == page_origin
    return True


def top_layer(layers: list, x: int, y: int):
    """重なった物（下から順）のうち、(x, y) を含むいちばん上の物。透明（opacity 0）でもクリックは届く。"""
    for layer in reversed(layers):
        lx, ly, lw, lh = layer["rect"]
        if lx <= x < lx + lw and ly <= y < ly + lh:
            return layer
    return None


def visit_trap(app, user: str, parent_origin: str) -> dict:
    """parent_origin の罠のページを開いて、見えている「景品を受け取る」を押す。

    罠のページは、app の設定画面を透明な枠（opacity 0）で一番上に重ね、
    その「アカウントを削除」ボタンの真下に、見える「景品を受け取る」ボタンを置いている。
    """
    page = app.settings_page(user)
    shown = can_frame(page["headers"], app.ORIGIN, parent_origin)
    target = page["buttons"][0]
    decoy = {"what": "景品を受け取る", "rect": (target["x"], target["y"], target["w"], target["h"]), "opacity": 1}
    frame = {"what": "枠（iframe）", "rect": (0, 0, 1280, 720), "opacity": 0}
    x, y = target["x"] + target["w"] // 2, target["y"] + target["h"] // 2
    hit = top_layer([decoy, frame], x, y)

    pressed = None
    if hit is frame and shown:
        pressed = next(b for b in page["buttons"] if b["x"] <= x < b["x"] + b["w"] and b["y"] <= y < b["y"] + b["h"])
        app.press(user, pressed["action"])
    return {
        "seen": decoy["what"],
        "framed": shown,
        "clicked": pressed["label"] if pressed else ("（何も表示されていない枠）" if hit is frame else hit["what"]),
        "deleted": user in app.deleted,
    }
