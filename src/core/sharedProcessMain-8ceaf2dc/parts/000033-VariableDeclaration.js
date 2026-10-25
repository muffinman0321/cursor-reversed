var am,
  $u = class {
    constructor(e, t, i) {
      this.level = e, this.key = t, this.value = i, this.forward = [];
    }
  },
  yn = void 0,
  E9 = class ps {
    constructor(t, i = 2 ** 16) {
      this.comparator = t, this[am] = "SkipList", this._level = 0, this._size = 0, this._maxLevel = Math.max(1, Math.log2(i) | 0), this._header = new $u(this._maxLevel, yn, yn);
    }
    get size() {
      return this._size;
    }
    clear() {
      this._header = new $u(this._maxLevel, yn, yn), this._size = 0;
    }
    has(t) {
      return !!ps._search(this, t, this.comparator);
    }
    get(t) {
      return ps._search(this, t, this.comparator)?.value;
    }
    set(t, i) {
      return ps._insert(this, t, i, this.comparator) && (this._size += 1), this;
    }
    delete(t) {
      const i = ps._delete(this, t, this.comparator);
      return i && (this._size -= 1), i;
    }
    forEach(t, i) {
      let r = this._header.forward[0];
      for (; r;) t.call(i, r.value, r.key, this), r = r.forward[0];
    }
    [(am = Symbol.toStringTag, Symbol.iterator)]() {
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
        const a = ps._randomLevel(t);
        if (a > t._level) {
          for (let c = t._level; c < a; c++) n[c] = t._header;
          t._level = a;
        }
        o = new $u(a, i, r);
        for (let c = 0; c < a; c++) o.forward[c] = n[c].forward[c], n[c].forward[c] = o;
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
      for (; t._level > 0 && t._header.forward[t._level - 1] === yn;) t._level -= 1;
      return !0;
    }
  },
  cm = class ld {
    constructor(t) {
      this.uri = t, this.time = ld._clock++;
    }
    touch() {
      return this.time = ld._clock++, this;
    }
  };
cm._clock = 0;
var lm = cm,
  ua = class {
    constructor(e) {
      this._fileService = e, this._dispooables = new ge(), this._limit = 2 ** 16, this._comparisonKeys = new WeakMap();
      const t = new Map(),
        i = r => {
          let s = t.get(r.scheme);
          return s === void 0 && (s = e.hasProvider(r) && !this._fileService.hasCapability(r, 1024), t.set(r.scheme, s)), s;
        };
      this._dispooables.add(B.any(e.onDidChangeFileSystemProviderRegistrations, e.onDidChangeFileSystemProviderCapabilities)(r => {
        t.delete(r.scheme), this._comparisonKeys = new WeakMap();
      })), this.extUri = new ao(i), this._canonicalUris = new E9((r, s) => {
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
      this._fileService.hasProvider(e) && (e = Rw(e));
      const t = this._canonicalUris.get(e);
      return t ? t.touch().uri.with({
        fragment: e.fragment
      }) : (this._canonicalUris.set(e, new lm(e)), this._checkTrim(), e);
    }
    _checkTrim() {
      if (this._canonicalUris.size < this._limit) return;
      const e = [...this._canonicalUris.entries()].sort((i, r) => i[1].time < r[1].time ? 1 : i[1].time > r[1].time ? -1 : 0);
      lm._clock = 0, this._canonicalUris.clear();
      const t = this._limit * .5;
      for (let i = 0; i < t; i++) this._canonicalUris.set(e[i][0], e[i][1].touch());
    }
  };
ua = C([E(0, ze)], ua), S9(Tt, ua, 1), g();
var b9 = class extends $ {
  constructor(e, t, i, r, s, n) {
    super(), this.fileSystemScheme = e, this.fileSystemProvider = t, this.userDataScheme = i, this.userDataProfilesService = r, this.uriIdentityService = s, this.logService = n, this.capabilities = al(this.fileSystemProvider) ? this.fileSystemProvider.capabilities : this.fileSystemProvider.capabilities & -262145, this.onDidChangeCapabilities = this.fileSystemProvider.onDidChangeCapabilities, this._onDidChangeFile = this._register(new D()), this.onDidChangeFile = this._onDidChangeFile.event, this.watchResources = Wr.forUris(() => !(this.capabilities & 1024)), this.atomicReadWriteResources = new Ka(o => this.uriIdentityService.extUri.getComparisonKey(this.toFileSystemResource(o))), this.updateAtomicReadWritesResources(), this._register(r.onDidChangeProfiles(() => this.updateAtomicReadWritesResources())), this._register(this.fileSystemProvider.onDidChangeFile(o => this.handleFileChanges(o)));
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
    return pe(() => {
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
    if (al(this.fileSystemProvider)) return this.fileSystemProvider.readdirWithMetadata(this.toFileSystemResource(e));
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
    if (ll(this.fileSystemProvider)) return this.fileSystemProvider.copy(this.toFileSystemResource(e), this.toFileSystemResource(t), i);
    throw new Error("copy not supported");
  }
  cloneFile(e, t) {
    if (Zp(this.fileSystemProvider)) return this.fileSystemProvider.cloneFile(this.toFileSystemResource(e), this.toFileSystemResource(t));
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
g();
var I9 = "localFilesystem",
  x9 = class extends $ {
    constructor(e, t) {
      super(), this.channel = e, this.extraCapabilities = t, this.onDidChangeCapabilities = B.None, this._onDidChange = this._register(new D()), this.onDidChangeFile = this._onDidChange.event, this._onDidWatchError = this._register(new D()), this.onDidWatchError = this._onDidWatchError.event, this.sessionId = wt(), this.watches = new Map(), this.registerFileChangeListeners();
    }
    get capabilities() {
      return this._capabilities || (this._capabilities = 516126, this.extraCapabilities.pathCaseSensitive && (this._capabilities |= 1024), this.extraCapabilities.trash && (this._capabilities |= 4096)), this._capabilities;
    }
    stat(e) {
      return this.channel.call("stat", [e]);
    }
    readdir(e) {
      return this.channel.call("readdir", [e]);
    }
    readdirWithMetadata(e) {
      return this.channel.call("readdirWithMetadata", [e]);
    }
    realpath(e) {
      return this.channel.call("realpath", [e]).then(t => P.revive(t));
    }
    async readFile(e, t) {
      const {
        buffer: i
      } = await this.channel.call("readFile", [e, t]);
      return i;
    }
    readFileStream(e, t, i) {
      const r = Is(n => F.concat(n.map(o => F.wrap(o))).buffer),
        s = new ge();
      return s.add(this.channel.listen("readFileStream", [e, t])(n => {
        if (n instanceof F) r.write(n.buffer);else {
          if (n === "end") r.end();else {
            let o;
            if (n instanceof Error) o = n;else {
              const a = n;
              o = Jt(a.message ?? _i(a), a.code ?? Ge.Unknown);
            }
            r.error(o), r.end();
          }
          s.dispose();
        }
      })), s.add(i.onCancellationRequested(() => {
        r.error(Bn()), r.end(), s.dispose();
      })), r;
    }
    writeFile(e, t, i) {
      return this.channel.call("writeFile", [e, F.wrap(t), i]);
    }
    open(e, t) {
      return this.channel.call("open", [e, t]);
    }
    close(e) {
      return this.channel.call("close", [e]);
    }
    async read(e, t, i, r, s) {
      const [n, o] = await this.channel.call("read", [e, t, s]);
      return i.set(n.buffer.slice(0, o), r), o;
    }
    write(e, t, i, r, s) {
      return this.channel.call("write", [e, t, F.wrap(i), r, s]);
    }
    mkdir(e) {
      return this.channel.call("mkdir", [e]);
    }
    delete(e, t) {
      return this.channel.call("delete", [e, t]);
    }
    rename(e, t, i) {
      return this.channel.call("rename", [e, t, i]);
    }
    copy(e, t, i) {
      return this.channel.call("copy", [e, t, i]);
    }
    cloneFile(e, t) {
      return this.channel.call("cloneFile", [e, t]);
    }
    registerFileChangeListeners() {
      this._register(this.channel.listen("fileChange", [this.sessionId])(e => {
        if (Array.isArray(e)) {
          const t = e;
          this._onDidChange.fire(fu(t));
        } else {
          const t = e;
          this._onDidWatchError.fire(t);
        }
      }));
    }
    watch(e, t) {
      const i = wt();
      return this.watches.set(i, {
        resource: e,
        opts: t
      }), this.channel.call("watch", [this.sessionId, i, e, t]), pe(() => {
        this.watches.delete(i), this.channel.call("unwatch", [this.sessionId, i]);
      });
    }
    replayWatches() {
      for (const [e, {
        resource: t,
        opts: i
      }] of this.watches) this.channel.call("watch", [this.sessionId, e, t, i]);
    }
  };
g();
import P9 from "chrome-remote-interface";
var R9 = 10,
  k9 = 50,
  T9 = class extends Error {
    constructor() {
      super("runtime is paused");
    }
  };
function A9(e) {
  const t = e.find(i => i.webSocketDebuggerUrl ? i.type === "page" ? i.url?.includes("bootstrap/index.html") ?? !1 : !0 : !1);
  if (!t) throw new Error("No debuggable target found");
  return t;
}
async function Wu(e, t, i = R9, r = k9, s = []) {
  try {
    return await P9({
      host: e,
      port: t,
      target: A9,
      local: !0
    });
  } catch (n) {
    if (s.push(n), i <= 1) throw new Error("failed to connect", {
      cause: s
    });
    return await new Promise(o => setTimeout(o, r)), Wu(e, t, i - 1, r, s);
  }
}
var D9 = class {
  constructor() {
    this._sessions = new Map();
  }
  async startProfiling(e) {
    if (e.cpu === !1 && !e.heap && !e.memoryTimeline) throw new Error("No profiler type configured");
    const t = await Wu(e.host, e.port),
      i = {
        client: t,
        cpuProfilerRunning: !1,
        heapProfilerRunning: !1
      };
    try {
      await this._prepareRuntime(i, e.checkForPaused ?? !0), e.cpu !== !1 && (await t.Profiler.enable(), await t.Profiler.setSamplingInterval({
        interval: e.cpu?.interval ?? 100
      }), await t.Profiler.start(), i.cpuProfilerRunning = !0), e.heap && (await t.HeapProfiler.enable(), await t.HeapProfiler.startSampling({
        samplingInterval: e.heap.samplingInterval ?? 16384,
        includeObjectsCollectedByMajorGC: e.heap.includeObjectsCollectedByMajorGC ?? !0,
        includeObjectsCollectedByMinorGC: e.heap.includeObjectsCollectedByMinorGC ?? !0
      }), i.heapProfilerRunning = !0), e.memoryTimeline && this._startMemoryTimeline(i, e.memoryTimeline.interval ?? 250);
    } catch (s) {
      throw await this._cleanupSession(i), s;
    }
    const r = wt();
    return this._sessions.set(r, i), r;
  }
  async stopProfiling(e) {
    const t = await this.stopProfilingWithHeap(e);
    if (!t.cpuProfile) throw new Error(`Session '${e}' did not capture a CPU profile`);
    return t.cpuProfile;
  }
  async stopProfilingWithHeap(e) {
    const t = this._sessions.get(e);
    if (!t) throw new Error(`UNKNOWN session '${e}'`);
    this._sessions.delete(e);
    try {
      return await this._stopSession(t);
    } finally {
      await t.client.close().catch(() => {});
    }
  }
  async evaluateExpression(e) {
    const t = await Wu(e.host, e.port);
    try {
      const i = await t.Runtime.evaluate({
        expression: e.expression,
        awaitPromise: e.awaitPromise ?? !1,
        returnByValue: !0,
        silent: !0
      });
      if (i.exceptionDetails) throw new Error(i.exceptionDetails.text);
      return i.result.value;
    } finally {
      await t.close().catch(() => {});
    }
  }
  async _prepareRuntime(e, t) {
    const {
      client: i
    } = e;
    if (!t) {
      await i.Runtime.runIfWaitingForDebugger();
      return;
    }
    let r = !1;
    const s = () => {
        r = !0;
      },
      n = i.Debugger.paused(s);
    try {
      if (await i.Debugger.enable(), await new Promise(o => setImmediate(o)), r) throw new T9();
    } finally {
      n ? n() : i.removeListener("Debugger.paused", s), await i.Debugger.disable().catch(() => {});
    }
  }
  async _stopSession(e) {
    const {
        client: t
      } = e,
      i = await this._stopMemoryTimeline(e);
    let r;
    if (e.heapProfilerRunning) try {
      r = (await t.HeapProfiler.stopSampling()).profile;
    } finally {
      e.heapProfilerRunning = !1, await t.HeapProfiler.disable().catch(() => {});
    }
    let s;
    try {
      return e.cpuProfilerRunning && (s = (await t.Profiler.stop()).profile), {
        cpuProfile: s,
        heapProfile: r,
        memoryTimeline: i
      };
    } finally {
      e.cpuProfilerRunning && (e.cpuProfilerRunning = !1, await t.Profiler.disable().catch(() => {}));
    }
  }
  async _cleanupSession(e) {
    const {
      client: t
    } = e;
    await this._stopMemoryTimeline(e), e.heapProfilerRunning && (await t.HeapProfiler.stopSampling().catch(() => {}), await t.HeapProfiler.disable().catch(() => {})), e.cpuProfilerRunning && (await t.Profiler.stop().catch(() => {}), await t.Profiler.disable().catch(() => {})), await t.close().catch(() => {});
  }
  _startMemoryTimeline(e, t) {
    const i = Date.now();
    e.memoryTimeline = {
      startTime: i,
      endTime: i,
      interval: t,
      samples: []
    }, this._queueMemorySample(e), e.memorySampler = setInterval(() => this._queueMemorySample(e), t);
  }
  async _stopMemoryTimeline(e) {
    return e.memorySampler && (clearInterval(e.memorySampler), e.memorySampler = void 0), e.memorySampleInFlight && (await e.memorySampleInFlight.catch(() => {})), e.memoryTimeline && (e.memoryTimeline.endTime = Date.now()), e.memoryTimeline;
  }
  _queueMemorySample(e) {
    !e.memoryTimeline || e.memorySampleInFlight || (e.memorySampleInFlight = this._sampleMemory(e).finally(() => {
      e.memorySampleInFlight = void 0;
    }));
  }
  async _sampleMemory(e) {
    const t = e.memoryTimeline;
    if (!t) return;
    const {
        client: i
      } = e,
      r = Date.now(),
      [s, n] = await Promise.allSettled([i.Runtime.getHeapUsage(), i.Runtime.evaluate({
        expression: 'typeof process !== "undefined" && typeof process.memoryUsage === "function" ? process.memoryUsage() : undefined',
        returnByValue: !0,
        silent: !0
      })]),
      o = s.status === "fulfilled" ? s.value : void 0,
      a = n.status === "fulfilled" ? n.value.result?.value : void 0;
    t.samples.push({
      timestamp: r,
      elapsed: r - t.startTime,
      v8HeapUsed: o?.usedSize,
      v8HeapTotal: o?.totalSize,
      v8EmbedderHeapUsed: o?.embedderHeapUsedSize,
      v8BackingStorage: o?.backingStorageSize,
      processRss: a?.rss,
      processHeapTotal: a?.heapTotal,
      processHeapUsed: a?.heapUsed,
      processExternal: a?.external,
      processArrayBuffers: a?.arrayBuffers
    });
  }
};
g();
var um = K("IV8InspectProfilingService"),
  hm;
(e => {
  function t(s) {
    return !!(s.samples && s.timeDeltas);
  }
  e.isValidProfile = t;
  function i(s, n = "noAbsolutePaths") {
    for (const o of s.nodes) o.callFrame && o.callFrame.url && (uc(o.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(o.callFrame.url)) && (o.callFrame.url = q(n, gt(o.callFrame.url)));
    return s;
  }
  e.rewriteAbsolutePaths = i;
  function r(s, n = "noAbsolutePaths") {
    const o = a => {
      a.callFrame.url && (uc(a.callFrame.url) || /^\w[\w\d+.-]*:\/\/\/?/.test(a.callFrame.url)) && (a.callFrame.url = q(n, gt(a.callFrame.url)));
      for (const c of a.children) o(c);
    };
    return o(s.head), s;
  }
  e.rewriteAbsolutePathsInHeapProfile = r;
})(hm || (hm = {})), g();
var Vu = class extends v6 {
  constructor(e, t, i, r, s, n, o, a) {
    super(P.file(s.builtinExtensionsPath), P.file(s.extensionsPath), s.userHome, e.defaultProfile, e, t, i, r, s, n, o, a);
  }
};
Vu = C([E(0, Bt), E(1, Xi), E(2, ze), E(3, se), E(4, vt), E(5, be), E(6, Tt), E(7, fo)], Vu), g();
var C9 = class extends uE {
  constructor(e, t) {
    super(), this.channel = t;
    for (const i in e) {
      const {
        definition: r,
        value: s
      } = e[i];
      this.policyDefinitions[i] = r, s !== void 0 && this.policies.set(i, s);
    }
    this._register(this.channel.listen("onDidChange")(i => {
      for (const r in i) {
        const s = i[r];
        s === null ? this.policies.delete(r) : this.policies.set(r, s);
      }
      this._onDidChange.fire(Object.keys(i));
    }));
  }
  async _updatePolicyDefinitions(e) {
    const t = await this.channel.call("updatePolicyDefinitions", e);
    for (const i in t) this.policies.set(i, t[i]);
  }
};
g();
var L9 = class extends $ {
  constructor(e, t, i) {
    super(), this.profilesHome = t, this.channel = i, this._profiles = [], this._onDidChangeProfiles = this._register(new D()), this.onDidChangeProfiles = this._onDidChangeProfiles.event, this._profiles = e.map(r => Zt(r, this.profilesHome.scheme)), this._register(this.channel.listen("onDidChangeProfiles")(r => {
      const s = r.added.map(a => Zt(a, this.profilesHome.scheme)),
        n = r.removed.map(a => Zt(a, this.profilesHome.scheme)),
        o = r.updated.map(a => Zt(a, this.profilesHome.scheme));
      this._profiles = r.all.map(a => Zt(a, this.profilesHome.scheme)), this._onDidChangeProfiles.fire({
        added: s,
        removed: n,
        updated: o,
        all: this.profiles
      });
    })), this.onDidResetWorkspaces = this.channel.listen("onDidResetWorkspaces");
  }
  get defaultProfile() {
    return this.profiles[0];
  }
  get profiles() {
    return this._profiles;
  }
  async createNamedProfile(e, t, i) {
    const r = await this.channel.call("createNamedProfile", [e, t, i]);
    return Zt(r, this.profilesHome.scheme);
  }
  async createProfile(e, t, i, r) {
    const s = await this.channel.call("createProfile", [e, t, i, r]);
    return Zt(s, this.profilesHome.scheme);
  }
  async createTransientProfile(e) {
    const t = await this.channel.call("createTransientProfile", [e]);
    return Zt(t, this.profilesHome.scheme);
  }
  async setProfileForWorkspace(e, t) {
    await this.channel.call("setProfileForWorkspace", [e, t]);
  }
  removeProfile(e) {
    return this.channel.call("removeProfile", [e]);
  }
  async updateProfile(e, t) {
    const i = await this.channel.call("updateProfile", [e, t]);
    return Zt(i, this.profilesHome.scheme);
  }
  resetWorkspaces() {
    return this.channel.call("resetWorkspaces");
  }
  cleanUp() {
    return this.channel.call("cleanUp");
  }
  cleanUpTransientProfiles() {
    return this.channel.call("cleanUpTransientProfiles");
  }
};
g();
var Bu = class extends $ {
  constructor(e) {
    super(), this._register(new Ri(() => {
      e.cleanUp();
    }, 10 * 1e3)).schedule();
  }
};
Bu = C([E(0, Bt)], Bu), g();
var dm = K("IRemoteTunnelService"),
  ha = {
    active: !1
  },
  ht;
(e => {
  e.disconnected = t => ({
    type: "disconnected",
    onTokenFailed: t
  }), e.connected = (t, i) => ({
    type: "connected",
    info: t,
    serviceInstallFailed: i
  }), e.connecting = t => ({
    type: "connecting",
    progress: t
  }), e.uninitialized = {
    type: "uninitialized"
  };
})(ht || (ht = {}));
var fm = "remote.tunnels.access",
  pm = fm + ".hostNameOverride",
  gm = fm + ".preventSleep",
  mm = "remoteTunnelService",
  O9 = y(2215, null);
g(), g();
async function N9(e, t, i, r, s) {
  try {
    const n = await e.getExtensionsControlManifest();
    if (!n.deprecated) return;
    const o = await e.getInstalled(1);
    for (const [a, c] of Object.entries(n.deprecated)) {
      if (!c?.extension) continue;
      const {
        id: l,
        autoMigrate: h,
        preRelease: d
      } = c.extension;
      if (!h) continue;
      const f = o.find(m => j(m.identifier, {
        id: a
      }));
      if (!f) continue;
      const p = (await t.getExtensions([{
        id: l,
        preRelease: d
      }], {
        targetPlatform: await e.getTargetPlatform(),
        compatible: !0
      }, we.None))[0];
      if (!p) {
        s.info(`Skipping migrating '${f.identifier.id}' extension because, the comaptible target '${l}' extension is not found`);
        continue;
      }
      try {
        s.info(`Migrating '${f.identifier.id}' extension to '${l}' extension...`);
        const m = !r.getDisabledExtensions().some(w => j(w, f.identifier));
        await e.uninstall(f), s.info(`Uninstalled the unsupported extension '${f.identifier.id}'`);
        let v = o.find(w => j(w.identifier, {
          id: l
        }));
        (!v || !v.isPreReleaseVersion && m) && (v = await e.installFromGallery(p, {
          installPreReleaseVersion: !0,
          isMachineScoped: f.isMachineScoped,
          operation: 4,
          context: {
            [mp]: !0
          }
        }), s.info(`Installed the pre-release extension '${v.identifier.id}'`), m || (await r.disableExtension(v.identifier), s.info(`Disabled the pre-release extension '${v.identifier.id}' because the unsupported extension '${f.identifier.id}' is disabled`)), h.storage && (i.addToMigrationList(Bo(f.manifest.publisher, f.manifest.name), Bo(v.manifest.publisher, v.manifest.name)), s.info("Added pre-release extension to the storage migration list"))), s.info(`Migrated '${f.identifier.id}' extension to '${l}' extension.`);
      } catch (m) {
        s.error(m);
      }
    }
  } catch (n) {
    s.error(n);
  }
}
var Gu = class extends $ {
  constructor(e, t, i, r, s, n) {
    super(), e.cleanUp(), N9(e, t, i, r, n), Ot.removeOutdatedExtensionVersions(e, s);
  }
};
Gu = C([E(0, au), E(1, qi), E(2, q1), E(3, Sp), E(4, di), E(5, se)], Gu), g();
var vm = class extends $ {
  get vscodeService() {
    return this;
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  constructor(e, t = []) {
    super(), this.logger = new q2([e, ...t]), e.isDisposed || this._register(e.onDidChangeLogLevel(i => this.setLevel(i)));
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
g();
var _m = K("sharedProcessLifecycleService"),
  qu = class extends $ {
    constructor(e) {
      super(), this.logService = e, this._onWillShutdown = this._register(new D()), this.onWillShutdown = this._onWillShutdown.event;
    }
    fireOnWillShutdown() {
      this.logService.trace("Lifecycle#onWillShutdown.fire()"), this._onWillShutdown.fire();
    }
  };
qu = C([E(0, se)], qu), g();
import { spawn as ym } from "child_process";
import { hostname as F9, homedir as M9 } from "os";
g();
import { Transform as U9 } from "stream";