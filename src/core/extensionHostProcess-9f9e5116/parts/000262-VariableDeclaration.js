var Upe = class gTe {
  constructor(n, a, r, s = !1, o = !1) {
    this.cwd = n, this.state = a, this.userTerminalHint = r, this.useFileStateTransport = s, this.commandPipeUnreadable = o;
  }
  async getCwd() {
    return this.cwd;
  }
  clone(n) {
    return new gTe(n ?? this.cwd, this.state, this.userTerminalHint, this.useFileStateTransport, this.commandPipeUnreadable);
  }
  resetSessionCwdAfterHopCdFailure(n) {
    const {
      cwd: a,
      sandboxWorkspaceRoot: r
    } = n;
    so.resolve(a) === so.resolve(this.cwd) && (this.cwd = r !== void 0 && so.resolve(r) !== so.resolve(a) && !W1(r) ? r : VK());
  }
  async *execute(n, a, r) {
    var s = [];
    try {
      const l = yc(s, Sl(n.withName("BashState.execute"))),
        m = r?.pipeStdin ?? !1,
        d = xT(),
        u = r?.workingDirectory ?? this.cwd,
        p = {
          ...process.env,
          ...vl,
          ...r?.env
        };
      let _ = 'builtin eval "$1"';
      m || (_ += " < /dev/null");
      const g = Px(p),
        v = this.useFileStateTransport,
        R = !v && !this.commandPipeUnreadable;
      let E, S, C;
      if (v) {
        E = await qpt(so.join(Wpt.tmpdir(), "cursor-bash-state-"));
        const x = so.basename(E);
        S = so.join(E, "state-in"), C = so.join(E, "state-out"), await fpe(S, this.state, "utf8"), await fpe(C, "", "utf8").catch(() => {});
        const X = Dpe(S),
          Re = Dpe(C);
        p.CURSOR_STATE_INPUT_FILE = X, p.CURSOR_STATE_OUTPUT_FILE = Re;
      }
      const I = v ? 'snap=$(command cat "$CURSOR_STATE_INPUT_FILE")' : "snap=$(command cat <&3)",
        M = v ? 'mkdir -p "$(dirname "$CURSOR_STATE_OUTPUT_FILE")" 2>/dev/null; dump_bash_state > "$CURSOR_STATE_OUTPUT_FILE"' : "dump_bash_state >&4",
        U = ["-O", "extglob", "-c", (R ? Vx : "") + `${I} && builtin shopt -s extglob && builtin eval -- "$snap"; { builtin set +u 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + Dx + `builtin export PWD="$(builtin pwd)"; builtin shopt -s expand_aliases 2>/dev/null; ${g}${_}; }; COMMAND_EXIT_CODE=$?; ${M}; builtin exit $COMMAND_EXIT_CODE`, "--", ...(R ? [] : [a])],
        B = bpe(this.userTerminalHint);
      if (!B) throw new Error("Can't find Bash");
      const q = r?.sandboxWorkspaceRoot ?? u,
        H = (await pk(q, r?.sandboxPolicy)).policy,
        W = H.type !== "insecure_none" ? {
          ...H,
          sandboxWorkspaceRoot: q
        } : H;
      let ee = "";
      const re = async () => {
          if (v) {
            if (!C) {
              ee = this.state;
              return;
            }
            try {
              ee = await Hpt(C, "utf8");
            } catch (x) {
              console.warn("[shell-exec] Failed to read bash state file", x), ee = this.state;
            }
          }
        },
        Se = async () => {
          if (E) try {
            await Vpt(E, {
              recursive: !0,
              force: !0
            });
          } catch {}
        };
      zK(u) && po(l.ctx, oFe);
      let me;
      try {
        me = hl(B, U, {
          env: p,
          stdio: [m ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", R ? "pipe" : "ignore"],
          cwd: u,
          detached: !0
        }, W, r?.signal);
      } catch (x) {
        throw await Se(), x;
      }
      me.on("spawn", async () => {
        try {
          await d.write({
            type: "stdin_ready",
            stdin: me.stdin ?? void 0,
            pid: me.pid
          });
        } catch {}
      });
      const Y = vk({
        stdout: me.stdout,
        stderr: me.stderr,
        writable: d,
        bufferOutputEvents: r?.bufferOutputEvents,
        outputLimiterOptions: r?.outputLimiterOptions
      });
      me.on("error", async x => {
        if (lFe(x, u)) {
          this.resetSessionCwdAfterHopCdFailure({
            cwd: u,
            sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
          }), po(l.ctx, KK);
          const X = $K(u);
          console.warn(`[shell-exec] working directory is not accessible (${X.cwdKind}:${X.cwdHash})`);
        }
        await Se(), d.throw(x);
      });
      let j = null,
        ie = null,
        ce = null,
        he = !1;
      const Ce = async x => {
        if (he) return;
        if (he = !0, ce && (clearTimeout(ce), ce = null), po(l.ctx, "exit"), x) try {
          await Y.waitForOutput();
        } catch (Re) {
          await Se(), d.throw(Re instanceof Error ? Re : new Error(String(Re)));
          return;
        }
        const X = $1({
          exitCode: j,
          stdoutBytes: Y.stdoutBytes,
          stdoutPrefix: Y.stdoutPrefix,
          cwd: u
        }) && ee === "";
        if (X && Y.dropHeldStdout(), await Y.flush(), R && Wx(j, ee) && (this.commandPipeUnreadable = !0), X) {
          this.resetSessionCwdAfterHopCdFailure({
            cwd: u,
            sandboxWorkspaceRoot: r?.sandboxWorkspaceRoot
          }), await Se(), po(l.ctx, KK);
          const Re = $K(u);
          console.warn(`[shell-exec] working directory is not accessible (${Re.cwdKind}:${Re.cwdHash})`), d.throw(q9(u));
          return;
        }
        if (!r?.signal?.aborted) {
          await re();
          const Re = `${Ipe}
`,
            V = `${jx}
`;
          if (ee.startsWith(Re) && ee.endsWith(V)) {
            let oe = ee.slice(Re.length);
            oe = oe.slice(0, -(jx.length + 1));
            const {
              cwd: Ee,
              rest: Ue
            } = _c(oe);
            this.state = Ue, process.platform !== "win32" && Ee?.startsWith("/") && (this.cwd = Ee);
          }
        }
        if (W.captureDenies) try {
          const Re = await UI(me);
          Re && Re.length > 0 && (await d.write({
            type: "sandbox_denies",
            events: Re
          }));
        } catch {}
        try {
          await d.write({
            type: "exit",
            code: j,
            signal: ie ?? void 0,
            data: "",
            aborted: r?.signal?.aborted ?? !1
          }), d.close();
        } catch {
          d.close();
        }
        await Se();
      };
      me.on("exit", (x, X) => {
        j = x, ie = X;
        const Re = r?.closeTimeout ?? 5e3;
        Re > 0 && (ce = setTimeout(() => {
          console.warn(`[shell-exec] Close event did not fire within ${Re}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), Ce(!1);
        }, Re));
      }), me.on("close", async () => {
        await Ce(!0);
      });
      const O = me.stdio[3],
        G = me.stdio[4];
      R && Kx(me, a), v || ($x(O, this.state), zx(G, x => {
        ee += x;
      })), yield* d;
    } catch (l) {
      var o = l,
        i = !0;
    } finally {
      Cc(s, o, i);
    }
  }
};
async function m_t(e) {
  const n = {
      ...process.env,
      ...vl,
      ...e?.env
    },
    a = "__CURSOR_STATE_MARKER__",
    r = ["-O", "extglob", "-ilc", n_t + ` builtin printf '${a}\\n'; dump_bash_state`],
    s = bpe(e?.userTerminalHint);
  if (!s) throw new Error("Can't find Bash");
  const o = hl(s, r, {
    env: n,
    detached: !0,
    stdio: ["ignore", "pipe", "pipe"]
  }, {
    type: "insecure_none"
  }, e?.signal);
  let i = "";
  o.stdout?.on("data", g => {
    i += g.toString();
  }), o.on("error", g => {
    console.warn(`[shell-exec] bash state init spawn failed; falling back to empty state: ${g instanceof Error ? g.message : String(g)}`);
  }), await new Promise(g => {
    o.on("close", () => {
      g(void 0);
    });
  });
  const l = Yx(i, a),
    m = Cpe(l, Ipe, jx) ?? `${process.cwd()}
`,
    {
      cwd: d,
      rest: u
    } = _c(m),
    p = process.platform === "win32",
    _ = process.platform === "win32" ? process.cwd() : d;
  return new Upe(_, u, e?.userTerminalHint, p);
}
T(), _o();
var wI = class kTe {
  constructor(n) {
    this.initializer = n;
  }
  promise;
  getExecutor() {
    return this.promise === void 0 && (this.promise = this.initializer()), this.promise;
  }
  async getCwd() {
    return (await this.getExecutor()).getCwd();
  }
  clone(n) {
    return new kTe(async () => (await this.getExecutor()).clone(n));
  }
  async *execute(n, a, r) {
    var s = [];
    try {
      const l = yc(s, Sl(n.withName("LazyTerminalExecutor.execute"))),
        m = await this.getExecutor();
      for await (const d of m.execute(n, a, r)) yield d;
    } catch (l) {
      var o = l,
        i = !0;
    } finally {
      Cc(s, o, i);
    }
  }
};
T(), _o(), T(), _o();
import { randomUUID as wpe } from "node:crypto";
import { existsSync as c_t } from "node:fs";
import * as Lpe from "node:fs/promises";
import { rm as Gpe } from "node:fs/promises";
import * as d_t from "node:os";
import * as Jx from "node:path";
function LI() {
  if (process.platform !== "win32") {
    const n = process.env.SHELL;
    if (n?.includes("pwsh") || n?.includes("powershell")) return n;
  }
  let e = ps("pwsh", []).cmd;
  if (e !== "pwsh" || (e = ps("powershell", []).cmd, e !== "powershell") || process.platform === "win32" && (e = Jx.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "powershell.exe"), c_t(e))) return e;
  throw new Error("Neither 'pwsh' (PowerShell Core) nor 'powershell' (Windows PowerShell) found in PATH");
}
var xpe = class vTe {
    constructor(n, a) {
      this.cwd = n, this.state = a;
    }
    async getCwd() {
      return this.cwd;
    }
    clone(n) {
      return new vTe(n ?? this.cwd, this.state);
    }
    async *execute(n, a, r) {
      var s = [];
      try {
        const l = yc(s, Sl(n.withName("PowerShellState.execute"))),
          m = r?.pipeStdin ?? !1,
          d = r?.workingDirectory ?? this.cwd,
          u = xT(),
          p = {
            ...process.env,
            ...vl,
            ...r?.env
          },
          _ = Ox(p) ? Wue(a) : a,
          g = d_t.tmpdir(),
          v = Jx.join(g, `ps-state-out-${wpe()}.txt`),
          R = process.platform === "win32",
          E = o_t(this.state, d, _, v, {
            utf8Console: R && r?.powershellUtf8Console === !0
          }),
          S = Jx.join(g, `ps-script-${wpe()}.ps1`);
        await p_t(S, E);
        const C = ["-ExecutionPolicy", "Bypass"];
        m || C.push("-NonInteractive"), C.push("-File", S);
        const I = LI(),
          M = r?.sandboxWorkspaceRoot ?? d,
          N = (await pk(M, r?.sandboxPolicy)).policy,
          U = N.type !== "insecure_none" ? {
            ...N,
            sandboxWorkspaceRoot: M
          } : N,
          B = hl(I, C, {
            env: p,
            stdio: [m ? "pipe" : "ignore", "pipe", "pipe"],
            cwd: d,
            detached: !R
          }, U, r?.signal);
        B.on("spawn", async () => {
          try {
            await u.write({
              type: "stdin_ready",
              stdin: B.stdin ?? void 0,
              pid: B.pid
            });
          } catch {}
        });
        const q = vk({
            stdout: B.stdout,
            stderr: B.stderr,
            writable: u,
            bufferOutputEvents: r?.bufferOutputEvents,
            outputLimiterOptions: r?.outputLimiterOptions
          }),
          H = async () => {
            try {
              const Y = await Lpe.readFile(v, "utf8"),
                {
                  cwd: j,
                  rest: ie
                } = _c(Y);
              this.state = ie, this.cwd = j.trim(), await Gpe(v).catch(() => {});
            } catch {}
            await Gpe(S, {
              recursive: !0,
              force: !0,
              maxRetries: 5
            }).catch(Y => {
              console.warn(`[shell-exec] Could not remove PowerShell script ${S}`, Y);
            });
          };
        let W = null,
          ee = null,
          re = null,
          Se = !1;
        const me = async Y => {
          if (!Se) {
            if (Se = !0, re && (clearTimeout(re), re = null), po(l.ctx, "exit"), Y) try {
              await q.waitForOutput();
            } catch (j) {
              await H(), u.throw(j instanceof Error ? j : new Error(String(j)));
              return;
            }
            await q.flush();
            try {
              await u.write({
                type: "exit",
                code: W,
                signal: ee ?? void 0,
                data: "",
                aborted: r?.signal?.aborted ?? !1
              });
            } catch {}
            await H(), u.close();
          }
        };
        B.on("exit", (Y, j) => {
          W = Y, ee = j;
          const ie = r?.closeTimeout ?? 5e3;
          ie > 0 && (re = setTimeout(() => {
            console.warn(`[shell-exec] Close event did not fire within ${ie}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), me(!1);
          }, ie));
        }), B.on("close", async () => {
          await me(!0);
        }), B.on("error", Y => {
          H().catch(() => {}), u.throw(Y);
        }), yield* u;
      } catch (l) {
        var o = l,
          i = !0;
      } finally {
        Cc(s, o, i);
      }
    }
  },
  u_t = "\uFEFF";
async function p_t(e, n) {
  await Lpe.writeFile(e, u_t + n, {
    encoding: "utf8"
  });
}
async function __t() {
  return new xpe(process.cwd(), "");
}
var Qx = class hTe {
  constructor(n, a, r) {
    this.cwd = n, this.options = a, this.deps = r;
  }
  async getCwd() {
    return this.cwd;
  }
  clone(n) {
    return new hTe(n ?? this.cwd, this.options, this.deps);
  }
  async *execute(n, a, r) {
    var s = [];
    try {
      const l = yc(s, Sl(n.withName("NaiveTerminalExecutor.execute"))),
        m = xT(),
        d = r?.pipeStdin ?? !1,
        u = {
          ...process.env,
          ...vl,
          ...r?.env
        },
        p = Ox(u) ? Wue(a) : a,
        _ = r?.workingDirectory ?? this.cwd,
        g = r?.sandboxWorkspaceRoot ?? _,
        R = (await (this.deps?.resolveSandboxPolicyForWorkspace ?? pk)(g, r?.sandboxPolicy)).policy,
        E = R.type !== "insecure_none" ? {
          ...R,
          sandboxWorkspaceRoot: g
        } : R,
        S = process.platform === "win32",
        I = (this.deps?.spawnWithSignal ?? hl)(this.options?.shell || process.env.SHELL || "/bin/sh", [...(this.options?.shellArgs ?? []), "-c", p], {
          env: u,
          cwd: _,
          stdio: [d ? "pipe" : "ignore", "pipe", "pipe"],
          detached: !S
        }, E, r?.signal);
      I.on("spawn", async () => {
        try {
          await m.write({
            type: "stdin_ready",
            stdin: I.stdin ?? void 0,
            pid: I.pid
          });
        } catch {}
      });
      const N = (this.deps?.attachShellOutputStreams ?? vk)({
        stdout: I.stdout,
        stderr: I.stderr,
        writable: m,
        bufferOutputEvents: r?.bufferOutputEvents,
        outputLimiterOptions: r?.outputLimiterOptions
      });
      I.on("error", U => {
        m.throw(U);
      }), I.on("exit", async (U, B) => {
        if (po(l.ctx, "exit"), await N.flush(), E.captureDenies ?? !1) try {
          const q = await UI(I);
          q && q.length > 0 && (await m.write({
            type: "sandbox_denies",
            events: q
          }));
        } catch {}
        try {
          await m.write({
            type: "exit",
            code: U,
            signal: B ?? void 0,
            data: "",
            aborted: r?.signal?.aborted ?? !1
          }), m.close();
        } catch {
          m.close();
        }
      }), yield* m;
    } catch (l) {
      var o = l,
        i = !0;
    } finally {
      Cc(s, o, i);
    }
  }
};
function T_t(e) {
  const n = process.platform === "win32",
    a = e?.shell ?? (n ? LI() : void 0),
    r = process.cwd();
  return new Qx(r, {
    ...e,
    shell: a
  });
}
T(), _o();
function Bpe() {
  const e = process.env.SHELL;
  return e?.includes("zsh") ? e : ps("zsh", []).cmd;
}
var g_t = class fTe {
  constructor(n, a, r = !1) {
    this.cwd = n, this.state = a, this.commandPipeUnreadable = r;
  }
  async getCwd() {
    return this.cwd;
  }
  clone(n) {
    return new fTe(n ?? this.cwd, this.state, this.commandPipeUnreadable);
  }
  async *execute(n, a, r) {
    var s = [];
    try {
      const l = yc(s, Sl(n.withName("ZshLightState.execute"))),
        m = r?.pipeStdin ?? !1,
        d = xT(),
        u = r?.workingDirectory ?? this.cwd,
        p = {
          ...process.env,
          ...vl,
          ...r?.env
        };
      let _ = 'builtin eval "$1"';
      m || (_ += " < /dev/null");
      const g = Px(p),
        v = ype() && !this.commandPipeUnreadable,
        E = ["-c", (v ? Vx : "") + `builtin export PATH="/usr/bin:/bin:/usr/sbin:/sbin\${PATH:+:$PATH}"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; ${Ppe} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + Dx + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${g}${_}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state_light >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(v ? [] : [a])],
        S = r?.sandboxWorkspaceRoot ?? u,
        C = (await pk(S, r?.sandboxPolicy)).policy,
        I = C.type !== "insecure_none" ? {
          ...C,
          sandboxWorkspaceRoot: S
        } : C,
        M = hl(Bpe(), E, {
          env: p,
          stdio: [m ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", v ? "pipe" : "ignore"],
          cwd: u,
          detached: !0
        }, I, r?.signal);
      let N = "";
      M.on("spawn", async () => {
        try {
          await d.write({
            type: "stdin_ready",
            stdin: M.stdin ?? void 0,
            pid: M.pid
          });
        } catch {}
      });
      const U = vk({
        stdout: M.stdout,
        stderr: M.stderr,
        writable: d,
        bufferOutputEvents: r?.bufferOutputEvents,
        outputLimiterOptions: r?.outputLimiterOptions
      });
      M.on("error", me => {
        d.throw(me);
      });
      let B = null,
        q = null,
        H = null,
        W = !1;
      const ee = async me => {
        if (!W) {
          if (W = !0, H && (clearTimeout(H), H = null), po(l.ctx, "exit"), me) try {
            await U.waitForOutput();
          } catch (Y) {
            d.throw(Y instanceof Error ? Y : new Error(String(Y)));
            return;
          }
          if (await U.flush(), v && Wx(B, N) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
            const Y = `${Ope}
`;
            if (N.startsWith(Y)) {
              const j = N.slice(Y.length),
                {
                  cwd: ie,
                  rest: ce
                } = _c(j);
              ie?.startsWith("/") && (this.state = ce, this.cwd = ie);
            }
          }
          if (I.captureDenies ?? !1) try {
            const Y = await UI(M);
            Y && Y.length > 0 && (await d.write({
              type: "sandbox_denies",
              events: Y
            }));
          } catch {}
          try {
            await d.write({
              type: "exit",
              code: B,
              signal: q ?? void 0,
              data: "",
              aborted: r?.signal?.aborted ?? !1
            }), d.close();
          } catch {
            d.close();
          }
        }
      };
      M.on("exit", (me, Y) => {
        B = me, q = Y;
        const j = r?.closeTimeout ?? 5e3;
        j > 0 && (H = setTimeout(() => {
          console.warn(`[shell-exec] Close event did not fire within ${j}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), ee(!1);
        }, j));
      }), M.on("close", async () => {
        await ee(!0);
      });
      const re = M.stdio[3],
        Se = M.stdio[4];
      v && Kx(M, a), $x(re, this.state), zx(Se, me => {
        N += me;
      }), yield* d;
    } catch (l) {
      var o = l,
        i = !0;
    } finally {
      Cc(s, o, i);
    }
  }
};
async function k_t(e) {
  const n = {
      ...process.env,
      ...vl,
      ...e?.env
    },
    a = "__CURSOR_STATE_MARKER__",
    r = ["-o", "extendedglob", "-ilc", `${Ppe} builtin printf '${a}\\n'; dump_zsh_state_light`],
    s = hl(Bpe(), r, {
      env: n,
      stdio: ["ignore", "pipe", "pipe"],
      detached: !0
    }, {
      type: "insecure_none"
    }, e?.signal);
  let o = "";
  s.stdout?.on("data", p => {
    o += p.toString();
  }), s.on("error", p => {
    console.warn(`[shell-exec] zsh-light state init spawn failed; falling back to empty state: ${p instanceof Error ? p.message : String(p)}`);
  }), await new Promise(p => {
    s.on("close", () => {
      p(void 0);
    });
  });
  const i = Yx(o, a),
    l = `${Ope}
`,
    m = i.startsWith(l) ? i.slice(l.length) : `${process.cwd()}
`,
    {
      cwd: d,
      rest: u
    } = _c(m);
  return new g_t(d, u);
}
T(), _o();
function Fpe() {
  const e = process.env.SHELL;
  return e?.includes("zsh") ? e : ps("zsh", []).cmd;
}
var qpe = class ETe {
  constructor(n, a, r = !1) {
    this.cwd = n, this.state = a, this.commandPipeUnreadable = r;
  }
  async getCwd() {
    return this.cwd;
  }
  clone(n) {
    return new ETe(n ?? this.cwd, this.state, this.commandPipeUnreadable);
  }
  async *execute(n, a, r) {
    var s = [];
    try {
      const l = yc(s, Sl(n.withName("ZshState.execute"))),
        m = r?.pipeStdin ?? !1,
        d = r?.keepBackgroundJobs ?? !1,
        u = xT(),
        p = r?.workingDirectory ?? this.cwd,
        _ = {
          ...process.env,
          ...vl,
          ...r?.env
        };
      let g = 'builtin eval "$1"';
      d && (g += " 3<&- 4>&-"), m || (g += " < /dev/null");
      const v = Px(_),
        R = ype() && !this.commandPipeUnreadable,
        S = ["-c", (R ? Vx : "") + `builtin export PATH="/usr/bin:/bin:/usr/sbin:/sbin\${PATH:+:$PATH}"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; ${Mpe} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + Dx + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${v}${g}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(R ? [] : [a])],
        C = r?.sandboxWorkspaceRoot ?? p,
        I = (await pk(C, r?.sandboxPolicy)).policy,
        M = I.type !== "insecure_none" ? {
          ...I,
          sandboxWorkspaceRoot: C
        } : I,
        N = hl(Fpe(), S, {
          env: _,
          stdio: [m ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", R ? "pipe" : "ignore"],
          cwd: p,
          detached: !0
        }, M, r?.signal);
      let U = "";
      N.on("spawn", async () => {
        try {
          await u.write({
            type: "stdin_ready",
            stdin: N.stdin ?? void 0,
            pid: N.pid
          });
        } catch {}
      });
      const B = vk({
        stdout: N.stdout,
        stderr: N.stderr,
        writable: u,
        bufferOutputEvents: r?.bufferOutputEvents,
        outputLimiterOptions: r?.outputLimiterOptions
      });
      N.on("error", Y => {
        u.throw(Y);
      });
      let q = null,
        H = null,
        W = null,
        ee = !1;
      const re = async Y => {
        if (!ee) {
          if (ee = !0, W && (clearTimeout(W), W = null), po(l.ctx, "exit"), Y) try {
            await B.waitForOutput();
          } catch (j) {
            u.throw(j instanceof Error ? j : new Error(String(j)));
            return;
          }
          if (await B.flush(), R && Wx(q, U) && (this.commandPipeUnreadable = !0), !r?.signal?.aborted) {
            const j = `${Ape}
`,
              ie = `${Xx}
`;
            if (U.startsWith(j) && U.endsWith(ie)) {
              let ce = U.slice(j.length);
              ce = ce.slice(0, -(Xx.length + 1));
              const {
                cwd: he,
                rest: Ce
              } = _c(ce);
              he?.startsWith("/") && (this.state = Ce, this.cwd = he);
            }
          }
          if (M.captureDenies ?? !1) try {
            const j = await UI(N);
            j && j.length > 0 && (await u.write({
              type: "sandbox_denies",
              events: j
            }));
          } catch {}
          try {
            await u.write({
              type: "exit",
              code: q,
              signal: H ?? void 0,
              data: "",
              aborted: r?.signal?.aborted ?? !1
            }), u.close();
          } catch {
            u.close();
          }
        }
      };
      N.on("exit", (Y, j) => {
        q = Y, H = j;
        const ie = r?.closeTimeout ?? 5e3;
        ie > 0 && (W = setTimeout(() => {
          if (ee) return;
          const ce = `[shell-exec] Close event did not fire within ${ie}ms after exit. This may indicate a background process is holding file descriptors open. `;
          d ? console.warn(`${ce}Leaving it running because keepBackgroundJobs is set.`) : (console.warn(`${ce}Killing detached process group.`), Zpt(N.pid, "SIGKILL")), re(!1);
        }, ie));
      }), N.on("close", async () => {
        await re(!0);
      });
      const Se = N.stdio[3],
        me = N.stdio[4];
      R && Kx(N, a), $x(Se, this.state), zx(me, Y => {
        U += Y;
      }), yield* u;
    } catch (l) {
      var o = l,
        i = !0;
    } finally {
      Cc(s, o, i);
    }
  }
};
async function v_t(e) {
  const n = {
      ...process.env,
      ...vl,
      ...e?.env
    },
    a = "__CURSOR_STATE_MARKER__",
    r = ["-o", "extendedglob", "-ilc", `${Mpe} builtin printf '${a}\\n'; dump_zsh_state`],
    s = hl(Fpe(), r, {
      env: n,
      stdio: ["ignore", "pipe", "pipe"],
      detached: !0
    }, {
      type: "insecure_none"
    }, e?.signal);
  let o = "";
  s.stdout?.on("data", u => {
    o += u.toString();
  }), s.on("error", u => {
    console.warn(`[shell-exec] zsh state init spawn failed; falling back to empty state: ${u instanceof Error ? u.message : String(u)}`);
  }), await new Promise(u => {
    s.on("close", () => {
      u(void 0);
    });
  });
  const i = Yx(o, a),
    l = Cpe(i, Ape, Xx) ?? `${process.cwd()}
`,
    {
      cwd: m,
      rest: d
    } = _c(l);
  return new qpe(m, d);
}
T();
import Zx from "node:path";
function Zu(e) {
  try {
    return ps(e, []).cmd !== e;
  } catch {
    return !1;
  }
}
function h_t(e) {
  const n = e.replace(/[\\/]+$/, ""),
    a = Zx.win32.basename(n).toLowerCase();
  return a === "bash.exe" ? n : a === "bin" ? Zx.win32.join(n, "bash.exe") : Zx.win32.join(n, "bin", "bash.exe");
}
function Hpe() {
  if (process.platform !== "win32" || !process.env.MSYSTEM) return;
  const n = process.env.EXEPATH;
  if (n) return h_t(n);
  const a = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
  for (const r of a) try {
    if (ps(r, []).cmd === r) return r;
  } catch {}
  return "C:\\Program Files\\Git\\bin\\bash.exe";
}
function f_t(e) {
  if (e === "zsh-light") return "zsh-light";
  const n = e || process.env.SHELL || "",
    a = process.platform === "win32",
    r = a && !e ? Hpe() : void 0,
    s = r !== void 0 || /git.*bash\.exe$/i.test(n) || /program.*git.*bin.*bash\.exe$/i.test(n),
    o = !a || s;
  return n.includes("zsh") ? "zsh" : n.includes("bash") && o ? "bash" : n.includes("pwsh") || n.includes("powershell") ? "powershell" : r ? "bash" : a && (Zu("pwsh") || Zu("powershell")) ? "powershell" : Zu("zsh") ? "zsh" : Zu("bash") && o ? "bash" : Zu("pwsh") || Zu("powershell") ? "powershell" : "naive";
}
function E_t(e, n) {
  let a = e;
  if (!e?.userTerminalHint) {
    const m = Hpe();
    m && (a = {
      ...e,
      userTerminalHint: m
    });
  }
  const r = f_t(a?.userTerminalHint ?? ""),
    s = n?.initBashState ?? m_t,
    o = n?.initPowerShellState ?? __t,
    i = n?.initZshState ?? v_t,
    l = n?.initZshLightState ?? k_t;
  switch (r) {
    case "zsh":
      return new wI(() => i(a));
    case "bash":
      return new wI(() => s(a));
    case "powershell":
      return new wI(() => o());
    case "zsh-light":
      return new wI(() => l(a));
    default:
      {
        const m = n?.getPowerShellExecutable ?? LI;
        return T_t({
          env: a?.env,
          shell: process.platform === "win32" ? m() : void 0
        });
      }
  }
}
_o();
import * as oo from "fs";
import * as da from "os";
import * as ri from "path";
import { fileURLToPath as e2 } from "url";
import { rgPath as R_t } from "@vscode/ripgrep";
T(), T(), T(), T();
var rn = {
    beforeShellExecution: "beforeShellExecution",
    beforeMCPExecution: "beforeMCPExecution",
    afterShellExecution: "afterShellExecution",
    afterMCPExecution: "afterMCPExecution",
    beforeReadFile: "beforeReadFile",
    afterFileEdit: "afterFileEdit",
    beforeTabFileRead: "beforeTabFileRead",
    afterTabFileEdit: "afterTabFileEdit",
    stop: "stop",
    beforeSubmitPrompt: "beforeSubmitPrompt",
    afterAgentResponse: "afterAgentResponse",
    afterAgentThought: "afterAgentThought",
    sessionStart: "sessionStart",
    sessionEnd: "sessionEnd",
    preCompact: "preCompact",
    subagentStart: "subagentStart",
    subagentStop: "subagentStop",
    preToolUse: "preToolUse",
    postToolUse: "postToolUse",
    postToolUseFailure: "postToolUseFailure",
    workspaceOpen: "workspaceOpen"
  },
  S_t = {
    PreToolUse: rn.preToolUse,
    PermissionRequest: null,
    PostToolUse: rn.postToolUse,
    UserPromptSubmit: rn.beforeSubmitPrompt,
    Stop: rn.stop,
    SubagentStop: rn.subagentStop,
    SessionStart: rn.sessionStart,
    SessionEnd: rn.sessionEnd,
    PreCompact: rn.preCompact,
    Notification: null
  },
  BRt = Object.fromEntries(Object.entries(S_t).filter(e => e[1] !== null).map(([e, n]) => [n, e]));
T(), T(), T(), T(), T(), T();
var fl = e => typeof e == "string",
  n2 = e => e !== null && typeof e == "object" && !Array.isArray(e),
  et = (e, n = []) => ({
    isValid: e,
    errors: n
  });
function a2(e, n, a) {
  e !== void 0 && !fl(e) && a.push(`${n} must be a string if provided`);
}
var xa = e => {
    const n = [];
    return n2(e) ? et(!0) : (n.push("Expected an object"), et(!1, n));
  },
  y_t = e => {
    const n = xa(e);
    return n.isValid, n;
  };
T();
var C_t = e => {
  const n = xa(e);
  return n.isValid, n;
};
T();
var I_t = e => {
  const n = xa(e);
  return n.isValid, n;
};
T();
var A_t = e => {
  const n = xa(e);
  return n.isValid, n;
};
T();
var N_t = e => {
  const n = xa(e);
  return n.isValid, n;
};
T();
var M_t = e => xa(e);
T();
var Vpe = e => {
  const n = [],
    a = xa(e);
  if (!a.isValid) return a;
  if (e.permission !== void 0) {
    const r = ["allow", "deny", "ask"];
    r.includes(e.permission) || n.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
  }
  return e.user_message !== void 0 && typeof e.user_message != "string" && n.push("Invalid user_message value. Expected a string if provided"), e.agent_message !== void 0 && typeof e.agent_message != "string" && n.push("Invalid agent_message value. Expected a string if provided"), et(n.length === 0, n);
};
T();
var O_t = e => {
  const n = xa(e);
  if (!n.isValid) return n;
  const a = [];
  return e.continue !== void 0 && typeof e.continue != "boolean" && a.push("continue must be a boolean if provided"), e.user_message !== void 0 && typeof e.user_message != "string" && a.push("user_message must be a string if provided"), e.additional_context !== void 0 && !fl(e.additional_context) && a.push("additional_context must be a string if provided"), et(a.length === 0, a);
};
T();
var P_t = e => {
  const n = [],
    a = xa(e);
  if (!a.isValid) return a;
  if (e.permission !== void 0) {
    const r = ["allow", "deny"];
    r.includes(e.permission) || n.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
  }
  return e.user_message !== void 0 && typeof e.user_message != "string" && n.push("user_message must be a string if provided"), et(n.length === 0, n);
};
T();
var b_t = e => {
  const n = [],
    a = xa(e);
  if (!a.isValid) return a;
  if (e.permission !== void 0) {
    const r = ["allow", "deny"];
    r.includes(e.permission) || n.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
  }
  return e.user_message !== void 0 && typeof e.user_message != "string" && n.push("user_message must be a string if provided"), et(n.length === 0, n);
};
T();
var D_t = e => {
  const n = xa(e);
  if (!n.isValid) return n;
  const a = [];
  return a2(e.additional_context, "additional_context", a), et(a.length === 0, a);
};
T();
var U_t = e => {
  const n = [],
    a = xa(e);
  return a.isValid ? (a2(e.additional_context, "additional_context", n), et(n.length === 0, n)) : a;
};
T();
var w_t = e => typeof e == "string",
  L_t = e => {
    const n = xa(e);
    if (!n.isValid) return n;
    if (e == null || Object.keys(e).length === 0) return et(!0, []);
    const a = [];
    if (!n2(e)) return a.push("PreCompact response must be an object"), et(!1, a);
    const r = e;
    return r.user_message !== void 0 && !w_t(r.user_message) && a.push("user_message must be a string"), et(a.length === 0, a);
  };
T();
var G_t = e => {
  const n = [],
    a = xa(e);
  if (!a.isValid) return a;
  if (e.permission !== void 0) {
    const r = ["allow", "deny", "ask"];
    r.includes(e.permission) || n.push(`Invalid permission value. Expected one of: ${r.join(", ")}, or undefined`);
  }
  return e.user_message !== void 0 && typeof e.user_message != "string" && n.push("Invalid user_message value. Expected a string if provided"), e.agent_message !== void 0 && typeof e.agent_message != "string" && n.push("Invalid agent_message value. Expected a string if provided"), e.updated_input !== void 0 && (typeof e.updated_input != "object" || e.updated_input === null || Array.isArray(e.updated_input)) && n.push("Invalid updated_input value. Expected a plain object if provided"), a2(e.additional_context, "additional_context", n), et(n.length === 0, n);
};
T();
var x_t = e => {
  const n = xa(e);
  return n.isValid ? et(!0, []) : n;
};
T();
var B_t = e => {
  const n = xa(e);
  if (!n.isValid) return n;
  const a = [];
  if (e.env !== void 0) if (!n2(e.env)) a.push("env must be an object if provided");else for (const [r, s] of Object.entries(e.env)) fl(r) || a.push(`env key "${r}" must be a string`), fl(s) || a.push(`env value for "${r}" must be a string`);
  return e.additional_context !== void 0 && !fl(e.additional_context) && a.push("additional_context must be a string if provided"), e.continue !== void 0 && typeof e.continue != "boolean" && a.push("continue must be a boolean if provided"), e.user_message !== void 0 && !fl(e.user_message) && a.push("user_message must be a string if provided"), et(a.length === 0, a);
};
T();
var F_t = e => {
  const n = xa(e);
  if (!n.isValid) return n;
  const a = [];
  return e.followup_message !== void 0 && typeof e.followup_message != "string" && a.push("followup_message must be a string if provided"), et(a.length === 0, a);
};
T();
var q_t = e => {
  const n = xa(e);
  if (!n.isValid) return n;
  const a = [],
    r = e;
  if (r.permission !== void 0) {
    const s = ["allow", "deny", "ask"];
    s.includes(r.permission) || a.push(`Invalid permission value. Expected one of: ${s.join(", ")}, or undefined`);
  }
  return r.user_message !== void 0 && !fl(r.user_message) && a.push("user_message must be a string if provided"), et(a.length === 0, a);
};
T();
var H_t = e => {
  const n = xa(e);
  if (!n.isValid) return n;
  const a = [];
  return e !== void 0 && typeof e == "object" && e !== null && e.followup_message !== void 0 && typeof e.followup_message != "string" && a.push("followup_message must be a string if provided"), et(a.length === 0, a);
};
T();