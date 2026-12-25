import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab90_mail_header/exercise.py',
  start: 5,
  code: `def build_mail(email: str, message: str) -> str | None:
    """お客さんの入力から、お店あてのメールを作る。"""
    # ❌ 届いた文字を、そのままヘッダの行につないでいる
    head = f"From: {SHOP}\\r\\nTo: {SHOP}\\r\\nSubject: {SUBJECT}\\r\\n"
    head += f"Reply-To: {email}\\r\\n"
    return head + "\\r\\n" + message`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab90_mail_header/solution.py',
  start: 7,
  code: `ONE_ADDRESS = re.compile(r"[^\\s@,:;<>]+@[^\\s@,:;<>]+")


def build_mail(email: str, message: str) -> str | None:
    """お客さんの入力から、お店あてのメールを作る。"""
    # ✅ アドレス 1 つの形でなければ、送らない（改行もここで断る）
    if not ONE_ADDRESS.fullmatch(email):
        return None
    # ✅ ヘッダは文字をつながず、メールの部品に入れる
    mail = EmailMessage()
    mail["From"], mail["To"], mail["Subject"] = SHOP, SHOP, SUBJECT
    mail["Reply-To"] = email
    mail.set_content(message)
    return mail.as_string()`,
};
