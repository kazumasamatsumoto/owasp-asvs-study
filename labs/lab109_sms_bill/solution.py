"""Lab 109: SMS の確認コード — 模範解答。"""
import secrets

COUNTRIES = ("+81",)  # ✅ お店が商品を届ける国だけ


def send_code(site, phone):
    if not phone.startswith(COUNTRIES):
        return 403
    if site.count(phone) >= 3:  # ✅ 同じ番号には、1 時間に 3 通まで
        return 429
    if site.count_all() >= 60:  # ✅ お店全体でも、1 時間に 60 通まで
        return 503
    code = f"{secrets.randbelow(10**6):06}"
    site.sms(phone, f"確認コード: {code}")
    return 200
