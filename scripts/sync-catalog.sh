#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
python3 "$ROOT/scripts/fetch-shopify-products.py"
python3 "$ROOT/scripts/download-product-images.py"
echo "Catalog sync complete."