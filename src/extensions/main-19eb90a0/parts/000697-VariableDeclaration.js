var wr = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        vr = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class _r {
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
          return new _r(async () => (await this.getExecutor()).clone(e));
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            wr(n, (0, Lt.VI)(e.withName("LazyTerminalExecutor.execute")), !1);
            const s = await this.getExecutor();
            for await (const n of s.execute(e, t, r)) yield n;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            vr(n);
          }
        }
      }
      const br = (e, t, r, n, s) => {
        return `\n${s?.utf8Console ? "\ntry { [Console]::OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }\ntry { [Console]::InputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }\ntry { $global:OutputEncoding = [System.Text.UTF8Encoding]::new($false) } catch { }\n" : ""}\n${e}\n\nSet-Location ${o = t, `'${o.replace(/['\u2018\u2019\u201A\u201B]/g, "$&$&")}'`}\n\n# Out-Default writes held-back table output before exit, dot-sourcing keeps the command's state for the dump\n. {\n${r}\n} | Out-Default\n$COMMAND_EXIT_CODE = $LASTEXITCODE\n\n\nfunction Dump-PowerShellState {\n    param(\n        [Parameter(Mandatory = $true)]\n        [string]$OutputFile\n    )\n\n    function Emit {\n        param([string]$Content)\n        Add-Content -Path $OutputFile -Value $Content -Encoding UTF8\n    }\n\n    if (Test-Path $OutputFile) {\n        Remove-Item $OutputFile -Force\n    }\n    New-Item -Path $OutputFile -ItemType File -Force | Out-Null\n    #Log-Timing "file_init"\n\n    Emit $PWD.Path\n    #Log-Timing "working_dir"\n\n    function ShouldPersistEnvVar {\n        param([string]$Name)\n        if ($Name -eq 'CURSOR_CONVERSATION_ID') {\n            return $false\n        }\n        if ($Name -eq 'CURSOR_REQUEST_ID') {\n            return $false\n        }\n        if ($Name -like 'CURSOR_AGENT_STORE*') {\n            return $false\n        }\n        if ($Name -like '*CURSOR_SANDBOX*') {\n            return $false\n        }\n        if ($Name -eq 'ELECTRON_RUN_AS_NODE') {\n            return $false\n        }\n        return $true\n    }\n\n    $envVars = Get-ChildItem Env: | Sort-Object Name\n    foreach ($var in $envVars) {\n        if (-not (ShouldPersistEnvVar -Name $var.Name)) {\n            continue\n        }\n        $encoded = [System.Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([string]$var.Value))\n        Emit ('Set-Item -LiteralPath ''Env:{0}'' -Value ([System.Text.Encoding]::UTF8.GetString([System.Convert]::FromBase64String(''{1}'')))' -f $var.Name, $encoded)\n    }\n    #Log-Timing "environment"\n\n    $aliases = Get-Alias | Sort-Object Name\n    foreach ($alias in $aliases) {\n        $definition = $alias.Definition\n\n        if ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::ReadOnly) {\n        }\n        elseif ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::Constant) {\n        }\n        elseif ($alias.Options -band [System.Management.Automation.ScopedItemOptions]::AllScope) {\n        }\n        else {\n            Emit ('Set-Alias -Name "{0}" -Value "{1}"' -f $alias.Name, $definition)\n        }\n    }\n\n    #Log-Timing "finalize"\n}\n\nDump-PowerShellState -OutputFile "${n}"\n\nexit $COMMAND_EXIT_CODE\n`;
        var o;
      };
      var Sr = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        kr = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function Ir() {
        if ("win32" !== process.platform) {
          const e = process.env.SHELL;
          if (e?.includes("pwsh") || e?.includes("powershell")) return e;
        }
        let e = x("pwsh", []).cmd;
        if ("pwsh" !== e) return e;
        if (e = x("powershell", []).cmd, "powershell" !== e) return e;
        if ("win32" === process.platform && (e = w.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "powershell.exe"), (0, v.existsSync)(e))) return e;
        throw new Error("Neither 'pwsh' (PowerShell Core) nor 'powershell' (Windows PowerShell) found in PATH");
      }
      class xr {
        cwd;
        state;
        constructor(e, t) {
          this.cwd = e, this.state = t;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new xr(e ?? this.cwd, this.state);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Sr(n, (0, Lt.VI)(e.withName("PowerShellState.execute")), !1),
              o = r?.pipeStdin ?? !1,
              i = r?.workingDirectory ?? this.cwd,
              a = (0, jt.Jt)(),
              c = {
                ...process.env,
                ...Zt,
                ...r?.env
              },
              l = q(c) ? D(t) : t,
              u = U.tmpdir(),
              d = w.join(u, `ps-state-out-${(0, N.randomUUID)()}.txt`),
              p = "win32" === process.platform,
              m = br(this.state, i, l, d, {
                utf8Console: p && !0 === r?.powershellUtf8Console
              }),
              h = w.join(u, `ps-script-${(0, N.randomUUID)()}.ps1`);
            await async function (e, t) {
              await V.writeFile(e, "\ufeff" + t, {
                encoding: "utf8"
              });
            }(h, m);
            const f = ["-ExecutionPolicy", "Bypass"];
            o || f.push("-NonInteractive"), f.push("-File", h);
            const g = Ir(),
              y = r?.sandboxWorkspaceRoot ?? i,
              v = (await Ze(y, r?.sandboxPolicy)).policy,
              _ = Xt(g, f, {
                env: c,
                stdio: [o ? "pipe" : "ignore", "pipe", "pipe"],
                cwd: i,
                detached: !p
              }, "insecure_none" !== v.type ? {
                ...v,
                sandboxWorkspaceRoot: y
              } : v, r?.signal);
            _.on("spawn", async () => {
              try {
                await a.write({
                  type: "stdin_ready",
                  stdin: _.stdin ?? void 0,
                  pid: _.pid
                });
              } catch (e) {}
            });
            const b = Wt({
                stdout: _.stdout,
                stderr: _.stderr,
                writable: a,
                bufferOutputEvents: r?.bufferOutputEvents,
                outputLimiterOptions: r?.outputLimiterOptions
              }),
              S = async () => {
                try {
                  const e = await V.readFile(d, "utf8"),
                    {
                      cwd: t,
                      rest: r
                    } = ar(e);
                  this.state = r, this.cwd = t.trim(), await (0, V.rm)(d).catch(() => {});
                } catch (e) {}
                await (0, V.rm)(h, {
                  recursive: !0,
                  force: !0,
                  maxRetries: 5
                }).catch(e => {
                  console.warn(`[shell-exec] Could not remove PowerShell script ${h}`, e);
                });
              };
            let k = null,
              I = null,
              x = null,
              E = !1;
            const C = async e => {
              if (!E) {
                if (E = !0, x && (clearTimeout(x), x = null), (0, Lt.HF)(s.ctx, "exit"), e) try {
                  await b.waitForOutput();
                } catch (e) {
                  return await S(), void a.throw(e instanceof Error ? e : new Error(String(e)));
                }
                await b.flush();
                try {
                  await a.write({
                    type: "exit",
                    code: k,
                    signal: I ?? void 0,
                    data: "",
                    aborted: r?.signal?.aborted ?? !1
                  });
                } catch (e) {}
                await S(), a.close();
              }
            };
            _.on("exit", (e, t) => {
              k = e, I = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (x = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), C(!1);
              }, n));
            }), _.on("close", async () => {
              await C(!0);
            }), _.on("error", e => {
              S().catch(() => {}), a.throw(e);
            }), yield* a;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            kr(n);
          }
        }
      }
      async function Er() {
        return new xr(process.cwd(), "");
      }
      var Cr = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        Tr = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class Pr {
        cwd;
        options;
        deps;
        constructor(e, t, r) {
          this.cwd = e, this.options = t, this.deps = r;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new Pr(e ?? this.cwd, this.options, this.deps);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Cr(n, (0, Lt.VI)(e.withName("NaiveTerminalExecutor.execute")), !1),
              o = (0, jt.Jt)(),
              i = r?.pipeStdin ?? !1,
              a = {
                ...process.env,
                ...Zt,
                ...r?.env
              },
              c = q(a) ? D(t) : t,
              l = r?.workingDirectory ?? this.cwd,
              u = r?.sandboxWorkspaceRoot ?? l,
              d = this.deps?.resolveSandboxPolicyForWorkspace ?? Ze,
              p = (await d(u, r?.sandboxPolicy)).policy,
              m = "insecure_none" !== p.type ? {
                ...p,
                sandboxWorkspaceRoot: u
              } : p,
              h = "win32" === process.platform,
              f = (this.deps?.spawnWithSignal ?? Xt)(this.options?.shell || process.env.SHELL || "/bin/sh", [...(this.options?.shellArgs ?? []), "-c", c], {
                env: a,
                cwd: l,
                stdio: [i ? "pipe" : "ignore", "pipe", "pipe"],
                detached: !h
              }, m, r?.signal);
            f.on("spawn", async () => {
              try {
                await o.write({
                  type: "stdin_ready",
                  stdin: f.stdin ?? void 0,
                  pid: f.pid
                });
              } catch (e) {}
            });
            const g = (this.deps?.attachShellOutputStreams ?? Wt)({
              stdout: f.stdout,
              stderr: f.stderr,
              writable: o,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            f.on("error", e => {
              o.throw(e);
            }), f.on("exit", async (e, t) => {
              if ((0, Lt.HF)(s.ctx, "exit"), await g.flush(), m.captureDenies) try {
                const e = await $t(f);
                e && e.length > 0 && (await o.write({
                  type: "sandbox_denies",
                  events: e
                }));
              } catch {}
              try {
                await o.write({
                  type: "exit",
                  code: e,
                  signal: t ?? void 0,
                  data: "",
                  aborted: r?.signal?.aborted ?? !1
                }), o.close();
              } catch (e) {
                o.close();
              }
            }), yield* o;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Tr(n);
          }
        }
      }
      function Ar(e) {
        const t = "win32" === process.platform,
          r = e?.shell ?? (t ? Ir() : void 0),
          n = process.cwd();
        return new Pr(n, {
          ...e,
          shell: r
        });
      }
      const Jr = "__CURSOR_ZSH_STATE_START__",
        Rr = "__CURSOR_ZSH_STATE_END__",
        Br = '  local tool\n  for tool in base64 tr; do\n    if ! builtin whence -p "$tool" >/dev/null 2>&1; then\n      builtin print -ru2 -- "Shell state not saved: $tool is not on PATH"\n      return 0\n    fi\n  done\n  if ! command base64 </dev/null >/dev/null 2>&1; then\n    builtin print -ru2 -- "Shell state not saved: the environment is too large to run commands"\n    return 0\n  fi\n',
        Mr = `#!/usr/bin/env zsh\n\n# Usage:\n#   source dump_zsh_state.zsh\n#   dump_zsh_state\n# Or execute directly (captures a subshell's state):\n#   ./dump_zsh_state.zsh\n\n# Define a function so sourcing won't alter caller state; emulate locally inside\nfunction dump_zsh_state() {\n  emulate -L zsh -o errreturn -o pipefail\n  set -u\n\n\n  # Helper to log timing, only if DUMP_ZSH_STATE_TIMING is set\n  if [[ -n "\${DUMP_ZSH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    typeset start_time=\${EPOCHREALTIME}\n    typeset step_start=\${EPOCHREALTIME}\n    _log_timing() {\n      typeset step_name="$1"\n      typeset now=\${EPOCHREALTIME}\n      typeset step_duration=$((now - step_start))\n      typeset total_duration=$((now - start_time))\n      builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n      step_start=$now\n    }\n  else\n    _log_timing() { :; }\n  fi\n\n  # Ensure parameter arrays are available\n  builtin zmodload -F zsh/parameter p:parameters p:options p:functions p:aliases p:galiases p:saliases 2>/dev/null || true\n  _log_timing "zmodload"\n\n  # Helper to print a line to stdout\n  _emit() {\n    builtin print -r -- "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'builtin eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  # Aliases replay after the functions, so a user function named alias would run in place of\n  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span\n  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a\n  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.\n  _builtin_alias_lines() {\n    [[ -n "$1" ]] || return 0\n    builtin printf '%s\n' "$1" | LC_ALL=C command awk -v sq="'" '\n      !q && /^alias / { $0 = "builtin " $0 }\n      {\n        print\n        for (i = 1; i <= length($0); i++) {\n          c = substr($0, i, 1)\n          if (q == 1) { if (c == sq) q = 0 }\n          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }\n          else if (c == "\\\\") i++\n          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }\n          else if (c == sq) q = 1\n        }\n      }' 2>/dev/null ||\n      builtin printf '%s\n' "$1"\n  }\n\n  _log_timing "init"\n\n${Br}\n  # Emit start marker at the very beginning of the output\n  _emit "__CURSOR_ZSH_STATE_START__"\n\n  # Header\n  _emit "$PWD"\n\n  _emit "# zsh state dump generated on $(command date +'%Y-%m-%d %H:%M:%S %z')"\n  _log_timing "header"\n\n  # Working directory\n  _log_timing "working_dir"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (exported)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  # Under a non-UTF-8 locale zsh writes byte 0xa7 inside $'...' as M-', which\n  # its own parser reads as the closing quote (zsh 5.9 Src/utils.c quotestring,\n  # https://github.com/zsh-users/zsh/blob/zsh-5.9/Src/utils.c); the sed rewrites\n  # that one escape to the § form so the restore eval can parse it. It runs\n  # only on scalar $'...' lines: a plain-quoted value can hold the same four\n  # characters literally, and there they must stay.\n  local env_vars\n  env_vars=$(builtin typeset -xp 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command sed "/^export[^=]*=[\\$]'/ s/\\\\\\\\M-'/\\\\\\\\xa7/g" || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "env_variables"\n\n  # Options (replayable as setopt lines). Exclude the errreturn/nounset/pipefail this\n  # function force-enables above, so they are not baked into the restored snapshot and\n  # leaked onto every subsequent command (a stray pipefail makes a successful\n  # 'cmd | head' report exit 141).\n  local zsh_opts\n  zsh_opts=$(setopt 2>/dev/null | command grep -vE '^(errreturn|nounset|pipefail)$' | command awk '{printf "builtin setopt %s 2>/dev/null || true\\n", $0}' || true)\n  _emit_encoded "$zsh_opts" "ZSH_OPTS_B64"\n  _log_timing "options"\n\n  # Functions: dump all functions at once (much faster than individual processing)\n  local all_functions\n  all_functions=$(builtin typeset -f 2>/dev/null || true)\n  _emit_encoded "$all_functions" "FUNCTIONS_B64"\n  _log_timing "functions"\n\n  # Aliases (regular, global, and suffix)\n  local alias_lines\n  alias_lines=$({\n    builtin alias -L 2>/dev/null || true\n    builtin alias -gL 2>/dev/null || true\n    builtin alias -sL 2>/dev/null || true\n  })\n  _builtin_alias_lines "$alias_lines" || true\n  _log_timing "aliases"\n\n  # Done\n  _emit "# end of zsh state dump"\n  _emit "__CURSOR_ZSH_STATE_END__"\n  _log_timing "finalize"\n}\n`,
        qr = "__CURSOR_ZSH_STATE_LIGHT_VALID__",
        Or = `#!/usr/bin/env zsh\n\n# Usage:\n#   source dump_zsh_state_light.zsh\n#   dump_zsh_state_light\n# Or execute directly (captures a subshell's state):\n#   ./dump_zsh_state_light.zsh\n\n# Lightweight version that skips function tracking for better performance\n\n# Define a function so sourcing won't alter caller state; emulate locally inside\nfunction dump_zsh_state_light() {\n  emulate -L zsh -o errreturn -o pipefail\n  set -u\n\n\n  # Helper to log timing, only if DUMP_ZSH_STATE_TIMING is set\n  if [[ -n "\${DUMP_ZSH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    typeset start_time=\${EPOCHREALTIME}\n    typeset step_start=\${EPOCHREALTIME}\n    _log_timing() {\n      typeset step_name="$1"\n      typeset now=\${EPOCHREALTIME}\n      typeset step_duration=$((now - step_start))\n      typeset total_duration=$((now - start_time))\n      builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n      step_start=$now\n    }\n  else\n    _log_timing() { :; }\n  fi\n\n  # Ensure parameter arrays are available\n  builtin zmodload -F zsh/parameter p:parameters p:options p:aliases p:galiases p:saliases 2>/dev/null || true\n  _log_timing "zmodload"\n\n  # Helper to print a line to stdout\n  _emit() {\n    builtin print -r -- "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  _log_timing "init"\n\n${Br}\n  # Emit validity marker so we can detect if dump_zsh_state_light completed\n  _emit "__CURSOR_ZSH_STATE_LIGHT_VALID__"\n\n  # Header\n  _emit "$PWD"\n\n  _emit "# zsh state dump (light) generated on $(command date +'%Y-%m-%d %H:%M:%S %z')"\n  _log_timing "header"\n\n  # Working directory\n  _log_timing "working_dir"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (exported)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  # Under a non-UTF-8 locale zsh writes byte 0xa7 inside $'...' as M-', which\n  # its own parser reads as the closing quote (zsh 5.9 Src/utils.c quotestring,\n  # https://github.com/zsh-users/zsh/blob/zsh-5.9/Src/utils.c); the sed rewrites\n  # that one escape to the § form so the restore eval can parse it. It runs\n  # only on scalar $'...' lines: a plain-quoted value can hold the same four\n  # characters literally, and there they must stay.\n  local env_vars\n  env_vars=$(builtin typeset -xp 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command sed "/^export[^=]*=[\\$]'/ s/\\\\\\\\M-'/\\\\\\\\xa7/g" || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "env_variables"\n\n  # Options (replayable as setopt lines). Exclude the errreturn/nounset/pipefail this\n  # function force-enables above, so they are not baked into the restored snapshot and\n  # leaked onto every subsequent command (a stray pipefail makes a successful\n  # 'cmd | head' report exit 141).\n  local zsh_opts\n  zsh_opts=$(setopt 2>/dev/null | command grep -vE '^(errreturn|nounset|pipefail)$' | command awk '{printf "builtin setopt %s 2>/dev/null || true\\n", $0}' || true)\n  _emit_encoded "$zsh_opts" "ZSH_OPTS_B64"\n  _log_timing "options"\n\n  # SKIP FUNCTIONS - this is the key difference for performance\n\n  # Aliases (regular, global, and suffix)\n  {\n    builtin alias -L 2>/dev/null || true\n    builtin alias -gL 2>/dev/null || true\n    builtin alias -sL 2>/dev/null || true\n  }\n  _log_timing "aliases"\n\n  # Done\n  _emit "# end of zsh state dump (light)"\n  _log_timing "finalize"\n}\n`;
      var Dr = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        Nr = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function Ur() {
        const e = process.env.SHELL;
        return e?.includes("zsh") ? e : x("zsh", []).cmd;
      }