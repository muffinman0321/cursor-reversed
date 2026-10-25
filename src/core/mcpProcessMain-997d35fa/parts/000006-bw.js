function bw(e, t, r, n, s, i) {
  if (n >= t.maxDepth) {
    const d = e?.constructor?.name ?? "Object";
    return r.dim(`[${d}]`);
  }
  if (s.has(e)) return r.dim("[Circular]");
  s.add(e);
  const o = Object.entries(e);
  if (o.length === 0) {
    const d = r.dim("{}");
    return s.delete(e), d;
  }
  const a = Math.min(o.length, t.maxEntries),
    c = o.slice(0, a).map(([d, f]) => {
      const p = Yt(f, t, r, n + 1, s, i.concat(d));
      return `${r.cyan(d)}: ${p}`;
    });
  o.length > a && c.push(r.dim(`... ${o.length - a} more`));
  const l = r.dim(", "),
    u = `${r.dim("{")}${c.join(l)}${r.dim("}")}`;
  return s.delete(e), u;
}
function ww(e = {}) {
  const t = gw(e),
    r = pw(fw(e.useColors)),
    n = e.console ?? console;
  return {
    log: (s, i) => {
      const o = [];
      t.includeTimestamp && o.push(r.dim(_w(i.timestamp)));
      const a = i.level.toUpperCase().padEnd(5);
      o.push(r.level(i.level, a));
      const c = i.level === "error" ? r.bold(i.message) : i.message;
      if (o.push(c), t.includeContextPath && L1(i.context)) {
        const f = i.context.getPath();
        f.length > 0 && o.push(r.dim(`ctx=${f.join("/")}`));
      }
      const l = new WeakSet();
      if (!L1(i.context) && i.context && Object.keys(i.context).length > 0) {
        const f = Yt(i.context, t, r, 0, l, ["context"]);
        o.push(`${r.dim("context=")}${f}`);
      }
      if (i.metadata && Object.keys(i.metadata).length > 0) {
        const f = Yt(i.metadata, t, r, 0, l, ["metadata"]);
        o.push(`${r.dim("meta=")}${f}`);
      }
      const u = [o.join(" ")];
      if (i.error !== void 0) {
        const f = Nc(i.error) ? C1(i.error, t, r, 0, l, ["error"]) : Yt(i.error, t, r, 0, l, ["error"]);
        if (u[0] = `${u[0]} ${r.dim("error=")}${f}`, Nc(i.error) && typeof i.error.stack == "string") {
          const p = i.error.stack.split(`
`).slice(1);
          for (const g of p) {
            const _ = g.trim();
            _ && u.push(`${t.indent}${r.dim(_)}`);
          }
        }
      }
      const d = u.join(`
`);
      switch (i.level) {
        case "debug":
        case "info":
          n.log(d);
          break;
        case "warn":
          n.warn(d);
          break;
        case "error":
          n.error(d);
          break;
        default:
          {
            const f = i.level;
            throw new Error(`Unhandled log level: ${f}`);
          }
      }
    }
  };
}
function Ew(e) {
  return e.get(B1);
}
function Aw(e) {
  function t(r, n) {
    const s = new Date();
    Ew(r).log(r, {
      ...n,
      timestamp: s,
      logger: e
    });
  }
  return {
    debug: (r, n, s) => {
      t(r, {
        level: "debug",
        message: n,
        context: r,
        metadata: s
      });
    },
    info: (r, n, s) => {
      t(r, {
        level: "info",
        message: n,
        context: r,
        metadata: s
      });
    },
    warn: (r, n, s) => {
      t(r, {
        level: "warn",
        message: n,
        context: r,
        metadata: s
      });
    },
    error: (r, n, s, i) => {
      t(r, {
        level: "error",
        message: n,
        context: r,
        error: s,
        metadata: i
      });
    }
  };
}
var M1,
  D1,
  N1,
  U1,
  $1,
  F1,
  H1,
  B1,
  Rw = k({
    "logger.ts"() {
      "use strict";

      h(), It(), M1 = 2, D1 = 6, N1 = 50, U1 = 40, $1 = 200, F1 = ww(), H1 = {
        log: (e, t) => F1.log(e, t)
      }, B1 = Jr(Symbol("loggerBackend"), H1);
    }
  });
import { context as z1, trace as Uc } from "@opentelemetry/api";
function W1(e, t) {
  const r = t.get(V1);
  for (const n in r) {
    const s = r[n];
    (typeof s == "string" || typeof s == "number" || typeof s == "boolean") && e.setAttribute(n, s);
  }
}
function Tw(e) {
  return Iw?.(e) ?? !1;
}
function G1(e) {
  return e.name || "anonymous-context";
}
function K1(e, t) {
  return t ? e.get(j1) || Tw(G1(e)) : !1;
}
function q1(e = "context-tracer") {
  return Uc.getTracer(e);
}
function kw(e, t) {
  const r = q1(),
    n = e.get(Ni);
  if (K1(e, n)) return e;
  const s = G1(e);
  let i;
  if (n) {
    const c = Uc.setSpan(z1.active(), n);
    i = r.startSpan(s, t, c);
  } else i = r.startSpan(s, t);
  W1(i, e);
  const o = Date.now();
  let a = e.with(Ni, i);
  return n || (a = a.with(Fc, i).with(Hc, o)), a;
}
function $c(e) {
  return e.get(Ni);
}
function Xt(e, t) {
  try {
    const r = q1(),
      n = $c(e);
    if (!n) return;
    const s = Uc.setSpan(z1.active(), n),
      i = r.startSpan(t, void 0, s);
    W1(i, e);
    const o = Date.now(),
      a = e.get(Hc),
      c = typeof a == "number" ? o - a : 0,
      l = `event.${t}`;
    (e.get(Fc) ?? n).setAttribute(l, c), i.setAttribute(l, c), i.end();
  } catch {}
}
function vr(e, t) {
  const r = $c(e),
    n = K1(e, r),
    s = kw(e, t),
    i = $c(s);
  return new Y1(s, i, !n);
}
var Ni,
  Fc,
  Hc,
  j1,
  V1,
  Iw,
  Pw,
  Y1,
  Ow = k({
    "otel.ts"() {
      "use strict";

      h(), O1(), Ni = Jr(Symbol("otel.span"), void 0), Fc = Jr(Symbol("otel.root_span"), void 0), Hc = Jr(Symbol("otel.root_start_ms"), void 0), j1 = Jr(Symbol("otel.suppress_child_spans"), !1), V1 = Jr(Symbol("otel.inheritable_span_attributes"), {}), Pw = Symbol.for("anysphere.context.activeOtelSpanAls"), Y1 = class {
        constructor(e, t, r = !0) {
          this.ctx = e, this.span = t, this.shouldEnd = r;
        }
        [Symbol.dispose]() {
          this.shouldEnd && this.span.end();
        }
      };
    }
  }),
  It = k({
    "index.ts"() {
      h(), lw(), hw(), O1(), Rw(), Ow();
    }
  });
import { execFile as Lw } from "node:child_process";
function Cw(e, t) {
  Bc.set(e, t);
}
async function xw(e) {
  const t = Bc.get(e);
  return t ? Mw(t.pid, t.startTime, t.unrelatedPids) : (console.log("No sandbox metadata found on child process"), []);
}
function X1(e, t, r) {
  return e === t ? "related" : r?.has(e) ? "probably_unrelated" : "maybe_related";
}
function Mw(e, t, r) {
  return new Promise(n => {
    try {
      const o = ["show", "--style", "ndjson", "--predicate", 'process=="kernel" AND eventMessage CONTAINS "Sandbox:" AND eventMessage contains "deny"', "--last", Math.ceil((new Date().getTime() - t.getTime()) / 1e3).toString()];
      mr(J1, "/usr/bin/log", o, (a, c) => {
        if (a) {
          n([{
            raw: a.message
          }]);
          return;
        }
        const l = c.split(/\r?\n/).filter(d => d.trim().length > 0),
          u = [];
        for (const d of l) try {
          const f = JSON.parse(d),
            p = f?.eventMessage ?? "";
          if (!p || typeof p != "string") continue;
          const g = /^Sandbox:\s+([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(p);
          if (g) {
            const [, m, v, A, y, b, S] = g,
              I = Number(v);
            u.push({
              timestamp: f.timestamp,
              processName: m.trim(),
              pid: I,
              decision: A.toLowerCase(),
              decisionCode: Number(y),
              operation: b,
              target: S,
              duplicateCount: 1,
              raw: p,
              relationship: X1(I, e, r)
            });
            continue;
          }
          const _ = /^(\d+) duplicate report for Sandbox: (.+)$/.exec(p);
          if (_) {
            const m = Number(_[1]),
              v = _[2],
              A = /^([^(]+)\((\d+)\)\s+([a-zA-Z-]+)\((\d+)\)\s+([^\s]+)\s+(.+)$/.exec(v);
            if (A) {
              const [, y, b, S, I, P, M] = A,
                F = Number(b);
              u.push({
                timestamp: f.timestamp,
                processName: y.trim(),
                pid: F,
                decision: S.toLowerCase(),
                decisionCode: Number(I),
                operation: P,
                target: M,
                duplicateCount: m,
                raw: p,
                relationship: X1(F, e, r)
              });
            } else u.push({
              timestamp: f.timestamp,
              duplicateCount: m,
              raw: p
            });
            continue;
          }
          u.push({
            timestamp: f.timestamp,
            raw: p
          });
        } catch {}
        n(u);
      });
    } catch (s) {
      n([{
        raw: String(s)
      }]);
    }
  });
}
var J1,
  Bc,
  Z1 = k({
    "seatbelt.ts"() {
      "use strict";

      h(), ze(), J1 = Lw, Bc = new WeakMap();
    }
  });
import * as Dw from "node:crypto";
import * as Zr from "node:fs";
import * as Nw from "node:os";
import * as ns from "node:path";
function Uw() {
  const e = process.env[rg]?.trim();
  return e ? ns.resolve(e) : ns.resolve(ns.join(Nw.homedir(), ".cursor", tg));
}
function $w(e) {
  let t;
  try {
    t = Zr.readdirSync(e);
  } catch {
    return;
  }
  const r = Date.now();
  for (const n of t) {
    if (!n.startsWith("sandbox-policy-")) continue;
    const s = ns.join(e, n);
    try {
      const i = Zr.statSync(s);
      if (!i.isFile()) continue;
      r - i.mtimeMs > ng && Zr.unlinkSync(s);
    } catch {}
  }
}
function Q1() {
  const e = Uw();
  Zr.mkdirSync(e, {
    recursive: !0,
    mode: 448
  });
  try {
    Zr.chmodSync(e, 448);
  } catch {}
  const t = Date.now();
  return t - zc >= sg && (zc = t, $w(e)), e;
}
function eg(e) {
  const t = Q1(),
    r = Dw.randomBytes(8).toString("hex"),
    n = ns.join(t, `sandbox-policy-${r}`);
  return Zr.writeFileSync(n, e, {
    encoding: "utf-8",
    mode: 384
  }), n;
}
var tg,
  rg,
  ng,
  sg,
  zc,
  Fw = k({
    "policy-file.ts"() {
      "use strict";

      h(), tg = "sandbox-policies", rg = "CURSOR_SANDBOX_POLICY_DIR", ng = 3600 * 1e3, sg = 900 * 1e3, zc = 0;
    }
  });
import { execFileSync as Hw, spawn as Wc } from "node:child_process";
import * as ig from "node:fs";
import { realpathSync as Bw } from "node:fs";
import * as Gc from "node:os";
import * as yr from "node:path";
function zw(e) {
  const t = Q1();
  return !e || e.length === 0 ? [t] : e.includes(t) ? e : [...e, t];
}
function Ww() {
  const e = Xc;
  return typeof e == "function" ? e() : e;
}
function Gw(e) {
  _c();
  const {
    sandboxBinaryPath: t,
    workspaceReadEnabled: r
  } = e;
  Yc || (Yc = t), r !== void 0 && (Xc = r);
}
function Kc() {
  return Yc;
}
function og(e) {
  process.platform === "linux" && Object.assign(e, gc(e));
}
function Kw(e) {
  if (e.type === "insecure_none") return;
  const t = e.networkPolicy;
  if (t === void 0 || !Lc(t)) return;
  const r = t.deny !== void 0 && t.deny.length > 0;
  if (!(t.default === "allow" && !r)) return {
    version: 1,
    ...t
  };
}
function qw(e = process.platform) {
  const t = [],
    r = new Set(),
    n = {};
  try {
    n.ripgrep = _c();
  } catch {}
  for (const s of d1(e, Gc.homedir(), n)) r.has(s) || (r.add(s), t.push(s));
  return t;
}
function ag(e) {
  return {
    ...e,
    additionalReadonlyPaths: zw(e.additionalReadonlyPaths)
  };
}
function jw(e) {
  const t = [],
    r = new Set();
  for (const n of e) {
    let s = n.trim();
    if (!s) continue;
    s === "~" ? s = Gc.homedir() : (s.startsWith("~/") || s.startsWith("~\\")) && (s = yr.join(Gc.homedir(), s.slice(2))), s = s.replace(/\/\*\*$/, "").replace(/\/\*$/, ""), s = s.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
    const i = yr.basename(s);
    if ((i.includes("*") || i.includes("?")) && (s = yr.dirname(s)), !s || s === ".") continue;
    const o = yr.normalize(s);
    r.has(o) || (r.add(o), t.push(o));
  }
  return t;
}
function cg(e, t, r) {
  let n;
  e.ignoreMapping && (n = s9(e.ignoreMapping, t, [], []));
  const s = n9(e.additionalReadonlyPaths, e.writeProtectionMapping, t),
    i = O7(e.readBoundary, r?.workspaceReadEnabled ?? Ww()),
    o = qw(),
    a = i === "workspace" ? jw(e.additionalReadPaths ?? []) : [],
    c = [...o],
    l = new Set(o);
  for (const d of a) l.has(d) || (l.add(d), c.push(d));
  const u = {
    cwd: t,
    readBoundary: i,
    hardcodedReadPaths: c,
    additionalReadonlyPaths: s,
    networkAccess: Lc(e.networkPolicy),
    ignoreMapping: n
  };
  return e.type === "workspace_readonly" ? {
    type: e.type,
    ...u
  } : {
    type: e.type,
    ...u,
    additionalReadwritePaths: e.additionalReadwritePaths || [],
    disableTmpWrite: e.disableTmpWrite || !1
  };
}
function Vw(e) {
  if (!(e.readBoundary !== "workspace" || e.type === "workspace_readwrite" && e.disableTmpWrite || process.platform === "win32")) return m7(e.cwd);
}
function Yw(e, t, r) {
  const n = y7(e);
  if (r) {
    const s = yc();
    for (const [i, o] of Object.entries(yc(e))) t[i] === s[i] && (n[i] = o);
  }
  return n;
}
function qc(e) {
  if (Pt !== null) return !!Pt;
  try {
    const t = Kc();
    return Ie.info(e, `[checkBinaryAvailable] Resolved binary path: ${t}`), t ? (Pt = ig.existsSync(t), Pt ? Ie.info(e, `[checkBinaryAvailable] Binary path exists: ${Pt}`) : (Qr = new Error(`Sandbox binary not found at ${t}`), Ie.info(e, `[checkBinaryAvailable] Binary not found at: ${t}`)), !!Pt) : (Qr = new Error("Sandbox binary path was not configured"), Pt = !1, Ie.info(e, "[checkBinaryAvailable] Binary path not set, returning false"), !1);
  } catch (t) {
    return Qr = t, Pt = !1, Ie.info(e, `[checkBinaryAvailable] Exception checking binary: ${t}`), !1;
  }
}
function jc(e) {
  if (Ce !== null) return Ce;
  const t = e ?? Di();
  if (Ie.info(t, "[isSandboxHelperSupported] Starting sandbox support check..."), !qc(t)) {
    const i = Qr?.message || "Binary check failed";
    return gt = i, Ie.info(t, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${i}`), Ce = !1, Ce;
  }
  if (process.platform === "win32") return gt = "Windows sandbox helper only provides network proxy, not filesystem isolation", Ie.info(t, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)"), Ce = !1, Ce;
  if (process.platform === "darwin") return gt = null, Ie.info(t, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`), Ce = !0, Ce;
  const {
    binaryPath: r,
    args: n,
    env: s
  } = lg(t, process.cwd());
  try {
    const i = Date.now();
    mr(Hw, r, n, {
      stdio: ["ignore", "ignore", "pipe"],
      timeout: Jc,
      env: s,
      shell: !1
    });
    const o = Date.now() - i;
    return gt = null, Ie.info(t, `[isSandboxHelperSupported] Preflight succeeded in ${o}ms, sandbox supported!`), Ce = !0, Ce;
  } catch (i) {
    const o = i;
    return ug(t, {
      message: o.message,
      status: o.status,
      stderrText: o.stderr?.toString?.() || ""
    });
  }
}
function lg(e, t) {
  const r = {
      sandbox: cg(ag({
        type: "workspace_readwrite"
      }), t)
    },
    n = String(Kc());
  Ie.info(e, `[sandboxPreflight] Running preflight with binary: ${n}`), Ie.info(e, `[sandboxPreflight] CWD: ${t}`);
  const s = {
    ...process.env
  };
  og(s);
  const i = eg(JSON.stringify(r));
  return {
    binaryPath: n,
    args: ["--policy", i, "--preflight-only", "--", "/bin/true"],
    env: s
  };
}
function ug(e, t) {
  const {
    message: r,
    status: n,
    stderrText: s
  } = t;
  return Ie.error(e, `[sandboxPreflight] Preflight failed: ${r}`), Ie.error(e, `[sandboxPreflight] Exit status: ${n}`), s && Ie.error(e, `[sandboxPreflight] Stderr: ${s}`), n === 2 ? gt = `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${s || "none"}` : gt = `Linux preflight failed: ${r || "unknown error"}. Exit status: ${n}. stderr: ${s || "none"}`, Ce = !1, !1;
}
async function Xw(e) {
  return en && Ce !== null ? Ce : (tn !== null || (tn = Jw(e).finally(() => {
    tn = null;
  })), tn);
}
async function Jw(e) {
  const t = e.ctx ?? Di();
  if (!Vc || !qc(t)) {
    const l = jc(t);
    return en = !0, l;
  }
  Ce !== null && Ie.info(t, `[primeSandboxHelperSupport] Re-probing from ${e.workspaceCwd}; the cached verdict (${Ce}) was measured from a different directory`);
  const r = e.timeoutMs ?? Jc,
    {
      binaryPath: n,
      args: s,
      env: i
    } = lg(t, e.workspaceCwd),
    o = Date.now(),
    a = await Zw({
      binaryPath: n,
      args: s,
      env: i,
      timeoutMs: r
    }),
    c = Date.now() - o;
  if (a.kind === "timeout") return gt = `Linux preflight rooted at ${e.workspaceCwd} did not finish within ${r}ms (sandbox setup for this workspace is slower than the terminal tool will wait). stderr: ${a.stderrText || "none"}`, Ie.error(t, `[primeSandboxHelperSupport] Preflight timed out after ${r}ms, treating sandbox as unsupported`), Ce = !1, en = !0, !1;
  if (a.kind === "failed") {
    const l = ug(t, {
      message: a.message,
      status: a.status,
      stderrText: a.stderrText
    });
    return en = !0, l;
  }
  return gt = null, Ie.info(t, `[primeSandboxHelperSupport] Preflight rooted at ${e.workspaceCwd} succeeded in ${c}ms, sandbox supported!`), Ce = !0, en = !0, !0;
}
function Zw(e) {
  return new Promise(t => {
    let r;
    try {
      r = mr(Wc, e.binaryPath, e.args, {
        stdio: ["ignore", "ignore", "pipe"],
        env: e.env,
        shell: !1,
        detached: !0,
        windowsHide: !0
      });
    } catch (a) {
      t({
        kind: "failed",
        message: a instanceof Error ? a.message : String(a),
        stderrText: ""
      });
      return;
    }
    let n = "";
    r.stderr?.on("data", a => {
      n += a.toString();
    });
    let s = !1;
    const i = setTimeout(() => {
      s || (s = !0, Qw(r), t({
        kind: "timeout",
        stderrText: n
      }));
    }, e.timeoutMs);
    i.unref?.();
    const o = a => {
      s || (s = !0, clearTimeout(i), t(a));
    };
    r.on("error", a => {
      o({
        kind: "failed",
        message: a.message,
        stderrText: n
      });
    }), r.on("close", (a, c) => {
      if (a === 0) {
        o({
          kind: "ok"
        });
        return;
      }
      o({
        kind: "failed",
        message: `preflight exited with code ${a}${c ? ` (signal ${c})` : ""}`,
        status: a,
        stderrText: n
      });
    });
  });
}
function Qw(e) {
  const t = e.pid;
  if (t !== void 0) try {
    process.kill(-t, "SIGKILL");
  } catch {
    try {
      e.kill("SIGKILL");
    } catch {}
  }
}
function e9(e, t = [], r = {}, n) {
  const s = Di();
  if (r.env = ec(r.env), !qc(s)) throw new Error(`Sandbox binary not available: ${Qr?.message || "binary not configured"}. Please build the binary or use 'insecure_none' policy.`);
  if (n.type === "insecure_none") return mr(Wc, e, t, {
    ...r,
    windowsHide: !0
  });
  if (n.type === "workspace_readwrite" || n.type === "workspace_readonly") return t9(e, t, r, n);
  throw new Error(`Unsupported sandbox policy: ${String(n)}`);
}
function t9(e, t, r, n) {
  if (n.type !== "workspace_readwrite" && n.type !== "workspace_readonly") throw new Error("Expected workspace_readwrite or workspace_readonly policy");
  const s = String(r.cwd ?? process.cwd()),
    i = n.sandboxWorkspaceRoot ?? s;
  let o = e,
    a = t;
  r.shell && (process.platform === "win32" ? (o = typeof r.shell == "string" ? r.shell : "cmd.exe", a = ["/c", `${e} ${t.join(" ")}`]) : (o = typeof r.shell == "string" ? r.shell : "/bin/sh", a = ["-c", `${e} ${t.join(" ")}`]));
  const c = cg(ag(n), i),
    l = Vw(c);
  l && (c.additionalReadwritePaths = [...(c.additionalReadwritePaths ?? []), l]);
  const u = Kw(n),
    d = {
      sandbox: c
    };
  u !== void 0 && (d.networkPolicy = u), n.networkPolicyStrict === !1 && (d.networkPolicyStrict = !1);
  const p = ["--policy", eg(JSON.stringify(d)), "--", o, ...a],
    g = process.platform === "linux" ? fp(process.env) : process.env,
    _ = process.platform === "linux" && r.env ? fp(r.env) : r.env,
    m = {
      ...g,
      ..._,
      CURSOR_SANDBOX: "native"
    };
  if (og(m), l) {
    const A = Yw(l, m, n.enableSharedBuildCache);
    Object.assign(m, A), m.__CURSOR_SANDBOX_OWNED_ENV = Object.keys(A).join(" "), m.__CURSOR_SANDBOX_TEMP_RESTORE = Object.entries(A).map(([y, b]) => `builtin export ${y}='${b.replace(/'/g, "'\\''")}'`).join("; ");
  }
  const v = {
    cwd: r.cwd || s,
    env: m,
    stdio: r.stdio || ["pipe", "pipe", "pipe"],
    detached: r.detached,
    windowsHide: !0
  };
  try {
    const A = new Date(),
      y = mr(Wc, String(Kc()), p, v);
    return fg && y.pid && Cw(y, {
      startTime: A,
      pid: y.pid
    }), y;
  } catch (A) {
    throw new Error(`Failed to spawn sandboxed process: ${A}`);
  }
}
function r9(e, t = r => ig.existsSync(r)) {
  if (Ri(e)) return !0;
  let r = yr.resolve(e);
  for (;;) {
    try {
      const s = yr.join(r, ".git");
      if (t(s)) return !0;
    } catch {}
    const n = yr.dirname(r);
    if (n === r) return !1;
    r = n;
  }
}
function n9(e, t, r) {
  const n = e && e.length > 0 ? R7(...e) : {},
    s = r9(r),
    i = !Vc || s ? t ?? {} : {},
    o = {
      ...n
    };
  for (const [a, c] of Object.entries(i)) o[a] ? o[a] = [...o[a], ...c] : o[a] = c;
  if (Object.keys(o).length !== 0) return dg(o, r, [], []);
}
function s9(e, t, r, n) {
  return dg(e, t, r, n);
}
function dg(e, t, r, n) {
  const s = {};
  for (const [i, o] of Object.entries(e)) {
    const a = i.startsWith("file://") ? i9(i) : i;
    s[a] = o;
    const c = o9(a);
    c !== a && (s[c] = o);
  }
  return s;
}
function i9(e) {
  let t = e.replace(/^file:\/\//, "");
  return t = decodeURIComponent(t), t.length > 1 && t.endsWith("/") && (t = t.slice(0, -1)), t;
}
function o9(e, t) {
  if (Ri(e)) return e;
  try {
    return (t ?? Bw)(e);
  } catch {
    return e;
  }
}
function hg() {
  return gt;
}
var fg,
  Vc,
  Ie,
  Yc,
  Xc,
  Pt,
  Qr,
  gt,
  Ce,
  en,
  tn,
  Jc,
  a9 = k({
    "helper.ts"() {
      "use strict";

      h(), It(), ze(), kt(), bc(), Oc(), Z1(), Cc(), Fw(), fg = process.platform === "darwin", Vc = process.platform === "linux", Ie = Aw("shell-exec:sandbox"), Xc = !0, Pt = null, Qr = null, gt = null, Ce = null, en = !1, tn = null, Jc = 15e3;
    }
  });
import { spawn as c9 } from "node:child_process";
import { accessSync as pg, constants as gg } from "node:fs";
function _g(e) {
  Gw(e);
}
function mg(e, t = [], r = {}, n) {
  if (r.env = ec(r.env), n.enableSharedBuildCache && (r = {
    ...r,
    env: {
      ...ec(process.env),
      ...yc(),
      ...r.env
    }
  }), n.type !== "insecure_none") {
    if (jc()) return e9(e, t, r, n);
    const s = hg();
    throw new Zc(`Sandbox policy '${n.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${s || "unknown"}`, s ?? void 0);
  }
  return l9(e, t, r);
}
function l9(e, t, r, n = {
  spawn: c9,
  spawnWorkload: mr
}) {
  return n.spawnWorkload(n.spawn, e, t, {
    ...r,
    windowsHide: !0
  });
}
function Ui(e) {
  return $i ? xw(e) : Promise.resolve([]);
}
function u9(e, t) {
  if ($i) try {
    pg("/usr/bin/sandbox-exec", gg.X_OK);
  } catch {
    return !1;
  }
  return jc(t?.ctx);
}
async function d9(e) {
  if ($i) try {
    pg("/usr/bin/sandbox-exec", gg.X_OK);
  } catch {
    return !1;
  }
  return Xw(e);
}
var Zc,
  $i,
  h9 = k({
    "sandbox.ts"() {
      "use strict";

      h(), ze(), kt(), bc(), a9(), Z1(), Zc = class extends Error {
        constructor(e, t) {
          super(e), this.reason = t, this.name = "SandboxUnsupportedError";
        }
      }, $i = process.platform === "darwin";
    }
  }),
  Sr = k({
    "index.ts"() {
      "use strict";

      h(), bc(), Oc(), Cc(), Y7(), cw(), h9();
    }
  });
function f9(e) {
  if (e.length === 0) return [];
  const t = [];
  let r = e[0].type,
    n = [e[0].data];
  for (let s = 1; s < e.length; s++) {
    const i = e[s];
    if (i.type === r) {
      n.push(i.data);
      continue;
    }
    t.push({
      type: r,
      data: Buffer.concat(n)
    }), r = i.type, n = [i.data];
  }
  return t.push({
    type: r,
    data: Buffer.concat(n)
  }), t;
}
function p9(e) {
  return e instanceof Error ? e : new Error(String(e));
}
function ss(e) {
  const t = new Ii();
  if (!e.bufferOutputEvents) {
    const i = (o, a) => {
      e.writable.write({
        type: o,
        data: a
      }).catch(() => {});
    };
    return e.stdout?.on("data", o => {
      const a = t.note(o);
      a !== void 0 && a.length > 0 && i("stdout", a);
    }), e.stderr?.on("data", o => {
      i("stderr", o);
    }), {
      get stdoutBytes() {
        return t.bytes;
      },
      get stdoutPrefix() {
        return t.stdoutPrefix;
      },
      async waitForOutput() {},
      async releaseHeldStdout() {
        const o = t.takeHeld();
        o !== void 0 && o.length > 0 && i("stdout", o);
      },
      dropHeldStdout() {
        t.takeHeld();
      },
      async flush() {
        await this.releaseHeldStdout();
      }
    };
  }
  const r = new vg(e.writable, e.outputLimiterOptions);
  let n;
  const s = Promise.all([g9(e.stdout, r, t), _9(e.stderr, "stderr", r)]).then(() => {}).catch(i => {
    n = i;
  });
  return {
    get stdoutBytes() {
      return t.bytes;
    },
    get stdoutPrefix() {
      return t.stdoutPrefix;
    },
    async waitForOutput() {
      if (await s, n !== void 0) throw p9(n);
    },
    async releaseHeldStdout() {
      const i = t.takeHeld();
      i !== void 0 && i.length > 0 && (await r.push("stdout", i));
    },
    dropHeldStdout() {
      t.takeHeld();
    },
    async flush() {
      await this.releaseHeldStdout(), await r.flush();
    }
  };
}
async function g9(e, t, r) {
  if (e) for await (const n of e) {
    const s = r.note(n);
    s !== void 0 && s.length > 0 && (await t.push("stdout", s));
  }
}
async function _9(e, t, r, n) {
  if (e) for await (const s of e) n?.(s), await r.push(t, s);
}
var Qc,
  vg,
  m9 = k({
    "output-limiter.ts"() {
      "use strict";

      h(), ze(), Qc = {
        flushIntervalMs: 50,
        maxBufferedBytes: 256 * 1024
      }, vg = class {
        constructor(e, t) {
          this.writable = e, this.flushIntervalMs = t?.flushIntervalMs ?? Qc.flushIntervalMs, this.maxBufferedBytes = t?.maxBufferedBytes ?? Qc.maxBufferedBytes;
        }
        pending = [];
        pendingBytes = 0;
        flushTimeout;
        flushPromise;
        flushIntervalMs;
        maxBufferedBytes;
        async push(e, t) {
          if (t.length !== 0) {
            if (this.pending.push({
              type: e,
              data: t
            }), this.pendingBytes += t.length, this.pendingBytes >= this.maxBufferedBytes) {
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
          for (const t of f9(e)) try {
            await this.writable.write(t);
          } catch {}
        }
      };
    }
  }),
  el,
  Ot,
  v9 = k({
    "types.ts"() {
      "use strict";

      h(), el = (e => (e.Zsh = "zsh", e.ZshLight = "zsh-light", e.Bash = "bash", e.PowerShell = "powershell", e.Naive = "naive", e))(el || {}), Ot = {
        TERM: "dumb",
        NO_COLOR: "1",
        FORCE_COLOR: "0",
        _ZO_DOCTOR: "0"
      };
    }
  }),
  Jt = k({
    "index.ts"() {
      "use strict";

      h(), m9(), v9();
    }
  });
import { spawn as y9 } from "node:child_process";
import S9 from "node:stream";
function b9(e) {
  return e.platform === "win32" ? "windows_tree" : e.detached ? "process_group" : "single_process";
}
function yg(e, t, r, n = {
  spawn: y9,
  killPid: process.kill.bind(process)
}) {
  const s = e.pid;
  if (s === void 0) return;
  const i = () => {
    try {
      e.kill(r);
    } catch {}
  };
  switch (t) {
    case "process_group":
      try {
        n.killPid(-s, r);
      } catch {
        i();
      }
      return;
    case "windows_tree":
      try {
        n.spawn("taskkill", ["/pid", String(s), "/t", "/f"], {
          stdio: "ignore",
          windowsHide: !0
        }).on("error", i);
      } catch {
        i();
      }
      return;
    case "single_process":
      i();
      return;
    default:
      {
        const o = t;
        throw new Error(`Unknown process tree kill mode: ${String(t)}`);
      }
  }
}
function Lt(e, t = [], r = {}, n, s) {
  const i = mg(e, t, {
    ...r,
    env: gc(r.env ?? process.env)
  }, n);
  if (s) {
    const o = b9({
        platform: process.platform,
        detached: r.detached === !0
      }),
      a = () => {
        if (!i.pid) return;
        yg(i, o, "SIGTERM");
        const c = setTimeout(() => {
          !i.killed && i.pid && yg(i, o, "SIGKILL");
        }, 1e3);
        o !== "process_group" && i.once("exit", () => {
          clearTimeout(c);
        });
      };
    s.aborted ? a() : (s.addEventListener("abort", a, {
      once: !0
    }), i.once("exit", () => {
      s.removeEventListener("abort", a);
    }));
  }
  return i;
}
function w9(e, t, r) {
  if (e) {
    try {
      process.kill(-e, t);
    } catch {
      return;
    }
    t === "SIGTERM" && r !== void 0 && r > 0 && setTimeout(() => {
      try {
        process.kill(-e, "SIGKILL");
      } catch {}
    }, r);
  }
}
function tl(e) {
  e?.on("error", () => {});
}
function rl(e, t) {
  return e === al && t === "";
}
function Sg() {
  return process.platform !== "win32";
}
function nl(e, t) {
  const r = e.stdio.at(5);
  r instanceof S9.Writable && (tl(r), r.end(`${t}\0`));
}
function sl(e, t) {
  e && (tl(e), e.write(t), e.end());
}
function il(e, t) {
  e && (tl(e), e.on("data", r => {
    t(r.toString());
  }));
}
function br(e) {
  const t = e.indexOf(`
`),
    r = e.substring(0, t),
    n = e.substring(t);
  return {
    cwd: r,
    rest: n
  };
}
function ol(e, t) {
  const r = `${t}
`,
    n = e.indexOf(r);
  return n >= 0 ? e.slice(n + r.length) : e;
}
function bg(e, t, r) {
  const n = `${t}
`;
  if (!e.startsWith(n)) return;
  const s = e.indexOf(`
${r}
`, n.length - 1);
  return s < 0 ? void 0 : e.slice(n.length, s + 1);
}