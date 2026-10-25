vs.IDLE_START_EVENT_NAME = "UserIdleStart", vs.IDLE_STOP_EVENT_NAME = "UserIdleStop", vs = N([x(1, Jt), x(2, ot)], vs);
function uy() {
  const e = m(2248, null, Er.nameLong),
    t = m(2249, null, "https://cursor.com/privacy", "https://cursor.com/security"),
    i = zt ? "" : m(2250, null);
  return `
${e} ${t} ${i}
`;
}
var hy = Ft.as(di.Configuration);
hy.registerConfiguration({
  id: Am,
  order: 1,
  type: "object",
  title: "Crash Reporting",
  properties: {
    [mn]: {
      type: "string",
      enum: ["all", "off"],
      enumDescriptions: ["Send OS-level crash reports.", "Disable crash reporting."],
      markdownDescription: uy(),
      default: "all",
      restricted: !0,
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    },
    [fa]: {
      type: "boolean",
      markdownDescription: Er.privacyStatementUrl ? m(2252, null, Er.nameLong, Er.privacyStatementUrl) : m(2251, null, Er.nameLong),
      default: !0,
      restricted: !0,
      markdownDeprecationMessage: m(2253, null, `\`#${mn}#\``),
      scope: 1,
      tags: ["usesOnlineServices", "telemetry"]
    }
  }
}), b();
import * as Nn from "fs";
async function fy(e, t) {
  const i = Object.create(null),
    r = (n, o) => {
      const a = JSON.parse(n);
      i[o] = a;
    };
  if (t) {
    const n = [],
      o = await de.readdir(t);
    for (const l of o) try {
      (await Nn.promises.stat(H(t, l))).isDirectory() && n.push(l);
    } catch {}
    const a = [];
    for (const l of n) (await de.readdir(H(t, l))).filter(h => h === "telemetry.json").length === 1 && a.push(l);
    for (const l of a) {
      const c = (await Nn.promises.readFile(H(t, l, "telemetry.json"))).toString();
      r(c, l);
    }
  }
  let s = (await Nn.promises.readFile(H(e, "telemetry-core.json"))).toString();
  return r(s, "vscode-core"), s = (await Nn.promises.readFile(H(e, "telemetry-extensions.json"))).toString(), r(s, "vscode-extensions"), JSON.stringify(i, null, 4);
}
b(), b();
var dy = [],
  py = new Set();
function gy(e, t, i, r) {
  t instanceof He || (t = new He(t, [], !!i, i === 2)), dy.push([e, t]), r === 1 && py.add(e);
}
b();
var Mf,
  gl = class {
    constructor(e, t, i) {
      this.level = e, this.key = t, this.value = i, this.forward = [];
    }
  },
  ys = void 0,
  my = class Ir {
    constructor(t, i = 2 ** 16) {
      this.comparator = t, this[Mf] = "SkipList", this._level = 0, this._size = 0, this._maxLevel = Math.max(1, Math.log2(i) | 0), this._header = new gl(this._maxLevel, ys, ys);
    }
    get size() {
      return this._size;
    }
    clear() {
      this._header = new gl(this._maxLevel, ys, ys), this._size = 0;
    }
    has(t) {
      return !!Ir._search(this, t, this.comparator);
    }
    get(t) {
      return Ir._search(this, t, this.comparator)?.value;
    }
    set(t, i) {
      return Ir._insert(this, t, i, this.comparator) && (this._size += 1), this;
    }
    delete(t) {
      const i = Ir._delete(this, t, this.comparator);
      return i && (this._size -= 1), i;
    }
    forEach(t, i) {
      let r = this._header.forward[0];
      for (; r;) t.call(i, r.value, r.key, this), r = r.forward[0];
    }
    [(Mf = Symbol.toStringTag, Symbol.iterator)]() {
      return this.entries();
    }
    *entries() {
      let t = this._header.forward[0];
      for (; t;) yield [t.key, t.value], t = t.forward[0];
    }
    *keys() {
      let t = this._header.forward[0];
      for (; t;) yield t.key, t = t.forward[0];
    }
    *values() {
      let t = this._header.forward[0];
      for (; t;) yield t.value, t = t.forward[0];
    }
    toString() {
      let t = "[SkipList]:",
        i = this._header.forward[0];
      for (; i;) t += `node(${i.key}, ${i.value}, lvl:${i.level})`, i = i.forward[0];
      return t;
    }
    static _search(t, i, r) {
      let s = t._header;
      for (let n = t._level - 1; n >= 0; n--) for (; s.forward[n] && r(s.forward[n].key, i) < 0;) s = s.forward[n];
      if (s = s.forward[0], s && r(s.key, i) === 0) return s;
    }
    static _insert(t, i, r, s) {
      const n = [];
      let o = t._header;
      for (let a = t._level - 1; a >= 0; a--) {
        for (; o.forward[a] && s(o.forward[a].key, i) < 0;) o = o.forward[a];
        n[a] = o;
      }
      if (o = o.forward[0], o && s(o.key, i) === 0) return o.value = r, !1;
      {
        const a = Ir._randomLevel(t);
        if (a > t._level) {
          for (let l = t._level; l < a; l++) n[l] = t._header;
          t._level = a;
        }
        o = new gl(a, i, r);
        for (let l = 0; l < a; l++) o.forward[l] = n[l].forward[l], n[l].forward[l] = o;
        return !0;
      }
    }
    static _randomLevel(t, i = .5) {
      let r = 1;
      for (; Math.random() < i && r < t._maxLevel;) r += 1;
      return r;
    }
    static _delete(t, i, r) {
      const s = [];
      let n = t._header;
      for (let o = t._level - 1; o >= 0; o--) {
        for (; n.forward[o] && r(n.forward[o].key, i) < 0;) n = n.forward[o];
        s[o] = n;
      }
      if (n = n.forward[0], !n || r(n.key, i) !== 0) return !1;
      for (let o = 0; o < t._level && s[o].forward[o] === n; o++) s[o].forward[o] = n.forward[o];
      for (; t._level > 0 && t._header.forward[t._level - 1] === ys;) t._level -= 1;
      return !0;
    }
  },
  Vf = class Cl {
    constructor(t) {
      this.uri = t, this.time = Cl._clock++;
    }
    touch() {
      return this.time = Cl._clock++, this;
    }
  };
Vf._clock = 0;
var Wf = Vf,
  ws = class {
    constructor(e) {
      this._fileService = e, this._dispooables = new Ve(), this._limit = 2 ** 16, this._comparisonKeys = new WeakMap();
      const t = new Map(),
        i = r => {
          let s = t.get(r.scheme);
          return s === void 0 && (s = e.hasProvider(r) && !this._fileService.hasCapability(r, 1024), t.set(r.scheme, s)), s;
        };
      this._dispooables.add(ne.any(e.onDidChangeFileSystemProviderRegistrations, e.onDidChangeFileSystemProviderCapabilities)(r => {
        t.delete(r.scheme), this._comparisonKeys = new WeakMap();
      })), this.extUri = new zs(i), this._canonicalUris = new my((r, s) => {
        if (r === s) return 0;
        const n = this._getComparisonKey(r),
          o = this._getComparisonKey(s);
        return n < o ? -1 : n > o ? 1 : 0;
      }, this._limit);
    }
    _getComparisonKey(e) {
      let t = this._comparisonKeys.get(e);
      return t === void 0 && (t = this.extUri.getComparisonKey(e, !0), this._comparisonKeys.set(e, t)), t;
    }
    dispose() {
      this._dispooables.dispose(), this._canonicalUris.clear();
    }
    asCanonicalUri(e) {
      this._fileService.hasProvider(e) && (e = qp(e));
      const t = this._canonicalUris.get(e);
      return t ? t.touch().uri.with({
        fragment: e.fragment
      }) : (this._canonicalUris.set(e, new Wf(e)), this._checkTrim(), e);
    }
    _checkTrim() {
      if (this._canonicalUris.size < this._limit) return;
      const e = [...this._canonicalUris.entries()].sort((i, r) => i[1].time < r[1].time ? 1 : i[1].time > r[1].time ? -1 : 0);
      Wf._clock = 0, this._canonicalUris.clear();
      const t = this._limit * .5;
      for (let i = 0; i < t; i++) this._canonicalUris.set(e[i][0], e[i][1].touch());
    }
  };
ws = N([x(0, ke)], ws), gy(je, ws, 1), b(), b();
var vy = ue("stateReadService"),
  yy = ue("stateService"),
  br = class extends is {
    constructor(e, t, i, r, s) {
      super(i, r, t, s), this.stateReadonlyService = e, this.nativeEnvironmentService = i;
    }
    getStoredProfiles() {
      return this.stateReadonlyService.getItem(br.PROFILES_KEY, []).map(t => ({
        ...t,
        location: Te(t.location) ? this.uriIdentityService.extUri.joinPath(this.profilesHome, t.location) : k.revive(t.location)
      }));
    }
    getStoredProfileAssociations() {
      return this.stateReadonlyService.getItem(br.PROFILE_ASSOCIATIONS_KEY, {});
    }
    getDefaultProfileExtensionsLocation() {
      return this.uriIdentityService.extUri.joinPath(k.file(this.nativeEnvironmentService.extensionsPath).with({
        scheme: this.profilesHome.scheme
      }), "extensions.json");
    }
  };
br = N([x(0, vy), x(1, je), x(2, St), x(3, ke), x(4, pe)], br);
var zi = class extends br {
  constructor(e, t, i, r, s) {
    super(e, t, i, r, s), this.stateService = e;
  }
  saveStoredProfiles(e) {
    e.length ? this.stateService.setItem(zi.PROFILES_KEY, e.map(t => ({
      ...t,
      location: this.uriIdentityService.extUri.basename(t.location)
    }))) : this.stateService.removeItem(zi.PROFILES_KEY);
  }
  saveStoredProfileAssociations(e) {
    e.emptyWindows || e.workspaces ? this.stateService.setItem(zi.PROFILE_ASSOCIATIONS_KEY, e) : this.stateService.removeItem(zi.PROFILE_ASSOCIATIONS_KEY);
  }
};
zi = N([x(0, yy), x(1, je), x(2, St), x(3, ke), x(4, pe)], zi);
var $f = class extends zi {
  constructor(e, t, i, r) {
    super(new cy(0, t, r, i), e, t, i, r);
  }
  async init() {
    return await this.stateService.init(), super.init();
  }
};
$f = N([x(0, je), x(1, St), x(2, ke), x(3, pe)], $f), b(), b();
import { networkInterfaces as wy } from "os";
b();
import { networkInterfaces as _y } from "os";
var Ey = new Set(["00:00:00:00:00:00", "ff:ff:ff:ff:ff:ff", "ac:de:48:00:11:22"]);
function Sy(e) {
  const t = e.replace(/\-/g, ":").toLowerCase();
  return !Ey.has(t);
}
function by() {
  const e = _y();
  for (const t in e) {
    const i = e[t];
    if (i) {
      for (const {
        mac: r
      } of i) if (Sy(r)) return r;
    }
  }
  throw new Error("Unable to retrieve mac address (unexpected format)");
}
import { platform as ml } from "process";
import { execSync as xy } from "child_process";
var P6 = new class {
    _isVirtualMachineMacAddress(e) {
      return this._virtualMachineOUIs || (this._virtualMachineOUIs = hr.forStrings(), this._virtualMachineOUIs.set("00-50-56", !0), this._virtualMachineOUIs.set("00-0C-29", !0), this._virtualMachineOUIs.set("00-05-69", !0), this._virtualMachineOUIs.set("00-03-FF", !0), this._virtualMachineOUIs.set("00-1C-42", !0), this._virtualMachineOUIs.set("00-16-3E", !0), this._virtualMachineOUIs.set("08-00-27", !0), this._virtualMachineOUIs.set("00:50:56", !0), this._virtualMachineOUIs.set("00:0C:29", !0), this._virtualMachineOUIs.set("00:05:69", !0), this._virtualMachineOUIs.set("00:03:FF", !0), this._virtualMachineOUIs.set("00:1C:42", !0), this._virtualMachineOUIs.set("00:16:3E", !0), this._virtualMachineOUIs.set("08:00:27", !0)), !!this._virtualMachineOUIs.findSubstr(e);
    }
    value() {
      if (this._value === void 0) {
        let e = 0,
          t = 0;
        const i = wy();
        for (const r in i) {
          const s = i[r];
          if (s) for (const {
            mac: n,
            internal: o
          } of s) o || (t += 1, this._isVirtualMachineMacAddress(n.toUpperCase()) && (e += 1));
        }
        this._value = t > 0 ? e / t : 0;
      }
      return this._value;
    }
  }(),
  vl;
async function Iy(e) {
  return vl || (vl = (async () => {
    let t;
    try {
      t = await Ly(!1);
    } catch (i) {
      e(i);
    }
    return t || dt();
  })()), vl;
}
async function Py(e) {
  try {
    const t = await import("crypto"),
      i = by();
    return t.createHash("sha256").update(i, "utf8").digest("hex");
  } catch (t) {
    e(t);
    return;
  }
}
var Ry = {
    native: "%windir%\\System32",
    mixed: "%windir%\\sysnative\\cmd.exe /c %windir%\\System32",
    notdefined: ""
  },
  Ay = {
    darwin: "ioreg -rd1 -c IOPlatformExpertDevice",
    win32: `${Ry[ky()]}\\REG.exe QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`,
    linux: "( cat /var/lib/dbus/machine-id /etc/machine-id 2> /dev/null || hostname ) | head -n 1 || :",
    freebsd: "kenv -q smbios.system.uuid || sysctl -n kern.hostuuid"
  };
function ky() {
  return ml !== "win32" ? "notdefined" : process.arch === "ia32" && process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432") ? "mixed" : "native";
}
function Dy(e) {
  switch (ml) {
    case "darwin":
      return e.split("IOPlatformUUID")[1].split(`
`)[0].replace(/\=|\s+|\"/ig, "").toLowerCase();
    case "win32":
      return e.toString().split("REG_SZ")[1].replace(/\r+|\n+|\s+/ig, "").toLowerCase();
    case "linux":
      return e.toString().replace(/\r+|\n+|\s+/ig, "").toLowerCase();
    case "freebsd":
      return e.toString().replace(/\r+|\n+|\s+/ig, "").toLowerCase();
    default:
      throw new Error(`Unsupported platform: ${process.platform}`);
  }
}
async function Ly(e) {
  let t = Dy(xy(Ay[ml], {
      timeout: 5e3
    }).toString()),
    i;
  try {
    i = (await import("crypto")).createHash("sha256").update(t, "utf8").digest("hex");
  } catch {
    i = dt();
  }
  return e ? t : i;
}
var Ty = "Software\\Microsoft\\SQMClient";
async function Cy(e) {
  if (Re) {
    const t = await import("@vscode/windows-registry");
    try {
      return t.GetStringRegKey("HKEY_LOCAL_MACHINE", Ty, "MachineId") || "";
    } catch (i) {
      return e(i), "";
    }
  }
  return "";
}
async function Oy(e) {
  try {
    return await (await import("@vscode/deviceid")).getDeviceId();
  } catch (t) {
    return e(t), dt();
  }
}
async function Uy(e, t) {
  let i = e.getItem(xm);
  return (typeof i != "string" || Tt && i === "6c9d2bc8f91b89624add29c0abeae7fb42bf539fa1cdb2e3e57cd668fa9bcead") && (i = await Iy(t.error.bind(t))), i;
}
async function Ny(e, t) {
  let i = e.getItem(Im);
  return typeof i != "string" && (i = await Py(t.error.bind(t))), i;
}
async function Fy(e, t) {
  let i = e.getItem(Pm);
  return typeof i != "string" && (i = await Cy(t.error.bind(t))), i;
}
async function My(e, t) {
  let i = e.getItem(Rm);
  return typeof i != "string" && (i = await Oy(t.error.bind(t))), i;
}
b();
var yl = class extends Ra {
  constructor(e, t, i, r, s) {
    super(k.file(e.extensionsPath), t, i, r, s);
  }
};
yl = N([x(0, St), x(1, ke), x(2, Dt), x(3, je), x(4, pe)], yl), b();
var Vy = class extends Q {
  get vscodeService() {
    return this;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  constructor(e, t = []) {
    super(), this.logger = new u0([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(i => this.setLevel(i)));
  }
  get onDidChangeLogLevel() {
    return this.logger.onDidChangeLogLevel;
  }
  setLevel(e) {
    this.logger.setLevel(e);
  }
  getLevel() {
    return this.logger.getLevel();
  }
  trace(e, ...t) {
    this.logger.trace(e, ...t);
  }
  debug(e, ...t) {
    this.logger.debug(e, ...t);
  }
  info(e, ...t) {
    this.logger.info(e, ...t);
  }
  warn(e, ...t) {
    this.logger.warn(e, ...t);
  }
  error(e, ...t) {
    this.logger.error(e, ...t);
  }
  flush() {
    this.logger.flush();
  }
};
b(), b();
async function Wy(e, t, i, r, s) {
  try {
    const n = await import("@vscode/spdlog");
    n.setFlushOn(0);
    const o = await n.createAsyncRotatingLogger(e, t, i, r);
    return s ? o.clearFormatters() : o.setPattern("%Y-%m-%d %H:%M:%S.%e [%l] %v"), o;
  } catch (n) {
    console.error(n);
  }
  return null;
}
function Bf(e, t, i) {
  switch (t) {
    case Se.Trace:
      e.trace(i);
      break;
    case Se.Debug:
      e.debug(i);
      break;
    case Se.Info:
      e.info(i);
      break;
    case Se.Warning:
      e.warn(i);
      break;
    case Se.Error:
      e.error(i);
      break;
    case Se.Off:
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
function qf(e, t) {
  switch (t) {
    case Se.Trace:
      e.setLevel(0);
      break;
    case Se.Debug:
      e.setLevel(1);
      break;
    case Se.Info:
      e.setLevel(2);
      break;
    case Se.Warning:
      e.setLevel(3);
      break;
    case Se.Error:
      e.setLevel(4);
      break;
    case Se.Off:
      e.setLevel(6);
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
var $y = class extends c0 {
    constructor(e, t, i, r, s) {
      super(), this.buffer = [], this.setLevel(s), this._loggerCreationPromise = this._createSpdLogLogger(e, t, i, r), this._register(this.onDidChangeLogLevel(n => {
        this._logger && qf(this._logger, n);
      }));
    }
    async _createSpdLogLogger(e, t, i, r) {
      const s = i ? 6 : 1,
        n = 30 / s * k0.MB,
        o = await Wy(e, t, n, s, r);
      if (o) {
        this._logger = o, qf(this._logger, this.getLevel());
        for (const {
          level: a,
          message: l
        } of this.buffer) Bf(this._logger, a, l);
        this.buffer = [];
      }
    }
    log(e, t) {
      this._logger ? Bf(this._logger, e, t) : this.getLevel() <= e && this.buffer.push({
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
  By = class extends h0 {
    doCreateLogger(e, t, i) {
      return new $y(dt(), e.fsPath, !i?.donotRotate, !!i?.donotUseFormatters, t);
    }
  };
b();
var qy = class extends Q {
  constructor(e, t, i, r, s, n) {
    super(), this.fileSystemScheme = e, this.fileSystemProvider = t, this.userDataScheme = i, this.userDataProfilesService = r, this.uriIdentityService = s, this.logService = n, this.capabilities = Ho(this.fileSystemProvider) ? this.fileSystemProvider.capabilities : this.fileSystemProvider.capabilities & -262145, this.onDidChangeCapabilities = this.fileSystemProvider.onDidChangeCapabilities, this._onDidChangeFile = this._register(new M()), this.onDidChangeFile = this._onDidChangeFile.event, this.watchResources = hr.forUris(() => !(this.capabilities & 1024)), this.atomicReadWriteResources = new Kn(o => this.uriIdentityService.extUri.getComparisonKey(this.toFileSystemResource(o))), this.updateAtomicReadWritesResources(), this._register(r.onDidChangeProfiles(() => this.updateAtomicReadWritesResources())), this._register(this.fileSystemProvider.onDidChangeFile(o => this.handleFileChanges(o)));
  }
  updateAtomicReadWritesResources() {
    this.atomicReadWriteResources.clear();
    for (const e of this.userDataProfilesService.profiles) this.atomicReadWriteResources.add(e.settingsResource), this.atomicReadWriteResources.add(e.keybindingsResource), this.atomicReadWriteResources.add(e.tasksResource), this.atomicReadWriteResources.add(e.extensionsResource);
  }
  open(e, t) {
    return this.fileSystemProvider.open(this.toFileSystemResource(e), t);
  }
  close(e) {
    return this.fileSystemProvider.close(e);
  }
  read(e, t, i, r, s) {
    return this.fileSystemProvider.read(e, t, i, r, s);
  }
  write(e, t, i, r, s) {
    return this.fileSystemProvider.write(e, t, i, r, s);
  }
  watch(e, t) {
    this.watchResources.set(e, e);
    const i = this.fileSystemProvider.watch(this.toFileSystemResource(e), t);
    return Ee(() => {
      this.watchResources.delete(e), i.dispose();
    });
  }
  stat(e) {
    return this.fileSystemProvider.stat(this.toFileSystemResource(e));
  }
  mkdir(e) {
    return this.fileSystemProvider.mkdir(this.toFileSystemResource(e));
  }
  rename(e, t, i) {
    return this.fileSystemProvider.rename(this.toFileSystemResource(e), this.toFileSystemResource(t), i);
  }
  readFile(e, t) {
    return this.fileSystemProvider.readFile(this.toFileSystemResource(e), t);
  }
  readFileStream(e, t, i) {
    return this.fileSystemProvider.readFileStream(this.toFileSystemResource(e), t, i);
  }
  readdir(e) {
    return this.fileSystemProvider.readdir(this.toFileSystemResource(e));
  }
  readdirWithMetadata(e) {
    if (Ho(this.fileSystemProvider)) return this.fileSystemProvider.readdirWithMetadata(this.toFileSystemResource(e));
    throw new Error("readdirWithMetadata not supported");
  }
  enforceAtomicReadFile(e) {
    return this.atomicReadWriteResources.has(e);
  }
  writeFile(e, t, i) {
    return this.fileSystemProvider.writeFile(this.toFileSystemResource(e), t, i);
  }
  enforceAtomicWriteFile(e) {
    return this.atomicReadWriteResources.has(e) ? {
      postfix: ".vsctmp"
    } : !1;
  }
  delete(e, t) {
    return this.fileSystemProvider.delete(this.toFileSystemResource(e), t);
  }
  copy(e, t, i) {
    if (Qo(this.fileSystemProvider)) return this.fileSystemProvider.copy(this.toFileSystemResource(e), this.toFileSystemResource(t), i);
    throw new Error("copy not supported");
  }
  cloneFile(e, t) {
    if (Qu(this.fileSystemProvider)) return this.fileSystemProvider.cloneFile(this.toFileSystemResource(e), this.toFileSystemResource(t));
    throw new Error("clone not supported");
  }
  handleFileChanges(e) {
    const t = [];
    for (const i of e) {
      if (i.resource.scheme !== this.fileSystemScheme) continue;
      const r = this.toUserDataResource(i.resource);
      this.watchResources.findSubstr(r) && t.push({
        resource: r,
        type: i.type,
        cId: i.cId
      });
    }
    t.length && (this.logService.debug("User data changed"), this._onDidChangeFile.fire(t));
  }
  toFileSystemResource(e) {
    return e.with({
      scheme: this.fileSystemScheme
    });
  }
  toUserDataResource(e) {
    return e.with({
      scheme: this.userDataScheme
    });
  }
};
b();
function zy() {
  return process.uncHostAllowlist;
}
function zf(e) {
  if (process.platform !== "win32") return;
  const t = zy();
  if (t) if (typeof e == "string") t.add(e.toLowerCase());else for (const i of Gy(e)) zf(i);
}
function Gy(e) {
  const t = new Set();
  if (Array.isArray(e)) for (const i of e) typeof i == "string" && t.add(i);
  return Array.from(t);
}
function Ky(e) {
  if (typeof e != "string") return;
  const t = ["\\\\.\\UNC\\", "\\\\?\\UNC\\", "\\\\"];
  let i;
  for (const r of t) {
    if (e.indexOf(r) !== 0) continue;
    const n = e.indexOf("\\", r.length);
    if (n === -1) continue;
    const o = e.substring(r.length, n);
    if (o) {
      i = o;
      break;
    }
  }
  return i;
}
b();
function jy(e) {
  return e.type === "gallery";
}
function Hy(e) {
  return e.type === 1 || e.type === 0;
}
var Xy = /^(?<version>\d+\.\d+\.\d+(-.*)?)(@(?<platform>.+))?$/,
  wl = class extends Q {
    constructor(e, t) {
      super(), this.configurationService = t, this._onDidChangeAllowedExtensions = this._register(new M()), this.onDidChangeAllowedExtensionsConfigValue = this._onDidChangeAllowedExtensions.event, this.publisherOrgs = e.extensionPublisherOrgs?.map(i => i.toLowerCase()) ?? [], this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._register(this.configurationService.onDidChangeConfiguration(i => {
        i.affectsConfiguration(ha) && (this._allowedExtensionsConfigValue = this.getAllowedExtensionsValue(), this._onDidChangeAllowedExtensions.fire());
      }));
    }
    get allowedExtensionsConfigValue() {
      return this._allowedExtensionsConfigValue;
    }
    getAllowedExtensionsValue() {
      const e = this.configurationService.getValue(ha);
      if (!Ne(e) || Array.isArray(e)) return;
      const t = Object.entries(e).map(([i, r]) => [i.toLowerCase(), r]);
      if (!(t.length === 1 && t[0][0] === "*" && t[0][1] === !0)) return Object.fromEntries(t);
    }
    isAllowed(e) {
      if (!this._allowedExtensionsConfigValue) return !0;
      let t, i, r, s, n, o;
      jy(e) ? (t = e.identifier.id.toLowerCase(), i = e.version, s = e.properties.isPreReleaseVersion, n = e.publisher.toLowerCase(), o = e.publisherDisplayName.toLowerCase(), r = e.properties.targetPlatform) : Hy(e) ? (t = e.identifier.id.toLowerCase(), i = e.manifest.version, s = e.preRelease, n = e.manifest.publisher.toLowerCase(), o = e.publisherDisplayName?.toLowerCase(), r = e.targetPlatform) : (t = e.id.toLowerCase(), i = e.version ?? "*", r = e.targetPlatform ?? "universal", s = e.prerelease ?? !1, n = e.id.substring(0, e.id.indexOf(".")).toLowerCase(), o = e.publisherDisplayName?.toLowerCase());
      const a = k.parse(`command:workbench.action.openSettings?${encodeURIComponent(JSON.stringify({
          query: `@id:${ha}`
        }))}`).toString(),
        l = this._allowedExtensionsConfigValue[t],
        c = new $i(m(1937, null, a));
      if (!_t(l)) return It(l) ? l ? !0 : c : l === "stable" && s ? new $i(m(1938, null, a)) : i !== "*" && Array.isArray(l) && !l.some(d => {
        const p = Xy.exec(d);
        if (p && p.groups) {
          const {
            platform: v,
            version: y
          } = p.groups;
          return !(y !== i || r !== "universal" && v && r !== v);
        }
        return !1;
      }) ? new $i(m(1939, null, i, a)) : !0;
      const h = o && this.publisherOrgs.includes(o) ? o : n,
        f = this._allowedExtensionsConfigValue[h];
      return _t(f) ? this._allowedExtensionsConfigValue["*"] === !0 ? !0 : c : It(f) ? f ? !0 : new $i(m(1940, null, h, a)) : f === "stable" && s ? new $i(m(1941, null, h, a)) : !0;
    }
  };
wl = N([x(0, ot), x(1, Jt)], wl), b();
var _l = class {
  constructor(e, t) {
    this._logger = e, this._userConfigurationService = t;
  }
  async addMcpDefinitions(e) {
    const t = e.map(i => this.validateConfiguration(i));
    await this.updateMcpInConfig(this._userConfigurationService, t), this._logger.info(`Added MCP servers: ${t.map(i => i.name).join(", ")}`);
  }
  async updateMcpInConfig(e, t) {
    const i = e.getValue("mcp") || {
      servers: {}
    };
    i.servers ??= {};
    for (const r of t) i.servers[r.name] = r.config;
    await e.updateValue("mcp", i);
  }
  validateConfiguration(e) {
    let t;
    try {
      t = JSON.parse(e);
    } catch (s) {
      throw new El(`Invalid JSON '${e}': ${s}`);
    }
    if (!t.name) throw new El(`Missing name property in ${e}`);
    if (!("command" in t) && !("url" in t)) throw new El(`Missing command or URL property in ${e}`);
    const {
      name: i,
      ...r
    } = t;
    return {
      name: i,
      config: r
    };
  }
};
_l = N([x(1, Jt)], _l);
var El = class extends Error {
  constructor(e) {
    super(e), this.stack = e;
  }
};
b();
function Qy(e) {
  if (!e?.serviceUrl) return null;
  const t = [{
    id: `${e.serviceUrl}/extensionquery`,
    type: "ExtensionQueryService"
  }, {
    id: `${e.serviceUrl}/vscode/{publisher}/{name}/latest`,
    type: "ExtensionLatestVersionUriTemplate"
  }, {
    id: `${e.serviceUrl}/publishers/{publisher}/extensions/{name}/{version}/stats?statType={statTypeName}`,
    type: "ExtensionStatisticsUriTemplate"
  }, {
    id: `${e.serviceUrl}/itemName/{publisher}.{name}/version/{version}/statType/{statTypeValue}/vscodewebextension`,
    type: "WebExtensionStatisticsUriTemplate"
  }];
  return e.publisherUrl && t.push({
    id: `${e.publisherUrl}/{publisher}`,
    type: "PublisherViewUriTemplate"
  }), e.itemUrl && (t.push({
    id: `${e.itemUrl}/?itemName={publisher}.{name}`,
    type: "ExtensionDetailsViewUriTemplate"
  }), t.push({
    id: `${e.itemUrl}/?itemName={publisher}.{name}&ssr=false#review-details`,
    type: "ExtensionRatingViewUriTemplate"
  })), e.resourceUrlTemplate && t.push({
    id: e.resourceUrlTemplate,
    type: "ExtensionResourceUriTemplate"
  }), {
    version: "",
    resources: t,
    capabilities: {
      extensionQuery: {
        filtering: [{
          name: "Tag",
          value: 1
        }, {
          name: "ExtensionId",
          value: 4
        }, {
          name: "Category",
          value: 5
        }, {
          name: "ExtensionName",
          value: 7
        }, {
          name: "Target",
          value: 8
        }, {
          name: "Featured",
          value: 9
        }, {
          name: "SearchText",
          value: 10
        }, {
          name: "ExcludeWithFlags",
          value: 12
        }],
        sorting: [{
          name: "NoneOrRelevance",
          value: 0
        }, {
          name: "LastUpdatedDate",
          value: 1
        }, {
          name: "Title",
          value: 2
        }, {
          name: "PublisherName",
          value: 3
        }, {
          name: "InstallCount",
          value: 4
        }, {
          name: "AverageRating",
          value: 6
        }, {
          name: "PublishedDate",
          value: 10
        }, {
          name: "WeightedRating",
          value: 12
        }],
        flags: [{
          name: "None",
          value: 0
        }, {
          name: "IncludeVersions",
          value: 1
        }, {
          name: "IncludeFiles",
          value: 2
        }, {
          name: "IncludeCategoryAndTags",
          value: 4
        }, {
          name: "IncludeSharedAccounts",
          value: 8
        }, {
          name: "IncludeVersionProperties",
          value: 16
        }, {
          name: "ExcludeNonValidated",
          value: 32
        }, {
          name: "IncludeInstallationTargets",
          value: 64
        }, {
          name: "IncludeAssetUri",
          value: 128
        }, {
          name: "IncludeStatistics",
          value: 256
        }, {
          name: "IncludeLatestVersionOnly",
          value: 512
        }, {
          name: "Unpublished",
          value: 4096
        }, {
          name: "IncludeNameConflictInfo",
          value: 32768
        }, {
          name: "IncludeLatestPrereleaseAndStableVersionOnly",
          value: 65536
        }]
      },
      signing: {
        allRepositorySigned: !0,
        allPublicRepositorySigned: !0
      }
    }
  };
}
var Sl = class extends Q {
  constructor(e) {
    super(), this.productService = e, this.onDidChangeExtensionGalleryManifest = ne.None;
  }
  isEnabled() {
    return !!this.productService.extensionsGallery?.serviceUrl;
  }
  async getExtensionGalleryManifest() {
    return Qy(this.productService.extensionsGallery);
  }
};
Sl = N([x(0, ot)], Sl);
var Jy = class extends Q {
  constructor(e) {
    super(), this.argv = e, this.registerListeners();
  }
  registerListeners() {
    process.once("exit", () => this.dispose());
  }
  async run() {
    const [e, t] = await this.initServices();
    return e.invokeFunction(async i => {
      const r = i.get(pe),
        s = i.get(ke),
        n = i.get(St),
        o = i.get(Dt);
      r.info("CLI main", this.argv), this.registerErrorHandler(r), await this.doRun(n, s, o, e), await Promise.all(t.map(a => {
        jp(a.flush(), 1e3);
      }));
    });
  }
  async initServices() {
    const e = new Af(),
      t = {
        _serviceBrand: void 0,
        ...Er
      };
    e.set(ot, t);
    const i = new z0(this.argv, t);
    e.set(St, i), await Promise.all([this.allowWindowsUNCPath(i.appSettingsHome.with({
      scheme: le.file
    }).fsPath), this.allowWindowsUNCPath(i.extensionsPath)].map(R => R ? xd.promises.mkdir(R, {
      recursive: !0
    }) : void 0));
    const r = new By(p0(i), i.logsHome);
    e.set(a0, r);
    const s = this._register(r.createLogger("cli", {
        name: m(180, null)
      })),
      n = [];
    r.getLogLevel() === Se.Trace && n.push(new Ni(r.getLogLevel()));
    const o = this._register(new Vy(s, n));
    e.set(pe, o);
    const a = this._register(new fs(o));
    e.set(ke, a);
    const l = this._register(new R2(o));
    a.registerProvider(le.file, l);
    const c = new ws(a);
    e.set(je, c);
    const h = new Un(1, i, o, a),
      f = new br(h, c, i, a, o);
    e.set(Dt, f), a.registerProvider(le.vscodeUserData, new qy(le.file, l, le.vscodeUserData, f, c, o));
    let d;
    Re && t.win32RegValueName ? d = this._register(new Cn(o, t.win32RegValueName)) : Tt && t.darwinBundleIdentifier ? d = this._register(new Cn(o, t.darwinBundleIdentifier)) : i.policyFile ? d = this._register(new ll(i.policyFile, a, o)) : d = new Ku(), e.set(zu, d);
    const p = this._register(new w0(f.defaultProfile.settingsResource, a, d, o));
    e.set(Jt, p), await Promise.all([h.init(), p.initialize()]);
    let v;
    try {
      v = await Uy(h, o);
    } catch (R) {
      R.code !== "ENOENT" && o.error(R);
    }
    const y = await Ny(h, o),
      E = await Fy(h, o),
      w = await My(h, o);
    f.init(), e.set(je, new ws(a));
    const I = new dl("local", p, i, o);
    e.set(es, I), e.set(ju, new He(sa, void 0, !0)), e.set(_i, new He(yl, void 0, !0)), e.set(Pn, new He(Xa, void 0, !0)), e.set(Fh, new He(ls, void 0, !0)), e.set(Vi, new He(wl, void 0, !0)), e.set(C4, new He(Ka, void 0, !0)), e.set(rs, new He(Sl)), e.set(yi, new He(Pa, void 0, !0)), e.set(C2, new He(ol, void 0, !1));
    const D = [],
      W = Om(t, p);
    if (mh(t, i)) {
      D.push(Cm);
      const R = {
        appenders: D,
        sendErrorTelemetry: !1,
        commonProperties: Sm(Pd(), Id(), process.arch, t.commit, t.version, v, y, E, w, W),
        piiPaths: Um(i)
      };
      e.set(ii, new He(vs, [R], !1));
    } else e.set(ii, Lm);
    return [new L2(e), D];
  }
  allowWindowsUNCPath(e) {
    if (Re) {
      const t = Ky(e);
      t && zf(t);
    }
    return e;
  }
  registerErrorHandler(e) {
    kd(t => {
      const i = Ci(t, !0);
      i && e.error(`[uncaught exception in CLI]: ${i}`);
    }), process.on("uncaughtException", t => {
      Dd(t) || yt(t);
    }), process.on("unhandledRejection", t => yt(t));
  }
  async doRun(e, t, i, r) {
    let s;
    if (e.args.profile && (s = i.profiles.find(o => o.name === e.args.profile), !s)) throw new Error(`Profile '${e.args.profile}' not found.`);
    const n = (s ?? i.defaultProfile).extensionsResource;
    if (this.argv["list-extensions"]) return r.createInstance(Wi, new Ni(Se.Info, !1)).listExtensions(!!this.argv["show-versions"], this.argv.category, n);
    if (this.argv["install-extension"] || this.argv["install-builtin-extension"]) {
      const o = {
        isMachineScoped: !!this.argv["do-not-sync"],
        installPreReleaseVersion: !!this.argv["pre-release"],
        donotIncludePackAndDependencies: !!this.argv["do-not-include-pack-dependencies"],
        profileLocation: n
      };
      return r.createInstance(Wi, new Ni(Se.Info, !1)).installExtensions(this.asExtensionIdOrVSIX(this.argv["install-extension"] || []), this.asExtensionIdOrVSIX(this.argv["install-builtin-extension"] || []), o, !!this.argv.force);
    } else {
      if (this.argv["uninstall-extension"]) return r.createInstance(Wi, new Ni(Se.Info, !1)).uninstallExtensions(this.asExtensionIdOrVSIX(this.argv["uninstall-extension"]), !!this.argv.force, n);
      if (this.argv["update-extensions"]) return r.createInstance(Wi, new Ni(Se.Info, !1)).updateExtensions(n);
      if (this.argv["locate-extension"]) return r.createInstance(Wi, new Ni(Se.Info, !1)).locateExtension(this.argv["locate-extension"]);
      if (this.argv["add-mcp"]) return r.createInstance(_l, new Ni(Se.Info, !1)).addMcpDefinitions(this.argv["add-mcp"]);
      this.argv.telemetry && console.log(await fy(e.appRoot, e.extensionsPath));
    }
  }
  asExtensionIdOrVSIX(e) {
    return e.map(t => /\.vsix$/i.test(t) ? k.file(Rc(t) ? t : H(Or(), t)) : t);
  }
};
async function Yy(e) {
  const t = new Jy(e);
  try {
    await t.run();
  } finally {
    t.dispose();
  }
}
export { Yy as main };