#!/bin/bash
set -e

# Install Node dependencies (--legacy-peer-deps avoids peer-dep conflicts)
npm install --legacy-peer-deps

# Run MySQL migrations only if PHP and MySQL are both reachable.
# In the Replit dev environment neither is present — migrations run on Hostinger.
if command -v php &>/dev/null; then
    php scripts/run-migrations.php || echo "Migration step failed (expected in dev — run manually on Hostinger)."
else
    echo "PHP not available — skipping DB migrations (run manually on Hostinger)."
fi
