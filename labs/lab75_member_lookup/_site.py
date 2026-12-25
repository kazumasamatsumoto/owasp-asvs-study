"""転職サイトの会員の台帳（名前もアドレスも架空のもの。通信はせず、文字を渡すだけ）。"""

MEMBERS = ("hanako@example.com", "ken@example.com")

LINK = "再設定のリンクです"
CONFIRM = "登録を続けるためのリンクです"
ALREADY = "すでに登録があります。覚えが無ければ、何もしなくて大丈夫です"


class Site:
    """転職サイト（サーバー）の側にあるもの。"""

    def __init__(self) -> None:
        self.members = set(MEMBERS)
        self.outbox: list[tuple[str, str]] = []  # あとで送るメール（宛先, 本文）

    def is_member(self, email: str) -> bool:
        return email in self.members

    def queue_mail(self, to: str, text: str) -> None:
        """あとで送る箱に入れるだけ。送り終わるのを待たないので、返事は遅くならない。"""
        self.outbox.append((to, text))
