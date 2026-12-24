"""Lab61 のお店の支払いを、直す前（exercise.py）と直した後（solution.py）で、3 つの相手につないで記録する。

  real … 認証局が pay.example 宛てに出した証明書（正しい決済会社）
  self … pay.example と名乗る、手作りの証明書（偽物）
  other … 認証局が other.example 宛てに出した証明書（別の会社。偽物）
相手ごとに、支払いの結果・相手が読めた文・通信路にカード番号がそのまま流れたか、を残す。
name_only は、名前の確認（check_hostname）だけを切った場合（クイズの答え）。
TLS は本物だが、メモリの中だけで行う（labs/lab61_certificate_check/_network.py）。通信はしない。
結果は videos/recorded/lab61.json。

    python3 -I videos/scripts/record-lab61.py
"""
import importlib.util
import json
import ssl
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab61_certificate_check"
OUT = ROOT / "videos" / "recorded" / "lab61.json"
sys.path.insert(0, str(LAB))
from _network import CA_FILE, CERTS, Network  # noqa: E402

CARD = "4111-1111-1111-1111"  # テスト用の番号
SERVERS = ("real", "self", "other")


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab61_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def name_only(network, card, amount):
    ctx = ssl.create_default_context(cafile=CA_FILE)
    ctx.check_hostname = False
    try:
        tls = network.connect("pay.example", ctx)
    except ssl.SSLCertVerificationError as e:
        return {"ok": False, "message": e.verify_message}
    return {"ok": True, "message": tls.request(f"card={card}&amount={amount}")}


def run(pay):
    rows = {}
    for s in SERVERS:
        net = Network(s)
        res = pay(net, CARD, 9800)
        rows[s] = {**res, "received": net.received, "wire_bytes": len(net.wire), "wire_has_card": CARD.encode() in net.wire}
    return rows


def cert(s):
    out = subprocess.run(["openssl", "x509", "-in", str(CERTS / f"{s}.pem"), "-noout", "-subject", "-issuer", "-nameopt", "multiline"], capture_output=True, text=True, check=True).stdout
    names = [x.split("=")[1].strip() for x in out.splitlines() if "commonName" in x]
    return {"name": names[0], "issuer": names[1]}


record = {"certs": {s: cert(s) for s in SERVERS}, "exercise": run(load("exercise").pay), "solution": run(load("solution").pay), "name_only": run(name_only)}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
