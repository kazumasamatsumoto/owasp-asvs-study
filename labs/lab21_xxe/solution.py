"""Lab 21: XXE（XML の外部実体） — 模範解答。"""
import io
import xml.sax
from xml.sax.handler import LexicalHandler, feature_external_ges, feature_external_pes, property_lexical_handler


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


class _NoDoctype(LexicalHandler):
    def startDTD(self, name, public_id, system_id):
        # ✅ 注文に DOCTYPE（実体の定義）は要らないので、あれば読む前に断る
        raise ValueError("DOCTYPE は受け付けない")


def parse_order(xml_text: str) -> dict:
    """お客さんから届いた注文の XML を読み、項目の辞書を返す。"""
    handler = _Order()
    parser = xml.sax.make_parser()
    # ✅ 外部実体は読み込まない（どちらの種類も明示して切る）
    parser.setFeature(feature_external_ges, False)
    parser.setFeature(feature_external_pes, False)
    parser.setProperty(property_lexical_handler, _NoDoctype())
    parser.setContentHandler(handler)
    parser.parse(io.BytesIO(xml_text.encode()))
    return handler.fields
