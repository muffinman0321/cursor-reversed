function spawnUnsafe(command, args, options2, boundary = {
  spawn: import_node_child_process7.spawn,
  spawnWorkload
}) {
  return boundary.spawnWorkload(boundary.spawn, command, args, {
    ...options2,
    windowsHide: true
  });
}
function captureSandboxDenies2(child) {
  if (isMacOS2) {
    return captureSandboxDenies(child);
  } else {
    return Promise.resolve([]);
  }
}
function isSandboxSupported(_policy, _options) {
  if (isMacOS2) {
    try {
      (0, import_node_fs17.accessSync)("/usr/bin/sandbox-exec", import_node_fs17.constants.X_OK);
    } catch {
      return false;
    }
  }
  return isSandboxHelperSupported(_options?.ctx);
}
async function primeSandboxSupport(options2) {
  if (isMacOS2) {
    try {
      (0, import_node_fs17.accessSync)("/usr/bin/sandbox-exec", import_node_fs17.constants.X_OK);
    } catch {
      return false;
    }
  }
  return primeSandboxHelperSupport(options2);
}
var import_node_child_process7, import_node_fs17, SandboxUnsupportedError, isMacOS2;
var init_sandbox2 = __esm({
  "../shell-exec/dist/sandbox/sandbox.js"() {
    "use strict";

    import_node_child_process7 = require("node:child_process");
    import_node_fs17 = require("node:fs");
    init_dist3();
    init_runtime_env();
    init_cache_env();
    init_helper();
    init_seatbelt();
    SandboxUnsupportedError = class extends Error {
      reason;
      constructor(message, reason) {
        super(message);
        this.reason = reason;
        this.name = "SandboxUnsupportedError";
      }
    };
    isMacOS2 = process.platform === "darwin";
  }
});
var init_sandbox3 = __esm({
  "../shell-exec/dist/sandbox/index.js"() {
    "use strict";

    init_cache_env();
    init_hardcoded_policy();
    init_network_policy_utils();
    init_policy_loader();
    init_policy_merge();
    init_sandbox2();
  }
});
function coalesceAdjacentShellOutputEvents(events) {
  if (events.length === 0) {
    return [];
  }
  const coalesced = [];
  let currentType = events[0].type;
  let dataChunks = [events[0].data];
  for (let index = 1; index < events.length; index++) {
    const next = events[index];
    if (next.type === currentType) {
      dataChunks.push(next.data);
      continue;
    }
    coalesced.push({
      type: currentType,
      data: Buffer.concat(dataChunks)
    });
    currentType = next.type;
    dataChunks = [next.data];
  }
  coalesced.push({
    type: currentType,
    data: Buffer.concat(dataChunks)
  });
  return coalesced;
}
function toError(error3) {
  return error3 instanceof Error ? error3 : new Error(String(error3));
}
function attachShellOutputStreams(options2) {
  const hold = new SpawnCwdHopStdoutHold();
  if (!options2.bufferOutputEvents) {
    const writeOutputEvent = (type2, data) => {
      void options2.writable.write({
        type: type2,
        data
      }).catch(() => {});
    };
    options2.stdout?.on("data", data => {
      const released = hold.note(data);
      if (released !== void 0 && released.length > 0) {
        writeOutputEvent("stdout", released);
      }
    });
    options2.stderr?.on("data", data => {
      writeOutputEvent("stderr", data);
    });
    return {
      get stdoutBytes() {
        return hold.bytes;
      },
      get stdoutPrefix() {
        return hold.stdoutPrefix;
      },
      async waitForOutput() {},
      async releaseHeldStdout() {
        const released = hold.takeHeld();
        if (released !== void 0 && released.length > 0) {
          writeOutputEvent("stdout", released);
        }
      },
      dropHeldStdout() {
        hold.takeHeld();
      },
      async flush() {
        await this.releaseHeldStdout();
      }
    };
  }
  const limiter = new ShellOutputLimiter(options2.writable, options2.outputLimiterOptions);
  let outputPumpError;
  const outputPumpPromise = Promise.all([pumpHeldStdout(options2.stdout, limiter, hold), pumpShellOutputStream(options2.stderr, "stderr", limiter)]).then(() => void 0).catch(error3 => {
    outputPumpError = error3;
  });
  return {
    get stdoutBytes() {
      return hold.bytes;
    },
    get stdoutPrefix() {
      return hold.stdoutPrefix;
    },
    async waitForOutput() {
      await outputPumpPromise;
      if (outputPumpError !== void 0) {
        throw toError(outputPumpError);
      }
    },
    async releaseHeldStdout() {
      const released = hold.takeHeld();
      if (released !== void 0 && released.length > 0) {
        await limiter.push("stdout", released);
      }
    },
    dropHeldStdout() {
      hold.takeHeld();
    },
    async flush() {
      await this.releaseHeldStdout();
      await limiter.flush();
    }
  };
}
async function pumpHeldStdout(stream3, limiter, hold) {
  if (!stream3) return;
  for await (const chunk of stream3) {
    const released = hold.note(chunk);
    if (released !== void 0 && released.length > 0) {
      await limiter.push("stdout", released);
    }
  }
}
async function pumpShellOutputStream(stream3, type2, limiter, onChunk) {
  if (!stream3) return;
  for await (const chunk of stream3) {
    onChunk?.(chunk);
    await limiter.push(type2, chunk);
  }
}
var SHELL_OUTPUT_LIMITER_DEFAULTS, ShellOutputLimiter;
var init_output_limiter = __esm({
  "../shell-exec/dist/shell-types/output-limiter.js"() {
    "use strict";

    init_dist3();
    SHELL_OUTPUT_LIMITER_DEFAULTS = {
      flushIntervalMs: 50,
      maxBufferedBytes: 256 * 1024
    };
    ShellOutputLimiter = class {
      writable;
      pending = [];
      pendingBytes = 0;
      flushTimeout;
      flushPromise;
      flushIntervalMs;
      maxBufferedBytes;
      constructor(writable, options2) {
        this.writable = writable;
        this.flushIntervalMs = options2?.flushIntervalMs ?? SHELL_OUTPUT_LIMITER_DEFAULTS.flushIntervalMs;
        this.maxBufferedBytes = options2?.maxBufferedBytes ?? SHELL_OUTPUT_LIMITER_DEFAULTS.maxBufferedBytes;
      }
      async push(type2, data) {
        if (data.length === 0) return;
        this.pending.push({
          type: type2,
          data
        });
        this.pendingBytes += data.length;
        if (this.pendingBytes >= this.maxBufferedBytes) {
          await this.flush();
          return;
        }
        this.scheduleFlush();
      }
      async flush() {
        this.clearFlushTimeout();
        if (this.flushPromise) {
          await this.flushPromise;
          if (this.pendingBytes > 0) {
            await this.flush();
          }
          return;
        }
        if (this.pendingBytes === 0) return;
        const pendingEvents = this.pending;
        this.pending = [];
        this.pendingBytes = 0;
        this.flushPromise = this.writeBufferedOutput(pendingEvents);
        try {
          await this.flushPromise;
        } finally {
          this.flushPromise = void 0;
        }
      }
      async close() {
        await this.flush();
      }
      scheduleFlush() {
        if (this.flushTimeout !== void 0) return;
        this.flushTimeout = setTimeout(() => {
          this.flushTimeout = void 0;
          void this.flush();
        }, this.flushIntervalMs);
      }
      clearFlushTimeout() {
        if (this.flushTimeout === void 0) return;
        clearTimeout(this.flushTimeout);
        this.flushTimeout = void 0;
      }
      async writeBufferedOutput(events) {
        for (const event of coalesceAdjacentShellOutputEvents(events)) {
          try {
            await this.writable.write(event);
          } catch {}
        }
      }
    };
  }
});
var KnownShellExecutor, SHELL_ENV_OVERRIDES;
var init_types10 = __esm({
  "../shell-exec/dist/shell-types/types.js"() {
    "use strict";

    (function (KnownShellExecutor2) {
      KnownShellExecutor2["Zsh"] = "zsh";
      KnownShellExecutor2["ZshLight"] = "zsh-light";
      KnownShellExecutor2["Bash"] = "bash";
      KnownShellExecutor2["PowerShell"] = "powershell";
      KnownShellExecutor2["Naive"] = "naive";
    })(KnownShellExecutor || (KnownShellExecutor = {}));
    SHELL_ENV_OVERRIDES = {
      TERM: "dumb",
      NO_COLOR: "1",
      FORCE_COLOR: "0",
      _ZO_DOCTOR: "0"
    };
  }
});
var init_shell_types = __esm({
  "../shell-exec/dist/shell-types/index.js"() {
    "use strict";

    init_output_limiter();
    init_types10();
  }
});
function resolveProcessTreeKillMode(options2) {
  if (options2.platform === "win32") {
    return "windows_tree";
  }
  return options2.detached ? "process_group" : "single_process";
}
function killProcessTree(child, mode, signal, deps = {
  spawn: import_node_child_process8.spawn,
  killPid: process.kill.bind(process)
}) {
  const pid = child.pid;
  if (pid === void 0) {
    return;
  }
  const killChildOnly = () => {
    try {
      child.kill(signal);
    } catch {}
  };
  switch (mode) {
    case "process_group":
      try {
        deps.killPid(-pid, signal);
      } catch {
        killChildOnly();
      }
      return;
    case "windows_tree":
      try {
        deps.spawn("taskkill", ["/pid", String(pid), "/t", "/f"], {
          stdio: "ignore",
          windowsHide: true
        }).on("error", killChildOnly);
      } catch {
        killChildOnly();
      }
      return;
    case "single_process":
      killChildOnly();
      return;
    default:
      {
        const _exhaustive = mode;
        throw new Error(`Unknown process tree kill mode: ${String(mode)}`);
      }
  }
}
function spawnWithSignal(command, args = [], options2 = {}, sandboxPolicy, signal) {
  const child = spawnInSandbox(command, args, {
    ...options2,
    env: withConfiguredRipgrepEnv(options2.env ?? process.env)
  }, sandboxPolicy);
  if (signal) {
    const killMode = resolveProcessTreeKillMode({
      platform: process.platform,
      detached: options2.detached === true
    });
    const abortHandler = () => {
      if (!child.pid) {
        return;
      }
      killProcessTree(child, killMode, "SIGTERM");
      const forceKillTimeout = setTimeout(() => {
        if (!child.killed && child.pid) {
          killProcessTree(child, killMode, "SIGKILL");
        }
      }, 1e3);
      if (killMode !== "process_group") {
        child.once("exit", () => {
          clearTimeout(forceKillTimeout);
        });
      }
    };
    if (signal.aborted) {
      abortHandler();
    } else {
      signal.addEventListener("abort", abortHandler, {
        once: true
      });
      child.once("exit", () => {
        signal.removeEventListener("abort", abortHandler);
      });
    }
  }
  return child;
}
function killDetachedProcessGroup(pid, signal, forceKillAfterMs) {
  if (!pid) {
    return;
  }
  try {
    process.kill(-pid, signal);
  } catch {
    return;
  }
  if (signal === "SIGTERM" && forceKillAfterMs !== void 0 && forceKillAfterMs > 0) {
    setTimeout(() => {
      try {
        process.kill(-pid, "SIGKILL");
      } catch {}
    }, forceKillAfterMs);
  }
}
function ignoreStreamErrors(stream3) {
  stream3?.on("error", () => {});
}
function isPipedCommandUnreadable(exitCode, state) {
  return exitCode === PIPED_COMMAND_UNREADABLE_EXIT && state === "";
}
function canPipeCommand() {
  return process.platform !== "win32";
}
function writePipedCommand(child, command) {
  const fd = child.stdio.at(5);
  if (!(fd instanceof import_node_stream4.default.Writable)) {
    return;
  }
  ignoreStreamErrors(fd);
  fd.end(`${command}\0`);
}
function writeShellStatePipe(inFd, state) {
  if (!inFd) {
    return;
  }
  ignoreStreamErrors(inFd);
  inFd.write(state);
  inFd.end();
}
function attachShellStateOutput(outFd, onChunk) {
  if (!outFd) {
    return;
  }
  ignoreStreamErrors(outFd);
  outFd.on("data", data => {
    onChunk(data.toString());
  });
}
function splitPwdAndState(state) {
  const firstLineIndex = state.indexOf("\n");
  const cwd = state.substring(0, firstLineIndex);
  const rest = state.substring(firstLineIndex);
  return {
    cwd,
    rest
  };
}
function parseShellStateOutput(fullOutput, marker17) {
  const markerWithNewline = `${marker17}
`;
  const markerIndex = fullOutput.indexOf(markerWithNewline);
  return markerIndex >= 0 ? fullOutput.slice(markerIndex + markerWithNewline.length) : fullOutput;
}
function extractStateDump(output, startMarker, endMarker) {
  const startLine = `${startMarker}
`;
  if (!output.startsWith(startLine)) {
    return void 0;
  }
  const endIndex = output.indexOf(`
${endMarker}
`, startLine.length - 1);
  return endIndex < 0 ? void 0 : output.slice(startLine.length, endIndex + 1);
}
var import_node_child_process8, import_node_stream4, PIPED_COMMAND_UNREADABLE_EXIT, READ_PIPED_COMMAND;
var init_core3 = __esm({
  "../shell-exec/dist/shell-state/core.js"() {
    "use strict";

    import_node_child_process8 = require("node:child_process");
    import_node_stream4 = __toESM(require("node:stream"), 1);
    init_runtime_env();
    init_sandbox3();
    init_shell_types();
    PIPED_COMMAND_UNREADABLE_EXIT = 126;
    READ_PIPED_COMMAND = `IFS= builtin read -r -d '' __cursor_command <&5 2>/dev/null || { builtin printf '%s\\n' 'The command did not run: a shell startup file ($BASH_ENV or .zshenv) closed or replaced file descriptor 5, which carries the command. Run it again; this shell now passes commands as arguments.' >&2; builtin exit ${PIPED_COMMAND_UNREADABLE_EXIT}; }; exec 5<&-; builtin set -- "$__cursor_command"; builtin unset __cursor_command; `;
  }
});
var BASH_STATE_START_MARKER, BASH_STATE_END_MARKER, bashScript, dump_bash_state_default;
var init_dump_bash_state = __esm({
  "../shell-exec/dist/state-dump/dump_bash_state.js"() {
    "use strict";

    BASH_STATE_START_MARKER = "__CURSOR_BASH_STATE_START__";
    BASH_STATE_END_MARKER = "__CURSOR_BASH_STATE_END__";
    bashScript = `#!/usr/bin/env bash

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
`;
    dump_bash_state_default = bashScript;
  }
});
function powershellSingleQuote(value) {
  return `'${value.replace(/['\u2018\u2019\u201A\u201B]/g, "$&$&")}'`;
}
var powershellScript, utf8ConsolePreamble, powershellWrapperScript, dump_powershell_state_default;
var init_dump_powershell_state = __esm({
  "../shell-exec/dist/state-dump/dump_powershell_state.js"() {
    "use strict";

    powershellScript = `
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
`;
    utf8ConsolePreamble = `
try { [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
try { [Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
try { $global:OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
`;
    powershellWrapperScript = (state, cwd, cmd, stateOutFile, options2) => `
${options2?.utf8Console ? utf8ConsolePreamble : ""}
${state}

Set-Location ${powershellSingleQuote(cwd)}

# Out-Default writes held-back table output before exit, dot-sourcing keeps the command's state for the dump
. {
${cmd}
} | Out-Default
$COMMAND_EXIT_CODE = $LASTEXITCODE

${powershellScript}
Dump-PowerShellState -OutputFile "${stateOutFile}"

exit $COMMAND_EXIT_CODE
`;
    dump_powershell_state_default = powershellWrapperScript;
  }
});
var ZSH_STATE_START_MARKER, ZSH_STATE_END_MARKER, ZSH_DUMP_TOOLS_CHECK, zshScript, dump_zsh_state_default;
var init_dump_zsh_state = __esm({
  "../shell-exec/dist/state-dump/dump_zsh_state.js"() {
    "use strict";

    ZSH_STATE_START_MARKER = "__CURSOR_ZSH_STATE_START__";
    ZSH_STATE_END_MARKER = "__CURSOR_ZSH_STATE_END__";
    ZSH_DUMP_TOOLS_CHECK = `  local tool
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
`;
    zshScript = `#!/usr/bin/env zsh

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

${ZSH_DUMP_TOOLS_CHECK}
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
`;
    dump_zsh_state_default = zshScript;
  }
});
var ZSH_STATE_LIGHT_MARKER, zshScript2, dump_zsh_state_light_default;
var init_dump_zsh_state_light = __esm({
  "../shell-exec/dist/state-dump/dump_zsh_state_light.js"() {
    "use strict";

    init_dump_zsh_state();
    ZSH_STATE_LIGHT_MARKER = "__CURSOR_ZSH_STATE_LIGHT_VALID__";
    zshScript2 = `#!/usr/bin/env zsh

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

${ZSH_DUMP_TOOLS_CHECK}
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
`;
    dump_zsh_state_light_default = zshScript2;
  }
});
var init_state_dump = __esm({
  "../shell-exec/dist/state-dump/index.js"() {
    "use strict";

    init_dump_bash_state();
    init_dump_powershell_state();
    init_dump_zsh_state();
    init_dump_zsh_state_light();
  }
});
function getBashPath(userTerminalHint) {
  if (process.platform === "win32") {
    const pathMustMatch = /git.*bash/i;
    if (userTerminalHint && pathMustMatch.test(userTerminalHint)) {
      return userTerminalHint;
    }
    const gitBashPath = findActualExecutable("bash", [], pathMustMatch).cmd;
    if (pathMustMatch.test(gitBashPath)) {
      return gitBashPath;
    } else {
      return null;
    }
  }
  const shell = process.env.SHELL;
  if (shell?.includes("bash")) {
    return shell;
  }
  const bashPath = findActualExecutable("bash", []).cmd;
  return bashPath;
}
function windowsPathToGitBash(windowsPath) {
  if (process.platform !== "win32") {
    return windowsPath;
  }
  const normalized = import_node_path22.default.normalize(windowsPath);
  const driveLetter = normalized[0]?.toLowerCase();
  if (driveLetter && normalized[1] === ":" && normalized[2] === import_node_path22.default.sep) {
    const unixPath = `/${driveLetter}${normalized.slice(2).replace(/\\/g, "/")}`;
    return unixPath;
  }
  return normalized.replace(/\\/g, "/");
}