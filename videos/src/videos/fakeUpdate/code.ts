import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab87_fake_update/exercise.py',
  start: 5,
  code: `def update(now: str, server, pc) -> str:
    """年賀状ソフトを開くたびに動く、自動更新。"""
    info = server.latest()
    if not newer(info["version"], now):
        return "最新です"
    data = server.download(info["url"])
    # ❌ だれが作ったかを確かめずに、そのまま動かす
    return pc.run(data)`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab87_fake_update/solution.py',
  start: 5,
  code: `def update(now: str, server, pc) -> str:
    """年賀状ソフトを開くたびに動く、自動更新。"""
    info = server.latest()
    if not newer(info["version"], now):
        return "最新です"
    data = server.download(info["url"])
    # ✅ 版の番号と中身に、作者の署名があるか。鍵は、ソフトに入れておいたもの
    signed = info["version"].encode() + b"\\n" + data
    if not verify(AUTHOR_KEY, signed, info["sign"]):
        return "作者の署名がないので、入れません"
    return pc.run(data)`,
};
