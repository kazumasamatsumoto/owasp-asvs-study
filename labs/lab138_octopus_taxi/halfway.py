"""Lab 138: タコのタクシー — 惜しい直し方。頭が 0 の番地だけを断る。"""


def preview(net, host):
    """リンクの先の中身を見せる。社内（10 番地）は、断る"""
    if host.startswith("0"):
        raise PermissionError("頭が 0 の番地は、開けません")
    first = int(host.split(".")[0])
    if first == 10:
        raise PermissionError("社内の番地は、開けません")
    return net.fetch(host)
