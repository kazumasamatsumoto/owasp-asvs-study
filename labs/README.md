# 🧪 ハンズオン演習

ASVS の要件を**テストで確かめながら**実装して学ぶ演習です。Python 3.10 以上・標準ライブラリだけで動きます。

各ディレクトリの構成:

| ファイル | 内容 |
| --- | --- |
| `README.md` | 課題と対応する ASVS 要件 |
| `exercise.py` | ✏️ **あなたが直すファイル**（脆弱な実装） |
| `test_lab.py` | 要件を検証するテスト（編集しない） |
| `solution.py` | 模範解答（解き終わってから見る） |

## 実行方法

```bash
python3 labs/run.py              # 全演習（最初は全部失敗します）
python3 labs/run.py lab01        # 1 つだけ
python3 labs/run.py --solution   # 模範解答がテストを通ることの確認
```

## 演習一覧

| Lab | テーマ | 主な要件 | 章 |
| --- | --- | --- | --- |
| [01](lab01_sql_injection/) | SQL インジェクション | V1.2.4 | V1 |
| [02](lab02_output_encoding/) | XSS・出力エンコード・URL スキーム | V1.2.1–V1.2.3 | V1 |
| [03](lab03_password_storage/) | パスワードポリシーとハッシュ保存 | V6.2.x, V11.4.2 | V6 / V11 |
| [04](lab04_idor/) | IDOR / BOLA / Mass Assignment | V8.2.1–V8.2.3 | V8 |
| [05](lab05_file_upload/) | アップロード検証・Zip Slip・Zip 爆弾 | V5.2.x, V5.3.2–3 | V5 |
| [06](lab06_session/) | セッション固定・タイムアウト・Cookie 属性 | V7.2–V7.4, V3.3.x | V7 / V3 |
| [07](lab07_security_headers/) | HSTS・CSP・CORS などのヘッダ | V3.4.x | V3 |
| [08](lab08_jwt_verification/) | JWT の署名・alg・exp・aud 検証 | V9.1.x, V9.2.x | V9 |
| [09](lab09_csrf/) | CSRF（Origin・偽造防止トークン・メソッド） | V3.5.1, V3.5.3 | V3 |
| [10](lab10_path_traversal/) | パストラバーサル（../・絶対パス） | V5.3.2 | V5 |
| [11](lab11_command_injection/) | OS コマンドインジェクション（shell=True） | V1.2.5 | V1 |
| [12](lab12_ssrf/) | SSRF（メタデータ・localhost・DNS で内部 IP） | V1.3.6 | V1 |
| [13](lab13_deserialization/) | 安全でないデシリアライズ（pickle → JSON と形の確認） | V1.5.2 | V1 |
| [14](lab14_missing_authorization/) | 認可チェックの欠如（会員が管理者の操作をできる） | V8.2.1, V8.3.1 | V8 |
| [15](lab15_code_injection/) | コードインジェクション（eval をやめて式を木で計算） | V1.3.2 | V1 |
| [16](lab16_missing_authentication/) | 重要な機能に認証がない（運用向けの道の守り忘れ） | V8.2.1, V13.4.5 | V8 / V13 |
| [17](lab17_rate_limit/) | 回数制限がない（パスワードの総当たり） | V6.3.1, V2.4.1 | V6 / V2 |
| [18](lab18_error_disclosure/) | エラーで内部の情報が漏れる | V16.5.1, V13.4.2 | V16 / V13 |
| [19](lab19_open_redirect/) | オープンリダイレクト（ログイン後の戻り先） | V3.7.2 | V3 |
| [20](lab20_hardcoded_credentials/) | パスワードをコードに書く（秘密はコードの外へ） | V13.3.1 | V13 |
| [21](lab21_xxe/) | XXE（XML の外部実体でファイルを読ませる） | V1.5.1 | V1 |
| [22](lab22_mass_assignment/) | マスアサインメント（送った項目がそのまま保存される） | V15.3.3 | V15 |
| [23](lab23_predictable_random/) | 予測できる乱数（パスワードリセット用のトークン） | V11.5.1 | V11 |
| [24](lab24_log_lookup/) | ログに書いた文字で乗っ取られる（Log4Shell の仕組み） | V16.4.1, V15.2.1 | V16 / V15 |
| [25](lab25_assessment_vs_pentest/) | 脆弱性診断とペネトレーションテスト（一覧にする・ゴールまで進む） | V6.3.8, V6.3.1, V8.2.2 | V6 / V8 |
| [26](lab26_race_condition/) | 競合状態（1 回限りのクーポンを同時に送って何度も使う） | V2.3.4, V15.4.2 | V2 / V15 |
| [27](lab27_file_transfer_sqli/) | ファイル転送の SQL インジェクション（MOVEit Transfer の仕組み） | V1.2.4, V15.2.1 | V1 / V15 |
| [28](lab28_web_assessment_day/) | Web アプリ診断の 1 日（範囲を決める・洗い出す・調べる・報告・再診断） | V1.2.1, V3.4.3, V8.2.2, V16.5.1 | V1 / V3 / V8 / V16 |
| [29](lab29_redos/) | ReDoS（くり返しの中のくり返しで、正規表現が止まる） | V1.3.12 | V1 |
| [30](lab30_heartbeat_overread/) | 言われた長さだけメモリを返す（Heartbleed の仕組み） | V1.4.1, V15.2.1 | V1 / V15 |
| [31](lab31_auto_scanner/) | 自動スキャナで手元のラボを診てみる（巡回・受け身の検査・攻撃の検査・見逃し） | V1.2.1, V1.2.4, V3.4.3, V8.2.1, V8.2.2 | V1 / V3 / V8 |
| [32](lab32_prototype_pollution/) | プロトタイプ汚染（深い上書きで、全員のひな形を書き換える） | V15.3.3, V15.3.6 | V15 |
| [33](lab33_header_expression/) | ヘッダの式が実行される（Apache Struts CVE-2017-5638 の仕組み） | V1.3.2, V16.5.1, V15.2.1 | V1 / V16 / V15 |
| [34](lab34_assessment_report/) | 診断報告書の読み方（危険度・再現手順・対策・再診断） | V8.2.2, V16.5.1, V3.3.4, V13.4.6 | V8 / V16 / V3 / V13 |
| [35](lab35_clickjacking/) | クリックジャッキング（透明な枠の下で、別のボタンを押させる） | V3.4.6 | V3 |
| [36](lab36_release_backdoor/) | 配布用ファイルに仕込まれた裏口（xz utils CVE-2024-3094 の仕組み） | V15.2.4, V15.2.3, V15.2.1 | V15 |
| [37](lab37_source_code_scan/) | ソースコード診断（ルールで危ない書き方を探す・誤検知・見逃し） | V1.2.4, V1.2.5, V13.3.1, V8.2.2 | V1 / V13 / V8 |
| [38](lab38_log_secrets/) | ログへの機密情報の書き込み（ログからパスワード・トークンを拾う） | V16.2.5, V16.2.1 | V16 |
| [39](lab39_session_token_leak/) | 返事の長さを、書けたはずの長さで決める（Citrix Bleed CVE-2023-4966 の仕組み） | V1.4.1, V7.4.1, V15.2.1 | V1 / V7 / V15 |
| [40](lab40_dependency_audit/) | 使っているライブラリの診断（部品表と既知の弱点の一覧を照らし合わせる・版を決めない・連れてきた部品） | V15.2.1, V15.1.2 | V15 |
| [41](lab41_log_injection/) | ログインジェクション（名前の欄の改行で、偽のログの行を作る） | V16.4.1, V16.2.1 | V16 |
| [42](lab42_env_function_import/) | 環境変数から関数を読み込むシェル（Shellshock CVE-2014-6271 の仕組み） | V1.2.5, V15.2.1 | V1 / V15 |
| [43](lab43_common_findings/) | 診断でよく指摘されること（ヘッダ・Cookie・エラー表示を、共通の後処理で直す） | V3.4.1, V3.4.3, V3.4.4, V3.3.1, V3.3.2, V3.3.4, V13.4.6, V16.5.1 | V3 / V13 / V16 |
| [44](lab44_negative_quantity/) | 不適切な入力検証（マイナスの個数で、合計が 0 円になる） | V2.2.1, V2.2.2 | V2 |
| [45](lab45_weak_crypto/) | 弱い暗号の使い方（ECB モード。暗号化しても絵が見える・鍵なしで書き換えられる） | V11.3.1, V11.3.2, V11.3.3, V11.3.4 | V11 |
| [46](lab46_wrong_condition/) | 誤った認可（条件の書き間違いで、だれでも承認できる） | V8.1.1, V8.2.1, V8.2.2 | V8 |
| [47](lab47_compression_bomb/) | 制限のないリソース割り当て（圧縮爆弾。97 KB のデータが、広げると 100 MB になる） | V5.2.1, V5.2.3 | V5 |
| [48](lab48_excess_data/) | 権限のない者への機密情報の露出（画面に出ない本名・電話番号が、API の返事に入っている） | V15.3.1, V14.2.6 | V15 / V14 |
| [49](lab49_password_reset/) | パスワード再設定の不備（宛先を 2 つ書くと、他人の再設定リンクが自分にも届く） | V6.4.3, V2.2.1 | V6 / V2 |
| [50](lab50_header_injection/) | HTTP ヘッダインジェクション（言語の切り替えに改行を入れると、Cookie を 1 つ足される） | V1.2.1, V2.2.1 | V1 / V2 |
| [51](lab51_nosql_injection/) | NoSQL インジェクション（電話番号の欄に {"$ne": ""} を送ると、他人の注文が見える） | V1.2.4, V2.2.1 | V1 / V2 |
| [52](lab52_template_injection/) | サーバーサイドテンプレートインジェクション（カードの文に {{ … }} を書くと、サーバーの設定が読める） | V1.3.7 | V1 |
| [53](lab53_session_expiration/) | セッションの期限切れが不十分（ログアウトしても、控えておいた sid でまた入れる） | V7.4.1, V7.3.1, V7.3.2 | V7 |
| [54](lab54_csv_injection/) | CSV インジェクション（名前の欄に =HYPERLINK(…) を書くと、管理者の表計算ソフトでほかの人の電話番号を送るリンクになる） | V1.2.10 | V1 |
| [55](lab55_timing_compare/) | 比べる時間の差（途中で返す比較だと、返事の遅さから決済の署名を 1 文字ずつ当てられる） | V11.2.4 | V11 |
| [56](lab56_script_integrity/) | 外から読み込むスクリプト（CDN の中身が差し替わると、支払いのページでカード番号が外へ送られる。SRI で確かめる） | V3.6.1 | V3 |
| [57](lab57_forwarded_ip/) | 名乗った IP を信じる（X-Forwarded-For の先頭を読むと、ヘッダを書くだけで社内専用の管理画面が開く） | V4.1.3 | V4 |

> ⚠️ これらは学習用の最小実装です。本番では実績あるフレームワーク・ライブラリの機能を使ってください。
