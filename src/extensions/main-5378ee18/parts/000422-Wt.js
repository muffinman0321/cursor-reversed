class Wt {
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
          return new Wt(e ?? this.cwd, this.options, this.deps);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = zt(n, (0, st.VI)(e.withName("NaiveTerminalExecutor.execute")), !1),
              s = (0, it.Jt)(),
              i = r?.pipeStdin ?? !1,
              a = {
                ...process.env,
                ...mt,
                ...r?.env
              },
              l = g(a) ? v(t) : t,
              c = r?.workingDirectory ?? this.cwd,
              u = r?.sandboxWorkspaceRoot ?? c,
              d = this.deps?.resolveSandboxPolicyForWorkspace ?? me,
              p = (await d(u, r?.sandboxPolicy)).policy,
              h = "insecure_none" !== p.type ? {
                ...p,
                sandboxWorkspaceRoot: u
              } : p,
              m = "win32" === process.platform,
              f = (this.deps?.spawnWithSignal ?? gt)(this.options?.shell || process.env.SHELL || "/bin/sh", [...(this.options?.shellArgs ?? []), "-c", l], {
                env: a,
                cwd: c,
                stdio: [i ? "pipe" : "ignore", "pipe", "pipe"],
                detached: !m
              }, h, r?.signal);
            f.on("spawn", async () => {
              try {
                await s.write({
                  type: "stdin_ready",
                  stdin: f.stdin ?? void 0,
                  pid: f.pid
                });
              } catch (e) {}
            });
            const y = (this.deps?.attachShellOutputStreams ?? ut)({
              stdout: f.stdout,
              stderr: f.stderr,
              writable: s,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            f.on("error", e => {
              s.throw(e);
            }), f.on("exit", async (e, t) => {
              if ((0, st.HF)(o.ctx, "exit"), await y.flush(), h.captureDenies) try {
                const e = await ot(f);
                e && e.length > 0 && (await s.write({
                  type: "sandbox_denies",
                  events: e
                }));
              } catch {}
              try {
                await s.write({
                  type: "exit",
                  code: e,
                  signal: t ?? void 0,
                  data: "",
                  aborted: r?.signal?.aborted ?? !1
                }), s.close();
              } catch (e) {
                s.close();
              }
            }), yield* s;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Ht(n);
          }
        }
      }
      const Gt = "__CURSOR_ZSH_STATE_START__",
        Yt = "__CURSOR_ZSH_STATE_END__",
        Vt = '  local tool\n  for tool in base64 tr; do\n    if ! builtin whence -p "$tool" >/dev/null 2>&1; then\n      builtin print -ru2 -- "Shell state not saved: $tool is not on PATH"\n      return 0\n    fi\n  done\n  if ! command base64 </dev/null >/dev/null 2>&1; then\n    builtin print -ru2 -- "Shell state not saved: the environment is too large to run commands"\n    return 0\n  fi\n',
        Kt = `#!/usr/bin/env zsh\n\n# Usage:\n#   source dump_zsh_state.zsh\n#   dump_zsh_state\n# Or execute directly (captures a subshell's state):\n#   ./dump_zsh_state.zsh\n\n# Define a function so sourcing won't alter caller state; emulate locally inside\nfunction dump_zsh_state() {\n  emulate -L zsh -o errreturn -o pipefail\n  set -u\n\n\n  # Helper to log timing, only if DUMP_ZSH_STATE_TIMING is set\n  if [[ -n "\${DUMP_ZSH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    typeset start_time=\${EPOCHREALTIME}\n    typeset step_start=\${EPOCHREALTIME}\n    _log_timing() {\n      typeset step_name="$1"\n      typeset now=\${EPOCHREALTIME}\n      typeset step_duration=$((now - step_start))\n      typeset total_duration=$((now - start_time))\n      builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n      step_start=$now\n    }\n  else\n    _log_timing() { :; }\n  fi\n\n  # Ensure parameter arrays are available\n  builtin zmodload -F zsh/parameter p:parameters p:options p:functions p:aliases p:galiases p:saliases 2>/dev/null || true\n  _log_timing "zmodload"\n\n  # Helper to print a line to stdout\n  _emit() {\n    builtin print -r -- "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'builtin eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  # Aliases replay after the functions, so a user function named alias would run in place of\n  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span\n  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a\n  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.\n  _builtin_alias_lines() {\n    [[ -n "$1" ]] || return 0\n    builtin printf '%s\n' "$1" | LC_ALL=C command awk -v sq="'" '\n      !q && /^alias / { $0 = "builtin " $0 }\n      {\n        print\n        for (i = 1; i <= length($0); i++) {\n          c = substr($0, i, 1)\n          if (q == 1) { if (c == sq) q = 0 }\n          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }\n          else if (c == "\\\\") i++\n          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }\n          else if (c == sq) q = 1\n        }\n      }' 2>/dev/null ||\n      builtin printf '%s\n' "$1"\n  }\n\n  _log_timing "init"\n\n${Vt}\n  # Emit start marker at the very beginning of the output\n  _emit "__CURSOR_ZSH_STATE_START__"\n\n  # Header\n  _emit "$PWD"\n\n  _emit "# zsh state dump generated on $(command date +'%Y-%m-%d %H:%M:%S %z')"\n  _log_timing "header"\n\n  # Working directory\n  _log_timing "working_dir"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (exported)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  # Under a non-UTF-8 locale zsh writes byte 0xa7 inside $'...' as M-', which\n  # its own parser reads as the closing quote (zsh 5.9 Src/utils.c quotestring,\n  # https://github.com/zsh-users/zsh/blob/zsh-5.9/Src/utils.c); the sed rewrites\n  # that one escape to the § form so the restore eval can parse it. It runs\n  # only on scalar $'...' lines: a plain-quoted value can hold the same four\n  # characters literally, and there they must stay.\n  local env_vars\n  env_vars=$(builtin typeset -xp 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command sed "/^export[^=]*=[\\$]'/ s/\\\\\\\\M-'/\\\\\\\\xa7/g" || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "env_variables"\n\n  # Options (replayable as setopt lines). Exclude the errreturn/nounset/pipefail this\n  # function force-enables above, so they are not baked into the restored snapshot and\n  # leaked onto every subsequent command (a stray pipefail makes a successful\n  # 'cmd | head' report exit 141).\n  local zsh_opts\n  zsh_opts=$(setopt 2>/dev/null | command grep -vE '^(errreturn|nounset|pipefail)$' | command awk '{printf "builtin setopt %s 2>/dev/null || true\\n", $0}' || true)\n  _emit_encoded "$zsh_opts" "ZSH_OPTS_B64"\n  _log_timing "options"\n\n  # Functions: dump all functions at once (much faster than individual processing)\n  local all_functions\n  all_functions=$(builtin typeset -f 2>/dev/null || true)\n  _emit_encoded "$all_functions" "FUNCTIONS_B64"\n  _log_timing "functions"\n\n  # Aliases (regular, global, and suffix)\n  local alias_lines\n  alias_lines=$({\n    builtin alias -L 2>/dev/null || true\n    builtin alias -gL 2>/dev/null || true\n    builtin alias -sL 2>/dev/null || true\n  })\n  _builtin_alias_lines "$alias_lines" || true\n  _log_timing "aliases"\n\n  # Done\n  _emit "# end of zsh state dump"\n  _emit "__CURSOR_ZSH_STATE_END__"\n  _log_timing "finalize"\n}\n`,
        Zt = "__CURSOR_ZSH_STATE_LIGHT_VALID__",
        Xt = `#!/usr/bin/env zsh\n\n# Usage:\n#   source dump_zsh_state_light.zsh\n#   dump_zsh_state_light\n# Or execute directly (captures a subshell's state):\n#   ./dump_zsh_state_light.zsh\n\n# Lightweight version that skips function tracking for better performance\n\n# Define a function so sourcing won't alter caller state; emulate locally inside\nfunction dump_zsh_state_light() {\n  emulate -L zsh -o errreturn -o pipefail\n  set -u\n\n\n  # Helper to log timing, only if DUMP_ZSH_STATE_TIMING is set\n  if [[ -n "\${DUMP_ZSH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    typeset start_time=\${EPOCHREALTIME}\n    typeset step_start=\${EPOCHREALTIME}\n    _log_timing() {\n      typeset step_name="$1"\n      typeset now=\${EPOCHREALTIME}\n      typeset step_duration=$((now - step_start))\n      typeset total_duration=$((now - start_time))\n      builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n      step_start=$now\n    }\n  else\n    _log_timing() { :; }\n  fi\n\n  # Ensure parameter arrays are available\n  builtin zmodload -F zsh/parameter p:parameters p:options p:aliases p:galiases p:saliases 2>/dev/null || true\n  _log_timing "zmodload"\n\n  # Helper to print a line to stdout\n  _emit() {\n    builtin print -r -- "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  _log_timing "init"\n\n${Vt}\n  # Emit validity marker so we can detect if dump_zsh_state_light completed\n  _emit "__CURSOR_ZSH_STATE_LIGHT_VALID__"\n\n  # Header\n  _emit "$PWD"\n\n  _emit "# zsh state dump (light) generated on $(command date +'%Y-%m-%d %H:%M:%S %z')"\n  _log_timing "header"\n\n  # Working directory\n  _log_timing "working_dir"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (exported)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  # Under a non-UTF-8 locale zsh writes byte 0xa7 inside $'...' as M-', which\n  # its own parser reads as the closing quote (zsh 5.9 Src/utils.c quotestring,\n  # https://github.com/zsh-users/zsh/blob/zsh-5.9/Src/utils.c); the sed rewrites\n  # that one escape to the § form so the restore eval can parse it. It runs\n  # only on scalar $'...' lines: a plain-quoted value can hold the same four\n  # characters literally, and there they must stay.\n  local env_vars\n  env_vars=$(builtin typeset -xp 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command sed "/^export[^=]*=[\\$]'/ s/\\\\\\\\M-'/\\\\\\\\xa7/g" || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "env_variables"\n\n  # Options (replayable as setopt lines). Exclude the errreturn/nounset/pipefail this\n  # function force-enables above, so they are not baked into the restored snapshot and\n  # leaked onto every subsequent command (a stray pipefail makes a successful\n  # 'cmd | head' report exit 141).\n  local zsh_opts\n  zsh_opts=$(setopt 2>/dev/null | command grep -vE '^(errreturn|nounset|pipefail)$' | command awk '{printf "builtin setopt %s 2>/dev/null || true\\n", $0}' || true)\n  _emit_encoded "$zsh_opts" "ZSH_OPTS_B64"\n  _log_timing "options"\n\n  # SKIP FUNCTIONS - this is the key difference for performance\n\n  # Aliases (regular, global, and suffix)\n  {\n    builtin alias -L 2>/dev/null || true\n    builtin alias -gL 2>/dev/null || true\n    builtin alias -sL 2>/dev/null || true\n  }\n  _log_timing "aliases"\n\n  # Done\n  _emit "# end of zsh state dump (light)"\n  _log_timing "finalize"\n}\n`;
      var Qt = function (e, t, r) {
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
        er = function (e) {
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
      function tr() {
        const e = process.env.SHELL;
        return e?.includes("zsh") ? e : oe("zsh", []).cmd;
      }
      class rr {
        cwd;
        state;
        commandPipeUnreadable;
        constructor(e, t, r = !1) {
          this.cwd = e, this.state = t, this.commandPipeUnreadable = r;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new rr(e ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = Qt(n, (0, st.VI)(e.withName("ZshLightState.execute")), !1),
              s = r?.pipeStdin ?? !1,
              i = (0, it.Jt)(),
              a = r?.workingDirectory ?? this.cwd,
              l = {
                ...process.env,
                ...mt,
                ...r?.env
              };
            let c = 'builtin eval "$1"';
            s || (c += " < /dev/null");
            const u = y(l),
              d = bt() && !this.commandPipeUnreadable,
              p = ["-c", (d ? vt : "") + "builtin export PATH=\"/usr/bin:/bin:/usr/sbin:/sbin${PATH:+:$PATH}\"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; " + `${Xt} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + I + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${u}${c}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state_light >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(d ? [] : [t])],
              h = r?.sandboxWorkspaceRoot ?? a,
              m = (await me(h, r?.sandboxPolicy)).policy,
              f = "insecure_none" !== m.type ? {
                ...m,
                sandboxWorkspaceRoot: h
              } : m,
              g = gt(tr(), p, {
                env: l,
                stdio: [s ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", d ? "pipe" : "ignore"],
                cwd: a,
                detached: !0
              }, f, r?.signal);
            let v = "";
            g.on("spawn", async () => {
              try {
                await i.write({
                  type: "stdin_ready",
                  stdin: g.stdin ?? void 0,
                  pid: g.pid
                });
              } catch (e) {}
            });
            const w = ut({
              stdout: g.stdout,
              stderr: g.stderr,
              writable: i,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            g.on("error", e => {
              i.throw(e);
            });
            let b = null,
              _ = null,
              S = null,
              x = !1;
            const k = async e => {
              if (!x) {
                if (x = !0, S && (clearTimeout(S), S = null), (0, st.HF)(o.ctx, "exit"), e) try {
                  await w.waitForOutput();
                } catch (e) {
                  return void i.throw(e instanceof Error ? e : new Error(String(e)));
                }
                if (await w.flush(), d && wt(b, v) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
                  const e = `${Zt}\n`;
                  if (v.startsWith(e)) {
                    const t = v.slice(e.length),
                      {
                        cwd: r,
                        rest: n
                      } = kt(t);
                    r?.startsWith("/") && (this.state = n, this.cwd = r);
                  }
                }
                if (f.captureDenies) try {
                  const e = await ot(g);
                  e && e.length > 0 && (await i.write({
                    type: "sandbox_denies",
                    events: e
                  }));
                } catch {}
                try {
                  await i.write({
                    type: "exit",
                    code: b,
                    signal: _ ?? void 0,
                    data: "",
                    aborted: r?.signal?.aborted ?? !1
                  }), i.close();
                } catch (e) {
                  i.close();
                }
              }
            };
            g.on("exit", (e, t) => {
              b = e, _ = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (S = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), k(!1);
              }, n));
            }), g.on("close", async () => {
              await k(!0);
            });
            const T = g.stdio[3],
              E = g.stdio[4];
            d && _t(g, t), St(T, this.state), xt(E, e => {
              v += e;
            }), yield* i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            er(n);
          }
        }
      }
      async function nr(e) {
        const t = {
            ...process.env,
            ...mt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-o", "extendedglob", "-ilc", `${Xt} builtin printf '${r}\\n'; dump_zsh_state_light`],
          o = gt(tr(), n, {
            env: t,
            stdio: ["ignore", "pipe", "pipe"],
            detached: !0
          }, {
            type: "insecure_none"
          }, e?.signal);
        let s = "";
        o.stdout?.on("data", e => {
          s += e.toString();
        }), o.on("error", e => {
          console.warn(`[shell-exec] zsh-light state init spawn failed; falling back to empty state: ${e instanceof Error ? e.message : String(e)}`);
        }), await new Promise(e => {
          o.on("close", () => {
            e(void 0);
          });
        });
        const i = Tt(s, r),
          a = `${Zt}\n`,
          l = i.startsWith(a) ? i.slice(a.length) : `${process.cwd()}\n`,
          {
            cwd: c,
            rest: u
          } = kt(l);
        return new rr(c, u);
      }
      var or = function (e, t, r) {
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
        sr = function (e) {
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
      function ir() {
        const e = process.env.SHELL;
        return e?.includes("zsh") ? e : oe("zsh", []).cmd;
      }
      class ar {
        cwd;
        state;
        commandPipeUnreadable;
        constructor(e, t, r = !1) {
          this.cwd = e, this.state = t, this.commandPipeUnreadable = r;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new ar(e ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const o = or(n, (0, st.VI)(e.withName("ZshState.execute")), !1),
              s = r?.pipeStdin ?? !1,
              i = r?.keepBackgroundJobs ?? !1,
              a = (0, it.Jt)(),
              l = r?.workingDirectory ?? this.cwd,
              c = {
                ...process.env,
                ...mt,
                ...r?.env
              };
            let u = 'builtin eval "$1"';
            i && (u += " 3<&- 4>&-"), s || (u += " < /dev/null");
            const d = y(c),
              p = bt() && !this.commandPipeUnreadable,
              h = ["-c", (p ? vt : "") + "builtin export PATH=\"/usr/bin:/bin:/usr/sbin:/sbin${PATH:+:$PATH}\"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; " + `${Kt} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + I + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${d}${u}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(p ? [] : [t])],
              m = r?.sandboxWorkspaceRoot ?? l,
              f = (await me(m, r?.sandboxPolicy)).policy,
              g = "insecure_none" !== f.type ? {
                ...f,
                sandboxWorkspaceRoot: m
              } : f,
              v = gt(ir(), h, {
                env: c,
                stdio: [s ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", p ? "pipe" : "ignore"],
                cwd: l,
                detached: !0
              }, g, r?.signal);
            let w = "";
            v.on("spawn", async () => {
              try {
                await a.write({
                  type: "stdin_ready",
                  stdin: v.stdin ?? void 0,
                  pid: v.pid
                });
              } catch (e) {}
            });
            const b = ut({
              stdout: v.stdout,
              stderr: v.stderr,
              writable: a,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            v.on("error", e => {
              a.throw(e);
            });
            let _ = null,
              S = null,
              x = null,
              k = !1;
            const T = async e => {
              if (!k) {
                if (k = !0, x && (clearTimeout(x), x = null), (0, st.HF)(o.ctx, "exit"), e) try {
                  await b.waitForOutput();
                } catch (e) {
                  return void a.throw(e instanceof Error ? e : new Error(String(e)));
                }
                if (await b.flush(), p && wt(_, w) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
                  const e = `${Gt}\n`,
                    t = `${Yt}\n`;
                  if (w.startsWith(e) && w.endsWith(t)) {
                    let t = w.slice(e.length);
                    t = t.slice(0, -25);
                    const {
                      cwd: r,
                      rest: n
                    } = kt(t);
                    r?.startsWith("/") && (this.state = n, this.cwd = r);
                  }
                }
                if (g.captureDenies) try {
                  const e = await ot(v);
                  e && e.length > 0 && (await a.write({
                    type: "sandbox_denies",
                    events: e
                  }));
                } catch {}
                try {
                  await a.write({
                    type: "exit",
                    code: _,
                    signal: S ?? void 0,
                    data: "",
                    aborted: r?.signal?.aborted ?? !1
                  }), a.close();
                } catch (e) {
                  a.close();
                }
              }
            };
            v.on("exit", (e, t) => {
              _ = e, S = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (x = setTimeout(() => {
                if (k) return;
                const e = `[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. `;
                i ? console.warn(`${e}Leaving it running because keepBackgroundJobs is set.`) : (console.warn(`${e}Killing detached process group.`), function (e, t, r) {
                  if (e) {
                    try {
                      process.kill(-e, t);
                    } catch {
                      return;
                    }
                    "SIGTERM" === t && void 0 !== r && r > 0 && setTimeout(() => {
                      try {
                        process.kill(-e, "SIGKILL");
                      } catch {}
                    }, r);
                  }
                }(v.pid, "SIGKILL")), T(!1);
              }, n));
            }), v.on("close", async () => {
              await T(!0);
            });
            const E = v.stdio[3],
              C = v.stdio[4];
            p && _t(v, t), St(E, this.state), xt(C, e => {
              w += e;
            }), yield* a;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            sr(n);
          }
        }
      }
      async function lr(e) {
        const t = {
            ...process.env,
            ...mt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-o", "extendedglob", "-ilc", `${Kt} builtin printf '${r}\\n'; dump_zsh_state`],
          o = gt(ir(), n, {
            env: t,
            stdio: ["ignore", "pipe", "pipe"],
            detached: !0
          }, {
            type: "insecure_none"
          }, e?.signal);
        let s = "";
        o.stdout?.on("data", e => {
          s += e.toString();
        }), o.on("error", e => {
          console.warn(`[shell-exec] zsh state init spawn failed; falling back to empty state: ${e instanceof Error ? e.message : String(e)}`);
        }), await new Promise(e => {
          o.on("close", () => {
            e(void 0);
          });
        });
        const i = Et(Tt(s, r), Gt, Yt) ?? `${process.cwd()}\n`,
          {
            cwd: a,
            rest: l
          } = kt(i);
        return new ar(a, l);
      }
      function cr(e) {
        try {
          return oe(e, []).cmd !== e;
        } catch (e) {
          return !1;
        }
      }
      function ur() {
        if ("win32" !== process.platform) return;
        if (!process.env.MSYSTEM) return;
        const e = process.env.EXEPATH;
        if (e) return function (e) {
          const t = e.replace(/[\\/]+$/, ""),
            r = c.win32.basename(t).toLowerCase();
          return "bash.exe" === r ? t : "bin" === r ? c.win32.join(t, "bash.exe") : c.win32.join(t, "bin", "bash.exe");
        }(e);
        const t = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
        for (const e of t) try {
          if (oe(e, []).cmd === e) return e;
        } catch {}
        return "C:\\Program Files\\Git\\bin\\bash.exe";
      }
      function dr(e) {
        if (e === ht.ZshLight) return ht.ZshLight;
        const t = e || process.env.SHELL || "",
          r = "win32" === process.platform,
          n = r && !e ? ur() : void 0,
          o = void 0 !== n || /git.*bash\.exe$/i.test(t) || /program.*git.*bin.*bash\.exe$/i.test(t),
          s = !r || o;
        return t.includes("zsh") ? ht.Zsh : t.includes("bash") && s ? ht.Bash : t.includes("pwsh") || t.includes("powershell") ? ht.PowerShell : n ? ht.Bash : r && (cr("pwsh") || cr("powershell")) ? ht.PowerShell : cr("zsh") ? ht.Zsh : cr("bash") && s ? ht.Bash : cr("pwsh") || cr("powershell") ? ht.PowerShell : ht.Naive;
      }
      function pr(e, t) {
        let r = e;
        if (!e?.userTerminalHint) {
          const t = ur();
          t && (r = {
            ...e,
            userTerminalHint: t
          });
        }
        const n = dr(r?.userTerminalHint ?? ""),
          o = t?.initBashState ?? Dt,
          s = t?.initPowerShellState ?? Jt,
          i = t?.initZshState ?? lr,
          a = t?.initZshLightState ?? nr;
        switch (n) {
          case ht.Zsh:
            return new Lt(() => i(r));
          case ht.Bash:
            return new Lt(() => o(r));
          case ht.PowerShell:
            return new Lt(() => s());
          case ht.ZshLight:
            return new Lt(() => a(r));
          default:
            {
              const e = t?.getPowerShellExecutable ?? qt;
              return function (e) {
                const t = "win32" === process.platform,
                  r = e?.shell ?? (t ? qt() : void 0),
                  n = process.cwd();
                return new Wt(n, {
                  ...e,
                  shell: r
                });
              }({
                env: r?.env,
                shell: "win32" === process.platform ? e() : void 0
              });
            }
        }
      }
      const hr = {
        perUser: {
          type: "insecure_none"
        }
      };