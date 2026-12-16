"""Lab 46: 誤った認可（条件の書き間違い） — ここを修正してください。"""


def can_approve(user: dict, req: dict) -> bool:
    # ❌ 「経理か部長で、しかも本人の申請ではない」のつもり
    return user["role"] == "accounting" or "manager" and req["owner"] != user["name"]


class Expenses:
    def __init__(self):
        # 作り物の社員と申請。役職はサーバーの名簿から引く（送られた値は使わない）
        self.users = {
            "alice": {"name": "alice", "role": "manager"},
            "carol": {"name": "carol", "role": "accounting"},
            "bob": {"name": "bob", "role": "staff"},
            "mallory": {"name": "mallory", "role": "staff"},
        }
        self.requests = {
            owner: {"owner": owner, "yen": yen, "approved_by": None}
            for owner, yen in {"alice": 20000, "carol": 80000, "bob": 300000, "mallory": 50000}.items()
        }

    def approve(self, login: str, owner: str) -> dict:
        req = self.requests[owner]
        if not can_approve(self.users[login], req):
            return {"ok": False, "reason": "承認する権限がない"}
        req["approved_by"] = login
        return {"ok": True, "yen": req["yen"]}
