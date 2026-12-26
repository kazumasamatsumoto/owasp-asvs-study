"""Lab 143: 金庫の中の紙 — ここを修正してください。"""
from _shop import decrypt, encrypt


def save(password):
    """会員登録：パスワードを、しまう形にする"""
    return encrypt(password)  # ❌ 鍵があれば、元に戻せる


def check(password, saved):
    """ログイン：入れたパスワードが、合っているか"""
    return decrypt(saved) == password


def forgot(member):
    """「忘れた」を押した人に、送るメール"""
    return f"パスワードは「{decrypt(member['saved'])}」です"
