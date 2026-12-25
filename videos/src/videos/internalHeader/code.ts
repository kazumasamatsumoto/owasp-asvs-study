import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab88_internal_header/exercise.py',
  start: 3,
  code: `MARK = "yes"  # 係が、自分で出す通信に付ける印


def handle(request, gate, page):
    """届いた通信を、係に通してから、ページに渡す。"""
    # ❌ 印は、外から来た人も、自分で付けられる
    if request.headers.get("x-gate-passed") != MARK:
        stop = gate(request, MARK)
        if stop:
            return stop
    return page(request)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab88_internal_header/solution.py',
  start: 4,
  code: `MARK = secrets.token_hex(16)  # ✅ サイトが起動するたびに、くじ引きで決める


def handle(request, gate, page):
    """届いた通信を、係に通してから、ページに渡す。"""
    # ✅ 今の印を知っているのは、このサイトの中だけ
    mark = request.headers.get("x-gate-passed", "")
    if not secrets.compare_digest(mark.encode(), MARK.encode()):
        stop = gate(request, MARK)
        if stop:
            return stop
    return page(request)`,
};

export const FIX2: Snippet = {
  repo: 'labs',
  file: 'lab88_internal_header/solution.py',
  start: 18,
  code: `def guests(request, inn):
    """スタッフだけが見る、予約の一覧。"""
    # ✅ 係を通ったかに頼らず、ページでも、もう一度確かめる
    if not inn.is_staff(request):
        return 302, "/login"
    return 200, inn.guest_list()`,
};
