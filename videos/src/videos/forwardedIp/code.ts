import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab57_forwarded_ip/exercise.py',
  start: 7,
  code: `def client_ip(req: dict) -> str:
    """来た人の IP。"""
    xff = req["headers"].get("X-Forwarded-For")
    if xff:
        # ❌ 先頭は、来た人が自分で書ける部分。それを信じる
        return xff.split(",")[0].strip()
    return req["remote_addr"]


def admin_page(req: dict) -> tuple[int, str]:
    """社内の回線からだけ開ける管理画面。"""
    ip = client_ip(req)
    if ipaddress.ip_address(ip) in OFFICE:
        return 200, f"管理画面（{ip}）会員 1,204 人の一覧"
    return 403, f"社内からだけです（{ip}）"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab57_forwarded_ip/solution.py',
  start: 4,
  code: `OFFICE = ipaddress.ip_network("198.51.100.0/24")  # 社内の回線
TRUSTED_PROXY = "10.0.0.2"  # 自分で置いた前段のプロキシ（1 段）


def client_ip(req: dict) -> str:
    """来た人の IP。"""
    ip = req["remote_addr"]
    if ip == TRUSTED_PROXY:
        # ✅ 自分のプロキシが書き足した右端だけを使う
        hops = req["headers"].get("X-Forwarded-For", "").split(",")
        ip = hops[-1].strip() or ip
    return ip`,
};
