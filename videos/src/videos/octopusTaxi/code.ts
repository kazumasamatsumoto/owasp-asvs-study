import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab138_octopus_taxi/exercise.py',
  start: 4,
  code: `def preview(net, host):
    """リンクの先の中身を見せる。社内（10 番地）は、断る"""
    first = int(host.split(".")[0])  # ❌「012」を、12 と読む
    if first == 10:
        raise PermissionError("社内の番地は、開けません")
    return net.fetch(host)`,
};

export const FETCH: Snippet = {
  repo: 'labs',
  file: 'lab138_octopus_taxi/_travel.py',
  start: 31,
  code: `    def fetch(self, host):
        ip = socket.inet_ntoa(socket.inet_aton(host))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab138_octopus_taxi/solution.py',
  start: 8,
  code: `def preview(net, host):
    """リンクの先の中身を見せる。社内（10 番地）は、断る"""
    ip = IPv4Address(socket.inet_aton(host))  # ✅ つなぐ側と同じ読み方
    if ip in OFFICE_NET:
        raise PermissionError("社内の番地は、開けません")
    return net.fetch(str(ip))  # ✅ 確かめた番地に、つなぐ`,
};
