"""Check static search and sharing metadata. Rebuild the sitemap only on request."""

from __future__ import annotations

import argparse
import json
import struct
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path

BASE = "https://senyo888.github.io/codex-pets/"


def pages(site: Path) -> dict[str, Path]:
    """Map directory URLs to their static pages, including the catalogue root."""
    return {
        path.relative_to(site).as_posix().removesuffix("index.html"): path
        for path in sorted(site.rglob("index.html"))
    }


def sitemap(site: Path) -> str:
    """Avoid synthetic modification dates or URLs that only differ by fragment."""
    root = ET.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    for route in sorted(pages(site)):
        ET.SubElement(ET.SubElement(root, "url"), "loc").text = BASE + route
    ET.indent(root)
    return '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(root, encoding="unicode") + "\n"


class Metadata(HTMLParser):
    """Read the static document head without executing JavaScript."""

    def __init__(self, source: str) -> None:
        super().__init__()
        self.values: dict[str, list[str]] = {}
        self.capture = ""
        self.executable = False
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        if tag == "meta":
            key = attr.get("name") or attr.get("property")
            self.values.setdefault(key, []).append(attr.get("content") or "")
        elif tag == "link" and attr.get("rel") == "canonical":
            self.values.setdefault("canonical", []).append(attr.get("href") or "")
        elif tag == "title":
            self.capture = tag
        elif tag == "script":
            if attr.get("type") == "application/ld+json" and "src" not in attr:
                self.capture = tag
            else:
                self.executable = True
        if self.capture:
            self.values.setdefault(self.capture, []).append("")

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.capture = ""

    def handle_data(self, data):
        if self.capture:
            self.values[self.capture][-1] += data

    def read(self, key: str) -> str:
        values = self.values.get(key, [])
        if len(values) != 1 or not values[0].strip():
            raise ValueError(f"expected one nonempty {key}")
        return values[0].strip()


def validate(site: Path, pets: list[dict[str, object]], errors: list[str]) -> None:
    """Check consistent page identities, public artwork and catalogue membership."""
    path = site / "sitemap.xml"
    if not path.is_file() or path.read_text(encoding="utf-8") != sitemap(site):
        errors.append("Missing or stale sitemap. Run python3 scripts/site_discovery.py --write-sitemap")
    indexed = {f'install/{pet["id"]}/': pet for pet in pets}
    titles, descriptions = set(), set()
    for route, page in pages(site).items():
        try:
            meta = Metadata(page.read_text(encoding="utf-8"))
            url = BASE + route
            title, desc = meta.read("title"), meta.read("description")
            if title in titles or desc in descriptions:
                raise ValueError("duplicate page title or description")
            titles.add(title)
            descriptions.add(desc)
            key = page.parent.name if route else "catalogue"
            image = f"assets/share/{key}.png"
            with (site / image).open("rb") as stream:
                header = stream.read(24)
            if (len(header) != 24 or not header.startswith(b"\x89PNG\r\n\x1a\n")
                    or header[12:16] != b"IHDR" or struct.unpack(">II", header[16:24]) != (1200, 630)):
                raise ValueError(f"expected a 1200 by 630 PNG at {image}")
            expected = {
                "canonical": url, "og:url": url, "og:title": title, "og:description": desc,
                "og:image": BASE + image, "og:image:width": "1200", "og:image:height": "630",
                "twitter:card": "summary_large_image", "twitter:title": title,
                "twitter:description": desc, "twitter:image": BASE + image,
                "twitter:image:alt": meta.read("og:image:alt"),
            }
            for field, value in expected.items():
                if meta.read(field) != value:
                    raise ValueError(f"{field} does not match the page")
            graph = json.loads(meta.read("script"))["@graph"]
            entries = [item for item in graph if item.get("@id") == url + "#page"]
            if len(entries) != 1:
                raise ValueError("missing or duplicate JSON-LD page")
            entry = entries[0]
            if (entry["url"], entry["name"], entry["description"], entry["image"]) != (
                url, title, desc, BASE + image
            ):
                raise ValueError("JSON-LD page does not match the sharing metadata")
            if not route:
                items = entry["mainEntity"]
                expected_items = [
                    {"@type": "ListItem", "position": i, "name": p["displayName"], "url": p["installPage"]}
                    for i, p in enumerate(pets, start=1)
                ]
                if items["numberOfItems"] != len(pets) or items["itemListElement"] != expected_items:
                    raise ValueError("JSON-LD does not match the catalogue")
            if route in indexed:
                pet = indexed[route]
                name = str(pet["displayName"])
                if meta.executable:
                    raise ValueError("installer must remain script-free")
                if not title.startswith(name + " – ") or not title.endswith(" for Codex | Codex Pets"):
                    raise ValueError("installer title does not identify the pet and app")
                if name not in desc or name not in meta.read("og:image:alt"):
                    raise ValueError("missing pet name in installer description or alt text")
                work = entry["mainEntity"]
                if (work["name"], work["url"], work["image"]) != (
                    name, pet["installPage"], f'{BASE}assets/{pet["id"]}-preview.png'
                ):
                    raise ValueError("incorrect structured pet identity or preview")
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
            errors.append(f"{page.relative_to(site)}: {exc}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write-sitemap", action="store_true", required=True)
    parser.parse_args()
    site_root = Path(__file__).resolve().parents[1] / "site"
    (site_root / "sitemap.xml").write_text(sitemap(site_root), encoding="utf-8")
