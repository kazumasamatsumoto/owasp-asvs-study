"""Lab164 の市のサイトを、直す前・直した後・期限を付けた版・版の番号でくらべる版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。市も人も架空のもの。結果は videos/recorded/lab164.json。

    python3 -I videos/scripts/record-lab164.py
"""
import json
import platform
import random
import sys
from pathlib import Path
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab164_occupied_sign"
OUT = ROOT / "videos" / "recorded" / "lab164.json"
sys.path.insert(0, str(LAB))
from _live import FISHING, HANAKO, KAGEROU, NEW, OLD, SHELTER, TARO, new_site  # noqa: E402

FLOOD, MORNING, VISITORS = 20 * 60 + 10, 30 * 60, 5200  # 20:10 に浸水、翌朝 6:00 まで。見に来る人の数は、この Lab で決めた値
LIMIT = 10  # 「編集中」の期限（分）


def fresh(source):
    env = {}
    exec(compile(source, "exercise.py", "exec"), env)
    return SimpleNamespace(**env)


def attempt(call, *args):
    try:
        return {"ok": call(*args)}
    except Exception as e:  # 記録のために、何のエラーかを書きとめる
        return {"error": f"{type(e).__name__}: {e}"}


def clock(t):
    return f"{t // 60 % 24}:{t % 60:02d}"


def night(source, leaver=KAGEROU):
    """leaver が全ページを開いて帰る。浸水の後、花子さんは 5 分おきに直そうとし、市民 5,200 人が案内を見る"""
    m, site, r = fresh(source), new_site(), random.Random(164)
    opened = [attempt(m.open_page, site, leaver, n) for n in site.pages]
    locked = sum(p["editing"] == leaver for p in site.pages.values())
    visits = sorted(r.randrange(FLOOD + 1, MORNING) for _ in range(VISITORS))
    tries, saved, wrong, first = 0, None, 0, None
    for t in range(FLOOD, MORNING):
        if saved is None and (t - FLOOD) % 5 == 0:
            tries += 1
            got = attempt(m.open_page, site, HANAKO, SHELTER)
            first = first or got
            if "ok" in got:
                m.save_page(site, HANAKO, SHELTER, NEW)
                saved = clock(t)
        wrong += visits.count(t) * (site.pages[SHELTER]["text"] == OLD)
    return {"pages": len(site.pages), "locked": locked, "refused": sum("error" in o for o in opened), "openOther": opened[SHELTER - 1],
            "openOwn": opened[FISHING - 1], "flood": clock(FLOOD), "hanako": first, "tries": tries, "saved": saved,
            "visitors": VISITORS, "wrong": wrong, "text": site.pages[SHELTER]["text"]}


def ordinary(source, days=365):
    """ふつうの 1 年。毎日 1 回、直せる人が開いて保存する"""
    m, site, r = fresh(source), new_site(), random.Random(164)
    right = 0
    for d in range(days):
        n = r.choice(list(site.pages))
        name = r.choice(sorted(site.pages[n]["editors"]))
        m.open_page(site, name, n)
        m.save_page(site, name, n, f"{d} 日目")
        right += site.pages[n]["text"] == f"{d} 日目"
    two = new_site()
    m.open_page(two, TARO, SHELTER)
    other = new_site()
    m.open_page(other, KAGEROU, SHELTER)
    return {"days": days, "right": right, "two": attempt(m.open_page, two, HANAKO, SHELTER),
            "write": attempt(m.save_page, other, KAGEROU, SHELTER, "うその案内"), "text": other.pages[SHELTER]["text"]}


def change(source, a, b):
    assert source.count(a) == 1, a
    return source.replace(a, b)


bad, good = (LAB / "exercise.py").read_text(), (LAB / "solution.py").read_text()


def with_limit(source):
    """「編集中」に、10 分の期限を付ける（site.now は、いまの時刻）"""
    source = change(source, 'if page["editing"] not in (None, name):', 'if page["editing"] not in (None, name) and site.now < page.get("until", 0):')
    line = '    page["editing"] = name'
    return change(source, line, f'    page["until"] = site.now + {LIMIT}\n{line}')


def limit():
    """太郎さんの開きっぱなしは、期限で外れる。期限だけだと、カゲロウさんが開き直し続ける"""
    m, site = fresh(with_limit(good)), new_site()
    site.now = FLOOD
    m.open_page(site, TARO, SHELTER)
    before = attempt(m.open_page, site, HANAKO, SHELTER)
    site.now += LIMIT
    after = attempt(m.open_page, site, HANAKO, SHELTER)
    only, busy, tries = fresh(with_limit(bad)), 0, 0
    site = new_site()
    for t in range(FLOOD, MORNING):
        site.now = t
        if (t - FLOOD) % (LIMIT - 1) == 0:  # 切れる 1 分前に、開き直す
            only.open_page(site, KAGEROU, SHELTER)
        if (t - FLOOD) % 5 == 0:
            tries += 1
            busy += "error" in attempt(only.open_page, site, HANAKO, SHELTER)
    return {"minutes": LIMIT, "before": before, "after": after, "onlyTries": tries, "onlyBusy": busy}


def version():
    """「編集中」で止めず、開いたときの版の番号を、保存のときにくらべる"""
    site = new_site()
    for p in site.pages.values():
        p["version"] = 1

    def open_page(name, number):
        return site.pages[number]["version"]

    def save_page(name, number, text, seen):
        page = site.pages[number]
        if name not in page["editors"]:
            raise PermissionError("このページは、直せません")
        if page["version"] != seen:
            raise ValueError("先に、ほかの人が直しています")
        page["text"], page["version"] = text, seen + 1

    for n in site.pages:
        open_page(KAGEROU, n)
    taro, hanako = open_page(TARO, SHELTER), open_page(HANAKO, SHELTER)
    first = attempt(save_page, HANAKO, SHELTER, NEW, hanako)
    second = attempt(save_page, TARO, SHELTER, OLD, taro)
    return {"seen": hanako, "hanako": first, "taro": second, "text": site.pages[SHELTER]["text"], "now": site.pages[SHELTER]["version"]}


record = {"python": platform.python_version(), "old": OLD, "new": NEW, "small": ordinary(bad), "exercise": night(bad), "solution": night(good),
          "forgot": night(good, TARO), "limit": limit(), "version": version()}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
