"""Lab 131: 開いたままのカーテン — 模範解答。"""


def create_board(app, owner, form):
    """「作る」を押した時"""
    visibility = form.get("visibility", "private")  # ✅ 仲間だけ
    return app.add(owner, form, visibility)


def on_update(app):
    """アプリを新しくした日に、1 回だけ動く"""
    for board in app.boards:
        if not board.chosen:  # ✅ 自分で選んでいないボードは 閉じる
            board.visibility = "private"
            app.mail(board.owner, "仲間だけに 変えました")
