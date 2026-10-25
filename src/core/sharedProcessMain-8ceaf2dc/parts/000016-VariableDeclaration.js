var zg = class qv extends $ {
  constructor(t = {
    flushInterval: qv.DEFAULT_FLUSH_INTERVAL
  }) {
    super(), this._onDidChangeValue = this._register(new sc()), this._onDidChangeTarget = this._register(new sc()), this.onDidChangeTarget = this._onDidChangeTarget.event, this._onWillSaveState = this._register(new D()), this.onWillSaveState = this._onWillSaveState.event, this.runFlushWhenIdle = this._register(new Ft()), this._workspaceKeyTargets = void 0, this._profileKeyTargets = void 0, this._applicationKeyTargets = void 0, this.onDiskShouldSaveCallbacks = [], this.flushWhenIdleScheduler = this._register(new Ri(() => this.doFlushWhenIdle(), t.flushInterval));
  }
  get vscodeService() {
    return this;
  }
  onDidChangeValue(t, i, r) {
    return B.filter(this._onDidChangeValue.event, s => s.scope === t && (i === void 0 || s.key === i), r);
  }
  doFlushWhenIdle() {
    this.runFlushWhenIdle.value = Wf(() => {
      this.shouldFlushWhenIdle() && this.flush(), this.flushWhenIdleScheduler.schedule();
    });
  }
  shouldFlushWhenIdle() {
    return !0;
  }
  stopFlushWhenIdle() {
    ni([this.runFlushWhenIdle, this.flushWhenIdleScheduler]);
  }
  initialize() {
    return this.initializationPromise || (this.initializationPromise = (async () => {
      Jr("code/willInitStorage");
      try {
        await this.doInitialize();
      } finally {
        Jr("code/didInitStorage");
      }
      this.flushWhenIdleScheduler.schedule();
    })()), this.initializationPromise;
  }
  emitDidChangeValue(t, i) {
    const {
      key: r,
      external: s
    } = i;
    if (r === Ho) {
      switch (t) {
        case -1:
          this._applicationKeyTargets = void 0;
          break;
        case 0:
          this._profileKeyTargets = void 0;
          break;
        case 1:
          this._workspaceKeyTargets = void 0;
          break;
      }
      this._onDidChangeTarget.fire({
        scope: t
      });
    } else this._onDidChangeValue.fire({
      scope: t,
      key: r,
      target: this.getKeyTargets(t)[r],
      external: s
    });
  }
  emitWillSaveState(t) {
    this._onWillSaveState.fire({
      reason: t
    });
  }
  get(t, i, r) {
    return this.getStorage(i)?.get(t, r) ?? r;
  }
  getBoolean(t, i, r) {
    return this.getStorage(i)?.getBoolean(t, r) ?? r;
  }
  getNumber(t, i, r) {
    return this.getStorage(i)?.getNumber(t, r) ?? r;
  }
  getObject(t, i, r) {
    return this.getStorage(i)?.getObject(t, r) ?? r;
  }
  storeAll(t, i) {
    this.withPausedEmitters(() => {
      for (const r of t) this.store(r.key, r.value, r.scope, r.target, i);
    });
  }
  store(t, i, r, s, n = !1) {
    if (ot(i)) {
      this.remove(t, r, n);
      return;
    }
    this.withPausedEmitters(() => {
      this.updateKeyTarget(t, r, s), this.getStorage(r)?.set(t, i, n);
    });
  }
  remove(t, i, r = !1) {
    this.withPausedEmitters(() => {
      this.updateKeyTarget(t, i, void 0), this.getStorage(i)?.delete(t, r);
    });
  }
  withPausedEmitters(t) {
    this._onDidChangeValue.pause(), this._onDidChangeTarget.pause();
    try {
      t();
    } finally {
      this._onDidChangeValue.resume(), this._onDidChangeTarget.resume();
    }
  }
  keys(t, i) {
    const r = [],
      s = this.getKeyTargets(t);
    for (const n of Object.keys(s)) s[n] === i && r.push(n);
    return r;
  }
  updateKeyTarget(t, i, r, s = !1) {
    const n = this.getKeyTargets(i);
    typeof r == "number" ? n[t] !== r && (n[t] = r, this.getStorage(i)?.set(Ho, JSON.stringify(n), s)) : typeof n[t] == "number" && (delete n[t], this.getStorage(i)?.set(Ho, JSON.stringify(n), s));
  }
  get workspaceKeyTargets() {
    return this._workspaceKeyTargets || (this._workspaceKeyTargets = this.loadKeyTargets(1)), this._workspaceKeyTargets;
  }
  get profileKeyTargets() {
    return this._profileKeyTargets || (this._profileKeyTargets = this.loadKeyTargets(0)), this._profileKeyTargets;
  }
  get applicationKeyTargets() {
    return this._applicationKeyTargets || (this._applicationKeyTargets = this.loadKeyTargets(-1)), this._applicationKeyTargets;
  }
  getKeyTargets(t) {
    switch (t) {
      case -1:
        return this.applicationKeyTargets;
      case 0:
        return this.profileKeyTargets;
      default:
        return this.workspaceKeyTargets;
    }
  }
  loadKeyTargets(t) {
    const i = this.getStorage(t);
    return i ? s5(i) : Object.create(null);
  }
  isNew(t) {
    return this.getBoolean(r5, t) === !0;
  }
  async collectionBulkInsert(t, i) {
    return this.getStorage(-1)?.collectionBulkInsert(t, i);
  }
  async collectionUpsertIfPreferred(t, i) {
    return this.getStorage(-1)?.collectionUpsertIfPreferred(t, i) ?? {
      applied: 0,
      rejected: i.map(r => r.pk)
    };
  }
  async collectionDeleteMany(t, i) {
    return this.getStorage(-1)?.collectionDeleteMany(t, i);
  }
  async collectionQuery(t, i) {
    return this.getStorage(-1)?.collectionQuery(t, i) ?? [];
  }
  async cursorDiskKVGet(t, i) {
    return this.getStorage(-1)?.cursorDiskKVGet(t, i);
  }
  async cursorDiskKVGetWithLogs(t) {
    return (await this.getStorage(-1)?.cursorDiskKVGetWithLogs(t)) ?? {
      result: void 0,
      logs: [`[storage] StorageService.cursorDiskKVGetWithLogs: ${t} undefined storage`]
    };
  }
  async cursorDiskKVGetBatch(t) {
    return (await this.getStorage(-1)?.cursorDiskKVGetBatch(t)) ?? [];
  }
  async cursorDiskKVSet(t, i) {
    return this.getStorage(-1)?.cursorDiskKVSet(t, i);
  }
  async cursorDiskKVSetIfAbsent(t, i) {
    return this.getStorage(-1)?.cursorDiskKVSetIfAbsent(t, i) ?? !1;
  }
  async cursorDiskKVReplaceIfEquals(t, i, r) {
    return this.getStorage(-1)?.cursorDiskKVReplaceIfEquals(t, i, r) ?? !1;
  }
  async cursorDiskKVSetBinary(t, i) {
    return this.getStorage(-1)?.cursorDiskKVSetBinary(t, i);
  }
  async cursorDiskKVSetBinaryBatch(t) {
    return this.getStorage(-1)?.cursorDiskKVSetBinaryBatch(t);
  }
  async cursorDiskKVSetBatch(t, i) {
    return (await this.getStorage(-1)?.cursorDiskKVSetBatch(t, i)) ?? !1;
  }
  async cursorDiskKVGetBinary(t) {
    return this.getStorage(-1)?.cursorDiskKVGetBinary(t);
  }
  async cursorDiskKVDelete(t, i) {
    return this.getStorage(-1)?.cursorDiskKVDelete(t, i);
  }
  async cursorDiskKVClearPrefix(t) {
    return this.getStorage(-1)?.cursorDiskKVClearPrefix(t);
  }
  async cursorDiskKVGetPrefix(t) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefix(t) ?? [];
  }
  async cursorDiskKVGetPrefixKeys(t) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefixKeys(t) ?? [];
  }
  async cursorDiskKVGetPrefixBinary(t) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefixBinary(t) ?? [];
  }
  cursorDiskKVOnShouldSave(t) {
    return this.onDiskShouldSaveCallbacks.push(t), {
      dispose: () => {
        this.onDiskShouldSaveCallbacks = this.onDiskShouldSaveCallbacks.filter(i => i !== t);
      }
    };
  }
  async flushStorage(t) {
    await this.getStorage(t)?.flush(0);
  }
  async flush(t = 0) {
    this._onWillSaveState.fire({
      reason: t
    });
    const i = this.getStorage(-1),
      r = this.getStorage(0),
      s = this.getStorage(1);
    switch (t) {
      case 0:
        for (const n of this.onDiskShouldSaveCallbacks) try {
          n(t).catch(console.error);
        } catch {}
        await tt.settled([i?.whenFlushed() ?? Promise.resolve(), r?.whenFlushed() ?? Promise.resolve(), s?.whenFlushed() ?? Promise.resolve()]);
        break;
      case 1:
        for (const n of this.onDiskShouldSaveCallbacks) try {
          await n(t);
        } catch (o) {
          console.error(o);
        }
        await tt.settled([i?.flush(0) ?? Promise.resolve(), r?.flush(0) ?? Promise.resolve(), s?.flush(0) ?? Promise.resolve()]);
        break;
    }
  }
  async log() {
    const t = this.getStorage(-1)?.items ?? new Map(),
      i = this.getStorage(0)?.items ?? new Map(),
      r = this.getStorage(1)?.items ?? new Map();
    return n5(t, i, r, this.getLogDetails(-1) ?? "", this.getLogDetails(0) ?? "", this.getLogDetails(1) ?? "");
  }
  async optimize(t, i) {
    return await this.flush(), this.getStorage(t)?.optimize(i);
  }
  async getStorageStats(t) {
    return this.getStorage(t)?.getStorageStats();
  }
  async getVacuumState(t) {
    return this.getStorage(t)?.getVacuumState();
  }
  async getStorageSizeBreakdown(t, i) {
    return this.getStorage(t)?.getStorageSizeBreakdown(i);
  }
  async cancelStorageSizeBreakdown(t) {
    await this.getStorage(t)?.cancelStorageSizeBreakdown();
  }
  async switch(t, i) {
    return this.emitWillSaveState(0), Hg(t) ? this.switchToProfile(t, i) : this.switchToWorkspace(t, i);
  }
  canSwitchProfile(t, i) {
    return !(t.id === i.id || zo(i) && zo(t));
  }
  switchData(t, i, r) {
    this.withPausedEmitters(() => {
      const s = new Set();
      for (const [n, o] of t) s.add(n), i.get(n) !== o && this.emitDidChangeValue(r, {
        key: n,
        external: !0
      });
      for (const [n] of i.items) s.has(n) || this.emitDidChangeValue(r, {
        key: n,
        external: !0
      });
    });
  }
};
zg.DEFAULT_FLUSH_INTERVAL = 60 * 1e3;
var Kg = zg;
function zo(e) {
  return e.isDefault || !!e.useDefaultFlags?.globalState;
}
async function n5(e, t, i, r, s, n) {
  const o = v => {
      try {
        return JSON.parse(v);
      } catch {
        return v;
      }
    },
    a = new Map(),
    c = new Map();
  e.forEach((v, w) => {
    a.set(w, v), c.set(w, o(v));
  });
  const l = new Map(),
    h = new Map();
  t.forEach((v, w) => {
    l.set(w, v), h.set(w, o(v));
  });
  const d = new Map(),
    f = new Map();
  i.forEach((v, w) => {
    d.set(w, v), f.set(w, o(v));
  }), console.group(r !== s ? `Storage: Application (path: ${r})` : `Storage: Application & Profile (path: ${r}, default profile)`);
  const p = [];
  if (a.forEach((v, w) => {
    p.push({
      key: w,
      value: v
    });
  }), console.table(p), console.groupEnd(), console.log(c), r !== s) {
    console.group(`Storage: Profile (path: ${s}, profile specific)`);
    const v = [];
    l.forEach((w, S) => {
      v.push({
        key: S,
        value: w
      });
    }), console.table(v), console.groupEnd(), console.log(h);
  }
  console.group(`Storage: Workspace (path: ${n})`);
  const m = [];
  d.forEach((v, w) => {
    m.push({
      key: w,
      value: v
    });
  }), console.table(m), console.groupEnd(), console.log(f);
}
var Ol = class extends $ {
  constructor(e, t) {
    super(), this._onDidChangeEnablement = this._register(new D()), this.onDidChangeEnablement = this._onDidChangeEnablement.event, this.storageManager = this._register(new o5(e)), this._register(this.storageManager.onDidChange(i => this._onDidChangeEnablement.fire({
      extensions: i,
      source: "storage"
    }))), this._register(t.onDidInstallExtensions(i => i.forEach(({
      local: r,
      operation: s
    }) => {
      r && s === 4 && this._removeFromDisabledExtensions(r.identifier);
    })));
  }
  async enableExtension(e, t) {
    return this._removeFromDisabledExtensions(e) ? (this._onDidChangeEnablement.fire({
      extensions: [e],
      source: t
    }), !0) : !1;
  }
  async disableExtension(e, t) {
    return this._addToDisabledExtensions(e) ? (this._onDidChangeEnablement.fire({
      extensions: [e],
      source: t
    }), !0) : !1;
  }
  getDisabledExtensions() {
    return this._getExtensions(wp);
  }
  async getDisabledExtensionsAsync() {
    return this.getDisabledExtensions();
  }
  _addToDisabledExtensions(e) {
    const t = this.getDisabledExtensions();
    return t.every(i => !j(i, e)) ? (t.push(e), this._setDisabledExtensions(t), !0) : !1;
  }
  _removeFromDisabledExtensions(e) {
    const t = this.getDisabledExtensions();
    for (let i = 0; i < t.length; i++) {
      const r = t[i];
      if (j(r, e)) return t.splice(i, 1), this._setDisabledExtensions(t), !0;
    }
    return !1;
  }
  _setDisabledExtensions(e) {
    this._setExtensions(wp, e);
  }
  _getExtensions(e) {
    return this.storageManager.get(e, 0);
  }
  _setExtensions(e, t) {
    this.storageManager.set(e, t, 0);
  }
};
Ol = C([E(0, di), E(1, Bs)], Ol);
var o5 = class extends $ {
  constructor(e) {
    super(), this.storageService = e, this.storage = Object.create(null), this._onDidChange = this._register(new D()), this.onDidChange = this._onDidChange.event, this._register(e.onDidChangeValue(0, void 0, this._store)(t => this.onDidStorageChange(t)));
  }
  get(e, t) {
    let i;
    return t === 0 ? (ot(this.storage[e]) && (this.storage[e] = this._get(e, t)), i = this.storage[e]) : i = this._get(e, t), JSON.parse(i);
  }
  set(e, t, i) {
    const r = JSON.stringify(t.map(({
      id: n,
      uuid: o
    }) => ({
      id: n,
      uuid: o
    })));
    this._get(e, i) !== r && (i === 0 && (t.length ? this.storage[e] = r : delete this.storage[e]), this._set(e, t.length ? r : void 0, i));
  }
  onDidStorageChange(e) {
    if (!ot(this.storage[e.key]) && this._get(e.key, e.scope) !== this.storage[e.key]) {
      const i = this.get(e.key, e.scope);
      delete this.storage[e.key];
      const r = this.get(e.key, e.scope),
        s = i.filter(o => !r.some(a => j(o, a))),
        n = r.filter(o => !i.some(a => j(a, o)));
      (s.length || n.length) && this._onDidChange.fire([...s, ...n]);
    }
  }
  _get(e, t) {
    return this.storageService.get(e, t, "[]");
  }
  _set(e, t, i) {
    t ? this.storageService.store(e, t, i, 1) : this.storageService.remove(e, i);
  }
};
g(), g();
var Nl = "Offline";
function a5(e) {
  return e instanceof c5 ? !0 : e instanceof Error && e.name === Nl && e.message === Nl;
}
var c5 = class extends Error {
  constructor() {
    super(Nl), this.name = this.message;
  }
};
g(), g();
async function l5(e, t, i) {
  let r = i && i.get("storage.serviceMachineId", -1) || null;
  if (r) return r;
  try {
    const n = (await t.readFile(e.serviceMachineIdResource)).value.toString();
    r = yE(n) ? n : null;
  } catch {
    r = null;
  }
  if (!r) {
    r = wt();
    try {
      await t.writeFile(e.serviceMachineIdResource, F.fromString(r));
    } catch {}
  }
  return i?.store("storage.serviceMachineId", r, -1, 1), r;
}
async function u5(e, t, i, r, s, n) {
  const o = {
    "X-Market-Client-Id": `VSCode ${jg(e)}`,
    "User-Agent": `VSCode ${jg(e)} (Code)`
  };
  if (Fg(e, t) && Mg(i) === 3) {
    const a = await l5(t, r, s);
    o["X-Market-User-Id"] = a, o["VSCode-SessionId"] = n.machineId || a;
  }
  return o;
}
function jg(e) {
  return e.vscodeVersion;
}
g(), g();
var Ko = (e => (e[e.Ignore = 0] = "Ignore", e[e.Info = 1] = "Info", e[e.Warning = 2] = "Warning", e[e.Error = 3] = "Error", e[e.AI = 4] = "AI", e[e.Success = 5] = "Success", e))(Ko || {});
(e => {
  const t = "error",
    i = "warning",
    r = "warn",
    s = "info",
    n = "ignore",
    o = "success";
  function a(l) {
    return l ? Ei(t, l) ? 3 : Ei(i, l) || Ei(r, l) ? 2 : Ei(s, l) ? 1 : Ei(o, l) ? 5 : 0 : 0;
  }
  e.fromValue = a;
  function c(l) {
    switch (l) {
      case 3:
        return t;
      case 2:
        return i;
      case 1:
        return s;
      case 5:
        return o;
      default:
        return n;
    }
  }
  e.toString = c;
})(Ko || (Ko = {}));
var it = Ko;
g();
var jo = {},
  oe = {
    exports: jo
  };