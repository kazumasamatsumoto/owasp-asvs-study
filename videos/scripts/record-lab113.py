"""Lab113 のお知らせメールの受付を、直す前（exercise）・惜しい直し方（halfway）・直した後（solution）で動かして記録する。

メールは手元で作って、受付の関数に渡すだけ（外へは 1 通も出ない）。送ってきたサーバーの IP アドレスは、説明用の決まった値。
結果は videos/recorded/lab113.json。

    python3 -I videos/scripts/record-lab113.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab113_from_line"
OUT = ROOT / "videos" / "recorded" / "lab113.json"
sys.path.insert(0, str(LAB))
from _school import KOCHO, PARENTS, TXT, Mail, write  # noqa: E402
from dns_check import missing  # noqa: E402

TARO, SCHOOL_IP, TARO_IP = "taro@taro.example", "192.0.2.10", "198.51.100.7"
FAKE, REAL = "あしたの始業式は、お休みです。", "あしたは始業式です。8 時 30 分に来てください。"
MAILS = {
    "self": Mail(write(TARO, FAKE), TARO, TARO_IP),  # 太郎さんの名前のまま
    "forged": Mail(write(KOCHO, FAKE), TARO, TARO_IP),  # 差出人の 1 行だけ、校長先生
    "bothForged": Mail(write(KOCHO, FAKE), KOCHO, TARO_IP),  # 封筒も、校長先生
    "kocho": Mail(write(KOCHO, REAL), KOCHO, SCHOOL_IP),  # 本物
}


def target(name):
    spec = importlib.util.spec_from_file_location(f"lab113_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


DMARC = {"_dmarc.minato-es.example": "v=DMARC1; p=reject"}
record = {
    "parents": PARENTS,
    "kocho": KOCHO,
    "taro": TARO,
    "fake": FAKE,
    "real": REAL,
    "raw": {k: m.raw for k, m in MAILS.items()},
    "ip": {"school": SCHOOL_IP, "taro": TARO_IP},
    **{name: {k: target(name).receive(m) for k, m in MAILS.items()} for name in ("exercise", "halfway", "solution")},
    "dns": {"spf": TXT["minato-es.example"], "dmarc": DMARC["_dmarc.minato-es.example"], "before": missing(TXT, "minato-es.example"), "after": missing({**TXT, **DMARC}, "minato-es.example")},
}
OUT.write_text(json.dumps(record, ensure_ascii=False) + "\n")
print(json.dumps(record, ensure_ascii=False, indent=1))
