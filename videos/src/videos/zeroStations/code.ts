import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab135_zero_stations/exercise.py',
  start: 4,
  code: `def mark(made_of, food):
    """献立表の印。原材料の文の中に、その食べ物があるか"""
    place = made_of.find(food)
    if place > 0:  # ❌ 0 は「無い」ではなく、「いちばん前にある」
        return "あり"
    return "なし"`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab135_zero_stations/solution.py',
  start: 4,
  code: `def mark(made_of, food):
    """献立表の印。原材料の文の中に、その食べ物があるか"""
    if food in made_of:  # ✅ 場所ではなく、「あるか、無いか」を聞く
        return "あり"
    return "なし"`,
};
