import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab105_two_rooms/exercise.py',
  start: 5,
  code: `def open_door(request, key_machine):
    rooms = parse_qs(request.body).get("room", [""])
    if rooms[0] != request.guest_room:  # ❌ 1 つ目だけを見る
        return 403
    return key_machine.open(request.body)  # ❌ 届いた文字を、そのまま渡す`,
};

export const MACHINE: Snippet = {
  repo: 'labs',
  file: 'lab105_two_rooms/_site.py',
  start: 18,
  code: `    def open(self, body: str) -> int:
        room = dict(parse_qsl(body)).get("room")
        if room not in ROOMS:
            return 404
        self.opened.append(room)
        return 200`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab105_two_rooms/halfway.py',
  start: 5,
  code: `def open_door(request, key_machine):
    if request.body.count("room=") > 1:  # 「room=」が 2 回あったら断る
        return 403
    rooms = parse_qs(request.body).get("room", [""])
    if rooms[0] != request.guest_room:
        return 403
    return key_machine.open(request.body)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab105_two_rooms/solution.py',
  start: 5,
  code: `def open_door(request, key_machine):
    rooms = parse_qs(request.body).get("room", [])
    if rooms != [request.guest_room]:  # ✅ 1 つだけで、自分の部屋
        return 403
    return key_machine.open(urlencode({"room": rooms[0]}))  # ✅ 確かめた値で書き直す`,
};
