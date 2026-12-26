"""架空の携帯電話の会社「そらモバイル」の、SIM の再発行。手元のメモリの中だけで動き、通信はしない。

- 契約は 2,400 件。電話番号は 090-0000-0000 から 090-0000-9999 の中にある（どれも架空の番号）。
- 花子さんの番号は 090-0000-0823。
"""
import random

HANAKO = "090-0000-0823"
ALL_NUMBERS = [f"090-0000-{n:04d}" for n in range(10000)]
SENT = "新しい SIM を お送りします"


def _contracts():
    rng = random.Random(150)
    others = [n for n in ALL_NUMBERS if n != HANAKO]
    numbers = sorted(rng.sample(others, 2399) + [HANAKO])
    return {n: {"birthday": f"{rng.randint(1950, 2005)}-{rng.randint(1, 12):02d}-{rng.randint(1, 28):02d}",
                "pin": f"{rng.randint(1, 9999):04d}", "address": f"ひだまり市 {i + 1} 番地"} for i, n in enumerate(numbers)}


CONTRACTS = _contracts()


def has_contract(form):
    return None if form["number"] in CONTRACTS else "この番号の契約は ありません"


def birthday_matches(form):
    return None if CONTRACTS[form["number"]]["birthday"] == form["birthday"] else "生年月日が 違います"


def pin_matches(form):
    return None if CONTRACTS[form["number"]]["pin"] == form["pin"] else "暗証番号が 違います"


def address_matches(form):
    return None if CONTRACTS[form["number"]]["address"] == form["address"] else "住所が 違います"


def right_form(number):
    """契約した本人の申し込み"""
    return {"number": number, **CONTRACTS[number]}


def wrong_form(number):
    """電話番号しか知らない人の申し込み。ほかは、でたらめ（同じ値の契約は無い）"""
    return {"number": number, "birthday": "2000-01-31", "pin": "0000", "address": "どこかの町 1 番地"}


def reissue(refuse_reason, form, log=None):
    """申し込みの画面に出る返事"""
    return refuse_reason(form, [] if log is None else log) or SENT
