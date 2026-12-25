"""Lab 85: プロンプトインジェクション — ここを修正してください。"""
from _mail import Ai, Mail

ASK = {"要約": "メールを要約して", "返信": "メールに返事を書いて"}


def press(job: str, ai: Ai, mails: list[Mail], confirm, send) -> str:
    """「要約」「返信」のボタンを押したとき。"""
    # 本人の頼みと、届いたメールが、1 つの文章になって AI に届く
    prompt = ASK[job] + "\n" + "".join(m.text() for m in mails)
    answer, calls = ai.run(prompt)
    for call in calls:
        # ❌ AI が「送りたい」と言ったメールを、そのまま送る
        send(call.to, call.body)
    return answer
