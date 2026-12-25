# Lab 76: http のままログインさせる — カフェの Wi-Fi で、パスワードがそのまま読める（V12.2.1・V3.3.1・V3.4.1）

## 対応する ASVS 要件
- **V12.2.1 (L1)** 外部向けの HTTP サービスは常に TLS を使い、平文の通信に戻らない
- **V3.3.1 (L1)** Cookie に `Secure` を付け、名前は `__Host-`（使えなければ `__Secure-`）で始める
- **V3.4.1 (L1)** `Strict-Transport-Security` を付ける（max-age は 1 年以上。L2 からは `includeSubDomains` も）

## 課題
ケーキのお店は `https://` でも開けますが、`http://` で来た人にも、そのままログインの画面を出します。
花子さんがカフェの Wi-Fi で `http://cake.example/login` を開いてログインすると、電波を受けた近くの席で、次の文字がそのまま見えます。

```
POST /login HTTP/1.1
Host: cake.example

email=hanako@example.com&password=hana-cake-2026
```

`serve` を、次のように直してください。

- `http` で来たら画面は出さず、同じページの `https` に 301 で案内する
- `https` の返事には `Strict-Transport-Security` を付ける（次からブラウザが初めから https で開く）
- ログインの印の Cookie に `Secure` を付け、名前を `__Host-` で始める（`Path=/` も要る）

案内するだけでは足りません。`Secure` が無い Cookie は、あとで `http://` のリンクを 1 回開いたときに、案内される**前**の要求に付いて、そのまま流れます。

> ⚠️ 初めて開くときの 1 回目の http は、まだ守れません（途中に入った相手が、案内を書き換えられる）。ブラウザにあらかじめ登録しておく「HSTS プリロード」で防ぎます。
> 人が開かない API は、案内せずに http を断ります（V4.1.2。鍵を付けた要求が、もう平文で流れてしまっているため）。
> TLS は本物ですが、手元のメモリの中だけで行い、通信はしません。ほかの人の通信を見るのは、してはいけないことです。
> `_certs/` の鍵はこの演習専用で、だれでも読めます。ほかの用に使わないでください（作り直すときは `sh _certs/make.sh`）。

## 実行
```bash
python3 labs/run.py lab76
```
