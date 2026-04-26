#!/usr/bin/env bash
set -euo pipefail

# Prevent macOS from generating AppleDouble files (._*) and xattr metadata
# entries while creating archives.
export COPYFILE_DISABLE=1
export COPY_EXTENDED_ATTRIBUTES_DISABLE=1

MODE="${1:-all}"

if [[ "$MODE" != "all" && "$MODE" != "tar-only" ]]; then
  echo "Usage: bash scripts/build-cpanel-safe.sh [all|tar-only]"
  exit 1
fi

pnpm exec next build --webpack

rm -f skafshop-cpanel.zip
rm -f skafshop-cpanel.tar.gz

# Remove macOS metadata files that can trigger noisy/blocked uploads on cPanel
# (e.g. __MACOSX, .DS_Store, and AppleDouble "._*" files).
rm -rf out/__MACOSX
find out -type f \( -name '.DS_Store' -o -name '._*' \) -delete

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
  tar -czf ../skafshop-cpanel.tar.gz \
    --format=ustar \
    --exclude='./__MACOSX' \
    --exclude='*/.DS_Store' \
    --exclude='*/._*' \
    .

  if [[ "$MODE" == "all" ]]; then
    # -X excludes extra file attributes (helps avoid Apple metadata in archive).
    zip -r -X ../skafshop-cpanel.zip . -x "*/__MACOSX/*" -x "*/.DS_Store" -x "*/._*"
  fi
)

echo "Created skafshop-cpanel.tar.gz"
if [[ "$MODE" == "all" ]]; then
  echo "Created skafshop-cpanel.zip"
fi
