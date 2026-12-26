"""Lab 138: タコのタクシー — 模範解答。"""
import socket
from ipaddress import IPv4Address, IPv4Network

OFFICE_NET = IPv4Network("10.0.0.0/8")


def preview(net, host):
    """リンクの先の中身を見せる。社内（10 番地）は、断る"""
    ip = IPv4Address(socket.inet_aton(host))  # ✅ つなぐ側と同じ読み方
    if ip in OFFICE_NET:
        raise PermissionError("社内の番地は、開けません")
    return net.fetch(str(ip))  # ✅ 確かめた番地に、つなぐ
