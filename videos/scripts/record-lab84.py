"""Lab84 のトークアプリを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  photo   … 友だちから届いた、本物の年賀状の写真
  fake    … 写真だと名乗っているが、名前の最後は .exe のファイル
  renamed … 名前も .jpg に変えたが、中身はプログラムのままのファイル（クイズの答え）
通信はしない。プログラムも実際には動かさず、架空のパソコンが「動いた」と記録するだけ。
結果は videos/recorded/lab84.json。

    python3 -I videos/scripts/record-lab84.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab84_fake_photo"
OUT = ROOT / "videos" / "recorded" / "lab84.json"
sys.path.insert(0, str(LAB))
from _chat import Pc, fake_photo, photo, renamed  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab84_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def receive(mod, f):
    """新しいパソコンでファイルを 1 つ受け取り、画面の表示と、押した結果を記録する。"""
    pc = Pc()
    return {"name": f.name, "mime": f.mime, "head": f.data[:3].hex(" ").upper(),
            "show": mod.show(f), "tap": mod.tap(pc, f), "stolen": pc.stolen}


def run(mod):
    return {"photo": receive(mod, photo()), "fake": receive(mod, fake_photo()), "renamed": receive(mod, renamed())}


record = {name: run(load(name)) for name in ("exercise", "solution")}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
