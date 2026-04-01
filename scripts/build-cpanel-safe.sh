#!/usr/bin/env bash
set -euo pipefail

pnpm exec next build --webpack

rm -f skafshop-cpanel.zip
rm -f skafshop-cpanel.tar.gz

MACAN_DIR="out/assets/Macan Font"
if [[ -d "$MACAN_DIR" ]]; then
  find "$MACAN_DIR" -type f \
    ! -name 'MacanPanWeb-Regular.woff2' \
    ! -name 'MacanPanWeb-Medium.woff2' \
    ! -name 'MacanPanWeb-Semibold.woff2' \
    ! -name 'MacanPanWeb-Bold.woff2' \
    -delete
fi

(
  cd out
  zip -r ../skafshop-cpanel.zip .
  tar -czf ../skafshop-cpanel.tar.gz .
)

echo "Created skafshop-cpanel.zip"
echo "Created skafshop-cpanel.tar.gz"
