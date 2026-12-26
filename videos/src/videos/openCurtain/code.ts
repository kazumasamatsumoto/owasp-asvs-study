import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab131_open_curtain/exercise.py',
  start: 4,
  code: `def create_board(app, owner, form):
    """「作る」を押した時"""
    visibility = form.get("visibility", "public")  # ❌ だれでも見える
    return app.add(owner, form, visibility)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab131_open_curtain/solution.py',
  start: 4,
  code: `def create_board(app, owner, form):
    """「作る」を押した時"""
    visibility = form.get("visibility", "private")  # ✅ 仲間だけ
    return app.add(owner, form, visibility)`,
};

export const UPDATE: Snippet = {
  repo: 'labs',
  file: 'lab131_open_curtain/solution.py',
  start: 10,
  code: `def on_update(app):
    """アプリを新しくした日に、1 回だけ動く"""
    for board in app.boards:
        if not board.chosen:  # ✅ 自分で選んでいないボードは 閉じる
            board.visibility = "private"
            app.mail(board.owner, "仲間だけに 変えました")`,
};
