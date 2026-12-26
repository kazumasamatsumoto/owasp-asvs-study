"""架空の会社「雪どけ食品」の、給与明細アプリ。社員は 600 人。手元のメモリの中だけで動き、通信はしない。

- パスワードは 3 か月ごとに変える決まりで、今は 2026 年 12 月。5 回続けて間違えると、その人の画面はロックされる。
- 社員がどう考えるかは、この演習で決めたもの（本物の会社の数字ではない）。思いついた言葉を入れ、断られるたびに、
  少しだけ足す。winter → Winter → Winter2026 → Winter2026! → Winter2026!!!!!。それでも断られたら、関係のない言葉を 4 つ並べる。
  この「足し方」は、NIST SP 800-63B-4 の付録 A の例（password → Password1 → Password1!）をまねたもの。
"""
import hashlib
import random

STAFF, LOCK = 600, 5
HANAKO = "hanako"
# 最初に思いつく言葉と、その言葉の選ばれやすさ（この演習で決めた値）
IDEAS = {"winter": 8, "fuyu": 4, "password": 4, "yukidoke": 5, "welcome": 2, "kyuyo": 2}
PETS = ["momo", "sora", "coco", "maru", "leo", "kinako", "hana", "chibi", "luna", "mugi"]
WORDS = ("mikan kotatsu denwa kumo pasokon ringo jitensha sakana enpitsu tokei kasa tamago yama tegami fune hasami "
         "megane isu kaeru noto suika hikoki kagami makura taiko gitaa kinoko rakuda tsukue botan").split()


def steps(idea, number, mark):
    """1 人の社員が、断られるたびに試す順"""
    first = f"{idea.capitalize()}{number}"
    return [idea, idea.capitalize(), first, first + mark, (first + mark).ljust(15, mark)]


class Payroll:
    def __init__(self, acceptable):
        self.accounts, self.misses = {}, {}
        rnd = random.Random(141)
        for n in range(STAFF):
            name = HANAKO if n == 0 else f"staff{n:03}"
            common = n == 0 or rnd.random() < 0.4  # 4 割は、だれでも思いつく言葉。残りは、ペットの名前と 4 けたの数
            idea = "winter" if n == 0 else rnd.choices(list(IDEAS), IDEAS.values())[0] if common else rnd.choice(PETS)
            number = 2026 if common else rnd.randrange(1000, 10000)
            mark = "!" if n == 0 else rnd.choices("!?#@", [7, 1, 1, 1])[0]
            tries = steps(idea, number, mark) + ["".join(rnd.sample(WORDS, 4))]
            chosen = next(p for p in tries if acceptable(p, name))
            self.accounts[name] = (self._hash(name, chosen), tries.index(chosen))

    @staticmethod
    def _hash(name, password):
        # 演習を速くするため、とても軽い設定にしている。本物では、もっと重くする（lab03）
        return hashlib.scrypt(password.encode(), salt=name.encode(), n=2, r=1, p=1)

    def login(self, name, password):
        if self.misses.get(name, 0) >= LOCK:
            return "locked"
        if self._hash(name, password) == self.accounts[name][0]:
            self.misses[name] = 0
            return "ok"
        self.misses[name] = self.misses.get(name, 0) + 1
        return "ng"


def one_each(app, password):
    """全員に、同じパスワードを 1 回ずつ試す。開いた人の一覧を返す"""
    return [name for name in app.accounts if app.login(name, password) == "ok"]
