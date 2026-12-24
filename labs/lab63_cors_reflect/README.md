# Lab 63: 名乗ったサイトをそのまま許可する CORS — 懸賞のページを開いただけで、お店の会員情報が読まれる（V3.4.2）

## 対応する ASVS 要件
- **V3.4.2 (L1)** `Access-Control-Allow-Origin` は固定値にするか、`Origin` の値を使うなら、信頼できるオリジンの許可リストで検証すること

## 課題
お店の画面は `https://shop.example`、会員の情報を返す API は `https://api.shop.example` にあります。名前が違うので、
お店の画面のプログラムが API の返事を読むには、API の側が「このサイトのページに読ませてよい」とヘッダで答える必要があります（CORS）。

`exercise.py` は、**名乗ってきたサイト（`Origin`）の名前をそのまま**「読ませてよい」と返しています。
ブラウザは、Cookie 付きの返事では `*`（どこでもよい）を認めないので、エラーを消そうとしてこう書いてしまうことがあります。

```text
花子さんが懸賞のページを開く
  Origin: https://kensho.example   Cookie: sid-hanako
  → Access-Control-Allow-Origin: https://kensho.example   住所が、懸賞のページに渡る
```

次のように直してください。

- `Origin` を許可リストと**完全一致**で比べ、一覧に無ければ CORS のヘッダを付けない
- お店の画面（`https://shop.example`）からは、これまでどおり読めるままにする

前方一致（`startswith`）で比べると `https://shop.example.kensho.example` に、後方一致（`endswith`）だと
`https://kensho-shop.example` に負けます。

CORS が止めるのは「返事を読むこと」です。リクエストそのものは API に届くので、送金や変更のような操作は、
CSRF の対策（[Lab 09](../lab09_csrf/)）も要ります。

この Lab の Cookie は、別サイトからでも付く `SameSite=None` としています。`Lax` か `Strict` なら、別サイトのページからは付きません。
（ブラウザの種類や設定によっては、`None` でも別サイトからの Cookie を止めます。）

AI のアプリを組み立てる道具 Langflow の CVE-2025-34291（1.6.9 まで）は、すべてのサイトを Cookie 付きで許可する CORS の設定と、
`SameSite=None` の Cookie が重なって、悪意のあるページを開いた利用者のトークンを取られうる、という弱点でした。

> ⚠️ ブラウザも API も、手元のメモリの中だけのまねで、通信はしません。名前と住所は架空のものです。

## 実行
```bash
python3 labs/run.py lab63
```
