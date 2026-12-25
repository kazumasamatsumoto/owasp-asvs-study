import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab98_shared_memo/exercise.py',
  start: 3,
  code: `now = {}  # ❌ 今の人の名前を書くメモ。サイト全体で 1 つだけ


async def my_slip(office, cookie):  # ボーナスの明細のページ
    now["name"] = office.who(cookie)  # Cookie から、ログイン中の人を調べる
    await office.is_open(cookie)  # 公開日を過ぎたか、データベースに聞いて待つ
    return office.slip(now["name"])  # メモの名前の人の、明細を返す`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab98_shared_memo/halfway.py',
  start: 4,
  code: `now = threading.local()  # スレッドごとに、別のメモにした


async def my_slip(office, cookie):
    now.name = office.who(cookie)
    await office.is_open(cookie)
    return office.slip(now.name)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab98_shared_memo/solution.py',
  start: 4,
  code: `async def my_slip(office, cookie):
    name = office.who(cookie)  # ✅ 関数の中の変数。呼ばれるたびに、新しく作られる
    await office.is_open(cookie)
    return office.slip(name)  # ✅ 待っている間に、だれが来ても変わらない`,
};
