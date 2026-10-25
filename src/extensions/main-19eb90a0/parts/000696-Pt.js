function Pt(e) {
        if (null !== kt) return kt;
        const t = e ?? (0, st.q6)();
        if (ht.info(t, "[isSandboxHelperSupported] Starting sandbox support check..."), !Tt(t)) {
          const e = bt?.message || "Binary check failed";
          return St = e, ht.info(t, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${e}`), kt = !1, kt;
        }
        if ("win32" === process.platform) return St = "Windows sandbox helper only provides network proxy, not filesystem isolation", ht.info(t, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)"), kt = !1, kt;
        if ("darwin" === process.platform) return St = null, ht.info(t, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`), kt = !0, kt;
        const {
          binaryPath: r,
          args: n,
          env: s
        } = Jt(t, process.cwd());
        try {
          const e = Date.now();
          (0, rt.D9)(Y.execFileSync, r, n, {
            stdio: ["ignore", "ignore", "pipe"],
            timeout: At,
            env: s,
            shell: !1
          });
          const o = Date.now() - e;
          return St = null, ht.info(t, `[isSandboxHelperSupported] Preflight succeeded in ${o}ms, sandbox supported!`), kt = !0, kt;
        } catch (e) {
          const r = e;
          return Rt(t, {
            message: r.message,
            status: r.status,
            stderrText: r.stderr?.toString?.() || ""
          });
        }
      }
      const At = 15e3;
      function Jt(e, t) {
        const r = {
            sandbox: xt(It({
              type: "workspace_readwrite"
            }), t)
          },
          n = String(wt());
        ht.info(e, `[sandboxPreflight] Running preflight with binary: ${n}`), ht.info(e, `[sandboxPreflight] CWD: ${t}`);
        const s = {
          ...process.env
        };
        vt(s);
        return {
          binaryPath: n,
          args: ["--policy", dt(JSON.stringify(r)), "--preflight-only", "--", "/bin/true"],
          env: s
        };
      }
      function Rt(e, t) {
        const {
          message: r,
          status: n,
          stderrText: s
        } = t;
        return ht.error(e, `[sandboxPreflight] Preflight failed: ${r}`), ht.error(e, `[sandboxPreflight] Exit status: ${n}`), s && ht.error(e, `[sandboxPreflight] Stderr: ${s}`), St = 2 === n ? `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${s || "none"}` : `Linux preflight failed: ${r || "unknown error"}. Exit status: ${n}. stderr: ${s || "none"}`, kt = !1, !1;
      }
      function Bt(e, t = [], r = {}, s) {
        const i = (0, st.q6)();
        if (r.env = n(r.env), !Tt(i)) throw new Error(`Sandbox binary not available: ${bt?.message || "binary not configured"}. Please build the binary or use 'insecure_none' policy.`);
        if ("insecure_none" === s.type) return (0, rt.D9)(Y.spawn, e, t, {
          ...r,
          windowsHide: !0
        });
        if ("workspace_readwrite" === s.type || "workspace_readonly" === s.type) return function (e, t, r, n) {
          if ("workspace_readwrite" !== n.type && "workspace_readonly" !== n.type) throw new Error("Expected workspace_readwrite or workspace_readonly policy");
          const s = String(r.cwd ?? process.cwd()),
            i = n.sandboxWorkspaceRoot ?? s;
          let a = e,
            c = t;
          if (r.shell) if ("win32" === process.platform) {
            a = "string" == typeof r.shell ? r.shell : "cmd.exe", c = ["/c", `${e} ${t.join(" ")}`];
          } else {
            a = "string" == typeof r.shell ? r.shell : "/bin/sh", c = ["-c", `${e} ${t.join(" ")}`];
          }
          const l = xt(It(n), i),
            u = Et(l);
          u && (l.additionalReadwritePaths = [...(l.additionalReadwritePaths ?? []), u]);
          const d = function (e) {
              if ("insecure_none" === e.type) return;
              const t = e.networkPolicy;
              if (void 0 === t) return;
              if (!Te(t)) return;
              const r = void 0 !== t.deny && t.deny.length > 0;
              return "allow" !== t.default || r ? {
                version: 1,
                ...t
              } : void 0;
            }(n),
            p = {
              sandbox: l
            };
          void 0 !== d && (p.networkPolicy = d);
          !1 === n.networkPolicyStrict && (p.networkPolicyStrict = !1);
          const m = ["--policy", dt(JSON.stringify(p)), "--", a, ...c],
            h = "linux" === process.platform ? o(process.env) : process.env,
            f = "linux" === process.platform && r.env ? o(r.env) : r.env,
            g = {
              ...h,
              ...f,
              CURSOR_SANDBOX: "native"
            };
          if (vt(g), u) {
            const e = Ct(u, g, n.enableSharedBuildCache);
            Object.assign(g, e), g.__CURSOR_SANDBOX_OWNED_ENV = Object.keys(e).join(" "), g.__CURSOR_SANDBOX_TEMP_RESTORE = Object.entries(e).map(([e, t]) => `builtin export ${e}='${t.replace(/'/g, "'\\''")}'`).join("; ");
          }
          const y = {
            cwd: r.cwd || s,
            env: g,
            stdio: r.stdio || ["pipe", "pipe", "pipe"],
            detached: r.detached,
            windowsHide: !0
          };
          try {
            const e = new Date(),
              t = (0, rt.D9)(Y.spawn, String(wt()), m, y);
            return pt && t.pid && function (e, t) {
              it.set(e, t);
            }(t, {
              startTime: e,
              pid: t.pid
            }), t;
          } catch (e) {
            throw new Error(`Failed to spawn sandboxed process: ${e}`);
          }
        }(e, t, r, s);
        throw new Error(`Unsupported sandbox policy: ${String(s)}`);
      }
      function Mt(e, t, r, n) {
        const s = {};
        for (const [t, r] of Object.entries(e)) {
          const e = t.startsWith("file://") ? qt(t) : t;
          s[e] = r;
          const n = Ot(e);
          n !== e && (s[n] = r);
        }
        return s;
      }
      function qt(e) {
        let t = e.replace(/^file:\/\//, "");
        return t = decodeURIComponent(t), t.length > 1 && t.endsWith("/") && (t = t.slice(0, -1)), t;
      }
      function Ot(e, t) {
        if ((0, Ne.$f)(e)) return e;
        try {
          return (t ?? v.realpathSync)(e);
        } catch {
          return e;
        }
      }
      class Dt extends Error {
        reason;
        constructor(e, t) {
          super(e), this.reason = t, this.name = "SandboxUnsupportedError";
        }
      }
      const Nt = "darwin" === process.platform;
      function Ut(e) {
        !function (e) {
          R();
          const {
            sandboxBinaryPath: t,
            workspaceReadEnabled: r
          } = e;
          gt || (gt = t), void 0 !== r && (yt = r);
        }(e);
      }
      function Ft(e, t = [], r = {}, s) {
        if (r.env = n(r.env), s.enableSharedBuildCache && (r = {
          ...r,
          env: {
            ...n(process.env),
            ...K(),
            ...r.env
          }
        }), "insecure_none" !== s.type) {
          if (Pt()) return Bt(e, t, r, s);
          const n = St;
          throw new Dt(`Sandbox policy '${s.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${n || "unknown"}`, n ?? void 0);
        }
        return function (e, t, r, n = {
          spawn: Y.spawn,
          spawnWorkload: rt.D9
        }) {
          return n.spawnWorkload(n.spawn, e, t, {
            ...r,
            windowsHide: !0
          });
        }(e, t, r);
      }
      function $t(e) {
        return Nt ? at(e) : Promise.resolve([]);
      }
      var Lt = r(98875),
        jt = r(91434),
        Gt = r(57075);
      const zt = {
        flushIntervalMs: 50,
        maxBufferedBytes: 262144
      };
      class Ht {
        writable;
        pending = [];
        pendingBytes = 0;
        flushTimeout;
        flushPromise;
        flushIntervalMs;
        maxBufferedBytes;
        constructor(e, t) {
          this.writable = e, this.flushIntervalMs = t?.flushIntervalMs ?? zt.flushIntervalMs, this.maxBufferedBytes = t?.maxBufferedBytes ?? zt.maxBufferedBytes;
        }
        async push(e, t) {
          0 !== t.length && (this.pending.push({
            type: e,
            data: t
          }), this.pendingBytes += t.length, this.pendingBytes >= this.maxBufferedBytes ? await this.flush() : this.scheduleFlush());
        }
        async flush() {
          if (this.clearFlushTimeout(), this.flushPromise) return await this.flushPromise, void (this.pendingBytes > 0 && (await this.flush()));
          if (0 === this.pendingBytes) return;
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
          void 0 === this.flushTimeout && (this.flushTimeout = setTimeout(() => {
            this.flushTimeout = void 0, this.flush();
          }, this.flushIntervalMs));
        }
        clearFlushTimeout() {
          void 0 !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = void 0);
        }
        async writeBufferedOutput(e) {
          for (const t of function (e) {
            if (0 === e.length) return [];
            const t = [];
            let r = e[0].type,
              n = [e[0].data];
            for (let s = 1; s < e.length; s++) {
              const o = e[s];
              o.type !== r ? (t.push({
                type: r,
                data: Buffer.concat(n)
              }), r = o.type, n = [o.data]) : n.push(o.data);
            }
            return t.push({
              type: r,
              data: Buffer.concat(n)
            }), t;
          }(e)) try {
            await this.writable.write(t);
          } catch {}
        }
      }
      function Wt(e) {
        const t = new Ne.Zv();
        if (!e.bufferOutputEvents) {
          const r = (t, r) => {
            e.writable.write({
              type: t,
              data: r
            }).catch(() => {});
          };
          return e.stdout?.on("data", e => {
            const n = t.note(e);
            void 0 !== n && n.length > 0 && r("stdout", n);
          }), e.stderr?.on("data", e => {
            r("stderr", e);
          }), {
            get stdoutBytes() {
              return t.bytes;
            },
            get stdoutPrefix() {
              return t.stdoutPrefix;
            },
            async waitForOutput() {},
            async releaseHeldStdout() {
              const e = t.takeHeld();
              void 0 !== e && e.length > 0 && r("stdout", e);
            },
            dropHeldStdout() {
              t.takeHeld();
            },
            async flush() {
              await this.releaseHeldStdout();
            }
          };
        }
        const r = new Ht(e.writable, e.outputLimiterOptions);
        let n;
        const s = Promise.all([Kt(e.stdout, r, t), Vt(e.stderr, "stderr", r)]).then(() => {}).catch(e => {
          n = e;
        });
        return {
          get stdoutBytes() {
            return t.bytes;
          },
          get stdoutPrefix() {
            return t.stdoutPrefix;
          },
          async waitForOutput() {
            if (await s, void 0 !== n) throw (e = n) instanceof Error ? e : new Error(String(e));
            var e;
          },
          async releaseHeldStdout() {
            const e = t.takeHeld();
            void 0 !== e && e.length > 0 && (await r.push("stdout", e));
          },
          dropHeldStdout() {
            t.takeHeld();
          },
          async flush() {
            await this.releaseHeldStdout(), await r.flush();
          }
        };
      }
      async function Kt(e, t, r) {
        if (e) for await (const n of e) {
          const e = r.note(n);
          void 0 !== e && e.length > 0 && (await t.push("stdout", e));
        }
      }
      async function Vt(e, t, r, n) {
        if (e) for await (const s of e) n?.(s), await r.push(t, s);
      }
      var Yt;
      !function (e) {
        e.Zsh = "zsh", e.ZshLight = "zsh-light", e.Bash = "bash", e.PowerShell = "powershell", e.Naive = "naive";
      }(Yt || (Yt = {}));
      const Zt = {
        TERM: "dumb",
        NO_COLOR: "1",
        FORCE_COLOR: "0",
        _ZO_DOCTOR: "0"
      };
      function Qt(e, t, r, n = {
        spawn: Y.spawn,
        killPid: process.kill.bind(process)
      }) {
        const s = e.pid;
        if (void 0 === s) return;
        const o = () => {
          try {
            e.kill(r);
          } catch {}
        };
        switch (t) {
          case "process_group":
            try {
              n.killPid(-s, r);
            } catch {
              o();
            }
            return;
          case "windows_tree":
            try {
              n.spawn("taskkill", ["/pid", String(s), "/t", "/f"], {
                stdio: "ignore",
                windowsHide: !0
              }).on("error", o);
            } catch {
              o();
            }
            return;
          case "single_process":
            return void o();
          default:
            throw new Error(`Unknown process tree kill mode: ${String(t)}`);
        }
      }
      function Xt(e, t = [], r = {}, n, s) {
        const o = Ft(e, t, {
          ...r,
          env: J(r.env ?? process.env)
        }, n);
        if (s) {
          const e = function (e) {
              return "win32" === e.platform ? "windows_tree" : e.detached ? "process_group" : "single_process";
            }({
              platform: process.platform,
              detached: !0 === r.detached
            }),
            t = () => {
              if (!o.pid) return;
              Qt(o, e, "SIGTERM");
              const t = setTimeout(() => {
                !o.killed && o.pid && Qt(o, e, "SIGKILL");
              }, 1e3);
              "process_group" !== e && o.once("exit", () => {
                clearTimeout(t);
              });
            };
          s.aborted ? t() : (s.addEventListener("abort", t, {
            once: !0
          }), o.once("exit", () => {
            s.removeEventListener("abort", t);
          }));
        }
        return o;
      }
      function er(e) {
        e?.on("error", () => {});
      }
      const tr = "IFS= builtin read -r -d '' __cursor_command <&5 2>/dev/null || { builtin printf '%s\\n' 'The command did not run: a shell startup file ($BASH_ENV or .zshenv) closed or replaced file descriptor 5, which carries the command. Run it again; this shell now passes commands as arguments.' >&2; builtin exit 126; }; exec 5<&-; builtin set -- \"$__cursor_command\"; builtin unset __cursor_command; ";
      function rr(e, t) {
        return 126 === e && "" === t;
      }
      function nr() {
        return "win32" !== process.platform;
      }
      function sr(e, t) {
        const r = e.stdio.at(5);
        r instanceof Gt.Writable && (er(r), r.end(`${t}\0`));
      }
      function or(e, t) {
        e && (er(e), e.write(t), e.end());
      }
      function ir(e, t) {
        e && (er(e), e.on("data", e => {
          t(e.toString());
        }));
      }
      function ar(e) {
        const t = e.indexOf("\n");
        return {
          cwd: e.substring(0, t),
          rest: e.substring(t)
        };
      }
      function cr(e, t) {
        const r = `${t}\n`,
          n = e.indexOf(r);
        return n >= 0 ? e.slice(n + r.length) : e;
      }
      function lr(e, t, r) {
        const n = `${t}\n`;
        if (!e.startsWith(n)) return;
        const s = e.indexOf(`\n${r}\n`, n.length - 1);
        return s < 0 ? void 0 : e.slice(n.length, s + 1);
      }
      const ur = "__CURSOR_BASH_STATE_START__",
        dr = "__CURSOR_BASH_STATE_END__";
      var pr = function (e, t, r) {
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
        mr = function (e) {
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
      function hr(e) {
        if ("win32" === process.platform) {
          const t = /git.*bash/i;
          if (e && t.test(e)) return e;
          const r = x("bash", [], t).cmd;
          return t.test(r) ? r : null;
        }
        const t = process.env.SHELL;
        if (t?.includes("bash")) return t;
        return x("bash", []).cmd;
      }
      function fr(e) {
        if ("win32" !== process.platform) return e;
        const t = w.normalize(e),
          r = t[0]?.toLowerCase();
        if (r && ":" === t[1] && t[2] === w.sep) {
          return `/${r}${t.slice(2).replace(/\\/g, "/")}`;
        }
        return t.replace(/\\/g, "/");
      }
      class gr {
        cwd;
        state;
        userTerminalHint;
        useFileStateTransport;
        commandPipeUnreadable;
        constructor(e, t, r, n = !1, s = !1) {
          this.cwd = e, this.state = t, this.userTerminalHint = r, this.useFileStateTransport = n, this.commandPipeUnreadable = s;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(e) {
          return new gr(e ?? this.cwd, this.state, this.userTerminalHint, this.useFileStateTransport, this.commandPipeUnreadable);
        }
        resetSessionCwdAfterHopCdFailure(e) {
          const {
            cwd: t,
            sandboxWorkspaceRoot: r
          } = e;
          w.resolve(t) === w.resolve(this.cwd) && (this.cwd = void 0 === r || w.resolve(r) === w.resolve(t) || (0, Ne.A)(r) ? (0, Ne.D1)() : r);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = pr(n, (0, Lt.VI)(e.withName("BashState.execute")), !1),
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
              d = this.useFileStateTransport,
              p = !d && !this.commandPipeUnreadable;
            let m, h, f;
            if (d) {
              m = await (0, V.mkdtemp)(w.join(U.tmpdir(), "cursor-bash-state-"));
              w.basename(m);
              h = w.join(m, "state-in"), f = w.join(m, "state-out"), await (0, V.writeFile)(h, this.state, "utf8"), await (0, V.writeFile)(f, "", "utf8").catch(() => {});
              const e = fr(h),
                t = fr(f);
              c.CURSOR_STATE_INPUT_FILE = e, c.CURSOR_STATE_OUTPUT_FILE = t;
            }
            const g = ["-O", "extglob", "-c", (p ? tr : "") + `${d ? 'snap=$(command cat "$CURSOR_STATE_INPUT_FILE")' : "snap=$(command cat <&3)"} && builtin shopt -s extglob && builtin eval -- "$snap"; { builtin set +u 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + W + `builtin export PWD="$(builtin pwd)"; builtin shopt -s expand_aliases 2>/dev/null; ${u}${l}; }; ` + `COMMAND_EXIT_CODE=$?; ${d ? 'mkdir -p "$(dirname "$CURSOR_STATE_OUTPUT_FILE")" 2>/dev/null; dump_bash_state > "$CURSOR_STATE_OUTPUT_FILE"' : "dump_bash_state >&4"}; builtin exit $COMMAND_EXIT_CODE`, "--", ...(p ? [] : [t])],
              y = hr(this.userTerminalHint);
            if (!y) throw new Error("Can't find Bash");
            const v = r?.sandboxWorkspaceRoot ?? a,
              _ = (await Ze(v, r?.sandboxPolicy)).policy,
              b = "insecure_none" !== _.type ? {
                ..._,
                sandboxWorkspaceRoot: v
              } : _;
            let S = "";
            const k = async () => {
                if (d) {
                  if (!f) return void (S = this.state);
                  try {
                    S = await (0, V.readFile)(f, "utf8");
                  } catch (e) {
                    console.warn("[shell-exec] Failed to read bash state file", e), S = this.state;
                  }
                }
              },
              I = async () => {
                if (m) try {
                  await (0, V.rm)(m, {
                    recursive: !0,
                    force: !0
                  });
                } catch {}
              };
            let x;
            (0, Ne.$Y)(a) && (0, Lt.HF)(s.ctx, Ne.yo);
            try {
              x = Xt(y, g, {
                env: c,
                stdio: [o ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", p ? "pipe" : "ignore"],
                cwd: a,
                detached: !0
              }, b, r?.signal);
            } catch (e) {
              throw await I(), e;
            }
            x.on("spawn", async () => {
              try {
                await i.write({
                  type: "stdin_ready",
                  stdin: x.stdin ?? void 0,
                  pid: x.pid
                });
              } catch (e) {}
            });
            const E = Wt({
              stdout: x.stdout,
              stderr: x.stderr,
              writable: i,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            x.on("error", async e => {
              if ((0, Ne.fK)(e, a)) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: a,
                  sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
                }), (0, Lt.HF)(s.ctx, Ne.Gq);
                const e = (0, Ne.iA)(a);
                console.warn(`[shell-exec] working directory is not accessible (${e.cwdKind}:${e.cwdHash})`);
              }
              await I(), i.throw(e);
            });
            let C = null,
              T = null,
              P = null,
              A = !1;
            const J = async e => {
              if (A) return;
              if (A = !0, P && (clearTimeout(P), P = null), (0, Lt.HF)(s.ctx, "exit"), e) try {
                await E.waitForOutput();
              } catch (e) {
                return await I(), void i.throw(e instanceof Error ? e : new Error(String(e)));
              }
              const t = (0, Ne.wz)({
                exitCode: C,
                stdoutBytes: E.stdoutBytes,
                stdoutPrefix: E.stdoutPrefix,
                cwd: a
              }) && "" === S;
              if (t && E.dropHeldStdout(), await E.flush(), p && rr(C, S) && (this.commandPipeUnreadable = !0), t) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: a,
                  sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
                }), await I(), (0, Lt.HF)(s.ctx, Ne.Gq);
                const e = (0, Ne.iA)(a);
                return console.warn(`[shell-exec] working directory is not accessible (${e.cwdKind}:${e.cwdHash})`), void i.throw((0, Ne.Vn)(a));
              }
              if (!r?.signal?.aborted) {
                await k();
                const e = `${ur}\n`,
                  t = `${dr}\n`;
                if (S.startsWith(e) && S.endsWith(t)) {
                  let t = S.slice(e.length);
                  t = t.slice(0, -26);
                  const {
                    cwd: r,
                    rest: n
                  } = ar(t);
                  this.state = n, "win32" !== process.platform && r?.startsWith("/") && (this.cwd = r);
                }
              }
              if (b.captureDenies) try {
                const e = await $t(x);
                e && e.length > 0 && (await i.write({
                  type: "sandbox_denies",
                  events: e
                }));
              } catch {}
              try {
                await i.write({
                  type: "exit",
                  code: C,
                  signal: T ?? void 0,
                  data: "",
                  aborted: r?.signal?.aborted ?? !1
                }), i.close();
              } catch {
                i.close();
              }
              await I();
            };
            x.on("exit", (e, t) => {
              C = e, T = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (P = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), J(!1);
              }, n));
            }), x.on("close", async () => {
              await J(!0);
            });
            const R = x.stdio[3],
              B = x.stdio[4];
            p && sr(x, t), d || (or(R, this.state), ir(B, e => {
              S += e;
            })), yield* i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            mr(n);
          }
        }
      }
      async function yr(e) {
        const t = {
            ...process.env,
            ...Zt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-O", "extglob", "-ilc", `#!/usr/bin/env bash\n\n# Usage:\n#   source dump_bash_state.bash\n#   dump_bash_state OUTPUT_FILE\n# Or execute directly (captures a subshell's state):\n#   ./dump_bash_state.bash OUTPUT_FILE\n\ndump_bash_state() {\n  set -euo pipefail\n\n  # Require base64 for safe encoding of emitted sections\n  if ! command -v base64 >/dev/null 2>&1; then\n    echo "Error: base64 command is required" >&2\n    return 1\n  fi\n\n  # Helper to log timing, only if DUMP_BASH_STATE_TIMING is set\n  if [[ -n "\${DUMP_BASH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    if [[ "\${BASH_VERSION%%.*}" -ge 5 ]]; then\n      # Use EPOCHREALTIME if available (bash 5+)\n      local start_time=\${EPOCHREALTIME}\n      local step_start=\${EPOCHREALTIME}\n      _log_timing() {\n        local step_name="$1"\n        local now=\${EPOCHREALTIME}\n        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")\n        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")\n        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n        step_start=$now\n      }\n    else\n      # Fallback for older bash versions\n      local start_time=$(command date +%s.%N)\n      local step_start=$(command date +%s.%N)\n      _log_timing() {\n        local step_name="$1"\n        local now=$(command date +%s.%N)\n        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")\n        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")\n        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n        step_start=$now\n      }\n    fi\n  else\n    _log_timing() { :; }\n  fi\n\n  # Helper to append a line to output file\n  _emit() {\n    builtin printf '%s\n' "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'builtin eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  # Aliases replay after the functions, so a user function named alias would run in place of\n  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span\n  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a\n  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.\n  _builtin_alias_lines() {\n    [[ -n "$1" ]] || return 0\n    builtin printf '%s\n' "$1" | LC_ALL=C command awk -v sq="'" '\n      !q && /^alias / { $0 = "builtin " $0 }\n      {\n        print\n        for (i = 1; i <= length($0); i++) {\n          c = substr($0, i, 1)\n          if (q == 1) { if (c == sq) q = 0 }\n          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }\n          else if (c == "\\\\") i++\n          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }\n          else if (c == sq) q = 1\n        }\n      }' 2>/dev/null ||\n      builtin printf '%s\n' "$1"\n  }\n\n  # Start fresh\n  _log_timing "file_init"\n\n  # Emit start marker at the very beginning of the output\n  _emit "__CURSOR_BASH_STATE_START__"\n\n  # Working directory\n  _emit "$PWD"\n  _log_timing "working_dir"\n\n  # The shell starts in POSIX mode when it inherits POSIXLY_CORRECT. POSIX_MODE_B64\n  # turns it back on after the functions if the session had it on.\n  _emit "builtin set +o posix; builtin unset POSIXLY_CORRECT"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (export statements)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  local env_vars\n  env_vars=$(builtin export -p 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command grep -vE '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT(=|$)' || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "environment"\n\n  # POSIX shell options (replayable as set +/-o lines). Exclude the errexit/nounset/\n  # pipefail this function force-enables above, so they are not baked into the restored\n  # snapshot and leaked onto every subsequent command (a stray pipefail makes a\n  # successful 'cmd | head' report exit 141).\n  local posix_opts\n  posix_opts=$(builtin shopt -po 2>/dev/null | command grep -vE '^set [-+]o (errexit|nounset|pipefail|posix)$' || true)\n  _emit_encoded "$posix_opts" "POSIX_OPTS_B64"\n  _log_timing "posix_options"\n\n  # Bash shopt options (replayable as shopt -s/-u lines)\n  local bash_opts\n  bash_opts=$(builtin shopt -p 2>/dev/null || true)\n  _emit_encoded "$bash_opts" "BASH_OPTS_B64"\n  _log_timing "bash_options"\n\n  # Functions: capture all functions\n  local all_functions\n  all_functions=$(builtin declare -f 2>/dev/null || true)\n  _emit_encoded "$all_functions" "FUNCTIONS_B64"\n  _log_timing "functions"\n\n  # Aliases\n  local aliases\n  aliases=$(_builtin_alias_lines "$(builtin alias -p 2>/dev/null || true)" || true)\n  _emit_encoded "$aliases" "ALIASES_B64"\n  _log_timing "aliases"\n\n  # POSIX mode makes a function name that is not a POSIX identifier, such as my-fn, a\n  # fatal error, so it is replayed after the functions. Turning it on resets shopt\n  # options such as inherit_errexit, so the shopt state is replayed again after it.\n  local posix_mode=""\n  if builtin shopt -qo posix; then\n    posix_mode=$(builtin printf 'builtin set -o posix\n'; builtin export -p | command grep -E '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT=' || true; command sed 's/^shopt /builtin shopt /' <<<"$bash_opts")\n  fi\n  _emit_encoded "$posix_mode" "POSIX_MODE_B64"\n  _log_timing "posix_mode"\n\n  # Done\n  _emit "# end of bash state dump"\n  _emit "__CURSOR_BASH_STATE_END__"\n  _log_timing "finalize"\n}\n builtin printf '${r}\\n'; dump_bash_state`],
          s = hr(e?.userTerminalHint);
        if (!s) throw new Error("Can't find Bash");
        const o = Xt(s, n, {
          env: t,
          detached: !0,
          stdio: ["ignore", "pipe", "pipe"]
        }, {
          type: "insecure_none"
        }, e?.signal);
        let i = "";
        o.stdout?.on("data", e => {
          i += e.toString();
        }), o.on("error", e => {
          console.warn(`[shell-exec] bash state init spawn failed; falling back to empty state: ${e instanceof Error ? e.message : String(e)}`);
        }), await new Promise(e => {
          o.on("close", () => {
            e(void 0);
          });
        });
        const a = lr(cr(i, r), ur, dr) ?? `${process.cwd()}\n`,
          {
            cwd: c,
            rest: l
          } = ar(a),
          u = "win32" === process.platform,
          d = "win32" === process.platform ? process.cwd() : c;
        return new gr(d, l, e?.userTerminalHint, u);
      }