"""Lab 21: XXE（XML の外部実体） — ここを修正してください。"""
import io
import xml.sax
from xml.sax.handler import feature_external_ges


class _Order(xml.sax.ContentHandler):
    """<order> の中の項目を {名前: 文字} にまとめる。"""

    def __init__(self):
        super().__init__()
        self.fields, self._buf = {}, []

    def startElement(self, name, attrs):
        self._buf = []

    def characters(self, text):
        self._buf.append(text)

    def endElement(self, name):
        if name != "order":
            self.fields[name] = "".join(self._buf).strip()


def parse_order(xml_text: str) -> dict:
    """お客さんから届いた注文の XML を読み、項目の辞書を返す。"""
    handler = _Order()
    parser = xml.sax.make_parser()
    # ❌ 外部実体を読み込む設定（XML の中から、サーバーのファイルを読ませられる）
    parser.setFeature(feature_external_ges, True)
    parser.setContentHandler(handler)
    parser.parse(io.BytesIO(xml_text.encode()))
    return handler.fields
