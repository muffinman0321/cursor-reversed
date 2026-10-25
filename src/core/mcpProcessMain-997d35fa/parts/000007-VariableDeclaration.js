var al,
  Fi,
  rn = k({
    "core.ts"() {
      "use strict";

      h(), kt(), Sr(), Jt(), al = 126, Fi = `IFS= builtin read -r -d '' __cursor_command <&5 2>/dev/null || { builtin printf '%s\\n' 'The command did not run: a shell startup file ($BASH_ENV or .zshenv) closed or replaced file descriptor 5, which carries the command. Run it again; this shell now passes commands as arguments.' >&2; builtin exit ${al}; }; exec 5<&-; builtin set -- "$__cursor_command"; builtin unset __cursor_command; `;
    }
  }),
  cl,
  Hi,
  wg,
  Eg,
  E9 = k({
    "dump_bash_state.ts"() {
      "use strict";

      h(), cl = "__CURSOR_BASH_STATE_START__", Hi = "__CURSOR_BASH_STATE_END__", wg = `#!/usr/bin/env bash

# Usage:
#   source dump_bash_state.bash
#   dump_bash_state OUTPUT_FILE
# Or execute directly (captures a subshell's state):
#   ./dump_bash_state.bash OUTPUT_FILE

dump_bash_state() {
  set -euo pipefail

  # Require base64 for safe encoding of emitted sections
  if ! command -v base64 >/dev/null 2>&1; then
    echo "Error: base64 command is required" >&2
    return 1
  fi

  # Helper to log timing, only if DUMP_BASH_STATE_TIMING is set
  if [[ -n "\${DUMP_BASH_STATE_TIMING:-}" ]]; then
    # Timing setup
    if [[ "\${BASH_VERSION%%.*}" -ge 5 ]]; then
      # Use EPOCHREALTIME if available (bash 5+)
      local start_time=\${EPOCHREALTIME}
      local step_start=\${EPOCHREALTIME}
      _log_timing() {
        local step_name="$1"
        local now=\${EPOCHREALTIME}
        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")
        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")
        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)
" "$step_name" "$step_duration" "$total_duration" >&2
        step_start=$now
      }
    else
      # Fallback for older bash versions
      local start_time=$(command date +%s.%N)
      local step_start=$(command date +%s.%N)
      _log_timing() {
        local step_name="$1"
        local now=$(command date +%s.%N)
        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")
        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")
        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)
" "$step_name" "$step_duration" "$total_duration" >&2
        step_start=$now
      }
    fi
  else
    _log_timing() { :; }
  fi

  # Helper to append a line to output file
  _emit() {
    builtin printf '%s
' "$1"
  }

  # Helper to safely encode and emit unsafe values
  _emit_encoded() {
    local content="$1"
    local var_name="$2"
    if [[ -n "$content" ]]; then
      # Builtin printf, not a here-document: no argument length limit, and no temp file
      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)
' "$var_name" "$(command base64 <<<"$content" | command tr -d '
')"
      builtin printf 'builtin eval "$cursor_snap_%s"
' "$var_name"
    fi
  }

  # Aliases replay after the functions, so a user function named alias would run in place of
  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span
  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a
  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.
  _builtin_alias_lines() {
    [[ -n "$1" ]] || return 0
    builtin printf '%s
' "$1" | LC_ALL=C command awk -v sq="'" '
      !q && /^alias / { $0 = "builtin " $0 }
      {
        print
        for (i = 1; i <= length($0); i++) {
          c = substr($0, i, 1)
          if (q == 1) { if (c == sq) q = 0 }
          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }
          else if (c == "\\\\") i++
          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }
          else if (c == sq) q = 1
        }
      }' 2>/dev/null ||
      builtin printf '%s
' "$1"
  }

  # Start fresh
  _log_timing "file_init"

  # Emit start marker at the very beginning of the output
  _emit "__CURSOR_BASH_STATE_START__"

  # Working directory
  _emit "$PWD"
  _log_timing "working_dir"

  # The shell starts in POSIX mode when it inherits POSIXLY_CORRECT. POSIX_MODE_B64
  # turns it back on after the functions if the session had it on.
  _emit "builtin set +o posix; builtin unset POSIXLY_CORRECT"

  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't
  # bake it into the snapshot that every later command re-evals (IDE-2911:
  # Cypress boots as plain Node until a new chat). Exact unset rather than the
  # line-based grep below, which would also eat vars whose name or multiline
  # value merely contains the token. The shell exits right after the dump.
  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true

  # Environment variables (export statements)
  # Filter out: proxy settings plus request/session-scoped vars that must not
  # leak across shell executions.
  local env_vars
  env_vars=$(builtin export -p 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command grep -vE '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT(=|$)' || true)
  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then
    env_vars=$(builtin printf '%s
' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)
  fi
  _emit_encoded "$env_vars" "ENV_VARS_B64"
  _log_timing "environment"

  # POSIX shell options (replayable as set +/-o lines). Exclude the errexit/nounset/
  # pipefail this function force-enables above, so they are not baked into the restored
  # snapshot and leaked onto every subsequent command (a stray pipefail makes a
  # successful 'cmd | head' report exit 141).
  local posix_opts
  posix_opts=$(builtin shopt -po 2>/dev/null | command grep -vE '^set [-+]o (errexit|nounset|pipefail|posix)$' || true)
  _emit_encoded "$posix_opts" "POSIX_OPTS_B64"
  _log_timing "posix_options"

  # Bash shopt options (replayable as shopt -s/-u lines)
  local bash_opts
  bash_opts=$(builtin shopt -p 2>/dev/null || true)
  _emit_encoded "$bash_opts" "BASH_OPTS_B64"
  _log_timing "bash_options"

  # Functions: capture all functions
  local all_functions
  all_functions=$(builtin declare -f 2>/dev/null || true)
  _emit_encoded "$all_functions" "FUNCTIONS_B64"
  _log_timing "functions"

  # Aliases
  local aliases
  aliases=$(_builtin_alias_lines "$(builtin alias -p 2>/dev/null || true)" || true)
  _emit_encoded "$aliases" "ALIASES_B64"
  _log_timing "aliases"

  # POSIX mode makes a function name that is not a POSIX identifier, such as my-fn, a
  # fatal error, so it is replayed after the functions. Turning it on resets shopt
  # options such as inherit_errexit, so the shopt state is replayed again after it.
  local posix_mode=""
  if builtin shopt -qo posix; then
    posix_mode=$(builtin printf 'builtin set -o posix
'; builtin export -p | command grep -E '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT=' || true; command sed 's/^shopt /builtin shopt /' <<<"$bash_opts")
  fi
  _emit_encoded "$posix_mode" "POSIX_MODE_B64"
  _log_timing "posix_mode"

  # Done
  _emit "# end of bash state dump"
  _emit "__CURSOR_BASH_STATE_END__"
  _log_timing "finalize"
}
`, Eg = wg;
    }
  });
function A9(e) {
  return `'${e.replace(/['\u2018\u2019\u201A\u201B]/g, "$&$&")}'`;
}
var Ag,
  Rg,
  Tg,
  kg,
  R9 = k({
    "dump_powershell_state.ts"() {
      "use strict";

      h(), Ag = `
function Dump-PowerShellState {
    param(
        [Parameter(Mandatory = $true)]
        [string]$OutputFile
    )

    function Emit {
        param([string]$Content)
        Add-Content -Path $OutputFile -Value $Content -Encoding UTF8
    }

    if (Test-Path $OutputFile) {
        Remove-Item $OutputFile -Force
    }
    New-Item -Path $OutputFile -ItemType File -Force | Out-Null
    #Log-Timing "file_init"

    Emit $PWD.Path
    #Log-Timing "working_dir"

    function ShouldPersistEnvVar {
        param([string]$Name)
        if ($Name -eq 'CURSOR_CONVERSATION_ID') {
            return $false
        }
        if ($Name -eq 'CURSOR_REQUEST_ID') {
            return $false
        }
        if ($Name -like 'CURSOR_AGENT_STORE*') {
            return $false
        }
        if ($Name -like '*CURSOR_SANDBOX*') {
            return $false
        }
        if ($Name -eq 'ELECTRON_RUN_AS_NODE') {
            return $false
        }
        return $true
    }

    $envVars = Get-ChildItem Env: | Sort-Object Name
    foreach ($var in $envVars) {
        if (-not (ShouldPersistEnvVar -Name $var.Name)) {
            continue
        }
        $encoded = [System.Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([string]$var.Value))
        Emit ('Set-Item -LiteralPath ''Env:{0}'' -Value ([System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String(''{1}'')))' -f $var.Name, $encoded)
    }
    #Log-Timing "environment"

    $aliases = Get-Alias | Sort-Object Name
    foreach ($alias in $aliases) {
        $definition = $alias.Definition

        if ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::ReadOnly) {
        }
        elseif ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::Constant) {
        }
        elseif ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::AllScope) {
        }
        else {
            Emit ('Set-Alias -Name "{0}" -Value "{1}"' -f $alias.Name, $definition)
        }
    }

    #Log-Timing "finalize"
}
`, Rg = `
try { [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
try { [Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
try { $global:OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
`, Tg = (e, t, r, n, s) => `
${s?.utf8Console ? Rg : ""}
${e}

Set-Location ${A9(t)}

# Out-Default writes held-back table output before exit, dot-sourcing keeps the command's state for the dump
. {
${r}
} | Out-Default
$COMMAND_EXIT_CODE = $LASTEXITCODE

${Ag}
Dump-PowerShellState -OutputFile "${n}"

exit $COMMAND_EXIT_CODE
`, kg = Tg;
    }
  }),
  ll,
  Bi,
  ul,
  Ig,
  dl,
  Pg = k({
    "dump_zsh_state.ts"() {
      "use strict";

      h(), ll = "__CURSOR_ZSH_STATE_START__", Bi = "__CURSOR_ZSH_STATE_END__", ul = `  local tool
  for tool in base64 tr; do
    if ! builtin whence -p "$tool" >/dev/null 2>&1; then
      builtin print -ru2 -- "Shell state not saved: $tool is not on PATH"
      return 0
    fi
  done
  if ! command base64 </dev/null >/dev/null 2>&1; then
    builtin print -ru2 -- "Shell state not saved: the environment is too large to run commands"
    return 0
  fi
`, Ig = `#!/usr/bin/env zsh

# Usage:
#   source dump_zsh_state.zsh
#   dump_zsh_state
# Or execute directly (captures a subshell's state):
#   ./dump_zsh_state.zsh

# Define a function so sourcing won't alter caller state; emulate locally inside
function dump_zsh_state() {
  emulate -L zsh -o errreturn -o pipefail
  set -u


  # Helper to log timing, only if DUMP_ZSH_STATE_TIMING is set
  if [[ -n "\${DUMP_ZSH_STATE_TIMING:-}" ]]; then
    # Timing setup
    typeset start_time=\${EPOCHREALTIME}
    typeset step_start=\${EPOCHREALTIME}
    _log_timing() {
      typeset step_name="$1"
      typeset now=\${EPOCHREALTIME}
      typeset step_duration=$((now - step_start))
      typeset total_duration=$((now - start_time))
      builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)
" "$step_name" "$step_duration" "$total_duration" >&2
      step_start=$now
    }
  else
    _log_timing() { :; }
  fi

  # Ensure parameter arrays are available
  builtin zmodload -F zsh/parameter p:parameters p:options p:functions p:aliases p:galiases p:saliases 2>/dev/null || true
  _log_timing "zmodload"

  # Helper to print a line to stdout
  _emit() {
    builtin print -r -- "$1"
  }

  # Helper to safely encode and emit unsafe values
  _emit_encoded() {
    local content="$1"
    local var_name="$2"
    if [[ -n "$content" ]]; then
      # Builtin printf, not a here-document: no argument length limit, and no temp file
      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)
' "$var_name" "$(command base64 <<<"$content" | command tr -d '
')"
      builtin printf 'builtin eval "$cursor_snap_%s"
' "$var_name"
    fi
  }

  # Aliases replay after the functions, so a user function named alias would run in place of
  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span
  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a
  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.
  _builtin_alias_lines() {
    [[ -n "$1" ]] || return 0
    builtin printf '%s
' "$1" | LC_ALL=C command awk -v sq="'" '
      !q && /^alias / { $0 = "builtin " $0 }
      {
        print
        for (i = 1; i <= length($0); i++) {
          c = substr($0, i, 1)
          if (q == 1) { if (c == sq) q = 0 }
          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }
          else if (c == "\\\\") i++
          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }
          else if (c == sq) q = 1
        }
      }' 2>/dev/null ||
      builtin printf '%s
' "$1"
  }

  _log_timing "init"

${ul}
  # Emit start marker at the very beginning of the output
  _emit "__CURSOR_ZSH_STATE_START__"

  # Header
  _emit "$PWD"

  _emit "# zsh state dump generated on $(command date +'%Y-%m-%d %H:%M:%S %z')"
  _log_timing "header"

  # Working directory
  _log_timing "working_dir"

  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't
  # bake it into the snapshot that every later command re-evals (IDE-2911:
  # Cypress boots as plain Node until a new chat). Exact unset rather than the
  # line-based grep below, which would also eat vars whose name or multiline
  # value merely contains the token. The shell exits right after the dump.
  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true

  # Environment variables (exported)
  # Filter out: proxy settings plus request/session-scoped vars that must not
  # leak across shell executions.
  # Under a non-UTF-8 locale zsh writes byte 0xa7 inside $'...' as M-', which
  # its own parser reads as the closing quote (zsh 5.9 Src/utils.c quotestring,
  # https://github.com/zsh-users/zsh/blob/zsh-5.9/Src/utils.c); the sed rewrites
  # that one escape to the \xA7 form so the restore eval can parse it. It runs
  # only on scalar $'...' lines: a plain-quoted value can hold the same four
  # characters literally, and there they must stay.
  local env_vars
  env_vars=$(builtin typeset -xp 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command sed "/^export[^=]*=[\\$]'/ s/\\\\\\\\M-'/\\\\\\\\xa7/g" || true)
  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then
    env_vars=$(builtin printf '%s
' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)
  fi
  _emit_encoded "$env_vars" "ENV_VARS_B64"
  _log_timing "env_variables"

  # Options (replayable as setopt lines). Exclude the errreturn/nounset/pipefail this
  # function force-enables above, so they are not baked into the restored snapshot and
  # leaked onto every subsequent command (a stray pipefail makes a successful
  # 'cmd | head' report exit 141).
  local zsh_opts
  zsh_opts=$(setopt 2>/dev/null | command grep -vE '^(errreturn|nounset|pipefail)$' | command awk '{printf "builtin setopt %s 2>/dev/null || true\\n", $0}' || true)
  _emit_encoded "$zsh_opts" "ZSH_OPTS_B64"
  _log_timing "options"

  # Functions: dump all functions at once (much faster than individual processing)
  local all_functions
  all_functions=$(builtin typeset -f 2>/dev/null || true)
  _emit_encoded "$all_functions" "FUNCTIONS_B64"
  _log_timing "functions"

  # Aliases (regular, global, and suffix)
  local alias_lines
  alias_lines=$({
    builtin alias -L 2>/dev/null || true
    builtin alias -gL 2>/dev/null || true
    builtin alias -sL 2>/dev/null || true
  })
  _builtin_alias_lines "$alias_lines" || true
  _log_timing "aliases"

  # Done
  _emit "# end of zsh state dump"
  _emit "__CURSOR_ZSH_STATE_END__"
  _log_timing "finalize"
}
`, dl = Ig;
    }
  }),
  hl,
  Og,
  fl,
  T9 = k({
    "dump_zsh_state_light.ts"() {
      "use strict";

      h(), Pg(), hl = "__CURSOR_ZSH_STATE_LIGHT_VALID__", Og = `#!/usr/bin/env zsh

# Usage:
#   source dump_zsh_state_light.zsh
#   dump_zsh_state_light
# Or execute directly (captures a subshell's state):
#   ./dump_zsh_state_light.zsh

# Lightweight version that skips function tracking for better performance

# Define a function so sourcing won't alter caller state; emulate locally inside
function dump_zsh_state_light() {
  emulate -L zsh -o errreturn -o pipefail
  set -u


  # Helper to log timing, only if DUMP_ZSH_STATE_TIMING is set
  if [[ -n "\${DUMP_ZSH_STATE_TIMING:-}" ]]; then
    # Timing setup
    typeset start_time=\${EPOCHREALTIME}
    typeset step_start=\${EPOCHREALTIME}
    _log_timing() {
      typeset step_name="$1"
      typeset now=\${EPOCHREALTIME}
      typeset step_duration=$((now - step_start))
      typeset total_duration=$((now - start_time))
      builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)
" "$step_name" "$step_duration" "$total_duration" >&2
      step_start=$now
    }
  else
    _log_timing() { :; }
  fi

  # Ensure parameter arrays are available
  builtin zmodload -F zsh/parameter p:parameters p:options p:aliases p:galiases p:saliases 2>/dev/null || true
  _log_timing "zmodload"

  # Helper to print a line to stdout
  _emit() {
    builtin print -r -- "$1"
  }

  # Helper to safely encode and emit unsafe values
  _emit_encoded() {
    local content="$1"
    local var_name="$2"
    if [[ -n "$content" ]]; then
      # Builtin printf, not a here-document: no argument length limit, and no temp file
      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)
' "$var_name" "$(command base64 <<<"$content" | command tr -d '
')"
      builtin printf 'eval "$cursor_snap_%s"
' "$var_name"
    fi
  }

  _log_timing "init"

${ul}
  # Emit validity marker so we can detect if dump_zsh_state_light completed
  _emit "__CURSOR_ZSH_STATE_LIGHT_VALID__"

  # Header
  _emit "$PWD"

  _emit "# zsh state dump (light) generated on $(command date +'%Y-%m-%d %H:%M:%S %z')"
  _log_timing "header"

  # Working directory
  _log_timing "working_dir"

  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't
  # bake it into the snapshot that every later command re-evals (IDE-2911:
  # Cypress boots as plain Node until a new chat). Exact unset rather than the
  # line-based grep below, which would also eat vars whose name or multiline
  # value merely contains the token. The shell exits right after the dump.
  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true

  # Environment variables (exported)
  # Filter out: proxy settings plus request/session-scoped vars that must not
  # leak across shell executions.
  # Under a non-UTF-8 locale zsh writes byte 0xa7 inside $'...' as M-', which
  # its own parser reads as the closing quote (zsh 5.9 Src/utils.c quotestring,
  # https://github.com/zsh-users/zsh/blob/zsh-5.9/Src/utils.c); the sed rewrites
  # that one escape to the \xA7 form so the restore eval can parse it. It runs
  # only on scalar $'...' lines: a plain-quoted value can hold the same four
  # characters literally, and there they must stay.
  local env_vars
  env_vars=$(builtin typeset -xp 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command sed "/^export[^=]*=[\\$]'/ s/\\\\\\\\M-'/\\\\\\\\xa7/g" || true)
  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then
    env_vars=$(builtin printf '%s
' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)
  fi
  _emit_encoded "$env_vars" "ENV_VARS_B64"
  _log_timing "env_variables"

  # Options (replayable as setopt lines). Exclude the errreturn/nounset/pipefail this
  # function force-enables above, so they are not baked into the restored snapshot and
  # leaked onto every subsequent command (a stray pipefail makes a successful
  # 'cmd | head' report exit 141).
  local zsh_opts
  zsh_opts=$(setopt 2>/dev/null | command grep -vE '^(errreturn|nounset|pipefail)$' | command awk '{printf "builtin setopt %s 2>/dev/null || true\\n", $0}' || true)
  _emit_encoded "$zsh_opts" "ZSH_OPTS_B64"
  _log_timing "options"

  # SKIP FUNCTIONS - this is the key difference for performance

  # Aliases (regular, global, and suffix)
  {
    builtin alias -L 2>/dev/null || true
    builtin alias -gL 2>/dev/null || true
    builtin alias -sL 2>/dev/null || true
  }
  _log_timing "aliases"

  # Done
  _emit "# end of zsh state dump (light)"
  _log_timing "finalize"
}
`, fl = Og;
    }
  }),
  zi = k({
    "index.ts"() {
      "use strict";

      h(), E9(), R9(), Pg(), T9();
    }
  });
import { mkdtemp as k9, readFile as I9, rm as P9, writeFile as Lg } from "node:fs/promises";
import O9 from "node:os";
import _t from "node:path";
function Cg(e) {
  if (process.platform === "win32") {
    const n = /git.*bash/i;
    if (e && n.test(e)) return e;
    const s = Ke("bash", [], n).cmd;
    return n.test(s) ? s : null;
  }
  const t = process.env.SHELL;
  return t?.includes("bash") ? t : Ke("bash", []).cmd;
}
function xg(e) {
  if (process.platform !== "win32") return e;
  const t = _t.normalize(e),
    r = t[0]?.toLowerCase();
  return r && t[1] === ":" && t[2] === _t.sep ? `/${r}${t.slice(2).replace(/\\/g, "/")}` : t.replace(/\\/g, "/");
}
async function L9(e) {
  const t = {
      ...process.env,
      ...Ot,
      ...e?.env
    },
    r = "__CURSOR_STATE_MARKER__",
    n = ["-O", "extglob", "-ilc", Eg + ` builtin printf '${r}\\n'; dump_bash_state`],
    s = Cg(e?.userTerminalHint);
  if (!s) throw new Error("Can't find Bash");
  const i = Lt(s, n, {
    env: t,
    detached: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }, {
    type: "insecure_none"
  }, e?.signal);
  let o = "";
  i.stdout?.on("data", p => {
    o += p.toString();
  }), i.on("error", p => {
    console.warn(`[shell-exec] bash state init spawn failed; falling back to empty state: ${p instanceof Error ? p.message : String(p)}`);
  }), await new Promise(p => {
    i.on("close", () => {
      p(void 0);
    });
  });
  const a = ol(o, r),
    c = bg(a, cl, Hi) ?? `${process.cwd()}
`,
    {
      cwd: l,
      rest: u
    } = br(c),
    d = process.platform === "win32",
    f = process.platform === "win32" ? process.cwd() : l;
  return new pl(f, u, e?.userTerminalHint, d);
}
var pl,
  C9 = k({
    "bash.ts"() {
      "use strict";

      h(), It(), ze(), rn(), zi(), Jt(), Sr(), kt(), pl = class _2 {
        constructor(t, r, n, s = !1, i = !1) {
          this.cwd = t, this.state = r, this.userTerminalHint = n, this.useFileStateTransport = s, this.commandPipeUnreadable = i;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(t) {
          return new _2(t ?? this.cwd, this.state, this.userTerminalHint, this.useFileStateTransport, this.commandPipeUnreadable);
        }
        resetSessionCwdAfterHopCdFailure(t) {
          const {
            cwd: r,
            sandboxWorkspaceRoot: n
          } = t;
          _t.resolve(r) === _t.resolve(this.cwd) && (this.cwd = n !== void 0 && _t.resolve(n) !== _t.resolve(r) && !Ai(n) ? n : Pp());
        }
        async *execute(t, r, n) {
          var s = [];
          try {
            const a = fr(s, vr(t.withName("BashState.execute"))),
              c = n?.pipeStdin ?? !1,
              l = Xn(),
              u = n?.workingDirectory ?? this.cwd,
              d = {
                ...process.env,
                ...Ot,
                ...n?.env
              };
            let f = 'builtin eval "$1"';
            c || (f += " < /dev/null");
            const p = vc(d),
              g = this.useFileStateTransport,
              _ = !g && !this.commandPipeUnreadable;
            let m, v, A;
            if (g) {
              m = await k9(_t.join(O9.tmpdir(), "cursor-bash-state-"));
              const q = _t.basename(m);
              v = _t.join(m, "state-in"), A = _t.join(m, "state-out"), await Lg(v, this.state, "utf8"), await Lg(A, "", "utf8").catch(() => {});
              const me = xg(v),
                se = xg(A);
              d.CURSOR_STATE_INPUT_FILE = me, d.CURSOR_STATE_OUTPUT_FILE = se;
            }
            const y = g ? 'snap=$(command cat "$CURSOR_STATE_INPUT_FILE")' : "snap=$(command cat <&3)",
              b = g ? 'mkdir -p "$(dirname "$CURSOR_STATE_OUTPUT_FILE")" 2>/dev/null; dump_bash_state > "$CURSOR_STATE_OUTPUT_FILE"' : "dump_bash_state >&4",
              I = ["-O", "extglob", "-c", (_ ? Fi : "") + `${y} && builtin shopt -s extglob && builtin eval -- "$snap"; { builtin set +u 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + Oi + `builtin export PWD="$(builtin pwd)"; builtin shopt -s expand_aliases 2>/dev/null; ${p}${f}; }; COMMAND_EXIT_CODE=$?; ${b}; builtin exit $COMMAND_EXIT_CODE`, "--", ...(_ ? [] : [r])],
              P = Cg(this.userTerminalHint);
            if (!P) throw new Error("Can't find Bash");
            const M = n?.sandboxWorkspaceRoot ?? u,
              F = (await Xr(M, n?.sandboxPolicy)).policy,
              H = F.type !== "insecure_none" ? {
                ...F,
                sandboxWorkspaceRoot: M
              } : F;
            let z = "";
            const Z = async () => {
                if (g) {
                  if (!A) {
                    z = this.state;
                    return;
                  }
                  try {
                    z = await I9(A, "utf8");
                  } catch (q) {
                    console.warn("[shell-exec] Failed to read bash state file", q), z = this.state;
                  }
                }
              },
              Q = async () => {
                if (m) try {
                  await P9(m, {
                    recursive: !0,
                    force: !0
                  });
                } catch {}
              };
            Cp(u) && Xt(a.ctx, Hp);
            let C;
            try {
              C = Lt(P, I, {
                env: d,
                stdio: [c ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", _ ? "pipe" : "ignore"],
                cwd: u,
                detached: !0
              }, H, n?.signal);
            } catch (q) {
              throw await Q(), q;
            }
            C.on("spawn", async () => {
              try {
                await l.write({
                  type: "stdin_ready",
                  stdin: C.stdin ?? void 0,
                  pid: C.pid
                });
              } catch {}
            });
            const R = ss({
              stdout: C.stdout,
              stderr: C.stderr,
              writable: l,
              bufferOutputEvents: n?.bufferOutputEvents,
              outputLimiterOptions: n?.outputLimiterOptions
            });
            C.on("error", async q => {
              if (Rb(q, u)) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: u,
                  sandboxWorkspaceRoot: n?.sandboxWorkspaceRoot
                }), Xt(a.ctx, pc);
                const me = Lp(u);
                console.warn(`[shell-exec] working directory is not accessible (${me.cwdKind}:${me.cwdHash})`);
              }
              await Q(), l.throw(q);
            });
            let T = null,
              O = null,
              L = null,
              D = !1;
            const N = async q => {
              if (D) return;
              if (D = !0, L && (clearTimeout(L), L = null), Xt(a.ctx, "exit"), q) try {
                await R.waitForOutput();
              } catch (se) {
                await Q(), l.throw(se instanceof Error ? se : new Error(String(se)));
                return;
              }
              const me = Ti({
                exitCode: T,
                stdoutBytes: R.stdoutBytes,
                stdoutPrefix: R.stdoutPrefix,
                cwd: u
              }) && z === "";
              if (me && R.dropHeldStdout(), await R.flush(), _ && rl(T, z) && (this.commandPipeUnreadable = !0), me) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: u,
                  sandboxWorkspaceRoot: n?.sandboxWorkspaceRoot
                }), await Q(), Xt(a.ctx, pc);
                const se = Lp(u);
                console.warn(`[shell-exec] working directory is not accessible (${se.cwdKind}:${se.cwdHash})`), l.throw(lc(u));
                return;
              }
              if (!n?.signal?.aborted) {
                await Z();
                const se = `${cl}
`,
                  E = `${Hi}
`;
                if (z.startsWith(se) && z.endsWith(E)) {
                  let x = z.slice(se.length);
                  x = x.slice(0, -(Hi.length + 1));
                  const {
                    cwd: U,
                    rest: K
                  } = br(x);
                  this.state = K, process.platform !== "win32" && U?.startsWith("/") && (this.cwd = U);
                }
              }
              if (H.captureDenies) try {
                const se = await Ui(C);
                se && se.length > 0 && (await l.write({
                  type: "sandbox_denies",
                  events: se
                }));
              } catch {}
              try {
                await l.write({
                  type: "exit",
                  code: T,
                  signal: O ?? void 0,
                  data: "",
                  aborted: n?.signal?.aborted ?? !1
                }), l.close();
              } catch {
                l.close();
              }
              await Q();
            };
            C.on("exit", (q, me) => {
              T = q, O = me;
              const se = n?.closeTimeout ?? 5e3;
              se > 0 && (L = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${se}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), N(!1);
              }, se));
            }), C.on("close", async () => {
              await N(!0);
            });
            const W = C.stdio[3],
              he = C.stdio[4];
            _ && nl(C, r), g || (sl(W, this.state), il(he, q => {
              z += q;
            })), yield* l;
          } catch (a) {
            var i = a,
              o = !0;
          } finally {
            pr(s, i, o);
          }
        }
      };
    }
  }),
  is,
  x9 = k({
    "lazy.ts"() {
      "use strict";

      h(), It(), is = class m2 {
        constructor(t) {
          this.initializer = t;
        }
        promise;
        getExecutor() {
          return this.promise === void 0 && (this.promise = this.initializer()), this.promise;
        }
        async getCwd() {
          return (await this.getExecutor()).getCwd();
        }
        clone(t) {
          return new m2(async () => (await this.getExecutor()).clone(t));
        }
        async *execute(t, r, n) {
          var s = [];
          try {
            const a = fr(s, vr(t.withName("LazyTerminalExecutor.execute"))),
              c = await this.getExecutor();
            for await (const l of c.execute(t, r, n)) yield l;
          } catch (a) {
            var i = a,
              o = !0;
          } finally {
            pr(s, i, o);
          }
        }
      };
    }
  });
import { randomUUID as Mg } from "node:crypto";
import { existsSync as M9 } from "node:fs";
import * as Dg from "node:fs/promises";
import { rm as Ng } from "node:fs/promises";
import * as D9 from "node:os";
import * as gl from "node:path";
function os() {
  if (process.platform !== "win32") {
    const t = process.env.SHELL;
    if (t?.includes("pwsh") || t?.includes("powershell")) return t;
  }
  let e = Ke("pwsh", []).cmd;
  if (e !== "pwsh" || (e = Ke("powershell", []).cmd, e !== "powershell") || process.platform === "win32" && (e = gl.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "powershell.exe"), M9(e))) return e;
  throw new Error("Neither 'pwsh' (PowerShell Core) nor 'powershell' (Windows PowerShell) found in PATH");
}
async function N9(e, t) {
  await Dg.writeFile(e, Ug + t, {
    encoding: "utf8"
  });
}
async function U9() {
  return new _l(process.cwd(), "");
}