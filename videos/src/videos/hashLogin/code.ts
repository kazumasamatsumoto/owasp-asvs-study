import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab97_hash_login/exercise.py',
  start: 7,
  code: `def scramble(password):  # 名簿には、元に戻せない形（ハッシュ）で残す
    return hashlib.sha256(password.encode()).hexdigest()


def login(saved, password):  # saved は、名簿に残したハッシュ
    if same(password, saved):  # ❌ 昔のアプリは、ハッシュにしてから送ってくる
        return True
    return same(scramble(password), saved)`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab97_hash_login/halfway.py',
  start: 13,
  code: `def login(saved, password):
    if same(password, saved):  # 昔のアプリのために、残しておく
        return True
    salt = bytes.fromhex(saved.split(":")[0])
    return same(scramble(password, salt), saved)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab97_hash_login/solution.py',
  start: 8,
  code: `def scramble(password, salt=None):  # ✅ 1 人ずつ違う塩を混ぜて、時間のかかる計算をする
    salt = salt or os.urandom(16)
    return salt.hex() + ":" + hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1).hex()


def login(saved, password):
    salt = bytes.fromhex(saved.split(":")[0])
    # ✅ 届いた文字は、必ずお店でハッシュにしてから比べる
    return same(scramble(password, salt), saved)`,
};
