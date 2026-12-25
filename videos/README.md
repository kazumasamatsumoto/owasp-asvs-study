# セキュリティ解説動画

1 本につき 1 テーマ。「何が弱点か → どう悪用されるか → どう防ぐか」を、**身近な例え**と、**手元のテスト用アプリを実際に動かした記録**で 3〜5 分で解説します。
YouTube チャンネル「のんかろりー2」に、毎日 6:00 と 18:00（日本時間）の 2 本ずつ予約投稿します（2026-12-17 に時刻を変更。それまでは 7:00 と 19:00）。

- 進み具合：[PROGRESS.md](PROGRESS.md)
- 公開予定：[PUBLISH-SCHEDULE.json](PUBLISH-SCHEDULE.json)

## シリーズ構成

| シリーズ | 1 本の単位 | 例 |
| --- | --- | --- |
| **A. 弱点編（メイン）** | CWE 1 項目 | SQL インジェクション、XSS、IDOR、SSRF |
| **B. 事件編** | 有名な CVE 1 件 | Log4Shell、Heartbleed |
| **C. ものさし編** | CVSS の評価項目 1 つ | 攻撃元区分（AV）、必要な特権（PR） |
| **D. 診断編** | セキュリティ会社の診断の 1 場面 | 診断とペネトレーションテストの違い、自動スキャナ、報告書の読み方 |

CVE は「個別の事件」、CWE は「弱点の種類」なので、対策を教えるのは CWE 単位にします。CVE は弱点編の中で「実際に起きた事件」として紹介します。
2026-12-02 にユーザーが「CVE で報告されている事象の紹介」と「セキュリティ会社のチェックは何をしているのか」を希望したので、PROGRESS.md で弱点編・事件編・診断編を交互に並べています。

### 事件編（B）の流れ

| パート | 内容 |
| --- | --- |
| つかみ | 何が起きたか（影響の大きさ） |
| 1. どんなソフトで、何が起きたか | 製品の説明、公表日、NVD の CVSS、CISA の悪用確認リストに載っているか（載っていなければ「悪用を確認」と言わない） |
| 2. 仕組みを例えで | 日常の場面に置き換える |
| 3. 手元で再現 | 同じ仕組みだけを持つ小さなアプリを `labs/` に作り、そこにだけ攻撃して記録を見せる（本物の製品やその攻撃コードは使わない） |
| 4. どう直されたか | 修正版の考え方を、手元のアプリの直したコードと記録で見せる。利用者がすべきこと（更新など） |
| まとめ・クイズ | CVE / CWE の番号、クイズと答え |

- 日付・影響・経緯は NVD・CISA・開発元の公式発表で確かめた事実だけにする。被害額や件数は出典がはっきりしたものだけ。

### 診断編（D）の流れ

| パート | 内容 |
| --- | --- |
| つかみ | 診断で実際に見つかる場面 |
| 1. 例え | 建物の点検・健康診断などに置き換える |
| 2. 何をするか | 手順・使う道具・見る観点 |
| 3. 手元でやってみる | 無料のツール（OWASP ZAP、Semgrep、pip-audit など）や自作の小さな検査スクリプトを、`labs/` の手元のアプリにだけ向けて結果を見せる。ツールが入れられなければ自作スクリプトで代える |
| 4. 結果の読み方・直し方 | 指摘の危険度、どれから直すか |
| まとめ・クイズ | 2 行まとめ、クイズと答え |

- 特定のセキュリティ会社の名前・料金・宣伝は出さない。外のサイトやサービスには診断・スキャンをしない。

## 1 本の流れ

| パート | 内容 |
| --- | --- |
| つかみ | 攻撃が成功する瞬間を記録で見せる |
| 1. 例え | 日常の場面に置き換えて、弱点の正体をイメージさせる |
| 2. 実際に動かす | `labs/` の脆弱なコードを動かし、入力 → 届いた命令 → 結果を記録で見せる |
| 3. 実際の事件 | 関連する CVE と CVSS（NVD で確認した値） |
| 4. 防ぐには | 例えに戻って説明 → 直したコードで同じ入力を記録 → 多層防御 |
| まとめ・クイズ | 2 行まとめ、CWE / OWASP Top 10 / ASVS の番号、クイズと答え（1 本で完結させる） |

## 作り方

道具：Remotion 4.0.544（React）、VOICEVOX（話者は青山龍星、手元のエンジン http://127.0.0.1:50021）。BGM なし。

```bash
cd videos
npm install

# 1. 手元のテスト用アプリで記録を録る（攻撃は自分のメモリ上の DB にだけ行う）
python3 -I scripts/record-lab01.py            # → recorded/lab01.json

# 2. 画面に出すコードを labs/ から切り出し、一字一句一致を確かめる
node scripts/code-sqlInjection.mjs
node scripts/verify-code.mjs                 # 「すべて一致」になること

# 3. 台本 src/videos/<名前>/script.ts を書き、声を作る（場面の長さは声の長さで決まる）
SPEED=1.05 node scripts/voice.mjs sqlInjection

# 4. 場面 Scenes.tsx を作り、src/Root.tsx に登録して書き出す
npx tsc --noEmit
npx remotion still SqlInjection out/stills/x.jpg --frame=<n>   # 何枚か目で確かめる
npx remotion render SqlInjection out/sql-injection.mp4

# 5. 10MB 未満に縮める（Chrome 拡張のアップロードは 1 回 10MB まで）
#    動画のビットレート ≒ 9.3MB × 8 ÷ 秒数 − 64k
npx remotion ffmpeg -i out/X.mp4 -c:v libx264 -preset slow -b:v <kbps> -pass 1 -passlogfile out/p2 -an -f mp4 /dev/null
npx remotion ffmpeg -i out/X.mp4 -c:v libx264 -preset slow -b:v <kbps> -pass 2 -passlogfile out/p2 -c:a aac -b:a 64k -movflags +faststart out/X-upload.mp4
```

### 守ること

- 字幕（`text`）に `'` を入れない（`voice.mjs` が `'` で区切って読むため）。攻撃の文字列は画面に出す。
- 読み（`yomi`）に英字を残さない（SQL →「エスキューエル」）。
- 攻撃は `labs/` の手元のテスト用アプリにだけ行い、その記録を見せる。他人のシステムへの手順にしない。
- CVE の CVSS や CWE は NVD で確かめた値を使う。
- 1 本で完結させる（「前回の」「次回の」と言わない。クイズの答えも同じ動画で出す）。
- 画面・字幕に個人のパスやメールアドレスを出さない。
- 長さは 4 分台まで（4:59 以下）。声を作った後に合計が 5 分を超えたら、場面を足さずに台本を削ってから書き出す（2026-12-10。平均視聴時間が 1 分前後なので、長くしない）。
- 最初の 15 秒で結果を見せる。1 行目は「何が起きたか」を記録の画面つきで言い切り、あいさつ・シリーズの説明・章タイトルはその後に回す（2026-12-10。4 分の動画で平均 0:49 しか見られていなかったため）。
- Lab を足したら、push の前に `python3 labs/run.py --solution` を**全部の Lab で**動かして「すべて合格」を確かめる（その Lab だけだと、ほかの Lab との食い違いに気づかない。GitHub Actions はこれを動かす）。

### YouTube へのアップロード

- 必ず https://studio.youtube.com/channel/UC2vH2sKsZKshRb2Y-QlNsUQ/videos/upload?d=ud から上げる（youtube.com/upload は別のチャンネルに飛ぶことがある）。
- 「このページを表示する権限がありません」になったら、別の Google アカウントに切り替わっている。https://www.youtube.com/account を開き、右上のアイコン →「アカウントを切り替える」→ 一覧の下の「その他のアカウント」から、school.angular.ai のアカウントの「のんかろりー2」を選んでから、上の URL を開き直す。パスワードを求められたときは、自分では入れずにユーザーに頼む。
- タイトル・説明に山かっこ（`<` `>`）は使えない。
- タイトルは「テーマ｜何が起きるか【番号】」の形にそろえる（2026-12-10、視聴の多かった 2 本がこの形だったため）。「何が起きるか」は結果を具体的に書く（数字や場面を入れる）。全体で 45 文字ほどまで。
  - 弱点編：`コードインジェクション｜電卓の入力欄からサーバーでコードが動く【CWE-94】`
  - 事件編：`Log4Shell｜ログに書いた 1 行でサーバーが乗っ取られた【CVE-2021-44228】`
  - 診断編：`診断報告書の読み方｜危険度・再現手順・対策を手元で確かめる【診断編】`
- 説明：紹介 1〜2 文、0:00 から始まるチャプター、「画面のコードは … のソースそのままです」、演習の URL、関連する CWE / OWASP / ASVS、`VOICEVOX:青山龍星`。
- 子ども向けは「いいえ」。公開設定は**予約投稿**。日時は「予約の空き」（下の節）のいちばん早い枠、タイムゾーン (GMT+0900)。
  時刻はリストを座標でクリックせず、`role=option` の「6:00」「18:00」を文字で選ぶ。
- チェックが「問題は検出されませんでした」になってから「スケジュールを設定」で保存する。
- 再生リストに「Webセキュリティを1本ずつ学ぶ（CWE と実際の事件）」を選ぶ（https://www.youtube.com/playlist?list=PLeIBIw6LpdwQ 。並びは公開日の古い順なので、予約中のものも公開日の順に入る）。
- 保存したら `PROGRESS.md` と `PUBLISH-SCHEDULE.json` に追記し、手元の書き出し（`out/<名前>.mp4`・`out/<名前>-upload.mp4`）、圧縮の途中ファイル（`out/*.log`・`out/*.mbtree`）、声（`public/voice/<名前>/`）、書き出しのキャッシュと確認用の静止画（`out/bundle*`・`out/stills*`）はゴミ箱に移す。場面の長さは `src/videos/<名前>/durations.json` に残るので、作り直すときは声を作り直してから書き出す。

### サムネイル

- `src/thumbs.ts` に 1 行足す（`cwe`・`title`（1 行 7 文字ほどで `\n` で折る）・`hook`（何が起きるかを 10 文字ほど）・`glyph`（攻撃の決め手の文字。隣の回と変える）・`tags`（2〜4 個））。部品は `src/parts/Thumbnail.tsx`（1280×720。Rust の回と見分けるため赤と水色）。
- `npx remotion still thumb-<名前> out/thumbs/<名前>.png --log=error` で書き出し、画像を目で見てはみ出し・重なりが無いか確かめる。画像の中には `<` `>` を書いてよい。
- 予約を保存した後、`https://studio.youtube.com/video/<ID>/edit` を開き、`find` で「file-input (hidden)」を探して `file_upload` で PNG を渡す（ボタンは押さない。OS のダイアログが開く）。4 秒ほど待って右上の「保存」を押し、左上の小さいサムネイルが変わったのを確かめる。
- `out/thumbs/<名前>.png` も、ほかの書き出しと一緒にゴミ箱に移す。

### ショート（縦型）

※ 2026-11-29 にユーザーが「ショート動画はいい」としたので、今は作らない（下は作り方の控え）。

本編の場面と声をそのまま使い、縦型 1080×1920・60 秒以内のショートを作る（`src/makeShort.tsx`）。
横の場面は縮めて中ほどに置き、上に題名と CWE、下に大きな字幕、最後に「本編で」の案内を出す。
YouTube Studio の「クリップとショート動画」は横の動画の中央を切り抜くだけで字幕やコードの左右が切れるので使わない。

- `src/Root.tsx` の `makeShort('<名前>', SCRIPT, [行の id …], SCENES, durations, { title, tag, end, credit })` に、
  「つかみ → 攻撃の記録 → なぜ危ないか → 直したコードの記録 → まとめ」になる行を選ぶ（合計 60 秒以内。声は作り直さない）。
- 書き出しと圧縮は本編と同じ（`npx remotion render <名前>Short out/<名前>-short.mp4`、9.3MB × 8 ÷ 秒数 − 64k）。
- アップロードも本編と同じ URL から。タイトルの最後に `#Shorts`、説明に本編の URL と演習の URL。
  予約は本編の公開日の翌日 12:00 (GMT+0900)。保存したら `PROGRESS.md` のショートの表に追記する。

## 予約の状況と、何かあったとき

予約投稿は YouTube 側で公開されるので、手元の PC が止まっていても、予約済みの動画は決まった日時に公開されます。

- **いつ何が出るか**：[PROGRESS.md](PROGRESS.md) の表（「予約済」の行に YouTube の URL と公開日時）。GitHub 上でも同じ表が見られます。
- **YouTube で確かめる**：Studio の「コンテンツ」→「動画」で、各動画の公開設定が「スケジュール設定済み」になっていること。
- **説明欄の控え**：`drafts/desc-<動画名>.txt`。アップロードし直すときはこれを貼る。
- **作り直すとき**：`scripts/record-labNN.py` で記録 → `scripts/code-<動画名>.mjs` → `node scripts/verify-code.mjs` → `SPEED=1.05 node scripts/voice.mjs <動画名>` → 書き出し（上の「作り方」）。
- **予約の空き**：枠は毎日 6:00 と 18:00。ふだんは 1 つの枠に 1 本。今から 6 時間以上先の枠のうち、`PUBLISH-SCHEDULE.json` にまだ無いものが「空き」。
  **2026-12-26〜2027-01-03 の枠だけは、1 つの枠に 3 本まで入れる**（2026-12-25、ユーザー「セキュリティ解説は年末年始に一気に勉強したいからいい感じに公開して」）。この間は、`PUBLISH-SCHEDULE.json` に同じ日時が 3 本そろっていない枠が「空き」。同じ枠の動画は同じ日時で予約する。01-04 からは 1 枠 1 本に戻る。
- **毎日の自動作成**：1 回の実行で、いちばん早い空きから 2 本作る。いちばん早い空きが 3 日以上先なら、作らずに終わる。
  PROGRESS.md に「未」の行が無ければ、CWE Top 25 や Web で重要な CWE から次のテーマを足してから作る。
- **自動作成の仕組み**：[automation/daily.sh](automation/daily.sh) を launchd（[automation/com.owaps.security-videos.plist](automation/com.owaps.security-videos.plist)）が毎日 0:15 に呼び、`claude -p` を 1 本ずつ 2 回動かす。
  ログインは、この Mac でふだん使っている Claude Code のログインをそのまま使う（無人実行用の鍵 `claude setup-token` だと Claude in Chrome のツールが出ず、アップロードできない）。
  Chrome が閉じていたら `daily.sh` が開く。Mac がスリープ中・ログアウト中だと動かない。ログは `~/Library/Logs/owaps-security-videos/`。
  入れるとき：`cp automation/com.owaps.security-videos.plist ~/Library/LaunchAgents/ && launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/com.owaps.security-videos.plist`
  止めるとき：`launchctl bootout gui/$(id -u)/com.owaps.security-videos`

## 台本の下書き

[drafts/](drafts/) に、場面ごとの「画面」と「ナレーション」の下書きを置きます。
