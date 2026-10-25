function Npt(e, n = [], a = {}, r) {
  const s = Kr();
  if (a.env = Ax(a.env), !qx(s)) throw new Error(`Sandbox binary not available: ${Tk?.message || "binary not configured"}. Please build the binary or use 'insecure_none' policy.`);
  if (r.type === "insecure_none") return mu(Gx, e, n, {
    ...a,
    windowsHide: !0
  });
  if (r.type === "workspace_readwrite" || r.type === "workspace_readonly") return Mpt(e, n, a, r);
  throw new Error(`Unsupported sandbox policy: ${String(r)}`);
}
function Mpt(e, n, a, r) {
  if (r.type !== "workspace_readwrite" && r.type !== "workspace_readonly") throw new Error("Expected workspace_readwrite or workspace_readonly policy");
  const s = String(a.cwd ?? process.cwd()),
    o = r.sandboxWorkspaceRoot ?? s;
  let i = e,
    l = n;
  a.shell && (process.platform === "win32" ? (i = typeof a.shell == "string" ? a.shell : "cmd.exe", l = ["/c", `${e} ${n.join(" ")}`]) : (i = typeof a.shell == "string" ? a.shell : "/bin/sh", l = ["-c", `${e} ${n.join(" ")}`]));
  const m = ppe(upe(r), o),
    d = Rpt(m);
  d && (m.additionalReadwritePaths = [...(m.additionalReadwritePaths ?? []), d]);
  const u = hpt(r),
    p = {
      sandbox: m
    };
  u !== void 0 && (p.networkPolicy = u), r.networkPolicyStrict === !1 && (p.networkPolicyStrict = !1);
  const g = ["--policy", lpe(JSON.stringify(p)), "--", i, ...l],
    v = process.platform === "linux" ? Bue(process.env) : process.env,
    R = process.platform === "linux" && a.env ? Bue(a.env) : a.env,
    E = {
      ...v,
      ...R,
      CURSOR_SANDBOX: "native"
    };
  if (dpe(E), d) {
    const C = Spt(d, E, r.enableSharedBuildCache);
    Object.assign(E, C), E.__CURSOR_SANDBOX_OWNED_ENV = Object.keys(C).join(" "), E.__CURSOR_SANDBOX_TEMP_RESTORE = Object.entries(C).map(([I, M]) => `builtin export ${I}='${M.replace(/'/g, "'\\''")}'`).join("; ");
  }
  const S = {
    cwd: a.cwd || s,
    env: E,
    stdio: a.stdio || ["pipe", "pipe", "pipe"],
    detached: a.detached,
    windowsHide: !0
  };
  try {
    const C = new Date(),
      I = mu(Gx, String(Fx()), g, S);
    return Tpt && I.pid && rpt(I, {
      startTime: C,
      pid: I.pid
    }), I;
  } catch (C) {
    throw new Error(`Failed to spawn sandboxed process: ${C}`);
  }
}
function Opt(e, n = a => tpe.existsSync(a)) {
  if (K1(e)) return !0;
  let a = pc.resolve(e);
  for (;;) {
    try {
      const s = pc.join(a, ".git");
      if (n(s)) return !0;
    } catch {}
    const r = pc.dirname(a);
    if (r === a) return !1;
    a = r;
  }
}
function Ppt(e, n, a) {
  const r = e && e.length > 0 ? Nut(...e) : {},
    s = Opt(a),
    o = !mpe || s ? n ?? {} : {},
    i = {
      ...r
    };
  for (const [l, m] of Object.entries(o)) i[l] ? i[l] = [...i[l], ...m] : i[l] = m;
  if (Object.keys(i).length !== 0) return vpe(i, a, [], []);
}
function bpt(e, n, a, r) {
  return vpe(e, n, a, r);
}
function vpe(e, n, a, r) {
  const s = {};
  for (const [o, i] of Object.entries(e)) {
    const l = o.startsWith("file://") ? Dpt(o) : o;
    s[l] = i;
    const m = Upt(l);
    m !== l && (s[m] = i);
  }
  return s;
}
function Dpt(e) {
  let n = e.replace(/^file:\/\//, "");
  return n = decodeURIComponent(n), n.length > 1 && n.endsWith("/") && (n = n.slice(0, -1)), n;
}
function Upt(e, n) {
  if (K1(e)) return e;
  try {
    return (n ?? npt)(e);
  } catch {
    return e;
  }
}
function wpt() {
  return ti;
}
var Lpt = class extends Error {
    constructor(e, n) {
      super(e), this.reason = n, this.name = "SandboxUnsupportedError";
    }
  },
  hpe = process.platform === "darwin";
function Gpt(e) {
  vpt(e);
}
function xpt(e, n = [], a = {}, r) {
  if (a.env = Ax(a.env), r.enableSharedBuildCache && (a = {
    ...a,
    env: {
      ...Ax(process.env),
      ...Ux(),
      ...a.env
    }
  }), r.type !== "insecure_none") {
    if (_pe()) return Npt(e, n, a, r);
    const s = wpt();
    throw new Lpt(`Sandbox policy '${r.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${s || "unknown"}`, s ?? void 0);
  }
  return Bpt(e, n, a);
}
function Bpt(e, n, a, r = {
  spawn: Jut,
  spawnWorkload: mu
}) {
  return r.spawnWorkload(r.spawn, e, n, {
    ...a,
    windowsHide: !0
  });
}
function UI(e) {
  return hpe ? spt(e) : Promise.resolve([]);
}
async function Fpt(e) {
  if (hpe) try {
    Qut("/usr/bin/sandbox-exec", Zut.X_OK);
  } catch {
    return !1;
  }
  return ypt(e);
}
T(), T(), _o();
import { mkdtemp as qpt, readFile as Hpt, rm as Vpt, writeFile as fpe } from "node:fs/promises";
import Wpt from "node:os";
import so from "node:path";
T();
import { spawn as Kpt } from "node:child_process";
import $pt from "node:stream";
T(), T();
var Epe = {
  flushIntervalMs: 50,
  maxBufferedBytes: 256 * 1024
};
function zpt(e) {
  if (e.length === 0) return [];
  const n = [];
  let a = e[0].type,
    r = [e[0].data];
  for (let s = 1; s < e.length; s++) {
    const o = e[s];
    if (o.type === a) {
      r.push(o.data);
      continue;
    }
    n.push({
      type: a,
      data: Buffer.concat(r)
    }), a = o.type, r = [o.data];
  }
  return n.push({
    type: a,
    data: Buffer.concat(r)
  }), n;
}
var Ypt = class {
  constructor(e, n) {
    this.writable = e, this.flushIntervalMs = n?.flushIntervalMs ?? Epe.flushIntervalMs, this.maxBufferedBytes = n?.maxBufferedBytes ?? Epe.maxBufferedBytes;
  }
  pending = [];
  pendingBytes = 0;
  flushTimeout;
  flushPromise;
  flushIntervalMs;
  maxBufferedBytes;
  async push(e, n) {
    if (n.length !== 0) {
      if (this.pending.push({
        type: e,
        data: n
      }), this.pendingBytes += n.length, this.pendingBytes >= this.maxBufferedBytes) {
        await this.flush();
        return;
      }
      this.scheduleFlush();
    }
  }
  async flush() {
    if (this.clearFlushTimeout(), this.flushPromise) {
      await this.flushPromise, this.pendingBytes > 0 && (await this.flush());
      return;
    }
    if (this.pendingBytes === 0) return;
    const e = this.pending;
    this.pending = [], this.pendingBytes = 0, this.flushPromise = this.writeBufferedOutput(e);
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
    this.flushTimeout === void 0 && (this.flushTimeout = setTimeout(() => {
      this.flushTimeout = void 0, this.flush();
    }, this.flushIntervalMs));
  }
  clearFlushTimeout() {
    this.flushTimeout !== void 0 && (clearTimeout(this.flushTimeout), this.flushTimeout = void 0);
  }
  async writeBufferedOutput(e) {
    for (const n of zpt(e)) try {
      await this.writable.write(n);
    } catch {}
  }
};
function jpt(e) {
  return e instanceof Error ? e : new Error(String(e));
}
function vk(e) {
  const n = new F9();
  if (!e.bufferOutputEvents) {
    const o = (i, l) => {
      e.writable.write({
        type: i,
        data: l
      }).catch(() => {});
    };
    return e.stdout?.on("data", i => {
      const l = n.note(i);
      l !== void 0 && l.length > 0 && o("stdout", l);
    }), e.stderr?.on("data", i => {
      o("stderr", i);
    }), {
      get stdoutBytes() {
        return n.bytes;
      },
      get stdoutPrefix() {
        return n.stdoutPrefix;
      },
      async waitForOutput() {},
      async releaseHeldStdout() {
        const i = n.takeHeld();
        i !== void 0 && i.length > 0 && o("stdout", i);
      },
      dropHeldStdout() {
        n.takeHeld();
      },
      async flush() {
        await this.releaseHeldStdout();
      }
    };
  }
  const a = new Ypt(e.writable, e.outputLimiterOptions);
  let r;
  const s = Promise.all([Xpt(e.stdout, a, n), Jpt(e.stderr, "stderr", a)]).then(() => {}).catch(o => {
    r = o;
  });
  return {
    get stdoutBytes() {
      return n.bytes;
    },
    get stdoutPrefix() {
      return n.stdoutPrefix;
    },
    async waitForOutput() {
      if (await s, r !== void 0) throw jpt(r);
    },
    async releaseHeldStdout() {
      const o = n.takeHeld();
      o !== void 0 && o.length > 0 && (await a.push("stdout", o));
    },
    dropHeldStdout() {
      n.takeHeld();
    },
    async flush() {
      await this.releaseHeldStdout(), await a.flush();
    }
  };
}
async function Xpt(e, n, a) {
  if (e) for await (const r of e) {
    const s = a.note(r);
    s !== void 0 && s.length > 0 && (await n.push("stdout", s));
  }
}
async function Jpt(e, n, a, r) {
  if (e) for await (const s of e) r?.(s), await a.push(n, s);
}
T();
var vl = {
  TERM: "dumb",
  NO_COLOR: "1",
  FORCE_COLOR: "0",
  _ZO_DOCTOR: "0"
};
function Qpt(e) {
  return e.platform === "win32" ? "windows_tree" : e.detached ? "process_group" : "single_process";
}
function Rpe(e, n, a, r = {
  spawn: Kpt,
  killPid: process.kill.bind(process)
}) {
  const s = e.pid;
  if (s === void 0) return;
  const o = () => {
    try {
      e.kill(a);
    } catch {}
  };
  switch (n) {
    case "process_group":
      try {
        r.killPid(-s, a);
      } catch {
        o();
      }
      return;
    case "windows_tree":
      try {
        r.spawn("taskkill", ["/pid", String(s), "/t", "/f"], {
          stdio: "ignore",
          windowsHide: !0
        }).on("error", o);
      } catch {
        o();
      }
      return;
    case "single_process":
      o();
      return;
    default:
      {
        const i = n;
        throw new Error(`Unknown process tree kill mode: ${String(n)}`);
      }
  }
}
function hl(e, n = [], a = {}, r, s) {
  const o = xpt(e, n, {
    ...a,
    env: Hue(a.env ?? process.env)
  }, r);
  if (s) {
    const i = Qpt({
        platform: process.platform,
        detached: a.detached === !0
      }),
      l = () => {
        if (!o.pid) return;
        Rpe(o, i, "SIGTERM");
        const m = setTimeout(() => {
          !o.killed && o.pid && Rpe(o, i, "SIGKILL");
        }, 1e3);
        i !== "process_group" && o.once("exit", () => {
          clearTimeout(m);
        });
      };
    s.aborted ? l() : (s.addEventListener("abort", l, {
      once: !0
    }), o.once("exit", () => {
      s.removeEventListener("abort", l);
    }));
  }
  return o;
}
function Zpt(e, n, a) {
  if (e) {
    try {
      process.kill(-e, n);
    } catch {
      return;
    }
    n === "SIGTERM" && a !== void 0 && a > 0 && setTimeout(() => {
      try {
        process.kill(-e, "SIGKILL");
      } catch {}
    }, a);
  }
}
function Hx(e) {
  e?.on("error", () => {});
}
var Spe = 126,
  Vx = `IFS= builtin read -r -d '' __cursor_command <&5 2>/dev/null || { builtin printf '%s\\n' 'The command did not run: a shell startup file ($BASH_ENV or .zshenv) closed or replaced file descriptor 5, which carries the command. Run it again; this shell now passes commands as arguments.' >&2; builtin exit ${Spe}; }; exec 5<&-; builtin set -- "$__cursor_command"; builtin unset __cursor_command; `;
function Wx(e, n) {
  return e === Spe && n === "";
}
function ype() {
  return process.platform !== "win32";
}
function Kx(e, n) {
  const a = e.stdio.at(5);
  a instanceof $pt.Writable && (Hx(a), a.end(`${n}\0`));
}
function $x(e, n) {
  e && (Hx(e), e.write(n), e.end());
}
function zx(e, n) {
  e && (Hx(e), e.on("data", a => {
    n(a.toString());
  }));
}
function _c(e) {
  const n = e.indexOf(`
`),
    a = e.substring(0, n),
    r = e.substring(n);
  return {
    cwd: a,
    rest: r
  };
}
function Yx(e, n) {
  const a = `${n}
`,
    r = e.indexOf(a);
  return r >= 0 ? e.slice(r + a.length) : e;
}
function Cpe(e, n, a) {
  const r = `${n}
`;
  if (!e.startsWith(r)) return;
  const s = e.indexOf(`
${a}
`, r.length - 1);
  return s < 0 ? void 0 : e.slice(r.length, s + 1);
}
T(), T();
var Ipe = "__CURSOR_BASH_STATE_START__",
  jx = "__CURSOR_BASH_STATE_END__",
  e_t = `#!/usr/bin/env bash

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
`,
  n_t = e_t;
T();
var a_t = `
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
`,
  t_t = `
try { [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
try { [Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
try { $global:OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }
`,
  r_t = (e, n, a, r, s) => `
${s?.utf8Console ? t_t : ""}
${e}

Set-Location ${s_t(n)}

# Out-Default writes held-back table output before exit, dot-sourcing keeps the command's state for the dump
. {
${a}
} | Out-Default
$COMMAND_EXIT_CODE = $LASTEXITCODE

${a_t}
Dump-PowerShellState -OutputFile "${r}"

exit $COMMAND_EXIT_CODE
`;
function s_t(e) {
  return `'${e.replace(/['\u2018\u2019\u201A\u201B]/g, "$&$&")}'`;
}
var o_t = r_t;
T();
var Ape = "__CURSOR_ZSH_STATE_START__",
  Xx = "__CURSOR_ZSH_STATE_END__",
  Npe = `  local tool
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
`,
  i_t = `#!/usr/bin/env zsh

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

${Npe}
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
`,
  Mpe = i_t;
T();
var Ope = "__CURSOR_ZSH_STATE_LIGHT_VALID__",
  l_t = `#!/usr/bin/env zsh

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

${Npe}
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
`,
  Ppe = l_t;
function bpe(e) {
  if (process.platform === "win32") {
    const r = /git.*bash/i;
    if (e && r.test(e)) return e;
    const s = ps("bash", [], r).cmd;
    return r.test(s) ? s : null;
  }
  const n = process.env.SHELL;
  return n?.includes("bash") ? n : ps("bash", []).cmd;
}
function Dpe(e) {
  if (process.platform !== "win32") return e;
  const n = so.normalize(e),
    a = n[0]?.toLowerCase();
  return a && n[1] === ":" && n[2] === so.sep ? `/${a}${n.slice(2).replace(/\\/g, "/")}` : n.replace(/\\/g, "/");
}