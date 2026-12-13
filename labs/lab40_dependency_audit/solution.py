"""Lab 40: 使っているライブラリの診断 — 小さなアプリの部品表（模範解答）。"""

# 人が書いた部品表（requirements.txt）。直接使うライブラリだけ
REQUIREMENTS = """
requests==2.32.4
PyYAML==6.0.2
Pillow==11.3.0
Jinja2==3.1.6
"""  # ✅ 全部の版を決め、弱点が直った版に上げる

# 実際に入っているもの（pip freeze）。連れてきた部品も、直った版に
INSTALLED = """
certifi==2024.7.4
charset-normalizer==3.4.2
idna==3.7
Jinja2==3.1.6
MarkupSafe==3.0.2
Pillow==11.3.0
PyYAML==6.0.2
requests==2.32.4
urllib3==2.6.0
"""
