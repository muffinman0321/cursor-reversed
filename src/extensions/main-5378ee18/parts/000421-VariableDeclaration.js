var At = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Pt = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function Mt(e) {
        if ("win32" === process.platform) {
          const t = /git.*bash/i;
          if (e && t.test(e)) return e;
          const r = oe("bash", [], t).cmd;
          return t.test(r) ? r : null;
        }
        const t = process.env.SHELL;
        if (t?.includes("bash")) return t;
        return oe("bash", []).cmd;
      }
      function Rt(e) {
        if ("win32" !== process.platform) return e;
        const t = c.normalize(e),
          r = t[0]?.toLowerCase();
        if (r && ":" === t[1] && t[2] === c.sep) {
          return `/${r}${t.slice(2).replace(/\\/g, "/")}`;
        }
        return t.replace(/\\/g, "/");
      }
      class Ot {
        cwd;
        state;
        userTerminalHint;
        useFileStateTransport;
        commandPipeUnreadable;
        constructor(e, t, r, n = !1, o = !1) {
          this.cwd = e, this.state = t, this.userTerminalHint = r, this.useFileStateTransport = n, this.commandPipeUnreadable = o;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new Ot(e ?? this.cwd, this.state, this.userTerminalHint, this.useFileStateTransport, this.commandPipeUnreadable);
        }
        resetSessionCwdAfterHopCdFailure(e) {
          const {
            cwd: t,
            sandboxWorkspaceRoot: r
          } = e;
          c.resolve(t) === c.resolve(this.cwd) && (this.cwd = void 0 === r || c.resolve(r) === c.resolve(t) || (0, V.A)(r) ? (0, V.D1)() : r);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = At(n, (0, st.VI)(e.withName("BashState.execute")), !1),
              s = r?.pipeStdin ?? !1,
              i = (0, it.Jt)(),
              a = r?.workingDirectory ?? this.cwd,
              l = {
                ...process.env,
                ...mt,
                ...r?.env
              };
            let u = 'builtin eval "$1"';
            s || (u += " < /dev/null");
            const d = y(l),
              p = this.useFileStateTransport,
              h = !p && !this.commandPipeUnreadable;
            let m, f, g;
            if (p) {
              m = await (0, P.mkdtemp)(c.join(_.tmpdir(), "cursor-bash-state-"));
              c.basename(m);
              f = c.join(m, "state-in"), g = c.join(m, "state-out"), await (0, P.writeFile)(f, this.state, "utf8"), await (0, P.writeFile)(g, "", "utf8").catch(() => {});
              const e = Rt(f),
                t = Rt(g);
              l.CURSOR_STATE_INPUT_FILE = e, l.CURSOR_STATE_OUTPUT_FILE = t;
            }
            const v = ["-O", "extglob", "-c", (h ? vt : "") + `${p ? 'snap=$(command cat "$CURSOR_STATE_INPUT_FILE")' : "snap=$(command cat <&3)"} && builtin shopt -s extglob && builtin eval -- "$snap"; { builtin set +u 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + I + `builtin export PWD="$(builtin pwd)"; builtin shopt -s expand_aliases 2>/dev/null; ${d}${u}; }; ` + `COMMAND_EXIT_CODE=$?; ${p ? 'mkdir -p "$(dirname "$CURSOR_STATE_OUTPUT_FILE")" 2>/dev/null; dump_bash_state > "$CURSOR_STATE_OUTPUT_FILE"' : "dump_bash_state >&4"}; builtin exit $COMMAND_EXIT_CODE`, "--", ...(h ? [] : [t])],
              w = Mt(this.userTerminalHint);
            if (!w) throw new Error("Can't find Bash");
            const b = r?.sandboxWorkspaceRoot ?? a,
              S = (await me(b, r?.sandboxPolicy)).policy,
              x = "insecure_none" !== S.type ? {
                ...S,
                sandboxWorkspaceRoot: b
              } : S;
            let k = "";
            const T = async () => {
                if (p) {
                  if (!g) return void (k = this.state);
                  try {
                    k = await (0, P.readFile)(g, "utf8");
                  } catch (e) {
                    console.warn("[shell-exec] Failed to read bash state file", e), k = this.state;
                  }
                }
              },
              E = async () => {
                if (m) try {
                  await (0, P.rm)(m, {
                    recursive: !0,
                    force: !0
                  });
                } catch {}
              };
            let C;
            (0, V.$Y)(a) && (0, st.HF)(o.ctx, V.yo);
            try {
              C = gt(w, v, {
                env: l,
                stdio: [s ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", h ? "pipe" : "ignore"],
                cwd: a,
                detached: !0
              }, x, r?.signal);
            } catch (e) {
              throw await E(), e;
            }
            C.on("spawn", async () => {
              try {
                await i.write({
                  type: "stdin_ready",
                  stdin: C.stdin ?? void 0,
                  pid: C.pid
                });
              } catch (e) {}
            });
            const A = ut({
              stdout: C.stdout,
              stderr: C.stderr,
              writable: i,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            C.on("error", async e => {
              if ((0, V.fK)(e, a)) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: a,
                  sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
                }), (0, st.HF)(o.ctx, V.Gq);
                const e = (0, V.iA)(a);
                console.warn(`[shell-exec] working directory is not accessible (${e.cwdKind}:${e.cwdHash})`);
              }
              await E(), i.throw(e);
            });
            let M = null,
              R = null,
              O = null,
              D = !1;
            const N = async e => {
              if (D) return;
              if (D = !0, O && (clearTimeout(O), O = null), (0, st.HF)(o.ctx, "exit"), e) try {
                await A.waitForOutput();
              } catch (e) {
                return await E(), void i.throw(e instanceof Error ? e : new Error(String(e)));
              }
              const t = (0, V.wz)({
                exitCode: M,
                stdoutBytes: A.stdoutBytes,
                stdoutPrefix: A.stdoutPrefix,
                cwd: a
              }) && "" === k;
              if (t && A.dropHeldStdout(), await A.flush(), h && wt(M, k) && (this.commandPipeUnreadable = !0), t) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: a,
                  sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
                }), await E(), (0, st.HF)(o.ctx, V.Gq);
                const e = (0, V.iA)(a);
                return console.warn(`[shell-exec] working directory is not accessible (${e.cwdKind}:${e.cwdHash})`), void i.throw((0, V.Vn)(a));
              }
              if (!r?.signal?.aborted) {
                await T();
                const e = `${Ct}\n`,
                  t = `${It}\n`;
                if (k.startsWith(e) && k.endsWith(t)) {
                  let t = k.slice(e.length);
                  t = t.slice(0, -26);
                  const {
                    cwd: r,
                    rest: n
                  } = kt(t);
                  this.state = n, "win32" !== process.platform && r?.startsWith("/") && (this.cwd = r);
                }
              }
              if (x.captureDenies) try {
                const e = await ot(C);
                e && e.length > 0 && (await i.write({
                  type: "sandbox_denies",
                  events: e
                }));
              } catch {}
              try {
                await i.write({
                  type: "exit",
                  code: M,
                  signal: R ?? void 0,
                  data: "",
                  aborted: r?.signal?.aborted ?? !1
                }), i.close();
              } catch {
                i.close();
              }
              await E();
            };
            C.on("exit", (e, t) => {
              M = e, R = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (O = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), N(!1);
              }, n));
            }), C.on("close", async () => {
              await N(!0);
            });
            const F = C.stdio[3],
              L = C.stdio[4];
            h && _t(C, t), p || (St(F, this.state), xt(L, e => {
              k += e;
            })), yield* i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Pt(n);
          }
        }
      }
      async function Dt(e) {
        const t = {
            ...process.env,
            ...mt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-O", "extglob", "-ilc", `#!/usr/bin/env bash\n\n# Usage:\n#   source dump_bash_state.bash\n#   dump_bash_state OUTPUT_FILE\n# Or execute directly (captures a subshell's state):\n#   ./dump_bash_state.bash OUTPUT_FILE\n\ndump_bash_state() {\n  set -euo pipefail\n\n  # Require base64 for safe encoding of emitted sections\n  if ! command -v base64 >/dev/null 2>&1; then\n    echo "Error: base64 command is required" >&2\n    return 1\n  fi\n\n  # Helper to log timing, only if DUMP_BASH_STATE_TIMING is set\n  if [[ -n "\${DUMP_BASH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    if [[ "\${BASH_VERSION%%.*}" -ge 5 ]]; then\n      # Use EPOCHREALTIME if available (bash 5+)\n      local start_time=\${EPOCHREALTIME}\n      local step_start=\${EPOCHREALTIME}\n      _log_timing() {\n        local step_name="$1"\n        local now=\${EPOCHREALTIME}\n        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")\n        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")\n        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n        step_start=$now\n      }\n    else\n      # Fallback for older bash versions\n      local start_time=$(command date +%s.%N)\n      local step_start=$(command date +%s.%N)\n      _log_timing() {\n        local step_name="$1"\n        local now=$(command date +%s.%N)\n        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")\n        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")\n        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n        step_start=$now\n      }\n    fi\n  else\n    _log_timing() { :; }\n  fi\n\n  # Helper to append a line to output file\n  _emit() {\n    builtin printf '%s\n' "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'builtin eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  # Aliases replay after the functions, so a user function named alias would run in place of\n  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span\n  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a\n  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.\n  _builtin_alias_lines() {\n    [[ -n "$1" ]] || return 0\n    builtin printf '%s\n' "$1" | LC_ALL=C command awk -v sq="'" '\n      !q && /^alias / { $0 = "builtin " $0 }\n      {\n        print\n        for (i = 1; i <= length($0); i++) {\n          c = substr($0, i, 1)\n          if (q == 1) { if (c == sq) q = 0 }\n          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }\n          else if (c == "\\\\") i++\n          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }\n          else if (c == sq) q = 1\n        }\n      }' 2>/dev/null ||\n      builtin printf '%s\n' "$1"\n  }\n\n  # Start fresh\n  _log_timing "file_init"\n\n  # Emit start marker at the very beginning of the output\n  _emit "__CURSOR_BASH_STATE_START__"\n\n  # Working directory\n  _emit "$PWD"\n  _log_timing "working_dir"\n\n  # The shell starts in POSIX mode when it inherits POSIXLY_CORRECT. POSIX_MODE_B64\n  # turns it back on after the functions if the session had it on.\n  _emit "builtin set +o posix; builtin unset POSIXLY_CORRECT"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (export statements)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  local env_vars\n  env_vars=$(builtin export -p 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command grep -vE '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT(=|$)' || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "environment"\n\n  # POSIX shell options (replayable as set +/-o lines). Exclude the errexit/nounset/\n  # pipefail this function force-enables above, so they are not baked into the restored\n  # snapshot and leaked onto every subsequent command (a stray pipefail makes a\n  # successful 'cmd | head' report exit 141).\n  local posix_opts\n  posix_opts=$(builtin shopt -po 2>/dev/null | command grep -vE '^set [-+]o (errexit|nounset|pipefail|posix)$' || true)\n  _emit_encoded "$posix_opts" "POSIX_OPTS_B64"\n  _log_timing "posix_options"\n\n  # Bash shopt options (replayable as shopt -s/-u lines)\n  local bash_opts\n  bash_opts=$(builtin shopt -p 2>/dev/null || true)\n  _emit_encoded "$bash_opts" "BASH_OPTS_B64"\n  _log_timing "bash_options"\n\n  # Functions: capture all functions\n  local all_functions\n  all_functions=$(builtin declare -f 2>/dev/null || true)\n  _emit_encoded "$all_functions" "FUNCTIONS_B64"\n  _log_timing "functions"\n\n  # Aliases\n  local aliases\n  aliases=$(_builtin_alias_lines "$(builtin alias -p 2>/dev/null || true)" || true)\n  _emit_encoded "$aliases" "ALIASES_B64"\n  _log_timing "aliases"\n\n  # POSIX mode makes a function name that is not a POSIX identifier, such as my-fn, a\n  # fatal error, so it is replayed after the functions. Turning it on resets shopt\n  # options such as inherit_errexit, so the shopt state is replayed again after it.\n  local posix_mode=""\n  if builtin shopt -qo posix; then\n    posix_mode=$(builtin printf 'builtin set -o posix\n'; builtin export -p | command grep -E '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT=' || true; command sed 's/^shopt /builtin shopt /' <<<"$bash_opts")\n  fi\n  _emit_encoded "$posix_mode" "POSIX_MODE_B64"\n  _log_timing "posix_mode"\n\n  # Done\n  _emit "# end of bash state dump"\n  _emit "__CURSOR_BASH_STATE_END__"\n  _log_timing "finalize"\n}\n builtin printf '${r}\\n'; dump_bash_state`],
          o = Mt(e?.userTerminalHint);
        if (!o) throw new Error("Can't find Bash");
        const s = gt(o, n, {
          env: t,
          detached: !0,
          stdio: ["ignore", "pipe", "pipe"]
        }, {
          type: "insecure_none"
        }, e?.signal);
        let i = "";
        s.stdout?.on("data", e => {
          i += e.toString();
        }), s.on("error", e => {
          console.warn(`[shell-exec] bash state init spawn failed; falling back to empty state: ${e instanceof Error ? e.message : String(e)}`);
        }), await new Promise(e => {
          s.on("close", () => {
            e(void 0);
          });
        });
        const a = Et(Tt(i, r), Ct, It) ?? `${process.cwd()}\n`,
          {
            cwd: l,
            rest: c
          } = kt(a),
          u = "win32" === process.platform,
          d = "win32" === process.platform ? process.cwd() : l;
        return new Ot(d, c, e?.userTerminalHint, u);
      }
      var Nt = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Ft = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class Lt {
        initializer;
        promise;
        constructor(e) {
          this.initializer = e;
        }
        getExecutor() {
          return void 0 === this.promise && (this.promise = this.initializer()), this.promise;
        }
        async getCwd() {
          return (await this.getExecutor()).getCwd();
        }
        clone(e) {
          return new Lt(async () => (await this.getExecutor()).clone(e));
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            Nt(n, (0, st.VI)(e.withName("LazyTerminalExecutor.execute")), !1);
            const o = await this.getExecutor();
            for await (const n of o.execute(e, t, r)) yield n;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Ft(n);
          }
        }
      }
      const Ut = (e, t, r, n, o) => {
        return `\n${o?.utf8Console ? "\ntry { [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }\ntry { [Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }\ntry { $global:OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }\n" : ""}\n${e}\n\nSet-Location ${s = t, `'${s.replace(/['\u2018\u2019\u201A\u201B]/g, "$&$&")}'`}\n\n# Out-Default writes held-back table output before exit, dot-sourcing keeps the command's state for the dump\n. {\n${r}\n} | Out-Default\n$COMMAND_EXIT_CODE = $LASTEXITCODE\n\n\nfunction Dump-PowerShellState {\n    param(\n        [Parameter(Mandatory = $true)]\n        [string]$OutputFile\n    )\n\n    function Emit {\n        param([string]$Content)\n        Add-Content -Path $OutputFile -Value $Content -Encoding UTF8\n    }\n\n    if (Test-Path $OutputFile) {\n        Remove-Item $OutputFile -Force\n    }\n    New-Item -Path $OutputFile -ItemType File -Force | Out-Null\n    #Log-Timing "file_init"\n\n    Emit $PWD.Path\n    #Log-Timing "working_dir"\n\n    function ShouldPersistEnvVar {\n        param([string]$Name)\n        if ($Name -eq 'CURSOR_CONVERSATION_ID') {\n            return $false\n        }\n        if ($Name -eq 'CURSOR_REQUEST_ID') {\n            return $false\n        }\n        if ($Name -like 'CURSOR_AGENT_STORE*') {\n            return $false\n        }\n        if ($Name -like '*CURSOR_SANDBOX*') {\n            return $false\n        }\n        if ($Name -eq 'ELECTRON_RUN_AS_NODE') {\n            return $false\n        }\n        return $true\n    }\n\n    $envVars = Get-ChildItem Env: | Sort-Object Name\n    foreach ($var in $envVars) {\n        if (-not (ShouldPersistEnvVar -Name $var.Name)) {\n            continue\n        }\n        $encoded = [System.Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([string]$var.Value))\n        Emit ('Set-Item -LiteralPath ''Env:{0}'' -Value ([System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String(''{1}'')))' -f $var.Name, $encoded)\n    }\n    #Log-Timing "environment"\n\n    $aliases = Get-Alias | Sort-Object Name\n    foreach ($alias in $aliases) {\n        $definition = $alias.Definition\n\n        if ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::ReadOnly) {\n        }\n        elseif ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::Constant) {\n        }\n        elseif ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::AllScope) {\n        }\n        else {\n            Emit ('Set-Alias -Name "{0}" -Value "{1}"' -f $alias.Name, $definition)\n        }\n    }\n\n    #Log-Timing "finalize"\n}\n\nDump-PowerShellState -OutputFile "${n}"\n\nexit $COMMAND_EXIT_CODE\n`;
        var s;
      };
      var Bt = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        $t = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function qt() {
        if ("win32" !== process.platform) {
          const e = process.env.SHELL;
          if (e?.includes("pwsh") || e?.includes("powershell")) return e;
        }
        let e = oe("pwsh", []).cmd;
        if ("pwsh" !== e) return e;
        if (e = oe("powershell", []).cmd, "powershell" !== e) return e;
        if ("win32" === process.platform && (e = c.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "powershell.exe"), (0, b.existsSync)(e))) return e;
        throw new Error("Neither 'pwsh' (PowerShell Core) nor 'powershell' (Windows PowerShell) found in PATH");
      }
      class jt {
        cwd;
        state;
        constructor(e, t) {
          this.cwd = e, this.state = t;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new jt(e ?? this.cwd, this.state);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = Bt(n, (0, st.VI)(e.withName("PowerShellState.execute")), !1),
              s = r?.pipeStdin ?? !1,
              i = r?.workingDirectory ?? this.cwd,
              a = (0, it.Jt)(),
              l = {
                ...process.env,
                ...mt,
                ...r?.env
              },
              u = g(l) ? v(t) : t,
              d = _.tmpdir(),
              p = c.join(d, `ps-state-out-${(0, w.randomUUID)()}.txt`),
              h = "win32" === process.platform,
              m = Ut(this.state, i, u, p, {
                utf8Console: h && !0 === r?.powershellUtf8Console
              }),
              f = c.join(d, `ps-script-${(0, w.randomUUID)()}.ps1`);
            await async function (e, t) {
              await P.writeFile(e, "\ufeff" + t, {
                encoding: "utf8"
              });
            }(f, m);
            const y = ["-ExecutionPolicy", "Bypass"];
            s || y.push("-NonInteractive"), y.push("-File", f);
            const b = qt(),
              S = r?.sandboxWorkspaceRoot ?? i,
              x = (await me(S, r?.sandboxPolicy)).policy,
              k = gt(b, y, {
                env: l,
                stdio: [s ? "pipe" : "ignore", "pipe", "pipe"],
                cwd: i,
                detached: !h
              }, "insecure_none" !== x.type ? {
                ...x,
                sandboxWorkspaceRoot: S
              } : x, r?.signal);
            k.on("spawn", async () => {
              try {
                await a.write({
                  type: "stdin_ready",
                  stdin: k.stdin ?? void 0,
                  pid: k.pid
                });
              } catch (e) {}
            });
            const T = ut({
                stdout: k.stdout,
                stderr: k.stderr,
                writable: a,
                bufferOutputEvents: r?.bufferOutputEvents,
                outputLimiterOptions: r?.outputLimiterOptions
              }),
              E = async () => {
                try {
                  const e = await P.readFile(p, "utf8"),
                    {
                      cwd: t,
                      rest: r
                    } = kt(e);
                  this.state = r, this.cwd = t.trim(), await (0, P.rm)(p).catch(() => {});
                } catch (e) {}
                await (0, P.rm)(f, {
                  recursive: !0,
                  force: !0,
                  maxRetries: 5
                }).catch(e => {
                  console.warn(`[shell-exec] Could not remove PowerShell script ${f}`, e);
                });
              };
            let C = null,
              I = null,
              A = null,
              M = !1;
            const R = async e => {
              if (!M) {
                if (M = !0, A && (clearTimeout(A), A = null), (0, st.HF)(o.ctx, "exit"), e) try {
                  await T.waitForOutput();
                } catch (e) {
                  return await E(), void a.throw(e instanceof Error ? e : new Error(String(e)));
                }
                await T.flush();
                try {
                  await a.write({
                    type: "exit",
                    code: C,
                    signal: I ?? void 0,
                    data: "",
                    aborted: r?.signal?.aborted ?? !1
                  });
                } catch (e) {}
                await E(), a.close();
              }
            };
            k.on("exit", (e, t) => {
              C = e, I = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (A = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), R(!1);
              }, n));
            }), k.on("close", async () => {
              await R(!0);
            }), k.on("error", e => {
              E().catch(() => {}), a.throw(e);
            }), yield* a;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            $t(n);
          }
        }
      }
      async function Jt() {
        return new jt(process.cwd(), "");
      }
      var zt = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        Ht = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });