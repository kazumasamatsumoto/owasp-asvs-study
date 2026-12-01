# Lab 21: XXE — XML の外部実体（V1.5.1）

## 対応する ASVS 要件
- **V1.5.1 (L1)** XML を読む部品は、外部実体の読み込みなど危ない機能を切った、制限した設定で使う

## 課題
`exercise.py` の `parse_order(xml_text)` は、お客さんから届いた注文の XML を読みます。
ところが、外部実体（`<!ENTITY x SYSTEM "file:///…">`）を読み込む設定になっているため、
注文の XML の中に「このファイルの中身をここに入れて」と書くと、サーバーのファイルの中身が注文の項目に入って返ってきます。

次のように直してください。

- 外部実体を読み込まない（`feature_external_ges` と `feature_external_pes` を `False`）
- 注文に DOCTYPE は要らないので、DOCTYPE があれば読む前に断る（実体を何重にも増やす攻撃も防げる）

> ⚠️ 本番では、`defusedxml` のような安全な設定済みの部品を使い、そもそも XML が要らなければ JSON にします。

## 実行
```bash
python3 labs/run.py lab21
```
