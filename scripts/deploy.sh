#!/bin/zsh
# Deploy Lumber Retailer and/or Garden Retail News to Vercel (team nick-6864s-projects).
# Usage: scripts/deploy.sh [lumberretailer|gardenretailnews ...]   (default: both)
# Hardware Counter deploys itself to GitHub Pages on push to main.
set -euo pipefail
cd "${0:A:h}/.."
export PATH=$(ls -d ~/.nvm/versions/node/*/bin | tail -1):$PATH
ORG=team_nFkT3A5nPLa8ICSg2ZHf8CfA
S=(--scope nick-6864s-projects)
typeset -A PROJ=(lumberretailer prj_D6lHP27LJAI7C0rrMzSb9wmXsWjg gardenretailnews prj_feK4IUi2dKDPAsL4942T80z0QAId)
sites=($@); (( $#sites )) || sites=(lumberretailer gardenretailnews)
for s in $sites; do
  mkdir -p .vercel
  printf '{"projectId":"%s","orgId":"%s"}' "$PROJ[$s]" "$ORG" > .vercel/project.json
  vercel pull --yes --environment production $S >/dev/null
  SITE=$s vercel build --prod $S >/dev/null
  vercel deploy --prebuilt --prod $S 2>&1 | grep -E "^ *(Production|Aliased)"
done
rm -rf .vercel
