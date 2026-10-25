var O9 = class extends NT {
  constructor(e, n, a, r, s, o, i, l, m, d) {
    super(e, n, a, r, i, l, m, d), this._terminalService = s, this._terminalShellIntegrationService = o, this._integratedTerminalInstances = new K3e(), this._terminalDisposedListener = this._register(new va());
  }
  createDebugAdapter(e, n) {
    return e instanceof fd ? new dK(this.convertExecutableToDto(e), n.type) : e instanceof Ed ? new x3e(this.convertServerToDto(e)) : e instanceof A_ ? new B3e(this.convertPipeServerToDto(e)) : super.createDebugAdapter(e, n);
  }
  daExecutableFromPackage(e, n) {
    const a = dK.platformAdapterExecutable(n.getAllExtensionDescriptions(), e.type);
    if (a) return new fd(a.command, a.args, a.options);
  }
  createSignService() {
    return new iK();
  }
  async $runInTerminal(e, n) {
    if (e.kind === "integrated") {
      this._terminalDisposedListener.value || (this._terminalDisposedListener.value = this._terminalService.onDidCloseTerminal(g => {
        this._integratedTerminalInstances.onTerminalClosed(g);
      }));
      const a = await this._configurationService.getConfigProvider(),
        r = this._terminalService.getDefaultShell(!0),
        s = this._terminalService.getDefaultShellArgs(!0),
        o = e.title || h(2945, null),
        i = JSON.stringify({
          shell: r,
          shellArgs: s
        });
      let l = await this._integratedTerminalInstances.checkout(i, o),
        m,
        d = !1;
      if (l) m = e.cwd;else {
        const g = {
          shellPath: r,
          shellArgs: s,
          cwd: e.cwd,
          name: o,
          iconPath: new gt("debug")
        };
        d = !0, l = this._terminalService.createTerminalFromOptions(g, {
          isFeatureTerminal: !0,
          forceShellIntegration: !0,
          useShellEnvironment: !0
        }), this._integratedTerminalInstances.insert(l, i);
      }
      l.show(!0);
      const u = await l.processId;
      if (d) {
        let g;
        (R => {
          R[R.DataDebounce = 500] = "DataDebounce", R[R.MaxDelay = 5e3] = "MaxDelay";
        })(g || (g = {}));
        const v = new ke();
        await new Promise(R => {
          const E = v.add(new yo(R, 500));
          v.add(this._terminalService.onDidWriteTerminalData(S => {
            S.terminal === l && E.schedule();
          })), v.add(this._terminalShellIntegrationService.onDidChangeTerminalShellIntegration(S => {
            S.terminal === l && R();
          })), v.add(So(R, 5e3));
        }), v.dispose();
      } else if (l.state.isInteractedWith && !l.shellIntegration && (l.sendText(""), await qa(200)), a.getConfiguration("debug.terminal").get("clearBeforeReusing")) {
        let g;
        if (r.indexOf("powershell") >= 0 || r.indexOf("pwsh") >= 0 || r.indexOf("cmd.exe") >= 0 ? g = "cls" : r.indexOf("bash") >= 0 ? g = "clear" : _n ? g = "cls" : g = "clear", l.shellIntegration) {
          const v = new ke(),
            R = l.shellIntegration.executeCommand(g);
          await new Promise(E => {
            v.add(this._terminalShellIntegrationService.onDidEndTerminalShellExecution(S => {
              S.execution === R && E();
            })), v.add(So(E, 500));
          }), v.dispose();
        } else l.sendText(g), await qa(200);
      }
      const p = V3e(r, e.args, !!e.argsCanBeInterpretedByShell, m, e.env);
      l.shellIntegration ? l.shellIntegration.executeCommand(p) : l.sendText(p);
      const _ = this.onDidTerminateDebugSession(g => {
        g.id === n && (this._integratedTerminalInstances.free(l), _.dispose());
      });
      return u;
    } else if (e.kind === "external") return W3e(e, await this._configurationService.getConfigProvider());
    return super.$runInTerminal(e, n);
  }
};
O9 = J([L(0, ze), L(1, _r), L(2, Xs), L(3, er), L(4, js), L(5, u9), L(6, Bi), L(7, Nm), L(8, Mr), L(9, su)], O9);
var GT = void 0;
function W3e(e, n) {
  if (!GT) if (_n) GT = new aK();else if (Ia) GT = new w3e();else if (oa) GT = new sK();else throw new Error("external terminals not supported on this platform");
  const a = n.getConfiguration("terminal");
  return GT.runInTerminal(e.title, e.cwd, e.args, e.env || {}, a.external || {});
}
var uK = class V_e {
  constructor() {
    this._terminalInstances = new Map();
  }
  async checkout(n, a, r = !1) {
    const o = [...this._terminalInstances.entries()].map(([i, l]) => Ro(async m => {
      if (i.name !== a || l.lastUsedAt !== -1 && (await H3e(await i.processId))) return null;
      const d = Date.now();
      return l.lastUsedAt + V_e.minUseDelay > d || m.isCancellationRequested ? null : l.config !== n ? (r && i.dispose(), null) : (l.lastUsedAt = d, i);
    }));
    return await kfe(o, i => !!i);
  }
  insert(n, a) {
    this._terminalInstances.set(n, {
      lastUsedAt: Date.now(),
      config: a
    });
  }
  free(n) {
    const a = this._terminalInstances.get(n);
    a && (a.lastUsedAt = -1);
  }
  onTerminalClosed(n) {
    this._terminalInstances.delete(n);
  }
};
uK.minUseDelay = 1e3;
var K3e = uK;
T(), T(), T(), T();
var pK = new nt(() => {
    const e = new Intl.Collator(void 0, {
      numeric: !0,
      sensitivity: "base"
    });
    return {
      collator: e,
      collatorIsNumeric: e.resolvedOptions().numeric
    };
  }),
  Mvt = new nt(() => ({
    collator: new Intl.Collator(void 0, {
      numeric: !0
    })
  })),
  Ovt = new nt(() => ({
    collator: new Intl.Collator(void 0, {
      numeric: !0,
      sensitivity: "accent"
    })
  }));
function _K(e, n, a = !1) {
  const r = e || "",
    s = n || "",
    o = pK.value.collator.compare(r, s);
  return pK.value.collatorIsNumeric && o === 0 && r !== s ? r < s ? -1 : 1 : o;
}
function $3e(e, n, a = !1) {
  return a || (e = e && e.toLowerCase(), n = n && n.toLowerCase()), e === n ? 0 : e < n ? -1 : 1;
}
function O1(e, n, a = !1) {
  const r = e.split(Yn),
    s = n.split(Yn),
    o = r.length - 1,
    i = s.length - 1;
  let l, m;
  for (let d = 0;; d++) {
    if (l = o === d, m = i === d, l && m) return _K(r[d], s[d], a);
    if (l) return -1;
    if (m) return 1;
    const u = $3e(r[d], s[d], a);
    if (u !== 0) return u;
  }
}
function P9(e, n, a) {
  const r = e.toLowerCase(),
    s = n.toLowerCase(),
    o = z3e(e, n, a);
  if (o) return o;
  const i = r.endsWith(a),
    l = s.endsWith(a);
  if (i !== l) return i ? -1 : 1;
  const m = _K(r, s);
  return m !== 0 ? m : r.localeCompare(s);
}
function z3e(e, n, a) {
  const r = e.toLowerCase(),
    s = n.toLowerCase(),
    o = r.startsWith(a),
    i = s.startsWith(a);
  if (o !== i) return o ? -1 : 1;
  if (o && i) {
    if (r.length < s.length) return -1;
    if (r.length > s.length) return 1;
  }
  return 0;
}
var P1 = 0,
  TK = [P1, []];
function gK(e, n, a, r) {
  if (!e || !n) return TK;
  const s = e.length,
    o = n.length;
  if (s < o) return TK;
  const i = e.toLowerCase();
  return Y3e(n, a, o, e, i, s, r);
}
function Y3e(e, n, a, r, s, o, i) {
  const l = [],
    m = [];
  for (let _ = 0; _ < a; _++) {
    const g = _ * o,
      v = g - o,
      R = _ > 0,
      E = e[_],
      S = n[_];
    for (let C = 0; C < o; C++) {
      const I = C > 0,
        M = g + C,
        N = M - 1,
        U = v + C - 1,
        B = I ? l[N] : 0,
        q = R && I ? l[U] : 0,
        H = R && I ? m[U] : 0;
      let W;
      !q && R ? W = 0 : W = j3e(E, S, r, s, C, H), W && q + W >= B && (i || R || s.startsWith(n, C)) ? (m[M] = H + 1, l[M] = q + W) : (m[M] = P1, l[M] = B);
    }
  }
  const d = [];
  let u = a - 1,
    p = o - 1;
  for (; u >= 0 && p >= 0;) {
    const _ = u * o + p;
    m[_] === P1 || (d.push(p), u--), p--;
  }
  return [l[a * o - 1], d.reverse()];
}
function j3e(e, n, a, r, s, o) {
  let i = 0;
  if (!X3e(n, r[s])) return i;
  if (i += 1, o > 0 && (i += o * 5), e === a[s] && (i += 1), s === 0) i += 8;else {
    const l = J3e(a.charCodeAt(s - 1));
    l ? i += l : Zp(a.charCodeAt(s)) && o === 0 && (i += 2);
  }
  return i;
}
function X3e(e, n) {
  return e === n ? !0 : e === "/" || e === "\\" ? n === "/" || n === "\\" : !1;
}
function J3e(e) {
  switch (e) {
    case 47:
    case 92:
      return 5;
    case 95:
    case 45:
    case 46:
    case 32:
    case 39:
    case 34:
    case 58:
      return 4;
    default:
      return 0;
  }
}
var b1 = Object.freeze({
    score: 0
  }),
  D1 = 1 << 18,
  b9 = 1 << 17,
  D9 = 65536;
function Q3e(e, n, a, r) {
  let s = Qc(r.normalized, a ? 1 : 0);
  for (const o of r.values ?? [r]) s = Qc(o.normalized, Ps(o.expectContiguousMatch ? 1 : 0, s));
  return s = Qc(e, s), n === void 0 ? s : Qc(n, s);
}
function Z3e(e, n, a, r, s) {
  if (!e || !n.normalized) return b1;
  const o = r.getItemLabel(e);
  if (!o) return b1;
  const i = r.getItemDescription(e),
    l = Q3e(o, i, a, n),
    m = s[l];
  if (m) return m;
  const d = eBe(o, i, r.getItemPath(e), n, a);
  return s[l] = d, d;
}
function eBe(e, n, a, r, s) {
  const o = !a || !r.containsPathSeparator;
  return a && (oa ? r.pathNormalized === a : yr(r.pathNormalized, a)) ? {
    score: D1,
    labelMatch: [{
      start: 0,
      end: e.length
    }],
    descriptionMatch: n ? [{
      start: 0,
      end: n.length
    }] : void 0
  } : r.values && r.values.length > 1 ? nBe(e, n, a, r.values, o, s) : kK(e, n, a, r, o, s);
}
function nBe(e, n, a, r, s, o) {
  let i = 0;
  const l = [],
    m = [];
  for (const d of r) {
    const {
      score: u,
      labelMatch: p,
      descriptionMatch: _
    } = kK(e, n, a, d, s, o);
    if (u === P1) return b1;
    i += u, p && l.push(...p), _ && m.push(..._);
  }
  return {
    score: i,
    labelMatch: hK(l),
    descriptionMatch: hK(m)
  };
}
function kK(e, n, a, r, s, o) {
  if (s || !n) {
    const [i, l] = gK(e, r.normalized, r.normalizedLowercase, o && !r.expectContiguousMatch);
    if (i) {
      const m = NM(r.normalized, e);
      let d;
      if (m) {
        d = b9;
        const u = Math.round(r.normalized.length / e.length * 100);
        d += u;
      } else d = D9;
      return {
        score: d + i,
        labelMatch: m || vK(l)
      };
    }
  }
  if (n) {
    let i = n;
    a && (i = `${n}${Yn}`);
    const l = i.length,
      m = `${i}${e}`,
      [d, u] = gK(m, r.normalized, r.normalizedLowercase, o && !r.expectContiguousMatch);
    if (d) {
      const p = vK(u),
        _ = [],
        g = [];
      return p.forEach(v => {
        v.start < l && v.end > l ? (_.push({
          start: 0,
          end: v.end - l
        }), g.push({
          start: v.start,
          end: l
        })) : v.start >= l ? _.push({
          start: v.start - l,
          end: v.end - l
        }) : g.push(v);
      }), {
        score: d,
        labelMatch: _,
        descriptionMatch: g
      };
    }
  }
  return b1;
}
function vK(e) {
  const n = [];
  if (!e) return n;
  let a;
  for (const r of e) a && a.end === r ? a.end += 1 : (a = {
    start: r,
    end: r + 1
  }, n.push(a));
  return n;
}
function hK(e) {
  const n = e.sort((s, o) => s.start - o.start),
    a = [];
  let r;
  for (const s of n) !r || !aBe(r, s) ? (r = s, a.push(s)) : (r.start = Math.min(r.start, s.start), r.end = Math.max(r.end, s.end));
  return a;
}
function aBe(e, n) {
  return !(e.end < n.start || n.end < e.start);
}
function tBe(e, n, a, r, s, o) {
  const i = n.score,
    l = r.score;
  if ((i === D1 || l === D1) && i !== l) return i === D1 ? -1 : 1;
  if (i > D9 || l > D9) {
    if (i !== l) return i > l ? -1 : 1;
    if (i < b9 && l < b9) {
      const v = rBe(n.labelMatch, r.labelMatch);
      if (v !== 0) return v;
    }
    const _ = o.getItemLabel(e) || "",
      g = o.getItemLabel(a) || "";
    if (_.length !== g.length) return _.length - g.length;
  }
  if (i !== l) return i > l ? -1 : 1;
  const m = Array.isArray(n.labelMatch) && n.labelMatch.length > 0,
    d = Array.isArray(r.labelMatch) && r.labelMatch.length > 0;
  if (m && !d) return -1;
  if (d && !m) return 1;
  const u = fK(e, n, o),
    p = fK(a, r, o);
  return u && p && u !== p ? p > u ? -1 : 1 : sBe(e, a, s, o);
}
function fK(e, n, a) {
  let r = -1,
    s = -1;
  if (n.descriptionMatch && n.descriptionMatch.length ? r = n.descriptionMatch[0].start : n.labelMatch && n.labelMatch.length && (r = n.labelMatch[0].start), n.labelMatch && n.labelMatch.length) {
    if (s = n.labelMatch[n.labelMatch.length - 1].end, n.descriptionMatch && n.descriptionMatch.length) {
      const o = a.getItemDescription(e);
      o && (s += o.length);
    }
  } else n.descriptionMatch && n.descriptionMatch.length && (s = n.descriptionMatch[n.descriptionMatch.length - 1].end);
  return s - r;
}
function rBe(e, n) {
  if (!e && !n || (!e || !e.length) && (!n || !n.length)) return 0;
  if (!n || !n.length) return -1;
  if (!e || !e.length) return 1;
  const a = e[0].start,
    s = e[e.length - 1].end - a,
    o = n[0].start,
    l = n[n.length - 1].end - o;
  return s === l ? 0 : l < s ? 1 : -1;
}
function sBe(e, n, a, r) {
  const s = r.getItemLabel(e) || "",
    o = r.getItemLabel(n) || "",
    i = r.getItemDescription(e),
    l = r.getItemDescription(n),
    m = s.length + (i ? i.length : 0),
    d = o.length + (l ? l.length : 0);
  if (m !== d) return m - d;
  const u = r.getItemPath(e),
    p = r.getItemPath(n);
  return u && p && u.length !== p.length ? u.length - p.length : s !== o ? P9(s, o, a.normalized) : i && l && i !== l ? P9(i, l, a.normalized) : u && p && u !== p ? P9(u, p, a.normalized) : 0;
}
function EK(e) {
  return e.startsWith('"') && e.endsWith('"');
}
var oBe = " ";
function U9(e) {
  typeof e != "string" && (e = "");
  const n = e.toLowerCase(),
    {
      pathNormalized: a,
      normalized: r,
      normalizedLowercase: s
    } = RK(e),
    o = a.indexOf(Yn) >= 0,
    i = EK(e);
  let l;
  const m = e.split(oBe);
  if (m.length > 1) for (const d of m) {
    const u = EK(d),
      {
        pathNormalized: p,
        normalized: _,
        normalizedLowercase: g
      } = RK(d);
    _ && (l || (l = []), l.push({
      original: d,
      originalLowercase: d.toLowerCase(),
      pathNormalized: p,
      normalized: _,
      normalizedLowercase: g,
      expectContiguousMatch: u
    }));
  }
  return {
    original: e,
    originalLowercase: n,
    pathNormalized: a,
    normalized: r,
    normalizedLowercase: s,
    values: l,
    containsPathSeparator: o,
    expectContiguousMatch: i
  };
}
function RK(e) {
  let n;
  _n ? n = e.replace(/\//g, Yn) : n = e.replace(/\\/g, Yn);
  const a = Yve(n).replace(/\s|"/g, "");
  return {
    pathNormalized: n,
    normalized: a,
    normalizedLowercase: a.toLowerCase()
  };
}
T();
import * as iBe from "child_process";
import * as lBe from "os";
import * as w9 from "fs";
import { StringDecoder as SK } from "string_decoder";
T();
import * as mBe from "child_process";
import * as cBe from "fs";
T();
function U1(e) {
  return e.startsWith("**") || e.startsWith("/") ? e : `/${e}`;
}
function dBe(e) {
  return new OP(e.start.line, e.start.character, e.end.line, e.end.character);
}
function yK(e) {
  return new s7(e.startLineNumber, e.startColumn, e.endLineNumber, e.endColumn);
}
var w1 = class {
  constructor(e, n) {
    this.prefix = e, this.logService = n;
  }
  appendLine(e) {
    this.logService.debug(`${this.prefix}#search`, e);
  }
};
w1 = J([L(1, en)], w1), T();
import { rgPath as uBe } from "@vscode/ripgrep";
var gr = uBe.replace(/\bnode_modules\.asar\b/, "node_modules.asar.unpacked");
function pBe(e, n, a, r, s) {
  const o = _Be(e, n, a, r, s),
    i = n.folder.fsPath;
  try {
    if (!cBe.statSync(i).isDirectory()) throw new Error(`Search path is not a directory: ${i}`);
  } catch (l) {
    throw l.code === "ENOENT" ? new Error(`Search path not found: ${i}`) : new Error(`Cannot access search path: ${i} (${l.message})`);
  }
  return {
    cmd: mBe.spawn(gr, o.args, {
      cwd: i
    }),
    rgDiskPath: gr,
    siblingClauses: o.siblingClauses,
    rgArgs: o,
    cwd: i
  };
}
function _Be(e, n, a, r, s) {
  const o = ["--files", "--hidden", "--case-sensitive", "--no-require-git"];
  gBe([n], a, !1).forEach(l => {
    const m = U1(l);
    if (o.push("-g", m), Ia) {
      const d = MF(m);
      d !== m && o.push("-g", d);
    }
  });
  const i = TBe([n], r, void 0, !1);
  return i.globArgs.forEach(l => {
    const m = `!${U1(l)}`;
    if (o.push("-g", m), Ia) {
      const d = MF(m);
      d !== m && o.push("-g", d);
    }
  }), n.disregardIgnoreFiles !== !1 ? o.push("--no-ignore") : n.disregardParentIgnoreFiles !== !1 && o.push("--no-ignore-parent"), n.ignoreSymlinks || o.push("--follow"), e.exists && o.push("--quiet"), s && o.push("--threads", `${s}`), typeof e.maxDepth == "number" && e.maxDepth >= 0 && Number.isFinite(e.maxDepth) && o.push("--max-depth", String(Math.floor(e.maxDepth))), o.push("--no-config"), n.disregardGlobalIgnoreFiles && o.push("--no-ignore-global"), {
    args: o,
    siblingClauses: i.siblingClauses
  };
}
function TBe(e, n, a, r = !0) {
  const s = [];
  let o = {};
  return e.forEach(i => {
    const l = Object.assign({}, i.excludePattern || {}, n || {}),
      m = CK(l, r ? i.folder.fsPath : void 0, a);
    s.push(...m.globArgs), m.siblingClauses && (o = Object.assign(o, m.siblingClauses));
  }), {
    globArgs: s,
    siblingClauses: o
  };
}
function gBe(e, n, a = !0) {
  const r = [];
  return e.forEach(s => {
    const o = Object.assign({}, n || {}, s.includePattern || {}),
      i = CK(o, a ? s.folder.fsPath : void 0);
    r.push(...i.globArgs);
  }), r;
}
function CK(e, n, a) {
  const r = [],
    s = {};
  return Object.keys(e).forEach(o => {
    if (a && a.has(o) || !o) return;
    const i = e[o];
    o = vBe(n ? kBe(n, o) : o), o.startsWith("\\\\") ? o = "\\\\" + o.substr(2).replace(/\\/g, "/") : o = o.replace(/\\/g, "/"), typeof i == "boolean" && i ? (o.startsWith("\\\\") && (o += "**"), r.push(hBe(o))) : i && i.when && (s[o] = i);
  }), {
    globArgs: r,
    siblingClauses: s
  };
}
function kBe(e, n) {
  return Sr(n) ? n : dn(e, n);
}
function vBe(e) {
  return e = Ri(e, "\\"), Ri(e, "/");
}
function hBe(e) {
  return ZA(e).toLowerCase() === "c:/" ? e.replace(/^c:[/\\]/i, "/") : e;
}
T(), T();
import * as L1 from "node:fs";
import * as G1 from "node:path";
T();
var fBe = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date,
  IK = new Set(),
  L9 = typeof process == "object" && process ? process : {},
  AK = (e, n, a, r) => {
    typeof L9.emitWarning == "function" ? L9.emitWarning(e, n, a, r) : console.error(`[${a}] ${n}: ${e}`);
  },
  x1 = globalThis.AbortController,
  NK = globalThis.AbortSignal;
if (typeof x1 > "u") {
  NK = class {
    constructor() {
      this._onabort = [], this.aborted = !1;
    }
    addEventListener(r, s) {
      this._onabort.push(s);
    }
  }, x1 = class {
    constructor() {
      this.signal = new NK(), n();
    }
    abort(r) {
      if (!this.signal.aborted) {
        this.signal.reason = r, this.signal.aborted = !0;
        for (const s of this.signal._onabort) s(r);
        this.signal.onabort?.(r);
      }
    }
  };
  let e = L9.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1";
  const n = () => {
    e && (e = !1, AK("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", n));
  };
}