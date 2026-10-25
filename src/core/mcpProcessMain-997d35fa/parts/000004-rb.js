function rb(e) {
  if (!(process.platform !== "linux" || e === void 0 || e <= 0)) try {
    tb(`/proc/${e}/oom_score_adj`, "0");
  } catch {}
}
var nb = k({
  "oom-score-adj.ts"() {
    "use strict";

    h();
  }
});
import "node:fs/promises";
import { homedir as sb } from "node:os";
import { isAbsolute as ib, resolve as Ip } from "node:path";
import { fileURLToPath as ob } from "node:url";
function ab(e) {
  return e.replace(/^~(?=$|\/|\\)/, sb());
}
function cb(e) {
  if (!e.startsWith("file://")) return e;
  try {
    return ob(e);
  } catch {
    return e;
  }
}
function ac(e, t) {
  const r = ab(cb(e));
  return t && !ib(r) ? Ip(t, r) : Ip(r);
}
var lb = k({
  "path-utils.ts"() {
    "use strict";

    h();
  }
});
import { createHash as ub } from "node:crypto";
import { readFileSync as db } from "node:fs";
import { tmpdir as hb } from "node:os";
import Ei from "node:path";
import { PassThrough as fb } from "node:stream";
function cc(e) {
  return Buffer.from(Buffer.concat(e));
}
function pb() {
  try {
    return db(Np, "utf8");
  } catch {
    return;
  }
}
function gb(e) {
  return e?.readMountinfo ?? $p;
}
function _b(e) {
  return e.replace(/\\([0-7]{3})/g, (t, r) => String.fromCharCode(Number.parseInt(r, 8)));
}
function mb(e) {
  return e === "/" ? "/" : e.replace(/\/+$/, "");
}
function vb(e, t) {
  return t === "/" || e === t || e.startsWith(`${t}/`);
}
function yb(e) {
  return e === "fuse" || e === "fuseblk" || e.startsWith("fuse.");
}
function Sb(e) {
  const t = [];
  for (const r of e.split(`
`)) {
    if (r.length === 0) continue;
    const n = r.split(" ");
    if (n.length < 10) continue;
    let s = -1;
    for (let a = 6; a < n.length; a++) if (n[a] === "-") {
      s = a;
      break;
    }
    const i = n[4],
      o = s === -1 ? void 0 : n[s + 1];
    i === void 0 || o === void 0 || o.length === 0 || t.push({
      mountPoint: mb(_b(i)),
      fstype: o
    });
  }
  return t;
}
function bb(e) {
  return Fp === e && Pi !== void 0 || (Fp = e, Pi = Sb(e)), Pi;
}
function wb(e, t) {
  let r;
  for (const n of t) vb(e, n.mountPoint) && (r === void 0 || n.mountPoint.length >= r.mountPoint.length) && (r = n);
  return r;
}
function Ai(e, t) {
  const r = gb(t)();
  if (r === void 0) return !1;
  const n = wb(Ei.resolve(e), bb(r));
  return n !== void 0 && yb(n.fstype);
}
function Ri(e) {
  const t = Ei.resolve(e);
  return t === uc || t.startsWith(`${uc}/`);
}
function Pp(e) {
  const t = e?.processCwd ?? process.cwd();
  return (e?.platform ?? process.platform) === "linux" && Ai(t, e) ? e?.tmpdir ?? hb() : t;
}
function Eb(e, t, r, n) {
  const s = n?.platform ?? process.platform,
    i = r?.cwd;
  if (s !== "linux" || i === void 0 || r?.shell || !Ai(i, n)) return {
    command: e,
    args: [...t],
    options: r,
    hopped: !1
  };
  const o = Ei.resolve(i),
    a = Pp({
      processCwd: n?.processCwd,
      tmpdir: n?.tmpdir,
      platform: s,
      readMountinfo: n?.readMountinfo
    });
  return {
    command: "/bin/sh",
    args: ["-c", fc, dc, o, e, ...t],
    options: {
      ...r,
      cwd: a
    },
    hopped: !0,
    hopCwd: o
  };
}
function Op(e = process.env) {
  return e[Up] === "1";
}
function Lp(e) {
  return {
    cwdKind: Ri(e) ? "agent_store_fuse" : "fuse",
    cwdHash: ub("sha256").update(e, "utf8").digest("hex").slice(0, 12)
  };
}
function Cp(e, t = process.env) {
  return Op(t) && e !== void 0 && Ai(e);
}
function xp(e) {
  return `working directory is not accessible: ${Ei.resolve(e)}`;
}
function Ab(e) {
  return typeof e == "string" ? e === Vr : Buffer.from(e).equals(Buffer.from(Vr));
}
function Ti(e) {
  return Cp(e.cwd, e.env) && e.exitCode === Jn && e.stdoutBytes === Vr.length && Ab(e.stdoutPrefix);
}
function lc(e) {
  const t = new Error(xp(e));
  return t.code = "ENOENT", t;
}
function Rb(e, t) {
  return e instanceof Error && e.code === "ENOENT" && e.message === xp(t);
}
function Tb(e) {
  if (e.stdout == null) return {
    bytes: 0,
    prefix: Buffer.alloc(0)
  };
  const t = typeof e.stdout == "string" ? Buffer.from(e.stdout) : cc([e.stdout]);
  return {
    bytes: t.length,
    prefix: t.subarray(0, ki)
  };
}
function kb(e, t) {
  if (typeof e != "object" || e === null || !("status" in e)) return !1;
  const r = e,
    n = Tb(r);
  return Ti({
    exitCode: typeof r.status == "number" ? r.status : null,
    stdoutBytes: n.bytes,
    stdoutPrefix: n.prefix,
    cwd: t
  });
}
function Mp(e) {
  return typeof e == "object" && e !== null && "emit" in e && typeof e.emit == "function" && "on" in e && typeof e.on == "function" && "stdout" in e && "stdin" in e;
}
function Ib(e) {
  return typeof e == "object" && e !== null && "then" in e && typeof e.then == "function";
}
function Pb(e) {
  return typeof e == "object" && e !== null && !Mp(e) && "onData" in e && typeof e.onData == "function" && "onExit" in e && typeof e.onExit == "function";
}
function Ob(e, t) {
  const r = new Ii(),
    n = new fb();
  let s = !1,
    i;
  const o = e.stdout,
    a = e.emit.bind(e),
    c = p => {
      if (p) r.takeHeld();else {
        const g = r.takeHeld();
        g !== void 0 && !n.writableEnded && n.write(g);
      }
      n.writableEnded || n.end();
    },
    l = p => {
      const g = p?.[0];
      return g === null || typeof g == "number" ? g : null;
    },
    u = p => Ti({
      exitCode: l(p),
      stdoutBytes: r.bytes,
      stdoutPrefix: r.stdoutPrefix,
      cwd: t
    }),
    d = () => (s = !0, c(!0), a("error", lc(t))),
    f = () => {
      i !== void 0 && l(i) === Jn && (a("exit", ...i), i = void 0);
    };
  o && (o.on("data", p => {
    if (s) return;
    const g = r.note(p);
    if (g !== void 0) {
      n.write(g), f();
      return;
    }
    u(i) && d();
  }), o.on("error", p => {
    n.destroy(p);
  }), Object.defineProperty(e, "stdout", {
    configurable: !0,
    enumerable: !0,
    get() {
      return n;
    }
  })), e.emit = (p, ...g) => s ? p === "exit" || p === "close" ? !1 : a(p, ...g) : p === "exit" ? (i = g, l(g) !== Jn ? a(p, ...g) : u(g) ? d() : r.diverged || o == null ? (i = void 0, a(p, ...g)) : !1) : p === "close" ? u(g) || u(i) ? d() : (c(!1), f(), a(p, ...g)) : a(p, ...g);
}
function Lb(e, t) {
  const r = new Ii(),
    n = [],
    s = e.onData.bind(e),
    i = e.onExit.bind(e);
  e.onData = o => (n.push(o), s(a => {
    const c = typeof a == "string" ? Buffer.from(a) : a,
      l = r.note(c);
    l !== void 0 && o(typeof a == "string" ? l.toString("utf8") : l);
  })), e.onExit = o => i(a => {
    const c = r.takeHeld();
    if (Ti({
      exitCode: a.exitCode,
      stdoutBytes: r.bytes,
      stdoutPrefix: r.stdoutPrefix,
      cwd: t
    })) {
      o(a);
      return;
    }
    if (c !== void 0) for (const l of n) l(c);
    o(a);
  });
}
function Dp(e, t) {
  throw kb(e, t) ? lc(t) : e;
}
function Cb(e, t) {
  return Mp(e) ? (Ob(e, t), e) : Pb(e) ? (Lb(e, t), e) : Ib(e) ? e.then(r => r, r => Dp(r, t)) : e;
}
var uc,
  Np,
  Up,
  dc,
  Jn,
  Vr,
  hc,
  ki,
  Ii,
  fc,
  $p,
  Fp,
  Pi,
  Hp,
  pc,
  Bp = k({
    "safe-spawn-cwd.ts"() {
      "use strict";

      h(), uc = "/cursor/stores", Np = "/proc/self/mountinfo", Up = "CURSOR_SPAWN_CWD_HOP", dc = "cursor-fuse-cwd", Jn = 79, Vr = "cursor-fuse-cwd:cd", hc = Buffer.from(Vr), ki = 32, Ii = class {
        constructor() {
          this.held = Buffer.alloc(0), this.released = !1, this.seen = 0, this.prefix = Buffer.alloc(0);
        }
        get bytes() {
          return this.seen;
        }
        get stdoutPrefix() {
          return this.prefix;
        }
        get diverged() {
          return this.released;
        }
        note(e) {
          const t = Buffer.from(e);
          if (this.seen += t.length, this.prefix.length < ki) {
            const n = Math.min(t.length, ki - this.prefix.length);
            this.prefix = cc([this.prefix, t.subarray(0, n)]);
          }
          if (this.released) return t;
          const r = cc([this.held, t]);
          if (r.length <= hc.length && hc.subarray(0, r.length).equals(r)) {
            this.held = r;
            return;
          }
          return this.released = !0, this.held = Buffer.alloc(0), r;
        }
        takeHeld() {
          if (this.held.length === 0) {
            this.released = !0;
            return;
          }
          const e = this.held;
          return this.held = Buffer.alloc(0), this.released = !0, e;
        }
      }, fc = `cd "$1" || { printf %s '${Vr}'; exit ${Jn}; }; shift; exec "$@"`, $p = pb, Hp = "exec_daemon.spawn.cwd_hop", pc = "exec_daemon.spawn.cwd_hop_cd_failed";
    }
  });
import { spawn as xb } from "node:child_process";
import { AsyncSubject as zp, merge as Mb, Observable as Db, of as Wp, Subscription as Gp, timer as Nb } from "rxjs";
import { map as Ub, reduce as $b, retry as Fb } from "rxjs/operators";
function Kp(e, t, r) {
  r = r ?? {};
  let s = new Db(i => {
    const {
        encoding: o,
        timeout: a,
        ...c
      } = r,
      {
        cmd: l,
        args: u
      } = Ke(e, t),
      d = c.stdin;
    d && (delete c.stdin, c.stdio ??= ["pipe", "pipe", "pipe"]), c.stdio ??= ["ignore", "pipe", "pipe"];
    const f = xb(l, u, c);
    r.processInfo && f.pid !== void 0 && (r.processInfo.pid = f.pid);
    let p = null;
    a && a > 0 && (p = setTimeout(() => {
      f.killed || f.kill();
      const y = new jt(`Process timed out after ${a}ms`, -1, l, u);
      i.error(y);
    }, a));
    const g = y => b => {
        if (b.length < 1) return;
        r.echoOutput && (y === "stdout" ? process.stdout : process.stderr).write(b);
        let S = "<< String sent back was too long >>";
        try {
          typeof b == "string" ? S = b.toString() : S = b.toString(o || "utf8");
        } catch {
          S = `<< Lost chunk of process output for ${e} - length was ${b.length}>>`;
        }
        i.next({
          source: y,
          text: S
        });
      },
      _ = new Gp();
    if (d) if (f.stdin) {
      const y = f.stdin;
      _.add(d.subscribe({
        next: b => y.write(b),
        error: i.error.bind(i),
        complete: () => y.end()
      }));
    } else i.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
    let m = null,
      v = null,
      A = !1;
    return f.stdout ? (v = new zp(), f.stdout.on("data", g("stdout")), f.stdout.on("close", () => {
      v.next(!0), v.complete();
    })) : v = Wp(!0), f.stderr ? (m = new zp(), f.stderr.on("data", g("stderr")), f.stderr.on("close", () => {
      m.next(!0), m.complete();
    })) : m = Wp(!0), f.on("error", y => {
      A = !0, p && clearTimeout(p), i.error(y);
    }), f.on("close", y => {
      A = !0, p && clearTimeout(p);
      const b = Mb(v, m).pipe($b(S => !0, !0));
      y === 0 ? b.subscribe(() => i.complete()) : b.subscribe(() => {
        const S = new jt(`Process failed with exit code: ${y}`, y, l, u);
        i.error(S);
      });
    }), _.add(new Gp(() => {
      A || (p && clearTimeout(p), f.kill());
    })), _;
  });
  if (r.retries && r.retries > 0) {
    const i = r.retries,
      o = r.retryDelay ?? 1e3;
    s = s.pipe(Fb({
      count: i,
      delay: (a, c) => {
        if (a instanceof jt && a.exitCode !== 0) return Nb(o);
        throw a;
      }
    }));
  }
  return r.split ? s : s.pipe(Ub(i => i?.text));
}
function Hb(e) {
  return new Promise((t, r) => {
    let n = "";
    e.subscribe({
      next: s => {
        n += s;
      },
      error: s => {
        if (s instanceof jt) {
          const i = new jt(`${n}
${s.message}`, s.exitCode, s.command, s.args, n, s.stderr);
          r(i);
        } else {
          const i = new Error(`${n}
${s instanceof Error ? s.message : String(s)}`);
          r(i);
        }
      },
      complete: () => t(n)
    });
  });
}
function Bb(e) {
  return new Promise((t, r) => {
    let n = "",
      s = "";
    e.subscribe({
      next: i => {
        i.source === "stdout" ? n += i.text : s += i.text;
      },
      error: i => {
        if (i instanceof jt) {
          const o = new jt(`${n}
${i.message}`, i.exitCode, i.command, i.args, n, s);
          r(o);
        } else {
          const o = new Error(`${n}
${i instanceof Error ? i.message : String(i)}`);
          r(o);
        }
      },
      complete: () => t([n, s])
    });
  });
}
function qp(e, t, r) {
  return r?.split ? Bb(Kp(e, t, {
    ...(r ?? {}),
    split: !0
  })) : Hb(Kp(e, t, {
    ...(r ?? {}),
    split: !1
  }));
}
var jt,
  zb = k({
    "spawn-promise.ts"() {
      "use strict";

      h(), kp(), jt = class g2 extends Error {
        constructor(t, r, n, s, i, o) {
          super(t), this.name = "SpawnError", this.exitCode = r, this.code = r, this.stdout = i, this.stderr = o, this.command = n, this.args = s, Error.captureStackTrace && Error.captureStackTrace(this, g2);
        }
      };
    }
  });
import { accessSync as Wb, constants as Gb, statSync as Kb } from "node:fs";
function jp({
  workloadCgroupDir: e,
  hopCwd: t
}) {
  const r = `echo $$ 2>/dev/null > '${e}/cgroup.procs'; echo 0 2>/dev/null > /proc/$$/oom_score_adj; `;
  return t !== void 0 ? r + fc : `${r}exec "$0" "$@"`;
}
function qb(e) {
  try {
    return Kb(e).isDirectory() ? (Wb(`${e}/cgroup.procs`, Gb.W_OK), !0) : !1;
  } catch {
    return !1;
  }
}
function jb(e, t, r = qb) {
  return e !== "linux" || t === void 0 || !Yp.test(t) || t.includes("..") || !r(t) ? Xp : Object.freeze({
    kind: "armed",
    workloadCgroupDir: t,
    executable: "/bin/sh",
    argumentPrefix: Object.freeze(["-c", jp({
      workloadCgroupDir: t
    })])
  });
}
function Vb(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Yb(e, t) {
  return [t, ...e.slice(1)];
}
function Xb(e, t) {
  if (typeof e == "object" && e !== null && "pid" in e && typeof e.pid == "number") {
    t(e.pid);
    return;
  }
  typeof e == "object" && e !== null && "child" in e && typeof e.child == "object" && e.child !== null && "pid" in e.child && typeof e.child.pid == "number" && t(e.child.pid);
}
function Jb(e, t = rb) {
  return function (n, s, i, ...o) {
    const a = o[0],
      c = Op() && Vb(a) ? Eb(s, i, a) : void 0;
    let l = s,
      u = [...i],
      d = o;
    c?.hopped === !0 && c.hopCwd !== void 0 ? (d = Yb(o, c.options), e.kind === "armed" ? (l = "/bin/sh", u = ["-c", jp({
      workloadCgroupDir: e.workloadCgroupDir,
      hopCwd: c.hopCwd
    }), dc, c.hopCwd, s, ...i]) : (l = c.command, u = c.args)) : e.kind === "armed" && (l = e.executable, u = [...e.argumentPrefix, s, ...i]);
    let f;
    try {
      f = n(l, u, ...d);
    } catch (p) {
      throw c?.hopped === !0 && c.hopCwd !== void 0 && Dp(p, c.hopCwd), p;
    }
    return Xb(f, t), c?.hopped === !0 && c.hopCwd !== void 0 ? Cb(f, c.hopCwd) : f;
  };
}
var Vp,
  Yp,
  Xp,
  Jp,
  mr,
  Zb = k({
    "workload-spawn.ts"() {
      "use strict";

      h(), nb(), Bp(), Vp = "CURSOR_WORKLOAD_CGROUP", Yp = /^\/sys\/fs\/cgroup\/[A-Za-z0-9_/.-]+$/, Xp = Object.freeze({
        kind: "direct"
      }), Jp = jb(process.platform, process.env[Vp]), mr = Jb(Jp);
    }
  });
function Qb(e) {
  return e.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
}
var e7 = k({
    "workspace-paths.ts"() {
      "use strict";

      h();
    }
  }),
  ze = k({
    "index.ts"() {
      h(), kp(), lb(), Bp(), zb(), Zb(), e7(), eb();
    }
  });
import { delimiter as Zp, dirname as t7, isAbsolute as r7 } from "node:path";
function n7() {
  const e = Ke("rg", []).cmd;
  return e !== "rg" ? e : void 0;
}
function Qp(e) {
  if (!e) throw new Error("configureRipgrepPath: path must not be empty");
  Vt = e;
}
function e1(e) {
  const t = Object.keys(e).filter(r => r.toLowerCase() === "path");
  if (t.length !== 0) return process.platform === "win32" ? t.find(r => r === "Path") ?? t[0] : t.find(r => r === "PATH") ?? t[0];
}
function s7(e) {
  const t = e1(e);
  return t !== void 0 ? e[t] ?? "" : "";
}
function i7(e, t) {
  const r = e1(e) ?? (process.platform === "win32" ? "Path" : "PATH"),
    n = {
      ...e
    };
  for (const s of Object.keys(n)) s !== r && s.toLowerCase() === "path" && delete n[s];
  return n[r] = t, n;
}
function o7(e, t) {
  const r = t7(t);
  if (!r || r === ".") return e;
  const n = s7(e).split(Zp).filter(Boolean),
    s = [r, ...n.filter(i => i !== r)].join(Zp);
  return i7(e, s);
}
function gc(e) {
  return !Vt || !r7(Vt) ? e : {
    ...o7(e, Vt),
    CURSOR_RIPGREP_PATH: Vt
  };
}
function _c() {
  if (!Vt) throw new Error("Ripgrep path not configured. Call configureRipgrepPath() at startup.");
  return Vt;
}
function t1() {
  return Vt !== void 0;
}
var Vt,
  a7 = k({
    "ripgrep.ts"() {
      "use strict";

      h(), ze();
    }
  });
function mc(e) {
  return n1 ? !1 : !!e?.SUDO_ASKPASS;
}
function vc(e) {
  return mc(e) ? `${s1}; ` : "";
}
function r1(e) {
  const t = [];
  let r = 0;
  for (; r < e.length;) {
    const n = r === 0 || e.slice(Math.max(0, r - 2), r) === "&&" || e.slice(Math.max(0, r - 2), r) === "||" || e[r - 1] === "|" || e[r - 1] === ";",
      s = Math.max(0, r - 10),
      i = e.slice(s, r),
      o = /(?:&&|\|\||[|;])\s*$/.test(i) || r === 0 && /^\s*$/.test(i);
    if ((n || o) && e.slice(r, r + 4) === "sudo") {
      const a = r + 4;
      if (a >= e.length || /\s/.test(e[a])) {
        let c = a;
        for (; c < e.length && /\s/.test(e[c]);) c++;
        let l = !1;
        if (c < e.length && e[c] === "-") {
          let u = c + 1;
          for (; u < e.length && /[^\s]/.test(e[u]);) u++;
          const d = e.slice(c, u);
          l = /^-[a-zA-Z]*A[a-zA-Z]*$/.test(d);
        }
        l ? (t.push("sudo"), r = a) : (t.push("sudo -A"), r = a);
        continue;
      }
    }
    t.push(e[r]), r++;
  }
  return t.join("");
}
var n1,
  s1,
  c7 = k({
    "sudo.ts"() {
      "use strict";

      h(), n1 = process.platform === "win32", s1 = "alias sudo='sudo -A'";
    }
  }),
  kt = k({
    "index.ts"() {
      "use strict";

      h(), W5(), K5(), J5(), a7(), c7();
    }
  });
import { randomBytes as l7 } from "node:crypto";
import { lstatSync as u7, mkdirSync as d7 } from "node:fs";
import { tmpdir as i1 } from "node:os";
import { join as ce, resolve as h7 } from "node:path";
function f7() {
  return l7(16).toString("hex");
}
function p7() {
  return Sc || (Sc = f7()), Sc;
}
function g7(e, t) {
  const r = u7(e);
  return r.isDirectory() && r.uid === t && (r.mode & 18) === 0;
}
function _7(e) {
  try {
    d7(e, {
      mode: 448
    });
  } catch (t) {
    if (t.code !== "EEXIST") throw t;
  }
}
function m7(e) {
  return o1(e, {
    create: !0
  });
}
function v7(e) {
  return o1(e, {
    create: !1
  });
}
function o1(e, {
  create: t
}) {
  const r = process.getuid?.();
  if (r === void 0) return;
  const n = ce(i1(), `cursor-sandbox-${Qb(h7(e))}`);
  try {
    for (const s of [n, ce(n, "tmp")]) if (t && _7(s), !g7(s, r)) return;
    return n;
  } catch {
    return;
  }
}
function y7(e) {
  const t = ce(e, "tmp");
  return {
    TMPDIR: t,
    TMP: t,
    TEMP: t,
    TMPPREFIX: ce(t, "sh-")
  };
}
function yc(e = ce(i1(), a1, p7())) {
  return {
    NPM_CONFIG_CACHE: ce(e, "npm"),
    PNPM_STORE_PATH: ce(e, "pnpm-store"),
    GOCACHE: ce(e, "go-build"),
    GOMODCACHE: ce(e, "go-mod"),
    CARGO_TARGET_DIR: ce(e, "cargo-target"),
    PIP_CACHE_DIR: ce(e, "pip"),
    UV_CACHE_DIR: ce(e, "uv"),
    BUN_INSTALL_CACHE_DIR: ce(e, "bun"),
    YARN_CACHE_FOLDER: ce(e, "yarn"),
    npm_config_devdir: ce(e, "node-gyp"),
    PLAYWRIGHT_BROWSERS_PATH: ce(e, "playwright"),
    PUPPETEER_CACHE_DIR: ce(e, "puppeteer"),
    TURBO_CACHE_DIR: ce(e, "turbo"),
    GRADLE_USER_HOME: ce(e, "gradle"),
    CONDA_PKGS_DIRS: ce(e, "conda"),
    POETRY_CACHE_DIR: ce(e, "poetry"),
    GEM_SPEC_CACHE: ce(e, "gem-specs"),
    BUNDLE_PATH: ce(e, "bundle"),
    COMPOSER_HOME: ce(e, "composer"),
    HOMEBREW_CACHE: ce(e, "homebrew"),
    CYPRESS_CACHE_FOLDER: ce(e, "cypress"),
    NX_CACHE_DIRECTORY: ce(e, "nx"),
    NUGET_PACKAGES: ce(e, "nuget"),
    CCACHE_DIR: ce(e, "ccache"),
    CP_HOME_DIR: ce(e, "cocoapods")
  };
}
var a1,
  Sc,
  Oi,
  bc = k({
    "cache-env.ts"() {
      "use strict";

      h(), ze(), a1 = "cursor-sandbox-cache", Oi = 'builtin eval "${__CURSOR_SANDBOX_TEMP_RESTORE:-}" 2>/dev/null; ';
    }
  }),
  S7 = Q2({
    "index.js"(e, t) {
      h();
      function r(E) {
        return Array.isArray(E) ? E : [E];
      }
      var n = void 0,
        s = "",
        i = " ",
        o = "\\",
        a = /^\s+$/,
        c = /(?:[^\\]|^)\\$/,
        l = /^\\!/,
        u = /^\\#/,
        d = /\r?\n/g,
        f = /^\.{0,2}\/|^\.{1,2}$/,
        p = /\/$/,
        g = "/",
        _ = "node-ignore";
      typeof Symbol < "u" && (_ = Symbol.for("node-ignore"));
      var m = _,
        v = (E, x, U) => (Object.defineProperty(E, x, {
          value: U
        }), U),
        A = /([0-z])-([0-z])/g,
        y = () => !1,
        b = E => E.replace(A, (x, U, K) => U.charCodeAt(0) <= K.charCodeAt(0) ? x : s),
        S = E => {
          const {
            length: x
          } = E;
          return E.slice(0, x - x % 2);
        },
        I = [[/^\uFEFF/, () => s], [/((?:\\\\)*?)(\\?\s+)$/, (E, x, U) => x + (U.indexOf("\\") === 0 ? i : s)], [/(\\+?)\s/g, (E, x) => {
          const {
            length: U
          } = x;
          return x.slice(0, U - U % 2) + i;
        }], [/[\\$.|*+(){^]/g, E => `\\${E}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function () {
          return /\/(?!$)/.test(this) ? "^" : "(?:^|\\/)";
        }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (E, x, U) => x + 6 < U.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (E, x, U) => {
          const K = U.replace(/\\\*/g, "[^\\/]*");
          return x + K;
        }], [/\\\\\\(?=[$.|*+(){^])/g, () => o], [/\\\\/g, () => o], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (E, x, U, K, ue) => x === o ? `\\[${U}${S(K)}${ue}` : ue === "]" && K.length % 2 === 0 ? `[${b(U)}${K}]` : "[]"], [/(?:[^*])$/, E => /\/$/.test(E) ? `${E}$` : `${E}(?=$|\\/$)`]],
        P = /(^|\\\/)?\\\*$/,
        M = "regex",
        F = "checkRegex",
        H = "_",
        z = {
          [M](E, x) {
            return `${x ? `${x}[^/]+` : "[^/]*"}(?=$|\\/$)`;
          },
          [F](E, x) {
            return `${x ? `${x}[^/]*` : "[^/]*"}(?=$|\\/$)`;
          }
        },
        Z = E => I.reduce((x, [U, K]) => x.replace(U, K.bind(E)), E),
        Q = E => typeof E == "string",
        C = E => E && Q(E) && !a.test(E) && !c.test(E) && E.indexOf("#") !== 0,
        R = E => E.split(d).filter(Boolean),
        T = class {
          constructor(E, x, U, K, ue, ht) {
            this.pattern = E, this.mark = x, this.negative = ue, v(this, "body", U), v(this, "ignoreCase", K), v(this, "regexPrefix", ht);
          }
          get regex() {
            const E = H + M;
            return this[E] ? this[E] : this._make(M, E);
          }
          get checkRegex() {
            const E = H + F;
            return this[E] ? this[E] : this._make(F, E);
          }
          _make(E, x) {
            const U = this.regexPrefix.replace(P, z[E]),
              K = this.ignoreCase ? new RegExp(U, "i") : new RegExp(U);
            return v(this, x, K);
          }
        },
        O = ({
          pattern: E,
          mark: x
        }, U) => {
          let K = !1,
            ue = E;
          ue.indexOf("!") === 0 && (K = !0, ue = ue.substr(1)), ue = ue.replace(l, "!").replace(u, "#");
          const ht = Z(ue);
          return new T(E, x, ue, U, K, ht);
        },
        L = class {
          constructor(E) {
            this._ignoreCase = E, this._rules = [];
          }
          _add(E) {
            if (E && E[m]) {
              this._rules = this._rules.concat(E._rules._rules), this._added = !0;
              return;
            }
            if (Q(E) && (E = {
              pattern: E
            }), C(E.pattern)) {
              const x = O(E, this._ignoreCase);
              this._added = !0, this._rules.push(x);
            }
          }
          add(E) {
            return this._added = !1, r(Q(E) ? R(E) : E).forEach(this._add, this), this._added;
          }
          test(E, x, U) {
            let K = !1,
              ue = !1,
              ht;
            this._rules.forEach(Mn => {
              const {
                negative: ur
              } = Mn;
              ue === ur && K !== ue || ur && !K && !ue && !x || !Mn[U].test(E) || (K = !ur, ue = ur, ht = ur ? n : Mn);
            });
            const xn = {
              ignored: K,
              unignored: ue
            };
            return ht && (xn.rule = ht), xn;
          }
        },
        D = (E, x) => {
          throw new x(E);
        },
        N = (E, x, U) => Q(E) ? E ? N.isNotRelative(E) ? U(`path should be a \`path.relative()\`d string, but got "${x}"`, RangeError) : !0 : U("path must not be empty", TypeError) : U(`path must be a string, but got \`${x}\``, TypeError),
        W = E => f.test(E);
      N.isNotRelative = W, N.convert = E => E;
      var he = class {
          constructor({
            ignorecase: E = !0,
            ignoreCase: x = E,
            allowRelativePaths: U = !1
          } = {}) {
            v(this, m, !0), this._rules = new L(x), this._strictPathCheck = !U, this._initCache();
          }
          _initCache() {
            this._ignoreCache = Object.create(null), this._testCache = Object.create(null);
          }
          add(E) {
            return this._rules.add(E) && this._initCache(), this;
          }
          addPattern(E) {
            return this.add(E);
          }
          _test(E, x, U, K) {
            const ue = E && N.convert(E);
            return N(ue, E, this._strictPathCheck ? D : y), this._t(ue, x, U, K);
          }
          checkIgnore(E) {
            if (!p.test(E)) return this.test(E);
            const x = E.split(g).filter(Boolean);
            if (x.pop(), x.length) {
              const U = this._t(x.join(g) + g, this._testCache, !0, x);
              if (U.ignored) return U;
            }
            return this._rules.test(E, !1, F);
          }
          _t(E, x, U, K) {
            if (E in x) return x[E];
            if (K || (K = E.split(g).filter(Boolean)), K.pop(), !K.length) return x[E] = this._rules.test(E, U, M);
            const ue = this._t(K.join(g) + g, x, U, K);
            return x[E] = ue.ignored ? ue : this._rules.test(E, U, M);
          }
          ignores(E) {
            return this._test(E, this._ignoreCache, !1).ignored;
          }
          createFilter() {
            return E => !this.ignores(E);
          }
          filter(E) {
            return r(E).filter(this.createFilter());
          }
          test(E) {
            return this._test(E, this._testCache, !0);
          }
        },
        q = E => new he(E),
        me = E => N(E && N.convert(E), E, y),
        se = () => {
          const E = U => /^\\\\\?\\/.test(U) || /["<>|\u0000-\u001F]+/u.test(U) ? U : U.replace(/\\/g, "/");
          N.convert = E;
          const x = /^[a-z]:\//i;
          N.isNotRelative = U => x.test(U) || W(U);
        };
      typeof process < "u" && process.platform === "win32" && se(), t.exports = q, q.default = q, t.exports.isPathValid = me, v(t.exports, Symbol.for("setupWindows"), se);
    }
  });
import { existsSync as b7, lstatSync as c1, statSync as l1 } from "node:fs";
import { stat as w7 } from "node:fs/promises";
import wc from "node:os";
import { dirname as E7, join as Li, relative as u1, resolve as A7, sep as Ec } from "node:path";
function d1(e = process.platform, t = wc.homedir(), r = {}) {
  const n = [];
  for (const s of m1) {
    if (s.platform !== e) continue;
    if (s.scope === "global") {
      n.push(s.path);
      continue;
    }
    const i = s.scope === "bundled" ? r[s.path] : Li(t, s.path);
    if (i) try {
      let o;
      switch (s.scope) {
        case "home":
          o = c1(i).isFile();
          break;
        case "home-dir":
          o = c1(i).isDirectory();
          break;
        case "bundled":
          o = l1(i).isFile();
          break;
      }
      o && n.push(i);
    } catch {}
  }
  return n;
}
function R7(...e) {
  const t = {};
  for (const r of e) {
    let n = !1;
    try {
      n = b7(r) && l1(r).isDirectory();
    } catch {}
    if (n) t[r] || (t[r] = []), t[r].push("**");else {
      const s = r.lastIndexOf("/"),
        i = s > 0 ? r.slice(0, s) : "/",
        o = s >= 0 ? r.slice(s + 1) : r;
      t[i] || (t[i] = []), o ? t[i].push(o, `${o}/**`) : t[i].push("**");
    }
  }
  return t;
}
function T7(e) {
  const t = pt.filter(r => r.type === "workspace").map(r => r.pattern);
  return {
    [e]: t
  };
}
function k7(e) {
  const t = pt.filter(r => r.type === "git").map(r => r.pattern);
  return {
    [e]: t
  };
}
function I7(e) {
  const t = pt.filter(r => r.type === "worktree").map(r => r.pattern);
  return {
    [e]: t
  };
}
function P7() {
  if (Ic.length !== 0) return {
    version: 1,
    deny: [...Ic]
  };
}
function O7(e, t) {
  return t ? e ?? "system" : "system";
}
function L7(e) {
  const t = P7(),
    r = wc.homedir(),
    n = [];
  for (const s of pt) switch (s.type) {
    case "workspace":
      break;
    case "git":
      break;
    case "worktree":
      break;
    case "absolute":
      {
        n.push(s.pattern);
        break;
      }
    case "home":
      {
        r.length > 0 && n.push(Li(r, s.pattern));
        break;
      }
    default:
      {
        const i = s.type;
        throw new Error(`Unknown entry type: ${i}`);
      }
  }
  return {
    type: "workspace_readwrite",
    additionalReadonlyPaths: n,
    writeProtectionMapping: T7(e),
    ...(t && {
      networkPolicy: t
    }),
    networkPolicyStrict: !0
  };
}
function C7() {
  return Zn === null && (Zn = (0, Rc.default)({
    ignoreCase: !0
  }), Zn.add(pt.filter(e => e.type === "workspace").map(e => e.pattern))), Zn;
}
function x7() {
  return Qn === null && (Qn = (0, Rc.default)({
    ignoreCase: !0
  }), Qn.add(pt.filter(e => e.type === "git").map(e => e.pattern))), Qn;
}
async function M7(e) {
  try {
    const t = await qp("git", ["rev-parse", "--git-common-dir"], {
      cwd: e
    });
    return E7(A7(e, t.trim()));
  } catch {
    return null;
  }
}
function D7() {
  if (xi !== null) return xi;
  const e = wc.homedir(),
    t = [];
  for (const r of pt) switch (r.type) {
    case "absolute":
      t.push(r.pattern);
      break;
    case "home":
      e.length > 0 && t.push(Li(e, r.pattern));
      break;
    default:
      break;
  }
  return xi = t, t;
}
async function N7(e) {
  const t = Mi.get(e);
  if (t) return t;
  if (!((await w7(Li(e, ".git")).catch(() => null))?.isFile() ?? !1)) {
    const o = {
      isWorktree: !1,
      gitDirParent: e
    };
    return Mi.set(e, o), o;
  }
  const i = {
    isWorktree: !0,
    gitDirParent: (await M7(e)) ?? e
  };
  return Mi.set(e, i), i;
}
function h1(e) {
  if (!e.endsWith(Ec)) return e;
  const t = e.slice(0, -1);
  return t === "" || process.platform === "win32" && /^[a-zA-Z]:$/.test(t) ? e : t;
}
function f1(e) {
  return e.endsWith(Ec) ? e : e + Ec;
}
function Ci(e, t) {
  const r = h1(t);
  if (Pc) {
    const n = e.toLowerCase(),
      s = r.toLowerCase();
    return n === s || n.startsWith(f1(s));
  }
  return e === r || e.startsWith(f1(r));
}
function Ac(e, t) {
  const r = h1(e);
  return Pc ? u1(r.toLowerCase(), t.toLowerCase()).replace(/\\/g, "/") : u1(r, t).replace(/\\/g, "/");
}
async function U7(e, t) {
  if (Ci(e, t)) {
    const s = Ac(t, e);
    if (C7().ignores(s)) return !0;
  }
  const {
    isWorktree: r,
    gitDirParent: n
  } = await N7(t);
  if (Ci(e, n)) {
    const s = Ac(n, e);
    if (x7().ignores(s)) return !0;
  }
  if (r && Ci(e, t) && Ac(t, e) === ".git") return !0;
  for (const s of D7()) if (Ci(e, s)) return !0;
  return !1;
}