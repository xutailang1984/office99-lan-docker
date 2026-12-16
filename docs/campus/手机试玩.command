#!/bin/zsh
# Finder does not necessarily source a login shell or nvm.
set -eu
cd "${0:A:h}/../.."
export PATH="/opt/homebrew/opt/node@22/bin:/usr/local/opt/node@22/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
candidates=("$HOME"/.nvm/versions/node/v22.*/bin/node(NnOn) /opt/homebrew/opt/node@22/bin/node /usr/local/opt/node@22/bin/node "$(command -v node || true)")
for runtime in "${candidates[@]}"; do
  if [[ -x "$runtime" ]] && "$runtime" -e 'process.exit(Number(process.versions.node.split(".")[0]) >= 22 ? 0 : 1)'; then
    export PATH="${runtime:h}:$PATH"
    exec "$runtime" tools/campus/phone.mjs "$@"
  fi
done
echo '启动需要 Node.js 22 或更新版本。也可以直接打开 docs/campus/index.html 在电脑上体验。'
exit 1
