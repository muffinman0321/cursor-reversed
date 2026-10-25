class Fr {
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
          return new Fr(e ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Dr(n, (0, Lt.VI)(e.withName("ZshLightState.execute")), !1),
              o = r?.pipeStdin ?? !1,
              i = (0, jt.Jt)(),
              a = r?.workingDirectory ?? this.cwd,
              c = {
                ...process.env,
                ...Zt,
                ...r?.env
              };
            let l = 'builtin eval "$1"';
            o || (l += " < /dev/null");
            const u = O(c),
              d = nr() && !this.commandPipeUnreadable,
              p = ["-c", (d ? tr : "") + "builtin export PATH=\"/usr/bin:/bin:/usr/sbin:/sbin${PATH:+:$PATH}\"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; " + `${Or} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + W + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${u}${l}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state_light >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(d ? [] : [t])],
              m = r?.sandboxWorkspaceRoot ?? a,
              h = (await Ze(m, r?.sandboxPolicy)).policy,
              f = "insecure_none" !== h.type ? {
                ...h,
                sandboxWorkspaceRoot: m
              } : h,
              g = Xt(Ur(), p, {
                env: c,
                stdio: [o ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", d ? "pipe" : "ignore"],
                cwd: a,
                detached: !0
              }, f, r?.signal);
            let y = "";
            g.on("spawn", async () => {
              try {
                await i.write({
                  type: "stdin_ready",
                  stdin: g.stdin ?? void 0,
                  pid: g.pid
                });
              } catch (e) {}
            });
            const w = Wt({
              stdout: g.stdout,
              stderr: g.stderr,
              writable: i,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            g.on("error", e => {
              i.throw(e);
            });
            let v = null,
              _ = null,
              b = null,
              S = !1;
            const k = async e => {
              if (!S) {
                if (S = !0, b && (clearTimeout(b), b = null), (0, Lt.HF)(s.ctx, "exit"), e) try {
                  await w.waitForOutput();
                } catch (e) {
                  return void i.throw(e instanceof Error ? e : new Error(String(e)));
                }
                if (await w.flush(), d && rr(v, y) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
                  const e = `${qr}\n`;
                  if (y.startsWith(e)) {
                    const t = y.slice(e.length),
                      {
                        cwd: r,
                        rest: n
                      } = ar(t);
                    r?.startsWith("/") && (this.state = n, this.cwd = r);
                  }
                }
                if (f.captureDenies) try {
                  const e = await $t(g);
                  e && e.length > 0 && (await i.write({
                    type: "sandbox_denies",
                    events: e
                  }));
                } catch {}
                try {
                  await i.write({
                    type: "exit",
                    code: v,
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
              v = e, _ = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (b = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), k(!1);
              }, n));
            }), g.on("close", async () => {
              await k(!0);
            });
            const I = g.stdio[3],
              x = g.stdio[4];
            d && sr(g, t), or(I, this.state), ir(x, e => {
              y += e;
            }), yield* i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Nr(n);
          }
        }
      }
      async function $r(e) {
        const t = {
            ...process.env,
            ...Zt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-o", "extendedglob", "-ilc", `${Or} builtin printf '${r}\\n'; dump_zsh_state_light`],
          s = Xt(Ur(), n, {
            env: t,
            stdio: ["ignore", "pipe", "pipe"],
            detached: !0
          }, {
            type: "insecure_none"
          }, e?.signal);
        let o = "";
        s.stdout?.on("data", e => {
          o += e.toString();
        }), s.on("error", e => {
          console.warn(`[shell-exec] zsh-light state init spawn failed; falling back to empty state: ${e instanceof Error ? e.message : String(e)}`);
        }), await new Promise(e => {
          s.on("close", () => {
            e(void 0);
          });
        });
        const i = cr(o, r),
          a = `${qr}\n`,
          c = i.startsWith(a) ? i.slice(a.length) : `${process.cwd()}\n`,
          {
            cwd: l,
            rest: u
          } = ar(c);
        return new Fr(l, u);
      }
      var Lr = function (e, t, r) {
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
        jr = function (e) {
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
      function Gr() {
        const e = process.env.SHELL;
        return e?.includes("zsh") ? e : x("zsh", []).cmd;
      }
      class zr {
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
          return new zr(e ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Lr(n, (0, Lt.VI)(e.withName("ZshState.execute")), !1),
              o = r?.pipeStdin ?? !1,
              i = r?.keepBackgroundJobs ?? !1,
              a = (0, jt.Jt)(),
              c = r?.workingDirectory ?? this.cwd,
              l = {
                ...process.env,
                ...Zt,
                ...r?.env
              };
            let u = 'builtin eval "$1"';
            i && (u += " 3<&- 4>&-"), o || (u += " < /dev/null");
            const d = O(l),
              p = nr() && !this.commandPipeUnreadable,
              m = ["-c", (p ? tr : "") + "builtin export PATH=\"/usr/bin:/bin:/usr/sbin:/sbin${PATH:+:$PATH}\"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; " + `${Mr} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + W + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${d}${u}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(p ? [] : [t])],
              h = r?.sandboxWorkspaceRoot ?? c,
              f = (await Ze(h, r?.sandboxPolicy)).policy,
              g = "insecure_none" !== f.type ? {
                ...f,
                sandboxWorkspaceRoot: h
              } : f,
              y = Xt(Gr(), m, {
                env: l,
                stdio: [o ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", p ? "pipe" : "ignore"],
                cwd: c,
                detached: !0
              }, g, r?.signal);
            let w = "";
            y.on("spawn", async () => {
              try {
                await a.write({
                  type: "stdin_ready",
                  stdin: y.stdin ?? void 0,
                  pid: y.pid
                });
              } catch (e) {}
            });
            const v = Wt({
              stdout: y.stdout,
              stderr: y.stderr,
              writable: a,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            y.on("error", e => {
              a.throw(e);
            });
            let _ = null,
              b = null,
              S = null,
              k = !1;
            const I = async e => {
              if (!k) {
                if (k = !0, S && (clearTimeout(S), S = null), (0, Lt.HF)(s.ctx, "exit"), e) try {
                  await v.waitForOutput();
                } catch (e) {
                  return void a.throw(e instanceof Error ? e : new Error(String(e)));
                }
                if (await v.flush(), p && rr(_, w) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
                  const e = `${Jr}\n`,
                    t = `${Rr}\n`;
                  if (w.startsWith(e) && w.endsWith(t)) {
                    let t = w.slice(e.length);
                    t = t.slice(0, -25);
                    const {
                      cwd: r,
                      rest: n
                    } = ar(t);
                    r?.startsWith("/") && (this.state = n, this.cwd = r);
                  }
                }
                if (g.captureDenies) try {
                  const e = await $t(y);
                  e && e.length > 0 && (await a.write({
                    type: "sandbox_denies",
                    events: e
                  }));
                } catch {}
                try {
                  await a.write({
                    type: "exit",
                    code: _,
                    signal: b ?? void 0,
                    data: "",
                    aborted: r?.signal?.aborted ?? !1
                  }), a.close();
                } catch (e) {
                  a.close();
                }
              }
            };
            y.on("exit", (e, t) => {
              _ = e, b = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (S = setTimeout(() => {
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
                }(y.pid, "SIGKILL")), I(!1);
              }, n));
            }), y.on("close", async () => {
              await I(!0);
            });
            const x = y.stdio[3],
              E = y.stdio[4];
            p && sr(y, t), or(x, this.state), ir(E, e => {
              w += e;
            }), yield* a;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            jr(n);
          }
        }
      }
      async function Hr(e) {
        const t = {
            ...process.env,
            ...Zt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-o", "extendedglob", "-ilc", `${Mr} builtin printf '${r}\\n'; dump_zsh_state`],
          s = Xt(Gr(), n, {
            env: t,
            stdio: ["ignore", "pipe", "pipe"],
            detached: !0
          }, {
            type: "insecure_none"
          }, e?.signal);
        let o = "";
        s.stdout?.on("data", e => {
          o += e.toString();
        }), s.on("error", e => {
          console.warn(`[shell-exec] zsh state init spawn failed; falling back to empty state: ${e instanceof Error ? e.message : String(e)}`);
        }), await new Promise(e => {
          s.on("close", () => {
            e(void 0);
          });
        });
        const i = lr(cr(o, r), Jr, Rr) ?? `${process.cwd()}\n`,
          {
            cwd: a,
            rest: c
          } = ar(i);
        return new zr(a, c);
      }
      function Wr(e) {
        switch (e) {
          case Yt.Zsh:
          case Yt.ZshLight:
            return x("zsh", []).cmd;
          case Yt.Bash:
            return x("bash", []).cmd;
          case Yt.PowerShell:
            return Ir();
          default:
            return process.env.SHELL || "/bin/sh";
        }
      }
      function Kr(e) {
        try {
          return x(e, []).cmd !== e;
        } catch (e) {
          return !1;
        }
      }
      function Vr() {
        if ("win32" !== process.platform) return;
        if (!process.env.MSYSTEM) return;
        const e = process.env.EXEPATH;
        if (e) return function (e) {
          const t = e.replace(/[\\/]+$/, ""),
            r = w.win32.basename(t).toLowerCase();
          return "bash.exe" === r ? t : "bin" === r ? w.win32.join(t, "bash.exe") : w.win32.join(t, "bin", "bash.exe");
        }(e);
        const t = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
        for (const e of t) try {
          if (x(e, []).cmd === e) return e;
        } catch {}
        return "C:\\Program Files\\Git\\bin\\bash.exe";
      }
      function Yr(e) {
        if (e === Yt.ZshLight) return Yt.ZshLight;
        const t = e || process.env.SHELL || "",
          r = "win32" === process.platform,
          n = r && !e ? Vr() : void 0,
          s = void 0 !== n || /git.*bash\.exe$/i.test(t) || /program.*git.*bin.*bash\.exe$/i.test(t),
          o = !r || s;
        return t.includes("zsh") ? Yt.Zsh : t.includes("bash") && o ? Yt.Bash : t.includes("pwsh") || t.includes("powershell") ? Yt.PowerShell : n ? Yt.Bash : r && (Kr("pwsh") || Kr("powershell")) ? Yt.PowerShell : Kr("zsh") ? Yt.Zsh : Kr("bash") && o ? Yt.Bash : Kr("pwsh") || Kr("powershell") ? Yt.PowerShell : Yt.Naive;
      }
      function Zr(e, t) {
        let r = e;
        if (!e?.userTerminalHint) {
          const t = Vr();
          t && (r = {
            ...e,
            userTerminalHint: t
          });
        }
        const n = Yr(r?.userTerminalHint ?? ""),
          s = t?.initBashState ?? yr,
          o = t?.initPowerShellState ?? Er,
          i = t?.initZshState ?? Hr,
          a = t?.initZshLightState ?? $r;
        switch (n) {
          case Yt.Zsh:
            return new _r(() => i(r));
          case Yt.Bash:
            return new _r(() => s(r));
          case Yt.PowerShell:
            return new _r(() => o());
          case Yt.ZshLight:
            return new _r(() => a(r));
          default:
            {
              const e = t?.getPowerShellExecutable ?? Ir;
              return Ar({
                env: r?.env,
                shell: "win32" === process.platform ? e() : void 0
              });
            }
        }
      }
      const Qr = {
        perUser: {
          type: "insecure_none"
        }
      };