import type { Snippet } from '../../parts/snippet';

export const BEFORE: Snippet = {
  repo: 'labs',
  file: 'lab30_heartbeat_overread/exercise.py',
  start: 11,
  code: `def heartbeat(mem: bytearray, payload: bytes, length: int) -> bytes:
    """ハートビート（生きてる？の確認）。届いた文字を、そのまま送り返す。length は相手が書いてきた長さ。"""
    mem[0:len(payload)] = payload  # 届いた文字を、受け取り用の場所に置く
    # ❌ 相手が書いてきた長さを信じて、その長さだけメモリから読んで返す
    return bytes(mem[0:length])`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab30_heartbeat_overread/solution.py',
  start: 11,
  code: `def heartbeat(mem: bytearray, payload: bytes, length: int) -> bytes:
    """ハートビート（生きてる？の確認）。届いた文字を、そのまま送り返す。length は相手が書いてきた長さ。"""
    # ✅ 書いてきた長さが、実際に届いた文字より長ければ、返さずに捨てる
    if length > len(payload) or len(payload) > 16:
        return b""
    mem[0:len(payload)] = payload
    return bytes(mem[0:length])`,
};
