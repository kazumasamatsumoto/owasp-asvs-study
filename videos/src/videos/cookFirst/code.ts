import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab165_cook_first/exercise.py',
  start: 5,
  code: `def receive(clinic, sender, voice):
    """声の連絡を、文字にして、受付の一覧に載せる"""
    text = transcribe(clinic, voice)  # 1 分 10 円
    if sender not in clinic.patients:  # ❌ 確かめるのは、お金を使った後
        raise PermissionError("登録の無い人です")
    clinic.inbox.append((sender, text))`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab165_cook_first/solution.py',
  start: 5,
  code: `def receive(clinic, sender, voice):
    """声の連絡を、文字にして、受付の一覧に載せる"""
    if sender not in clinic.patients:  # ✅ お金を使う前に、確かめる
        raise PermissionError("登録の無い人です")
    text = transcribe(clinic, voice)  # 1 分 10 円
    clinic.inbox.append((sender, text))`,
};
