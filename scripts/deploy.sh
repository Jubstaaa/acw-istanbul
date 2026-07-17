#!/usr/bin/env bash
# One-command deploy to the Plesk/Windows/iisnode host — no SSH, no CI needed.
#
#   build (prod URL) -> rewrite baked paths for Windows -> zip -> FTP upload
#   -> trigger server-side /__deploy -> verify /admin + /api/contact + /tr
#
# The GitHub Actions runner reaches this Turkish host unreliably over HTTPS
# (empty responses on the deploy trigger), so this local script is the reliable
# path. Secrets come from ./.deploy.local (gitignored):
#   FTP_HOST, FTP_USER, FTP_PASS, SERVER_ROOT, SITE_URL
set -euo pipefail
cd "$(dirname "$0")/.."

[ -f .deploy.local ] || { echo "missing .deploy.local (FTP creds + SERVER_ROOT + SITE_URL)"; exit 1; }
set -a; . ./.deploy.local; set +a
FTP="$FTP_USER:$FTP_PASS"

echo "==> build ($SITE_URL)"
rm -rf .next
NEXT_PUBLIC_SITE_URL="$SITE_URL" bun run build

echo "==> rewrite baked build paths -> $SERVER_ROOT"
SERVER_ROOT="$SERVER_ROOT" node scripts/patch-server-paths.mjs

echo "==> zip"
rm -f deploy.zip
zip -qr deploy.zip \
    .next server.js web.config next.config.ts package.json postcss.config.mjs tsconfig.json \
    src public messages \
    -x '.next/cache/*'
ls -lh deploy.zip

echo "==> upload deploy.zip via FTP"
curl -fsS --max-time 600 -T deploy.zip -u "$FTP" "ftp://$FTP_HOST/httpdocs/deploy.zip"

echo "==> trigger server-side deploy"
TOKEN=$(curl -fsS --max-time 30 -u "$FTP" "ftp://$FTP_HOST/httpdocs/.deploytoken")
out=$(curl -sk --max-time 300 "$SITE_URL/__deploy?token=$TOKEN" || true)
echo "$out"
case "$out" in
    *"deployed ok"*) : ;;
    *) echo "trigger did not confirm; verifying via health check anyway" ;;
esac
rm -f deploy.zip

echo "==> health check"
for i in $(seq 1 12); do
    a=$(curl -sk -o /dev/null -w "%{http_code}" --max-time 25 "$SITE_URL/admin" || echo 000)
    c=$(curl -sk -o /dev/null -w "%{http_code}" --max-time 25 "$SITE_URL/api/contact" || echo 000)
    t=$(curl -sk -o /dev/null -w "%{http_code}" --max-time 25 "$SITE_URL/tr" || echo 000)
    echo "  try $i: /admin=$a /api/contact=$c /tr=$t"
    if [ "$a" = "200" ] && [ "$c" = "405" ] && [ "$t" = "307" ]; then
        echo "==> deployed and healthy ✅"
        exit 0
    fi
    sleep 10
done
echo "==> site did not come back healthy ❌"
exit 1
