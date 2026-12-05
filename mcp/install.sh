#!/usr/bin/env bash
set -euo pipefail

die() {
  printf '%s\n' "$*" >&2
  exit 1
}

install_skills() {
  local agent_dir skill target
  # Codex, OpenCode and Antigravity read .agents/skills. Claude Code uses .claude/skills.
  for agent_dir in .agents/skills .claude/skills; do
    for skill in "$scratch"/skills/*; do
      target="$agent_dir/${skill##*/}"
      if [[ -e "$target" || -L "$target" ]] && ! diff -qr "$skill" "$target" >/dev/null; then
        die "Existing skill differs: $target. Move it aside before reinstalling."
      fi
    done
  done
  for agent_dir in .agents/skills .claude/skills; do
    mkdir -p "$agent_dir"
    for skill in "$scratch"/skills/*; do
      target="$agent_dir/${skill##*/}"
      if [[ ! -e "$target" && ! -L "$target" ]]; then
        mkdir "$target"
        cp -R "$skill/." "$target/"
      fi
    done
  done
  printf 'Reader skills installed in %s\nStart a new Codex, Claude Code, OpenCode, or agy session in this project.\n' "$PWD"
}

main() {
  local usage='Usage: install-reader-skills.sh [--serve | --mcpfs MOUNT_DIRECTORY]'
  case "${1:-}" in
    '')
      [[ $# -eq 0 ]] || die "$usage"
      ;;
    --serve)
      [[ $# -eq 1 ]] || die "$usage"
      [[ -f "$0" ]] || die 'Save the installer to a file before using --serve.'
      ;;
    --mcpfs)
      [[ $# -eq 2 && -n "$2" ]] || die "$usage"
      [[ "$(uname -s)" == Linux ]] || die 'mcpfs mounting requires Linux.'
      command -v mcpfs-fusefs >/dev/null || die 'Install OpenAI mcpfs and put mcpfs-fusefs on PATH.'
      ;;
    *) die "$usage" ;;
  esac

  if [[ $# -gt 0 ]]; then
    command -v node >/dev/null || die 'Install Node.js 20 or later.'
    node -e 'process.exit(Number(process.versions.node.split(".")[0]) < 20 ? 1 : 0)' || die 'Install Node.js 20 or later.'
  fi

  command -v unzip >/dev/null || die 'Install unzip first.'
  scratch=$(mktemp -d)
  trap 'rm -rf "$scratch"' EXIT
  write_payload > "$scratch/payload.b64"
  if ! base64 -d < "$scratch/payload.b64" > "$scratch/payload.zip" 2>/dev/null; then
    base64 -D < "$scratch/payload.b64" > "$scratch/payload.zip"
  fi
  unzip -q "$scratch/payload.zip" -d "$scratch"

  if [[ "${1:-}" == --serve ]]; then
    node "$scratch/server/index.cjs"
  elif [[ "${1:-}" == --mcpfs ]]; then
    mkdir -p -- "$2"
    local mount_dir
    mount_dir=$(cd -- "$2" && pwd)
    printf 'Mounting reader skills at %s/skills. Keep this terminal open.\n' "$mount_dir"
    mcpfs-fusefs mount stdio:// "$mount_dir" -- node "$scratch/server/index.cjs"
  else
    install_skills
  fi
}

write_payload() {
  cat <<'READER_PAYLOAD'
{{payload}}
READER_PAYLOAD
}

main "$@"
