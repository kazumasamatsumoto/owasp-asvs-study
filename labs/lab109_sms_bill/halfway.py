"""Lab 109: SMS の確認コード — 惜しい直し方（番号を次々に変えれば、何通でも送らせられる）。"""
import secrets


def send_code(site, phone):
    if site.count(phone) >= 3:  # 同じ番号には、1 時間に 3 通まで
        return 429
    code = f"{secrets.randbelow(10**6):06}"
    site.sms(phone, f"確認コード: {code}")
    return 200
