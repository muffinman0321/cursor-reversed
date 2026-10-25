var rt = uo,
  Ti = class {
    constructor() {
      this.height = 1;
    }
    isEmpty() {
      return !this.left && !this.mid && !this.right && this.value === void 0;
    }
    rotateLeft() {
      const e = this.right;
      return this.right = e.left, e.left = this, this.updateHeight(), e.updateHeight(), e;
    }
    rotateRight() {
      const e = this.left;
      return this.left = e.right, e.right = this, this.updateHeight(), e.updateHeight(), e;
    }
    updateHeight() {
      this.height = 1 + Math.max(this.heightLeft, this.heightRight);
    }
    balanceFactor() {
      return this.heightRight - this.heightLeft;
    }
    get heightLeft() {
      return this.left?.height ?? 0;
    }
    get heightRight() {
      return this.right?.height ?? 0;
    }
  },
  qs = class ci {
    static forUris(t = () => !1, i = () => !1) {
      return new ci(new uh(t, i));
    }
    static forPaths(t = !1) {
      return new ci(new ho(void 0, !t));
    }
    static forStrings() {
      return new ci(new ch());
    }
    static forConfigKeys() {
      return new ci(new hh());
    }
    constructor(t) {
      this._iter = t;
    }
    clear() {
      this._root = void 0;
    }
    fill(t, i) {
      if (i) {
        const s = i.slice(0);
        _r(s);
        for (const r of s) this.set(r, t);
      } else {
        const s = t.slice(0);
        _r(s);
        for (const r of s) this.set(r[0], r[1]);
      }
    }
    set(t, i) {
      const s = this._iter.reset(t);
      let r;
      this._root || (this._root = new Ti(), this._root.segment = s.value());
      const n = [];
      for (r = this._root;;) {
        const a = s.cmp(r.segment);
        if (a > 0) r.left || (r.left = new Ti(), r.left.segment = s.value()), n.push([-1, r]), r = r.left;else if (a < 0) r.right || (r.right = new Ti(), r.right.segment = s.value()), n.push([1, r]), r = r.right;else if (s.hasNext()) s.next(), r.mid || (r.mid = new Ti(), r.mid.segment = s.value()), n.push([0, r]), r = r.mid;else break;
      }
      const o = rt.unwrap(r.value);
      r.value = rt.wrap(i), r.key = t;
      for (let a = n.length - 1; a >= 0; a--) {
        const l = n[a][1];
        l.updateHeight();
        const c = l.balanceFactor();
        if (c < -1 || c > 1) {
          const h = n[a][0],
            u = n[a + 1][0];
          if (h === 1 && u === 1) n[a][1] = l.rotateLeft();else if (h === -1 && u === -1) n[a][1] = l.rotateRight();else if (h === 1 && u === -1) l.right = n[a + 1][1] = n[a + 1][1].rotateRight(), n[a][1] = l.rotateLeft();else if (h === -1 && u === 1) l.left = n[a + 1][1] = n[a + 1][1].rotateLeft(), n[a][1] = l.rotateRight();else throw new Error();
          if (a > 0) switch (n[a - 1][0]) {
            case -1:
              n[a - 1][1].left = n[a][1];
              break;
            case 1:
              n[a - 1][1].right = n[a][1];
              break;
            case 0:
              n[a - 1][1].mid = n[a][1];
              break;
          } else this._root = n[0][1];
        }
      }
      return o;
    }
    get(t) {
      return rt.unwrap(this._getNode(t)?.value);
    }
    _getNode(t) {
      const i = this._iter.reset(t);
      let s = this._root;
      for (; s;) {
        const r = i.cmp(s.segment);
        if (r > 0) s = s.left;else if (r < 0) s = s.right;else if (i.hasNext()) i.next(), s = s.mid;else break;
      }
      return s;
    }
    has(t) {
      const i = this._getNode(t);
      return !(i?.value === void 0 && i?.mid === void 0);
    }
    delete(t) {
      return this._delete(t, !1);
    }
    deleteSuperstr(t) {
      return this._delete(t, !0);
    }
    _delete(t, i) {
      const s = this._iter.reset(t),
        r = [];
      let n = this._root;
      for (; n;) {
        const o = s.cmp(n.segment);
        if (o > 0) r.push([-1, n]), n = n.left;else if (o < 0) r.push([1, n]), n = n.right;else if (s.hasNext()) s.next(), r.push([0, n]), n = n.mid;else break;
      }
      if (n) {
        if (i ? (n.left = void 0, n.mid = void 0, n.right = void 0, n.height = 1) : (n.key = void 0, n.value = void 0), !n.mid && !n.value) if (n.left && n.right) {
          const o = this._min(n.right);
          if (o.key) {
            const {
              key: a,
              value: l,
              segment: c
            } = o;
            this._delete(o.key, !1), n.key = a, n.value = l, n.segment = c;
          }
        } else {
          const o = n.left ?? n.right;
          if (r.length > 0) {
            const [a, l] = r[r.length - 1];
            switch (a) {
              case -1:
                l.left = o;
                break;
              case 0:
                l.mid = o;
                break;
              case 1:
                l.right = o;
                break;
            }
          } else this._root = o;
        }
        for (let o = r.length - 1; o >= 0; o--) {
          const a = r[o][1];
          a.updateHeight();
          const l = a.balanceFactor();
          if (l > 1 ? (a.right.balanceFactor() >= 0 || (a.right = a.right.rotateRight()), r[o][1] = a.rotateLeft()) : l < -1 && (a.left.balanceFactor() <= 0 || (a.left = a.left.rotateLeft()), r[o][1] = a.rotateRight()), o > 0) switch (r[o - 1][0]) {
            case -1:
              r[o - 1][1].left = r[o][1];
              break;
            case 1:
              r[o - 1][1].right = r[o][1];
              break;
            case 0:
              r[o - 1][1].mid = r[o][1];
              break;
          } else this._root = r[0][1];
        }
      }
    }
    _min(t) {
      for (; t.left;) t = t.left;
      return t;
    }
    findSubstr(t) {
      const i = this._iter.reset(t);
      let s = this._root,
        r;
      for (; s;) {
        const n = i.cmp(s.segment);
        if (n > 0) s = s.left;else if (n < 0) s = s.right;else if (i.hasNext()) i.next(), r = rt.unwrap(s.value) || r, s = s.mid;else break;
      }
      return s && rt.unwrap(s.value) || r;
    }
    findSuperstr(t) {
      return this._findSuperstrOrElement(t, !1);
    }
    _findSuperstrOrElement(t, i) {
      const s = this._iter.reset(t);
      let r = this._root;
      for (; r;) {
        const n = s.cmp(r.segment);
        if (n > 0) r = r.left;else if (n < 0) r = r.right;else if (s.hasNext()) s.next(), r = r.mid;else return r.mid ? this._entries(r.mid) : i ? rt.unwrap(r.value) : void 0;
      }
    }
    hasElementOrSubtree(t) {
      return this._findSuperstrOrElement(t, !0) !== void 0;
    }
    forEach(t) {
      for (const [i, s] of this) t(s, i);
    }
    *[Symbol.iterator]() {
      yield* this._entries(this._root);
    }
    _entries(t) {
      const i = [];
      return this._dfsEntries(t, i), i[Symbol.iterator]();
    }
    _dfsEntries(t, i) {
      t && (t.left && this._dfsEntries(t.left, i), t.value !== void 0 && i.push([t.key, rt.unwrap(t.value)]), t.mid && this._dfsEntries(t.mid, i), t.right && this._dfsEntries(t.right, i));
    }
    _isBalanced() {
      const t = i => {
        if (!i) return !0;
        const s = i.balanceFactor();
        return s < -1 || s > 1 ? !1 : t(i.left) && t(i.right);
      };
      return t(this._root);
    }
  },
  y0 = Ue("fileService"),
  dh = 4,
  w0 = 2 * dh,
  fh = class zi {
    constructor(t, i) {
      this.ignorePathCasing = i, this.correlationId = void 0, this.added = new ht(() => {
        const s = qs.forUris(() => this.ignorePathCasing);
        return s.fill(this.rawAdded.map(r => [r, !0])), s;
      }), this.updated = new ht(() => {
        const s = qs.forUris(() => this.ignorePathCasing);
        return s.fill(this.rawUpdated.map(r => [r, !0])), s;
      }), this.deleted = new ht(() => {
        const s = qs.forUris(() => this.ignorePathCasing);
        return s.fill(this.rawDeleted.map(r => [r, !0])), s;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const s of t) {
        switch (s.type) {
          case 1:
            this.rawAdded.push(s.resource);
            break;
          case 0:
            this.rawUpdated.push(s.resource);
            break;
          case 2:
            this.rawDeleted.push(s.resource);
            break;
        }
        this.correlationId !== zi.MIXED_CORRELATION && (typeof s.cId == "number" ? this.correlationId === void 0 ? this.correlationId = s.cId : this.correlationId !== s.cId && (this.correlationId = zi.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = zi.MIXED_CORRELATION));
      }
    }
    contains(t, ...i) {
      return this.doContains(t, {
        includeChildren: !1
      }, ...i);
    }
    affects(t, ...i) {
      return this.doContains(t, {
        includeChildren: !0
      }, ...i);
    }
    doContains(t, i, ...s) {
      if (!t) return !1;
      const r = s.length > 0;
      return !!((!r || s.includes(1)) && (this.added.value.get(t) || i.includeChildren && this.added.value.findSuperstr(t)) || (!r || s.includes(0)) && (this.updated.value.get(t) || i.includeChildren && this.updated.value.findSuperstr(t)) || (!r || s.includes(2)) && (this.deleted.value.findSubstr(t) || i.includeChildren && this.deleted.value.findSuperstr(t)));
    }
    gotAdded() {
      return this.rawAdded.length > 0;
    }
    gotDeleted() {
      return this.rawDeleted.length > 0;
    }
    gotUpdated() {
      return this.rawUpdated.length > 0;
    }
    correlates(t) {
      return this.correlationId === t;
    }
    hasCorrelation() {
      return typeof this.correlationId == "number";
    }
  };
fh.MIXED_CORRELATION = null;
var Le = class Fe {
  static formatSize(t) {
    return Sr(t) || (t = 0), t < Fe.KB ? w(2024, null, t.toFixed(0)) : t < Fe.MB ? w(2025, null, (t / Fe.KB).toFixed(2)) : t < Fe.GB ? w(2026, null, (t / Fe.MB).toFixed(2)) : t < Fe.TB ? w(2027, null, (t / Fe.GB).toFixed(2)) : w(2028, null, (t / Fe.TB).toFixed(2));
  }
};
Le.KB = 1024, Le.MB = Le.KB * Le.KB, Le.GB = Le.MB * Le.KB, Le.TB = Le.GB * Le.KB;
var _h = Le;
async function ph(e, t, i, s, r) {
  try {
    const n = await import("@vscode/spdlog");
    n.setFlushOn(0);
    const o = await n.createAsyncRotatingLogger(e, t, i, s);
    return r ? o.clearFormatters() : o.setPattern("%Y-%m-%d %H:%M:%S.%e [%l] %v"), o;
  } catch (n) {
    console.error(n);
  }
  return null;
}
function fo(e, t, i) {
  switch (t) {
    case ie.Trace:
      e.trace(i);
      break;
    case ie.Debug:
      e.debug(i);
      break;
    case ie.Info:
      e.info(i);
      break;
    case ie.Warning:
      e.warn(i);
      break;
    case ie.Error:
      e.error(i);
      break;
    case ie.Off:
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
function _o(e, t) {
  switch (t) {
    case ie.Trace:
      e.setLevel(0);
      break;
    case ie.Debug:
      e.setLevel(1);
      break;
    case ie.Info:
      e.setLevel(2);
      break;
    case ie.Warning:
      e.setLevel(3);
      break;
    case ie.Error:
      e.setLevel(4);
      break;
    case ie.Off:
      e.setLevel(6);
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
var mh = class extends co {
    constructor(e, t, i, s, r) {
      super(), this.buffer = [], this.setLevel(r), this._loggerCreationPromise = this._createSpdLogLogger(e, t, i, s), this._register(this.onDidChangeLogLevel(n => {
        this._logger && _o(this._logger, n);
      }));
    }
    async _createSpdLogLogger(e, t, i, s) {
      const r = i ? 6 : 1,
        n = 30 / r * _h.MB,
        o = await ph(e, t, n, r, s);
      if (o) {
        this._logger = o, _o(this._logger, this.getLevel());
        for (const {
          level: a,
          message: l
        } of this.buffer) fo(this._logger, a, l);
        this.buffer = [];
      }
    }
    log(e, t) {
      this._logger ? fo(this._logger, e, t) : this.getLevel() <= e && this.buffer.push({
        level: e,
        message: t
      });
    }
    flush() {
      this._logger ? this.flushLogger() : this._loggerCreationPromise.then(() => this.flushLogger());
    }
    dispose() {
      this._logger ? this.disposeLogger() : this._loggerCreationPromise.then(() => this.disposeLogger()), super.dispose();
    }
    flushLogger() {
      this._logger && this._logger.flush();
    }
    disposeLogger() {
      this._logger && (this._logger.drop(), this._logger = void 0);
    }
  },
  gh = class extends th {
    doCreateLogger(e, t, i) {
      return new mh(lh(), e.fsPath, !i?.donotRotate, !!i?.donotUseFormatters, t);
    }
  };
p();
var ve,
  Ws = globalThis.vscode;
if (typeof Ws < "u" && typeof Ws.context < "u") {
  const e = Ws.context.configuration();
  if (e) ve = e.product;else throw new Error("Sandbox: unable to resolve product configuration from preload script.");
} else if (globalThis._VSCODE_PRODUCT_JSON && globalThis._VSCODE_PACKAGE_JSON) {
  if (ve = globalThis._VSCODE_PRODUCT_JSON, Ie.VSCODE_DEV, Ie.VSCODE_DEV_ONBOARDING && Object.assign(ve, {
    nameShort: `${ve.nameShort} Onboarding`,
    nameLong: `${ve.nameLong} Onboarding`,
    dataFolderName: `${ve.dataFolderName}-onboarding`,
    serverDataFolderName: ve.serverDataFolderName ? `${ve.serverDataFolderName}-onboarding` : void 0
  }), !ve.version) {
    const e = globalThis._VSCODE_PACKAGE_JSON;
    Object.assign(ve, {
      version: e.version
    });
  }
} else ve = {}, Object.keys(ve).length === 0 && Object.assign(ve, {
  version: "1.94.0-dev",
  nameShort: "Cursor Dev",
  nameLong: "Cursor Dev",
  applicationName: "cursor",
  dataFolderName: ".cursor",
  urlProtocol: "cursor",
  reportIssueUrl: "https://github.com/getcursor/cursor/issues/new",
  licenseName: "MIT",
  licenseUrl: "https://github.com/getcursor/cursor/",
  serverLicenseUrl: "https://github.com/getcursor/cursor/"
});
var vh = ve;
p(), p();
var yh = class {
    constructor() {
      this.data = new Map();
    }
    add(e, t) {
      Qi(dt(e)), Qi(Ua(t)), Qi(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        Ji(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  wh = new yh(),
  b0 = new ro("terminalTabFocusMode", !1, !0),
  Yt = (e => (e[e.Api = 0] = "Api", e[e.Process = 1] = "Process", e[e.Sequence = 2] = "Sequence", e[e.Config = 3] = "Config", e))(Yt || {}),
  bt = (e => (e.LocalPty = "localPty", e.PtyHost = "ptyHost", e.PtyHostWindow = "ptyHostWindow", e.Logger = "logger", e.Heartbeat = "heartbeat", e))(bt || {}),
  E0 = Ue("ptyService"),
  po = (e => (e[e.BeatInterval = 5e3] = "BeatInterval", e[e.ConnectingBeatInterval = 2e4] = "ConnectingBeatInterval", e[e.FirstWaitMultiplier = 1.2] = "FirstWaitMultiplier", e[e.SecondWaitMultiplier = 1] = "SecondWaitMultiplier", e[e.CreateProcessTimeout = 5e3] = "CreateProcessTimeout", e))(po || {}),
  bh = {
    Backend: "workbench.contributions.terminal.processBackend"
  },
  Eh = class {
    constructor() {
      this._backends = new Map();
    }
    get backends() {
      return this._backends;
    }
    registerTerminalBackend(e) {
      const t = this._sanitizeRemoteAuthority(e.remoteAuthority);
      if (this._backends.has(t)) throw new Error(`A terminal backend with remote authority '${t}' was already registered.`);
      return this._backends.set(t, e), _e(() => {
        this._backends.get(t) === e && this._backends.delete(t);
      });
    }
    getTerminalBackend(e) {
      return this._backends.get(this._sanitizeRemoteAuthority(e));
    }
    _sanitizeRemoteAuthority(e) {
      return e?.toLowerCase() ?? "";
    }
  };
wh.add(bh.Backend, new Eh());
var S0 = Ue("localPtyService"),
  k0 = Ue("terminalLogService");
p();
var Sh = class extends X {
  constructor() {
    super(), this._onBeat = this._register(new k()), this.onBeat = this._onBeat.event;
    const e = setInterval(() => {
      this._onBeat.fire();
    }, po.BeatInterval);
    this._register(_e(() => clearInterval(e)));
  }
};
p();
import { execFile as mo, exec as kh } from "child_process";
import * as Lh from "fs";
p();
import { userInfo as xh } from "os";
p();
import * as go from "os";
var vo = /^\d+$/,
  Ih = /^Microsoft.PowerShell_.*/,
  Dh = /^Microsoft.PowerShellPreview_.*/,
  Qt;
switch (process.arch) {
  case "ia32":
    Qt = 1;
    break;
  case "arm":
  case "arm64":
    Qt = 2;
    break;
  default:
    Qt = 0;
    break;
}
var Et;
process.env.PROCESSOR_ARCHITEW6432 ? Et = process.env.PROCESSOR_ARCHITEW6432 === "ARM64" ? 2 : 0 : process.env.PROCESSOR_ARCHITECTURE === "ARM64" ? Et = 2 : process.env.PROCESSOR_ARCHITECTURE === "X86" ? Et = 1 : Et = 0;
var Jt = class {
  constructor(e, t, i) {
    this.exePath = e, this.displayName = t, this.knownToExist = i;
  }
  async exists() {
    return this.knownToExist === void 0 && (this.knownToExist = await Ce.existsFile(this.exePath)), this.knownToExist;
  }
};
function Rh({
  useAlternateBitness: e = !1
} = {}) {
  return e ? Qt === 0 ? process.env["ProgramFiles(x86)"] || null : Et === 0 && process.env.ProgramW6432 || null : process.env.ProgramFiles || null;
}
async function Ai({
  useAlternateBitness: e = !1,
  findPreview: t = !1
} = {}) {
  const i = Rh({
    useAlternateBitness: e
  });
  if (!i) return null;
  const s = O(i, "PowerShell");
  if (!(await Ce.existsDirectory(s))) return null;
  let r = -1,
    n = null;
  for (const l of await Ss.readdir(s)) {
    let c = -1;
    if (t) {
      const u = l.indexOf("-");
      if (u < 0) continue;
      const d = l.substring(0, u);
      if (!vo.test(d) || l.substring(u + 1) !== "preview") continue;
      c = parseInt(d, 10);
    } else {
      if (!vo.test(l)) continue;
      c = parseInt(l, 10);
    }
    if (c <= r) continue;
    const h = O(s, l, "pwsh.exe");
    (await Ce.existsFile(h)) && (n = h, r = c);
  }
  if (!n) return null;
  const o = i.includes("x86") ? " (x86)" : "",
    a = t ? " Preview" : "";
  return new Jt(n, `PowerShell${a}${o}`, !0);
}
async function yo({
  findPreview: e
} = {}) {
  if (!process.env.LOCALAPPDATA) return null;
  const t = O(process.env.LOCALAPPDATA, "Microsoft", "WindowsApps");
  if (!(await Ce.existsDirectory(t))) return null;
  const {
    pwshMsixDirRegex: i,
    pwshMsixName: s
  } = e ? {
    pwshMsixDirRegex: Dh,
    pwshMsixName: "PowerShell Preview (Store)"
  } : {
    pwshMsixDirRegex: Ih,
    pwshMsixName: "PowerShell (Store)"
  };
  for (const r of await Ss.readdir(t)) if (i.test(r)) {
    const n = O(t, r, "pwsh.exe");
    return new Jt(n, s);
  }
  return null;
}
function Th() {
  const e = O(go.homedir(), ".dotnet", "tools", "pwsh.exe");
  return new Jt(e, ".NET Core PowerShell Global Tool");
}
function Ah() {
  const e = O(go.homedir(), "scoop", "apps"),
    t = O(e, "pwsh", "current", "pwsh.exe");
  return new Jt(t, "PowerShell (Scoop)");
}
function Ph() {
  const e = O(process.env.windir, Qt === 1 && Et !== 1 ? "SysNative" : "System32", "WindowsPowerShell", "v1.0", "powershell.exe");
  return new Jt(e, "Windows PowerShell", !0);
}
async function* Ch() {
  let e = await Ai();
  e && (yield e), e = await Ai({
    useAlternateBitness: !0
  }), e && (yield e), e = await yo(), e && (yield e), e = Th(), e && (yield e), e = await Ai({
    findPreview: !0
  }), e && (yield e), e = await yo({
    findPreview: !0
  }), e && (yield e), e = await Ai({
    useAlternateBitness: !0,
    findPreview: !0
  }), e && (yield e), e = await Ah(), e && (yield e), e = Ph(), e && (yield e);
}
async function* Mh() {
  for await (const e of Ch()) (await e.exists()) && (yield e);
}
async function Oh() {
  for await (const e of Mh()) return e;
  return null;
}
async function Uh(e, t) {
  return e === Ct.Windows ? N ? Fh() : fc(t) : Nh(e, t);
}
var Gs = null;
function Nh(e, t) {
  if (pt && e === Ct.Macintosh || qe && e === Ct.Linux) return "/bin/bash";
  if (!Gs) {
    let i;
    if (N) i = "/bin/bash";else {
      if (i = t.SHELL, !i) try {
        i = xh().shell;
      } catch {}
      i || (i = "sh"), i === "/bin/false" && (i = "/bin/bash");
    }
    Gs = i;
  }
  return Gs;
}
var zs = null;
async function Fh() {
  return zs || (zs = (await Oh()).exePath), zs;
}
p();
var Vs = class extends X {
  constructor(e, t) {
    super(), this._logService = t, this._lastRequestId = 0, this._pendingRequests = new Map(), this._pendingRequestDisposables = new Map(), this._onCreateRequest = this._register(new k()), this.onCreateRequest = this._onCreateRequest.event, this._timeout = e === void 0 ? 15e3 : e, this._register(_e(() => {
      for (const i of this._pendingRequestDisposables.values()) je(i);
    }));
  }
  createRequest(e) {
    return new Promise((t, i) => {
      const s = ++this._lastRequestId;
      this._pendingRequests.set(s, t), this._onCreateRequest.fire({
        requestId: s,
        ...e
      });
      const r = new hs();
      ze(this._timeout, r.token).then(() => i(`Request ${s} timed out (${this._timeout}ms)`)), this._pendingRequestDisposables.set(s, [_e(() => r.cancel())]);
    });
  }
  acceptReply(e, t) {
    const i = this._pendingRequests.get(e);
    i ? (this._pendingRequests.delete(e), je(this._pendingRequestDisposables.get(e) || []), this._pendingRequestDisposables.delete(e), i(t)) : this._logService.warn(`RequestStore#acceptReply was called without receiving a matching request ${e}`);
  }
};
Vs = v([Be(1, st)], Vs), p();
var Bh = class {
  constructor(e) {
    this._callback = e, this._terminalBufferMap = new Map();
  }
  dispose() {
    for (const e of this._terminalBufferMap.values()) e.dispose();
  }
  startBuffering(e, t, i = 5) {
    const s = t(r => {
      const n = typeof r == "string" ? r : r.data;
      let o = this._terminalBufferMap.get(e);
      if (o) {
        o.data.push(n);
        return;
      }
      const a = mn(() => this.flushBuffer(e), i);
      o = {
        data: [n],
        timeout: a,
        dispose: () => {
          a.dispose(), this.flushBuffer(e), s.dispose();
        }
      }, this._terminalBufferMap.set(e, o);
    });
    return s;
  }
  stopBuffering(e) {
    this._terminalBufferMap.get(e)?.dispose();
  }
  flushBuffer(e) {
    const t = this._terminalBufferMap.get(e);
    t && (this._terminalBufferMap.delete(e), t.timeout.dispose(), this._callback(e, t.data.join("")));
  }
};
p();
var $h = /[\u0000-\u001F\u007F]/g;
function Hh(e) {
  return e.replace($h, "");
}
function qh(e, t) {
  let i = Hh(e);
  i.includes("\\") && (i = i.replace(/\\/g, "\\\\"));
  let s;
  switch (t) {
    case "bash":
    case "sh":
    case "zsh":
    case "gitbash":
      s = {
        bothQuotes: n => `$'${n.replace(/'/g, "\\'")}'`,
        singleQuotes: n => `'${n.replace(/'/g, "\\'")}'`,
        noSingleQuotes: n => `'${n}'`
      };
      break;
    case "fish":
      s = {
        bothQuotes: n => `"${n.replace(/"/g, '\\"')}"`,
        singleQuotes: n => `'${n.replace(/'/g, "\\'")}'`,
        noSingleQuotes: n => `'${n}'`
      };
      break;
    case "pwsh":
      s = {
        bothQuotes: n => `"${n.replace(/"/g, '`"')}"`,
        singleQuotes: n => `'${n.replace(/'/g, "''")}'`,
        noSingleQuotes: n => `'${n}'`
      };
      break;
    default:
      s = {
        bothQuotes: n => `$'${n.replace(/'/g, "\\'")}'`,
        singleQuotes: n => `'${n.replace(/'/g, "\\'")}'`,
        noSingleQuotes: n => `'${n}'`
      };
      break;
  }
  const r = /[\`\$\|\&\>\~\#\!\^\*\;\<]/g;
  return i = i.replace(r, ""), i.includes("'") && i.includes('"') ? s.bothQuotes(i) : i.includes("'") ? s.singleQuotes(i) : s.noSingleQuotes(i);
}
function Wh(e) {
  return e.match(/^['"].*['"]$/) && (e = e.substring(1, e.length - 1)), Fr === Ct.Windows && e && e[1] === ":" ? e[0].toUpperCase() + e.substring(1) : e;
}
p();
import * as Pi from "os";
p();
var Ne = (e => (e[e.Replace = 1] = "Replace", e[e.Append = 2] = "Append", e[e.Prepend = 3] = "Prepend", e))(Ne || {});
p();
function Gh(e) {
  return new Map(e);
}
function zh(e) {
  return new Map(e ?? []);
}
function Vh(e) {
  return new Map(e.map(t => [t[0], {
    map: Gh(t[1]),
    descriptionMap: zh(t[2])
  }]));
}
p();
var Kh = new Map([[Ne.Append, "APPEND"], [Ne.Prepend, "PREPEND"], [Ne.Replace, "REPLACE"]]),
  jh = class {
    constructor(e) {
      this.collections = e, this.map = new Map(), this.descriptionMap = new Map(), e.forEach((t, i) => {
        this.populateDescriptionMap(t, i);
        const s = t.map.entries();
        let r = s.next();
        for (; !r.done;) {
          const n = r.value[1],
            o = r.value[0];
          let a = this.map.get(o);
          if (a || (a = [], this.map.set(o, a)), a.length > 0 && a[0].type === Ne.Replace) {
            r = s.next();
            continue;
          }
          const l = {
            extensionIdentifier: i,
            value: n.value,
            type: n.type,
            scope: n.scope,
            variable: n.variable,
            options: n.options
          };
          l.scope || delete l.scope, a.unshift(l), r = s.next();
        }
      });
    }
    async applyToProcessEnvironment(e, t, i) {
      let s;
      N && (s = {}, Object.keys(e).forEach(r => s[r.toLowerCase()] = r));
      for (const [r, n] of this.getVariableMap(t)) {
        const o = N && s[r.toLowerCase()] || r;
        for (const a of n) {
          const l = i ? await i(a.value) : a.value;
          if (a.options?.applyAtProcessCreation ?? !0) switch (a.type) {
            case Ne.Append:
              e[o] = (e[o] || "") + l;
              break;
            case Ne.Prepend:
              e[o] = l + (e[o] || "");
              break;
            case Ne.Replace:
              e[o] = l;
              break;
          }
          if (a.options?.applyAtShellIntegration ?? !1) {
            const c = `VSCODE_ENV_${Kh.get(a.type)}`;
            e[c] = (e[c] ? e[c] + ":" : "") + r + "=" + this._encodeColons(l);
          }
        }
      }
    }
    _encodeColons(e) {
      return e.replaceAll(":", "\\x3a");
    }
    diff(e, t) {
      const i = new Map(),
        s = new Map(),
        r = new Map();
      if (e.getVariableMap(t).forEach((n, o) => {
        const a = this.getVariableMap(t).get(o),
          l = bo(n, a);
        l && i.set(o, l);
      }), this.getVariableMap(t).forEach((n, o) => {
        const a = e.getVariableMap(t).get(o),
          l = bo(n, a);
        l && r.set(o, l);
      }), this.getVariableMap(t).forEach((n, o) => {
        const a = e.getVariableMap(t).get(o),
          l = Xh(n, a);
        l && s.set(o, l);
      }), !(i.size === 0 && s.size === 0 && r.size === 0)) return {
        added: i,
        changed: s,
        removed: r
      };
    }
    getVariableMap(e) {
      const t = new Map();
      for (const i of this.map.values()) {
        const s = i.filter(r => wo(r, e));
        s.length > 0 && t.set(s[0].variable, s);
      }
      return t;
    }
    getDescriptionMap(e) {
      const t = new Map();
      for (const i of this.descriptionMap.values()) {
        const s = i.filter(r => wo(r, e, !0));
        for (const r of s) t.set(r.extensionIdentifier, r.description);
      }
      return t;
    }
    populateDescriptionMap(e, t) {
      if (!e.descriptionMap) return;
      const i = e.descriptionMap.entries();
      let s = i.next();
      for (; !s.done;) {
        const r = s.value[1],
          n = s.value[0];
        let o = this.descriptionMap.get(n);
        o || (o = [], this.descriptionMap.set(n, o));
        const a = {
          extensionIdentifier: t,
          scope: r.scope,
          description: r.description
        };
        a.scope || delete a.scope, o.push(a), s = i.next();
      }
    }
  };
function wo(e, t, i = !1) {
  return e.scope ? !!(e.scope.workspaceFolder && t?.workspaceFolder && e.scope.workspaceFolder.index === t.workspaceFolder.index) : i ? t === e.scope : !0;
}
function bo(e, t) {
  if (!t) return e;
  const i = new Set();
  t.forEach(r => i.add(r.extensionIdentifier));
  const s = [];
  return e.forEach(r => {
    i.has(r.extensionIdentifier) || s.push(r);
  }), s.length === 0 ? void 0 : s;
}
function Xh(e, t) {
  if (!t) return;
  const i = new Map();
  t.forEach(r => i.set(r.extensionIdentifier, r));
  const s = [];
  return e.forEach(r => {
    const n = i.get(r.extensionIdentifier);
    n && (r.type !== n.type || r.value !== n.value || r.scope?.workspaceFolder?.index !== n.scope?.workspaceFolder?.index) && s.push(n);
  }), s.length === 0 ? void 0 : s;
}
import { chmod as Eo, realpathSync as Yh, mkdirSync as Qh } from "fs";
import { promisify as So } from "util";
function nt() {
  const e = /(\d+)\.(\d+)\.(\d+)/g.exec(Pi.release());
  let t = 0;
  return e && e.length === 4 && (t = parseInt(e[3])), t;
}
async function Jh(e, t, i, s, r, n = !1) {
  if (!t.shellIntegration.enabled) return {
    type: "failure",
    reason: "injectionSettingDisabled"
  };
  if (!e.executable) return {
    type: "failure",
    reason: "noExecutable"
  };
  if (e.isFeatureTerminal && !e.forceShellIntegration) return {
    type: "failure",
    reason: "featureTerminal"
  };
  if (e.ignoreShellIntegration) return {
    type: "failure",
    reason: "ignoreShellIntegrationFlag"
  };
  if (N && (!t.windowsEnableConpty || nt() < 18309)) return {
    type: "failure",
    reason: "winpty"
  };
  const o = e.args,
    a = $r === "win32" ? vi(e.executable).toLowerCase() : vi(e.executable),
    l = Ut(Bt.asFileUri("").fsPath),
    c = "injection";
  let h;
  const u = {
    VSCODE_INJECTION: "1"
  };
  t.shellIntegration.nonce && (u.VSCODE_NONCE = t.shellIntegration.nonce);
  const d = ["PATH", "VIRTUAL_ENV", "HOME", "SHELL", "PWD"];
  if (e.shellIntegrationEnvironmentReporting && (N ? (t.windowsUseConptyDll || t.windowsEnableConpty && nt() >= 22631 && a !== "bash.exe") && (u.VSCODE_SHELL_ENV_REPORTING = d.join(",")) : u.VSCODE_SHELL_ENV_REPORTING = d.join(",")), N) return a === "pwsh.exe" || a === "powershell.exe" ? (!o || xo(o) ? h = Q.get("windows-pwsh") : Lo(o) && (h = Q.get("windows-pwsh-login")), h ? (h = [...h], h[h.length - 1] = mt(h[h.length - 1], l, ""), u.VSCODE_STABLE = r.quality === "stable" ? "1" : "0", {
    type: c,
    newArgs: h,
    envMixin: u
  }) : {
    type: "failure",
    reason: "unsupportedArgs"
  }) : a === "bash.exe" ? (!o || o.length === 0 ? h = Q.get("bash") : Ui(o) && (u.VSCODE_SHELL_LOGIN = "1", Ci(t, u, a), h = Q.get("bash")), h ? (h = [...h], h[h.length - 1] = mt(h[h.length - 1], l), u.VSCODE_STABLE = r.quality === "stable" ? "1" : "0", {
    type: c,
    newArgs: h,
    envMixin: u
  }) : {
    type: "failure",
    reason: "unsupportedArgs"
  }) : (s.warn(`Shell integration cannot be enabled for executable "${e.executable}" and args`, e.args), {
    type: "failure",
    reason: "unsupportedShell"
  });
  switch (a) {
    case "bash":
      return !o || o.length === 0 ? h = Q.get("bash") : Ui(o) && (u.VSCODE_SHELL_LOGIN = "1", Ci(t, u, a), h = Q.get("bash")), h ? (h = [...h], h[h.length - 1] = mt(h[h.length - 1], l), u.VSCODE_STABLE = r.quality === "stable" ? "1" : "0", {
        type: c,
        newArgs: h,
        envMixin: u
      }) : {
        type: "failure",
        reason: "unsupportedArgs"
      };
    case "fish":
      return !o || o.length === 0 ? h = Q.get("fish") : Ui(o) ? h = Q.get("fish-login") : (o === Q.get("fish") || o === Q.get("fish-login")) && (h = o), h ? (Ci(t, u, a), h = [...h], h[h.length - 1] = mt(h[h.length - 1], l), {
        type: c,
        newArgs: h,
        envMixin: u
      }) : {
        type: "failure",
        reason: "unsupportedArgs"
      };
    case "pwsh":
      return !o || xo(o) ? h = Q.get("pwsh") : Lo(o) && (h = Q.get("pwsh-login")), h ? (h = [...h], h[h.length - 1] = mt(h[h.length - 1], l, ""), u.VSCODE_STABLE = r.quality === "stable" ? "1" : "0", {
        type: c,
        newArgs: h,
        envMixin: u
      }) : {
        type: "failure",
        reason: "unsupportedArgs"
      };
    case "zsh":
      {
        if (!o || o.length === 0 ? h = Q.get("zsh") : Ui(o) ? (h = Q.get("zsh-login"), Ci(t, u, a)) : (o === Q.get("zsh") || o === Q.get("zsh-login")) && (h = o), !h) return {
          type: "failure",
          reason: "unsupportedArgs"
        };
        h = [...h], h[h.length - 1] = mt(h[h.length - 1], l);
        let f;
        try {
          f = Pi.userInfo().username;
        } catch {
          f = "unknown";
        }
        const _ = Yh(Pi.tmpdir()),
          E = O(_, `${f}-${r.applicationName}-zsh`);
        if (!n) try {
          await So(Eo)(E, 960);
        } catch (R) {
          if (R.message.includes("ENOENT")) {
            try {
              Qh(E);
            } catch (U) {
              return s.error(`Failed to create zdotdir at ${E}: ${U}`), {
                type: "failure",
                reason: "failedToCreateTmpDir"
              };
            }
            try {
              await So(Eo)(E, 960);
            } catch {
              return s.error(`Failed to set sticky bit on ${E}: ${R}`), {
                type: "failure",
                reason: "failedToSetStickyBit"
              };
            }
          }
          return s.error(`Failed to set sticky bit on ${E}: ${R}`), {
            type: "failure",
            reason: "failedToSetStickyBit"
          };
        }
        u.ZDOTDIR = E;
        const g = i?.ZDOTDIR ?? Pi.homedir() ?? "~";
        u.USER_ZDOTDIR = g;
        const y = [];
        return y.push({
          source: O(l, "out/vs/workbench/contrib/terminal/common/scripts/shellIntegration-rc.zsh"),
          dest: O(E, ".zshrc")
        }), y.push({
          source: O(l, "out/vs/workbench/contrib/terminal/common/scripts/shellIntegration-profile.zsh"),
          dest: O(E, ".zprofile")
        }), y.push({
          source: O(l, "out/vs/workbench/contrib/terminal/common/scripts/shellIntegration-env.zsh"),
          dest: O(E, ".zshenv")
        }), y.push({
          source: O(l, "out/vs/workbench/contrib/terminal/common/scripts/shellIntegration-login.zsh"),
          dest: O(E, ".zlogin")
        }), {
          type: c,
          newArgs: h,
          envMixin: u,
          filesToCopy: y
        };
      }
  }
  return s.warn(`Shell integration cannot be enabled for executable "${e.executable}" and args`, e.args), {
    type: "failure",
    reason: "unsupportedShell"
  };
}
function Ci(e, t, i) {
  if ((qe || i === "fish") && e.environmentVariableCollections) {
    const s = Vh(e.environmentVariableCollections),
      n = new jh(s).getVariableMap({
        workspaceFolder: e.workspaceFolder
      }).get("PATH"),
      o = [];
    if (n) for (const a of n) a.type === Ne.Prepend && o.push(a.value);
    o.length > 0 && (t.VSCODE_PATH_PREFIX = o.join(""));
  }
}
var Q = new Map();
Q.set("windows-pwsh", ["-noexit", "-command", 'try { . "{0}\\out\\vs\\workbench\\contrib\\terminal\\common\\scripts\\shellIntegration.ps1" } catch {}{1}']), Q.set("windows-pwsh-login", ["-l", "-noexit", "-command", 'try { . "{0}\\out\\vs\\workbench\\contrib\\terminal\\common\\scripts\\shellIntegration.ps1" } catch {}{1}']), Q.set("pwsh", ["-noexit", "-command", '. "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.ps1"{1}']), Q.set("pwsh-login", ["-l", "-noexit", "-command", '. "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.ps1"']), Q.set("zsh", ["-i"]), Q.set("zsh-login", ["-il"]), Q.set("bash", ["--init-file", "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration-bash.sh"]), Q.set("fish", ["--init-command", 'source "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.fish"']), Q.set("fish-login", ["-l", "--init-command", 'source "{0}/out/vs/workbench/contrib/terminal/common/scripts/shellIntegration.fish"']);
var Mi = ["-login", "-l"],
  ko = ["--login", "-l"],
  Zh = ["-i", "--interactive"],
  Oi = ["-nol", "-nologo"];
function Lo(e) {
  return typeof e == "string" ? Mi.includes(e.toLowerCase()) : e.length === 1 && Mi.includes(e[0].toLowerCase()) || e.length === 2 && (Mi.includes(e[0].toLowerCase()) || Mi.includes(e[1].toLowerCase())) && (Oi.includes(e[0].toLowerCase()) || Oi.includes(e[1].toLowerCase()));
}
function xo(e) {
  return typeof e == "string" ? Oi.includes(e.toLowerCase()) : e.length === 0 || e?.length === 1 && Oi.includes(e[0].toLowerCase());
}
function Ui(e) {
  return typeof e != "string" && (e = e.filter(t => !Zh.includes(t.toLowerCase()))), e === "string" && ko.includes(e.toLowerCase()) || typeof e != "string" && e.length === 1 && ko.includes(e[0].toLowerCase());
}
p();
import * as Zt from "fs";
import { exec as eu } from "child_process";
p();
var tu = Ue("productService");
p(), p();
import { exec as Ni } from "child_process";