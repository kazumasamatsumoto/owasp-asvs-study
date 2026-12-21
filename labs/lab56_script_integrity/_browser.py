"""手元で動かす、とても小さな「ブラウザ」（通信はしない）。

ページの script を CDN（ただの辞書）から読み、integrity があれば中身の指紋（SHA-384）を照らし合わせる。
照らし合わせて違えば、そのスクリプトは動かさない。動かしたスクリプトに
navigator.sendBeacon("宛先", …) があれば、カードの欄に打った番号がその宛先へ送られたことにする。
"""
import base64
import hashlib
import re


def fingerprint(body: str) -> str:
    return "sha384-" + base64.b64encode(hashlib.sha384(body.encode()).digest()).decode()


def open_page(html: str, cdn: dict, typed_card: str) -> dict:
    ran, blocked, sent = [], [], []
    for tag in re.finditer(r"<script\b([^>]*)>\s*</script>", html):
        attrs = dict(re.findall(r'([\w-]+)="([^"]*)"', tag.group(1)))
        src = attrs.get("src", "")
        body = cdn.get(src, "")
        want = attrs.get("integrity")
        got = fingerprint(body)
        if want is not None and ("crossorigin" not in attrs or want != got):
            blocked.append({"src": src, "want": want, "got": got})
            continue
        ran.append({"src": src, "got": got})
        for to in re.findall(r'navigator\.sendBeacon\("([^"]+)"', body):
            sent.append({"to": to, "card": typed_card})
    return {"ran": ran, "blocked": blocked, "sent": sent}
