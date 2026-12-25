"""Lab 93: だれでも見られる置き場 — 模範解答。"""

# クラウドの置き場の設定（だれが・何を・どこまで）
SETTINGS = [
    # ✅ だれでも見てよいのは、public/ の中だけ
    {"who": "*", "can": ["get"], "path": "public/*"},
    # ✅ 宛名の表は、印刷の係だけ
    {"who": "print-staff", "can": ["list", "get"], "path": "*"},
]
