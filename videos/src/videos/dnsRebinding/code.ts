import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab92_dns_rebinding/exercise.py',
  start: 4,
  code: `def serve(request: dict, photos: list) -> tuple[int, list]:
    """家の写真置き場に、「写真をください」が届いたとき。"""
    # ❌ どの名前あてに来たか（request["host"]）を、見ていない
    return 200, photos`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab92_dns_rebinding/halfway.py',
  start: 4,
  code: `def serve(request: dict, photos: list) -> tuple[int, list]:
    """家の写真置き場に、「写真をください」が届いたとき。"""
    # 家の Wi-Fi の中（192.168.1.…）から来たときだけ、渡す
    if request["from"].startswith("192.168.1."):
        return 200, photos
    return 403, []`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab92_dns_rebinding/solution.py',
  start: 3,
  code: `MY_NAMES = {"album.home.arpa", "192.168.1.20"}  # この写真置き場の、本当の名前


def serve(request: dict, photos: list) -> tuple[int, list]:
    """家の写真置き場に、「写真をください」が届いたとき。"""
    # ✅ 自分の名前あてに来たのでなければ、断る
    if request.get("host") not in MY_NAMES:
        return 421, []
    return 200, photos`,
};
