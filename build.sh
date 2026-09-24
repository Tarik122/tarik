#!/bin/sh
# Builds dp-igre.zip for WordPress → Plugins → Add New → Upload Plugin.
set -e
cd "$(dirname "$0")"
rm -f dp-igre.zip
python3 - <<'PY'
import os, zipfile
with zipfile.ZipFile("dp-igre.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for root, _, files in os.walk("dp-igre"):
        for f in sorted(files):
            z.write(os.path.join(root, f))
PY
echo "Built dp-igre.zip"
