"""Lab 175: ハリネズミの、合言葉 — ここを修正してください。"""
import hashlib
import hmac
import secrets

from _live import KEY, ROOMS, Refused


def answer(question):
    """鍵を使って、問題の答えを作る"""
    return hmac.new(KEY, question.encode(), hashlib.sha256).hexdigest()


class Door:
    """館の入り口の機械"""

    def __init__(self, name):
        self.name, self.asked, self.log = name, set(), []

    def prove(self, question):
        """「本物の扉ですか」と聞かれて、答える"""
        return answer(question)  # ❌ 本部の答えと、同じ物になる

    def ask(self):
        """「本物の本部ですか」と、問題を出す"""
        question = secrets.token_hex(16)
        self.asked.add(question)
        return question

    def open_all(self, question, reply):
        """答えが正しければ、全部の部屋を開ける"""
        if question not in self.asked:
            raise Refused("出していない問題です")
        self.asked.remove(question)  # 1 つの問題は、1 回だけ
        if not hmac.compare_digest(reply, answer(question)):
            raise Refused("合言葉が、ちがいます")
        self.log.append("本部が、開けました")
        return ROOMS


def head_office(door):
    """本部が、扉を確かめてから、開ける合図を送る"""
    mine = secrets.token_hex(16)
    if not hmac.compare_digest(door.prove(mine), answer(mine)):
        raise Refused("にせの扉です")
    question = door.ask()
    return door.open_all(question, answer(question))
