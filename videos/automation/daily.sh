#!/bin/zsh
# セキュリティ解説動画の毎日の自動作成。launchd（com.owaps.security-videos）から毎日 0:15 に呼ばれる。
# 1 回の実行で、予約の空きに 1 本ずつ、最大 2 本（MAKE_COUNT）作って YouTube に予約投稿する。
# 手順の中身は videos/README.md。ここではそれを読ませて、Claude Code を非対話で動かすだけ。
set -u
REPO="$HOME/coding/owaps"
LOG_DIR="$HOME/Library/Logs/owaps-security-videos"
mkdir -p "$LOG_DIR"
export PATH="$HOME/.local/bin:$HOME/.volta/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
cd "$REPO" || exit 1
# ログインは、この Mac でふだん使っている Claude Code のログインをそのまま使う。
# 無人実行用の鍵（claude setup-token、CLAUDE_CODE_OAUTH_TOKEN）は使わない：
# その鍵だと Claude in Chrome のツールが出てこず、アップロードの手前で毎回止まる（2026-12-03〜05 に 6 回。12-05 に確かめた）。
unset CLAUDE_CODE_OAUTH_TOKEN
LOG="$LOG_DIR/$(date +%Y%m%d).log"
# アップロードには Chrome（Claude の拡張）が要る。閉じていたら裏で開いて、拡張がつながるのを少し待つ
# アップロード用の Chrome プロファイルを開き、どの Chrome を使うかの指示を足す（~/video-hub。視聴用のプロファイルと分けるため、2026-12-05）
[ -x "$HOME/video-hub/open-upload-chrome.sh" ] && "$HOME/video-hub/open-upload-chrome.sh" >>"$LOG" 2>&1
LOCK="$LOG_DIR/.lock"
mkdir "$LOCK" 2>/dev/null || { echo "--- $(date) 別の実行中なので飛ばす" >>"$LOG"; exit 0; }
trap 'rmdir "$LOCK" 2>/dev/null' EXIT

MAKE_COUNT=${MAKE_COUNT:-2}
# 何日先の枠まで作るか。ふだんは 3 日。休日にまとめてストックを作るときは MAKE_COUNT=4 MAX_AHEAD_DAYS=7 のように渡す
MAX_AHEAD_DAYS=${MAX_AHEAD_DAYS:-3}
for n in $(seq 1 "$MAKE_COUNT"); do
  echo "--- make $n/$MAKE_COUNT $(date)" >>"$LOG"
  PROMPT="セキュリティ解説動画の毎日の回です（ユーザーの依頼「Angularとセキュリティを毎日1本ずつ学ぶ感じでお願いします。」2026-11-21、「1日2本にしてくれる？」2026-12-01）。videos/README.md の手順と「守ること」に従って、1 本作って YouTube に予約投稿してください（この実行の $n 本目）。
1. README の「予約の空き」で、いちばん早い空き枠（毎日 6:00 と 18:00、今から 6 時間以上先で videos/PUBLISH-SCHEDULE.json に無いもの。ただし 2026-12-26〜2027-01-03 の枠は 1 つの枠に 3 本まで入れるので、同じ日時が 3 本そろっていなければ空き）を 1 つ選ぶ。いちばん早い空きが $MAX_AHEAD_DAYS 日以上先なら、作らずに「空きが先なので作らない」とだけ報告して終える。テーマは videos/PROGRESS.md で「状態」が「未」の行を上から使う（無ければ Web で重要な CWE を足す）。作りかけ（src/videos に場面があるのに予約済でない行）があれば先に仕上げる。
2. テーマが【事件編】【診断編】の行は README の「事件編（B）の流れ」「診断編（D）の流れ」に従う（記録は手元の labs/ にだけ行う）。対応する labs/ を手元で動かして記録を録り（recorded/labNN.json）、画面のコードは切り出しスクリプトで作って verify-code.mjs で「すべて一致」を確かめる。Lab が無い行は、脆弱版と修正版とテストを足してから作る。
3. 例えを 1 つ決め、台本→声（VOICEVOX が http://127.0.0.1:50021 で動いていなければ、作らずに理由を報告して終える。エンジンを止めたり 2 つ目を起動したりしない）→場面→静止画を目で見て崩れを直す→書き出し→10MB 未満に圧縮。CVE の CVSS は NVD の API で確かめた値だけを使う。
4. Claude in Chrome で README の Studio の URL から上げ、選んだ枠の日時（GMT+0900）で予約し、再生リスト「Webセキュリティを1本ずつ学ぶ（CWE と実際の事件）」に入れる。Chrome に別の studio.youtube.com のアップロード画面のタブ（別のシリーズのアップロード中）があれば、触らずに数分待ってから進める。「このページを表示する権限がありません」になったら README の手順で school.angular.ai のアカウントの「のんかろりー2」に切り替える（パスワードを求められたら入れずに報告して終える）。チェックが「問題は検出されませんでした」になってから保存し、README の「サムネイル」の手順でサムネイルを作って設定してから、自分で開いたタブは閉じる。
5. 保存できたら、その動画の書き出し（videos/out/<名前>.mp4 と <名前>-upload.mp4）、圧縮の途中ファイル（out/*.log, out/*.mbtree）、声（public/voice/<名前>/）、書き出しのキャッシュと静止画（out/bundle*, out/stills*）、サムネイル（out/thumbs/<名前>.png）をゴミ箱（trash コマンド）に移す。src/videos/<名前>/durations.json は消さない。
6. PROGRESS.md と PUBLISH-SCHEDULE.json を更新し、コミットして push（push はユーザーが許可済み）。PR は出さない。
7. 別のセッション（Angular・Rust の動画）のリポジトリ・作業フォルダ・Chrome のタブには触らない。不具合や判断に迷うことがあったら、無理に進めず止めて報告に書く。
8. 最後に日本語で短く報告（タイトル・URL・公開日時・長さ・気づいた問題）。
9. 作業の途中で、モデルが別のモデルに切り替わった知らせ（フォールバック）が出た、頼んだことを安全上の理由で断られた・ブロックされた、ということがあったら、最後の報告に「モデルの切り替え・ブロック:」の見出しで、いつ・何をしている時に・どうなったかを書く（2026-12-26、ユーザー「一応入れておいて」）。無かったら「モデルの切り替え・ブロック: なし」と 1 行書く。"
  # 作るだけ・上げるだけの回（~/video-hub/finish-queue-sec2.sh が VIDEO_STAGE を渡す。2026-12-25、YouTube の 1 日の上限の間も作りためるため。ユーザー「セキュリティは作って欲しい」）
  case "${VIDEO_STAGE:-}" in
    make) PROMPT="$PROMPT
【今回は作るだけの回】YouTube の 1 日の上限の最中なので、上の 4.（アップロードと予約）はしない。Chrome も開かない。1. の枠は選ばなくてよい（空きが先でも作る）。3. の書き出しと、README の『サムネイル』の書き出し（out/thumbs/<名前>.png）までする。5. の片付けは、声・キャッシュ・静止画・圧縮の途中ファイルだけにして、out/<名前>.mp4 と out/thumbs/<名前>.png は残す。PROGRESS.md のその行の状態を『上げ待ち（題: <題>、説明: drafts/desc-<名前>.txt、サムネイル: out/thumbs/<名前>.png、動画: out/<名前>.mp4）』にし（説明欄の文は drafts/desc-<名前>.txt に書いておく）、PUBLISH-SCHEDULE.json には足さない。コミットして push し、作った題と長さを報告して終える。状態が『上げ待ち』『書き出し済・未アップロード』の行は、作り直さない・上げない。" ;;
    upload) PROMPT="$PROMPT
【今回は上げるだけの回】新しい動画は作らない。PROGRESS.md で状態が『上げ待ち』か『書き出し済・未アップロード』の行のうち、番号がいちばん小さい 1 本を、作り直さずに上げる（行に『24 時間たってから』とあっても待たずに試す）。1. の決まりでいちばん早い空き枠を選び、行に書かれた題・説明・サムネイル・動画のファイルで 4. を行い、予約できたら 5. と 6. をする。動画のファイルが無いときだけ、書き出し直す。そういう行が 1 つも無ければ『上げ待ちなし』とだけ報告して終える。上がらなかったら、行の状態は変えずに理由を報告して終える。" ;;
    *) PROMPT="$PROMPT
【上げ待ちの行があるとき】PROGRESS.md に状態が『上げ待ち』か『書き出し済・未アップロード』の行があれば、新しく作る前に、番号がいちばん小さい 1 本を作り直さずに上げて予約し（1. の空き枠、行に書かれた題・説明・サムネイル・動画のファイルで 4.〜6.）、この回はそれで終える。" ;;
  esac
  [ -x "$HOME/video-hub/chrome-rule.sh" ] && PROMPT="$PROMPT
$("$HOME/video-hub/chrome-rule.sh")"
  claude -p "$PROMPT" --permission-mode auto --chrome --model opus >>"$LOG" 2>&1 || break
  # 空きが先で作らなかったときは 2 本目も作らない
  tail -n 20 "$LOG" | grep -q '空きが先' && break
done
echo "--- exit $(date)" >>"$LOG"
