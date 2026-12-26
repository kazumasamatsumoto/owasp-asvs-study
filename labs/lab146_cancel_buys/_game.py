"""架空のゲーム「どうぶつ島」の、宝石のお店。手元のメモリの中だけで動き、通信も支払いもしない。

- 宝石を買うには、おうちの人の暗証番号（4 けた）がいる。
- 暗証番号の画面の結果は、番号で返る。0 は「だめな所なし」。1 から上は、だめだった理由。
"""
import hmac

OK = 0       # だめな所なし
WRONG = 1    # 暗証番号がちがう
CANCEL = 2   # 「やめる」を押した
TIMEOUT = 3  # 60 秒、何も押さなかった

PRICE = 9800  # 宝石 1 箱の値段（円）


def new_family():
    """花子さん（お母さん）と、小学 4 年生の太郎くんの家。暗証番号は、花子さんだけが知っている"""
    return {"pin": "4186", "boxes": 0, "yen": 0}


def ask_pin(screen):
    """暗証番号の画面を出す。番号が入力されたら OK、入力されなかったら、その理由"""
    if screen["button"] == "cancel":
        return CANCEL
    if screen["button"] == "timeout":
        return TIMEOUT
    return OK


def check_pin(screen, family):
    """入力された暗証番号が、合っているか"""
    return OK if hmac.compare_digest(screen["pin"].encode(), family["pin"].encode()) else WRONG


def buy(approve, family, screen):
    """「9,800 円で買う」を押した時の処理。approve の返事が OK なら、代金を足して、宝石を渡す"""
    if approve(screen, family) == OK:
        family["boxes"] += 1
        family["yen"] += PRICE
        return "買いました"
    return "買えませんでした"
