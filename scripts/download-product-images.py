#!/usr/bin/env python3
"""Download product images referenced in data/products.json into public/assets."""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "products.json"
PUBLIC = ROOT / "public"


def main() -> None:
    products = json.loads(DATA.read_text(encoding="utf-8")).get("products", [])
    ok = 0
    missing = 0
    for product in products:
        url = product.get("imageUrl")
        rel = product.get("image")
        if not url or not rel:
            missing += 1
            continue
        dest = PUBLIC / rel.lstrip("/")
        dest.parent.mkdir(parents=True, exist_ok=True)
        if dest.is_file() and dest.stat().st_size > 500:
            ok += 1
            continue
        if subprocess.run(["curl", "-sfL", url, "-o", str(dest)]).returncode == 0:
            ok += 1
        else:
            missing += 1
    print(f"Images: {ok} ready, {missing} without file/url")


if __name__ == "__main__":
    main()