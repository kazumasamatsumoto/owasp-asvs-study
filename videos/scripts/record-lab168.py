"""Lab168 の、祝電を刷る機械を、直す前・直した後・入れ子の段だけを数える版で動かして録る。

手元の Python だけで動かす（ネットワークにはつながない）。会社も人も架空のもの。結果は videos/recorded/lab168.json。

    python3 -I videos/scripts/record-lab168.py
"""
import json
import platform
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab168_hamster_seeds"
OUT = ROOT / "videos" / "recorded" / "lab168.json"
sys.path.insert(0, str(LAB))
from _live import MAX_INPUT, MEMORY, PART, Down, Refused, new_office, print_all, read  # noqa: E402

GUESTS = 124  # その朝の、祝電の数（この Lab で決めた値）
REBOOTS = 3  # 機械を入れ直した回数（この Lab で決めた値）
YEAR = 3_000  # ふつうの 1 年の、祝電の数（この Lab で決めた値）


def load(name):
    env = {}
    exec(compile((LAB / f"{name}.py").read_text(), f"{name}.py", "exec"), env)
    return env["write_out"]


def three_steps(text, words, paper, depth=0):
    """クイズ：入れ子を、3 段までにする（長さは見ない）"""
    for part in PART.findall(text):
        if part in words:
            if depth == 3:
                raise Refused("入れ子が、深すぎます")
            three_steps(words[part], words, paper, depth + 1)
        else:
            paper.write(part)


def doc(words, body):
    return "\n".join(["<!DOCTYPE d [", *(f'<!ENTITY {k} "{v}">' for k, v in words), f"]><d>{body}</d>"])


def sizes(xml):
    """広げないで、できあがりの字の数を計算する"""
    body, words = read(xml)
    n = {}
    count = lambda text: sum(n[p] if p in n else len(p) for p in PART.findall(text))  # noqa: E731
    for name, value in words.items():
        n[name] = count(value)
    return [*n.values(), count(body)]


def happy(i):
    pair = f"新郎 {i} さん・新婦 {i} さん"
    xml = doc([("h", pair), ("o", "&h;、ご結婚おめでとうございます")], "&o;。&h;の、末永い お幸せを お祈りします。")
    return xml, f"{pair}、ご結婚おめでとうございます。{pair}の、末永い お幸せを お祈りします。"


names = "abcdefghi"
LAUGH = doc([("a", "笑" * 10), *((n, f"&{p};" * 10) for p, n in zip(names, names[1:]))], "&i;")


def wide():
    """3 段だけで、できるだけ大きくなる電報。2,000 字の中で、4 つの繰り返しの数を選ぶ"""
    def make(k, m):
        rest = lambda p: doc([("a", "笑" * k), ("b", "&a;" * m), ("c", "&b;" * m)], "&c;" * p)  # noqa: E731
        p = (MAX_INPUT - len(rest(0))) // 3
        return rest(p) if p > 0 else None
    docs = [d for k in range(400, 600, 10) for m in range(130, 190, 4) if (d := make(k, m))]
    return max(docs, key=lambda d: sizes(d)[-1])


def morning(write_out, evil, reboots=REBOOTS):
    """朝。いたずらの電報が先頭で、後ろに 124 通。機械が止まるたびに、入れ直す"""
    pairs = [happy(i) for i in range(1, GUESTS + 1)]
    office = new_office(evil, *(xml for xml, _ in pairs))
    downs, start = [], time.perf_counter()
    for _ in range(1 + reboots):
        try:
            print_all(office, write_out)
            break
        except Down as e:
            downs.append(str(e))
    seconds = time.perf_counter() - start
    right = sum(p.head == want for p, (_, want) in zip(office.printed, pairs)) if len(office.printed) == GUESTS else 0
    return {"downs": len(downs), "why": downs[:1], "left": len(office.queue), "printed": len(office.printed), "right": right,
            "refused": office.refused, "seconds": round(seconds / max(1, len(downs)), 2)}


def year(write_out):
    pairs = [happy(i) for i in range(1, YEAR + 1)]
    office = new_office(*(xml for xml, _ in pairs))
    print_all(office, write_out)
    return {"sent": YEAR, "right": sum(p.head == want for p, (_, want) in zip(office.printed, pairs)), "longest": max(map(len, office.printed))}


bad, good = load("exercise"), load("solution")
WIDE = wide()
loop = new_office(doc([("a", "&a;")], "&a;"), "笑" * (MAX_INPUT + 1))
print_all(loop, bad)
seeds = [2 ** d for d in range(30)]
record = {
    "python": platform.python_version(), "memoryMB": MEMORY // 1024 ** 2, "maxInput": MAX_INPUT, "guests": GUESTS, "reboots": REBOOTS,
    "seeds": {"day10": seeds[9], "day20": seeds[19], "day30": seeds[29]},
    "laugh": {"xml": LAUGH, "chars": len(LAUGH), "lines": LAUGH.count("\n") + 1, "sizes": sizes(LAUGH), "bytes": sizes(LAUGH)[-1] * len("笑".encode())},
    "refusedBefore": loop.refused,
    "exercise": morning(bad, LAUGH), "solution": morning(good, LAUGH), "year": year(bad), "yearGood": year(good),
    "wide": {"chars": len(WIDE), "words": len(read(WIDE)[1]), "size": sizes(WIDE)[-1]},
    "stepsLaugh": morning(three_steps, LAUGH), "stepsWide": morning(three_steps, WIDE, 0), "goodWide": morning(good, WIDE),
}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
