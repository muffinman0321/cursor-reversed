function Tt(e) {
        if (null !== bt) return bt;
        const t = e ?? (0, rt.q6)();
        if (pt.info(t, "[isSandboxHelperSupported] Starting sandbox support check..."), !It(t)) {
          const e = vt?.message || "Binary check failed";
          return _t = e, pt.info(t, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${e}`), bt = !1, bt;
        }
        if ("win32" === process.platform) return _t = "Windows sandbox helper only provides network proxy, not filesystem isolation", pt.info(t, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)"), bt = !1, bt;
        if ("darwin" === process.platform) return _t = null, pt.info(t, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`), bt = !0, bt;
        const {
          binaryPath: r,
          args: n,
          env: s
        } = Pt(t, process.cwd());
        try {
          const e = Date.now();
          (0, et.D9)($.execFileSync, r, n, {
            stdio: ["ignore", "ignore", "pipe"],
            timeout: Ct,
            env: s,
            shell: !1
          });
          const o = Date.now() - e;
          return _t = null, pt.info(t, `[isSandboxHelperSupported] Preflight succeeded in ${o}ms, sandbox supported!`), bt = !0, bt;
        } catch (e) {
          const r = e;
          return At(t, {
            message: r.message,
            status: r.status,
            stderrText: r.stderr?.toString?.() || ""
          });
        }
      }
      const Ct = 15e3;
      function Pt(e, t) {
        const r = {
            sandbox: kt(St({
              type: "workspace_readwrite"
            }), t)
          },
          n = String(gt());
        pt.info(e, `[sandboxPreflight] Running preflight with binary: ${n}`), pt.info(e, `[sandboxPreflight] CWD: ${t}`);
        const s = {
          ...process.env
        };
        yt(s);
        return {
          binaryPath: n,
          args: ["--policy", lt(JSON.stringify(r)), "--preflight-only", "--", "/bin/true"],
          env: s
        };
      }
      function At(e, t) {
        const {
          message: r,
          status: n,
          stderrText: s
        } = t;
        return pt.error(e, `[sandboxPreflight] Preflight failed: ${r}`), pt.error(e, `[sandboxPreflight] Exit status: ${n}`), s && pt.error(e, `[sandboxPreflight] Stderr: ${s}`), _t = 2 === n ? `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${s || "none"}` : `Linux preflight failed: ${r || "unknown error"}. Exit status: ${n}. stderr: ${s || "none"}`, bt = !1, !1;
      }
      function Rt(e, t = [], r = {}, s) {
        const i = (0, rt.q6)();
        if (r.env = n(r.env), !It(i)) throw new Error(`Sandbox binary not available: ${vt?.message || "binary not configured"}. Please build the binary or use 'insecure_none' policy.`);
        if ("insecure_none" === s.type) return (0, et.D9)($.spawn, e, t, {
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
          const l = kt(St(n), i),
            u = xt(l);
          u && (l.additionalReadwritePaths = [...(l.additionalReadwritePaths ?? []), u]);
          const d = function (e) {
              if ("insecure_none" === e.type) return;
              const t = e.networkPolicy;
              if (void 0 === t) return;
              if (!Ie(t)) return;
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
          const m = ["--policy", lt(JSON.stringify(p)), "--", a, ...c],
            h = "linux" === process.platform ? o(process.env) : process.env,
            f = "linux" === process.platform && r.env ? o(r.env) : r.env,
            g = {
              ...h,
              ...f,
              CURSOR_SANDBOX: "native"
            };
          if (yt(g), u) {
            const e = Et(u, g, n.enableSharedBuildCache);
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
              t = (0, et.D9)($.spawn, String(gt()), m, y);
            return ut && t.pid && function (e, t) {
              st.set(e, t);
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
          const e = t.startsWith("file://") ? Jt(t) : t;
          s[e] = r;
          const n = Ot(e);
          n !== e && (s[n] = r);
        }
        return s;
      }
      function Jt(e) {
        let t = e.replace(/^file:\/\//, "");
        return t = decodeURIComponent(t), t.length > 1 && t.endsWith("/") && (t = t.slice(0, -1)), t;
      }
      function Ot(e, t) {
        if ((0, De.$f)(e)) return e;
        try {
          return (t ?? A.realpathSync)(e);
        } catch {
          return e;
        }
      }
      class Bt extends Error {
        reason;
        constructor(e, t) {
          super(e), this.reason = t, this.name = "SandboxUnsupportedError";
        }
      }
      const Dt = "darwin" === process.platform;
      function qt(e) {
        !function (e) {
          x();
          const {
            sandboxBinaryPath: t,
            workspaceReadEnabled: r
          } = e;
          ht || (ht = t), void 0 !== r && (ft = r);
        }(e);
      }
      function Nt(e, t = [], r = {}, s) {
        if (r.env = n(r.env), s.enableSharedBuildCache && (r = {
          ...r,
          env: {
            ...n(process.env),
            ...U(),
            ...r.env
          }
        }), "insecure_none" !== s.type) {
          if (Tt()) return Rt(e, t, r, s);
          const n = _t;
          throw new Bt(`Sandbox policy '${s.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${n || "unknown"}`, n ?? void 0);
        }
        return function (e, t, r, n = {
          spawn: $.spawn,
          spawnWorkload: et.D9
        }) {
          return n.spawnWorkload(n.spawn, e, t, {
            ...r,
            windowsHide: !0
          });
        }(e, t, r);
      }
      function Ft(e) {
        return Dt ? ot(e) : Promise.resolve([]);
      }
      var Ut = r(98875),
        Lt = r(91434),
        $t = r(57075);
      const jt = {
        flushIntervalMs: 50,
        maxBufferedBytes: 262144
      };
      class Gt {
        writable;
        pending = [];
        pendingBytes = 0;
        flushTimeout;
        flushPromise;
        flushIntervalMs;
        maxBufferedBytes;
        constructor(e, t) {
          this.writable = e, this.flushIntervalMs = t?.flushIntervalMs ?? jt.flushIntervalMs, this.maxBufferedBytes = t?.maxBufferedBytes ?? jt.maxBufferedBytes;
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
      function zt(e) {
        const t = new De.Zv();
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
        const r = new Gt(e.writable, e.outputLimiterOptions);
        let n;
        const s = Promise.all([Wt(e.stdout, r, t), Ht(e.stderr, "stderr", r)]).then(() => {}).catch(e => {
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
      async function Wt(e, t, r) {
        if (e) for await (const n of e) {
          const e = r.note(n);
          void 0 !== e && e.length > 0 && (await t.push("stdout", e));
        }
      }
      async function Ht(e, t, r, n) {
        if (e) for await (const s of e) n?.(s), await r.push(t, s);
      }
      var Kt;
      !function (e) {
        e.Zsh = "zsh", e.ZshLight = "zsh-light", e.Bash = "bash", e.PowerShell = "powershell", e.Naive = "naive";
      }(Kt || (Kt = {}));
      const Vt = {
        TERM: "dumb",
        NO_COLOR: "1",
        FORCE_COLOR: "0",
        _ZO_DOCTOR: "0"
      };
      function Yt(e, t, r, n = {
        spawn: $.spawn,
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
      function Qt(e, t = [], r = {}, n, s) {
        const o = Nt(e, t, {
          ...r,
          env: k(r.env ?? process.env)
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
              Yt(o, e, "SIGTERM");
              const t = setTimeout(() => {
                !o.killed && o.pid && Yt(o, e, "SIGKILL");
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
      function Xt(e) {
        e?.on("error", () => {});
      }
      const Zt = "IFS= builtin read -r -d '' __cursor_command <&5 2>/dev/null || { builtin printf '%s\\n' 'The command did not run: a shell startup file ($BASH_ENV or .zshenv) closed or replaced file descriptor 5, which carries the command. Run it again; this shell now passes commands as arguments.' >&2; builtin exit 126; }; exec 5<&-; builtin set -- \"$__cursor_command\"; builtin unset __cursor_command; ";
      function er(e, t) {
        return 126 === e && "" === t;
      }
      function tr() {
        return "win32" !== process.platform;
      }
      function rr(e, t) {
        const r = e.stdio.at(5);
        r instanceof $t.Writable && (Xt(r), r.end(`${t}\0`));
      }
      function nr(e, t) {
        e && (Xt(e), e.write(t), e.end());
      }
      function sr(e, t) {
        e && (Xt(e), e.on("data", e => {
          t(e.toString());
        }));
      }
      function or(e) {
        const t = e.indexOf("\n");
        return {
          cwd: e.substring(0, t),
          rest: e.substring(t)
        };
      }
      function ir(e, t) {
        const r = `${t}\n`,
          n = e.indexOf(r);
        return n >= 0 ? e.slice(n + r.length) : e;
      }
      function ar(e, t, r) {
        const n = `${t}\n`;
        if (!e.startsWith(n)) return;
        const s = e.indexOf(`\n${r}\n`, n.length - 1);
        return s < 0 ? void 0 : e.slice(n.length, s + 1);
      }
      const cr = "__CURSOR_BASH_STATE_START__",
        lr = "__CURSOR_BASH_STATE_END__";
      var ur = function (e, t, r) {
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
        dr = function (e) {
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
      function pr(e) {
        if ("win32" === process.platform) {
          const t = /git.*bash/i;
          if (e && t.test(e)) return e;
          const r = Y("bash", [], t).cmd;
          return t.test(r) ? r : null;
        }
        const t = process.env.SHELL;
        if (t?.includes("bash")) return t;
        return Y("bash", []).cmd;
      }
      function mr(e) {
        if ("win32" !== process.platform) return e;
        const t = w.normalize(e),
          r = t[0]?.toLowerCase();
        if (r && ":" === t[1] && t[2] === w.sep) {
          return `/${r}${t.slice(2).replace(/\\/g, "/")}`;
        }
        return t.replace(/\\/g, "/");
      }
      class hr {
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
          return new hr(e ?? this.cwd, this.state, this.userTerminalHint, this.useFileStateTransport, this.commandPipeUnreadable);
        }
        resetSessionCwdAfterHopCdFailure(e) {
          const {
            cwd: t,
            sandboxWorkspaceRoot: r
          } = e;
          w.resolve(t) === w.resolve(this.cwd) && (this.cwd = void 0 === r || w.resolve(r) === w.resolve(t) || (0, De.A)(r) ? (0, De.D1)() : r);
        }
        async *execute(e, t, r) {
          const n = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const s = ur(n, (0, Ut.VI)(e.withName("BashState.execute")), !1),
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
              d = this.useFileStateTransport,
              p = !d && !this.commandPipeUnreadable;
            let m, h, f;
            if (d) {
              m = await (0, L.mkdtemp)(w.join(R.tmpdir(), "cursor-bash-state-"));
              w.basename(m);
              h = w.join(m, "state-in"), f = w.join(m, "state-out"), await (0, L.writeFile)(h, this.state, "utf8"), await (0, L.writeFile)(f, "", "utf8").catch(() => {});
              const e = mr(h),
                t = mr(f);
              c.CURSOR_STATE_INPUT_FILE = e, c.CURSOR_STATE_OUTPUT_FILE = t;
            }
            const g = ["-O", "extglob", "-c", (p ? Zt : "") + `${d ? 'snap=$(command cat "$CURSOR_STATE_INPUT_FILE")' : "snap=$(command cat <&3)"} && builtin shopt -s extglob && builtin eval -- "$snap"; { builtin set +u 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + F + `builtin export PWD="$(builtin pwd)"; builtin shopt -s expand_aliases 2>/dev/null; ${u}${l}; }; ` + `COMMAND_EXIT_CODE=$?; ${d ? 'mkdir -p "$(dirname "$CURSOR_STATE_OUTPUT_FILE")" 2>/dev/null; dump_bash_state > "$CURSOR_STATE_OUTPUT_FILE"' : "dump_bash_state >&4"}; builtin exit $COMMAND_EXIT_CODE`, "--", ...(p ? [] : [t])],
              y = pr(this.userTerminalHint);
            if (!y) throw new Error("Can't find Bash");
            const v = r?.sandboxWorkspaceRoot ?? a,
              _ = (await Ve(v, r?.sandboxPolicy)).policy,
              b = "insecure_none" !== _.type ? {
                ..._,
                sandboxWorkspaceRoot: v
              } : _;
            let S = "";
            const k = async () => {
                if (d) {
                  if (!f) return void (S = this.state);
                  try {
                    S = await (0, L.readFile)(f, "utf8");
                  } catch (e) {
                    console.warn("[shell-exec] Failed to read bash state file", e), S = this.state;
                  }
                }
              },
              x = async () => {
                if (m) try {
                  await (0, L.rm)(m, {
                    recursive: !0,
                    force: !0
                  });
                } catch {}
              };
            let E;
            (0, De.$Y)(a) && (0, Ut.HF)(s.ctx, De.yo);
            try {
              E = Qt(y, g, {
                env: c,
                stdio: [o ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", p ? "pipe" : "ignore"],
                cwd: a,
                detached: !0
              }, b, r?.signal);
            } catch (e) {
              throw await x(), e;
            }
            E.on("spawn", async () => {
              try {
                await i.write({
                  type: "stdin_ready",
                  stdin: E.stdin ?? void 0,
                  pid: E.pid
                });
              } catch (e) {}
            });
            const I = zt({
              stdout: E.stdout,
              stderr: E.stderr,
              writable: i,
              bufferOutputEvents: r?.bufferOutputEvents,
              outputLimiterOptions: r?.outputLimiterOptions
            });
            E.on("error", async e => {
              if ((0, De.fK)(e, a)) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: a,
                  sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
                }), (0, Ut.HF)(s.ctx, De.Gq);
                const e = (0, De.iA)(a);
                console.warn(`[shell-exec] working directory is not accessible (${e.cwdKind}:${e.cwdHash})`);
              }
              await x(), i.throw(e);
            });
            let C = null,
              P = null,
              A = null,
              M = !1;
            const J = async e => {
              if (M) return;
              if (M = !0, A && (clearTimeout(A), A = null), (0, Ut.HF)(s.ctx, "exit"), e) try {
                await I.waitForOutput();
              } catch (e) {
                return await x(), void i.throw(e instanceof Error ? e : new Error(String(e)));
              }
              const t = (0, De.wz)({
                exitCode: C,
                stdoutBytes: I.stdoutBytes,
                stdoutPrefix: I.stdoutPrefix,
                cwd: a
              }) && "" === S;
              if (t && I.dropHeldStdout(), await I.flush(), p && er(C, S) && (this.commandPipeUnreadable = !0), t) {
                this.resetSessionCwdAfterHopCdFailure({
                  cwd: a,
                  sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
                }), await x(), (0, Ut.HF)(s.ctx, De.Gq);
                const e = (0, De.iA)(a);
                return console.warn(`[shell-exec] working directory is not accessible (${e.cwdKind}:${e.cwdHash})`), void i.throw((0, De.Vn)(a));
              }
              if (!r?.signal?.aborted) {
                await k();
                const e = `${cr}\n`,
                  t = `${lr}\n`;
                if (S.startsWith(e) && S.endsWith(t)) {
                  let t = S.slice(e.length);
                  t = t.slice(0, -26);
                  const {
                    cwd: r,
                    rest: n
                  } = or(t);
                  this.state = n, "win32" !== process.platform && r?.startsWith("/") && (this.cwd = r);
                }
              }
              if (b.captureDenies) try {
                const e = await Ft(E);
                e && e.length > 0 && (await i.write({
                  type: "sandbox_denies",
                  events: e
                }));
              } catch {}
              try {
                await i.write({
                  type: "exit",
                  code: C,
                  signal: P ?? void 0,
                  data: "",
                  aborted: r?.signal?.aborted ?? !1
                }), i.close();
              } catch {
                i.close();
              }
              await x();
            };
            E.on("exit", (e, t) => {
              C = e, P = t;
              const n = r?.closeTimeout ?? 5e3;
              n > 0 && (A = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${n}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), J(!1);
              }, n));
            }), E.on("close", async () => {
              await J(!0);
            });
            const O = E.stdio[3],
              B = E.stdio[4];
            p && rr(E, t), d || (nr(O, this.state), sr(B, e => {
              S += e;
            })), yield* i;
          } catch (e) {
            n.error = e, n.hasError = !0;
          } finally {
            dr(n);
          }
        }
      }
      async function fr(e) {
        const t = {
            ...process.env,
            ...Vt,
            ...e?.env
          },
          r = "__CURSOR_STATE_MARKER__",
          n = ["-O", "extglob", "-ilc", `#!/usr/bin/env bash\n\n# Usage:\n#   source dump_bash_state.bash\n#   dump_bash_state OUTPUT_FILE\n# Or execute directly (captures a subshell's state):\n#   ./dump_bash_state.bash OUTPUT_FILE\n\ndump_bash_state() {\n  set -euo pipefail\n\n  # Require base64 for safe encoding of emitted sections\n  if ! command -v base64 >/dev/null 2>&1; then\n    echo "Error: base64 command is required" >&2\n    return 1\n  fi\n\n  # Helper to log timing, only if DUMP_BASH_STATE_TIMING is set\n  if [[ -n "\${DUMP_BASH_STATE_TIMING:-}" ]]; then\n    # Timing setup\n    if [[ "\${BASH_VERSION%%.*}" -ge 5 ]]; then\n      # Use EPOCHREALTIME if available (bash 5+)\n      local start_time=\${EPOCHREALTIME}\n      local step_start=\${EPOCHREALTIME}\n      _log_timing() {\n        local step_name="$1"\n        local now=\${EPOCHREALTIME}\n        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")\n        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")\n        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n        step_start=$now\n      }\n    else\n      # Fallback for older bash versions\n      local start_time=$(command date +%s.%N)\n      local step_start=$(command date +%s.%N)\n      _log_timing() {\n        local step_name="$1"\n        local now=$(command date +%s.%N)\n        local step_duration=$(command awk "BEGIN {printf "%.3f", $now - $step_start}")\n        local total_duration=$(command awk "BEGIN {printf "%.3f", $now - $start_time}")\n        builtin printf "[TIMING] %-20s: %6.3fs (total: %6.3fs)\n" "$step_name" "$step_duration" "$total_duration" >&2\n        step_start=$now\n      }\n    fi\n  else\n    _log_timing() { :; }\n  fi\n\n  # Helper to append a line to output file\n  _emit() {\n    builtin printf '%s\n' "$1"\n  }\n\n  # Helper to safely encode and emit unsafe values\n  _emit_encoded() {\n    local content="$1"\n    local var_name="$2"\n    if [[ -n "$content" ]]; then\n      # Builtin printf, not a here-document: no argument length limit, and no temp file\n      builtin printf 'cursor_snap_%s=$(builtin printf %%s '"'"'%s'"'"' | command base64 -d)\n' "$var_name" "$(command base64 <<<"$content" | command tr -d '\n')"\n      builtin printf 'builtin eval "$cursor_snap_%s"\n' "$var_name"\n    fi\n  }\n\n  # Aliases replay after the functions, so a user function named alias would run in place of\n  # each alias line. Only a line that starts an alias gets builtin: a quoted value can span\n  # lines, and a continuation line can start with "alias ". awk reads bytes under LC_ALL=C, so a\n  # value that is not valid UTF-8 does not make it warn. Without awk the lines stay as they are.\n  _builtin_alias_lines() {\n    [[ -n "$1" ]] || return 0\n    builtin printf '%s\n' "$1" | LC_ALL=C command awk -v sq="'" '\n      !q && /^alias / { $0 = "builtin " $0 }\n      {\n        print\n        for (i = 1; i <= length($0); i++) {\n          c = substr($0, i, 1)\n          if (q == 1) { if (c == sq) q = 0 }\n          else if (q == 2) { if (c == "\\\\") i++; else if (c == sq) q = 0 }\n          else if (c == "\\\\") i++\n          else if (c == "$" && substr($0, i + 1, 1) == sq) { q = 2; i++ }\n          else if (c == sq) q = 1\n        }\n      }' 2>/dev/null ||\n      builtin printf '%s\n' "$1"\n  }\n\n  # Start fresh\n  _log_timing "file_init"\n\n  # Emit start marker at the very beginning of the output\n  _emit "__CURSOR_BASH_STATE_START__"\n\n  # Working directory\n  _emit "$PWD"\n  _log_timing "working_dir"\n\n  # The shell starts in POSIX mode when it inherits POSIXLY_CORRECT. POSIX_MODE_B64\n  # turns it back on after the functions if the session had it on.\n  _emit "builtin set +o posix; builtin unset POSIXLY_CORRECT"\n\n  # Drop ELECTRON_RUN_AS_NODE by exact name so one command exporting it can't\n  # bake it into the snapshot that every later command re-evals (IDE-2911:\n  # Cypress boots as plain Node until a new chat). Exact unset rather than the\n  # line-based grep below, which would also eat vars whose name or multiline\n  # value merely contains the token. The shell exits right after the dump.\n  builtin unset ELECTRON_RUN_AS_NODE 2>/dev/null || true\n\n  # Environment variables (export statements)\n  # Filter out: proxy settings plus request/session-scoped vars that must not\n  # leak across shell executions.\n  local env_vars\n  env_vars=$(builtin export -p 2>/dev/null | command grep -viE '_proxy=|CURSOR_SANDBOX|SUDO_ASKPASS|CURSOR_ASKPASS|CURSOR_CONVERSATION_ID|CURSOR_REQUEST_ID|CURSOR_AGENT_STORE' | command grep -vE '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT(=|$)' || true)\n  if [[ -n "\${__CURSOR_SANDBOX_OWNED_ENV:-}" ]]; then\n    env_vars=$(builtin printf '%s\n' "$env_vars" | command grep -vE "^(export|declare|typeset)( -[a-zA-Z]+)* (\${__CURSOR_SANDBOX_OWNED_ENV// /|})=" || true)\n  fi\n  _emit_encoded "$env_vars" "ENV_VARS_B64"\n  _log_timing "environment"\n\n  # POSIX shell options (replayable as set +/-o lines). Exclude the errexit/nounset/\n  # pipefail this function force-enables above, so they are not baked into the restored\n  # snapshot and leaked onto every subsequent command (a stray pipefail makes a\n  # successful 'cmd | head' report exit 141).\n  local posix_opts\n  posix_opts=$(builtin shopt -po 2>/dev/null | command grep -vE '^set [-+]o (errexit|nounset|pipefail|posix)$' || true)\n  _emit_encoded "$posix_opts" "POSIX_OPTS_B64"\n  _log_timing "posix_options"\n\n  # Bash shopt options (replayable as shopt -s/-u lines)\n  local bash_opts\n  bash_opts=$(builtin shopt -p 2>/dev/null || true)\n  _emit_encoded "$bash_opts" "BASH_OPTS_B64"\n  _log_timing "bash_options"\n\n  # Functions: capture all functions\n  local all_functions\n  all_functions=$(builtin declare -f 2>/dev/null || true)\n  _emit_encoded "$all_functions" "FUNCTIONS_B64"\n  _log_timing "functions"\n\n  # Aliases\n  local aliases\n  aliases=$(_builtin_alias_lines "$(builtin alias -p 2>/dev/null || true)" || true)\n  _emit_encoded "$aliases" "ALIASES_B64"\n  _log_timing "aliases"\n\n  # POSIX mode makes a function name that is not a POSIX identifier, such as my-fn, a\n  # fatal error, so it is replayed after the functions. Turning it on resets shopt\n  # options such as inherit_errexit, so the shopt state is replayed again after it.\n  local posix_mode=""\n  if builtin shopt -qo posix; then\n    posix_mode=$(builtin printf 'builtin set -o posix\n'; builtin export -p | command grep -E '^(declare|export)( -[a-zA-Z]+)* POSIXLY_CORRECT=' || true; command sed 's/^shopt /builtin shopt /' <<<"$bash_opts")\n  fi\n  _emit_encoded "$posix_mode" "POSIX_MODE_B64"\n  _log_timing "posix_mode"\n\n  # Done\n  _emit "# end of bash state dump"\n  _emit "__CURSOR_BASH_STATE_END__"\n  _log_timing "finalize"\n}\n builtin printf '${r}\\n'; dump_bash_state`],
          s = pr(e?.userTerminalHint);
        if (!s) throw new Error("Can't find Bash");
        const o = Qt(s, n, {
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
        const a = ar(ir(i, r), cr, lr) ?? `${process.cwd()}\n`,
          {
            cwd: c,
            rest: l
          } = or(a),
          u = "win32" === process.platform,
          d = "win32" === process.platform ? process.cwd() : c;
        return new hr(d, l, e?.userTerminalHint, u);
      }