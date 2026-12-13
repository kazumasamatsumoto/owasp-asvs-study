"""Lab 40: 使っているライブラリの診断 — 小さなアプリの部品表（ここを修正してください）。"""

# 人が書いた部品表（requirements.txt）。直接使うライブラリだけ
REQUIREMENTS = """
requests==2.28.0
PyYAML==5.3.1
Pillow==8.4.0
Jinja2
"""  # ❌ Jinja2 の版を決めていない

# 実際に入っているもの（pip freeze）。requests や Jinja2 が連れてきた部品も入る
INSTALLED = """
certifi==2024.7.4
charset-normalizer==2.1.0
idna==3.7
Jinja2==2.11.2
MarkupSafe==1.1.1
Pillow==8.4.0
PyYAML==5.3.1
requests==2.28.0
urllib3==1.26.9
"""
