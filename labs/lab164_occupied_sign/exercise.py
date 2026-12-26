"""Lab 164: 外から返せる「使用中」— ここを修正してください。"""


def open_page(site, name, number):
    """ページを、編集画面で開く。ほかの人が編集中なら、断る"""
    page = site.pages[number]
    if page["editing"] not in (None, name):
        raise ValueError(f"{page['editing']}が、編集中です")
    page["editing"] = name  # ❌ 直せる人かは、見ていない
    return page["text"]


def save_page(site, name, number, text):
    """直した文を保存して、「編集中」を外す"""
    page = site.pages[number]
    if name not in page["editors"]:
        raise PermissionError("このページは、直せません")
    if page["editing"] != name:
        raise ValueError("先に、編集画面で開いてください")
    page["text"], page["editing"] = text, None
