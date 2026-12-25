import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab100_tiny_exchange/exercise.py',
  start: 2,
  code: `from _wallet import RATE  # 1 ドル = 156 円


def to_cents(yen):  # 円 → ドル（1 セント単位）
    return round(yen * 100 / RATE)  # ❌ 端数は四捨五入


def to_yen(cents):  # ドル → 円（1 円単位）
    return round(cents * RATE / 100)  # ❌ 端数は四捨五入`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab100_tiny_exchange/halfway.py',
  start: 6,
  code: `def to_cents(yen):  # 誤差の出ない Decimal で計算する
    return int((Decimal(yen) * 100 / RATE).quantize(Decimal(1), ROUND_HALF_UP))


def to_yen(cents):
    return int((Decimal(cents) * RATE / 100).quantize(Decimal(1), ROUND_HALF_UP))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab100_tiny_exchange/solution.py',
  start: 5,
  code: `def to_cents(yen):
    return at_least_one(yen * 100 // RATE)  # ✅ 端数は切り捨て（整数だけで計算）


def to_yen(cents):
    return at_least_one(cents * RATE // 100)  # ✅ 戻すときも切り捨て


def at_least_one(amount):
    if amount < 1:  # ✅ 切り捨てて 0 になる両替は、断る
        raise ValueError("少なすぎて、両替できません")
    return amount`,
};
