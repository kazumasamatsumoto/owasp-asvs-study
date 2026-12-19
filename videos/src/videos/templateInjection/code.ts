import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab52_template_injection/exercise.py',
  start: 5,
  code: `def card_preview(order: Order, message: str) -> str:
    """ギフトのメッセージカードの見本を作る。message はお客さんが書いた文。"""
    # ❌ お客さんの文を、テンプレートそのものにつないでいる（文の中の {{ }} も読まれる）
    template = "{{ order.to }} さまへ\\n" + message
    return render(template, order=order)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab52_template_injection/solution.py',
  start: 5,
  code: `def card_preview(order: Order, message: str) -> str:
    """ギフトのメッセージカードの見本を作る。message はお客さんが書いた文。"""
    # ✅ テンプレートは決まった文だけにする。お客さんの文は、差し込む「値」として渡す
    template = "{{ order.to }} さまへ\\n{{ message }}"
    return render(template, order=order, message=message)`,
};
