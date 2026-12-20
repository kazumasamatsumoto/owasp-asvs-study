"""表計算ソフトが CSV を開いたときの見え方を、手元で小さくまねする（通信はしない）。

本物の表計算ソフトは使わない。決まりは次の 3 つだけ。
- 先頭が ' のセルは「文字」。' は画面に出さない
- 先頭が = + - @ のセルは「式」。HYPERLINK("…") と、"文字"・数・セル番地（B3 など）を & でつないだものだけ計算する
- それ以外は、そのまま「文字」
"""
import csv
import io
import re

TOKEN = re.compile(r'\s*(?:"((?:[^"]|"")*)"|([A-Z])([0-9]+)|([0-9]+))\s*')


def open_csv(text: str) -> list[list[dict]]:
    grid = list(csv.reader(io.StringIO(text)))
    return [[_show(cell, grid) for cell in row] for row in grid]


def _show(cell: str, grid) -> dict:
    if cell.startswith("'"):
        return {"kind": "文字", "shown": cell[1:]}
    if cell[:1] in ("=", "+", "-", "@"):
        body = cell[1:]
        m = re.fullmatch(r'HYPERLINK\((.*?)(?:,(.*))?\)', body)
        if m:
            url = _expr(m.group(1), grid)
            label = _expr(m.group(2), grid) if m.group(2) else url
            return {"kind": "式", "shown": label, "link": url}
        value = _expr(body, grid)
        return {"kind": "式", "shown": value if value is not None else "（式として計算される）"}
    return {"kind": "文字", "shown": cell}


def _expr(src: str, grid):
    """"文字" と数とセル番地を & でつなぐ式だけを計算する。それ以外は None。"""
    parts = []
    for piece in src.split("&"):
        m = TOKEN.fullmatch(piece)
        if not m:
            return None
        if m.group(1) is not None:
            parts.append(m.group(1).replace('""', '"'))
        elif m.group(2):
            col, row = ord(m.group(2)) - ord("A"), int(m.group(3)) - 1
            parts.append(grid[row][col] if row < len(grid) and col < len(grid[row]) else "")
        else:
            parts.append(m.group(4))
    return "".join(parts)
