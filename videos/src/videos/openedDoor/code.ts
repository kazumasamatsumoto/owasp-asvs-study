import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab129_opened_door/exercise.py',
  start: 4,
  code: `def cancel_page(camp, method, token, agent):
    """メールの「予約を取り消す」のリンクが、開かれたとき"""
    booking = camp.find(token)
    if booking is None:
        return "このリンクは 使えません"
    booking["status"] = "取り消し"  # ❌ 開かれただけで、取り消す
    return "予約を 取り消しました"`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab129_opened_door/halfway.py',
  start: 4,
  code: `def cancel_page(camp, method, token, agent):
    """メールの「予約を取り消す」のリンクが、開かれたとき"""
    if "Scanner" in agent:
        return "点検は お断りです"
    booking = camp.find(token)
    if booking is None:
        return "このリンクは 使えません"
    booking["status"] = "取り消し"
    return "予約を 取り消しました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab129_opened_door/solution.py',
  start: 2,
  code: `BUTTON = '<form method="post"><button>予約を取り消す</button></form>'


def cancel_page(camp, method, token, agent):
    """メールの「予約を取り消す」のリンクが、開かれたとき"""
    booking = camp.find(token)
    if booking is None:
        return "このリンクは 使えません"
    if method != "POST":
        return "本当に 取り消しますか？" + BUTTON  # ✅ 見せるだけ
    booking["status"] = "取り消し"
    return "予約を 取り消しました"`,
};
