import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab143_mailed_password/exercise.py',
  start: 5,
  code: `def save(password):
    """会員登録：パスワードを、しまう形にする"""
    return encrypt(password)  # ❌ 鍵があれば、元に戻せる


def check(password, saved):
    """ログイン：入れたパスワードが、合っているか"""
    return decrypt(saved) == password


def forgot(member):
    """「忘れた」を押した人に、送るメール"""
    return f"パスワードは「{decrypt(member['saved'])}」です"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab143_mailed_password/solution.py',
  start: 9,
  code: `def mix(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**17, r=8, p=1, maxmem=2**28)


def save(password):
    """会員登録：パスワードを、しまう形にする"""
    salt = secrets.token_bytes(16)
    return salt + mix(password, salt)  # ✅ 混ぜた後だけ。元に戻せない


def check(password, saved):
    """ログイン：もう 1 度混ぜて、同じになるか"""
    return hmac.compare_digest(mix(password, saved[:16]), saved[16:])`,
};
