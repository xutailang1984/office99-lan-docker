#!/bin/zsh
set -eu
cd "${0:A:h}/../.."
folder="$PWD/.runtime/campus-20261214/deliverables"
if [[ ! -f "$folder/index.html" ]];then
  echo "未找到本机影片，改为打开可直接游玩的天台花园。"
  folder="$PWD/docs/campus"
fi
if [[ -d "/Applications/Google Chrome.app" ]]; then
  exec /usr/bin/open -a "Google Chrome" "$folder/index.html"
fi
exec /usr/bin/open "$folder/index.html"
