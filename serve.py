#!/usr/bin/env python3
"""Local static server for the mirrored site in ./site.

Reproduces the URL rules the original host applies:
  /            -> site/index.html
  /admin       -> site/admin.html          (extensionless path maps to .html)
  /foo         -> 301 /foo/                (when site/foo/ is a directory)
  missing path -> site/404.html with status 404
"""
import http.server
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8787

CONTENT_TYPES = {
    ".html": "text/html; charset=UTF-8",
    ".js": "application/javascript; charset=UTF-8",
    ".css": "text/css; charset=UTF-8",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".ico": "image/x-icon",
    ".rsc": "application/octet-stream",
    ".webmanifest": "application/octet-stream",
}


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def guess_type(self, path):
        ext = os.path.splitext(path)[1].lower()
        return CONTENT_TYPES.get(ext) or super().guess_type(path)

    def end_headers(self):
        path = self.path.split("?", 1)[0]
        if path == "/sw.js":
            self.send_header("Cache-Control", "no-cache,no-store,must-revalidate")
        elif path.startswith("/_next/static/"):
            self.send_header("Cache-Control", "public,max-age=31536000,immutable")
        else:
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def send_head(self):
        url_path = self.path.split("?", 1)[0].split("#", 1)[0]
        fs_path = self.translate_path(url_path)
        if os.path.isdir(fs_path):
            if not url_path.endswith("/"):
                self.send_response(301)
                self.send_header("Location", url_path + "/")
                self.send_header("Content-Length", "0")
                self.end_headers()
                return None
            if os.path.isfile(os.path.join(fs_path, "index.html")):
                return super().send_head()
        elif os.path.isfile(fs_path):
            return super().send_head()
        elif os.path.isfile(fs_path + ".html"):
            self.path = url_path + ".html"
            return super().send_head()
        return self.send_not_found()

    def send_not_found(self):
        with open(os.path.join(ROOT, "404.html"), "rb") as f:
            body = f.read()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        import io
        return io.BytesIO(body)

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler) as httpd:
        print(f"门店搭子 本地副本: http://localhost:{PORT}/  (Ctrl+C 停止)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            pass
