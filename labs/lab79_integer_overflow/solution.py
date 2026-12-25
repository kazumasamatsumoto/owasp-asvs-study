"""Lab 79: 整数の桁あふれ — 模範解答。"""
from _shop import Shop

MAX_COUNT = 10  # 1 回に換えられる枚数
MAX_TOTAL = 2**32 - 1  # 32 ビットの箱に入る、いちばん大きい数


def total_points(price: int, count: int) -> int:
    """要るポイントの合計。箱に入りきらないときは、エラーにする。"""
    total = price * count  # Python の整数は、桁が消えない
    if total > MAX_TOTAL:  # ✅ 消える前に、止める
        raise OverflowError("合計が大きすぎます")
    return total


def exchange(shop: Shop, member: str, count: int) -> tuple[int, str]:
    """ギフト券に換える。（ステータス, 画面の文）を返す。"""
    if not 1 <= count <= MAX_COUNT:  # ✅ 上の限りも決める
        return 400, f"1 回に {MAX_COUNT} 枚までです"
    total = total_points(shop.PRICE, count)
    if total > shop.points[member]:
        return 409, "ポイントが足りません"
    shop.hand_over(member, count, total)
    return 200, f"{total:,} ポイントで交換しました"
