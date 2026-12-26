"""make-lab124-postcard.swift が描いた絵の部品を、1 ビット 1 点に詰めて labs/lab124_cut_off_address/_parts.py に書く（作り直すときだけ使う。macOS）。

    python3 -I videos/scripts/make-lab124-parts.py
"""
import base64
import json
import subprocess
import textwrap
import zlib
from pathlib import Path

HERE = Path(__file__).resolve().parent
raw = subprocess.run(["swift", str(HERE / "make-lab124-postcard.swift")], capture_output=True, text=True, check=True).stdout
parts = {k: [int(w), int(h), format(int("1" + b, 2), "x")] for k, w, h, b in (line.split() for line in raw.splitlines())}
packed = base64.b64encode(zlib.compress(json.dumps(parts).encode(), 9)).decode()
(HERE.parents[1] / "labs/lab124_cut_off_address/_parts.py").write_text(
    '"""当選はがきの絵の部品（1 ビット 1 点の白黒。videos/scripts/make-lab124-parts.py で作ったもの）。"""\n'
    "import base64\nimport json\nimport zlib\n\nPACKED = (\n" + "\n".join(f'    "{s}"' for s in textwrap.wrap(packed, 150)) + "\n)\n\n\ndef load():\n"
    '    """{名前: (幅, 高さ, 点の列)}。点は 1 が黒、0 が白"""\n'
    "    return {k: (w, h, bin(int(b, 16))[3:]) for k, (w, h, b) in json.loads(zlib.decompress(base64.b64decode(PACKED))).items()}\n")
print("部品", len(parts), "字数", len(packed))
