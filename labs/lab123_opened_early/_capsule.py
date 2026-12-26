"""架空のクラスの「5 年後に開く手紙」アプリ。全部メモリの中だけで動き、外には何も送らない。

- 人も手紙も架空のもの。クラスの人数（36 人）と、書いた日は、この演習で決めた値。
- 封筒（暗号にした手紙）は、書いた日に全員のスマホに配る。鍵は運営だけが持ち、5 年後に配る。
"""
import secrets

from mini_aes import gcm_decrypt

NONCE_LEN, TAG_LEN = 12, 16  # 封筒の形: nonce 12 バイト ＋ 暗号文 ＋ 改ざんを見つける印 16 バイト
TARO = ("五年後のぼくへ。元気ですか。仕事は、たのしいですか。朝は、ひとりで起きられますか。"
        "車は、もう買いましたか。みんなとは、まだ会っていますか。ぼくは、いま、とても元気です。")
HANAKO = "五年後のわたしへ。じつは、太郎くんのことが好きです。まだ、だれにも言っていません。"
OTHERS = ["ケーキ屋さんになれましたか。", "いまの会社を、辞めたいです。", "借金は、返せましたか。", "あの日のけんかを、後悔しています。", "家族には、言えないことがあります。", "ひとり暮らしは、さびしいです。"]


def letters():
    """[(出席番号, 名前, 書いた日, 手紙)]。1〜20 番は成人の日に、21〜36 番は次の日に書いた"""
    out = []
    for n in range(1, 37):
        name, text = f"{n} 番", f"五年後の自分へ。{n} 番です。{OTHERS[n % len(OTHERS)]}"
        if n == 7:
            name, text = "太郎", TARO
        if n == 12:
            name, text = "花子", HANAKO
        out.append((n, name, "2027-01-11" if n <= 20 else "2027-01-12", text))
    return out


def deliver(app):
    """全員の手紙を封筒にして、全員のスマホに配る。返すのは（運営の鍵, {出席番号: 封筒}）"""
    key = secrets.token_bytes(32)
    return key, {n: app.seal(key, day, text) for n, _, day, text in letters()}


def open_in_2032(key, envelope):
    """5 年後。運営が配った鍵で、封筒を開ける"""
    return gcm_decrypt(key, envelope[:NONCE_LEN], envelope[NONCE_LEN:]).decode()


def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))


def body(envelope):
    return envelope[NONCE_LEN:-TAG_LEN]


def peek(my_text, my_envelope, envelope):
    """鍵を使わずに読んでみる。使うのは、自分の手紙と、配られた封筒だけ。読めなければ None"""
    mask = xor(my_text.encode(), body(my_envelope))  # 自分の手紙と自分の封筒の差 ＝ 重ねた値
    try:
        return xor(body(envelope), mask).decode()
    except UnicodeDecodeError:
        return None
