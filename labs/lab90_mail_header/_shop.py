"""おもちのお店「福田屋」のお問い合わせフォームの、まわりの部品。お店も人も架空のもの。通信はせず、メールはメモリの中の受信箱に入るだけ。

メールは「ヘッダ（1 行に 1 つ）→ 空の行 → 本文」の文字。配る係（deliver）は、ヘッダの To・Cc・Bcc を読んで配る。
"""
from email import message_from_string, policy
from email.utils import getaddresses
from urllib.parse import parse_qs, quote

SHOP = "info@fukudaya.example"
SUBJECT = "福田屋 お問い合わせ"
TOWN = [f"user{n:03}@example.com" for n in range(1, 121)]  # 攻撃者が持っている、知らない人 120 人のアドレス

NORMAL = "email=" + quote("hanako@example.com") + "&message=" + quote("のし餅は、30 日に受け取れますか？")
SPAM = "【福田屋】お年玉 1 万円プレゼント！ 受け取りはこちら https://otoshidama.example/"
# メールアドレスの欄に、改行（%0D%0A）と、Bcc の行を書き足したもの
ATTACK = "email=" + quote("taro@example.com\r\nBcc: " + ", ".join(TOWN)) + "&message=" + quote(SPAM)


def deliver(raw: str) -> dict:
    """メールを読んで、宛先の受信箱に 1 通ずつ入れる。Bcc の行は、配る前に消す（本物のメールと同じ）。"""
    mail = message_from_string(raw, policy=policy.default)
    fields = [str(v) for name in ("To", "Cc", "Bcc") for v in mail.get_all(name, [])]
    body = mail.get_content() if mail["Content-Transfer-Encoding"] else mail.get_payload()
    copy = {"from": str(mail["From"]), "subject": str(mail["Subject"]), "reply_to": str(mail["Reply-To"]), "body": body.strip()}
    return {address: copy for _, address in getaddresses(fields)}


def post(build_mail, body: str) -> tuple[str, dict]:
    """フォームの送信を受け取って、build_mail が作ったメールを配る。画面の文と、届いた受信箱を返す。"""
    form = {k: v[0] for k, v in parse_qs(body).items()}
    raw = build_mail(form["email"], form["message"])
    if raw is None:
        return "メールアドレスを確かめてください", {}
    return "お問い合わせを送りました", deliver(raw)
