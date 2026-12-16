#!/bin/zsh
set -eu
cd "${0:A:h}"
if [[ -d "/Applications/Google Chrome.app" ]]; then
  exec /usr/bin/open -a "Google Chrome" "$PWD/index.html"
fi
exec /usr/bin/open "$PWD/index.html"
