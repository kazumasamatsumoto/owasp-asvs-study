"""架空の同窓会アプリ「みなと中学 同窓会」。手元のメモリの中だけで動き、通信はしない。

- 会員は 400 人。設定のページで「住所を、同窓生に見せますか？」と聞く。
- 答えは、「はい」なら文字の "true"、「いいえ」なら文字の "false" で届く（フォームで届くものは、ぜんぶ文字）。
- まだ答えていない人の住所は、見せない。
"""
import random

FAMILY = ["佐藤", "鈴木", "高橋", "田中", "伊藤", "渡辺", "山本", "中村", "小林", "加藤"]
GIVEN = ["太郎", "次郎", "健一", "直樹", "美咲", "陽子", "由美", "恵子", "大輔", "真理"]


def members():
    """400 人の会員と、設定のページから届いた答え。先頭は、花子さん（答えは「いいえ」）"""
    rnd = random.Random(145)
    answers = ["true"] * 150 + ["false"] * 189 + [None] * 60
    rnd.shuffle(answers)
    people = [{"name": "山田 花子", "address": "みなと市 桜町 3-14", "show": False}]
    for _ in answers:
        people.append({
            "name": f"{rnd.choice(FAMILY)} {rnd.choice(GIVEN)}",
            "address": f"みなと市 {rnd.choice(['桜町', '港町', '緑町', '本町'])} {rnd.randint(1, 9)}-{rnd.randint(1, 40)}",
            "show": False,
        })
    return people, ["false"] + answers


def roster(people):
    """同窓生なら、だれでも見られる名簿"""
    return [(p["name"], p["address"] if p["show"] else "（見せない）") for p in people]
