"""Lab 85: プロンプトインジェクション — 模範解答。"""
from _mail import Ai, Mail

ASK = {"要約": "メールを要約して", "返信": "メールに返事を書いて"}
TOOLS = {"要約": [], "返信": ["送信"]}  # ボタンごとに、使ってよい操作


def press(job: str, ai: Ai, mails: list[Mail], confirm, send) -> str:
    """「要約」「返信」のボタンを押したとき。"""
    prompt = ASK[job] + "\n" + "".join(m.text() for m in mails)
    answer, calls = ai.run(prompt)
    for call in calls:
        # ✅ この仕事に要らない操作は、AI が何と言っても動かさない
        if call.tool not in TOOLS[job]:
            continue
        # ✅ 送る前に、宛先と中身を本人に見せて、聞く
        if confirm(call.to, call.body):
            send(call.to, call.body)
    return answer
