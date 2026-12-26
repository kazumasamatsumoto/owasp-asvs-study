import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab112_check_in_page/exercise.html',
  start: 7,
  code: `const rows = __ROWS__;
const $ = (id) => document.getElementById(id);
function show() {
  const me = rows.find((r) => r.no === $("no").value);
  const ok = me && me.code === $("code").value;
  $("out").textContent = ok ? me.name + " さん：" + me.result : "番号が違います";
}`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab112_check_in_page/halfway.py',
  start: 9,
  code: `def get_page(rows):
    """合格発表のページ。暗証番号は、もう入れない"""
    safe = [{"no": r["no"], "name": r["name"], "result": r["result"]} for r in rows]
    return PAGE.replace("__ROWS__", json.dumps(safe, ensure_ascii=False))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab112_check_in_page/solution.py',
  start: 8,
  code: `def get_page(rows):
    return PAGE  # ✅ 入力欄だけ。結果は 1 人分も入れない


def post_show(rows, no, code):
    """「見る」ボタン"""
    me = next((r for r in rows if r["no"] == no), None)
    if not me or not hmac.compare_digest(me["code"].encode(), code.encode()):
        return 403, {}  # ✅ サーバーが確かめる
    return 200, {"name": me["name"], "result": me["result"]}  # ✅ 本人の分だけ`,
};

export const CHECK: Snippet = {
  repo: 'labs',
  file: 'lab112_check_in_page/leak_check.py',
  start: 4,
  code: `def leaked(app, rows):
    html = app.get_page(rows)
    return {
        "names": sum(r["name"] in html for r in rows),
        "codes": sum(r["code"] in html for r in rows),
    }`,
};
