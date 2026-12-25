"""社員の名簿（ディレクトリ）と、LDAP の検索条件（フィルター）を読む小さな部品。

社員も会社も架空のもの。通信はせず、手元のメモリの中だけで探す。
読める条件は (&…)・(|…)・(項目=値) だけ。値の * は「何でもよい」、\\2a のような \\ と 16 進 2 桁はその文字そのもの（RFC 4515）。
"""
import re

STAFF = [
    {"uid": "shacho", "cn": "社長", "doorPin": "7294"},
    {"uid": "hanako", "cn": "花子", "doorPin": "3816"},
    {"uid": "taro", "cn": "太郎", "doorPin": "5027"},
]


class Directory:
    def __init__(self) -> None:
        self.log: list[str] = []  # 届いた条件の控え

    def search(self, condition: str) -> list[dict]:
        self.log.append(condition)
        test, rest = _parse(condition)
        if rest:
            raise ValueError("条件の形が正しくありません")
        return [p for p in STAFF if test(p)]


def _parse(s: str):
    if s[:2] in ("(&", "(|"):
        every, s, tests = s[1] == "&", s[2:], []
        while s.startswith("("):
            test, s = _parse(s)
            tests.append(test)
        if not s.startswith(")"):
            raise ValueError("かっこが閉じていません")
        return (lambda p: (all if every else any)(t(p) for t in tests)), s[1:]
    m = re.match(r"\((\w+)=([^()]*)\)", s)
    if not m:
        raise ValueError("条件の形が正しくありません")
    name, value = m.groups()
    pattern = re.compile(".*".join(re.escape(_unescape(x)) for x in value.split("*")), re.S)
    return (lambda p: name in p and pattern.fullmatch(p[name]) is not None), s[m.end():]


def _unescape(value: str) -> str:
    return re.sub(r"\\([0-9a-fA-F]{2})", lambda m: chr(int(m[1], 16)), value)
