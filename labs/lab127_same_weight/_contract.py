"""架空の電子契約サイトと、英会話教室の申込書。全部、手元のメモリの中だけで動く。

- 教室も人も申込書も架空のもの。人数と金額は、この演習で決めた値。
- 下の 2 つのかたまり（128 バイト）は、2004 年に中国の Wang（王小雲）さんたちの研究で広まった方法による、MD5 が同じになる例。
  MD5 を使ってはいけない理由の説明に、教科書などで広く使われている。6 バイトだけ違うのに、MD5 は同じになる。
- MD5 は前から順に計算するので、同じかたまりの後ろに同じ文を続ければ、全体の MD5 も同じまま。
"""
START_A = bytes.fromhex(
    "d131dd02c5e6eec4693d9a0698aff95c2fcab58712467eab4004583eb8fb7f8955ad340609f4b30283e488832571415a"
    "085125e8f7cdc99fd91dbdf280373c5bd8823e3156348f5bae6dacd436c919c6dd53e2b487da03fd02396306d248cda0"
    "e99f33420f577ee8ce54b67080a80d1ec69821bcb6a8839396f9652b6ff72a70")
START_B = bytes.fromhex(
    "d131dd02c5e6eec4693d9a0698aff95c2fcab50712467eab4004583eb8fb7f8955ad340609f4b30283e4888325f1415a"
    "085125e8f7cdc99fd91dbd7280373c5bd8823e3156348f5bae6dacd436c919c6dd53e23487da03fd02396306d248cda0"
    "e99f33420f577ee8ce54b67080280d1ec69821bcb6a8839396f965ab6ff72a70")
CHEAP, HIGH = "3,000", "300,000"
PEOPLE = ["山田 花子"] + [f"申込者 {n:03d}" for n in range(2, 121)]  # 120 人

# ブラウザで開ける本物の HTML。先頭のかたまりに 0x07 のバイトがあるかどうかで、金額の表示を変える
PAGE = """<meta charset="utf-8"><title>申込書</title>
<script>
const price = document.body.textContent.includes("\\x07") ? "%s" : "%s";
document.body.innerHTML = `<h1>さくら英会話 申込書</h1><p>%s 様</p><p>受講料 月 ${price} 円</p>`;
</script>
"""


def make_pair(name):
    """教室が、申込書を 2 つ作る。後ろの文は、一字一句同じ"""
    page = (PAGE % (HIGH, CHEAP, name)).encode()
    return START_A + page, START_B + page


def price(data):
    """ブラウザで開いたときに見える金額（HTML の中の script と同じ決まり）"""
    return HIGH if b"\x07" in data[:128] else CHEAP


class Site:
    """電子契約サイト。申込書そのものは持たず、認めた申込書の指紋だけを覚えている"""

    def __init__(self, app):
        self.app, self.saved = app, {}

    def agree(self, name, data):
        self.saved[name] = self.app.stamp(data)

    def check(self, name, data):
        return self.app.same(data, self.saved[name])
