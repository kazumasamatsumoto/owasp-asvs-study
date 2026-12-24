"""お店から決済会社までの通信のまね。TLS の握手と暗号化は本物（ssl モジュール）だが、メモリの中だけで行う。

server には、途中で通信を横取りした相手も含めて「実際に電話口に出る相手」を渡す。
"""
import ssl
from pathlib import Path

CERTS = Path(__file__).resolve().parent / "_certs"
CA_FILE = str(CERTS / "ca.pem")  # 信じる認証局


class Network:
    def __init__(self, server: str):
        self.server = server  # real / self / other
        self.received = []  # 出た相手が、暗号を解いて読めた文
        self.wire = b""  # お店から出て、通信路を流れたバイト

    def connect(self, host: str, ctx: ssl.SSLContext) -> "Connection":
        """host につなぐ。証明書を確かめるかどうかは ctx しだい。"""
        return Connection(self, host, ctx)


class Connection:
    def __init__(self, net: Network, host: str, ctx: ssl.SSLContext):
        self.net = net
        srv = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        srv.load_cert_chain(CERTS / f"{net.server}.pem")
        self.c_in, self.c_out, s_in, s_out = (ssl.MemoryBIO() for _ in range(4))
        self.s_in, self.s_out = s_in, s_out
        self.client = ctx.wrap_bio(self.c_in, self.c_out, server_hostname=host)
        self.server = srv.wrap_bio(s_in, s_out, server_side=True)
        waiting = [self.client, self.server]
        while waiting:
            for side in list(waiting):
                try:
                    side.do_handshake()  # 証明書がだめなら、ここで SSLCertVerificationError
                    waiting.remove(side)
                except ssl.SSLWantReadError:
                    pass
                self._carry()

    def _carry(self):
        out = self.c_out.read()
        self.net.wire += out
        self.s_in.write(out)
        self.c_in.write(self.s_out.read())

    def request(self, text: str) -> str:
        self.client.write(text.encode())
        self._carry()
        self.net.received.append(self.server.read().decode())
        self.server.write("支払いを受け付けました".encode())
        self._carry()
        return self.client.read().decode()
