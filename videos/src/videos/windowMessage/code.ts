import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab91_window_message/exercise.py',
  start: 4,
  code: `def on_message(event: dict, order: dict) -> None:
    """注文のページに、別の窓から知らせ（postMessage）が届いたとき。"""
    data = event["data"]
    # ❌ だれが送ってきたか（event["origin"]）を、見ていない
    if data["type"] == "address":
        order["address"] = data["address"]`,
};

export const HALF: Snippet = {
  repo: 'labs',
  file: 'lab91_window_message/halfway.py',
  start: 4,
  code: `def on_message(event: dict, order: dict) -> None:
    """注文のページに、別の窓から知らせ（postMessage）が届いたとき。"""
    data = event["data"]
    # 送り主の名前に、map.example が含まれるかを確かめる
    if "map.example" in event["origin"] and data["type"] == "address":
        order["address"] = data["address"]`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab91_window_message/solution.py',
  start: 3,
  code: `MAP = "https://map.example"  # 届け先を選ぶ、地図の窓


def on_message(event: dict, order: dict) -> None:
    """注文のページに、別の窓から知らせ（postMessage）が届いたとき。"""
    # ✅ 送り主が、地図の窓と「ぴったり同じ」でなければ、捨てる
    if event["origin"] != MAP:
        return
    # ✅ 中身の形も確かめる
    match event["data"]:
        case {"type": "address", "address": str(address)}:
            order["address"] = address`,
};
