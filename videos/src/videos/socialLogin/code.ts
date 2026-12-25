import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab95_social_login/exercise.py',
  start: 4,
  code: `def login(shop, who):  # who は、外のサービスから届いた「だれがログインしたか」
    key = (who["service"], who["id"])
    if key not in shop.linked:
        # ❌ 同じメールアドレスの会員がいれば、その人だと思う
        shop.linked[key] = shop.find(who["email"]) or shop.join(who)
    return shop.linked[key]`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab95_social_login/halfway.py',
  start: 4,
  code: `def login(shop, who):  # who は、外のサービスから届いた「だれがログインしたか」
    key = who["id"]  # 番号だけで覚える
    if key not in shop.linked:
        if who["email_verified"] is not True:
            return None
        shop.linked[key] = shop.find(who["email"]) or shop.join(who)
    return shop.linked[key]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab95_social_login/solution.py',
  start: 4,
  code: `def login(shop, who):  # who は、外のサービスから届いた「だれがログインしたか」
    key = (who["service"], who["id"])  # ✅ サービスの名前と、番号の組で覚える
    if key not in shop.linked:
        # ✅ 持ち主だと確かめていないメールアドレスは、信じない
        if who["email_verified"] is not True:
            return None
        shop.linked[key] = shop.find(who["email"]) or shop.join(who)
    return shop.linked[key]`,
};
