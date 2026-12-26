"""架空の町のスマホ決済「ひだまりペイ」。手元のメモリの中だけで動き、通信はしない。

- お客さんは、お店の QR コードを読んで、払う金額を自分で打つ。
- 画面には数字のボタンしかない。でも、金額は文字として届くので、画面を通さずに、好きな文字を送れる。
- お店は「払えました」と出たら、品物を渡す。
"""
import random

_rng = random.Random(156)
# ふつうの支払い 240 件：（残高、打った金額）。残高が足りない人も交じる
NORMAL = [(_rng.randrange(1, 100) * 100, str(_rng.randrange(1, 800) * 10)) for _ in range(240)]
# だめな金額。直す前でも、全部断れる
WRONG = ["0", "-500", "501", "98000", "inf", "-inf", "abc", ""]

START = 500  # カゲロウさんの残高
# カゲロウさんが買いに行く、200 の品物の値段
_ITEMS = [("テレビ", 98_000), ("自転車", 64_000), ("腕時計", 128_000), ("コーヒー", 480), ("ゲーム機", 49_800), ("スーツ", 43_720)]
CART = [_ITEMS[i % 6] for i in range(200)]


def shopping(pay, first):
    """残高 500 円で、はじめに first と打って払い、その後 200 の品物を買いに行く。（残高の移り変わり, 買えた品物）を返す"""
    balance, seen, got = START, [START], []
    for name, text in [("はじめの 1 回", first), *[(n, str(y)) for n, y in CART]]:
        try:
            balance = pay(balance, text)
        except ValueError:
            continue  # 「払えません」。残高はそのまま
        seen.append(balance)
        if text != first:
            got.append((name, int(text)))
    return seen, got
