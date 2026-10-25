class Nr {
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
          return new Nr(e ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Br(n, (0, Ut.VI)(e.withName("ZshLightState.execute")), !1),
              o = r?.pipeStdin ?? !1,
              i = (0, Lt.Jt)(),
              a = r?.workingDirectory ?? this.cwd,
              c = {
                ...process.env,
                ...Vt,
                ...r?.env
              };
            let l = 'builtin eval "$1"';
            o || (l += " < /dev/null");
            const u = T(c),
              d = tr() && !this.commandPipeUnreadable,
              p = ["-c", (d ? Zt : "") + "builtin export PATH=\"/usr/bin:/bin:/usr/sbin:/sbin${PATH:+:$PATH}\"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; " + `${Or} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + F + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${u}${l}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state_light >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(d ? [] : [t])],
              m = r?.sandboxWorkspaceRoot ?? a,
              h = (await Ve(m, r?.sandboxPolicy)).policy,
              f = "insecure_none" !== h.type ? {
                ...h,
                sandboxWorkspaceRoot: m
              } : h,
              g = Qt(qr(), p, {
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
            const w = zt({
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
                if (S = !0, b && (clearTimeout(b), b = null), (0, Ut.HF)(s.ctx, "exit"), e) try {
                  await w.waitForOutput();
                } catch (e) {
                  return void i.throw(e instanceof Error ? e : new Error(String(e)));
                }
                if (await w.flush(), d && er(v, y) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
                  const e = `${Jr}\n`;
                  if (y.startsWith(e)) {
                    const t = y.slice(e.length),
                      {
                        cwd: r,
                        rest: n
                      } = or(t);
                    r?.startsWith("/") && (this.state = n, this.cwd = r);
                  }
                }
                if (f.captureDenies) try {
                  const e = await Ft(g);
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
            const x = g.stdio[3],
              E = g.stdio[4];
            d && rr(g, t), nr(x, this.state), sr(E, e => {
              y += e;
            }), yield* i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Dr(n);
          }
        }
      }
      async function Fr(e) {
        const t = {
            ...process.env,
            ...Vt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-o", "extendedglob", "-ilc", `${Or} builtin printf '${r}\\n'; dump_zsh_state_light`],
          s = Qt(qr(), n, {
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
        const i = ir(o, r),
          a = `${Jr}\n`,
          c = i.startsWith(a) ? i.slice(a.length) : `${process.cwd()}\n`,
          {
            cwd: l,
            rest: u
          } = or(c);
        return new Nr(l, u);
      }
      var Ur = function (e, t, r) {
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
        Lr = function (e) {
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
      function $r() {
        const e = process.env.SHELL;
        return e?.includes("zsh") ? e : Y("zsh", []).cmd;
      }
      class jr {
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
          return new jr(e ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = Ur(n, (0, Ut.VI)(e.withName("ZshState.execute")), !1),
              o = r?.pipeStdin ?? !1,
              i = r?.keepBackgroundJobs ?? !1,
              a = (0, Lt.Jt)(),
              c = r?.workingDirectory ?? this.cwd,
              l = {
                ...process.env,
                ...Vt,
                ...r?.env
              };
            let u = 'builtin eval "$1"';
            i && (u += " 3<&- 4>&-"), o || (u += " < /dev/null");
            const d = T(l),
              p = tr() && !this.commandPipeUnreadable,
              m = ["-c", (p ? Zt : "") + "builtin export PATH=\"/usr/bin:/bin:/usr/sbin:/sbin${PATH:+:$PATH}\"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; " + `${Mr} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + F + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${d}${u}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(p ? [] : [t])],
              h = r?.sandboxWorkspaceRoot ?? c,
              f = (await Ve(h, r?.sandboxPolicy)).policy,
              g = "insecure_none" !== f.type ? {
                ...f,
                sandboxWorkspaceRoot: h
              } : f,
              y = Qt($r(), m, {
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
            const v = zt({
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
            const x = async e => {
              if (!k) {
                if (k = !0, S && (clearTimeout(S), S = null), (0, Ut.HF)(s.ctx, "exit"), e) try {
                  await v.waitForOutput();
                } catch (e) {
                  return void a.throw(e instanceof Error ? e : new Error(String(e)));
                }
                if (await v.flush(), p && er(_, w) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
                  const e = `${Pr}\n`,
                    t = `${Ar}\n`;
                  if (w.startsWith(e) && w.endsWith(t)) {
                    let t = w.slice(e.length);
                    t = t.slice(0, -25);
                    const {
                      cwd: r,
                      rest: n
                    } = or(t);
                    r?.startsWith("/") && (this.state = n, this.cwd = r);
                  }
                }
                if (g.captureDenies) try {
                  const e = await Ft(y);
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
                }(y.pid, "SIGKILL")), x(!1);
              }, n));
            }), y.on("close", async () => {
              await x(!0);
            });
            const E = y.stdio[3],
              I = y.stdio[4];
            p && rr(y, t), nr(E, this.state), sr(I, e => {
              w += e;
            }), yield* a;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            Lr(n);
          }
        }
      }
      async function Gr(e) {
        const t = {
            ...process.env,
            ...Vt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-o", "extendedglob", "-ilc", `${Mr} builtin printf '${r}\\n'; dump_zsh_state`],
          s = Qt($r(), n, {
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
        const i = ar(ir(o, r), Pr, Ar) ?? `${process.cwd()}\n`,
          {
            cwd: a,
            rest: c
          } = or(i);
        return new jr(a, c);
      }
      function zr(e) {
        switch (e) {
          case Kt.Zsh:
          case Kt.ZshLight:
            return Y("zsh", []).cmd;
          case Kt.Bash:
            return Y("bash", []).cmd;
          case Kt.PowerShell:
            return Sr();
          default:
            return process.env.SHELL || "/bin/sh";
        }
      }
      function Wr(e) {
        try {
          return Y(e, []).cmd !== e;
        } catch (e) {
          return !1;
        }
      }
      function Hr() {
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
          if (Y(e, []).cmd === e) return e;
        } catch {}
        return "C:\\Program Files\\Git\\bin\\bash.exe";
      }
      function Kr(e) {
        if (e === Kt.ZshLight) return Kt.ZshLight;
        const t = e || process.env.SHELL || "",
          r = "win32" === process.platform,
          n = r && !e ? Hr() : void 0,
          s = void 0 !== n || /git.*bash\.exe$/i.test(t) || /program.*git.*bin.*bash\.exe$/i.test(t),
          o = !r || s;
        return t.includes("zsh") ? Kt.Zsh : t.includes("bash") && o ? Kt.Bash : t.includes("pwsh") || t.includes("powershell") ? Kt.PowerShell : n ? Kt.Bash : r && (Wr("pwsh") || Wr("powershell")) ? Kt.PowerShell : Wr("zsh") ? Kt.Zsh : Wr("bash") && o ? Kt.Bash : Wr("pwsh") || Wr("powershell") ? Kt.PowerShell : Kt.Naive;
      }
      function Vr(e, t) {
        let r = e;
        if (!e?.userTerminalHint) {
          const t = Hr();
          t && (r = {
            ...e,
            userTerminalHint: t
          });
        }
        const n = Kr(r?.userTerminalHint ?? ""),
          s = t?.initBashState ?? fr,
          o = t?.initPowerShellState ?? xr,
          i = t?.initZshState ?? Gr,
          a = t?.initZshLightState ?? Fr;
        switch (n) {
          case Kt.Zsh:
            return new wr(() => i(r));
          case Kt.Bash:
            return new wr(() => s(r));
          case Kt.PowerShell:
            return new wr(() => o());
          case Kt.ZshLight:
            return new wr(() => a(r));
          default:
            {
              const e = t?.getPowerShellExecutable ?? Sr;
              return Cr({
                env: r?.env,
                shell: "win32" === process.platform ? e() : void 0
              });
            }
        }
      }
      const Yr = {
        perUser: {
          type: "insecure_none"
        }
      };