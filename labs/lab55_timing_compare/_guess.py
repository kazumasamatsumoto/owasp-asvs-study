"""返事の遅さ（Clock の ticks）だけを手がかりに、署名を前から 1 文字ずつ当てる（手元のメモリの中だけ）。

署名の中身は見ない。見るのは「受け付けたか」と「何文字比べたか」だけ。
"""
from _clock import Clock

HEX = "0123456789abcdef"


def guess_mac(accept, message: str, length: int = 64):
    known, tries, table = "", 0, []
    for pos in range(length):
        row = []
        for ch in HEX:
            cand = (known + ch).ljust(length, "0")
            clock = Clock()
            tries += 1
            if accept(message, cand, clock):
                table.append(row + [(ch, clock.ticks)])
                return {"mac": cand, "accepted": True, "tries": tries, "table": table}
            row.append((ch, clock.ticks))
        table.append(row)
        known += max(row, key=lambda r: r[1])[0]  # いちばん遅かった文字を、合っていたとみなす
    return {"mac": known, "accepted": False, "tries": tries, "table": table}
