var _3e = class B_e extends pe {
  constructor(n = {
    flushInterval: B_e.DEFAULT_FLUSH_INTERVAL
  }) {
    super(), this._onDidChangeValue = this._register(new Cp()), this._onDidChangeTarget = this._register(new Cp()), this.onDidChangeTarget = this._onDidChangeTarget.event, this._onWillSaveState = this._register(new w()), this.onWillSaveState = this._onWillSaveState.event, this.runFlushWhenIdle = this._register(new va()), this._workspaceKeyTargets = void 0, this._profileKeyTargets = void 0, this._applicationKeyTargets = void 0, this.onDiskShouldSaveCallbacks = [], this.flushWhenIdleScheduler = this._register(new yo(() => this.doFlushWhenIdle(), n.flushInterval));
  }
  get vscodeService() {
    return this;
  }
  onDidChangeValue(n, a, r) {
    return De.filter(this._onDidChangeValue.event, s => s.scope === n && (a === void 0 || s.key === a), r);
  }
  doFlushWhenIdle() {
    this.runFlushWhenIdle.value = AF(() => {
      this.shouldFlushWhenIdle() && this.flush(), this.flushWhenIdleScheduler.schedule();
    });
  }
  shouldFlushWhenIdle() {
    return !0;
  }
  stopFlushWhenIdle() {
    fi([this.runFlushWhenIdle, this.flushWhenIdleScheduler]);
  }
  initialize() {
    return this.initializationPromise || (this.initializationPromise = (async () => {
      ia("code/willInitStorage");
      try {
        await this.doInitialize();
      } finally {
        ia("code/didInitStorage");
      }
      this.flushWhenIdleScheduler.schedule();
    })()), this.initializationPromise;
  }
  emitDidChangeValue(n, a) {
    const {
      key: r,
      external: s
    } = a;
    if (r === C1) {
      switch (n) {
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
        scope: n
      });
    } else this._onDidChangeValue.fire({
      scope: n,
      key: r,
      target: this.getKeyTargets(n)[r],
      external: s
    });
  }
  emitWillSaveState(n) {
    this._onWillSaveState.fire({
      reason: n
    });
  }
  get(n, a, r) {
    return this.getStorage(a)?.get(n, r) ?? r;
  }
  getBoolean(n, a, r) {
    return this.getStorage(a)?.getBoolean(n, r) ?? r;
  }
  getNumber(n, a, r) {
    return this.getStorage(a)?.getNumber(n, r) ?? r;
  }
  getObject(n, a, r) {
    return this.getStorage(a)?.getObject(n, r) ?? r;
  }
  storeAll(n, a) {
    this.withPausedEmitters(() => {
      for (const r of n) this.store(r.key, r.value, r.scope, r.target, a);
    });
  }
  store(n, a, r, s, o = !1) {
    if (pa(a)) {
      this.remove(n, r, o);
      return;
    }
    this.withPausedEmitters(() => {
      this.updateKeyTarget(n, r, s), this.getStorage(r)?.set(n, a, o);
    });
  }
  remove(n, a, r = !1) {
    this.withPausedEmitters(() => {
      this.updateKeyTarget(n, a, void 0), this.getStorage(a)?.delete(n, r);
    });
  }
  withPausedEmitters(n) {
    this._onDidChangeValue.pause(), this._onDidChangeTarget.pause();
    try {
      n();
    } finally {
      this._onDidChangeValue.resume(), this._onDidChangeTarget.resume();
    }
  }
  keys(n, a) {
    const r = [],
      s = this.getKeyTargets(n);
    for (const o of Object.keys(s)) s[o] === a && r.push(o);
    return r;
  }
  updateKeyTarget(n, a, r, s = !1) {
    const o = this.getKeyTargets(a);
    typeof r == "number" ? o[n] !== r && (o[n] = r, this.getStorage(a)?.set(C1, JSON.stringify(o), s)) : typeof o[n] == "number" && (delete o[n], this.getStorage(a)?.set(C1, JSON.stringify(o), s));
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
  getKeyTargets(n) {
    switch (n) {
      case -1:
        return this.applicationKeyTargets;
      case 0:
        return this.profileKeyTargets;
      default:
        return this.workspaceKeyTargets;
    }
  }
  loadKeyTargets(n) {
    const a = this.getStorage(n);
    return a ? p3e(a) : Object.create(null);
  }
  isNew(n) {
    return this.getBoolean(d3e, n) === !0;
  }
  async collectionBulkInsert(n, a) {
    return this.getStorage(-1)?.collectionBulkInsert(n, a);
  }
  async collectionUpsertIfPreferred(n, a) {
    return this.getStorage(-1)?.collectionUpsertIfPreferred(n, a) ?? {
      applied: 0,
      rejected: a.map(r => r.pk)
    };
  }
  async collectionDeleteMany(n, a) {
    return this.getStorage(-1)?.collectionDeleteMany(n, a);
  }
  async collectionQuery(n, a) {
    return this.getStorage(-1)?.collectionQuery(n, a) ?? [];
  }
  async cursorDiskKVGet(n, a) {
    return this.getStorage(-1)?.cursorDiskKVGet(n, a);
  }
  async cursorDiskKVGetWithLogs(n) {
    return (await this.getStorage(-1)?.cursorDiskKVGetWithLogs(n)) ?? {
      result: void 0,
      logs: [`[storage] StorageService.cursorDiskKVGetWithLogs: ${n} undefined storage`]
    };
  }
  async cursorDiskKVGetBatch(n) {
    return (await this.getStorage(-1)?.cursorDiskKVGetBatch(n)) ?? [];
  }
  async cursorDiskKVSet(n, a) {
    return this.getStorage(-1)?.cursorDiskKVSet(n, a);
  }
  async cursorDiskKVSetIfAbsent(n, a) {
    return this.getStorage(-1)?.cursorDiskKVSetIfAbsent(n, a) ?? !1;
  }
  async cursorDiskKVReplaceIfEquals(n, a, r) {
    return this.getStorage(-1)?.cursorDiskKVReplaceIfEquals(n, a, r) ?? !1;
  }
  async cursorDiskKVSetBinary(n, a) {
    return this.getStorage(-1)?.cursorDiskKVSetBinary(n, a);
  }
  async cursorDiskKVSetBinaryBatch(n) {
    return this.getStorage(-1)?.cursorDiskKVSetBinaryBatch(n);
  }
  async cursorDiskKVSetBatch(n, a) {
    return (await this.getStorage(-1)?.cursorDiskKVSetBatch(n, a)) ?? !1;
  }
  async cursorDiskKVGetBinary(n) {
    return this.getStorage(-1)?.cursorDiskKVGetBinary(n);
  }
  async cursorDiskKVDelete(n, a) {
    return this.getStorage(-1)?.cursorDiskKVDelete(n, a);
  }
  async cursorDiskKVClearPrefix(n) {
    return this.getStorage(-1)?.cursorDiskKVClearPrefix(n);
  }
  async cursorDiskKVGetPrefix(n) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefix(n) ?? [];
  }
  async cursorDiskKVGetPrefixKeys(n) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefixKeys(n) ?? [];
  }
  async cursorDiskKVGetPrefixBinary(n) {
    return this.getStorage(-1)?.cursorDiskKVGetPrefixBinary(n) ?? [];
  }
  cursorDiskKVOnShouldSave(n) {
    return this.onDiskShouldSaveCallbacks.push(n), {
      dispose: () => {
        this.onDiskShouldSaveCallbacks = this.onDiskShouldSaveCallbacks.filter(a => a !== n);
      }
    };
  }
  async flushStorage(n) {
    await this.getStorage(n)?.flush(0);
  }
  async flush(n = 0) {
    this._onWillSaveState.fire({
      reason: n
    });
    const a = this.getStorage(-1),
      r = this.getStorage(0),
      s = this.getStorage(1);
    switch (n) {
      case 0:
        for (const o of this.onDiskShouldSaveCallbacks) try {
          o(n).catch(console.error);
        } catch {}
        await yi.settled([a?.whenFlushed() ?? Promise.resolve(), r?.whenFlushed() ?? Promise.resolve(), s?.whenFlushed() ?? Promise.resolve()]);
        break;
      case 1:
        for (const o of this.onDiskShouldSaveCallbacks) try {
          await o(n);
        } catch (i) {
          console.error(i);
        }
        await yi.settled([a?.flush(0) ?? Promise.resolve(), r?.flush(0) ?? Promise.resolve(), s?.flush(0) ?? Promise.resolve()]);
        break;
    }
  }
  async log() {
    const n = this.getStorage(-1)?.items ?? new Map(),
      a = this.getStorage(0)?.items ?? new Map(),
      r = this.getStorage(1)?.items ?? new Map();
    return T3e(n, a, r, this.getLogDetails(-1) ?? "", this.getLogDetails(0) ?? "", this.getLogDetails(1) ?? "");
  }
  async optimize(n, a) {
    return await this.flush(), this.getStorage(n)?.optimize(a);
  }
  async getStorageStats(n) {
    return this.getStorage(n)?.getStorageStats();
  }
  async getVacuumState(n) {
    return this.getStorage(n)?.getVacuumState();
  }
  async getStorageSizeBreakdown(n, a) {
    return this.getStorage(n)?.getStorageSizeBreakdown(a);
  }
  async cancelStorageSizeBreakdown(n) {
    await this.getStorage(n)?.cancelStorageSizeBreakdown();
  }
  async switch(n, a) {
    return this.emitWillSaveState(0), m3e(n) ? this.switchToProfile(n, a) : this.switchToWorkspace(n, a);
  }
  canSwitchProfile(n, a) {
    return !(n.id === a.id || zW(a) && zW(n));
  }
  switchData(n, a, r) {
    this.withPausedEmitters(() => {
      const s = new Set();
      for (const [o, i] of n) s.add(o), a.get(o) !== i && this.emitDidChangeValue(r, {
        key: o,
        external: !0
      });
      for (const [o] of a.items) s.has(o) || this.emitDidChangeValue(r, {
        key: o,
        external: !0
      });
    });
  }
};
_3e.DEFAULT_FLUSH_INTERVAL = 60 * 1e3;
function zW(e) {
  return e.isDefault || !!e.useDefaultFlags?.globalState;
}
async function T3e(e, n, a, r, s, o) {
  const i = R => {
      try {
        return JSON.parse(R);
      } catch {
        return R;
      }
    },
    l = new Map(),
    m = new Map();
  e.forEach((R, E) => {
    l.set(E, R), m.set(E, i(R));
  });
  const d = new Map(),
    u = new Map();
  n.forEach((R, E) => {
    d.set(E, R), u.set(E, i(R));
  });
  const p = new Map(),
    _ = new Map();
  a.forEach((R, E) => {
    p.set(E, R), _.set(E, i(R));
  }), console.group(r !== s ? `Storage: Application (path: ${r})` : `Storage: Application & Profile (path: ${r}, default profile)`);
  const g = [];
  if (l.forEach((R, E) => {
    g.push({
      key: E,
      value: R
    });
  }), console.table(g), console.groupEnd(), console.log(m), r !== s) {
    console.group(`Storage: Profile (path: ${s}, profile specific)`);
    const R = [];
    d.forEach((E, S) => {
      R.push({
        key: S,
        value: E
      });
    }), console.table(R), console.groupEnd(), console.log(u);
  }
  console.group(`Storage: Workspace (path: ${o})`);
  const v = [];
  p.forEach((R, E) => {
    v.push({
      key: E,
      value: R
    });
  }), console.table(v), console.groupEnd(), console.log(_);
}
var g3e = 10 * 1e3,
  I1 = "remote.tunnels.toRestore",
  v9 = "remote.tunnels.toRestoreExpiration",
  k3e = 1e3 * 60 * 60 * 24 * 14,
  YW = "onTunnel",
  yvt = new ve("forwardedPortsViewEnabled", !1, h(12993, null)),
  v3e = new ve("forwardedPortsViewOnlyEnabled", !1, h(12994, null));
function h9(e) {
  const n = e.match(/^([a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*:)?([0-9]+)$/);
  if (n) return {
    host: n[1]?.substring(0, n[1].length - 1) || "localhost",
    port: Number(n[2])
  };
}
var f9 = {
    source: 0,
    description: h(12995, null)
  },
  Cvt = {
    source: 1,
    description: h(12996, null)
  };
function jW(e, n, a) {
  const r = e.get(rr(n, a));
  if (r) return r;
  if (Im(n)) for (const s of ST) {
    const o = rr(s, a);
    if (e.has(o)) return e.get(o);
  } else if (qo(n)) for (const s of JS) {
    const o = rr(s, a);
    if (e.has(o)) return e.get(o);
  }
}
function bt(e, n, a) {
  const r = jW(e, n, a);
  if (r) return r;
  const s = qo(n) ? "localhost" : Im(n) ? "0.0.0.0" : void 0;
  if (s) return jW(e, s, a);
}
function rr(e, n) {
  return e + ":" + n;
}
function h3e(e) {
  return e && "host" in e && typeof e.host == "string" && "port" in e && typeof e.port == "number" && (!("detail" in e) || typeof e.detail == "string") && (!("pid" in e) || typeof e.pid == "string");
}
var LT = class fs extends pe {
  constructor(n) {
    super(), this.configurationService = n, this.portsAttributes = [], this._onDidChangeAttributes = this._register(new w()), this.onDidChangeAttributes = this._onDidChangeAttributes.event, this._register(n.onDidChangeConfiguration(a => {
      (a.affectsConfiguration(fs.SETTING) || a.affectsConfiguration(fs.DEFAULTS)) && this.updateAttributes();
    })), this.updateAttributes();
  }
  updateAttributes() {
    this.portsAttributes = this.readSetting(), this._onDidChangeAttributes.fire();
  }
  getAttributes(n, a, r) {
    let s = this.findNextIndex(n, a, r, this.portsAttributes, 0);
    const o = {
      label: void 0,
      onAutoForward: void 0,
      elevateIfNeeded: void 0,
      requireLocalPort: void 0,
      protocol: void 0
    };
    for (; s >= 0;) {
      const i = this.portsAttributes[s];
      i.key === n ? (o.onAutoForward = i.onAutoForward ?? o.onAutoForward, o.elevateIfNeeded = i.elevateIfNeeded !== void 0 ? i.elevateIfNeeded : o.elevateIfNeeded, o.label = i.label ?? o.label, o.requireLocalPort = i.requireLocalPort, o.protocol = i.protocol) : (o.onAutoForward = o.onAutoForward ?? i.onAutoForward, o.elevateIfNeeded = o.elevateIfNeeded !== void 0 ? o.elevateIfNeeded : i.elevateIfNeeded, o.label = o.label ?? i.label, o.requireLocalPort = o.requireLocalPort !== void 0 ? o.requireLocalPort : void 0, o.protocol = o.protocol ?? i.protocol), s = this.findNextIndex(n, a, r, this.portsAttributes, s + 1);
    }
    return o.onAutoForward !== void 0 || o.elevateIfNeeded !== void 0 || o.label !== void 0 || o.requireLocalPort !== void 0 || o.protocol !== void 0 ? o : this.getOtherAttributes();
  }
  hasStartEnd(n) {
    return n.start !== void 0 && n.end !== void 0;
  }
  hasHostAndPort(n) {
    return n.host !== void 0 && n.port !== void 0 && Ke(n.host) && Ht(n.port);
  }
  findNextIndex(n, a, r, s, o) {
    if (o >= s.length) return -1;
    const i = !Im(a) && !qo(a),
      m = s.slice(o).findIndex(d => Ht(d.key) ? i ? !1 : d.key === n : this.hasStartEnd(d.key) ? i ? !1 : n >= d.key.start && n <= d.key.end : this.hasHostAndPort(d.key) ? n === d.key.port && a === d.key.host : r ? d.key.test(r) : !1);
    return m >= 0 ? m + o : -1;
  }
  readSetting() {
    const n = this.configurationService.getValue(fs.SETTING);
    if (!n || !Hn(n)) return [];
    const a = [];
    for (const s in n) {
      if (s === void 0) continue;
      const o = n[s];
      let i;
      if (Number(s)) i = Number(s);else if (Ke(s)) if (fs.RANGE.test(s)) {
        const l = s.match(fs.RANGE);
        i = {
          start: Number(l[1]),
          end: Number(l[2])
        };
      } else if (fs.HOST_AND_PORT.test(s)) {
        const l = s.match(fs.HOST_AND_PORT);
        i = {
          host: l[1],
          port: Number(l[2])
        };
      } else {
        let l;
        try {
          l = RegExp(s);
        } catch {}
        l && (i = l);
      }
      i && a.push({
        key: i,
        elevateIfNeeded: o.elevateIfNeeded,
        onAutoForward: o.onAutoForward,
        label: o.label,
        requireLocalPort: o.requireLocalPort,
        protocol: o.protocol
      });
    }
    const r = this.configurationService.getValue(fs.DEFAULTS);
    return r && (this.defaultPortAttributes = {
      elevateIfNeeded: r.elevateIfNeeded,
      label: r.label,
      onAutoForward: r.onAutoForward,
      requireLocalPort: r.requireLocalPort,
      protocol: r.protocol
    }), this.sortAttributes(a);
  }
  sortAttributes(n) {
    function a(r, s) {
      return Ht(r.key) ? r.key : s.hasStartEnd(r.key) ? r.key.start : s.hasHostAndPort(r.key) ? r.key.port : Number.MAX_VALUE;
    }
    return n.sort((r, s) => a(r, this) - a(s, this));
  }
  getOtherAttributes() {
    return this.defaultPortAttributes;
  }
  static providedActionToAction(n) {
    switch (n) {
      case Cm.Notify:
        return "notify";
      case Cm.OpenBrowser:
        return "openBrowser";
      case Cm.OpenBrowserOnce:
        return "openBrowserOnce";
      case Cm.OpenPreview:
        return "openPreview";
      case Cm.Silent:
        return "silent";
      case Cm.Ignore:
        return "ignore";
      default:
        return;
    }
  }
  async addAttributes(n, a, r) {
    const o = this.configurationService.inspect(fs.SETTING).userRemoteValue;
    let i;
    !o || !Hn(o) ? i = {} : i = Rn(o), i[`${n}`] || (i[`${n}`] = {});
    for (const l in a) i[`${n}`][l] = a[l];
    return this.configurationService.updateValue(fs.SETTING, i, r);
  }
};
LT.SETTING = "remote.portsAttributes", LT.DEFAULTS = "remote.otherPortsAttributes", LT.RANGE = /^(\d+)\-(\d+)$/, LT.HOST_AND_PORT = /^([a-z0-9\-]+):(\d{1,5})$/;
var XW = LT,
  E9 = class extends pe {
    constructor(e, n, a, r, s, o, i, l, m, d) {
      super(), this.tunnelService = e, this.storageService = n, this.configurationService = a, this.environmentService = r, this.remoteAuthorityResolverService = s, this.workspaceContextService = o, this.logService = i, this.dialogService = l, this.extensionService = m, this.contextKeyService = d, this.inProgress = new Map(), this._onForwardPort = this._register(new w()), this.onForwardPort = this._onForwardPort.event, this._onClosePort = this._register(new w()), this.onClosePort = this._onClosePort.event, this._onPortName = this._register(new w()), this.onPortName = this._onPortName.event, this._onCandidatesChanged = this._register(new w()), this.onCandidatesChanged = this._onCandidatesChanged.event, this._onEnvironmentTunnelsSet = this._register(new w()), this.onEnvironmentTunnelsSet = this._onEnvironmentTunnelsSet.event, this._environmentTunnelsSet = !1, this.restoreListener = this._register(new va()), this.restoreComplete = !1, this.onRestoreComplete = this._register(new w()), this.unrestoredExtensionTunnels = new Map(), this.sessionCachedProperties = new Map(), this.portAttributesProviders = [], this.hasCheckedExtensionsOnTunnelOpened = !1, this.mismatchCooldown = new Date(), this.configPortsAttributes = this._register(new XW(a)), this.tunnelRestoreValue = this.getTunnelRestoreValue(), this._register(this.configPortsAttributes.onDidChangeAttributes(this.updateAttributes, this)), this.forwarded = new Map(), this.remoteTunnels = new Map(), this.tunnelService.tunnels.then(async u => {
        const p = await this.getAttributes(u.map(_ => ({
          port: _.tunnelRemotePort,
          host: _.tunnelRemoteHost
        })));
        for (const _ of u) if (_.localAddress) {
          const g = rr(_.tunnelRemoteHost, _.tunnelRemotePort),
            v = bt(this._candidates ?? new Map(), _.tunnelRemoteHost, _.tunnelRemotePort);
          this.forwarded.set(g, {
            remotePort: _.tunnelRemotePort,
            remoteHost: _.tunnelRemoteHost,
            localAddress: _.localAddress,
            protocol: p?.get(_.tunnelRemotePort)?.protocol ?? cs.Http,
            localUri: await this.makeLocalUri(_.localAddress, p?.get(_.tunnelRemotePort)),
            localPort: _.tunnelLocalPort,
            name: p?.get(_.tunnelRemotePort)?.label,
            runningProcess: v?.detail,
            hasRunningProcess: !!v,
            pid: v?.pid,
            privacy: _.privacy,
            source: f9
          }), this.remoteTunnels.set(g, _);
        }
      }), this.detected = new Map(), this._register(this.tunnelService.onTunnelOpened(async u => {
        const p = rr(u.tunnelRemoteHost, u.tunnelRemotePort);
        if (!bt(this.forwarded, u.tunnelRemoteHost, u.tunnelRemotePort) && !bt(this.detected, u.tunnelRemoteHost, u.tunnelRemotePort) && !bt(this.inProgress, u.tunnelRemoteHost, u.tunnelRemotePort) && u.localAddress) {
          const _ = bt(this._candidates ?? new Map(), u.tunnelRemoteHost, u.tunnelRemotePort),
            g = (await this.getAttributes([{
              port: u.tunnelRemotePort,
              host: u.tunnelRemoteHost
            }]))?.get(u.tunnelRemotePort);
          this.forwarded.set(p, {
            remoteHost: u.tunnelRemoteHost,
            remotePort: u.tunnelRemotePort,
            localAddress: u.localAddress,
            protocol: g?.protocol ?? cs.Http,
            localUri: await this.makeLocalUri(u.localAddress, g),
            localPort: u.tunnelLocalPort,
            name: g?.label,
            closeable: !0,
            runningProcess: _?.detail,
            hasRunningProcess: !!_,
            pid: _?.pid,
            privacy: u.privacy,
            source: f9
          });
        }
        await this.storeForwarded(), this.checkExtensionActivationEvents(!0), this.remoteTunnels.set(p, u), this._onForwardPort.fire(this.forwarded.get(p));
      })), this._register(this.tunnelService.onTunnelClosed(u => this.onTunnelClosed(u, "Other"))), this.checkExtensionActivationEvents(!1);
    }
    extensionHasActivationEvent() {
      return this.extensionService.extensions.find(e => e.activationEvents?.includes(YW)) ? (this.contextKeyService.createKey(v3e.key, !0), !0) : !1;
    }
    checkExtensionActivationEvents(e) {
      if (this.hasCheckedExtensionsOnTunnelOpened || (e && (this.hasCheckedExtensionsOnTunnelOpened = !0), this.environmentService.remoteAuthority !== void 0 && !e) || this.extensionHasActivationEvent()) return;
      const a = this._register(this.extensionService.onDidRegisterExtensions(() => {
        this.extensionHasActivationEvent() && a.dispose();
      }));
    }
    async onTunnelClosed(e, n) {
      const a = rr(e.host, e.port);
      this.forwarded.has(a) && (this.forwarded.delete(a), await this.storeForwarded(), this._onClosePort.fire(e));
    }
    makeLocalUri(e, n) {
      if (e.startsWith("http")) return A.parse(e);
      const a = n?.protocol ?? "http";
      return A.parse(`${a}://${e}`);
    }
    async addStorageKeyPostfix(e) {
      const n = this.workspaceContextService.getWorkspace(),
        a = n.configuration ? Mi(n.configuration.path) : n.folders.length > 0 ? Mi(n.folders[0].uri.path) : void 0;
      if (a === void 0) {
        this.logService.debug("Could not get workspace hash for forwarded ports storage key.");
        return;
      }
      return `${e}.${this.environmentService.remoteAuthority}.${a}`;
    }
    async getTunnelRestoreStorageKey() {
      return this.addStorageKeyPostfix(I1);
    }
    async getRestoreExpirationStorageKey() {
      return this.addStorageKeyPostfix(v9);
    }
    async getTunnelRestoreValue() {
      const e = this.storageService.get(I1, 1);
      if (e) return this.storageService.remove(I1, 1), await this.storeForwarded(), e;
      const n = await this.getTunnelRestoreStorageKey();
      if (n) return this.storageService.get(n, 0);
    }
    async restoreForwarded() {
      if (this.cleanupExpiredTunnelsForRestore(), this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const e = await this.tunnelRestoreValue;
        if (e && e !== this.knownPortsRestoreValue) {
          const n = JSON.parse(e) ?? [];
          this.logService.trace(`ForwardedPorts: (TunnelModel) restoring ports ${n.map(r => r.remotePort).join(", ")}`);
          const a = !!this.configurationService.getValue("remote.autoForwardPorts");
          for (const r of n) {
            if (r.source.source === 1 && !a) {
              this.logService.trace(`ForwardedPorts: (TunnelModel) not restoring auto forwarded port ${r.remotePort}, automatic forwarding is off`);
              continue;
            }
            const s = bt(this.detected, r.remoteHost, r.remotePort);
            r.source.source !== 2 && !s || r.source.source === 2 && s ? await this.doForward({
              remote: {
                host: r.remoteHost,
                port: r.remotePort
              },
              local: r.localPort,
              name: r.name,
              elevateIfNeeded: !0,
              source: r.source
            }) : r.source.source === 2 && !s && this.unrestoredExtensionTunnels.set(rr(r.remoteHost, r.remotePort), r);
          }
        }
      }
      if (this.restoreComplete = !0, this.onRestoreComplete.fire(), !this.restoreListener.value) {
        const e = await this.getTunnelRestoreStorageKey(),
          n = new ke();
        this.restoreListener.value = n, n.add(this.storageService.onDidChangeValue(0, void 0, n)(async a => {
          a.key === e && (this.tunnelRestoreValue = Promise.resolve(this.storageService.get(e, 0)), await this.restoreForwarded());
        }));
      }
    }
    cleanupExpiredTunnelsForRestore() {
      const e = this.storageService.keys(0, 0).filter(n => n.startsWith(v9));
      for (const n of e) {
        const a = this.storageService.getNumber(n, 0);
        if (a && a < Date.now()) {
          this.tunnelRestoreValue = Promise.resolve(void 0);
          const r = n.replace(v9, I1);
          this.storageService.remove(n, 0), this.storageService.remove(r, 0);
        }
      }
    }
    async storeForwarded() {
      if (this.configurationService.getValue("remote.restoreForwardedPorts")) {
        const e = Array.from(this.forwarded.values()),
          n = e.map(o => ({
            remoteHost: o.remoteHost,
            remotePort: o.remotePort,
            localPort: o.localPort,
            name: o.name,
            localAddress: o.localAddress,
            localUri: o.localUri,
            protocol: o.protocol,
            source: o.source
          }));
        let a;
        e.length > 0 && (a = JSON.stringify(n));
        const r = await this.getTunnelRestoreStorageKey(),
          s = await this.getRestoreExpirationStorageKey();
        !a && r && s ? (this.storageService.remove(r, 0), this.storageService.remove(s, 0)) : a !== this.knownPortsRestoreValue && r && s && (this.storageService.store(r, a, 0, 0), this.storageService.store(s, Date.now() + k3e, 0, 0)), this.knownPortsRestoreValue = a;
      }
    }
    async showPortMismatchModalIfNeeded(e, n, a) {
      if (!e.tunnelLocalPort || !a?.requireLocalPort || e.tunnelLocalPort === n) return;
      const r = new Date();
      if (this.mismatchCooldown.getTime() + g3e > r.getTime()) return;
      this.mismatchCooldown = r;
      const s = h(12997, null, n, e.tunnelRemotePort, e.tunnelLocalPort);
      return this.dialogService.info(s);
    }
    async forward(e, n) {
      return !this.restoreComplete && this.environmentService.remoteAuthority && (await De.toPromise(this.onRestoreComplete.event)), this.doForward(e, n);
    }
    async doForward(e, n) {
      await this.extensionService.activateByEvent(YW);
      const a = bt(this.forwarded, e.remote.host, e.remote.port);
      n = n ?? (n !== null ? (await this.getAttributes([e.remote]))?.get(e.remote.port) : void 0);
      const r = e.local !== void 0 ? e.local : e.remote.port;
      let s;
      if (a) return this.mergeAttributesIntoExistingTunnel(a, e, n);
      {
        const o = this.environmentService.remoteAuthority,
          i = o ? {
            getAddress: async () => (await this.remoteAuthorityResolverService.resolveAuthority(o)).authority
          } : void 0,
          l = rr(e.remote.host, e.remote.port);
        this.inProgress.set(l, !0), e = this.mergeCachedAndUnrestoredProperties(l, e);
        const m = await this.tunnelService.openTunnel(i, e.remote.host, e.remote.port, void 0, r, e.elevateIfNeeded ? e.elevateIfNeeded : n?.elevateIfNeeded, e.privacy, n?.protocol);
        if (typeof m == "string") s = m;else if (m && m.localAddress) {
          const d = bt(this._candidates ?? new Map(), e.remote.host, e.remote.port),
            u = m.protocol ? m.protocol === cs.Https ? cs.Https : cs.Http : n?.protocol ?? cs.Http,
            p = {
              remoteHost: m.tunnelRemoteHost,
              remotePort: m.tunnelRemotePort,
              localPort: m.tunnelLocalPort,
              name: n?.label ?? e.name,
              closeable: !0,
              localAddress: m.localAddress,
              protocol: u,
              localUri: await this.makeLocalUri(m.localAddress, n),
              runningProcess: d?.detail,
              hasRunningProcess: !!d,
              pid: d?.pid,
              source: e.source ?? f9,
              privacy: m.privacy
            };
          return this.forwarded.set(l, p), this.remoteTunnels.set(l, m), this.inProgress.delete(l), await this.storeForwarded(), await this.showPortMismatchModalIfNeeded(m, r, n), this._onForwardPort.fire(p), m;
        }
        this.inProgress.delete(l);
      }
      return s;
    }
    mergeCachedAndUnrestoredProperties(e, n) {
      const a = this.unrestoredExtensionTunnels.has(e) ? this.unrestoredExtensionTunnels : this.sessionCachedProperties.has(e) ? this.sessionCachedProperties : void 0;
      if (a) {
        const r = a.get(e);
        a.delete(e), r && (n.name = r.name ?? n.name, n.local = ("local" in r ? r.local : "localPort" in r ? r.localPort : void 0) ?? n.local, n.privacy = n.privacy);
      }
      return n;
    }
    async mergeAttributesIntoExistingTunnel(e, n, a) {
      const r = a?.label ?? n.name;
      let s;
      (i => {
        i[i.None = 0] = "None", i[i.Fire = 1] = "Fire", i[i.Reopen = 2] = "Reopen";
      })(s || (s = {}));
      let o = 0;
      switch (r !== e.name && (e.name = r, o = 1), (a?.protocol || e.protocol !== cs.Http) && a?.protocol !== e.protocol && (n.source = e.source, o = 2), n.privacy && e.privacy !== n.privacy && (o = 2), o) {
        case 1:
          {
            this._onForwardPort.fire();
            break;
          }
        case 2:
          await this.close(e.remoteHost, e.remotePort, "User"), await this.doForward(n, a);
      }
      return bt(this.remoteTunnels, n.remote.host, n.remote.port);
    }
    async name(e, n, a) {
      const r = bt(this.forwarded, e, n),
        s = rr(e, n);
      if (r) {
        r.name = a, await this.storeForwarded(), this._onPortName.fire({
          host: e,
          port: n
        });
        return;
      } else this.detected.has(s) && (this.detected.get(s).name = a, this._onPortName.fire({
        host: e,
        port: n
      }));
    }
    async close(e, n, a) {
      const r = rr(e, n),
        s = this.forwarded.get(r);
      return a === "AutoForwardEnd" && s && s.source.source === 1 && this.sessionCachedProperties.set(r, {
        local: s.localPort,
        name: s.name,
        privacy: s.privacy
      }), await this.tunnelService.closeTunnel(e, n), this.onTunnelClosed({
        host: e,
        port: n
      }, a);
    }
    address(e, n) {
      const a = rr(e, n);
      return (this.forwarded.get(a) || this.detected.get(a))?.localAddress;
    }
    get environmentTunnelsSet() {
      return this._environmentTunnelsSet;
    }
    addEnvironmentTunnels(e) {
      if (e) for (const n of e) {
        const a = bt(this._candidates ?? new Map(), n.remoteAddress.host, n.remoteAddress.port),
          r = typeof n.localAddress == "string" ? n.localAddress : rr(n.localAddress.host, n.localAddress.port);
        this.detected.set(rr(n.remoteAddress.host, n.remoteAddress.port), {
          remoteHost: n.remoteAddress.host,
          remotePort: n.remoteAddress.port,
          localAddress: r,
          protocol: cs.Http,
          localUri: this.makeLocalUri(r),
          closeable: !1,
          runningProcess: a?.detail,
          hasRunningProcess: !!a,
          pid: a?.pid,
          privacy: ji.ConstantPrivate,
          source: {
            source: 2,
            description: h(12998, null)
          }
        }), this.tunnelService.setEnvironmentTunnel(n.remoteAddress.host, n.remoteAddress.port, r, ji.ConstantPrivate, cs.Http);
      }
      this._environmentTunnelsSet = !0, this._onEnvironmentTunnelsSet.fire(), this._onForwardPort.fire();
    }
    setCandidateFilter(e) {
      this._candidateFilter = e;
    }
    async setCandidates(e) {
      let n = e;
      this._candidateFilter && (n = await this._candidateFilter(e));
      const a = this.updateInResponseToCandidates(n);
      this.logService.trace(`ForwardedPorts: (TunnelModel) removed candidates ${Array.from(a.values()).map(r => r.port).join(", ")}`), this._onCandidatesChanged.fire(a);
    }
    updateInResponseToCandidates(e) {
      const n = this._candidates ?? new Map(),
        a = new Map();
      return this._candidates = a, e.forEach(r => {
        const s = rr(r.host, r.port);
        a.set(s, {
          host: r.host,
          port: r.port,
          detail: r.detail,
          pid: r.pid
        }), n.has(s) && n.delete(s);
        const o = bt(this.forwarded, r.host, r.port);
        o && (o.runningProcess = r.detail, o.hasRunningProcess = !0, o.pid = r.pid);
      }), n.forEach((r, s) => {
        const o = h9(s);
        if (!o) return;
        const i = bt(this.forwarded, o.host, o.port);
        i && (i.runningProcess = void 0, i.hasRunningProcess = !1, i.pid = void 0);
        const l = bt(this.detected, o.host, o.port);
        l && (l.runningProcess = void 0, l.hasRunningProcess = !1, l.pid = void 0);
      }), n;
    }
    get candidates() {
      return this._candidates ? Array.from(this._candidates.values()) : [];
    }
    get candidatesOrUndefined() {
      return this._candidates ? this.candidates : void 0;
    }
    async updateAttributes() {
      const e = Array.from(this.forwarded.values()),
        n = await this.getAttributes(e.map(a => ({
          port: a.remotePort,
          host: a.remoteHost
        })), !1);
      if (n) for (const a of e) {
        const r = n.get(a.remotePort);
        (r?.protocol || a.protocol !== cs.Http) && r?.protocol !== a.protocol && (await this.doForward({
          remote: {
            host: a.remoteHost,
            port: a.remotePort
          },
          local: a.localPort,
          name: a.name,
          source: a.source
        }, r)), r && r.label && r.label !== a.name && (await this.name(a.remoteHost, a.remotePort, r.label));
      }
    }
    async getAttributes(e, n = !0) {
      const a = new Map(),
        r = new Map();
      e.forEach(m => {
        const d = bt(this._candidates ?? new Map(), ST[0], m.port) ?? m;
        if (d) {
          a.set(m.port, d);
          const u = h3e(d) ? d.pid : void 0;
          r.has(u) || r.set(u, []), r.get(u)?.push(m.port);
        }
      });
      const s = new Map();
      if (e.forEach(m => {
        const d = this.configPortsAttributes.getAttributes(m.port, m.host, a.get(m.port)?.detail);
        d && s.set(m.port, d);
      }), this.portAttributesProviders.length === 0 || !n) return s.size > 0 ? s : void 0;
      const o = await Promise.all(this.portAttributesProviders.flatMap(m => Array.from(r.entries()).map(d => {
          const u = d[1],
            p = a.get(u[0]);
          return m.providePortAttributes(u, p?.pid, p?.detail, Cn.None);
        }))),
        i = new Map();
      if (o.forEach(m => m.forEach(d => {
        d && i.set(d.port, d);
      })), !s && !i) return;
      const l = new Map();
      return e.forEach(m => {
        const d = s.get(m.port),
          u = i.get(m.port);
        l.set(m.port, {
          elevateIfNeeded: d?.elevateIfNeeded,
          label: d?.label,
          onAutoForward: d?.onAutoForward ?? XW.providedActionToAction(u?.autoForwardAction),
          requireLocalPort: d?.requireLocalPort,
          protocol: d?.protocol
        });
      }), l;
    }
    addAttributesProvider(e) {
      this.portAttributesProviders.push(e);
    }
  };
J([Fh(1e3)], E9.prototype, "storeForwarded", null), E9 = J([L(0, Y0e), L(1, u3e), L(2, Fo), L(3, NV), L(4, sNe), L(5, gR), L(6, en), L(7, r3e), L(8, XAe), L(9, CCe)], E9);
var JW = _e("IExtHostSocketConsumer"),
  f3e = 2,
  E3e = 2e4;
function R3e(e, n) {
  return new Promise((a, r) => {
    let s = !1;
    const o = So(() => {
      s = !0, o.dispose(), r(Object.assign(new Error(`No answer within ${e / 1e3} seconds`), {
        code: "ETIMEDOUT"
      }));
    }, e);
    n().then(i => {
      if (s) {
        i.dispose();
        return;
      }
      o.dispose(), a(i);
    }, i => {
      s || (o.dispose(), r(i));
    });
  });
}
function S3e(e, n) {
  const a = n ? `${n.host}:${n.port}` : "the remote",
    r = e instanceof Error && "code" in e ? e.code : void 0,
    s = e instanceof Error ? e.message : String(e);
  return `Can't reach ${a}: ${r === "ETIMEDOUT" ? "the connection timed out" : s || "the connection failed"}`;
}
function y3e(e) {
  return e instanceof Error ? ("code" in e && typeof e.code == "string" ? e.code : void 0) === "EADDRINUSE" || e.message.includes("EADDRINUSE") : !1;
}