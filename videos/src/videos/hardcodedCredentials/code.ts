import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab20_hardcoded_credentials/exercise.py',
  start: 5,
  code: `ADMIN_USER = "admin"
# ❌ 管理者のパスワードを、コードに直接書いている（コードを読める人は、誰でも入れる）
ADMIN_PASSWORD = "Shop-Admin-2024"`,
};

export const LOGIN: Snippet = {
  repo: 'labs',
  file: 'lab20_hardcoded_credentials/exercise.py',
  start: 16,
  code: `def admin_login(user: str, password: str, env: dict) -> bool:
    return user == ADMIN_USER and hmac.compare_digest(password.encode(), ADMIN_PASSWORD.encode())`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab20_hardcoded_credentials/solution.py',
  start: 14,
  code: `def admin_login(user: str, password: str, env: dict) -> bool:
    # V13.3.1: 秘密はコードに書かず、コードの外の置き場所（ここでは環境変数）から読む
    stored = env.get("ADMIN_PASSWORD_HASH", "")
    if not stored:
        return False  # 設定が無いときに、決まったパスワードで通したりしない
    salt_hex, hash_hex = stored.split(":")
    got = make_hash(password, bytes.fromhex(salt_hex)).split(":")[1]
    return user == ADMIN_USER and hmac.compare_digest(got, hash_hex)`,
};
