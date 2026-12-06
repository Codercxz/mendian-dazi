"""Prepare the static export for a GitHub Pages project URL."""

import argparse
import re
import shutil
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
TEXT_FILES = {".css", ".html", ".js", ".json", ".rsc", ".webmanifest"}
LOCAL_PATH = re.compile(
    r"""(?<=[="'`(])/(?="""
    r"(?:_next|accessories|products|apple-knowledge|solution-preview|api|\.netlify)/"
    r"|__lmdz-[a-z-]+"
    r"""|[\w.-]+\.(?:html|rsc|json|js|webmanifest|png|webp|svg|ico)(?=[?"'`\\\s)#<]))"""
)
HOME_LINK = re.compile(r"""(\bhref=|\bhref\\*":\s*)(\\*["'])/(?=\2)""")
ORIGINAL_ANALYTICS = re.compile(r"\(function\(\)\{(?=(?:\n|\\+n)  function inject\(\)\{)")
RETAIL_CACHE = re.compile(r"retail-(?=shell-|assets-|offline-)")


def rewrite(text, path, base_path):
    cache_prefix = base_path[1:] + "-retail-"
    text = LOCAL_PATH.sub(base_path + "/", text)
    text = RETAIL_CACHE.sub(cache_prefix, text)
    text = HOME_LINK.sub(lambda match: match.group(1) + match.group(2) + base_path + "/", text)

    if "https://sdk.51.la/" in text:
        text = ORIGINAL_ANALYTICS.sub("(function(){return;", text)

    if path.name in {"sw.js", "manifest.webmanifest"}:
        text = re.sub(r"""(["'])/\1""", rf"\g<1>{base_path}/\1", text)
    if path.name == "sw.js":
        text = re.sub(r'\{"url":"/_headers","revision":"[0-9a-f]+"\},', "", text)
    if path.name == "force-refresh.html":
        text = text.replace("location.replace('/?", f"location.replace('{base_path}/?")
        text = text.replace(
            "registrations.map(",
            f"registrations.filter((registration) => new URL(registration.scope).pathname === '{base_path}/').map(",
        )
        text = text.replace("keys.map(", f"keys.filter((key) => key.startsWith('{cache_prefix}')).map(")
    if path.parent.name == "chunks" and path.name.startswith("page-"):
        # GitHub Pages only serves static files. Show a message before sending form data.
        text = text.replace(
            "if(e.preventDefault(),Pe)return;Fe(!0)",
            "if(e.preventDefault(),Pe)return;return Ne(`在线预览暂不接收反馈或愿望提交。`);Fe(!0)",
        )
    if path.parent.name == "chunks" and path.name.startswith("index-"):
        text = text.replace("window.location.href=`/`", f"window.location.href=`{base_path}/`")
    return text


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--base-path", required=True)
    args = parser.parse_args()
    if not re.fullmatch(r"/[A-Za-z0-9][A-Za-z0-9._-]*", args.base_path):
        parser.error("--base-path must be the project URL path, for example /mendian-dazi")

    shutil.copytree(SITE, args.output)
    for path in args.output.rglob("*"):
        if path.is_file() and path.suffix in TEXT_FILES:
            original = path.read_text(encoding="utf-8")
            published = rewrite(original, path, args.base_path)
            if published != original:
                path.write_text(published, encoding="utf-8")

    admin_route = args.output / "admin"
    admin_route.mkdir()
    shutil.copyfile(args.output / "admin.html", admin_route / "index.html")


if __name__ == "__main__":
    main()
