"""Lab 89: 社内の部品と同じ名前 — ここを修正してください。"""
from _shelf import newest


def choose(name: str, company: dict, public: dict) -> dict | None:
    """名前を受け取って、どの部品を入れるかを決める。"""
    # ❌ 社内の棚と外の棚を混ぜて、版がいちばん大きいものを選ぶ
    found = company.get(name, []) + public.get(name, [])
    return newest(found)
