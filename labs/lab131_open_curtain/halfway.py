"""Lab 131: 開いたままのカーテン — 惜しい直し方。これから作る分の初期設定だけを変える。"""


def create_board(app, owner, form):
    """「作る」を押した時"""
    visibility = form.get("visibility", "private")
    return app.add(owner, form, visibility)


def on_update(app):
    """アプリを新しくした日に、1 回だけ動く"""
