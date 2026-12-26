"""Lab 131: 開いたままのカーテン — ここを修正してください。"""


def create_board(app, owner, form):
    """「作る」を押した時"""
    visibility = form.get("visibility", "public")  # ❌ だれでも見える
    return app.add(owner, form, visibility)


def on_update(app):
    """アプリを新しくした日に、1 回だけ動く"""
    # ❌ 前からあるボードは、そのまま
