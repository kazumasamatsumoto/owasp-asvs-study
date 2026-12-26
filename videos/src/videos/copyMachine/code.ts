import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab137_copy_machine/exercise.py',
  start: 4,
  code: `def copy(shelf, src, title):
    """元の文書をコピーして、新しい文書を作る"""
    return shelf.new(title, src.body)  # ❌ 見てよい人を、写していない`,
};

export const NEW: Snippet = {
  repo: 'labs',
  file: 'lab137_copy_machine/_school.py',
  start: 27,
  code: `    def new(self, title, body, viewers=None):
        doc = Doc(title, body, set(EVERYONE) if viewers is None else viewers)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab137_copy_machine/solution.py',
  start: 4,
  code: `def copy(shelf, src, title):
    """元の文書をコピーして、新しい文書を作る"""
    return shelf.new(title, src.body, set(src.viewers))  # ✅ 見てよい人も、写す`,
};
