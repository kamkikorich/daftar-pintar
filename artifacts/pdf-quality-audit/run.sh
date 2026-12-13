#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
sha256sum -c controls.sha256
python history.py
printf '%s\n' PA ID B1 B2 DOM S1 S2 | xargs -P 4 -n1 python verify.py
python rca.py
python ink.py
python negative.py
python gate.py
