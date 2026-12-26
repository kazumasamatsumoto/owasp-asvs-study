import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab141_same_closet/exercise.py',
  start: 5,
  code: `def acceptable(password, name):
    """新しいパスワードを受け付けるか"""
    kinds = ["[A-Z]", "[a-z]", "[0-9]", "[^A-Za-z0-9]"]  # 大文字・小文字・数字・記号
    return len(password) >= 8 and all(re.search(k, password) for k in kinds)  # ❌ 形だけ`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab141_same_closet/solution.py',
  start: 4,
  code: `COMMON = {"winter", "fuyu", "spring", "haru", "summer", "natsu", "autumn", "aki",
          "password", "welcome", "qwerty", "yukidoke", "kyuyo"}  # 本物は 3,000 語以上


def acceptable(password, name):
    """新しいパスワードを受け付けるか"""
    core = re.sub("[^a-z]", "", password.lower())  # 数字と記号をはがす
    return 15 <= len(password) <= 128 and core not in COMMON | {name}  # ✅ 長さと中身`,
};
