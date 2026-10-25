var _l,
  Ug,
  $g = k({
    "powershell.ts"() {
      "use strict";

      h(), It(), ze(), rn(), zi(), Jt(), Sr(), kt(), _l = class v2 {
        constructor(t, r) {
          this.cwd = t, this.state = r;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(t) {
          return new v2(t ?? this.cwd, this.state);
        }
        async *execute(t, r, n) {
          var s = [];
          try {
            const a = fr(s, vr(t.withName("PowerShellState.execute"))),
              c = n?.pipeStdin ?? !1,
              l = n?.workingDirectory ?? this.cwd,
              u = Xn(),
              d = {
                ...process.env,
                ...Ot,
                ...n?.env
              },
              f = mc(d) ? r1(r) : r,
              p = D9.tmpdir(),
              g = gl.join(p, `ps-state-out-${Mg()}.txt`),
              _ = process.platform === "win32",
              m = kg(this.state, l, f, g, {
                utf8Console: _ && n?.powershellUtf8Console === !0
              }),
              v = gl.join(p, `ps-script-${Mg()}.ps1`);
            await N9(v, m);
            const A = ["-ExecutionPolicy", "Bypass"];
            c || A.push("-NonInteractive"), A.push("-File", v);
            const y = os(),
              b = n?.sandboxWorkspaceRoot ?? l,
              S = (await Xr(b, n?.sandboxPolicy)).policy,
              I = S.type !== "insecure_none" ? {
                ...S,
                sandboxWorkspaceRoot: b
              } : S,
              P = Lt(y, A, {
                env: d,
                stdio: [c ? "pipe" : "ignore", "pipe", "pipe"],
                cwd: l,
                detached: !_
              }, I, n?.signal);
            P.on("spawn", async () => {
              try {
                await u.write({
                  type: "stdin_ready",
                  stdin: P.stdin ?? void 0,
                  pid: P.pid
                });
              } catch {}
            });
            const M = ss({
                stdout: P.stdout,
                stderr: P.stderr,
                writable: u,
                bufferOutputEvents: n?.bufferOutputEvents,
                outputLimiterOptions: n?.outputLimiterOptions
              }),
              F = async () => {
                try {
                  const R = await Dg.readFile(g, "utf8"),
                    {
                      cwd: T,
                      rest: O
                    } = br(R);
                  this.state = O, this.cwd = T.trim(), await Ng(g).catch(() => {});
                } catch {}
                await Ng(v, {
                  recursive: !0,
                  force: !0,
                  maxRetries: 5
                }).catch(R => {
                  console.warn(`[shell-exec] Could not remove PowerShell script ${v}`, R);
                });
              };
            let H = null,
              z = null,
              Z = null,
              Q = !1;
            const C = async R => {
              if (!Q) {
                if (Q = !0, Z && (clearTimeout(Z), Z = null), Xt(a.ctx, "exit"), R) try {
                  await M.waitForOutput();
                } catch (T) {
                  await F(), u.throw(T instanceof Error ? T : new Error(String(T)));
                  return;
                }
                await M.flush();
                try {
                  await u.write({
                    type: "exit",
                    code: H,
                    signal: z ?? void 0,
                    data: "",
                    aborted: n?.signal?.aborted ?? !1
                  });
                } catch {}
                await F(), u.close();
              }
            };
            P.on("exit", (R, T) => {
              H = R, z = T;
              const O = n?.closeTimeout ?? 5e3;
              O > 0 && (Z = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${O}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), C(!1);
              }, O));
            }), P.on("close", async () => {
              await C(!0);
            }), P.on("error", R => {
              F().catch(() => {}), u.throw(R);
            }), yield* u;
          } catch (a) {
            var i = a,
              o = !0;
          } finally {
            pr(s, i, o);
          }
        }
      }, Ug = "\uFEFF";
    }
  });
function Fg(e) {
  const t = process.platform === "win32",
    r = e?.shell ?? (t ? os() : void 0),
    n = process.cwd();
  return new ml(n, {
    ...e,
    shell: r
  });
}
var ml,
  $9 = k({
    "naive.ts"() {
      "use strict";

      h(), It(), ze(), rn(), Jt(), $g(), Sr(), kt(), ml = class y2 {
        constructor(t, r, n) {
          this.cwd = t, this.options = r, this.deps = n;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(t) {
          return new y2(t ?? this.cwd, this.options, this.deps);
        }
        async *execute(t, r, n) {
          var s = [];
          try {
            const a = fr(s, vr(t.withName("NaiveTerminalExecutor.execute"))),
              c = Xn(),
              l = n?.pipeStdin ?? !1,
              u = {
                ...process.env,
                ...Ot,
                ...n?.env
              },
              d = mc(u) ? r1(r) : r,
              f = n?.workingDirectory ?? this.cwd,
              p = n?.sandboxWorkspaceRoot ?? f,
              _ = (await (this.deps?.resolveSandboxPolicyForWorkspace ?? Xr)(p, n?.sandboxPolicy)).policy,
              m = _.type !== "insecure_none" ? {
                ..._,
                sandboxWorkspaceRoot: p
              } : _,
              v = process.platform === "win32",
              y = (this.deps?.spawnWithSignal ?? Lt)(this.options?.shell || process.env.SHELL || "/bin/sh", [...(this.options?.shellArgs ?? []), "-c", d], {
                env: u,
                cwd: f,
                stdio: [l ? "pipe" : "ignore", "pipe", "pipe"],
                detached: !v
              }, m, n?.signal);
            y.on("spawn", async () => {
              try {
                await c.write({
                  type: "stdin_ready",
                  stdin: y.stdin ?? void 0,
                  pid: y.pid
                });
              } catch {}
            });
            const S = (this.deps?.attachShellOutputStreams ?? ss)({
              stdout: y.stdout,
              stderr: y.stderr,
              writable: c,
              bufferOutputEvents: n?.bufferOutputEvents,
              outputLimiterOptions: n?.outputLimiterOptions
            });
            y.on("error", I => {
              c.throw(I);
            }), y.on("exit", async (I, P) => {
              if (Xt(a.ctx, "exit"), await S.flush(), m.captureDenies ?? !1) try {
                const M = await Ui(y);
                M && M.length > 0 && (await c.write({
                  type: "sandbox_denies",
                  events: M
                }));
              } catch {}
              try {
                await c.write({
                  type: "exit",
                  code: I,
                  signal: P ?? void 0,
                  data: "",
                  aborted: n?.signal?.aborted ?? !1
                }), c.close();
              } catch {
                c.close();
              }
            }), yield* c;
          } catch (a) {
            var i = a,
              o = !0;
          } finally {
            pr(s, i, o);
          }
        }
      };
    }
  });
function Hg() {
  const e = process.env.SHELL;
  return e?.includes("zsh") ? e : Ke("zsh", []).cmd;
}
async function F9(e) {
  const t = {
      ...process.env,
      ...Ot,
      ...e?.env
    },
    r = "__CURSOR_STATE_MARKER__",
    n = ["-o", "extendedglob", "-ilc", `${fl} builtin printf '${r}\\n'; dump_zsh_state_light`],
    s = Lt(Hg(), n, {
      env: t,
      stdio: ["ignore", "pipe", "pipe"],
      detached: !0
    }, {
      type: "insecure_none"
    }, e?.signal);
  let i = "";
  s.stdout?.on("data", d => {
    i += d.toString();
  }), s.on("error", d => {
    console.warn(`[shell-exec] zsh-light state init spawn failed; falling back to empty state: ${d instanceof Error ? d.message : String(d)}`);
  }), await new Promise(d => {
    s.on("close", () => {
      d(void 0);
    });
  });
  const o = ol(i, r),
    a = `${hl}
`,
    c = o.startsWith(a) ? o.slice(a.length) : `${process.cwd()}
`,
    {
      cwd: l,
      rest: u
    } = br(c);
  return new Bg(l, u);
}
var Bg,
  H9 = k({
    "zsh-light.ts"() {
      "use strict";

      h(), It(), ze(), rn(), zi(), Jt(), Sr(), kt(), Bg = class S2 {
        constructor(t, r, n = !1) {
          this.cwd = t, this.state = r, this.commandPipeUnreadable = n;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(t) {
          return new S2(t ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(t, r, n) {
          var s = [];
          try {
            const a = fr(s, vr(t.withName("ZshLightState.execute"))),
              c = n?.pipeStdin ?? !1,
              l = Xn(),
              u = n?.workingDirectory ?? this.cwd,
              d = {
                ...process.env,
                ...Ot,
                ...n?.env
              };
            let f = 'builtin eval "$1"';
            c || (f += " < /dev/null");
            const p = vc(d),
              g = Sg() && !this.commandPipeUnreadable,
              m = ["-c", (g ? Fi : "") + `builtin export PATH="/usr/bin:/bin:/usr/sbin:/sbin\${PATH:+:$PATH}"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; ${fl} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + Oi + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${p}${f}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state_light >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(g ? [] : [r])],
              v = n?.sandboxWorkspaceRoot ?? u,
              A = (await Xr(v, n?.sandboxPolicy)).policy,
              y = A.type !== "insecure_none" ? {
                ...A,
                sandboxWorkspaceRoot: v
              } : A,
              b = Lt(Hg(), m, {
                env: d,
                stdio: [c ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", g ? "pipe" : "ignore"],
                cwd: u,
                detached: !0
              }, y, n?.signal);
            let S = "";
            b.on("spawn", async () => {
              try {
                await l.write({
                  type: "stdin_ready",
                  stdin: b.stdin ?? void 0,
                  pid: b.pid
                });
              } catch {}
            });
            const I = ss({
              stdout: b.stdout,
              stderr: b.stderr,
              writable: l,
              bufferOutputEvents: n?.bufferOutputEvents,
              outputLimiterOptions: n?.outputLimiterOptions
            });
            b.on("error", C => {
              l.throw(C);
            });
            let P = null,
              M = null,
              F = null,
              H = !1;
            const z = async C => {
              if (!H) {
                if (H = !0, F && (clearTimeout(F), F = null), Xt(a.ctx, "exit"), C) try {
                  await I.waitForOutput();
                } catch (R) {
                  l.throw(R instanceof Error ? R : new Error(String(R)));
                  return;
                }
                if (await I.flush(), g && rl(P, S) && (this.commandPipeUnreadable = !0), !n?.signal?.aborted) {
                  const R = `${hl}
`;
                  if (S.startsWith(R)) {
                    const T = S.slice(R.length),
                      {
                        cwd: O,
                        rest: L
                      } = br(T);
                    O?.startsWith("/") && (this.state = L, this.cwd = O);
                  }
                }
                if (y.captureDenies ?? !1) try {
                  const R = await Ui(b);
                  R && R.length > 0 && (await l.write({
                    type: "sandbox_denies",
                    events: R
                  }));
                } catch {}
                try {
                  await l.write({
                    type: "exit",
                    code: P,
                    signal: M ?? void 0,
                    data: "",
                    aborted: n?.signal?.aborted ?? !1
                  }), l.close();
                } catch {
                  l.close();
                }
              }
            };
            b.on("exit", (C, R) => {
              P = C, M = R;
              const T = n?.closeTimeout ?? 5e3;
              T > 0 && (F = setTimeout(() => {
                console.warn(`[shell-exec] Close event did not fire within ${T}ms after exit. This may indicate a background process is holding file descriptors open. Proceeding anyway to prevent hang.`), z(!1);
              }, T));
            }), b.on("close", async () => {
              await z(!0);
            });
            const Z = b.stdio[3],
              Q = b.stdio[4];
            g && nl(b, r), sl(Z, this.state), il(Q, C => {
              S += C;
            }), yield* l;
          } catch (a) {
            var i = a,
              o = !0;
          } finally {
            pr(s, i, o);
          }
        }
      };
    }
  });
function zg() {
  const e = process.env.SHELL;
  return e?.includes("zsh") ? e : Ke("zsh", []).cmd;
}
async function B9(e) {
  const t = {
      ...process.env,
      ...Ot,
      ...e?.env
    },
    r = "__CURSOR_STATE_MARKER__",
    n = ["-o", "extendedglob", "-ilc", `${dl} builtin printf '${r}\\n'; dump_zsh_state`],
    s = Lt(zg(), n, {
      env: t,
      stdio: ["ignore", "pipe", "pipe"],
      detached: !0
    }, {
      type: "insecure_none"
    }, e?.signal);
  let i = "";
  s.stdout?.on("data", u => {
    i += u.toString();
  }), s.on("error", u => {
    console.warn(`[shell-exec] zsh state init spawn failed; falling back to empty state: ${u instanceof Error ? u.message : String(u)}`);
  }), await new Promise(u => {
    s.on("close", () => {
      u(void 0);
    });
  });
  const o = ol(i, r),
    a = bg(o, ll, Bi) ?? `${process.cwd()}
`,
    {
      cwd: c,
      rest: l
    } = br(a);
  return new vl(c, l);
}
var vl,
  z9 = k({
    "zsh.ts"() {
      "use strict";

      h(), It(), ze(), rn(), zi(), Jt(), Sr(), kt(), vl = class b2 {
        constructor(t, r, n = !1) {
          this.cwd = t, this.state = r, this.commandPipeUnreadable = n;
        }
        async getCwd() {
          return this.cwd;
        }
        clone(t) {
          return new b2(t ?? this.cwd, this.state, this.commandPipeUnreadable);
        }
        async *execute(t, r, n) {
          var s = [];
          try {
            const a = fr(s, vr(t.withName("ZshState.execute"))),
              c = n?.pipeStdin ?? !1,
              l = n?.keepBackgroundJobs ?? !1,
              u = Xn(),
              d = n?.workingDirectory ?? this.cwd,
              f = {
                ...process.env,
                ...Ot,
                ...n?.env
              };
            let p = 'builtin eval "$1"';
            l && (p += " 3<&- 4>&-"), c || (p += " < /dev/null");
            const g = vc(f),
              _ = Sg() && !this.commandPipeUnreadable,
              v = ["-c", (_ ? Fi : "") + `builtin export PATH="/usr/bin:/bin:/usr/sbin:/sbin\${PATH:+:$PATH}"; snap=$(command cat <&3); builtin unsetopt aliases 2>/dev/null; builtin unalias -m '*' 2>/dev/null || true; ${dl} builtin eval "$snap"; { builtin unsetopt nounset 2>/dev/null || true; builtin eval "\${__CURSOR_SANDBOX_ENV_RESTORE:-}" 2>/dev/null; ` + Oi + `builtin export PWD="$(builtin pwd)"; builtin setopt aliases 2>/dev/null; ${g}${p}; }; COMMAND_EXIT_CODE=$?; dump_zsh_state >&4; builtin exit $COMMAND_EXIT_CODE`, "--", ...(_ ? [] : [r])],
              A = n?.sandboxWorkspaceRoot ?? d,
              y = (await Xr(A, n?.sandboxPolicy)).policy,
              b = y.type !== "insecure_none" ? {
                ...y,
                sandboxWorkspaceRoot: A
              } : y,
              S = Lt(zg(), v, {
                env: f,
                stdio: [c ? "pipe" : "ignore", "pipe", "pipe", "pipe", "pipe", _ ? "pipe" : "ignore"],
                cwd: d,
                detached: !0
              }, b, n?.signal);
            let I = "";
            S.on("spawn", async () => {
              try {
                await u.write({
                  type: "stdin_ready",
                  stdin: S.stdin ?? void 0,
                  pid: S.pid
                });
              } catch {}
            });
            const P = ss({
              stdout: S.stdout,
              stderr: S.stderr,
              writable: u,
              bufferOutputEvents: n?.bufferOutputEvents,
              outputLimiterOptions: n?.outputLimiterOptions
            });
            S.on("error", R => {
              u.throw(R);
            });
            let M = null,
              F = null,
              H = null,
              z = !1;
            const Z = async R => {
              if (!z) {
                if (z = !0, H && (clearTimeout(H), H = null), Xt(a.ctx, "exit"), R) try {
                  await P.waitForOutput();
                } catch (T) {
                  u.throw(T instanceof Error ? T : new Error(String(T)));
                  return;
                }
                if (await P.flush(), _ && rl(M, I) && (this.commandPipeUnreadable = !0), !n?.signal?.aborted) {
                  const T = `${ll}
`,
                    O = `${Bi}
`;
                  if (I.startsWith(T) && I.endsWith(O)) {
                    let L = I.slice(T.length);
                    L = L.slice(0, -(Bi.length + 1));
                    const {
                      cwd: D,
                      rest: N
                    } = br(L);
                    D?.startsWith("/") && (this.state = N, this.cwd = D);
                  }
                }
                if (b.captureDenies ?? !1) try {
                  const T = await Ui(S);
                  T && T.length > 0 && (await u.write({
                    type: "sandbox_denies",
                    events: T
                  }));
                } catch {}
                try {
                  await u.write({
                    type: "exit",
                    code: M,
                    signal: F ?? void 0,
                    data: "",
                    aborted: n?.signal?.aborted ?? !1
                  }), u.close();
                } catch {
                  u.close();
                }
              }
            };
            S.on("exit", (R, T) => {
              M = R, F = T;
              const O = n?.closeTimeout ?? 5e3;
              O > 0 && (H = setTimeout(() => {
                if (z) return;
                const L = `[shell-exec] Close event did not fire within ${O}ms after exit. This may indicate a background process is holding file descriptors open. `;
                l ? console.warn(`${L}Leaving it running because keepBackgroundJobs is set.`) : (console.warn(`${L}Killing detached process group.`), w9(S.pid, "SIGKILL")), Z(!1);
              }, O));
            }), S.on("close", async () => {
              await Z(!0);
            });
            const Q = S.stdio[3],
              C = S.stdio[4];
            _ && nl(S, r), sl(Q, this.state), il(C, R => {
              I += R;
            }), yield* u;
          } catch (a) {
            var i = a,
              o = !0;
          } finally {
            pr(s, i, o);
          }
        }
      };
    }
  }),
  Wg = k({
    "index.ts"() {
      "use strict";

      h(), C9(), rn(), x9(), $9(), $g(), H9(), z9();
    }
  });
import yl from "node:path";
function W9(e) {
  switch (e) {
    case "zsh":
    case "zsh-light":
      return Ke("zsh", []).cmd;
    case "bash":
      return Ke("bash", []).cmd;
    case "powershell":
      return os();
    default:
      return process.env.SHELL || "/bin/sh";
  }
}
function nn(e) {
  try {
    return Ke(e, []).cmd !== e;
  } catch {
    return !1;
  }
}
function G9(e) {
  const t = e.replace(/[\\/]+$/, ""),
    r = yl.win32.basename(t).toLowerCase();
  return r === "bash.exe" ? t : r === "bin" ? yl.win32.join(t, "bash.exe") : yl.win32.join(t, "bin", "bash.exe");
}
function Gg() {
  if (process.platform !== "win32" || !process.env.MSYSTEM) return;
  const t = process.env.EXEPATH;
  if (t) return G9(t);
  const r = ["C:\\Program Files\\Git\\bin\\bash.exe", "C:\\Program Files (x86)\\Git\\bin\\bash.exe"];
  for (const n of r) try {
    if (Ke(n, []).cmd === n) return n;
  } catch {}
  return "C:\\Program Files\\Git\\bin\\bash.exe";
}
function Kg(e) {
  if (e === "zsh-light") return "zsh-light";
  const t = e || process.env.SHELL || "",
    r = process.platform === "win32",
    n = r && !e ? Gg() : void 0,
    s = n !== void 0 || /git.*bash\.exe$/i.test(t) || /program.*git.*bin.*bash\.exe$/i.test(t),
    i = !r || s;
  return t.includes("zsh") ? "zsh" : t.includes("bash") && i ? "bash" : t.includes("pwsh") || t.includes("powershell") ? "powershell" : n ? "bash" : r && (nn("pwsh") || nn("powershell")) ? "powershell" : nn("zsh") ? "zsh" : nn("bash") && i ? "bash" : nn("pwsh") || nn("powershell") ? "powershell" : "naive";
}
function K9(e, t) {
  let r = e;
  if (!e?.userTerminalHint) {
    const c = Gg();
    c && (r = {
      ...e,
      userTerminalHint: c
    });
  }
  const n = Kg(r?.userTerminalHint ?? ""),
    s = t?.initBashState ?? L9,
    i = t?.initPowerShellState ?? U9,
    o = t?.initZshState ?? B9,
    a = t?.initZshLightState ?? F9;
  switch (n) {
    case "zsh":
      return new is(() => o(r));
    case "bash":
      return new is(() => s(r));
    case "powershell":
      return new is(() => i());
    case "zsh-light":
      return new is(() => a(r));
    default:
      {
        const c = t?.getPowerShellExecutable ?? os;
        return Fg({
          env: r?.env,
          shell: process.platform === "win32" ? c() : void 0
        });
      }
  }
}
var qg,
  q9 = k({
    "index.ts"() {
      "use strict";

      h(), ze(), Wg(), Jt(), qg = {
        perUser: {
          type: "insecure_none"
        }
      };
    }
  }),
  as = {};
Rh(as, {
  BashState: () => pl,
  INSECURE_NONE_SANDBOX_POLICY: () => qg,
  KnownShellExecutor: () => el,
  NaiveTerminalExecutor: () => ml,
  OutputSuppressionController: () => vp,
  PowerShellState: () => _l,
  SHELL_OUTPUT_SUPPRESSED_NOTICE: () => mp,
  SandboxUnsupportedError: () => Zc,
  ZshState: () => vl,
  configureRipgrepPath: () => Qp,
  configureSandboxPrereqs: () => _g,
  createDefaultTerminalExecutor: () => K9,
  createIgnoreMapping: () => G5,
  createNaiveTerminalExecutor: () => Fg,
  getHardcodedAllowedReadPaths: () => d1,
  getLastSandboxFailureReason: () => hg,
  getPowerShellExecutable: () => os,
  getRipgrepBinaryPath: () => _c,
  getSandboxPolicyType: () => S1,
  getSandboxProjectDir: () => v7,
  getShellExecutablePath: () => W9,
  getSuggestedShell: () => Kg,
  isAllowAllNetworkByPolicy: () => B7,
  isHardcodedWriteProtected: () => U7,
  isNetworkEnabledByPolicy: () => Lc,
  isRipgrepConfigured: () => t1,
  isSandboxSupported: () => u9,
  loadSandboxPolicyFromFileOrUndefined: () => V7,
  mergeAdditionalReadPaths: () => nw,
  mergeNetworkPolicies: () => w1,
  mergePathsIntersection: () => b1,
  mergePathsUnion: () => ts,
  mergeReadBoundary: () => rw,
  networkAllowAllPolicy: () => W7,
  networkDisabledPolicy: () => z7,
  parseSandboxPolicyJson: () => v1,
  primeSandboxSupport: () => d9,
  resolvePolicyPaths: () => y1,
  resolveRipgrepFromPath: () => n7,
  resolveSandboxPolicyForWorkspace: () => Xr,
  spawnInSandbox: () => mg,
  spawnWithSignal: () => Lt,
  withConfiguredRipgrepEnv: () => gc
});
var cs = k({
  "index.ts"() {
    h(), kt(), Sr(), Wg(), Jt(), q9();
  }
});
function jg(e) {
  const t = (e ?? []).filter(n => n.trim().length > 0),
    r = t.flatMap(n => {
      const s = wa(n);
      return s === void 0 ? [] : [s];
    });
  return {
    hasConfiguredEntries: t.length > 0,
    hasInvalidEntries: r.length !== t.length,
    entries: r
  };
}
function j9(e) {
  return e.entries.includes("*") ? [...Wi] : e.entries;
}
function V9(e) {
  const t = jg(e.mcpNetworkAllowlist),
    r = jg(e.mcpNetworkDenylist),
    n = e.mcpNetworkMode;
  if (n === "deny_all" || r.entries.includes("*") || r.hasInvalidEntries) return {
    version: 1,
    default: "deny"
  };
  if (n === "allow_all") return {
    version: 1,
    default: "deny",
    allow: [...Wi],
    ...(r.entries.length > 0 ? {
      deny: r.entries
    } : {})
  };
  if (n === "allowlist" || t.hasConfiguredEntries) {
    const s = j9(t);
    return s.length > 0 ? {
      version: 1,
      default: "deny",
      allow: s,
      ...(r.entries.length > 0 ? {
        deny: r.entries
      } : {})
    } : {
      version: 1,
      default: "deny"
    };
  }
  return {
    version: 1,
    default: "deny",
    allow: [...Wi],
    ...(r.entries.length > 0 ? {
      deny: r.entries
    } : {})
  };
}
async function Y9(e, t) {
  const {
      resolveSandboxPolicyForWorkspace: r
    } = await Promise.resolve().then(() => (cs(), as)),
    n = {
      type: "workspace_readwrite",
      sandboxWorkspaceRoot: t,
      networkPolicy: V9(e),
      networkPolicyStrict: !0
    },
    {
      policy: s
    } = await r(t, {
      perUser: n
    });
  return s;
}
var Wi,
  Vg = k({
    "mcp-sandbox-policy.ts"() {
      "use strict";

      h(), Qe(), Wi = ["0.0.0.0/0", "::/0"];
    }
  });
function X9(e) {
  return (e.mcpNetworkAllowlist ?? []).some(t => t.trim().length > 0);
}
function Yg(e) {
  const t = (e ?? []).filter(n => n.trim().length > 0),
    r = t.flatMap(n => {
      const s = wa(n);
      return s === void 0 ? [] : [s];
    });
  return {
    hasInvalidEntries: r.length !== t.length,
    entries: r
  };
}
function J9(e) {
  if (e.mcpNetworkMode === "allow_all") return [...ls];
  const t = Yg(e.mcpNetworkAllowlist);
  if (e.mcpNetworkMode === "allowlist") return t.entries.includes("*") ? [...ls] : t.entries;
  if (!X9(e)) return [...ls];
  const r = mS(e);
  return r.includes("*") ? [...ls] : r;
}
function Xg(e) {
  const t = e.enabled === !0,
    r = Yg(e.mcpNetworkDenylist),
    n = e.mcpNetworkMode === "deny_all" || r.entries.includes("*") || r.hasInvalidEntries,
    s = t ? J9(e) : [],
    i = t ? n ? ["*"] : r.entries : [];
  return JSON.stringify({
    enabled: t,
    mode: e.mcpNetworkMode,
    allow: n ? [] : s,
    deny: i
  });
}
var ls,
  Jg = k({
    "mcp-sandbox-policy-fingerprint.ts"() {
      "use strict";

      h(), Qe(), ls = ["0.0.0.0/0", "::/0"];
    }
  }),
  Sl,
  Zg = k({
    "mcp-sandbox-unavailable-error.ts"() {
      "use strict";

      h(), Sl = class extends Error {
        constructor(e, t) {
          super(`MCP server "${e}" requires sandboxing because MCP Network Controls are enabled, but the sandbox is not supported on this platform or system. The server was not started.`), this.serverName = e, this.name = "McpSandboxUnavailableError", t !== void 0 && (this.cause = t);
        }
      };
    }
  });
function Z9(e, t) {
  const r = e[t];
  return typeof r == "number" && Number.isFinite(r) ? r : void 0;
}
function Q9(e, t) {
  const r = e[t];
  return typeof r == "boolean" ? r : void 0;
}
function Qg(e) {
  const t = {};
  for (const r of t_) {
    const n = Z9(e, r);
    n !== void 0 && (t[r] = n);
  }
  for (const r of r_) {
    const n = Q9(e, r);
    n !== void 0 && (t[r] = n);
  }
  return t;
}
function eE(e) {
  if (!e || typeof e != "object") return;
  const t = e,
    r = typeof t.identifier == "string" && t.identifier.length > 0 ? t.identifier : void 0,
    n = typeof t.hostname == "string" && t.hostname.length > 0 ? t.hostname.toLowerCase() : void 0;
  if (!(r === void 0 && n === void 0)) return {
    ...Qg(t),
    ...(r !== void 0 ? {
      identifier: r
    } : {}),
    ...(n !== void 0 ? {
      hostname: n
    } : {})
  };
}
function tE(e) {
  if (!(!e || e.type === "stdio")) return cS(e.serverUrl);
}
function rE(e, t) {
  if (!t || e.identifier !== void 0 && e.identifier !== t.identifier) return !1;
  if (e.hostname !== void 0) {
    const r = tE(t.serverInfo);
    if (!r || r !== e.hostname) return !1;
  }
  return !0;
}
function e_(e) {
  if (!e || typeof e != "object") {
    us = {};
    return;
  }
  const t = e,
    r = Array.isArray(t.overrides) ? t.overrides.map(eE).filter(n => n !== void 0) : void 0;
  us = {
    ...Qg(t),
    ...(r !== void 0 ? {
      overrides: r
    } : {})
  };
}
function Ee(e, t) {
  let r = us[e];
  for (const n of us.overrides ?? []) {
    if (!rE(n, t)) continue;
    const s = n[e];
    s !== void 0 && (r = s);
  }
  return r;
}
var t_,
  r_,
  us,
  ot = k({
    "mcp-reconnect-config.ts"() {
      "use strict";

      h(), Qe(), t_ = ["fastRetryBaseDelayMs", "fastRetryMaxDelayMs", "fastRetryMaxAttempts", "periodicRetryBaseDelayMs", "periodicRetryMaxDelayMs", "maxPeriodicCycles", "focusRetryCooldownMs", "inlineReconnectCooldownMs", "streamableHttpSession404TombstoneThreshold", "healthProbeTimeoutMs", "toolCallIdleTimeoutMs", "toolCallMaxTotalTimeoutMs", "degradedProbeDelayMs", "maxDegradedProbeFailures", "keepaliveProbeDelayMs", "keepaliveJitterMs", "stabilityThresholdMs", "nonRetryableWakeRetryCooldownMs", "networkResumeReconnectDebounceMs"], r_ = ["stdioConnectFailuresAreNonRetryable", "retryNonRetryableOnWake", "retryNonRetryableAutomatically", "networkResumeReconnectEnabled", "toolCallBoundedTimeoutEnabled"], us = {};
    }
  });
function n_(e) {
  const t = Ee("focusRetryCooldownMs", e) ?? ds;
  return Math.max(ds, Math.min(t, 36e5));
}
function s_(e, t, r) {
  return t !== void 0 && e - t < r;
}
var ds,
  bl = k({
    "mcp-focus-retry-cooldown.ts"() {
      "use strict";

      h(), ot(), ds = 5 * 6e4;
    }
  });
function Gi(e) {
  const t = Ee("stabilityThresholdMs", e) ?? l_;
  return Math.max(5e3, Math.min(Math.trunc(t), 6e5));
}
function wl(e) {
  const t = Ee("degradedProbeDelayMs", e) ?? u_;
  return Math.max(1e3, Math.min(Math.trunc(t), 36e5));
}
function i_(e) {
  const t = Ee("healthProbeTimeoutMs", e) ?? d_;
  return Math.max(1e3, Math.min(Math.trunc(t), 12e4));
}
function o_(e) {
  const t = Ee("maxDegradedProbeFailures", e) ?? h_;
  return Math.max(1, Math.min(Math.trunc(t), 20));
}
function a_(e) {
  const t = Ee("keepaliveProbeDelayMs", e) ?? f_;
  return Math.max(1e4, Math.min(Math.trunc(t), 36e5));
}
function c_(e) {
  const t = Ee("keepaliveJitterMs", e) ?? p_;
  return Math.max(0, Math.min(Math.trunc(t), 36e5));
}
var l_,
  u_,
  d_,
  h_,
  f_,
  p_,
  sn = k({
    "mcp-fsm-timing-config.ts"() {
      "use strict";

      h(), ot(), l_ = 3e4, u_ = 3e4, d_ = 1e4, h_ = 3, f_ = 5 * 6e4, p_ = 3e4;
    }
  });
function nE(e) {
  const t = Ee("inlineReconnectCooldownMs", e) ?? g_;
  return Math.max(1e3, Math.min(t, 36e5));
}
var g_,
  __ = k({
    "mcp-inline-reconnect-cooldown.ts"() {
      "use strict";

      h(), ot(), g_ = 5 * 6e4;
    }
  });
function m_(e) {
  return e?.type === "connected";
}
function El(e) {
  return (e.type === "failed" || e.type === "closed") && e.automaticRetry === !1;
}
function Al(e, t, r) {
  return !(e.type !== "failed" && e.type !== "closed" || e.automaticRetry === !1 && Ee("retryNonRetryableOnWake", r) !== !0 || t.type === "needsUserAuth" || t.type === "expired");
}
function v_(e, t) {
  return El(e) ? Ee("nonRetryableWakeRetryCooldownMs", t) ?? ds : n_(t);
}
var y_ = k({
  "mcp-network-resume-reconnect-policy.ts"() {
    "use strict";

    h(), bl(), ot();
  }
});
function S_(e) {
  const t = Ee("fastRetryMaxAttempts", e) ?? T_;
  return Math.max(1, Math.min(Math.trunc(t), 20));
}
function b_(e) {
  const t = Ee("maxPeriodicCycles", e);
  if (t !== void 0) return Math.max(0, Math.min(Math.trunc(t), 1e4));
}
function w_(e) {
  return Ee("networkResumeReconnectEnabled", e) ?? !1;
}
function E_(e) {
  const t = Ee("networkResumeReconnectDebounceMs", e) ?? k_;
  return Math.max(0, Math.min(Math.trunc(t), 18e5));
}
function A_(e, t) {
  return E_(t);
}
function R_(e, t) {
  switch (e) {
    case "power_monitor_resume":
    case "unlock_screen":
      return w_(t);
    default:
      return e;
  }
}
function sE(e, t) {
  return {
    enabled: R_(e, t),
    debounceMs: A_(e, t)
  };
}
var T_,
  k_,
  Rl = k({
    "mcp-reconnect-runtime-policy.ts"() {
      "use strict";

      h(), ot(), T_ = 5, k_ = 5e3;
    }
  });
function I_(e) {
  if (!e.sawSession404) return {
    nextCount: 0,
    shouldTombstone: !1
  };
  const t = e.currentCount + 1;
  return t >= e.threshold ? {
    nextCount: 0,
    shouldTombstone: !0
  } : {
    nextCount: t,
    shouldTombstone: !1
  };
}
function P_(e) {
  const t = Ee("streamableHttpSession404TombstoneThreshold", e) ?? O_,
    r = Math.trunc(t);
  return Math.max(1, Math.min(r, 50));
}
var O_,
  L_ = k({
    "mcp-session-404-tombstone-config.ts"() {
      "use strict";

      h(), ot(), O_ = 5;
    }
  });
function iE(e, t) {
  if (t.type === "needsUserAuth") return !1;
  if (t.type === "expired") switch (e.type) {
    case "idle":
    case "transient_failure":
    case "dormant":
      return !0;
    case "failed":
    case "closed":
      return e.automaticRetry !== !1;
    case "connecting":
    case "connected":
    case "degraded":
      return !1;
    default:
      return e;
  }
  switch (e.type) {
    case "idle":
    case "transient_failure":
    case "dormant":
      return !0;
    case "failed":
    case "closed":
      return e.automaticRetry !== !1;
    case "connecting":
    case "connected":
    case "degraded":
      return !1;
    default:
      return e;
  }
}
var C_ = k({
  "mcp-supervisor-reconnect-policy.ts"() {
    "use strict";

    h();
  }
});
function oE(e) {
  return Ee("toolCallBoundedTimeoutEnabled", e) ?? !0;
}
function x_(e) {
  const t = Ee("toolCallIdleTimeoutMs", e) ?? U_;
  return Math.max(5e3, Math.min(Math.trunc(t), 30 * 6e4));
}
function aE(e) {
  const t = x_(e),
    r = Ee("toolCallMaxTotalTimeoutMs", e) ?? $_;
  return Math.max(t, Math.min(Math.trunc(r), 60 * 6e4));
}
function M_(e, t, r) {
  if (!(t?.enabled ?? oE(r))) return {
    timeout: F_,
    ...(e !== void 0 ? {
      onprogress: e
    } : {})
  };
  const s = Math.max(5e3, Math.min(Math.trunc(t?.timeoutMs ?? x_(r)), 30 * 6e4)),
    i = Math.max(s, Math.min(Math.trunc(t?.maxTotalTimeoutMs ?? aE(r)), 60 * 6e4));
  return {
    timeout: s,
    resetTimeoutOnProgress: !0,
    maxTotalTimeout: i,
    ...(e !== void 0 ? {
      onprogress: e
    } : {})
  };
}
function D_(e, t, r = Date.now()) {
  if (e.maxTotalTimeout === void 0) return e;
  const n = e.maxTotalTimeout - (r - t);
  return n <= 0 ? null : {
    ...e,
    timeout: Math.min(e.timeout, n),
    maxTotalTimeout: n
  };
}
function N_() {
  return new Error(B_);
}
function cE(e) {
  const t = e instanceof Error ? e.message : String(e);
  return fi(t);
}
function lE(e, t, r) {
  return r === void 0 ? "legacy" : r > t && e >= r - H_ ? "max_total" : "idle";
}
var U_,
  $_,
  F_,
  H_,
  B_,
  z_ = k({
    "mcp-tool-call-timeout.ts"() {
      "use strict";

      h(), pi(), ot(), U_ = 12e4, $_ = 60 * 6e4, F_ = 60 * 6e4, H_ = 5e3, B_ = "MCP error -32001: Request timed out";
    }
  });
function W_(e, t) {
  switch (e.type) {
    case "idle":
      return at;
    case "connecting":
      return at;
    case "connected":
      return e.stabilized ? e.probing || t?.getKeepaliveProbesEnabled?.() === !1 ? at : gE(t) : pE(t);
    case "dormant":
      return at;
    case "degraded":
      return e.probing ? at : _E(t);
    case "transient_failure":
      return new Map([["backoff_timer", {
        delayMs: e.nextDelayMs
      }]]);
    case "failed":
      return e.automaticRetry === !1 && t?.getRetryNonRetryableAutomatically?.() !== !0 || e.exhausted ? at : new Map([["periodic_retry_timer", {
        delayMs: e.periodicRetryDelayMs
      }]]);
    case "closed":
      return e.automaticRetry === !1 && t?.getRetryNonRetryableAutomatically?.() !== !0 || e.exhausted ? at : new Map([["periodic_retry_timer", {
        delayMs: e.periodicRetryDelayMs
      }]]);
    default:
      return e;
  }
}
function G_(e) {
  switch (e.type) {
    case "idle":
      return Zt;
    case "connecting":
      return K_;
    case "connected":
      return e.probing ? Tl : Zt;
    case "dormant":
      return Zt;
    case "degraded":
      return e.probing ? Tl : Zt;
    case "transient_failure":
      return Zt;
    case "failed":
      return Zt;
    case "closed":
      return Zt;
    default:
      return e;
  }
}
function uE(e) {
  return e?.getStabilityThresholdMs?.() ?? Gi();
}