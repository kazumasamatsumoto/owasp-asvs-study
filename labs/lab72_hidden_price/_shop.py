"""ケーキ屋の値段表と、注文の画面（商品も値段も架空のもの。支払いも、文字を返すだけ）。"""
import re
from html import escape, unescape
from urllib.parse import parse_qsl, urlencode

NAMES = {"cake": "いちごのホールケーキ", "cookie": "クッキー"}
PRICES = {"cake": 3200, "cookie": 400}  # お店（サーバー）の側にある値段表（円）


def hidden(**fields: object) -> str:
    """見えない欄（type="hidden"）を並べた、注文の画面。"""
    return "\n".join(f'<input type="hidden" name="{k}" value="{escape(str(v))}">' for k, v in fields.items())


def press_button(page: str) -> str:
    """「注文する」を押したときに、ブラウザが送る中身（画面の欄を、そのまま並べたもの）。"""
    return urlencode([(k, unescape(v)) for k, v in re.findall(r'name="([^"]*)" value="([^"]*)"', page)])


def read_form(body: str) -> dict[str, str]:
    """届いた中身を、欄の名前と値に分ける。"""
    return dict(parse_qsl(body))


def charge(item: str, price: int) -> str:
    """支払いを済ませる（ここでは、レシートの文字を返すだけ）。"""
    return f"{NAMES[item]}　{price:,} 円で支払い済み"
