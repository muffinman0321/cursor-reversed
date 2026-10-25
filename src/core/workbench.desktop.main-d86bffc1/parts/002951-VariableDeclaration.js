var MCa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._instantiationService = e, this._mcpRegistry = t, this._toolsService = n, this._logService = i, this._servers = Qo(this, []), this.servers = this._servers.map(s => s.map(o => o.object)), this.userCache = this._register(e.createInstance(MEr, 0)), this.workspaceCache = this._register(e.createInstance(MEr, 1));
    const r = this._store.add(new sc(() => this._updateCollectedServers(), 500));
    this._register(Kc(s => {
      for (const o of this._mcpRegistry.collections.read(s)) o.serverDefinitions.read(s);
      r.schedule(500);
    }));
  }
  get lazyCollectionState() {
    return this._mcpRegistry.lazyCollectionState;
  }
  resetCaches() {
    this.userCache.reset(), this.workspaceCache.reset();
  }
  async activateCollections() {
    const e = await this._mcpRegistry.discoverCollections(),
      t = new Set(e.map(i => i.id));
    this._updateCollectedServers();
    const n = [];
    for (const {
      object: i
    } of this._servers.get()) t.has(i.collection.id) && i.toolsState.get() === 0 && n.push(i.start());
    await Promise.all(n);
  }
  _syncTools(e, t) {
    const n = new Map();
    t.add(Kc(i => {
      const r = new Set(n.keys());
      for (const s of e.tools.read(i)) {
        const o = n.get(s.id),
          a = this._mcpRegistry.collections.read(i).find(l => l.id === e.collection.id),
          c = {
            id: s.id,
            source: {
              type: "mcp",
              collectionId: e.collection.id,
              definitionId: e.definition.id
            },
            icon: Oe.tools,
            displayName: s.definition.name,
            toolReferenceName: s.definition.name,
            modelDescription: s.definition.description ?? "",
            userDescription: s.definition.description ?? "",
            inputSchema: s.definition.inputSchema,
            canBeReferencedInPrompt: !0,
            supportsToolPicker: !0,
            runsInWorkspace: a?.scope === 1 || !!a?.remoteAuthority,
            tags: ["mcp"]
          };
        o ? (Wd(o.toolData, c) || (o.toolData = c, o.toolDispose.dispose(), o.toolDispose = this._toolsService.registerToolData(c)), r.delete(s.id)) : n.set(s.id, {
          toolData: c,
          toolDispose: this._toolsService.registerToolData(c),
          implDispose: this._toolsService.registerToolImplementation(s.id, this._instantiationService.createInstance(DCa, s, e))
        });
      }
      for (const s of r) {
        const o = n.get(s);
        o && (o.toolDispose.dispose(), o.implDispose.dispose(), n.delete(s));
      }
    })), t.add(en(() => {
      for (const i of n.values()) i.toolDispose.dispose(), i.implDispose.dispose();
    }));
  }
  _updateCollectedServers() {
    const e = this._mcpRegistry.collections.get().flatMap(s => s.serverDefinitions.get().map(o => ({
        serverDefinition: o,
        collectionDefinition: s
      }))),
      t = new Set(e),
      n = this._servers.get(),
      i = [],
      r = (s, o) => {
        t.delete(s), i.push(o);
        const a = o.object.connection.get();
        a && !Ubr.equals(a.definition, s.serverDefinition) && (o.object.stop(), this._logService.debug(`MCP server ${o.object.definition.id} stopped because the definition changed`));
      };
    for (const s of n) {
      const o = e.find(a => xrk(s.object, a));
      o ? r(o, s) : s.dispose();
    }
    for (const s of t) {
      const o = new We(),
        a = this._instantiationService.createInstance(RCa, s.collectionDefinition, s.serverDefinition, s.serverDefinition.roots, !!s.collectionDefinition.lazy, s.collectionDefinition.scope === 1 ? this.workspaceCache : this.userCache);
      o.add(a), this._syncTools(a, o);
      const c = () => o.dispose();
      i.push({
        object: a,
        dispose: c,
        [Symbol.dispose]: c
      });
    }
    Gh(s => {
      this._servers.set(i, s);
    });
  }
  dispose() {
    this._servers.get().forEach(e => e.dispose()), super.dispose();
  }
};
MCa = re([C(0, wt), C(1, Dxt), C(2, yxm), C(3, Gn)], MCa);
function xrk(e, t) {
  return e.collection.id === t.collectionDefinition.id && e.definition.id === t.serverDefinition.id;
}
var DCa = class {
  constructor(e, t, n) {
    this._tool = e, this._server = t, this._productService = n;
  }
  async prepareToolInvocation(e) {
    const t = this._tool,
      n = this._server,
      i = k(7689, null, "$(info)", n.definition.label, this._productService.nameShort);
    return {
      confirmationMessages: {
        title: k(7690, null, t.definition.name, n.definition.label),
        message: new Lc(k(7691, null, t.definition.description, i), {
          supportThemeIcons: !0
        }),
        allowAutoConfirm: !0
      },
      invocationMessage: new Lc(k(7692, null, t.definition.name, n.definition.label)),
      pastTenseMessage: new Lc(k(7693, null, t.definition.name, n.definition.label)),
      toolSpecificData: {
        kind: "input",
        rawInput: e
      }
    };
  }
  async invoke(e, t, n) {
    const i = {
        content: []
      },
      r = [],
      s = await this._tool.call(e.parameters, n);
    for (const o of s.content) o.type === "text" && (i.content.push({
      kind: "text",
      value: o.text
    }), r.push(o.text));
    return i.toolResultDetails = {
      input: JSON.stringify(e.parameters, void 0, 2),
      output: r.join(`
`)
    }, i;
  }
};
DCa = re([C(2, Ko)], DCa), un(Dxt, ACa, 1), un(yIy, MCa, 1), un(brk, TCa, 1), I(), ms(), I(), UTo(), PM(), gn(), A_(), ii(), we(), Yfe(), ga(), hi(), wI(), qn(), Qt(), eo(), $u(), $I(), Hp(), Wi(), Xn(), tr(), I();
var CAC = 360 * 60,
  kxm = new Map();
function wxm(e) {
  return e.trim().replace(/\s+/g, " ");
}
function PCa(e, t, n) {
  const i = new Set();
  for (const r of e.split(",")) {
    if (r.length === 0) return;
    const s = r.split("/");
    if (s.length > 2) return;
    const o = s[0] ?? "";
    if (o.length === 0 || s.length === 2 && (s[1]?.length ?? 0) === 0) return;
    const a = s.length === 2 ? Number(s[1]) : 1;
    if (!Number.isInteger(a) || a <= 0) return;
    let c, l;
    if (o === "*") c = t, l = n;else if (o.includes("-")) {
      const u = o.split("-");
      if (u.length !== 2 || (u[0]?.length ?? 0) === 0 || (u[1]?.length ?? 0) === 0) return;
      c = Number(u[0]), l = Number(u[1]);
    } else c = Number(o), l = s.length === 2 ? n : c;
    if (!Number.isInteger(c) || !Number.isInteger(l) || c < t || l > n || c > l) return;
    for (let u = c; u <= l; u += a) i.add(u);
  }
  return i.size > 0 ? i : void 0;
}
function Ark(e) {
  const t = wxm(e).split(" ");
  if (t.length !== 5) return;
  const [n, i, r, s, o] = t;
  if (r !== "*" || s !== "*") return;
  const a = PCa(n, 0, 59),
    c = PCa(i, 0, 23),
    l = PCa(o, 0, 7);
  if (!(!a || !c || !l)) return {
    minute: a,
    hour: c,
    dayOfWeek: new Set([...l].map(u => u === 7 ? 0 : u))
  };
}
function Rrk(e) {
  const t = kxm.get(e);
  if (t !== void 0) return t ?? void 0;
  let n;
  try {
    n = new Intl.DateTimeFormat("en-US", {
      timeZone: e,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      weekday: "short"
    });
  } catch {
    n = null;
  }
  return kxm.set(e, n), n ?? void 0;
}
function Mrk(e) {
  return Ark(e) !== void 0;
}
function Drk(e) {
  return e.trim().length > 0 && Rrk(e) !== void 0;
}
I(), nt();
var Prk = 80,
  Lrk = 1e4,
  TAC = 2 * 6e4,
  Nrk = 10080 * 6e4,
  EAC = Nrk / 6e4,
  Ork = vn("localScheduledTasksMainService");
sd(), Vn(), di(), FR(), jr(), Ks(), m9(), BN(), hz(), Ty(), rl(), N_(), I(), wI(), qn(), Q8e(), di(), d0(), cjh(), z3o();
var Frk = "Cannot move a multi-repository local agent into a workspace with different repositories",
  Brk = class extends Error {
    constructor(e) {
      super(Frk), this.refusal = e, this.name = "MigrationDestinationRefusedError";
    }
  };
function Urk(e, t) {
  return {
    rootPaths: hp(e) ? [Szt(e.uri)] : mk(e) ? (t?.paths ?? []).map(i => Szt(i.uri)) : [],
    repos: t?.trackedGitRepos ?? []
  };
}
wz(), f$e(), ea(), b$e(), Zbe(), Cw(), wo(), W2(), trt(), VNe(), nTp(), I(), eo(), tr();
function $rk(e, t) {
  const n = `glass-agent-migration-progress:${zn()}`,
    i = e.notify({
      id: n,
      severity: _i.Info,
      message: t,
      progress: {
        infinite: !0
      }
    }),
    r = {
      total: void 0,
      worked: 0
    };
  return {
    progress: {
      report(s) {
        Hrk(i, s, r);
      }
    },
    updateMessage(s) {
      i.updateMessage(s);
    },
    complete() {
      i.progress.done(), i.close();
    },
    fail(s) {
      i.progress.done(), i.updateSeverity(_i.Error), i.updateMessage(s);
    }
  };
}
function Hrk(e, t, n) {
  t.message && e.updateMessage(t.message), typeof t.total == "number" && (n.total = t.total, n.worked = 0, e.progress.total(t.total)), typeof t.increment == "number" && (n.total === void 0 && (n.total = 100, e.progress.total(100)), n.worked += t.increment, e.progress.worked(n.worked));
}
I(), I(), Mn(), nt(), FR(), FR();
var Cxm = vn("glassWorkspacesManagementService"),
  LCa = class {
    constructor(e) {
      this._workspacesService = e;
    }
    get vscodeService() {
      return this._workspacesService;
    }
    getWorkspaceIdentifier(e) {
      return this._workspacesService.getWorkspaceIdentifier(e);
    }
    getSingleFolderWorkspaceIdentifier(e) {
      return this._workspacesService.getSingleFolderWorkspaceIdentifier(e);
    }
    get onDidChangeRecentlyOpened() {
      return this._workspacesService.onDidChangeRecentlyOpened;
    }
    addRecentlyOpened(e) {
      return this._workspacesService.addRecentlyOpened(e);
    }
    removeRecentlyOpened(e) {
      return this._workspacesService.removeRecentlyOpened(e);
    }
    getRecentlyOpened() {
      return this._workspacesService.getRecentlyOpened();
    }
  };
LCa = re([C(0, JD)], LCa), un(Cxm, LCa, 1), $u(), $I(), Jt(), ro(), gn(), hi(), Qt(), sd(), B2(), JNe(), N_(), a9(), I(), Sc(), gn(), hm(), Mn(), nt(), tr(), sd(), Vn(), Xn(), Ct(), lc(), L1(), Il(), I(), we(), Mn(), nt();
var Wrk = "pullRequestCache",
  Grk = 1,
  DEr = "metadata",
  aMt = "files",
  jrk = ":meta",
  Txm = ":diff:",
  Vrk = 8,
  Exm = vn("pullRequestCacheService"),
  qrk = class extends Ee {
    constructor() {
      super(...arguments), this._pendingWrites = [], this._isWriteFlushScheduled = !1;
    }
    _getDb() {
      return this._dbPromise || (this._dbPromise = new Promise((e, t) => {
        const n = indexedDB.open(Wrk, Grk);
        n.onupgradeneeded = () => {
          const i = n.result;
          i.objectStoreNames.contains(DEr) || i.createObjectStore(DEr), i.objectStoreNames.contains(aMt) || i.createObjectStore(aMt);
        }, n.onsuccess = () => e(n.result), n.onerror = () => t(n.error);
      })), this._dbPromise;
    }
    async _idbGet(e, t) {
      const n = await this._getDb();
      return new Promise((i, r) => {
        const a = n.transaction(e, "readonly").objectStore(e).get(t);
        a.onsuccess = () => i(a.result), a.onerror = () => r(a.error);
      });
    }
    async _idbGetByPrefix(e, t) {
      const n = await this._getDb();
      return new Promise((i, r) => {
        const s = n.transaction(e, "readonly"),
          o = s.objectStore(e),
          a = IDBKeyRange.bound(t, `${t}\uFFFF`, !1, !1),
          c = o.openCursor(a),
          l = [];
        c.onsuccess = () => {
          const u = c.result;
          if (!u) {
            i(l);
            return;
          }
          l.push({
            key: u.key,
            value: u.value
          }), u.continue();
        }, c.onerror = () => r(c.error), s.onabort = () => r(s.error);
      });
    }
    _enqueueWrite(e, t, n) {
      this._pendingWrites.push({
        storeName: e,
        key: t,
        value: n
      }), this._isWriteFlushScheduled || (this._isWriteFlushScheduled = !0, queueMicrotask(() => {
        this._isWriteFlushScheduled = !1, this._flushPendingWrites();
      }));
    }
    async _flushPendingWrites() {
      if (this._pendingWrites.length === 0) return;
      const e = this._pendingWrites;
      this._pendingWrites = [];
      try {
        const t = await this._getDb(),
          n = new Set(e.map(i => i.storeName));
        await new Promise((i, r) => {
          const s = t.transaction(Array.from(n), "readwrite");
          for (const o of e) s.objectStore(o.storeName).put(o.value, o.key);
          s.oncomplete = () => i(), s.onerror = () => r(s.error), s.onabort = () => r(s.error);
        });
      } catch {}
    }
    _readCachedValue(e) {
      if (e != null) {
        if (typeof e == "string") try {
          return JSON.parse(e);
        } catch {
          return;
        }
        if (typeof e == "object") return e;
      }
    }
    _isPullRequestFilesMeta(e) {
      if (typeof e != "object" || e === null) return !1;
      const t = e;
      return typeof t.baseSha == "string" && typeof t.headSha == "string" && typeof t.fileCount == "number" && Number.isInteger(t.fileCount) && t.fileCount >= 0;
    }
    _isPullRequestChangedFile(e) {
      return typeof e == "object" && e !== null;
    }
    _makeFilesMetaStorageKey(e) {
      return `${e}${jrk}`;
    }
    _makeFilesDiffStorageKey(e, t) {
      return `${e}${Txm}${t.toString().padStart(Vrk, "0")}`;
    }
    _makeFilesDiffPrefix(e) {
      return `${e}${Txm}`;
    }
    async loadPullRequestMetadata(e) {
      const t = await this._idbGet(DEr, e);
      return this._readCachedValue(t);
    }
    savePullRequestMetadata(e, t) {
      this._enqueueWrite(DEr, e, t);
    }
    async loadPullRequestFiles(e) {
      const t = await this._idbGet(aMt, this._makeFilesMetaStorageKey(e)),
        n = this._readCachedValue(t);
      if (this._isPullRequestFilesMeta(n)) {
        const r = await this._idbGetByPrefix(aMt, this._makeFilesDiffPrefix(e));
        if (r.length < n.fileCount) return;
        const s = [];
        for (let o = 0; o < n.fileCount; o++) {
          const a = this._readCachedValue(r[o]?.value);
          if (!this._isPullRequestChangedFile(a)) return;
          s.push(a);
        }
        return {
          baseSha: n.baseSha,
          headSha: n.headSha,
          files: s
        };
      }
      const i = await this._idbGet(aMt, e);
      return this._readCachedValue(i);
    }
    savePullRequestFiles(e, t) {
      const n = {
        baseSha: t.baseSha,
        headSha: t.headSha,
        fileCount: t.files.length
      };
      this._enqueueWrite(aMt, this._makeFilesMetaStorageKey(e), n);
      for (let i = 0; i < t.files.length; i++) this._enqueueWrite(aMt, this._makeFilesDiffStorageKey(e, i), t.files[i]);
    }
    dispose() {
      super.dispose(), this._pendingWrites = [], this._dbPromise?.then(e => e.close()).catch(() => {}), this._dbPromise = void 0;
    }
  };
un(Exm, qrk, 1), tUn(), fm(), lT(), sE(), qE(), t9(), wEo(), G1t(), Hqh(), bye(), Rp(), udo(), N2(), dYt(), I(), Ct();
function zrk(e) {
  const t = e.detailsUrl?.trim();
  if (t && t.length > 0) return `url:${t}`;
  if (e.provider === "github_actions_job") {
    const n = e.providerCheckId?.trim();
    if (n && n.length > 0) return `gha:${n}`;
  }
  return `name:${e.name}`;
}
function NCa(e) {
  const t = [zrk(e)],
    n = e.detailsUrl?.trim();
  if (n && n.length > 0 && t.push(`url:${n}`), e.provider === "github_actions_job") {
    const i = e.providerCheckId?.trim();
    i && i.length > 0 && t.push(`gha:${i}`);
  }
  return t.push(`name:${e.name}`), [...new Set(t)];
}
function Krk(e, t) {
  for (const n of NCa(t)) {
    const i = e.get(n);
    if (i !== void 0) return i;
  }
}
var Yrk = class {
  constructor() {
    this.failuresByPrUrl = new Map(), this._onDidChange = new be(), this.onDidChange = this._onDidChange.event;
  }
  getFailureMessage(e, t) {
    const n = e.trim();
    if (!n) return;
    const i = this.failuresByPrUrl.get(n);
    return i === void 0 ? void 0 : Krk(i, t);
  }
  getFailures(e) {
    const t = e.trim();
    if (!t) return new Map();
    const n = this.failuresByPrUrl.get(t);
    return n === void 0 ? new Map() : new Map(n);
  }
  clear(e, t) {
    const n = e.trim();
    if (!n) return;
    const i = this.failuresByPrUrl.get(n);
    if (i === void 0) return;
    let r = !1;
    for (const s of NCa(t)) i.delete(s) && (r = !0);
    r && (i.size === 0 && this.failuresByPrUrl.delete(n), this._onDidChange.fire(n));
  }
  record(e, t, n) {
    const i = e.trim();
    if (!i) return;
    let r = this.failuresByPrUrl.get(i);
    r === void 0 && (r = new Map(), this.failuresByPrUrl.set(i, r));
    for (const s of NCa(t)) r.set(s, n);
    this._onDidChange.fire(i);
  }
};
hjh();
function Ixm(e) {
  return e.status === "error" && e.fallback === void 0 || e.status === "resolved" && e.value === void 0;
}
function mXn(e) {
  return e !== void 0 && e.files.length > 0;
}
function gXn(e, t) {
  const n = e.value;
  n.status === "resolved" && t.status === "resolved" && $9_(n.value, t.value) || e.set(t);
}
var xxm = bYt;
function Xrk(e) {
  if (e.provider !== "github_actions_job") return;
  const t = e.providerCheckId?.trim();
  if (t && /^\d+$/.test(t)) return {
    jobId: t
  };
}
function Zrk(e) {
  return (e.stderr || e.stdout || "").trim().split(`
`)[0]?.trim() ?? "";
}
function Qrk(e) {
  try {
    const t = JSON.parse(e.trim());
    return typeof t == "object" && t !== null && !Array.isArray(t) ? t : void 0;
  } catch {
    return;
  }
}
function Jrk(e) {
  const t = typeof e.status == "string" ? e.status : void 0,
    n = typeof e.conclusion == "string" ? e.conclusion : void 0,
    i = typeof e.html_url == "string" ? e.html_url : void 0,
    r = typeof e.run_id == "number" ? e.run_id : void 0;
  let s;
  return t === "completed" && n === "failure" ? s = "GitHub only allows rerunning failed jobs from the latest workflow run attempt. This job may belong to an older attempt." : t === "completed" && n && n !== "failure" ? s = `This job finished with conclusion "${n}" \u2014 GitHub only reruns jobs that failed.` : t && t !== "completed" ? s = `This job is still "${t}" \u2014 wait for it to finish before rerunning.` : s = "GitHub did not allow rerunning this job.", {
    reason: s,
    htmlUrl: i,
    runId: r
  };
}
function esk(e, t, n) {
  if (t) {
    const r = [t.reason];
    return t.htmlUrl && r.push(`Open in browser: ${t.htmlUrl}`), r.join(`
`);
  }
  const i = [];
  return /^job \d+ cannot be rerun$/i.test(e) ? i.push("GitHub did not allow rerunning this job.") : e.length > 0 ? i.push(e) : i.push("GitHub did not allow rerunning this check."), n && i.push(`Open in browser: ${n}`), i.join(`
`);
}