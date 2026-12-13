import type { Snippet } from '../../parts/snippet';

export const REQ: Snippet = {
  repo: 'labs',
  file: 'lab40_dependency_audit/exercise.py',
  start: 3,
  code: `# 人が書いた部品表（requirements.txt）。直接使うライブラリだけ
REQUIREMENTS = """
requests==2.28.0
PyYAML==5.3.1
Pillow==8.4.0
Jinja2
"""  # ❌ Jinja2 の版を決めていない`,
};

export const INST: Snippet = {
  repo: 'labs',
  file: 'lab40_dependency_audit/exercise.py',
  start: 11,
  code: `# 実際に入っているもの（pip freeze）。requests や Jinja2 が連れてきた部品も入る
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
"""`,
};

export const ADV: Snippet = {
  repo: 'labs',
  file: 'lab40_dependency_audit/advisories.json',
  start: 1,
  code: `[
  {"id": "CVE-2020-14343", "package": "pyyaml", "ranges": [["0", "5.4"]], "cvss": 9.8, "summary": "full_load で読むと任意のコードが動く"},
  {"id": "CVE-2022-22817", "package": "pillow", "ranges": [["0", "9.0.0"]], "cvss": 9.8, "summary": "ImageMath.eval で任意の式が動く"},
  {"id": "CVE-2023-43804", "package": "urllib3", "ranges": [["0", "1.26.17"], ["2.0.0", "2.0.6"]], "cvss": 8.1, "summary": "別のサイトへの転送で Cookie ヘッダが漏れる"},
  {"id": "CVE-2023-32681", "package": "requests", "ranges": [["2.3.0", "2.31.0"]], "cvss": 6.1, "summary": "転送先に Proxy-Authorization ヘッダが漏れる"},
  {"id": "CVE-2020-28493", "package": "jinja2", "ranges": [["0", "2.11.3"]], "cvss": 5.3, "summary": "urlize の正規表現で止まる（ReDoS）"}
]`,
};

export const AUDIT: Snippet = {
  repo: 'labs',
  file: 'lab40_dependency_audit/audit.py',
  start: 19,
  code: `def audit(text: str) -> dict:
    found, unknown, checked = [], [], 0
    for line in text.splitlines():
        line = line.split("#")[0].strip()
        if not line:
            continue
        if "==" not in line:  # 版が決まっていない → 何が入るか分からないので、判定できない
            unknown.append(line)
            continue
        name, v = (s.strip() for s in line.split("=="))
        checked += 1
        for a in ADVISORIES:
            if a["package"] == name.lower().replace("_", "-") and affected(v, a["ranges"]):
                fixed = next(hi for lo, hi in a["ranges"] if version(lo) <= version(v) < version(hi))
                found.append((a["cvss"], name, v, a["id"], fixed))
    return {"checked": checked, "found": sorted(found, key=lambda f: (-f[0], f[1])), "unknown": unknown}`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab40_dependency_audit/solution.py',
  start: 3,
  code: `# 人が書いた部品表（requirements.txt）。直接使うライブラリだけ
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
"""`,
};
