var c$ = class QI {
  constructor(n = "searchProcess", a) {
    this.processType = n, this.getNumThreads = a, this.caches = Object.create(null);
  }
  fileSearch(n) {
    let a;
    const r = u$(n),
      s = new w({
        onDidAddFirstListener: () => {
          a = Ro(async o => {
            const i = await this.getNumThreads?.();
            return this.doFileSearchWithEngine(t$, r, l => s.fire(l), o, QI.BATCH_SIZE, i);
          }), a.then(o => s.fire(o), o => s.fire({
            type: "error",
            error: {
              message: o.message,
              stack: o.stack
            }
          }));
        },
        onDidRemoveLastListener: () => {
          a.cancel();
        }
      });
    return s.event;
  }
  textSearch(n) {
    let a;
    const r = u$(n),
      s = new w({
        onDidAddFirstListener: () => {
          a = Ro(o => this.ripgrepTextSearch(r, i => s.fire(i), o)), a.then(o => s.fire(o), o => s.fire({
            type: "error",
            error: {
              message: o.message,
              stack: o.stack
            }
          }));
        },
        onDidRemoveLastListener: () => {
          a.cancel();
        }
      });
    return s.event;
  }
  async ripgrepTextSearch(n, a, r) {
    n.maxFileSize = this.getPlatformFileLimits().maxFileSize;
    const s = await this.getNumThreads?.();
    return new s5e(n, s).search(r, a, a);
  }
  getPlatformFileLimits() {
    return {
      maxFileSize: 16 * Z8.GB
    };
  }
  doFileSearch(n, a, r, s) {
    return this.doFileSearchWithEngine(t$, n, r, s, QI.BATCH_SIZE, a);
  }
  doFileSearchWithEngine(n, a, r, s, o = QI.BATCH_SIZE, i) {
    let l = 0;
    const m = u => {
      Array.isArray(u) ? (l += u.length, r(u.map(p => this.rawMatchToSearchItem(p)))) : u.relativePath ? (l++, r(this.rawMatchToSearchItem(u))) : r(u);
    };
    if (a.sortByScore) {
      let u = this.trySortedSearchFromCache(a, m, s);
      if (!u) {
        const p = a.maxResults ? Object.assign({}, a, {
            maxResults: null
          }) : a,
          _ = new n(p, i);
        u = this.doSortedSearch(_, a, r, m, s);
      }
      return new Promise((p, _) => {
        u.then(([g, v]) => {
          const R = v.map(E => this.rawMatchToSearchItem(E));
          this.sendProgress(R, r, o), p(g);
        }, _);
      });
    }
    const d = new n(a, i);
    return this.doSearch(d, m, o, s).then(u => ({
      limitHit: u.limitHit,
      type: "success",
      stats: {
        detailStats: u.stats,
        type: this.processType,
        fromCache: !1,
        resultCount: l,
        sortingTime: void 0
      },
      messages: []
    }));
  }
  rawMatchToSearchItem(n) {
    return {
      path: n.base ? dn(n.base, n.relativePath) : n.relativePath
    };
  }
  doSortedSearch(n, a, r, s, o) {
    const i = new w();
    let l = Ro(d => {
        let u = [];
        const p = _ => {
          Array.isArray(_) ? u = _ : (s(_), i.fire(_));
        };
        return this.doSearch(n, p, -1, d).then(_ => [_, u]);
      }),
      m;
    if (a.cacheKey) {
      m = this.getOrCreateCache(a.cacheKey);
      const d = {
        promise: l,
        event: i.event,
        resolved: !1
      };
      m.resultsToSearchCache[a.filePattern || ""] = d, l.then(() => {
        d.resolved = !0;
      }, u => {
        delete m.resultsToSearchCache[a.filePattern || ""];
      }), l = this.preventCancellation(l);
    }
    return l.then(([d, u]) => {
      const p = m ? m.scorerCache : Object.create(null),
        _ = (typeof a.maxResults != "number" || a.maxResults > 0) && Rr.create(!1);
      return this.sortResults(a, u, p, o).then(g => {
        const v = _ ? _.elapsed() : -1;
        return [{
          type: "success",
          stats: {
            detailStats: d.stats,
            sortingTime: v,
            fromCache: !1,
            type: this.processType,
            resultCount: g.length
          },
          messages: d.messages,
          limitHit: d.limitHit || typeof a.maxResults == "number" && u.length > a.maxResults
        }, g];
      });
    });
  }
  getOrCreateCache(n) {
    const a = this.caches[n];
    return a || (this.caches[n] = new l5e());
  }
  trySortedSearchFromCache(n, a, r) {
    const s = n.cacheKey && this.caches[n.cacheKey];
    if (!s) return;
    const o = this.getResultsFromCache(s, n.filePattern || "", a, r);
    if (o) return o.then(([i, l, m]) => {
      const d = Rr.create(!1);
      return this.sortResults(n, l, s.scorerCache, r).then(u => {
        const p = d.elapsed(),
          _ = {
            fromCache: !0,
            detailStats: m,
            type: this.processType,
            resultCount: l.length,
            sortingTime: p
          };
        return [{
          type: "success",
          limitHit: i.limitHit || typeof n.maxResults == "number" && l.length > n.maxResults,
          stats: _,
          messages: []
        }, u];
      });
    });
  }
  sortResults(n, a, r, s) {
    const o = U9(n.filePattern || ""),
      i = new Map(),
      l = u => {
        let p = i.get(u);
        return p || (p = Z3e(u, o, !0, d$, r), i.set(u, p)), p;
      },
      m = (u, p) => tBe(u, l(u), p, l(p), o, d$),
      d = typeof n.maxResults == "number" ? n.maxResults : vR;
    return tve(a, m, d, 1e4, s);
  }
  sendProgress(n, a, r) {
    if (r && r > 0) for (let s = 0; s < n.length; s += r) a(n.slice(s, s + r));else a(n);
  }
  getResultsFromCache(n, a, r, s) {
    const o = Rr.create(!1),
      i = a.indexOf(Yn) >= 0;
    let l;
    for (const p in n.resultsToSearchCache) if (a.startsWith(p)) {
      if (i && p.indexOf(Yn) < 0 && p !== "") continue;
      const _ = n.resultsToSearchCache[p];
      l = {
        promise: this.preventCancellation(_.promise),
        event: _.event,
        resolved: _.resolved
      };
      break;
    }
    if (!l) return null;
    const m = o.elapsed(),
      d = Rr.create(!1),
      u = l.event(r);
    return s && s.onCancellationRequested(() => {
      u.dispose();
    }), l.promise.then(([p, _]) => {
      if (s && s.isCancellationRequested) throw fp();
      const g = [],
        v = U9(a).normalizedLowercase;
      for (const R of _) bP(R, v) && g.push(R);
      return [p, g, {
        cacheWasResolved: l.resolved,
        cacheLookupTime: m,
        cacheFilterTime: d.elapsed(),
        cacheEntryCount: _.length
      }];
    });
  }
  doSearch(n, a, r, s) {
    return new Promise((o, i) => {
      let l = [];
      s?.onCancellationRequested(() => n.cancel()), n.search(m => {
        m && (r ? (l.push(m), r > 0 && l.length >= r && (a(l), l = [])) : a(m));
      }, m => {
        a(m);
      }, (m, d) => {
        l.length && a(l), m ? (a({
          message: "Search finished. Error: " + m.message
        }), i(m)) : (a({
          message: "Search finished. Stats: " + JSON.stringify(d.stats)
        }), o(d));
      });
    });
  }
  clearCache(n) {
    return delete this.caches[n], Promise.resolve(void 0);
  }
  preventCancellation(n) {
    return new class {
      get [Symbol.toStringTag]() {
        return this.toString();
      }
      cancel() {}
      then(a, r) {
        return n.then(a, r);
      }
      catch(a) {
        return this.then(void 0, a);
      }
      finally(a) {
        return n.finally(a);
      }
    }();
  }
};
c$.BATCH_SIZE = 512;
var i5e = c$,
  l5e = class {
    constructor() {
      this.resultsToSearchCache = Object.create(null), this.scorerCache = Object.create(null);
    }
  },
  d$ = new class {
    getItemLabel(e) {
      return Zn(e.relativePath);
    }
    getItemDescription(e) {
      return Et(e.relativePath);
    }
    getItemPath(e) {
      return e.relativePath;
    }
  }();
function u$(e) {
  return {
    ...e,
    folderQueries: e.folderQueries && e.folderQueries.map(m5e),
    extraFileResources: e.extraFileResources && e.extraFileResources.map(n => A.revive(n))
  };
}
function m5e(e) {
  return Qr(e);
}
T(), T();
var c5e = _e("progressService"),
  nht = Object.freeze({
    total() {},
    worked() {},
    done() {}
  }),
  W9 = class {
    constructor(e) {
      this.callback = e;
    }
    get value() {
      return this._value;
    }
    report(e) {
      this._value = e, this.callback(this._value);
    }
  };
W9.None = Object.freeze({
  report() {}
});
var p$ = class extends pe {
  constructor(e, n) {
    super(), this.deferred = new Co(), n.withProgress(e, a => (this.reporter = a, this.lastStep && a.report(this.lastStep), this.deferred.p)), this._register(de(() => this.deferred.complete()));
  }
  report(e) {
    this.reporter ? this.reporter.report(e) : this.lastStep = e;
  }
};
p$ = J([L(1, c5e)], p$);
var d5e = _e("editorProgressService"),
  u5e = Object.freeze({
    total() {},
    worked() {},
    done() {}
  }),
  p5e = class extends pe {
    show(e, n) {
      return u5e;
    }
    showWhile(e, n) {
      return Promise.resolve();
    }
  };
$e(d5e, p5e, 1);
var _$ = class {
  constructor(e, n) {
    this.outputChannel = e, this.getNumThreads = n, this.inProgress = new Set(), process.once("exit", () => this.dispose());
  }
  async provideTextSearchResults(e, n, a, r) {
    const s = await this.getNumThreads(),
      o = new s$(this.outputChannel, s);
    return Promise.all(n.folderOptions.map(i => {
      const l = {
        folderOptions: i,
        numThreads: s,
        maxResults: n.maxResults,
        previewOptions: n.previewOptions,
        maxFileSize: n.maxFileSize,
        surroundingContext: n.surroundingContext
      };
      if (i.folder.scheme === ue.vscodeUserData) {
        const m = {
            ...l,
            folder: i.folder.with({
              scheme: ue.file
            })
          },
          d = new W9(u => a.report({
            ...u,
            uri: u.uri.with({
              scheme: i.folder.scheme
            })
          }));
        return this.withToken(r, u => o.provideTextSearchResultsWithRgOptions(e, m, d, u));
      } else return this.withToken(r, m => o.provideTextSearchResultsWithRgOptions(e, l, a, m));
    })).then(i => ({
      limitHit: i.some(m => !!m && m.limitHit)
    }));
  }
  async withToken(e, n) {
    const a = _5e(e);
    this.inProgress.add(a);
    const r = await n(a.token);
    return this.inProgress.delete(a), r;
  }
  dispose() {
    this.inProgress.forEach(e => e.cancel());
  }
};
function _5e(e) {
  const n = new on();
  return e.onCancellationRequested(() => n.cancel()), n;
}
var z1 = class extends k1 {
  constructor(e, n, a, r, s) {
    super(e, a, s), this.configurationService = r, this.rgPath = gr, this._pfs = Gh, this._internalFileSearchHandle = -1, this._internalFileSearchProvider = null, this._registeredEHSearchProvider = !1, this._disposables = new ke(), this.isDisposed = !1, this.isRemoteExtensionHost = !!(n.remote.isRemote && n.remote.authority), this.getNumThreads = this.getNumThreads.bind(this), this.getNumThreadsCached = this.getNumThreadsCached.bind(this), this.handleConfigurationChanged = this.handleConfigurationChanged.bind(this);
    const o = new w1("RipgrepSearchUD", this._logService);
    this._disposables.add(this.registerTextSearchProvider(ue.vscodeUserData, new _$(o, this.getNumThreadsCached))), n.remote.isRemote && n.remote.authority && this._registerEHSearchProviders(), r.getConfigProvider().then(i => {
      this.isDisposed || this._disposables.add(i.onDidChangeConfiguration(this.handleConfigurationChanged));
    });
  }
  handleConfigurationChanged(e) {
    e.affectsConfiguration("search") && (this._numThreadsPromise = void 0);
  }
  async getNumThreads() {
    return (await this.configurationService.getConfigProvider()).getConfiguration("search").get("ripgrep.maxThreads");
  }
  async getNumThreadsCached() {
    return this._numThreadsPromise || (this._numThreadsPromise = this.getNumThreads()), this._numThreadsPromise;
  }
  dispose() {
    this.isDisposed = !0, this._disposables.dispose();
  }
  $enableExtensionHostSearch() {
    this._registerEHSearchProviders();
  }
  _registerEHSearchProviders() {
    if (this._registeredEHSearchProvider) return;
    this._registeredEHSearchProvider = !0;
    const e = new w1("RipgrepSearchEH", this._logService);
    this._disposables.add(this.registerTextSearchProvider(ue.file, new _$(e, this.getNumThreadsCached))), this._disposables.add(this.registerInternalFileSearchProvider(ue.file, new i5e("fileSearchProvider", this.getNumThreadsCached)));
  }
  registerInternalFileSearchProvider(e, n) {
    const a = this._handlePool++;
    return this._internalFileSearchProvider = n, this._internalFileSearchHandle = a, this._proxy.$registerFileSearchProvider(a, this._transformScheme(e)), de(() => {
      this._internalFileSearchProvider = null, this._proxy.$unregisterProvider(a);
    });
  }
  $provideFileSearchResults(e, n, a, r) {
    const s = c9(a);
    if (e === this._internalFileSearchHandle) {
      const o = Date.now();
      return this.doInternalFileSearch(e, n, s, r).then(i => {
        const l = Date.now() - o;
        return this._logService.debug(`Ext host file search time: ${l}ms`), i;
      });
    }
    return super.$provideFileSearchResults(e, n, a, r);
  }
  async doInternalFileSearchWithCustomCallback(e, n, a) {
    const r = e._reason,
      s = typeof r == "string" && r.startsWith("cursorIgnoreCheck"),
      o = Date.now();
    let i;
    if (s) {
      const m = e.folderQueries.map(p => {
          const _ = p.disregardIgnoreFiles !== !1,
            g = !_ && p.disregardParentIgnoreFiles !== !1,
            v = p.disregardGlobalIgnoreFiles === !0,
            R = p.ignoreSymlinks !== !0;
          return {
            cwd: p.folder.fsPath,
            disregardIgnoreFiles: p.disregardIgnoreFiles,
            disregardParentIgnoreFiles: p.disregardParentIgnoreFiles,
            disregardGlobalIgnoreFiles: p.disregardGlobalIgnoreFiles,
            ignoreSymlinks: p.ignoreSymlinks,
            rgNoIgnore: _,
            rgNoIgnoreParent: g,
            rgNoIgnoreGlobal: v,
            rgFollow: R
          };
        }),
        d = m.map(p => p.cwd),
        u = e.includePattern ? Object.keys(e.includePattern) : [];
      this._logService.info("ExtHostSearch", `[cursorIgnore] internal fileSearch start reason=${r} roots=${d.length} include=${u.join(",") || "(none)"} maxResults=${e.maxResults ?? "(none)"} numThreads=${e.numThreads ?? "(default)"} folderQueries=${JSON.stringify(m)}`), i = setTimeout(() => {
        const p = Date.now() - o;
        this._logService.warn("ExtHostSearch", `[cursorIgnore] internal fileSearch still running after ${p}ms reason=${r} roots=${d.length}`);
      }, 3e4);
    }
    const l = m => {
      if (KMe(m) && (m = [m]), Array.isArray(m)) {
        a(m.map(d => A.file(d.path)));
        return;
      }
      if (m.message) {
        const d = e._reason;
        typeof d == "string" && d.startsWith("cursorIgnoreCheck") ? this._logService.info("ExtHostSearch", m.message) : this._logService.debug("ExtHostSearch", m.message);
      }
    };
    if (!this._internalFileSearchProvider) throw new Error("No internal file search handler");
    try {
      const m = e.numThreads ?? (await this.getNumThreadsCached()),
        d = await this._internalFileSearchProvider.doFileSearch(e, m, l, n);
      if (s) {
        const u = Date.now() - o,
          p = d.stats && "detailStats" in d.stats ? d.stats : void 0,
          _ = p?.detailStats,
          g = _ && "cmdTime" in _ ? _ : void 0,
          v = _ && "providerTime" in _ ? _ : void 0,
          R = g?.cmdTime ?? "(unknown)",
          E = g?.fileWalkTime ?? "(unknown)",
          S = v?.providerTime ?? "(unknown)";
        this._logService.info("ExtHostSearch", `[cursorIgnore] internal fileSearch done in ${u}ms limitHit=${d.limitHit ?? !1} failed=${d.failed ?? !1} resultCount=${p?.resultCount ?? "(unknown)"} cmdTime=${R} fileWalkTime=${E} providerTime=${S}`);
      }
      return d;
    } finally {
      i && clearTimeout(i);
    }
  }
  async doInternalFileSearch(e, n, a, r) {
    return this.doInternalFileSearchWithCustomCallback(a, r, s => {
      this._proxy.$handleFileMatch(e, n, s);
    });
  }
  $clearCache(e) {
    return this._internalFileSearchProvider?.clearCache(e), super.$clearCache(e);
  }
  createTextSearchManager(e, n) {
    return new m$(e, n, void 0, "textSearchProvider");
  }
};
z1 = J([L(0, ze), L(1, Ea), L(2, W_), L(3, er), L(4, en)], z1), z1.prototype.$runRipgrepRaw = async function (e, n) {
  const a = e.argsByRoot.map(async ([s, o]) => {
    const i = await r5e(o, s, n, {
        encoding: e.options?.encoding ?? "utf8",
        maxBufferBytes: e.options?.maxBufferBytes,
        timeoutMs: e.options?.timeoutMs,
        lineBudget: e.options?.lineBudget
      }),
      l = {
        stdout: i.stdout,
        stderr: i.stderr,
        exitCode: i.exitCode
      };
    return [s, l];
  });
  return {
    byRoot: await Promise.all(a)
  };
}, T(), T(), T();
async function T5e(e, n) {
  let a;
  try {
    return await Promise.race([e.then(() => !1), new Promise(r => {
      a = setTimeout(() => r(!0), n);
    })]);
  } finally {
    a !== void 0 && clearTimeout(a);
  }
}
var Y1 = class {
    constructor(e, n) {
      this.timeoutMs = e, this.queue = [], this.waiter = void 0, this.wakeWaiter = void 0, this._end = !1, this._overflowed = !1, this.e = void 0, this._maxQueueSize = n?.maxQueueSize, this._onOverflow = n?.onOverflow;
    }
    get size() {
      return this.queue.length;
    }
    push(e) {
      if (this._maxQueueSize !== void 0 && this.queue.length >= this._maxQueueSize) {
        if (!this._overflowed) {
          this._overflowed = !0;
          const n = this._onOverflow ? this._onOverflow(this.queue.length, this._maxQueueSize) : new Error(`AsyncIterPushable: queue overflow (size=${this.queue.length}, max=${this._maxQueueSize})`);
          this.error(n);
        }
        return;
      }
      this.queue.push(e), this.wake();
    }
    end() {
      this._end = !0, this.wake();
    }
    error(e) {
      this.e ??= e, this.wake();
    }
    wake() {
      const e = this.wakeWaiter;
      e !== void 0 && (this.waiter = void 0, this.wakeWaiter = void 0, e());
    }
    [Symbol.asyncIterator]() {
      return {
        next: () => this.e !== void 0 ? Promise.reject(this.e) : this.queue.length > 0 ? Promise.resolve({
          done: !1,
          value: this.queue.shift()
        }) : this._end ? Promise.resolve({
          done: !0,
          value: void 0
        }) : this.waitForNext()
      };
    }
    async waitForNext() {
      this.waiter === void 0 && (this.waiter = new Promise(a => {
        this.wakeWaiter = a;
      }));
      const e = this.waiter;
      let n = !1;
      if (this.timeoutMs === void 0 ? await e : n = await T5e(e, this.timeoutMs), this.e !== void 0) throw this.e;
      if (this.queue.length > 0) return {
        done: !1,
        value: this.queue.shift()
      };
      if (n || this._end) return this.waiter === e && (this.waiter = void 0, this.wakeWaiter = void 0), {
        done: !0,
        value: void 0
      };
      throw new Error("AsyncIterPushable: should not be here");
    }
  },
  g5e = class {
    constructor(e, n = {}) {
      this._task = e, this._counters = new Map(), this._queues = new Map(), this._burstThreshold = n.burstThreshold ?? 100, this._windowMs = n.windowMs ?? 1e3, this._now = n.now ?? Date.now;
    }
    queue(e, n) {
      let a = this._queues.get(e);
      if (!a) {
        if (!this._noteBurst(e)) return this._task(e, n);
        a = {
          inFlight: !1
        }, this._queues.set(e, a);
      }
      return this._enqueue(e, a, n);
    }
    _noteBurst(e) {
      let n = this._counters.get(e);
      return n || (n = new Sfe(this._windowMs, this._now), this._counters.set(e, n)), n.increment() < this._burstThreshold ? !1 : (this._counters.delete(e), !0);
    }
    _enqueue(e, n, a) {
      if (n.pending) return n.pending.args = a, n.pending.deferred.p;
      const r = new Co();
      return n.pending = {
        args: a,
        deferred: r
      }, this._flush(e, n), r.p;
    }
    _flush(e, n) {
      if (n.inFlight) return;
      const a = n.pending;
      if (!a) {
        this._queues.delete(e);
        return;
      }
      n.pending = void 0, n.inFlight = !0;
      let r;
      try {
        r = Promise.resolve(this._task(e, a.args));
      } catch (s) {
        r = Promise.reject(s);
      }
      r.then(s => {
        a.deferred.complete(s), n.inFlight = !1, this._flush(e, n);
      }, s => {
        a.deferred.error(s), n.inFlight = !1, this._flush(e, n);
      });
    }
  };
T();
function T$(e, n, a, r, s, o) {
  if (Array.isArray(e)) {
    let i = 0;
    for (const l of e) {
      const m = T$(l, n, a, r, s, o);
      if (m === 10) return m;
      m > i && (i = m);
    }
    return i;
  } else {
    if (typeof e == "string") return r ? e === "*" ? 5 : e === a ? 10 : 0 : 0;
    if (e) {
      const {
        language: i,
        pattern: l,
        scheme: m,
        hasAccessToAllModels: d,
        notebookType: u
      } = e;
      if (!r && !d) return 0;
      u && s && (n = s);
      let p = 0;
      if (m) if (m === n.scheme) p = 10;else if (m === "*") p = 5;else return 0;
      if (i) if (i === a) p = 10;else if (i === "*") p = Math.max(p, 5);else return 0;
      if (u) if (u === o) p = 10;else if (u === "*" && o !== void 0) p = Math.max(p, 5);else return 0;
      if (l) {
        let _;
        if (typeof l == "string" ? _ = l : _ = {
          ...l,
          base: ho(l.base)
        }, _ === n.fsPath || tm(_, n.fsPath)) p = 10;else return 0;
      }
      return p;
    } else return 0;
  }
}
function g$(e) {
  return typeof e == "string" ? !1 : Array.isArray(e) ? e.some(g$) : !!e.notebookType;
}
T();
var k$ = (e => (e[e.None = 0] = "None", e[e.Indent = 1] = "Indent", e[e.IndentOutdent = 2] = "IndentOutdent", e[e.Outdent = 3] = "Outdent", e))(k$ || {});
T();
function k5e(e) {
  const n = e?.trim();
  if (n) try {
    return new Intl.DateTimeFormat("en-US", {
      timeZone: n
    }).format(new Date(0)), n;
  } catch {
    return;
  }
}
var v$ = (e => (e.Upload = "upload", e.Syncing = "syncing", e))(v$ || {}),
  aht = {
    symbol: Symbol.for("cursor.agentStreamMetadata"),
    defaultValue: void 0
  },
  v5e = "x-client-key",
  h5e = "x-ghost-mode",
  f5e = "x-new-onboarding-completed",
  E5e = "x-session-id",
  R5e = "x-cursor-client-version",
  S5e = "x-cursor-client-commit";
function y5e(e) {
  if (e === !0) return "true";
  if (e === !1) return "false";
  if (e === void 0) return "implicit-false";
  {
    let n = e;
    return n = n, "true";
  }
}
function C5e(e) {
  let n = 165;
  for (let a = 0; a < e.length; a++) e[a] = (e[a] ^ n) + a % 256, n = e[a];
  return e;
}
function I5e({
  req: e,
  machineId: n,
  macMachineId: a,
  base64Fn: r,
  cursorVersion: s,
  cursorCommit: o,
  privacyMode: i,
  eligibleForSnippetLearning: l,
  backupRequestId: m,
  clientKey: d,
  sessionId: u,
  configVersion: p,
  isAnysphereUser: _,
  clientType: g,
  clientLayout: v,
  clientOs: R,
  clientArch: E,
  clientOsVersion: S,
  clientDeviceMemory: C,
  localCliMode: I
}) {
  try {
    const M = Math.floor(Date.now() / 1e6),
      N = new Uint8Array([M >> 40 & 255, M >> 32 & 255, M >> 24 & 255, M >> 16 & 255, M >> 8 & 255, M & 255]),
      U = C5e(N),
      B = r(U);
    e.header.set("x-cursor-checksum", a === void 0 ? `${B}${n}` : `${B}${n}/${a}`);
  } catch {}
  e.header.set(R5e, s), o !== void 0 && o.length > 0 && e.header.set(S5e, o), e.header.set("x-cursor-client-type", g ?? "ide"), v !== void 0 && e.header.set("x-cursor-client-layout", v), R !== void 0 && e.header.set("x-cursor-client-os", R), E !== void 0 && e.header.set("x-cursor-client-arch", E), S !== void 0 && e.header.set("x-cursor-client-os-version", S), C !== void 0 && /^\d{1,16}$/.test(C) && e.header.set("x-cursor-client-device-memory", C), e.header.set("x-cursor-client-device-type", "desktop"), I && e.header.set("local-client-mode", "true"), _ && e.header.set("x-cursor-canary", "true"), p !== void 0 && p !== "" && e.header.set("x-cursor-config-version", p), u !== void 0 && e.header.set(E5e, u), e.header.set(f5e, l && i === !1 ? "true" : "false"), e.header.set(h5e, y5e(i)), d !== void 0 && e.header.set(v5e, d);
  try {
    const M = k5e(Intl.DateTimeFormat().resolvedOptions().timeZone);
    M !== void 0 && e.header.set("x-cursor-timezone", M);
  } catch {}
  try {
    m && (e.header.has("x-request-id") || e.header.set("x-request-id", m), e.header.has("x-amzn-trace-id") || e.header.set("x-amzn-trace-id", `Root=${m}`));
  } catch {}
}
var h$ = (e => (e.FREE = "free", e.PRO = "pro", e.PRO_PLUS = "pro_plus", e.ENTERPRISE = "enterprise", e.FREE_TRIAL = "free_trial", e.ULTRA = "ultra", e.PRO_STUDENT = "pro_student", e.EXPRESS = "express", e.PREMIUM = "premium", e.PLUS = "plus", e.SUPER = "super", e.UNIFIED_ULTRA = "unified_ultra", e))(h$ || {}),
  tht = new Set(Object.values(h$)),
  A5e = ".cursor/worktrees",
  rht = `${A5e}/**`;
T();
var Pm;
try {
  const e = await Promise.resolve().then(() => (_o(), O3));
  Pm = {
    createContext: e.createContext,
    createSpan: e.createSpan
  };
} catch (e) {
  console.debug("@anysphere/context unavailable \u2014 tracing will be disabled:", e);
}
function N5e() {
  return !ua().enabled || !Pm;
}
var bm = {
    end() {},
    spanContext() {},
    setAttribute() {},
    setError() {},
    startSpan() {
      return bm;
    },
    [Symbol.dispose]() {}
  },
  M5e = class z_e {
    constructor(n, a) {
      this._ended = !1, this._span = n, this._ctx = a;
    }
    end() {
      this._ended || (this._span.end(), this._ended = !0);
    }
    spanContext() {
      try {
        const n = this._span.spanContext();
        return {
          traceId: n.traceId,
          spanId: n.spanId,
          traceFlags: n.traceFlags
        };
      } catch {
        return;
      }
    }
    setAttribute(n, a) {
      this._span.setAttribute(n, a === void 0 ? "undefined" : a);
    }
    setError(n) {
      let a = "internal_error";
      n instanceof Error ? (a = n.message || a, this._span.setAttribute("error.stack", n.stack ?? ""), this._span.setAttribute("error.type", n.name ?? n.constructor?.name ?? "Error")) : typeof n == "string" ? a = n : n != null && (a = String(n)), this._span.setAttribute("error.message", a), this._span.setStatus({
        code: uT.ERROR,
        message: a
      });
    }
    startSpan(n) {
      try {
        if (!Pm) return bm;
        const a = Pm.createSpan(this._ctx.withName(n));
        return new z_e(a.span, a.ctx);
      } catch {
        return bm;
      }
    }
    [Symbol.dispose]() {
      this.end();
    }
  };
function f$(e) {
  if (N5e() || Math.random() >= Lke(e)) return bm;
  try {
    if (!Pm) return bm;
    const n = Pm.createContext().withName(e),
      a = Pm.createSpan(n);
    return new M5e(a.span, a.ctx);
  } catch {
    return bm;
  }
}
function E$(e, n) {
  return $H(f$(e), n);
}
function O5e(e) {
  return function (n, a, r) {
    const s = r.value,
      o = e ?? a;
    return r.value = function (...i) {
      return E$(o, () => s.apply(this, i));
    }, r;
  };
}
function P5e(e) {
  return KH(e?.spanContext?.());
}
T();
var sht = _e("editSessionIdentityService"),
  R$ = (e => (e[e.Complete = 100] = "Complete", e[e.Partial = 50] = "Partial", e[e.None = 0] = "None", e))(R$ || {});
T();
var oht = h(5976, null, "launch.json"),
  iht = new ve("debugType", void 0, {
    type: "string",
    description: h(5977, null)
  }),
  lht = new ve("debugConfigurationType", void 0, {
    type: "string",
    description: h(5978, null)
  }),
  mht = new ve("debugState", "inactive", {
    type: "string",
    description: h(5979, null)
  }),
  cht = new ve("debugRecordingState", !1, {
    type: "string",
    description: h(5980, null)
  }),
  b5e = "debugUx",
  dht = new ve(b5e, "default", {
    type: "string",
    description: h(5981, null)
  }),
  uht = new ve("hasDebugged", !1, {
    type: "boolean",
    description: h(5982, null)
  }),
  pht = new ve("inDebugMode", !1, {
    type: "boolean",
    description: h(5983, null)
  }),
  _ht = new ve("inDebugRepl", !1, {
    type: "boolean",
    description: h(5984, null)
  }),
  Tht = new ve("breakpointWidgetVisible", !1, {
    type: "boolean",
    description: h(5985, null)
  }),
  ght = new ve("inBreakpointWidget", !1, {
    type: "boolean",
    description: h(5986, null)
  }),
  kht = new ve("breakpointsFocused", !0, {
    type: "boolean",
    description: h(5987, null)
  }),
  vht = new ve("watchExpressionsFocused", !0, {
    type: "boolean",
    description: h(5988, null)
  }),
  hht = new ve("watchExpressionsExist", !1, {
    type: "boolean",
    description: h(5989, null)
  }),
  fht = new ve("variablesFocused", !0, {
    type: "boolean",
    description: h(5990, null)
  }),
  Eht = new ve("expressionSelected", !1, {
    type: "boolean",
    description: h(5991, null)
  }),
  Rht = new ve("breakpointInputFocused", !1, {
    type: "boolean",
    description: h(5992, null)
  }),
  Sht = new ve("callStackItemType", void 0, {
    type: "string",
    description: h(5993, null)
  }),
  yht = new ve("callStackSessionIsAttach", !1, {
    type: "boolean",
    description: h(5994, null)
  }),
  Cht = new ve("callStackItemStopped", !1, {
    type: "boolean",
    description: h(5995, null)
  }),
  Iht = new ve("callStackSessionHasOneThread", !1, {
    type: "boolean",
    description: h(5996, null)
  }),
  Aht = new ve("callStackFocused", !0, {
    type: "boolean",
    description: h(5997, null)
  }),
  Nht = new ve("watchItemType", void 0, {
    type: "string",
    description: h(5998, null)
  }),
  Mht = new ve("canViewMemory", void 0, {
    type: "boolean",
    description: h(5999, null)
  }),
  Oht = new ve("breakpointItemType", void 0, {
    type: "string",
    description: h(6e3, null)
  }),
  Pht = new ve("breakpointItemBytes", void 0, {
    type: "boolean",
    description: h(6001, null)
  }),
  bht = new ve("breakpointHasModes", !1, {
    type: "boolean",
    description: h(6002, null)
  }),
  Dht = new ve("breakpointSupportsCondition", !1, {
    type: "boolean",
    description: h(6003, null)
  }),
  Uht = new ve("loadedScriptsSupported", !1, {
    type: "boolean",
    description: h(6004, null)
  }),
  wht = new ve("loadedScriptsItemType", void 0, {
    type: "string",
    description: h(6005, null)
  }),
  Lht = new ve("focusedSessionIsAttach", !1, {
    type: "boolean",
    description: h(6006, null)
  }),
  Ght = new ve("focusedSessionIsNoDebug", !1, {
    type: "boolean",
    description: h(6007, null)
  }),
  xht = new ve("stepBackSupported", !1, {
    type: "boolean",
    description: h(6008, null)
  }),
  Bht = new ve("restartFrameSupported", !1, {
    type: "boolean",
    description: h(6009, null)
  }),
  Fht = new ve("stackFrameSupportsRestart", !1, {
    type: "boolean",
    description: h(6010, null)
  }),
  qht = new ve("jumpToCursorSupported", !1, {
    type: "boolean",
    description: h(6011, null)
  }),
  Hht = new ve("stepIntoTargetsSupported", !1, {
    type: "boolean",
    description: h(6012, null)
  }),
  Vht = new ve("breakpointsExist", !1, {
    type: "boolean",
    description: h(6013, null)
  }),
  Wht = new ve("debuggersAvailable", !1, {
    type: "boolean",
    description: h(6014, null)
  }),
  Kht = new ve("debugExtensionAvailable", !0, {
    type: "boolean",
    description: h(6015, null)
  }),
  $ht = new ve("debugProtocolVariableMenuContext", void 0, {
    type: "string",
    description: h(6016, null)
  }),
  zht = new ve("debugSetVariableSupported", !1, {
    type: "boolean",
    description: h(6017, null)
  }),
  Yht = new ve("debugSetDataBreakpointAddressSupported", !1, {
    type: "boolean",
    description: h(6018, null)
  }),
  jht = new ve("debugSetExpressionSupported", !1, {
    type: "boolean",
    description: h(6019, null)
  }),
  Xht = new ve("breakWhenValueChangesSupported", !1, {
    type: "boolean",
    description: h(6020, null)
  }),
  Jht = new ve("breakWhenValueIsAccessedSupported", !1, {
    type: "boolean",
    description: h(6021, null)
  }),
  Qht = new ve("breakWhenValueIsReadSupported", !1, {
    type: "boolean",
    description: h(6022, null)
  }),
  Zht = new ve("terminateDebuggeeSupported", !1, {
    type: "boolean",
    description: h(6023, null)
  }),
  eft = new ve("suspendDebuggeeSupported", !1, {
    type: "boolean",
    description: h(6024, null)
  }),
  nft = new ve("variableEvaluateNamePresent", !1, {
    type: "boolean",
    description: h(6025, null)
  }),
  aft = new ve("variableIsReadonly", !1, {
    type: "boolean",
    description: h(6026, null)
  }),
  tft = new ve("variableValue", !1, {
    type: "string",
    description: h(6027, null)
  }),
  rft = new ve("variableType", !1, {
    type: "string",
    description: h(6028, null)
  }),
  sft = new ve("variableInterfaces", !1, {
    type: "array",
    description: h(6029, null)
  }),
  oft = new ve("variableName", !1, {
    type: "string",
    description: h(6030, null)
  }),
  ift = new ve("variableLanguage", !1, {
    type: "string",
    description: h(6031, null)
  }),
  lft = new ve("variableExtensionId", !1, {
    type: "string",
    description: h(6032, null)
  }),
  mft = new ve("exceptionWidgetVisible", !1, {
    type: "boolean",
    description: h(6033, null)
  }),
  cft = new ve("multiSessionRepl", !1, {
    type: "boolean",
    description: h(6034, null)
  }),
  dft = new ve("multiSessionDebug", !1, {
    type: "boolean",
    description: h(6035, null)
  }),
  uft = new ve("disassembleRequestSupported", !1, {
    type: "boolean",
    description: h(6036, null)
  }),
  pft = new ve("disassemblyViewFocus", !1, {
    type: "boolean",
    description: h(6037, null)
  }),
  _ft = new ve("languageSupportsDisassembleRequest", !1, {
    type: "boolean",
    description: h(6038, null)
  }),
  Tft = new ve("focusedStackFrameHasInstructionReference", !1, {
    type: "boolean",
    description: h(6039, null)
  }),
  gft = {
    enum: ["neverOpen", "openOnSessionStart", "openOnFirstSessionStart"],
    default: "openOnFirstSessionStart",
    description: h(6041, null)
  },
  K9 = (e => (e[e.Initial = 1] = "Initial", e[e.Dynamic = 2] = "Dynamic", e))(K9 || {}),
  kft = _e("debugService"),
  S$;
(e => {
  e.deserialize = n => n, e.serialize = n => n;
})(S$ || (S$ = {}));
var y$;
(e => {
  e.deserialize = n => ({
    id: n.id,
    name: n.name,
    iconPath: n.iconPath && {
      light: A.revive(n.iconPath.light),
      dark: A.revive(n.iconPath.dark)
    },
    iconClass: n.iconClass,
    visualization: n.visualization
  }), e.serialize = n => n;
})(y$ || (y$ = {})), T(), T();
var D5e = (e, n) => ({
  registerCodeAnalyticsListener: a => n.registerCodeAnalyticsListener(a)
});
T();
var U5e = (e, n) => ({
  registerServer: a => n.registerMCPServer(a, e.identifier.value),
  unregisterServer: a => n.unregisterMCPServer(a, e.identifier.value)
});
T();
var w5e = (e, n) => {
    const a = e.identifier.value;
    return {
      addPlugin: r => n.addExtensionPlugin({
        path: r.path,
        extensionId: a
      }),
      removePlugin: r => n.removeExtensionPlugin({
        path: r.path,
        extensionId: a
      })
    };
  },
  L5e = (e, n) => ({
    mcp: U5e(e, n),
    plugins: w5e(e, n),
    __EXPERIMENTAL__codeAnalytics: D5e(e, n)
  });
T();
var G5e = class {
  constructor(e) {
    this._relatedInformationProviders = new Map(), this._nextHandle = 0, this._proxy = e.getProxy(Te.MainThreadAiRelatedInformation);
  }
  async $provideAiRelatedInformation(e, n, a) {
    if (this._relatedInformationProviders.size === 0) throw new Error("No related information providers registered");
    const r = this._relatedInformationProviders.get(e);
    if (!r) throw new Error("related information provider not found");
    return (await r.provideRelatedInformation(n, a)) ?? [];
  }
  getRelatedInformation(e, n, a) {
    return this._proxy.$getAiRelatedInformation(n, a);
  }
  registerRelatedInformationProvider(e, n, a) {
    const r = this._nextHandle;
    return this._nextHandle++, this._relatedInformationProviders.set(r, a), this._proxy.$registerAiRelatedInformationProvider(r, n), new Xe(() => {
      this._proxy.$unregisterAiRelatedInformationProvider(r), this._relatedInformationProviders.delete(r);
    });
  }
};
T(), T();
function C$(e) {
  for (let n = 0, a = e.length; n < a; n += 4) {
    const r = e[n + 0],
      s = e[n + 1],
      o = e[n + 2],
      i = e[n + 3];
    e[n + 0] = i, e[n + 1] = o, e[n + 2] = s, e[n + 3] = r;
  }
}
function x5e(e) {
  const n = new Uint8Array(e.buffer, e.byteOffset, e.length * 4);
  return K3() || C$(n), $.wrap(n);
}