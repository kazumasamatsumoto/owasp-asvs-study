"""Lab 109: SMS の確認コード — ここを修正してください。"""
import secrets


def send_code(site, phone):
    code = f"{secrets.randbelow(10**6):06}"
    site.sms(phone, f"確認コード: {code}")  # ❌ だれにでも、何通でも送る
    return 200
