import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab173_kitchen_door/exercise.py',
  start: 5,
  code: `def app_login(number, pin):
    """アプリ"""
    member = MEMBERS[number]
    if member.misses >= LIMIT:
        raise Refused("止めました。窓口へ、どうぞ")
    if pin != member.pin:
        member.misses += 1
        raise Refused("暗証番号が、ちがいます")
    member.misses = 0
    return member


def phone_login(number, pin):
    """電話の自動音声"""
    member = MEMBERS[number]
    if pin != member.pin:
        raise Refused("暗証番号が、ちがいます")  # ❌ 何回目かを、数えていない
    return member`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab173_kitchen_door/solution.py',
  start: 5,
  code: `def check_pin(number, pin):
    """暗証番号を見るのは、ここだけ"""
    member = MEMBERS[number]
    if member.misses >= LIMIT:
        raise Refused("止めました。窓口へ、どうぞ")
    if pin != member.pin:
        member.misses += 1  # ✅ どの入り口でも、同じ数に足す
        raise Refused("暗証番号が、ちがいます")
    member.misses = 0
    return member


def app_login(number, pin):
    """アプリ"""
    return check_pin(number, pin)


def phone_login(number, pin):
    """電話の自動音声"""
    return check_pin(number, pin)  # ✅`,
};
