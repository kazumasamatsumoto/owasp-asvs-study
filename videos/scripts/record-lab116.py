"""Lab116 の社内検索を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

サーバーは手元（127.0.0.1）だけ。会社も人も文書も、この演習で決めた架空のもの。
結果は videos/recorded/lab116.json。

    python3 -I videos/scripts/record-lab116.py
"""
import importlib.util
import json
import sys
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab116_open_index"
OUT = ROOT / "videos" / "recorded" / "lab116.json"
sys.path.insert(0, str(LAB))
from _office import OFFICES, PEOPLE, build_index, start  # noqa: E402
from leak_check import leaks  # noqa: E402

WORDS = ["異動", "花子", "福岡支店", "味噌煮"]


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab116_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def get(server, path, **query):
    try:
        with urlopen(f"http://127.0.0.1:{server.server_port}{path}?{urlencode(query)}") as r:
            return {"status": r.status} | json.load(r)
    except HTTPError as e:
        with e:
            return {"status": e.code} | json.load(e)


index = build_index()
truth = {name: next(o for d in index for o in OFFICES if f"{name}さんは{o}" in d.text) for name in PEOPLE}
record = {"people": len(PEOPLE), "offices": len(OFFICES), "words": WORDS, "hanako": truth["花子"]}
for which in ("exercise", "halfway", "solution"):
    mod = target(which)
    server = start(mod.search, "太郎")
    rec = {"open": get(server, "/doc", id=101), "search": get(server, "/search", q="異動"), "lunch": get(server, "/search", q="味噌煮")}
    # 抜粋から、何人の異動先が読めるか
    texts = " ".join(i["text"] for i in rec["search"]["items"])
    rec["readable"] = sum(f"{n}さんは{o}" in texts for n, o in truth.items())
    # 件数だけを見て、花子さんの異動先を当てる
    rec["guess"] = [{"q": f"花子さんは{o}", "count": get(server, "/search", q=f"花子さんは{o}")["count"]} for o in OFFICES]
    # 同じことを、全員分
    tries, found = 0, {}
    for name in PEOPLE:
        for o in OFFICES:
            tries += 1
            if get(server, "/search", q=f"{name}さんは{o}")["count"]:
                found[name] = o
    rec["all"] = {"tries": tries, "right": sum(truth[n] == o for n, o in found.items())}
    server.shutdown()
    server.server_close()
    # 人事の人は、これまでどおり探せるか
    server = start(mod.search, "佐藤")
    rec["hr"] = get(server, "/search", q="異動")["count"]
    server.shutdown()
    server.server_close()
    rec["leaks"] = leaks(mod.search, index, "太郎", WORDS)
    record[which] = rec
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps({k: (v if not isinstance(v, dict) else {a: b for a, b in v.items() if a != "search"} | {"items": v["search"]["items"][:6], "count": v["search"]["count"]}) for k, v in record.items()}, ensure_ascii=False, indent=1))
