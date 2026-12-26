"""Lab 146: 「やめる」を押すと、買えるゲーム — ここを修正してください。"""
from _game import OK, ask_pin, check_pin


def approve(screen, family):
    """おうちの人の暗証番号を聞いて、結果の番号を返す（0 なら、買ってよい）"""
    if result := ask_pin(screen) == OK:  # ❌ 番号ではなく、「OK か？」の答えが入る
        result = check_pin(screen, family)
    return result
