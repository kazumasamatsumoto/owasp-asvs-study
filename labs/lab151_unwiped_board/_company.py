"""架空のお菓子の会社「ひだまり製菓」の、給料の振り込み。手元のメモリの中だけで動き、通信はしない。

- 名簿は 640 人。そのうち 23 人は、振込先の口座をまだ登録していない（入社したばかりの花子さんも）。
- 口座の番号は、どれも架空のもの。名簿で花子さんの 1 つ前は、太郎さん。
"""
import random

HANAKO = {"id": 901, "name": "花子", "pay": 213000}
TARO = {"id": 412, "name": "太郎", "pay": 287000}
TARO_ACCOUNT = "412-0007"


def _company():
    rng = random.Random(151)
    ids = [n for n in range(1, 639 + 1) if n != TARO["id"]]
    others = [{"id": n, "name": f"社員{n}", "pay": rng.randrange(190, 460) * 1000} for n in ids]
    rng.shuffle(others)
    at = 205  # 名簿のこの場所に、太郎さんと花子さんが並ぶ
    staff = others[:at] + [TARO, HANAKO] + others[at:]
    # いちばん前の人と太郎さんは、登録が済んでいる
    missing = {p["id"] for p in rng.sample([p for p in staff[1:] if p not in (TARO, HANAKO)], 22)} | {HANAKO["id"]}
    accounts = {p["id"]: f"{p['id']:03d}-{rng.randint(1000, 9999)}" for p in staff if p["id"] not in missing}
    accounts[TARO["id"]] = TARO_ACCOUNT
    return staff, accounts


STAFF, ACCOUNTS = _company()


def send(transfers):
    """銀行に渡す係。口座が空（None）の分は、送らずに保留にする"""
    return {"sent": [t for t in transfers if t[1] is not None], "held": [t for t in transfers if t[1] is None]}


def wrong(sent, accounts=ACCOUNTS):
    """本人の口座ではない所に送った分"""
    ids = {p["name"]: p["id"] for p in STAFF}
    return [t for t in sent if accounts.get(ids[t[0]]) != t[1]]


def shared(sent):
    """同じ口座が 2 回以上出てくる分（振り込みの前の点検に使う）"""
    seen = [t[1] for t in sent]
    return sorted({a for a in seen if seen.count(a) > 1})
