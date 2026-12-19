"""Lab 52: サーバーサイドテンプレートインジェクション — ここを修正してください。"""
from _shop import Order, render


def card_preview(order: Order, message: str) -> str:
    """ギフトのメッセージカードの見本を作る。message はお客さんが書いた文。"""
    # ❌ お客さんの文を、テンプレートそのものにつないでいる（文の中の {{ }} も読まれる）
    template = "{{ order.to }} さまへ\n" + message
    return render(template, order=order)
