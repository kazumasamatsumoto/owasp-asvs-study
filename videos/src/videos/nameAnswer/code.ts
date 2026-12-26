import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab117_answer_in_name/exercise.py',
  start: 5,
  code: `def new_picture(answers):
    """絵を 1 枚用意して、その名前を返す（名前は、絵のファイル名になる）"""
    word = new_word()
    answers[word] = word  # ❌ 答えを、そのまま絵の名前にしている
    return word


def passes(answers, picture, answer):
    """入れた文字が、絵の答えと同じなら True"""
    return picture in answers and answers[picture] == answer`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab117_answer_in_name/halfway.py',
  start: 14,
  code: `def passes(answers, picture, answer):
    """入れた文字が、絵の答えと同じなら True"""
    return picture in answers and answers[picture] == answer`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab117_answer_in_name/solution.py',
  start: 7,
  code: `def new_picture(answers):
    """絵を 1 枚用意して、その名前を返す（名前は、絵のファイル名になる）"""
    name = secrets.token_hex(8)  # ✅ 答えと関係の無い、くじ引きの名前
    answers[name] = new_word()
    return name


def passes(answers, picture, answer):
    """入れた文字が、絵の答えと同じなら True"""
    word = answers.pop(picture, None)  # ✅ 合っていても違っていても、1 回で捨てる
    return word is not None and word == answer`,
};
