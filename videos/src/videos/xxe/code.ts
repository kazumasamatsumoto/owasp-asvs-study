import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab21_xxe/exercise.py',
  start: 25,
  code: `def parse_order(xml_text: str) -> dict:
    """お客さんから届いた注文の XML を読み、項目の辞書を返す。"""
    handler = _Order()
    parser = xml.sax.make_parser()
    # ❌ 外部実体を読み込む設定（XML の中から、サーバーのファイルを読ませられる）
    parser.setFeature(feature_external_ges, True)
    parser.setContentHandler(handler)
    parser.parse(io.BytesIO(xml_text.encode()))
    return handler.fields`,
};

export const NODOC: Snippet = {
  repo: 'labs',
  file: 'lab21_xxe/solution.py',
  start: 25,
  code: `class _NoDoctype(LexicalHandler):
    def startDTD(self, name, public_id, system_id):
        # ✅ 注文に DOCTYPE（実体の定義）は要らないので、あれば読む前に断る
        raise ValueError("DOCTYPE は受け付けない")`,
};

export const USE: Snippet = {
  repo: 'labs',
  file: 'lab21_xxe/solution.py',
  start: 38,
  code: `    parser.setProperty(property_lexical_handler, _NoDoctype())`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab21_xxe/solution.py',
  start: 31,
  code: `def parse_order(xml_text: str) -> dict:
    """お客さんから届いた注文の XML を読み、項目の辞書を返す。"""
    handler = _Order()
    parser = xml.sax.make_parser()
    # ✅ 外部実体は読み込まない（どちらの種類も明示して切る）
    parser.setFeature(feature_external_ges, False)
    parser.setFeature(feature_external_pes, False)
    parser.setProperty(property_lexical_handler, _NoDoctype())
    parser.setContentHandler(handler)
    parser.parse(io.BytesIO(xml_text.encode()))
    return handler.fields`,
};
