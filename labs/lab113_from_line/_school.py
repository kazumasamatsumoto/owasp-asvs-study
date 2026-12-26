"""架空の「みなと小学校」の、お知らせメールの受付。校長先生から届いたメールを、保護者全員に配る。

- 学校も人もドメインも架空のもの（.example と、説明用に決められた IP アドレスだけを使う）。手元だけで動き、外とは通信しない。
- 保護者 480 人は、この演習で決めた値。DNS の代わりに、下の TXT を読む。
"""
from typing import NamedTuple

PARENTS = 480
KOCHO = "kocho@minato-es.example"

# DNS に公開されている「このドメインのメールは、このサーバーから送ります」という一覧（SPF）
TXT = {
    "minato-es.example": "v=spf1 ip4:192.0.2.10 -all",
    "taro.example": "v=spf1 ip4:198.51.100.7 -all",
}


class Mail(NamedTuple):
    raw: str       # メールの中身（便せん）。From: の行も、送る人が書く
    envelope: str  # 封筒の差出人（SMTP の MAIL FROM）。これも、送る人が書く
    ip: str        # 送ってきたサーバーの IP アドレス（消印）。これは、受け取る側が見る


def domain_of(address):
    return address.rpartition("@")[2].lower()


def spf_ok(ip, domain):
    """ip が、domain の公開している一覧に載っているか"""
    return f"ip4:{ip}" in TXT.get(domain, "").split()


def write(sender, text):
    return f"From: {sender}\nTo: oshirase@minato-es.example\nSubject: oshirase\nContent-Type: text/plain; charset=utf-8\n\n{text}\n"
