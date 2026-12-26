"""Lab 138: タコのタクシー — ここを修正してください。"""


def preview(net, host):
    """リンクの先の中身を見せる。社内（10 番地）は、断る"""
    first = int(host.split(".")[0])  # ❌「012」を、12 と読む
    if first == 10:
        raise PermissionError("社内の番地は、開けません")
    return net.fetch(host)
