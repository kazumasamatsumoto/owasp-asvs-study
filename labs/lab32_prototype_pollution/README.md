# Lab 32: プロトタイプ汚染 — 全員のひな形を書き換えられる（V15.3.3, V15.3.6）

## 対応する ASVS 要件
- **V15.3.3 (L2)** 届いたデータを、オブジェクトにそのまま割り当てない（決めた項目だけを受け付ける）
- **V15.3.6 (L2)**（JavaScript）プロトタイプ汚染を防ぐ。`Set()`・`Map()`・`Object.create(null)` などを使う

## 課題
`exercise.py` の `merge(target, data)` は、設定画面から届いた JSON を、利用者のオブジェクトに深く上書きします。
`{"prefs": {"theme": "dark"}}` ならテーマだけが変わりますが、届いた名前をそのままたどるので、
`{"__class__": {"is_admin": true}}` を送ると `User` クラス（全員に共通のひな形）の `is_admin` が書き換わり、
**送った本人だけでなく、ほかの利用者も、これから作られる利用者も** 管理画面を開けるようになります。

JavaScript の `{"__proto__": {"isAdmin": true}}`（`Object.prototype` を汚す）と同じ仕組みを、Python で再現しています。

次のように直してください。

- 変えてよい項目を、入れ子の形ごと決めておき（`name`・`prefs.theme`・`prefs.lang`）、それ以外は断る
- `is_admin` はひな形（クラスの属性）に置かず、一人ひとりの値として `__init__` で持たせる

> ⚠️ JavaScript では、`__proto__`・`constructor`・`prototype` のキーを断る、`Object.create(null)` や `Map` を使う、
> `Object.freeze(Object.prototype)` で固める、自分の値かを `Object.hasOwn()` で確かめる、などを組み合わせます。

## 実行
```bash
python3 labs/run.py lab32
```
