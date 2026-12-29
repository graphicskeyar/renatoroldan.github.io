"""Check a static Pages build's routes, media, fragment links, and size limits."""

import os
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = set()
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attributes = dict(attributes)
        if attributes.get("id"):
            self.ids.add(attributes["id"])
        for attribute in ("href", "src", "poster"):
            if attributes.get(attribute):
                self.links.add(attributes[attribute])
        for attribute in ("srcset", "imagesrcset"):
            if attributes.get(attribute):
                candidates = attributes[attribute].split(",")
                self.links.update(candidate.split()[0] for candidate in candidates if candidate.strip())


def main():
    root = Path(sys.argv[1] if len(sys.argv) > 1 else "out")
    base = os.environ.get("NEXT_PUBLIC_BASE_PATH", "").rstrip("/")
    pages = {path: Page(path) for path in root.rglob("*.html")}
    files = [path for path in root.rglob("*") if path.is_file()]
    assert root / "index.html" in pages, "Missing home page"
    assert root / "404.html" in pages, "Missing GitHub Pages 404 document"
    assert (root / "robots.txt").is_file() and (root / "sitemap.xml").is_file()
    errors = []
    for path, page in pages.items():
        for link in page.links:
            url = urlsplit(link)
            if url.scheme or url.netloc:
                if url.scheme == "http":
                    errors.append(f"{path}: insecure resource {link}")
                continue
            if url.path.startswith("/"):
                if base and not (url.path == base or url.path.startswith(base + "/")):
                    errors.append(f"{path}: missing base path in {link}")
                    continue
                target = root / unquote(url.path[len(base):]).lstrip("/")
            else:
                target = path.parent / unquote(url.path) if url.path else path
            if target.is_dir():
                target /= "index.html"
            if not target.is_file():
                errors.append(f"{path}: missing {link}")
            elif target in pages and url.fragment and unquote(url.fragment) not in pages[target].ids:
                errors.append(f"{path}: invalid fragment {link}")
    total = sum(path.stat().st_size for path in files)
    largest = max(files, key=lambda path: path.stat().st_size)
    if total >= 1_000_000_000:
        errors.append(f"Export exceeds the 1 GB Pages budget: {total:,} bytes")
    if largest.stat().st_size >= 100 * 1024**2:
        errors.append(f"File exceeds the GitHub repository limit: {largest}")
    if errors:
        raise SystemExit("\n".join(sorted(set(errors))))
    print(f"Verified {len(pages)} HTML documents, {len(files)} files, {total:,} bytes. "
          f"Largest file: {largest.relative_to(root)} ({largest.stat().st_size:,} bytes).")


if __name__ == "__main__":
    main()
