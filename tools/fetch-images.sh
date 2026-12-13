#!/usr/bin/env bash
# Downloads every image listed in assets/images/sources.txt from helicus.com
# and writes an optimised copy to its local path (resized, stripped, progressive).
# Usage: bash tools/fetch-images.sh            (skips files that already exist)
#        FORCE=1 bash tools/fetch-images.sh    (re-download everything)
set -uo pipefail
cd "$(dirname "$0")/.."

if command -v magick >/dev/null 2>&1; then IM="magick"; elif command -v convert >/dev/null 2>&1; then IM="convert"; else IM=""; fi
[ -z "$IM" ] && echo "ImageMagick not found: images will be saved unoptimised."

tmp="$(mktemp -d)"
ok=0; fail=0
while IFS='|' read -r dest url maxw; do
  [[ -z "$dest" || "$dest" == \#* ]] && continue
  if [[ -s "$dest" && "${FORCE:-0}" != "1" ]]; then continue; fi
  mkdir -p "$(dirname "$dest")"
  src="$tmp/src_$(basename "$url")"
  if ! curl -fsSL --retry 3 --max-time 60 -A "Mozilla/5.0 (helicus-redesign image sync)" "$url" -o "$src"; then
    echo "FAILED  $url"; fail=$((fail+1)); continue
  fi
  if [[ -n "$IM" ]]; then
    case "$dest" in
      *.png) $IM "$src" -resize "${maxw}x${maxw}>" -strip "$dest" ;;
      *)     $IM "$src" -background white -alpha remove -alpha off -resize "${maxw}x${maxw}>" \
                 -strip -quality 80 -sampling-factor 4:2:0 -interlace JPEG "$dest" ;;
    esac
  else
    cp "$src" "$dest"
  fi
  if [[ -s "$dest" ]]; then echo "ok      $dest"; ok=$((ok+1)); else echo "FAILED  $dest"; fail=$((fail+1)); fi
done < assets/images/sources.txt
rm -rf "$tmp"
echo "Downloaded: $ok  Failed: $fail"
