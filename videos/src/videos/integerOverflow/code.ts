import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab79_integer_overflow/exercise.py',
  start: 6,
  code: `def total_points(price: int, count: int) -> int:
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
    return 200, f"{total:,} ポイントで交換しました"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab79_integer_overflow/solution.py',
  start: 4,
  code: `MAX_COUNT = 10  # 1 回に換えられる枚数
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
        return 409, "ポイントが足りません"`,
};
