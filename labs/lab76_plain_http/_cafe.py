"""カフェの Wi-Fi と、花子さんのブラウザのまね。

TLS の握手と暗号化は本物（ssl モジュール）だが、メモリの中だけで行い、通信はしない。
Browser は、ブラウザの決まりのうち、この演習に要る 4 つだけを持つ。
  1. 301 の案内に従う  2. Cookie を次から送る  3. Secure の付いた Cookie は https でだけ送る
  4. Strict-Transport-Security を https で受け取ったら、次からそのサイトを https で開く
"""
import ssl
from pathlib import Path
from urllib.parse import urlsplit

from _shop import Request, Response

CERTS = Path(__file__).resolve().parent / "_certs"


class Wifi:
    """電波は、近くの席にも届く。seen は、そこで見えたもの（1 つの行き来ごとに 1 つ）。"""

    def __init__(self) -> None:
        self.seen: list[bytes] = []

    def can_read(self, text: str) -> bool:
        return any(text.encode() in s for s in self.seen)


class Browser:
    def __init__(self, serve, wifi: Wifi) -> None:
        self.serve, self.wifi = serve, wifi
        self.cookies: dict[str, tuple[str, bool]] = {}  # 名前 → (値, Secure か)
        self.https_only: set[str] = set()  # HSTS を受け取ったサイト
        self.url = ""
        self.trail: list[tuple[str, str, int]] = []  # 送った相手と、返事のステータス

    def open(self, url: str) -> Response:
        return self._send("GET", url, "")

    def submit(self, body: str) -> Response:
        """今開いている画面のフォームを送る。行き先は、その画面と同じ URL。"""
        return self._send("POST", self.url, body)

    def _send(self, method: str, url: str, body: str) -> Response:
        u = urlsplit(url)
        scheme = "https" if u.hostname in self.https_only else u.scheme
        cookies = {k: v for k, (v, secure) in self.cookies.items() if scheme == "https" or not secure}
        res = self._carry(u.hostname, Request(scheme, method, u.path, cookies, body))
        self.url = f"{scheme}://{u.hostname}{u.path}"
        self.trail.append((method, self.url, res.status))
        if scheme == "https" and "Strict-Transport-Security" in res.headers:
            self.https_only.add(u.hostname)
        if "Set-Cookie" in res.headers:
            pair, *attrs = [x.strip() for x in res.headers["Set-Cookie"].split(";")]
            name, value = pair.split("=", 1)
            self.cookies[name] = (value, "secure" in [a.lower() for a in attrs])
        if res.status in (301, 302, 303):
            return self._send("GET", res.headers["Location"], "")
        return res

    def _carry(self, host: str, req: Request) -> Response:
        """要求と返事を、文字にして Wi-Fi に流す。https なら、先に TLS で暗号化する。"""
        head = [f"{req.method} {req.path} HTTP/1.1", f"Host: {host}"]
        if req.cookies:
            head.append("Cookie: " + "; ".join(f"{k}={v}" for k, v in req.cookies.items()))
        sent = "\r\n".join([*head, "", req.body]).encode()
        res = self.serve(req)
        back = "\r\n".join([f"HTTP/1.1 {res.status}", *[f"{k}: {v}" for k, v in res.headers.items()], "", res.body]).encode()
        self.wifi.seen.append(_tls(host, sent, back) if req.scheme == "https" else sent + b"\r\n" + back)
        return res


def _tls(host: str, sent: bytes, back: bytes) -> bytes:
    """sent と back を本物の TLS で送り合い、線を流れたバイトを返す。"""
    cli = ssl.create_default_context(cafile=str(CERTS / "ca.pem"))
    srv = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    srv.load_cert_chain(CERTS / "shop.pem")
    c_in, c_out, s_in, s_out = (ssl.MemoryBIO() for _ in range(4))
    client = cli.wrap_bio(c_in, c_out, server_hostname=host)
    server = srv.wrap_bio(s_in, s_out, server_side=True)
    wire = b""

    def flow() -> None:
        nonlocal wire
        for src, dst in ((c_out, s_in), (s_out, c_in)):
            data = src.read()
            wire += data
            dst.write(data)

    waiting = [client, server]
    while waiting:
        for side in list(waiting):
            try:
                side.do_handshake()
                waiting.remove(side)
            except ssl.SSLWantReadError:
                pass
            flow()
    client.write(sent)
    flow()
    assert server.read(65536) == sent
    server.write(back)
    flow()
    assert client.read(65536) == back
    return wire
