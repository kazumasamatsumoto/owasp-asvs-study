"""Lab 146: 「やめる」を押すと、買えるゲーム — 模範解答。"""
from _game import OK, ask_pin, check_pin


def approve(screen, family):
    """おうちの人の暗証番号を聞いて、結果の番号を返す（0 なら、買ってよい）"""
    result = ask_pin(screen)  # ✅ まず、番号をしまう
    if result != OK:          # ✅ それから、くらべる
        return result
    return check_pin(screen, family)
