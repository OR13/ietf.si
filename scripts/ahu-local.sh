#!/bin/sh
set -eu

if [ "$#" -ne 1 ]; then
    printf 'Usage: %s <build|config|codex|opencode|mcp>\n' "$0" >&2
    exit 2
fi

case "$1" in
    build|config|codex|opencode|mcp) ;;
    *)
        printf 'Unknown ahu pilot command: %s\n' "$1" >&2
        exit 2
        ;;
esac

project_root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd -P)
ahu_checkout=${AHU_CHECKOUT:-"$HOME/github.com/moai-agent/ahu"}
if [ ! -f "$ahu_checkout/crates/ahu/Cargo.toml" ] || [ ! -f "$ahu_checkout/crates/ahu-mcp/Cargo.toml" ]; then
    printf 'Set AHU_CHECKOUT to a local ahu checkout. Checked %s.\n' "$ahu_checkout" >&2
    exit 1
fi
ahu_checkout=$(CDPATH='' cd -- "$ahu_checkout" && pwd -P)
export AHU_CHECKOUT="$ahu_checkout"
export OTEL_SDK_DISABLED=true

# Build logs belong on stderr, including when launched as an MCP server.
case "$1" in
    mcp)
        (cd "$ahu_checkout" && cargo build --locked --target-dir "$ahu_checkout/target" -p ahu-mcp) >&2
        cd "$project_root"
        exec "$ahu_checkout/target/debug/ahu-mcp"
        ;;
    *)
        (cd "$ahu_checkout" && cargo build --locked --target-dir "$ahu_checkout/target" -p ahu -p ahu-mcp) >&2
        if [ "$1" = build ]; then
            exit 0
        fi
        cd "$project_root"
        case "$1" in
            codex|opencode)
                AHU_PILOT_HARNESS=$(command -v "$1")
                export AHU_PILOT_HARNESS
                export PATH="$project_root/scripts/ahu-harness:$PATH"
                ;;
        esac
        exec "$ahu_checkout/target/debug/ahu" "$1"
        ;;
esac
