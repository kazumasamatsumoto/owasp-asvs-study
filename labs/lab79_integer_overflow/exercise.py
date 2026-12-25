"""Lab 79: 整数の桁あふれ — ここを修正してください。"""
from ctypes import c_uint32
from _shop import Shop


def total_points(price: int, count: int) -> int:
    """要るポイントの合計。計算は、多くの言語の int と同じ 32 ビットの箱でする。"""
    # ❌ 箱に入りきらない上の桁は、エラーも出ずに消える
    return c_uint32(price * count).value


def exchange(shop: Shop, member: str, count: int) -> tuple[int, str]:
    """ギフト券に換える。（ステータス, 画面の文）を返す。"""
    if count < 1:  # ❌ 上の限りを決めていない
        return 400, "枚数が正しくありません"
    total = total_points(shop.PRICE, count)
    if total > shop.points[member]:
        return 409, "ポイントが足りません"
    shop.hand_over(member, count, total)
    return 200, f"{total:,} ポイントで交換しました"
