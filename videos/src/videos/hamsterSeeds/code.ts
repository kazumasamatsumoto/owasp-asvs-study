import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab168_hamster_seeds/exercise.py',
  start: 5,
  code: `def write_out(text, words, paper):
    """短い言葉を、もとの言葉に戻しながら、紙に書く"""
    for part in PART.findall(text):
        if part in words:
            # ❌ もとの言葉の中にも、短い言葉がある。何字になるかは、見ていない
            write_out(words[part], words, paper)
        else:
            paper.write(part)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab168_hamster_seeds/solution.py',
  start: 4,
  code: `MAX_PAPER = 2_000  # 紙に書いてよい、字の数


def write_out(text, words, paper):
    """短い言葉を、もとの言葉に戻しながら、紙に書く"""
    for part in PART.findall(text):
        if part in words:
            write_out(words[part], words, paper)
        # ✅ 書く前に、書いた後の長さを確かめる
        elif len(paper) + len(part) > MAX_PAPER:
            raise Refused("できあがりが、長すぎます")
        else:
            paper.write(part)`,
};
