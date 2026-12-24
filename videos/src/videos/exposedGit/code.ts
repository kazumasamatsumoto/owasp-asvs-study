import type { Snippet } from '../../parts/snippet';

export const CODE: Snippet = {
  repo: 'labs',
  file: 'lab64_exposed_git/exercise.py',
  start: 6,
  code: `def deploy(repo: Path, site: Path) -> None:
    """作業フォルダ（repo）から、公開フォルダ（site）を作る。"""
    # ❌ 作業フォルダを、まるごと写している（.git も入る）
    shutil.copytree(repo, site)


def serve(site: Path, path: str) -> tuple[int, bytes]:
    """公開フォルダのファイルを返す Web サーバー。"""
    file = (site / path.lstrip("/")).resolve()
    if not file.is_relative_to(site.resolve()) or not file.is_file():
        return 404, b""
    return 200, file.read_bytes()`,
};

export const FIX: Snippet = {
  repo: 'labs',
  file: 'lab64_exposed_git/solution.py',
  start: 5,
  code: `PUBLIC = ["index.html", "style.css"]  # 公開するファイル


def deploy(repo: Path, site: Path) -> None:
    """作業フォルダ（repo）から、公開フォルダ（site）を作る。"""
    # ✅ 公開すると決めたファイルだけを写す
    site.mkdir()
    for name in PUBLIC:
        shutil.copy(repo / name, site / name)`,
};

export const FIX2: Snippet = {
  repo: 'labs',
  file: 'lab64_exposed_git/solution.py',
  start: 16,
  code: `def serve(site: Path, path: str) -> tuple[int, bytes]:
    """公開フォルダのファイルを返す Web サーバー。"""
    # ✅ もし紛れ込んでも、点で始まる名前は返さない
    if any(part.startswith(".") for part in path.split("/")):
        return 404, b""
    file = (site / path.lstrip("/")).resolve()
    if not file.is_relative_to(site.resolve()) or not file.is_file():
        return 404, b""
    return 200, file.read_bytes()`,
};
