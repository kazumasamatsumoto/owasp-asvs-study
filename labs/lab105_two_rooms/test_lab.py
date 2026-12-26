import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
sys.path.insert(0, str(Path(__file__).resolve().parent))
from _target import load  # noqa: E402
from _site import ROOMS, Hotel  # noqa: E402

M = load(__file__)


class TestTwoRooms(unittest.TestCase):
    def send(self, body, sid="sid-taro"):
        hotel = Hotel(M)
        return hotel.handle(sid, body), hotel.key_machine.opened

    def test_own_room_opens(self):  # 自分の部屋は、開く（直す前でも通る）
        self.assertEqual(self.send("room=205"), (200, ["205"]))
        self.assertEqual(self.send("room=308", "sid-hanako"), (200, ["308"]))

    def test_other_room_is_refused(self):  # ほかの部屋を 1 つだけ書くと、断られる（直す前でも通る）
        self.assertEqual(self.send("room=308"), (403, []))

    def test_two_rooms(self):  # V15.3.7 部屋番号を 2 つ書いても、ほかの部屋は 1 つも開かない
        for room in ROOMS:
            if room != "205":
                self.assertNotIn(room, self.send(f"room=205&room={room}")[1])
                self.assertNotIn(room, self.send(f"room={room}&room=205")[1])

    def test_other_spelling(self):  # 名前を別の書き方（%6F は o）にしても、同じ
        self.assertNotIn("308", self.send("room=205&ro%6Fm=308")[1])

    def test_missing_room(self):  # 部屋番号が無ければ、断る
        self.assertEqual(self.send("floor=3"), (403, []))


if __name__ == "__main__":
    unittest.main()
