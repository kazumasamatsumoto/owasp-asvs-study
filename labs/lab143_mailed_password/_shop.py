"""架空の「りんごのお取り寄せの店」。手元のメモリの中だけで動き、メールも通信も出さない。

- 会員は 300 人。パスワードは 1 人ずつ違い、どれも当てずっぽうでは当たらない長さ。
- 暗号は、標準ライブラリだけで作った小さな代わり（鍵つきの HMAC-SHA256 で作った乱数列を重ね、改ざんの印を付ける）。
  本物では AES-GCM などを使う。この Lab の弱点は暗号の弱さではなく、「鍵があれば元に戻せる」こと。
- 店も人もパスワードも、架空のもの。
"""
import hashlib
import hmac
import random
import secrets
import time

KEY = secrets.token_bytes(32)  # 店の設定ファイルに書いてある鍵
HANAKO = "shiro-to-sanpo-0403"
WORDS = "sora umi yama kawa hana tori kaze yuki tsuki hoshi mori ishi kumo ame niji taki".split()


def _stream(key, nonce, size):
    blocks = (hmac.digest(key, nonce + i.to_bytes(4, "big"), "sha256") for i in range(size // 32 + 1))
    return b"".join(blocks)[:size]


def encrypt(text, key=None):
    key, nonce, raw = key or KEY, secrets.token_bytes(16), text.encode()
    body = bytes(a ^ b for a, b in zip(raw, _stream(key, nonce, len(raw))))
    return nonce + hmac.digest(key, nonce + body, "sha256")[:16] + body


def decrypt(saved, key=None):
    key, nonce, tag, body = key or KEY, saved[:16], saved[16:32], saved[32:]
    if not hmac.compare_digest(tag, hmac.digest(key, nonce + body, "sha256")[:16]):
        raise ValueError("この鍵では、開きません")
    return bytes(a ^ b for a, b in zip(body, _stream(key, nonce, len(body)))).decode()


def people(count=300):
    """[(名前, その人が決めたパスワード)]。先頭は花子さん"""
    rnd = random.Random(143)
    rest = [(f"member{i:03}", "-".join(rnd.sample(WORDS, 3)) + f"-{rnd.randrange(10000):04}") for i in range(2, count + 1)]
    return [("hanako", HANAKO), *rest]


def new_link(member):
    """新しいパスワードを決めるページの、使い捨ての URL。店に残すのは、合い言葉のハッシュと期限だけ"""
    token = secrets.token_urlsafe(32)
    member["reset"] = (hashlib.sha256(token.encode()).digest(), time.time() + 600)
    return f"https://ringo.example/reset?t={token}"


def use_link(member, token):
    """合い言葉が正しく、期限の中なら True。1 回使うと、もう使えない"""
    digest, until = member.get("reset", (b"", 0))
    ok = hmac.compare_digest(digest, hashlib.sha256(token.encode()).digest()) and time.time() < until
    if ok:
        del member["reset"]
    return ok


def thief(backup):
    """盗んだバックアップ（名簿と設定ファイル）だけを使って、パスワードを元に戻してみる"""
    found = {}
    for name, saved in backup["members"].items():
        try:
            found[name] = decrypt(saved, backup["settings"]["key"])
        except ValueError:
            pass
    return found


def album_login(name, password):
    """別の会社の、写真アルバム。花子さんは、同じパスワードを使っていた"""
    return (200, "花子さんの写真、2,140 枚") if (name, password) == ("hanako", HANAKO) else (401, "ログインできません")
