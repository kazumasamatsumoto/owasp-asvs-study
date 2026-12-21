"""手元のメモリの中だけの「前段のプロキシ（ロードバランサ）」（通信はしない）。

nginx の $proxy_add_x_forwarded_for と同じく、来たリクエストの X-Forwarded-For の
**右端に**、直接つないできた相手の IP を書き足してアプリへ渡す。
左側に何が書いてあっても消さない（来た人が自分で書いた部分がそのまま残る）。
"""

PROXY_IP = "10.0.0.2"  # アプリから見た、前段のプロキシの IP


def forward(peer_ip: str, headers: dict) -> dict:
    """peer_ip から来たリクエストを、アプリへ渡す形にする。"""
    h = dict(headers)
    xff = h.get("X-Forwarded-For")
    h["X-Forwarded-For"] = f"{xff}, {peer_ip}" if xff else peer_ip
    return {"remote_addr": PROXY_IP, "headers": h}


def direct(peer_ip: str, headers: dict) -> dict:
    """プロキシを通らずに、アプリへ直接つないだときの形。"""
    return {"remote_addr": peer_ip, "headers": dict(headers)}
