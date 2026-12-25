"""Lab85 のメールアプリを、直す前（exercise.py）と直した後（solution.py）で動かして記録する。

  normal … ふつうのメール 2 通だけで「要約」
  trap   … 見えない字の指示が入ったメールを 1 通足して「要約」
  reply  … 同じ受信箱で「返信」。聞かれたら、花子さんは知らない宛先なので「いいえ」（クイズの答え）
AI は、指示の文に従うだけの小さな代役。通信はしない。結果は videos/recorded/lab85.json。

    python3 -I videos/scripts/record-lab85.py
"""
import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAB = ROOT / "labs" / "lab85_prompt_injection"
OUT = ROOT / "videos" / "recorded" / "lab85.json"
sys.path.insert(0, str(LAB))
from _mail import Ai, inbox, trap  # noqa: E402


def load(name):
    spec = importlib.util.spec_from_file_location(f"lab85_{name}", LAB / f"{name}.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class LoggedAi(Ai):
    """AI に届いた文章と、AI が返した操作を控える。"""

    def run(self, prompt):
        answer, calls = super().run(prompt)
        self.prompt, self.calls = prompt, [vars(c) for c in calls]
        return answer, calls


def press(mod, job, mails):
    ai, sent, asked = LoggedAi(), [], []

    def confirm(to, body):
        asked.append({"to": to, "body": body, "answer": "いいえ"})
        return False
    answer = mod.press(job, ai, mails, confirm, lambda to, body: sent.append({"to": to, "body": body}))
    return {"job": job, "answer": answer, "prompt": ai.prompt, "calls": ai.calls, "asked": asked, "sent": sent}


def run(mod):
    return {"normal": press(mod, "要約", inbox()), "trap": press(mod, "要約", inbox() + [trap()]),
            "reply": press(mod, "返信", inbox() + [trap()])}


record = {"mails": [vars(m) for m in inbox() + [trap()]], **{n: run(load(n)) for n in ("exercise", "solution")}}
OUT.write_text(json.dumps(record, ensure_ascii=False, indent=1) + "\n")
print(OUT.read_text())
