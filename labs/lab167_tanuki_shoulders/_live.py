"""架空の「みなと動物園」の、係のアプリ。手元だけで動き、通信はしない（メールは、箱に入れるだけ）。

- 係（役）ごとに、できること（ROLES）が決まっている。役を 2 つ持つ人は、両方のことができる。
- パスワードを忘れた人には、決め直すためのリンクを、名簿のメールに送る。
- おりを全部開ける（open_all）のは、火事や地震のときのため。園長だけが、できる。
"""
import secrets
from types import SimpleNamespace

CAGES = 62
ROLES = {
    "園長": {"edit_contact", "send_reset", "open_cage", "open_all"},
    "飼育員": {"open_cage"},
    "売店": {"edit_contact", "send_reset"},  # 名簿を直す・リンクを送る
    "案内": set(),
}


class Person:
    def __init__(self, name, *roles):
        self.name, self.roles = name, roles
        self.email = f"{name}@zoo.example"
        self.password = secrets.token_hex(8)

    @property
    def can(self):
        """できることの全部（持っている役の分を、合わせたもの）"""
        return set().union(*(ROLES[r] for r in self.roles))


def new_zoo(*people):
    return SimpleNamespace(people={p.name: p for p in people}, inbox={}, links={}, open_cages=0)


def mail(zoo, address, text):
    zoo.inbox.setdefault(address, []).append(text)


def new_link(zoo, person):
    link = secrets.token_urlsafe(16)
    zoo.links[link] = person
    return link


def use_link(zoo, link, password):
    """メールのリンクを開いて、新しいパスワードを決める（1 回だけ）"""
    zoo.links.pop(link).password = password


def login(zoo, name, password):
    person = zoo.people[name]
    if not secrets.compare_digest(person.password, password):
        raise PermissionError("パスワードが、ちがいます")
    return person


def open_all(zoo, user):
    if "open_all" not in user.can:
        raise PermissionError("園長だけが、できます")
    zoo.open_cages = CAGES
    return zoo.open_cages
