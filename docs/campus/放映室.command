#!/bin/zsh
set -eu
cd "${0:A:h}/../.."
exec "./预览 Office99.command" --studio "$@"
