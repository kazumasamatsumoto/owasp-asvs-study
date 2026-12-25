"""Lab 88: 「確認済み」の印を信じる — 模範解答。"""
import secrets

MARK = secrets.token_hex(16)  # ✅ サイトが起動するたびに、くじ引きで決める


def handle(request, gate, page):
    """届いた通信を、係に通してから、ページに渡す。"""
    # ✅ 今の印を知っているのは、このサイトの中だけ
    mark = request.headers.get("x-gate-passed", "")
    if not secrets.compare_digest(mark.encode(), MARK.encode()):
        stop = gate(request, MARK)
        if stop:
            return stop
    return page(request)


def guests(request, inn):
    """スタッフだけが見る、予約の一覧。"""
    # ✅ 係を通ったかに頼らず、ページでも、もう一度確かめる
    if not inn.is_staff(request):
        return 302, "/login"
    return 200, inn.guest_list()
