#!/usr/bin/env python3
"""Fetch product catalog from live sitemap + per-product .js endpoints."""
from __future__ import annotations

import json
import re
import subprocess
import time
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "products.json"
SITEMAP_URL = (
    "https://jinafashionhub.com/sitemap_products_1.xml"
    "?from=9415233568936&to=15505975836840"
)
# Only fetch missing handles; keep a short gap to avoid Shopify rate limits.
DELAY_SECONDS = 0.35


def curl_text(url: str) -> str | None:
    result = subprocess.run(
        ["curl", "-sfL", "-A", "Mozilla/5.0", url],
        capture_output=True,
        text=True,
    )
    if result.returncode != 0:
        return None
    body = result.stdout.strip()
    if not body or body.startswith("local_rate"):
        return None
    return body


def money_minor(value: str | int | float | None) -> int | None:
    """Normalize Shopify price values to integer minor units (paise).

    Shopify product `.js` endpoints already return integer minor units (e.g. 299900
    for Rs. 2,999.00), while `.json` endpoints return decimal strings (e.g. "2999.00").
    """
    if value in (None, "") or isinstance(value, bool):
        return None
    if isinstance(value, int):
        return value
    if isinstance(value, str):
        stripped = value.strip()
        if not stripped:
            return None
        if stripped.isdigit():
            return int(stripped)
        return int(round(float(stripped) * 100))
    if value.is_integer() and value >= 10000:
        return int(value)
    return int(round(value * 100))


def asset_name(url: str) -> str:
    return Path(urllib.parse.urlparse(url).path).name


def parse_handles(sitemap_xml: str) -> list[str]:
    handles: list[str] = []
    for match in re.finditer(r"<loc>https://jinafashionhub\.com/products/([^<]+)</loc>", sitemap_xml):
        handles.append(match.group(1).strip())
    return handles


def load_existing() -> dict[str, dict]:
    payload = json.loads(DATA.read_text(encoding="utf-8"))
    return {item["handle"]: item for item in payload.get("products", [])}


def first_image_url(raw: dict) -> str | None:
    images = raw.get("images") or []
    if not images:
        return None
    first = images[0]
    if isinstance(first, str):
        src = first
    elif isinstance(first, dict):
        src = first.get("src") or ""
    else:
        return None
    if src.startswith("//"):
        src = "https:" + src
    return src.split("?")[0] if src else None


def product_from_js(raw: dict) -> dict:
    variant = raw["variants"][0] if raw.get("variants") else {}
    image_url = first_image_url(raw)
    entry = {
        "id": str(raw["id"]),
        "handle": raw["handle"],
        "title": raw["title"],
        "imageUrl": image_url,
        "salePriceMinor": money_minor(variant.get("price")),
        "compareAtPriceMinor": money_minor(variant.get("compare_at_price"))
        if variant.get("compare_at_price")
        else None,
        "reviewCount": 0,
        "tags": raw.get("tags") or [],
        "productType": raw.get("product_type") or "",
    }
    if image_url:
        entry["image"] = f"/assets/products/{asset_name(image_url)}"
    return entry


def main() -> None:
    sitemap = curl_text(SITEMAP_URL)
    if not sitemap:
        raise SystemExit("Could not fetch product sitemap")

    handles = parse_handles(sitemap)
    by_handle = load_existing()
    added = 0
    failed = 0

    for index, handle in enumerate(handles, start=1):
        if handle in by_handle:
            continue
        time.sleep(DELAY_SECONDS)
        body = curl_text(f"https://jinafashionhub.com/products/{handle}.js")
        if not body:
            failed += 1
            print(f"[{index}/{len(handles)}] skip {handle}")
            continue
        entry = product_from_js(json.loads(body))
        by_handle[handle] = entry
        added += 1
        if added % 10 == 0:
            print(f"imported {added} new products…")

    merged = sorted(by_handle.values(), key=lambda item: item["title"].lower())
    DATA.write_text(json.dumps({"products": merged}, indent=2), encoding="utf-8")
    print(f"Done: {len(merged)} products total ({added} added, {failed} failed).")


if __name__ == "__main__":
    main()