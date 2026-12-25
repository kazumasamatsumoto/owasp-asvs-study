"""Lab 88: 「確認済み」の印を信じる — ここを修正してください。"""

MARK = "yes"  # 係が、自分で出す通信に付ける印


def handle(request, gate, page):
    """届いた通信を、係に通してから、ページに渡す。"""
    # ❌ 印は、外から来た人も、自分で付けられる
    if request.headers.get("x-gate-passed") != MARK:
        stop = gate(request, MARK)
        if stop:
            return stop
    return page(request)


def guests(request, inn):
    """スタッフだけが見る、予約の一覧。"""
    # ❌ 係が確かめたはず、と思いこんでいる
    return 200, inn.guest_list()
