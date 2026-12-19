"""Lab 52: サーバーサイドテンプレートインジェクション — 模範解答。"""
from _shop import Order, render


def card_preview(order: Order, message: str) -> str:
    """ギフトのメッセージカードの見本を作る。message はお客さんが書いた文。"""
    # ✅ テンプレートは決まった文だけにする。お客さんの文は、差し込む「値」として渡す
    template = "{{ order.to }} さまへ\n{{ message }}"
    return render(template, order=order, message=message)
