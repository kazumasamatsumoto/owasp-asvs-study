# Lab 50: HTTP ヘッダインジェクション — 言語の切り替えに改行を入れると、Cookie を 1 つ足される（V1.2.1）

## 対応する ASVS 要件
- **V1.2.1 (L1)** 出力は、出す先（ここでは HTTP のヘッダ）に合わせてエンコードし、メッセージの形を変えさせない
- **V2.2.1 (L1)** 入力を、決めた値（ここでは `ja` か `en`）かどうか確かめる

## 課題
`exercise.py` は、`/lang?lang=ja` で言語を切り替え、`Set-Cookie: lang=ja` を付けてトップへ戻す返事を作ります。
HTTP のヘッダは **1 行に 1 つ**で、行の区切りは改行（CR LF、URL では `%0d%0a`）です。`lang` に改行を入れると、

```
/lang?lang=ja%0d%0aSet-Cookie:%20session=evil-0001
```

サーバーが書いたつもりの無い `Set-Cookie: session=evil-0001; Path=/` の行ができ、受け手は 3 つ目のヘッダとして読みます。
このリンクを踏んだ人のブラウザに、攻撃者が決めたセッションの Cookie が入ります。次のように直してください。

- `lang` は `ja` か `en` のどちらかだけを使う（それ以外は `ja`）
- ヘッダの値に CR や LF を入れない

2016 年に直された Node.js の CVE-2016-5325（`ServerResponse#writeHead`）と同じ種類の弱点です。今の Node.js は、改行の入ったヘッダを `ERR_INVALID_CHAR` で断ります。

> ⚠️ 返事は手元のメモリの中で組み立てて読み直すだけで、通信はしません。

## 実行
```bash
python3 labs/run.py lab50
```
