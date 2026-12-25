import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab67_fail_open/exercise.py',
  start: 5,
  code: `def order(price: int, card: str) -> tuple[int, str]:
    """ギフト券で払う注文を受け取り、（番号, 結果）を返す。"""
    try:
        if balance(card) < price:
            return 402, "残高が足りません"
    except Exception:
        # ❌ 確かめられない日も、お客さんを待たせたくない
        pass
    return 200, "支払い済み。ケーキを発送します"`,
};

export const GIFT: Snippet = {
  repo: 'labs',
  file: 'lab67_fail_open/_gift.py',
  start: 7,
  code: `def balance(number: str) -> int:
    if state["down"]:
        raise ConnectionError("残高の係につながらない")
    # 数字に読めない番号だと、int がエラーを出す
    return CARDS.get(int(number), 0)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab67_fail_open/solution.py',
  start: 5,
  code: `def order(price: int, card: str) -> tuple[int, str]:
    """ギフト券で払う注文を受け取り、（番号, 結果）を返す。"""
    try:
        left = balance(card)
    except Exception:
        # ✅ 確かめられなかったら、売らずに止める
        return 503, "確かめられません。注文は受けていません"
    if left < price:
        return 402, "残高が足りません"
    return 200, "支払い済み。ケーキを発送します"`,
};
