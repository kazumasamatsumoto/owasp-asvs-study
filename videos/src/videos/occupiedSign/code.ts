import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab164_occupied_sign/exercise.py',
  start: 4,
  code: `def open_page(site, name, number):
    """ページを、編集画面で開く。ほかの人が編集中なら、断る"""
    page = site.pages[number]
    if page["editing"] not in (None, name):
        raise ValueError(f"{page['editing']}が、編集中です")
    page["editing"] = name  # ❌ 直せる人かは、見ていない
    return page["text"]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab164_occupied_sign/solution.py',
  start: 4,
  code: `def open_page(site, name, number):
    """ページを、編集画面で開く。ほかの人が編集中なら、断る"""
    page = site.pages[number]
    if name not in page["editors"]:  # ✅ 直せる人だけが、「編集中」にできる
        raise PermissionError("このページは、直せません")
    if page["editing"] not in (None, name):
        raise ValueError(f"{page['editing']}が、編集中です")
    page["editing"] = name
    return page["text"]`,
};
