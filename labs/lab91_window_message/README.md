# Lab 91: 別の窓からの知らせ — 本物のお店で買ったかにが、知らない人の家に届く（CWE-346）

## 対応する項目
- **ASVS V3.5.5 (L2)** postMessage で届いた知らせは、送り主（origin）が信頼できないとき、または形がおかしいときは捨てる
- **OWASP Top 10:2025 A07** 認証の失敗（CWE-346 はこの項目に入る）

## 課題
`exercise.py` は、かにのお店の注文のページです。「地図で選ぶ」を押すと地図の窓が開き、選んだ届け先が知らせ（postMessage）で届きます。

```
https://map.example      →  { type: "address", address: "うみ町 4-5-6" }   花子さんが選んだ、実家
https://omikuji.example  →  { type: "address", address: "やま町 9-9-9" }   攻撃者のページが、勝手に送った
```

注文のページを開いたページ（おみくじのページ）も、開いた窓に知らせを送れます。次のように直してください。

- `event["origin"]` が地図の窓と**ぴったり同じ**でなければ、捨てる
- 中身の形（`type` と、文字の `address`）も確かめる

`halfway.py` は、惜しい直し方です。`"map.example" in origin` だと、`https://map.example.omikuji.example` も通ってしまいます。
WordPress のプラグイン Jetpack の 14.0 も、`event.origin.includes(…)` で確かめていて、14.1 で `!==` に変わりました（CVE-2024-10858）。

> ブラウザの JavaScript で書くと `window.addEventListener("message", (event) => { if (event.origin !== MAP) return; … })` です。
> この Lab のブラウザは、手元のメモリの中だけのまねで、通信はしません。

## 実行
```bash
python3 labs/run.py lab91
```
