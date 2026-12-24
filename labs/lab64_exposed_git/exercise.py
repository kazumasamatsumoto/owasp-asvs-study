"""Lab 64: 公開フォルダに残った .git — ここを修正してください。"""
import shutil
from pathlib import Path


def deploy(repo: Path, site: Path) -> None:
    """作業フォルダ（repo）から、公開フォルダ（site）を作る。"""
    # ❌ 作業フォルダを、まるごと写している（.git も入る）
    shutil.copytree(repo, site)


def serve(site: Path, path: str) -> tuple[int, bytes]:
    """公開フォルダのファイルを返す Web サーバー。"""
    file = (site / path.lstrip("/")).resolve()
    if not file.is_relative_to(site.resolve()) or not file.is_file():
        return 404, b""
    return 200, file.read_bytes()
