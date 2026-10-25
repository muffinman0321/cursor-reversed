function CE(e, t, i, r, s, n, o, a, c, l, h) {
  const d = Object.create(null);
  d["common.machineId"] = n, d["common.macMachineId"] = o, d["common.sqmId"] = a, d["common.devDeviceId"] = c, d.sessionID = wt() + Date.now(), d.commitHash = r, d.version = s, d["common.platformVersion"] = (e || "").replace(/^(\d+)(\.\d+)?(\.\d+)?(.*)/, "$1$2$3"), d["common.platform"] = K_(Yn), d["common.nodePlatform"] = of, d["common.nodeArch"] = i, d["common.product"] = h || "desktop", l && (d["common.msftInternal"] = l);
  let f = 0;
  const p = Date.now();
  Object.defineProperties(d, {
    timestamp: {
      get: () => new Date(),
      enumerable: !0
    },
    "common.timesincesessionstart": {
      get: () => Date.now() - p,
      enumerable: !0
    },
    "common.sequence": {
      get: () => f++,
      enumerable: !0
    }
  }), j_ && (d["common.snap"] = "true");
  const m = DE(t);
  return m && (d["common.platformDetail"] = m), d;
}
function LE(e) {
  const t = pt.USERDNSDOMAIN;
  if (!t) return !1;
  const i = t.toLowerCase();
  return e.some(r => i === r);
}
var OE = class {
    constructor(e) {
      this.value = e, this.isTrustedTelemetryValue = !0;
    }
  },
  NE = class {
    constructor() {
      this.telemetryLevel = 0, this.sessionId = "someValue.sessionId", this.machineId = "someValue.machineId", this.macMachineId = "someValue.macMachineId", this.sqmId = "someValue.sqmId", this.devDeviceId = "someValue.devDeviceId", this.firstSessionDate = "someValue.firstSessionDate", this.sendErrorTelemetry = !1;
    }
    registerAuthId() {}
    publicLogError() {}
    publicLogError2() {}
    publicLogCapture() {}
    setExperimentProperty() {}
  },
  FE = new NE(),
  Ng = "telemetry",
  ME = {
    id: Ng,
    name: y(2254, null)
  },
  UE = {
    registerAuthId: () => null,
    log: () => null,
    flush: () => Promise.resolve(null),
    capture: () => null
  };
function Fg(e, t) {
  return !t.isBuilt && !t.disableTelemetry ? !0 : !(t.disableTelemetry || !e.enableTelemetry);
}
function $E(e, t) {
  return t.extensionTestsLocationURI ? !0 : !(t.isBuilt || t.disableTelemetry || e.enableTelemetry && e.aiConfig?.ariaKey);
}
function Mg(e) {
  const t = e.getValue(Vo),
    i = e.getValue(kg);
  if (e.getValue(Pl) === !1 || i === !1) return 0;
  switch (t ?? "all") {
    case "all":
      return 3;
    case "off":
      return 0;
  }
}
function WE(e) {
  const t = {},
    i = {},
    r = {};
  Ug(e, r);
  for (let s in r) {
    s = s.length > 150 ? s.substr(s.length - 149) : s;
    const n = r[s];
    typeof n == "number" ? i[s] = n : typeof n == "boolean" ? i[s] = n ? 1 : 0 : typeof n == "string" ? (n.length > 8192 && console.warn(`Telemetry property: ${s} has been trimmed to 8192, the original length is ${n.length}`), t[s] = n.substring(0, 8191)) : typeof n < "u" && n !== null && (t[s] = n);
  }
  return {
    properties: t,
    measurements: i
  };
}
function Ug(e, t, i = 0, r) {
  if (e) for (const s of Object.getOwnPropertyNames(e)) {
    const n = e[s],
      o = r ? r + s : s;
    Array.isArray(n) ? t[o] = ag(n) : n instanceof Date ? t[o] = n.toISOString() : Ve(n) ? i < 2 ? Ug(n, t, i + 1, o + ".") : t[o] = ag(n) : t[o] = n;
  }
}
function VE(e, t) {
  const i = e.msftInternalDomains || [],
    r = t.getValue("telemetry.internalTesting");
  return LE(i) || r;
}
function BE(e) {
  return [e.appRoot, e.extensionsPath, e.userHome.fsPath, e.tmpDir.fsPath, e.userDataPath];
}
function GE(e, t) {
  if (!e || !e.includes("/") && !e.includes("\\")) return e;
  let i = e;
  const r = [];
  for (const a of t) for (;;) {
    const c = a.exec(e);
    if (!c) break;
    r.push([c.index, a.lastIndex]);
  }
  const s = /^[\\\/]?(node_modules|node_modules\.asar)[\\\/]/,
    n = /(file:\/\/)?([a-zA-Z]:(\\\\|\\|\/)|(\\\\|\\|\/))?([\w-\._]+(\\\\|\\|\/))+[\w-\._]*/g;
  let o = 0;
  for (i = "";;) {
    const a = n.exec(e);
    if (!a) break;
    const c = r.some(([l, h]) => a.index < h && l < n.lastIndex);
    !s.test(a[0]) && !c && (i += e.substring(o, a.index) + "<REDACTED: user-file-path>", o = n.lastIndex);
  }
  return o < e.length && (i += e.substr(o)), i;
}
function qE(e) {
  if (!e) return e;
  const t = [{
    label: "Google API Key",
    regex: /AIza[A-Za-z0-9_\\\-]{35}/
  }, {
    label: "Slack Token",
    regex: /xox[pbar]\-[A-Za-z0-9]/
  }, {
    label: "GitHub Token",
    regex: /(gh[psuro]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59})/
  }, {
    label: "Generic Secret",
    regex: /(key|token|sig|secret|signature|password|passwd|pwd|android:value)[^a-zA-Z0-9]/i
  }, {
    label: "CLI Credentials",
    regex: /((login|psexec|(certutil|psexec)\.exe).{1,50}(\s-u(ser(name)?)?\s+.{3,100})?\s-(admin|user|vm|root)?p(ass(word)?)?\s+["']?[^$\-\/\s]|(^|[\s\r\n\\])net(\.exe)?.{1,5}(user\s+|share\s+\/user:| user -? secrets ? set) \s + [^ $\s \/])/
  }, {
    label: "Microsoft Entra ID",
    regex: /eyJ(?:0eXAiOiJKV1Qi|hbGci|[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.)/
  }, {
    label: "Email",
    regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
  }];
  for (const i of t) if (i.regex.test(e)) return `<REDACTED: ${i.label}>`;
  return e;
}
function $g(e, t) {
  return og(e, i => {
    if (i instanceof OE || Object.hasOwnProperty.call(i, "isTrustedTelemetryValue")) return i.value;
    if (typeof i == "string") {
      let r = i.replaceAll("%20", " ");
      r = GE(r, t);
      for (const s of t) r = r.replace(s, "");
      return r = qE(r), r;
    }
  });
}
function j(e, t) {
  return e.uuid && t.uuid ? e.uuid === t.uuid : e.id === t.id ? !0 : eo(e.id, t.id) === 0;
}
var HE = /^([^.]+\..+)-(\d+\.\d+\.\d+)(-(.+))?$/,
  kt = class Ua {
    constructor(t, i, r = "undefined") {
      this.identifier = t, this.version = i, this.targetPlatform = r, this.id = t.id;
    }
    static create(t) {
      const i = t.manifest ? t.manifest.version : t.version,
        r = t.manifest ? t.targetPlatform : t.properties.targetPlatform;
      return new Ua(t.identifier, i, r);
    }
    static parse(t) {
      const i = HE.exec(t);
      return i && i[1] && i[2] ? new Ua({
        id: i[1]
      }, i[2], i[4] || void 0) : null;
    }
    toString() {
      return `${this.id}-${this.version}${this.targetPlatform !== "undefined" ? `-${this.targetPlatform}` : ""}`;
    }
    equals(t) {
      return t instanceof Ua ? j(this, t) && this.version === t.version && this.targetPlatform === t.targetPlatform : !1;
    }
  },
  zE = /^([^.]+\..+)@((prerelease)|(\d+\.\d+\.\d+(-.*)?))$/;
function KE(e) {
  const t = zE.exec(e);
  return t && t[1] ? [Zs(t[1]), t[2]] : [Zs(e), void 0];
}
function Bo(e, t) {
  return `${e}.${t}`;
}
function Zs(e) {
  return e.toLowerCase();
}
function Lt(e, t) {
  return Zs(Bo(e ?? Lg, t));
}
function Wg(e, t) {
  const i = [],
    r = s => {
      for (const n of i) if (n.some(o => j(t(o), t(s)))) return n;
      return null;
    };
  for (const s of e) {
    const n = r(s);
    n ? n.push(s) : i.push([s]);
  }
  return i;
}
var hR = new Yr("pprice.better-merge");
async function jE(e, t) {
  if (!Ze) return !1;
  let i;
  try {
    i = (await e.readFile(P.file("/etc/os-release"))).value.toString();
  } catch {
    try {
      i = (await e.readFile(P.file("/usr/lib/os-release"))).value.toString();
    } catch (s) {
      t.debug("Error while getting the os-release file.", Z(s));
    }
  }
  return !!i && (i.match(/^ID=([^\u001b\r\n]*)/m) || [])[1] === "alpine";
}
async function Vg(e, t) {
  const i = await jE(e, t),
    r = _p(i ? "alpine" : Yn, af);
  return t.debug("ComputeTargetPlatform:", r), r;
}
function XE(e, t) {
  return t.some(i => Ce(i) ? eo(e.id.split(".")[0], i) === 0 : j(e, i));
}
g(), g();
function Al(e) {
  const t = [];
  typeof e == "number" && t.push("code/timeOrigin", e);
  function i(n, o) {
    t.push(n, o?.startTime ?? Date.now());
  }
  function r() {
    const n = [];
    for (let o = 0; o < t.length; o += 2) n.push({
      name: t[o],
      startTime: t[o + 1]
    });
    return n;
  }
  function s(n) {
    for (let o = t.length - 2; o >= 0; o -= 2) t[o] === n && t.splice(o, 2);
  }
  return {
    mark: i,
    getMarks: r,
    clearMarks: s
  };
}
function YE() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return Al();
    {
      const e = new Map();
      return {
        mark(t, i) {
          if (!e.has(t)) {
            const [r] = performance.getEntriesByName(t, "mark");
            r && e.set(t, r.startTime);
          }
          e.has(t) && performance.clearMarks(t), performance.mark(t, i);
        },
        clearMarks(t) {
          e.delete(t), performance.clearMarks(t);
        },
        getMarks() {
          let t = performance.timeOrigin;
          typeof t != "number" && (t = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const i = [];
          for (const [s, n] of e) i.push({
            name: s,
            startTime: n
          });
          for (const s of performance.getEntriesByType("mark")) i.push({
            name: s.name,
            startTime: s.startTime
          });
          i.sort((s, n) => s.startTime - n.startTime);
          const r = [{
            name: "code/timeOrigin",
            startTime: Math.round(t)
          }];
          for (const s of i) r.push({
            name: s.name,
            startTime: Math.round(t + s.startTime)
          });
          return r;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return Al(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), Al();
}
function JE(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = YE()), e.MonacoPerformanceMarks;
}
var Dl = JE(globalThis),
  Jr = Dl.mark,
  dR = Dl.getMarks,
  Cl = Dl.clearMarks;
g(), g();
var Bg = ["chats", "messages", "agentBlobs", "agentCheckpoints", "agentArtifacts", "checkpoints", "diffs", "cloudAgents", "composerIndex", "settings", "otherKv", "sqliteOverhead", "wal", "sqliteFree"],
  fR = new Map(Bg.map((e, t) => [e, t])),
  pR = Bg.filter(e => e !== "wal" && e !== "sqliteFree" && e !== "sqliteOverhead"),
  QE = ["cloudAgents", "diffs", "checkpoints", "agentArtifacts", "agentCheckpoints"],
  ZE = ["chats", "messages", "agentBlobs", "otherKv"],
  e5 = ["settings", "composerIndex", ...QE],
  gR = [...e5, ...ZE],
  mR = 3600 * 1e3,
  vR = 1024 * 1024;
function t5() {
  return {
    fileBytes: 0,
    walBytes: 0,
    freeBytes: 0,
    categories: []
  };
}
var _R = 512 * 1024 * 1024,
  yR = 900 * 1e3,
  Gg = (e => (e[e.STORAGE_DOES_NOT_EXIST = 0] = "STORAGE_DOES_NOT_EXIST", e[e.STORAGE_IN_MEMORY = 1] = "STORAGE_IN_MEMORY", e))(Gg || {}),
  qg = class Gv extends $ {
    constructor(t, i = Object.create(null)) {
      super(), this.database = t, this.options = i, this._onDidChangeStorage = this._register(new sc()), this.onDidChangeStorage = this._onDidChangeStorage.event, this.state = 0, this.cache = new Map(), this.flushDelayer = this._register(new ks(Gv.DEFAULT_FLUSH_DELAY)), this.pendingDeletes = new Set(), this.pendingInserts = new Map(), this.unacknowledgedKeys = new Set(), this.pendingClose = void 0, this.whenFlushedCallbacks = [], this.registerListeners();
    }
    registerListeners() {
      this._register(this.database.onDidChangeItemsExternal(t => this.onDidChangeItemsExternal(t)));
    }
    onDidChangeItemsExternal(t) {
      this._onDidChangeStorage.pause();
      try {
        t.changed?.forEach((i, r) => this.acceptExternal(r, i)), t.deleted?.forEach(i => this.acceptExternal(i, void 0));
      } finally {
        this._onDidChangeStorage.resume();
      }
    }
    acceptExternal(t, i) {
      if (this.state === 2 || this.hasUnacknowledgedWrite(t)) return;
      let r = !1;
      ot(i) ? r = this.cache.delete(t) : this.cache.get(t) !== i && (this.cache.set(t, i), r = !0), r && this._onDidChangeStorage.fire({
        key: t,
        external: !0
      });
    }
    get items() {
      return this.cache;
    }
    get size() {
      return this.cache.size;
    }
    async init() {
      this.state === 0 && (this.state = 1, this.options.hint !== 0 && (this.cache = await this.database.getItems()));
    }
    collectionBulkInsert(t, i) {
      return this.database.collectionBulkInsert(t, i);
    }
    collectionUpsertIfPreferred(t, i) {
      return this.database.collectionUpsertIfPreferred(t, i);
    }
    collectionDeleteMany(t, i) {
      return this.database.collectionDeleteMany(t, i);
    }
    collectionQuery(t, i) {
      return this.database.collectionQuery(t, i);
    }
    cursorDiskKVGet(t, i) {
      return this.database.cursorDiskKVGet(t, i);
    }
    cursorDiskKVGetWithLogs(t) {
      return this.database.cursorDiskKVGetWithLogs(t);
    }
    cursorDiskKVGetBatch(t) {
      return this.database.cursorDiskKVGetBatch(t);
    }
    cursorDiskKVSet(t, i) {
      return this.database.cursorDiskKVSet(t, i);
    }
    cursorDiskKVSetIfAbsent(t, i) {
      return this.database.cursorDiskKVSetIfAbsent(t, i);
    }
    cursorDiskKVReplaceIfEquals(t, i, r) {
      return this.database.cursorDiskKVReplaceIfEquals(t, i, r);
    }
    cursorDiskKVSetBinary(t, i) {
      return this.database.cursorDiskKVSetBinary(t, i);
    }
    cursorDiskKVSetBinaryBatch(t) {
      return this.database.cursorDiskKVSetBinaryBatch(t);
    }
    cursorDiskKVSetBatch(t, i) {
      return this.database.cursorDiskKVSetBatch(t, i);
    }
    cursorDiskKVGetBinary(t) {
      return this.database.cursorDiskKVGetBinary(t);
    }
    cursorDiskKVDelete(t, i) {
      return this.database.cursorDiskKVDelete(t, i);
    }
    cursorDiskKVClearPrefix(t) {
      return this.database.cursorDiskKVClearPrefix(t);
    }
    cursorDiskKVGetPrefix(t) {
      return this.database.cursorDiskKVGetPrefix(t);
    }
    cursorDiskKVGetPrefixKeys(t) {
      return this.database.cursorDiskKVGetPrefixKeys(t);
    }
    cursorDiskKVGetPrefixBinary(t) {
      return this.database.cursorDiskKVGetPrefixBinary(t);
    }
    get(t, i) {
      const r = this.cache.get(t);
      return ot(r) ? i : r;
    }
    getBoolean(t, i) {
      const r = this.get(t);
      return ot(r) ? i : r === "true";
    }
    getNumber(t, i) {
      const r = this.get(t);
      return ot(r) ? i : parseFloat(r);
    }
    getObject(t, i) {
      const r = this.get(t);
      return ot(r) ? i : $w(r);
    }
    async set(t, i, r = !1) {
      if (this.state === 2) return;
      if (ot(i)) return this.delete(t, r);
      const s = Ve(i) || Array.isArray(i) ? Uw(i) : String(i);
      if (this.cache.get(t) !== s) return this.cache.set(t, s), this.pendingInserts.set(t, s), this.pendingDeletes.delete(t), this._onDidChangeStorage.fire({
        key: t,
        external: r
      }), this.doFlush();
    }
    async delete(t, i = !1) {
      if (!(this.state === 2 || !this.cache.delete(t))) return this.pendingDeletes.has(t) || this.pendingDeletes.add(t), this.pendingInserts.delete(t), this._onDidChangeStorage.fire({
        key: t,
        external: i
      }), this.doFlush();
    }
    async optimize(t) {
      if (this.state !== 2) return await this.flush(0), this.database.optimize(t);
    }
    async getStorageStats() {
      return this.database.getStorageStats?.();
    }
    async getVacuumState() {
      if (this.state !== 2) return this.database.getVacuumState?.();
    }
    async getStorageSizeBreakdown(t) {
      return this.database.getStorageSizeBreakdown?.(t);
    }
    async cancelStorageSizeBreakdown() {
      await this.database.cancelStorageSizeBreakdown?.();
    }
    async close() {
      return this.pendingClose || (this.pendingClose = this.doClose()), this.pendingClose;
    }
    async doClose() {
      this.state = 2;
      try {
        await this.doFlush(0);
      } catch {}
      await this.database.close(() => this.cache), this.cache = new Map(), this.pendingInserts = new Map(), this.pendingDeletes = new Set();
    }
    get hasPending() {
      return this.pendingInserts.size > 0 || this.pendingDeletes.size > 0;
    }
    hasUnacknowledgedWrite(t) {
      return this.pendingInserts.has(t) || this.pendingDeletes.has(t) || this.unacknowledgedKeys.has(t);
    }
    markAcknowledged(t) {
      t.insert?.forEach((i, r) => this.unacknowledgedKeys.delete(r)), t.delete?.forEach(i => this.unacknowledgedKeys.delete(i));
    }
    async flushPending() {
      if (!this.hasPending) return;
      const t = {
        insert: this.pendingInserts,
        delete: this.pendingDeletes
      };
      return this.pendingDeletes = new Set(), this.pendingInserts = new Map(), t.insert.forEach((i, r) => this.unacknowledgedKeys.add(r)), t.delete.forEach(i => this.unacknowledgedKeys.add(i)), this.database.updateItems(t, i => this.markAcknowledged(i)).finally(() => {
        if (this.markAcknowledged(t), !this.hasPending) for (; this.whenFlushedCallbacks.length;) this.whenFlushedCallbacks.pop()?.();
      });
    }
    async flush(t) {
      if (!(this.state === 2 || this.pendingClose)) return this.doFlush(t);
    }
    async doFlush(t) {
      return this.options.hint === 1 ? this.flushPending() : this.flushDelayer.trigger(() => this.flushPending(), t);
    }
    async whenFlushed() {
      if (this.hasPending) return new Promise(t => this.whenFlushedCallbacks.push(t));
    }
    isInMemory() {
      return this.options.hint === 1;
    }
  };
qg.DEFAULT_FLUSH_DELAY = 100;
var en = qg,
  i5 = class {
    constructor() {
      this.onDidChangeItemsExternal = B.None, this.items = new Map();
    }
    async getItems() {
      return this.items;
    }
    async collectionBulkInsert(e, t) {}
    async collectionUpsertIfPreferred(e, t) {
      return {
        applied: 0,
        rejected: []
      };
    }
    async collectionDeleteMany(e, t) {}
    async collectionQuery(e, t) {
      return [];
    }
    async cursorDiskKVGet(e, t) {
      t?.(`[storage] InMemoryStorageDatabase.cursorDiskKVGet: ${e} undefined`);
    }
    async cursorDiskKVGetWithLogs(e) {
      return {
        result: void 0,
        logs: [`[storage] InMemoryStorageDatabase.cursorDiskKVGetWithLogs: ${e} undefined`]
      };
    }
    async cursorDiskKVGetBatch(e) {
      return [];
    }
    async cursorDiskKVSet(e, t) {}
    async cursorDiskKVSetIfAbsent(e, t) {
      return !0;
    }
    async cursorDiskKVReplaceIfEquals(e, t, i) {
      return !1;
    }
    async cursorDiskKVSetBinary(e, t) {}
    async cursorDiskKVSetBinaryBatch(e) {}
    async cursorDiskKVSetBatch(e, t) {
      return t === void 0;
    }
    async cursorDiskKVGetBinary(e) {}
    async cursorDiskKVDelete(e) {}
    async cursorDiskKVClearPrefix(e) {}
    async cursorDiskKVGetPrefix(e) {
      return [];
    }
    async cursorDiskKVGetPrefixKeys(e) {
      return [];
    }
    async getStorageSizeBreakdown(e) {
      return t5();
    }
    async cancelStorageSizeBreakdown() {}
    async cursorDiskKVGetPrefixBinary(e) {
      return [];
    }
    async updateItems(e) {
      e.insert?.forEach((t, i) => this.items.set(i, t)), e.delete?.forEach(t => this.items.delete(t));
    }
    async optimize(e) {}
    async close() {}
  };
g(), g();
var Tt = K("IUriIdentityService");
function Hg(e) {
  const t = e;
  return !!(t && typeof t == "object" && typeof t.id == "string" && typeof t.isDefault == "boolean" && typeof t.name == "string" && P.isUri(t.location) && P.isUri(t.globalStorageHome) && P.isUri(t.settingsResource) && P.isUri(t.keybindingsResource) && P.isUri(t.tasksResource) && P.isUri(t.snippetsHome) && P.isUri(t.promptsHome) && P.isUri(t.extensionsResource));
}
var Bt = K("IUserDataProfilesService");
function Zt(e, t) {
  return {
    id: e.id,
    isDefault: e.isDefault,
    name: e.name,
    icon: e.icon,
    location: P.revive(e.location).with({
      scheme: t
    }),
    globalStorageHome: P.revive(e.globalStorageHome).with({
      scheme: t
    }),
    settingsResource: P.revive(e.settingsResource).with({
      scheme: t
    }),
    keybindingsResource: P.revive(e.keybindingsResource).with({
      scheme: t
    }),
    tasksResource: P.revive(e.tasksResource).with({
      scheme: t
    }),
    snippetsHome: P.revive(e.snippetsHome).with({
      scheme: t
    }),
    promptsHome: P.revive(e.promptsHome).with({
      scheme: t
    }),
    extensionsResource: P.revive(e.extensionsResource).with({
      scheme: t
    }),
    cacheHome: P.revive(e.cacheHome).with({
      scheme: t
    }),
    useDefaultFlags: e.useDefaultFlags,
    isTransient: e.isTransient,
    workspaces: e.workspaces?.map(i => P.revive(i))
  };
}
function Go(e, t, i, r, s, n) {
  return {
    id: e,
    name: t,
    location: i,
    isDefault: !1,
    icon: s?.icon,
    globalStorageHome: n && s?.useDefaultFlags?.globalState ? n.globalStorageHome : z(i, "globalStorage"),
    settingsResource: n && s?.useDefaultFlags?.settings ? n.settingsResource : z(i, "settings.json"),
    keybindingsResource: n && s?.useDefaultFlags?.keybindings ? n.keybindingsResource : z(i, "keybindings.json"),
    tasksResource: n && s?.useDefaultFlags?.tasks ? n.tasksResource : z(i, "tasks.json"),
    snippetsHome: n && s?.useDefaultFlags?.snippets ? n.snippetsHome : z(i, "snippets"),
    promptsHome: n && s?.useDefaultFlags?.prompts ? n.promptsHome : z(i, "prompts"),
    extensionsResource: n && s?.useDefaultFlags?.extensions ? n.extensionsResource : z(i, "extensions.json"),
    cacheHome: z(r, e),
    useDefaultFlags: s?.useDefaultFlags,
    isTransient: s?.transient,
    workspaces: s?.workspaces
  };
}
var qo = class extends $ {
  constructor(e, t, i, r) {
    super(), this.environmentService = e, this.fileService = t, this.uriIdentityService = i, this.logService = r, this._onDidChangeProfiles = this._register(new D()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._onWillCreateProfile = this._register(new D()), this.onWillCreateProfile = this._onWillCreateProfile.event, this._onWillRemoveProfile = this._register(new D()), this.onWillRemoveProfile = this._onWillRemoveProfile.event, this._onDidResetWorkspaces = this._register(new D()), this.onDidResetWorkspaces = this._onDidResetWorkspaces.event, this.profileCreationPromises = new Map(), this.transientProfilesObject = {
      profiles: [],
      emptyWindows: new Map()
    }, this.profilesHome = z(this.environmentService.userRoamingDataHome, "profiles"), this.profilesCacheHome = z(this.environmentService.cacheHome, "CachedProfilesData");
  }
  get defaultProfile() {
    return this.profiles[0];
  }
  get profiles() {
    return [...this.profilesObject.profiles, ...this.transientProfilesObject.profiles];
  }
  init() {
    this._profilesObject = void 0;
  }
  get profilesObject() {
    if (!this._profilesObject) {
      const e = this.createDefaultProfile(),
        t = [e];
      try {
        for (const r of this.getStoredProfiles()) {
          if (!r.name || !Ce(r.name) || !r.location) {
            this.logService.warn("Skipping the invalid stored profile", r.location || r.name);
            continue;
          }
          t.push(Go(Rs(r.location), r.name, r.location, this.profilesCacheHome, {
            icon: r.icon,
            useDefaultFlags: r.useDefaultFlags
          }, e));
        }
      } catch (r) {
        this.logService.error(r);
      }
      const i = new Map();
      if (t.length) try {
        const r = this.getStoredProfileAssociations();
        if (r.workspaces) for (const [s, n] of Object.entries(r.workspaces)) {
          const o = P.parse(s),
            a = t.find(c => c.id === n);
          if (a) {
            const c = a.workspaces ? a.workspaces.slice(0) : [];
            c.push(o), a.workspaces = c;
          }
        }
        if (r.emptyWindows) for (const [s, n] of Object.entries(r.emptyWindows)) {
          const o = t.find(a => a.id === n);
          o && i.set(s, o);
        }
      } catch (r) {
        this.logService.error(r);
      }
      this._profilesObject = {
        profiles: t,
        emptyWindows: i
      };
    }
    return this._profilesObject;
  }
  createDefaultProfile() {
    const e = Go("__default__profile__", y(2635, null), this.environmentService.userRoamingDataHome, this.profilesCacheHome);
    return {
      ...e,
      extensionsResource: this.getDefaultProfileExtensionsLocation() ?? e.extensionsResource,
      isDefault: !0
    };
  }
  async createTransientProfile(e) {
    const t = "Temp",
      i = new RegExp(`${kr(t)}\\s(\\d+)`);
    let r = 0;
    for (const n of this.profiles) {
      const o = i.exec(n.name),
        a = o ? parseInt(o[1]) : 0;
      r = a > r ? a : r;
    }
    const s = `${t} ${r + 1}`;
    return this.createProfile(Fr(wt()).toString(16), s, {
      transient: !0
    }, e);
  }
  async createNamedProfile(e, t, i) {
    return this.createProfile(Fr(wt()).toString(16), e, t, i);
  }
  async createProfile(e, t, i, r) {
    return await this.doCreateProfile(e, t, i, r);
  }
  async doCreateProfile(e, t, i, r) {
    if (!Ce(t) || !t) throw new Error("Name of the profile is mandatory and must be of type `string`");
    let s = this.profileCreationPromises.get(t);
    return s || (s = (async () => {
      try {
        if (this.profiles.find(l => l.id === e || !l.isTransient && !i?.transient && l.name === t)) throw new Error(`Profile with ${t} name already exists`);
        const o = r ? this.getWorkspace(r) : void 0;
        P.isUri(o) && (i = {
          ...i,
          workspaces: [o]
        });
        const a = Go(e, t, z(this.profilesHome, e), this.profilesCacheHome, i, this.defaultProfile);
        await this.fileService.createFolder(a.location);
        const c = [];
        return this._onWillCreateProfile.fire({
          profile: a,
          join(l) {
            c.push(l);
          }
        }), await tt.settled(c), o && !P.isUri(o) && this.updateEmptyWindowAssociation(o, a, !!a.isTransient), this.updateProfiles([a], [], []), a;
      } finally {
        this.profileCreationPromises.delete(t);
      }
    })(), this.profileCreationPromises.set(t, s)), s;
  }
  async updateProfile(e, t) {
    const i = [];
    for (const s of this.profiles) {
      let n;
      if (e.id === s.id) s.isDefault ? t.workspaces && (n = s, n.workspaces = t.workspaces) : n = Go(s.id, t.name ?? s.name, s.location, this.profilesCacheHome, {
        icon: t.icon === null ? void 0 : t.icon ?? s.icon,
        transient: t.transient ?? s.isTransient,
        useDefaultFlags: t.useDefaultFlags ?? s.useDefaultFlags,
        workspaces: t.workspaces ?? s.workspaces
      }, this.defaultProfile);else if (t.workspaces) {
        const o = s.workspaces?.filter(a => !t.workspaces?.some(c => this.uriIdentityService.extUri.isEqual(a, c)));
        s.workspaces?.length !== o?.length && (n = s, n.workspaces = o);
      }
      n && i.push(n);
    }
    if (!i.length) throw e.isDefault ? new Error("Cannot update default profile") : new Error(`Profile '${e.name}' does not exist`);
    this.updateProfiles([], [], i);
    const r = this.profiles.find(s => s.id === e.id);
    if (!r) throw new Error(`Profile '${e.name}' was not updated`);
    return r;
  }
  async removeProfile(e) {
    if (e.isDefault) throw new Error("Cannot remove default profile");
    const t = this.profiles.find(r => r.id === e.id);
    if (!t) throw new Error(`Profile '${e.name}' does not exist`);
    const i = [];
    this._onWillRemoveProfile.fire({
      profile: t,
      join(r) {
        i.push(r);
      }
    });
    try {
      await Promise.allSettled(i);
    } catch (r) {
      this.logService.error(r);
    }
    this.updateProfiles([], [t], []);
    try {
      await this.fileService.del(t.cacheHome, {
        recursive: !0
      });
    } catch (r) {
      Xe(r) !== 1 && this.logService.error(r);
    }
  }
  async setProfileForWorkspace(e, t) {
    const i = this.profiles.find(s => s.id === t.id);
    if (!i) throw new Error(`Profile '${t.name}' does not exist`);
    const r = this.getWorkspace(e);
    if (P.isUri(r)) {
      const s = i.workspaces ? [...i.workspaces] : [];
      s.some(n => this.uriIdentityService.extUri.isEqual(n, r)) || (s.push(r), await this.updateProfile(i, {
        workspaces: s
      }));
    } else this.updateEmptyWindowAssociation(r, i, !1), this.updateStoredProfiles(this.profiles);
  }
  unsetWorkspace(e, t = !1) {
    const i = this.getWorkspace(e);
    if (P.isUri(i)) {
      const r = this.getProfileForWorkspace(e);
      r && this.updateProfile(r, {
        workspaces: r.workspaces?.filter(s => !this.uriIdentityService.extUri.isEqual(s, i))
      });
    } else this.updateEmptyWindowAssociation(i, void 0, t), this.updateStoredProfiles(this.profiles);
  }
  async resetWorkspaces() {
    this.transientProfilesObject.emptyWindows.clear(), this.profilesObject.emptyWindows.clear();
    for (const e of this.profiles) e.workspaces = void 0;
    this.updateProfiles([], [], this.profiles), this._onDidResetWorkspaces.fire();
  }
  async cleanUp() {
    if (await this.fileService.exists(this.profilesHome)) {
      const e = await this.fileService.resolve(this.profilesHome);
      await Promise.all((e.children || []).filter(t => t.isDirectory && this.profiles.every(i => !this.uriIdentityService.extUri.isEqual(i.location, t.resource))).map(t => this.fileService.del(t.resource, {
        recursive: !0
      })));
    }
  }
  async cleanUpTransientProfiles() {
    const e = this.transientProfilesObject.profiles.filter(t => !this.isProfileAssociatedToWorkspace(t));
    await Promise.allSettled(e.map(t => this.removeProfile(t)));
  }
  getProfileForWorkspace(e) {
    const t = this.getWorkspace(e);
    return P.isUri(t) ? this.profiles.find(i => i.workspaces?.some(r => this.uriIdentityService.extUri.isEqual(r, t))) : this.profilesObject.emptyWindows.get(t) ?? this.transientProfilesObject.emptyWindows.get(t);
  }
  getWorkspace(e) {
    return wS(e) ? e.uri : bS(e) ? e.configPath : e.id;
  }
  isProfileAssociatedToWorkspace(e) {
    return !!(e.workspaces?.length || [...this.profilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)) || [...this.transientProfilesObject.emptyWindows.values()].some(t => this.uriIdentityService.extUri.isEqual(t.location, e.location)));
  }
  updateProfiles(e, t, i) {
    const r = [...this.profiles, ...e],
      s = this.transientProfilesObject.profiles;
    this.transientProfilesObject.profiles = [];
    const n = [];
    for (let o of r) {
      if (t.some(a => o.id === a.id)) {
        for (const a of [...this.profilesObject.emptyWindows.keys()]) o.id === this.profilesObject.emptyWindows.get(a)?.id && this.profilesObject.emptyWindows.delete(a);
        continue;
      }
      if (!o.isDefault) {
        o = i.find(c => o.id === c.id) ?? o;
        const a = s.find(c => o.id === c.id);
        if (o.isTransient) this.transientProfilesObject.profiles.push(o);else if (a) {
          for (const [c, l] of this.transientProfilesObject.emptyWindows.entries()) if (o.id === l.id) {
            this.transientProfilesObject.emptyWindows.delete(c), this.profilesObject.emptyWindows.set(c, o);
            break;
          }
        }
      }
      o.workspaces?.length === 0 && (o.workspaces = void 0), n.push(o);
    }
    this.updateStoredProfiles(n), this.triggerProfilesChanges(e, t, i);
  }
  triggerProfilesChanges(e, t, i) {
    this._onDidChangeProfiles.fire({
      added: e,
      removed: t,
      updated: i,
      all: this.profiles
    });
  }
  updateEmptyWindowAssociation(e, t, i) {
    i = t?.isTransient ? !0 : i, i ? t ? this.transientProfilesObject.emptyWindows.set(e, t) : this.transientProfilesObject.emptyWindows.delete(e) : (this.transientProfilesObject.emptyWindows.delete(e), t ? this.profilesObject.emptyWindows.set(e, t) : this.profilesObject.emptyWindows.delete(e));
  }
  updateStoredProfiles(e) {
    const t = [],
      i = {},
      r = {};
    for (const s of e) if (!s.isTransient && (s.isDefault || t.push({
      location: s.location,
      name: s.name,
      icon: s.icon,
      useDefaultFlags: s.useDefaultFlags
    }), s.workspaces)) for (const n of s.workspaces) i[n.toString()] = s.id;
    for (const [s, n] of this.profilesObject.emptyWindows.entries()) r[s.toString()] = n.id;
    this.saveStoredProfileAssociations({
      workspaces: i,
      emptyWindows: r
    }), this.saveStoredProfiles(t), this._profilesObject = void 0;
  }
  getStoredProfiles() {
    return [];
  }
  saveStoredProfiles(e) {
    throw new Error("not implemented");
  }
  getStoredProfileAssociations() {
    return {};
  }
  saveStoredProfileAssociations(e) {
    throw new Error("not implemented");
  }
  getDefaultProfileExtensionsLocation() {}
};
qo.PROFILES_KEY = "userDataProfiles", qo.PROFILE_ASSOCIATIONS_KEY = "profileAssociations", qo = C([E(0, Yt), E(1, ze), E(2, Tt), E(3, se)], qo);
var r5 = "__$__isNewStorageMarker",
  Ho = "__$__targetStorageMarker",
  di = K("storageService"),
  Ll = (e => (e[e.NONE = 0] = "NONE", e[e.SHUTDOWN = 1] = "SHUTDOWN", e))(Ll || {});
function s5(e) {
  const t = e.get(Ho);
  if (t) try {
    return JSON.parse(t);
  } catch {}
  return Object.create(null);
}