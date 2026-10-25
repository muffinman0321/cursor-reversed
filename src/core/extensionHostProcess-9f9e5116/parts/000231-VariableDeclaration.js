var Kit = class x2 {
    static _createLink(n, a, r, s, o) {
      let i = o - 1;
      do {
        const l = a.charCodeAt(i);
        if (n.get(l) !== 2) break;
        i--;
      } while (i > s);
      if (s > 0) {
        const l = a.charCodeAt(s - 1),
          m = a.charCodeAt(i);
        (l === te.OpenParen && m === te.CloseParen || l === te.OpenSquareBracket && m === te.CloseSquareBracket || l === te.OpenCurlyBrace && m === te.CloseCurlyBrace) && i--;
      }
      return {
        range: {
          startLineNumber: r,
          startColumn: s + 1,
          endLineNumber: r,
          endColumn: i + 2
        },
        url: a.substring(s, i + 1)
      };
    }
    static computeLinks(n, a = Vit()) {
      const r = Wit(),
        s = [];
      for (let o = 1, i = n.getLineCount(); o <= i; o++) {
        const l = n.getLineContent(o),
          m = l.length;
        let d = 0,
          u = 0,
          p = 0,
          _ = 1,
          g = !1,
          v = !1,
          R = !1,
          E = !1;
        for (; d < m;) {
          let S = !1;
          const C = l.charCodeAt(d);
          if (_ === 13) {
            let I;
            switch (C) {
              case te.OpenParen:
                g = !0, I = 0;
                break;
              case te.CloseParen:
                I = g ? 0 : 1;
                break;
              case te.OpenSquareBracket:
                R = !0, v = !0, I = 0;
                break;
              case te.CloseSquareBracket:
                R = !1, I = v ? 0 : 1;
                break;
              case te.OpenCurlyBrace:
                E = !0, I = 0;
                break;
              case te.CloseCurlyBrace:
                I = E ? 0 : 1;
                break;
              case te.SingleQuote:
              case te.DoubleQuote:
              case te.BackTick:
                p === C ? I = 1 : p === te.SingleQuote || p === te.DoubleQuote || p === te.BackTick ? I = 0 : I = 1;
                break;
              case te.Asterisk:
                I = p === te.Asterisk ? 1 : 0;
                break;
              case te.Pipe:
                I = p === te.Pipe ? 1 : 0;
                break;
              case te.Space:
                I = R ? 0 : 1;
                break;
              default:
                I = r.get(C);
            }
            I === 1 && (s.push(x2._createLink(r, l, o, u, d)), S = !0);
          } else if (_ === 12) {
            let I;
            C === te.OpenSquareBracket ? (v = !0, I = 0) : I = r.get(C), I === 1 ? S = !0 : _ = 13;
          } else _ = a.nextState(_, C), _ === 0 && (S = !0);
          S && (_ = 1, g = !1, v = !1, E = !1, u = d + 1, p = C), d++;
        }
        _ === 13 && s.push(x2._createLink(r, l, o, u, m));
      }
      return s;
    }
  },
  $it = class {
    constructor() {
      this._schemes = [];
    }
    add(e) {
      this._stateMachine = void 0, this._schemes.push(e);
    }
    delete(e) {
      const n = this._schemes.indexOf(e);
      n >= 0 && (this._schemes.splice(n, 1), this._stateMachine = void 0);
    }
    _initStateMachine() {
      if (!this._stateMachine) {
        const e = this._schemes.sort(),
          n = [];
        let a,
          r,
          s = 14,
          o = 14;
        for (const i of e) {
          let l = a ? Jve(a, i) : 0;
          for (l === 0 ? r = 1 : r = o; l < i.length; l++) l + 1 === i.length ? (s = o, o = 9) : o += 1, n.push([r, i.toUpperCase().charCodeAt(l), o]), n.push([r, i.toLowerCase().charCodeAt(l), o]), r = o;
          a = i, o = s;
        }
        n.push([9, te.Colon, 10]), n.push([10, te.Slash, 12]), this._stateMachine = new Hce(n);
      }
    }
    provideDocumentLinks(e) {
      this._initStateMachine();
      const n = [],
        a = Kit.computeLinks({
          getLineContent(r) {
            return e.lineAt(r - 1).text;
          },
          getLineCount() {
            return e.lineCount;
          }
        }, this._stateMachine);
      for (const r of a) {
        const s = Tm.to(r);
        s.target && n.push(s);
      }
      return n;
    }
  },
  zit = class B2 extends pe {
    constructor(n, a) {
      super(), this._extHostLanguageFeatures = a, this._linkProvider = new $it(), this._fsProvider = new Map(), this._registeredSchemes = new Set(), this._watches = new Er(), this._linkProviderRegistration = this._register(new va()), this._handlePool = 0, this._proxy = n.getProxy(Te.MainThreadFileSystem);
    }
    dispose() {
      this._watches.dispose(), super.dispose();
    }
    registerFileSystemProvider(n, a, r, s = {}) {
      if (B2._validateFileSystemProvider(r), this._registeredSchemes.has(a)) throw new Error(`a provider for the scheme '${a}' is already registered`);
      this._linkProviderRegistration.value || (this._linkProviderRegistration.value = this._extHostLanguageFeatures.registerDocumentLinkProvider(n, "*", this._linkProvider));
      const o = this._handlePool++;
      this._linkProvider.add(a), this._registeredSchemes.add(a), this._fsProvider.set(o, r);
      let i = nm.FileReadWrite;
      s.isCaseSensitive && (i += nm.PathCaseSensitive), s.isReadonly && (i += nm.Readonly), typeof r.copy == "function" && (i += nm.FileFolderCopy), typeof r.open == "function" && typeof r.close == "function" && typeof r.read == "function" && typeof r.write == "function" && (Q(n, "fsChunks"), i += nm.FileOpenReadWriteClose);
      let l;
      s.isReadonly && Oi(s.isReadonly) && s.isReadonly.value !== "" && (l = {
        value: s.isReadonly.value,
        isTrusted: s.isReadonly.isTrusted,
        supportThemeIcons: s.isReadonly.supportThemeIcons,
        supportHtml: s.isReadonly.supportHtml,
        baseUri: s.isReadonly.baseUri,
        uris: s.isReadonly.uris
      }), this._proxy.$registerFileSystemProvider(o, a, i, l).catch(d => {
        console.error(`FAILED to register filesystem provider of ${n.identifier.value}-extension for the scheme ${a}`), console.error(d);
      });
      const m = r.onDidChangeFile(d => {
        const u = [];
        for (const p of d) {
          const {
            uri: _,
            type: g
          } = p;
          if (_.scheme !== a) continue;
          let v;
          switch (g) {
            case M_.Changed:
              v = wf.UPDATED;
              break;
            case M_.Created:
              v = wf.ADDED;
              break;
            case M_.Deleted:
              v = wf.DELETED;
              break;
            default:
              throw new Error("Unknown FileChangeType");
          }
          u.push({
            resource: _,
            type: v
          });
        }
        this._proxy.$onFileSystemChange(o, u);
      });
      return de(() => {
        m.dispose(), this._linkProvider.delete(a), this._registeredSchemes.delete(a), this._fsProvider.delete(o), this._proxy.$unregisterProvider(o);
      });
    }
    static _validateFileSystemProvider(n) {
      if (!n) throw new Error("MISSING provider");
      if (typeof n.watch != "function") throw new Error("Provider does NOT implement watch");
      if (typeof n.stat != "function") throw new Error("Provider does NOT implement stat");
      if (typeof n.readDirectory != "function") throw new Error("Provider does NOT implement readDirectory");
      if (typeof n.createDirectory != "function") throw new Error("Provider does NOT implement createDirectory");
      if (typeof n.readFile != "function") throw new Error("Provider does NOT implement readFile");
      if (typeof n.writeFile != "function") throw new Error("Provider does NOT implement writeFile");
      if (typeof n.delete != "function") throw new Error("Provider does NOT implement delete");
      if (typeof n.rename != "function") throw new Error("Provider does NOT implement rename");
    }
    static _asIStat(n) {
      const {
        type: a,
        ctime: r,
        mtime: s,
        size: o,
        permissions: i
      } = n;
      return {
        type: a,
        ctime: r,
        mtime: s,
        size: o,
        permissions: i
      };
    }
    $stat(n, a) {
      return Promise.resolve(this._getFsProvider(n).stat(A.revive(a))).then(r => B2._asIStat(r));
    }
    $readdir(n, a) {
      return Promise.resolve(this._getFsProvider(n).readDirectory(A.revive(a)));
    }
    $readFile(n, a) {
      return Promise.resolve(this._getFsProvider(n).readFile(A.revive(a))).then(r => $.wrap(r));
    }
    $writeFile(n, a, r, s) {
      return Promise.resolve(this._getFsProvider(n).writeFile(A.revive(a), r.buffer, s));
    }
    $delete(n, a, r) {
      return Promise.resolve(this._getFsProvider(n).delete(A.revive(a), r));
    }
    $rename(n, a, r, s) {
      return Promise.resolve(this._getFsProvider(n).rename(A.revive(a), A.revive(r), s));
    }
    $copy(n, a, r, s) {
      const o = this._getFsProvider(n);
      if (!o.copy) throw new Error('FileSystemProvider does not implement "copy"');
      return Promise.resolve(o.copy(A.revive(a), A.revive(r), s));
    }
    $mkdir(n, a) {
      return Promise.resolve(this._getFsProvider(n).createDirectory(A.revive(a)));
    }
    $watch(n, a, r, s) {
      const o = this._getFsProvider(n).watch(A.revive(r), s);
      this._watches.set(a, o);
    }
    $unwatch(n, a) {
      this._watches.deleteAndDispose(a);
    }
    $open(n, a, r) {
      const s = this._getFsProvider(n);
      if (!s.open) throw new Error('FileSystemProvider does not implement "open"');
      return Promise.resolve(s.open(A.revive(a), r));
    }
    $close(n, a) {
      const r = this._getFsProvider(n);
      if (!r.close) throw new Error('FileSystemProvider does not implement "close"');
      return Promise.resolve(r.close(a));
    }
    $read(n, a, r, s) {
      const o = this._getFsProvider(n);
      if (!o.read) throw new Error('FileSystemProvider does not implement "read"');
      const i = $.alloc(s);
      return Promise.resolve(o.read(a, r, i.buffer, 0, s)).then(l => i.slice(0, l));
    }
    $write(n, a, r, s) {
      const o = this._getFsProvider(n);
      if (!o.write) throw new Error('FileSystemProvider does not implement "write"');
      return Promise.resolve(o.write(a, r, s.buffer, 0, s.byteLength));
    }
    _getFsProvider(n) {
      const a = this._fsProvider.get(n);
      if (!a) {
        const r = new Error();
        throw r.name = "ENOPRO", r.message = "no provider", r;
      }
      return a;
    }
  };
T(), T();
function Vce(e) {
  return typeof e.correlationId == "number";
}
function Yit(e) {
  return e.recursive === !0;
}
var Wce = class Z_e extends pe {
  constructor(n, a, r, s) {
    super(), this.onFileChanges = n, this.onLogMessage = a, this.verboseLogging = r, this.options = s, this.watcherDisposables = this._register(new va()), this.requests = void 0, this.restartCounter = 0;
  }
  init() {
    const n = new ke();
    this.watcherDisposables.value = n, this.watcher = this.createWatcher(n), this.watcher.setVerboseLogging(this.verboseLogging), n.add(this.watcher.onDidChangeFile(a => this.onFileChanges(a))), n.add(this.watcher.onDidLogMessage(a => this.onLogMessage(a))), n.add(this.watcher.onDidError(a => this.onError(a.error, a.request)));
  }
  onError(n, a) {
    this._store.isDisposed || (this.canRestart(n, a) ? this.restartCounter < Z_e.MAX_RESTARTS && this.requests ? (this.error(`restarting watcher after unexpected error: ${n}`), this.restart(this.requests)) : this.error(`gave up attempting to restart watcher after unexpected error: ${n}`) : this.error(n));
  }
  canRestart(n, a) {
    return !(!this.options.restartOnError || a || n.indexOf("No space left on device") !== -1 || n.indexOf("EMFILE") !== -1);
  }
  restart(n) {
    this.restartCounter++, this.init(), this.watch(n);
  }
  async watch(n) {
    this.requests = n, await this.watcher?.watch(n);
  }
  async setVerboseLogging(n) {
    this.verboseLogging = n, await this.watcher?.setVerboseLogging(n);
  }
  error(n) {
    this.onLogMessage({
      type: "error",
      message: `[File Watcher (${this.options.type})] ${n}`
    });
  }
  trace(n) {
    this.onLogMessage({
      type: "trace",
      message: `[File Watcher (${this.options.type})] ${n}`
    });
  }
  dispose() {
    return this.watcher = void 0, super.dispose();
  }
};
Wce.MAX_RESTARTS = 5;
var Kce = Wce,
  jit = class extends Kce {
    constructor(e, n, a) {
      super(e, n, a, {
        type: "node.js",
        restartOnError: !1
      });
    }
  },
  Xit = class extends Kce {
    constructor(e, n, a) {
      super(e, n, a, {
        type: "universal",
        restartOnError: !0
      });
    }
  };
function $ce(e) {
  return e.map(n => ({
    type: n.type,
    resource: A.revive(n.resource),
    cId: n.cId
  }));
}
function Jit(e) {
  const n = new Qit();
  for (const a of e) n.processEvent(a);
  return n.coalesce();
}
function zce(e, n) {
  return typeof n == "string" && !n.startsWith(am) && !Sr(n) ? {
    base: e,
    pattern: n
  } : n;
}
function Yce(e, n) {
  const a = [];
  for (const r of n) a.push(dr(zce(e, r)));
  return a;
}
var Qit = class {
  constructor() {
    this.coalesced = new Set(), this.mapPathToChange = new Map();
  }
  toKey(e) {
    return oa ? e.resource.fsPath : e.resource.fsPath.toLowerCase();
  }
  processEvent(e) {
    const n = this.mapPathToChange.get(this.toKey(e));
    let a = !1;
    if (n) {
      const r = n.type,
        s = e.type;
      n.resource.fsPath !== e.resource.fsPath && (e.type === 2 || e.type === 1) ? a = !0 : r === 1 && s === 2 ? (this.mapPathToChange.delete(this.toKey(e)), this.coalesced.delete(n)) : r === 2 && s === 1 ? n.type = 0 : r === 1 && s === 0 || (n.type = s);
    } else a = !0;
    a && (this.coalesced.add(e), this.mapPathToChange.set(this.toKey(e), e));
  }
  coalesce() {
    const e = [],
      n = [];
    return Array.from(this.coalesced).filter(a => a.type !== 2 ? (e.push(a), !1) : !0).sort((a, r) => a.resource.fsPath.length - r.resource.fsPath.length).filter(a => n.some(r => WIe(a.resource.fsPath, r, !oa)) ? !1 : (n.push(a.resource.fsPath), !0)).concat(e);
  }
};
function Zit(e, n) {
  if (typeof n == "number") switch (e.type) {
    case 1:
      return (n & 4) === 0;
    case 2:
      return (n & 8) === 0;
    case 0:
      return (n & 2) === 0;
  }
  return !1;
}
function elt(e) {
  if (typeof e == "number") {
    const n = [];
    return e & 4 && n.push("Added"), e & 8 && n.push("Deleted"), e & 2 && n.push("Updated"), n.length === 0 ? "<all>" : `[${n.join(", ")}]`;
  }
  return "<none>";
}
T();
var yG = class {
  constructor() {
    this.watchers = [], this.children = new Map();
  }
};
function lI(e, n) {
  const a = e.replace(/\\/g, "/");
  return n ? a.toLowerCase() : a;
}
function jce(e) {
  return e.split("/").filter(n => n.length > 0);
}
function nlt(e) {
  return e.replace(/\/+$/g, "");
}
function alt(e, n) {
  if (n.length === 0) return e.replace(/^\/+/, "");
  if (e.length === n.length) return "";
  let a = n.length;
  for (; e.charAt(a) === "/";) a++;
  return e.slice(a);
}
var tlt = class {
    constructor() {
      this._relativeRootCaseSensitive = new yG(), this._relativeRootCaseInsensitive = new yG(), this._stringWatchers = [];
    }
    registerRelative(e, n, a, r) {
      const s = nlt(e),
        o = {
          ...a,
          normalizedBasePath: s,
          matchAll: n === "**",
          matchRelative: dr(n, {
            ignoreCase: !1
          }),
          useLowerCasePaths: r
        };
      let l = r ? this._relativeRootCaseInsensitive : this._relativeRootCaseSensitive;
      for (const m of jce(s)) {
        let d = l.children.get(m);
        d || (d = new yG(), l.children.set(m, d)), l = d;
      }
      return l.watchers.push(o), {
        dispose: () => {
          const m = l.watchers.indexOf(o);
          m >= 0 && l.watchers.splice(m, 1);
        }
      };
    }
    registerString(e, n, a) {
      const r = {
        ...n,
        matchPath: dr(e, {
          ignoreCase: !1
        }),
        useLowerCasePaths: a
      };
      return this._stringWatchers.push(r), {
        dispose: () => {
          const s = this._stringWatchers.indexOf(r);
          s >= 0 && this._stringWatchers.splice(s, 1);
        }
      };
    }
    dispatch(e) {
      const n = e.session;
      this._dispatchBatch(n, e.created, "added", a => a.ignoreCreateEvents, (a, r) => a.onDidCreate.fire(r)), this._dispatchBatch(n, e.changed, "updated", a => a.ignoreChangeEvents, (a, r) => a.onDidChange.fire(r)), this._dispatchBatch(n, e.deleted, "deleted", a => a.ignoreDeleteEvents, (a, r) => a.onDidDelete.fire(r));
    }
    _dispatchBatch(e, n, a, r, s) {
      const o = new Map(),
        i = new Map(),
        l = new Map(),
        m = new Map();
      for (const d of n) {
        for (const u of this._findRelativeCandidates(d)) {
          if (r(u) || !this._acceptsSession(e, u.session)) continue;
          const p = lI(d.uri.fsPath, u.useLowerCasePaths);
          this._matchesRelative(u, p) ? (s(u, d.uri), o.set(u, (o.get(u) ?? 0) + 1), u.recordRecording(u.watcherId, !0)) : (i.set(u, (i.get(u) ?? 0) + 1), u.recordRecording(u.watcherId, !1));
        }
        for (const u of this._stringWatchers) {
          if (r(u) || !this._acceptsSession(e, u.session)) continue;
          const p = u.useLowerCasePaths ? d.lowerCaseFsPath : d.uri.fsPath;
          (!u.excludeOutOfWorkspaceEvents || !!u.getWorkspaceFolder(d.uri)) && u.matchPath(p) ? (s(u, d.uri), l.set(u, (l.get(u) ?? 0) + 1), u.recordRecording(u.watcherId, !0)) : (m.set(u, (m.get(u) ?? 0) + 1), u.recordRecording(u.watcherId, !1));
        }
      }
      this._flushMetrics(o, i, a), this._flushMetrics(l, m, a);
    }
    _flushMetrics(e, n, a) {
      for (const [r, s] of e) r.recordMetric(r.extensionBucket, a, "consumed", s);
      for (const [r, s] of n) r.recordMetric(r.extensionBucket, a, "filtered", s);
    }
    _acceptsSession(e, n) {
      return typeof e != "number" || e === n;
    }
    _findRelativeCandidates(e) {
      const n = [];
      return this._collectRelativeCandidates(this._relativeRootCaseSensitive, lI(e.uri.fsPath, !1), n), this._collectRelativeCandidates(this._relativeRootCaseInsensitive, lI(e.uri.fsPath, !0), n), n;
    }
    _collectRelativeCandidates(e, n, a) {
      let r = e;
      a.push(...r.watchers);
      for (const s of jce(n)) {
        const o = r.children.get(s);
        if (!o) break;
        r = o, a.push(...r.watchers);
      }
    }
    _matchesRelative(e, n) {
      return e.matchAll ? !0 : e.matchRelative(alt(n, e.normalizedBasePath));
    }
  },
  rlt = "file_watcher_metrics",
  slt = "file_watcher_metrics_config",
  olt = "third_party",
  Xce = 3e4,
  ilt = 100,
  Jce = 100;
function llt(e) {
  return e.isBuiltin || e.isUserBuiltin ? e.identifier.value.toLowerCase() : olt;
}
function mlt(e, n, a) {
  return `${e}|${n}|${a}`;
}
function clt(e, n) {
  if (e.observed += 1, e.samples.length < Jce) {
    e.samples.push(n);
    return;
  }
  const a = Math.floor(Math.random() * e.observed);
  a < Jce && (e.samples[a] = n);
}
function dlt(e) {
  const n = e?.flush_delay_ms;
  return typeof n == "number" && Number.isFinite(n) && n > 0 ? n : Xce;
}
var CG = !1,
  Yg = new Map(),
  ult = 0,
  plt = class {
    constructor(e, n, a, r, s, o, i, l, m, d) {
      this._recordWatcherMetric = m, this._flushWatcherMetrics = d, this.session = Math.random(), this._watcherId = ++ult, this._onDidCreate = new w(), this._onDidChange = new w(), this._onDidDelete = new w(), this._config = 0, this._extensionBucket = llt(s), l.ignoreCreateEvents && (this._config += 1), l.ignoreChangeEvents && (this._config += 2), l.ignoreDeleteEvents && (this._config += 4), Yg.set(this._watcherId, {
        extensionId: s.identifier.value,
        pattern: i,
        createdAt: Date.now(),
        eventsConsumed: 0,
        eventsFiltered: 0
      });
      const u = typeof i == "string" ? !((a.getCapabilities(ue.file) ?? 0) & 1024) : a.extUri.ignorePathCasing(A.revive(i.baseUri));
      let p = i;
      u && (p = typeof i == "string" ? i.toLowerCase() : {
        base: i.base.toLowerCase(),
        pattern: i.pattern.toLowerCase()
      });
      const _ = typeof i == "string",
        g = {
          watcherId: this._watcherId,
          session: this.session,
          extensionBucket: this._extensionBucket,
          ignoreCreateEvents: !!l.ignoreCreateEvents,
          ignoreChangeEvents: !!l.ignoreChangeEvents,
          ignoreDeleteEvents: !!l.ignoreDeleteEvents,
          excludeOutOfWorkspaceEvents: _,
          onDidCreate: this._onDidCreate,
          onDidChange: this._onDidChange,
          onDidDelete: this._onDidDelete,
          recordMetric: (R, E, S, C) => this._recordMetric(E, S, C),
          recordRecording: (R, E) => {
            if (!CG) return;
            const S = Yg.get(R);
            S && (E ? S.eventsConsumed++ : S.eventsFiltered++);
          },
          getWorkspaceFolder: R => r.getWorkspaceFolder(R)
        },
        v = typeof i == "string" ? o.registerString(typeof p == "string" ? p : p.pattern, g, u) : o.registerRelative(lI(typeof p == "string" ? p : p.base, u), typeof p == "string" ? p : p.pattern, g, u);
      this._disposable = Xe.from(this.ensureWatching(e, r, n, s, i, l, !1), this._onDidCreate, this._onDidChange, this._onDidDelete, v);
    }
    get ignoreCreateEvents() {
      return !!(this._config & 1);
    }
    get ignoreChangeEvents() {
      return !!(this._config & 2);
    }
    get ignoreDeleteEvents() {
      return !!(this._config & 4);
    }
    _recordMetric(e, n, a) {
      a !== 0 && this._recordWatcherMetric(this._extensionBucket, e, n, a);
    }
    ensureWatching(e, n, a, r, s, o, i) {
      const l = Xe.from();
      if (typeof s == "string" || o.ignoreChangeEvents && o.ignoreCreateEvents && o.ignoreDeleteEvents) return l;
      const m = e.getProxy(Te.MainThreadFileSystemEventService);
      let d = !1;
      (s.pattern.includes(am) || s.pattern.includes(nO)) && (d = !0);
      const u = [...(o.excludes ?? [])];
      let p, _;
      if (i) (o.ignoreChangeEvents || o.ignoreCreateEvents || o.ignoreDeleteEvents) && (_ = 14, o.ignoreChangeEvents && (_ &= -3), o.ignoreCreateEvents && (_ &= -5), o.ignoreDeleteEvents && (_ &= -9));else if (d) {
        const g = n.getWorkspaceFolder(A.revive(s.baseUri)),
          v = a.getConfiguration("files", g).get("watcherExclude");
        if (v) for (const R in v) R && v[R] === !0 && u.push(R);
      } else if (!d) {
        const g = n.getWorkspaceFolder(A.revive(s.baseUri));
        if (g) {
          const v = a.getConfiguration("files", g).get("watcherExclude");
          if (v) {
            for (const R in v) if (R && v[R] === !0) {
              const E = `${Ri(R, "/")}/${am}`;
              p || (p = []), p.push(zce(g.uri.fsPath, E));
            }
          }
          if (!p || p.length === 0) return l;
        }
      }
      return m.$watch(r.identifier.value, this.session, s.baseUri, {
        recursive: d,
        excludes: u,
        includes: p,
        filter: _
      }, !!i), Xe.from({
        dispose: () => m.$unwatch(this.session)
      });
    }
    dispose() {
      this._flushWatcherMetrics(), Yg.delete(this._watcherId), this._disposable.dispose();
    }
    get onDidCreate() {
      return this._onDidCreate.event;
    }
    get onDidChange() {
      return this._onDidChange.event;
    }
    get onDidDelete() {
      return this._onDidDelete.event;
    }
  },
  _lt = class eA {
    constructor(n) {
      this._events = n, this._created = new nt(() => this._events.created.map(eA._revive)), this._changed = new nt(() => this._events.changed.map(eA._revive)), this._deleted = new nt(() => this._events.deleted.map(eA._revive)), this.session = this._events.session;
    }
    get created() {
      return this._created.value;
    }
    get changed() {
      return this._changed.value;
    }
    get deleted() {
      return this._deleted.value;
    }
    static _revive(n) {
      const a = A.revive(n);
      return {
        uri: a,
        lowerCaseFsPath: a.fsPath.toLowerCase()
      };
    }
  },
  Tlt = class {
    constructor(e, n, a, r, s) {
      this._mainContext = e, this._logService = n, this._extHostDocumentsAndEditors = a, this._fileSystemInfo = r, this._fileWatcherRouter = new tlt(), this._watcherMetricCounts = new Map(), this._watcherMetricFlushDelayMs = Xce, this._fileWatcherMetricsEnabled = !1, this._pendingDispatchMs = 0, this._pendingDispatchDurations = {
        samples: [],
        observed: 0
      }, this._onDidRenameFile = new w(), this._onDidCreateFile = new w(), this._onDidDeleteFile = new w(), this._onWillRenameFile = new gh(), this._onWillCreateFile = new gh(), this._onWillDeleteFile = new gh(), this.onDidRenameFile = this._onDidRenameFile.event, this.onDidCreateFile = this._onDidCreateFile.event, this.onDidDeleteFile = this._onDidDeleteFile.event, this._mainThreadFileSystemEventService = this._mainContext.getProxy(Te.MainThreadFileSystemEventService), s.checkFeatureGate(rlt, {
        disableExposureLog: !0
      }).then(o => {
        this._fileWatcherMetricsEnabled = o;
      }, () => {}), s.getDynamicConfigValue(slt, {
        disableExposureLog: !0
      }).then(o => {
        this._watcherMetricFlushDelayMs = dlt(o);
      }, () => {});
    }
    createFileSystemWatcher(e, n, a, r, s) {
      return new plt(this._mainContext, n, this._fileSystemInfo, e, a, this._fileWatcherRouter, Jt.from(r), s, (o, i, l, m) => {
        this._recordWatcherEventMetric(o, i, l, m);
      }, () => {
        this._flushWatcherEventMetrics();
      });
    }
    $onFileEvent(e) {
      const n = this._fileWatcherMetricsEnabled,
        a = n ? Date.now() : 0,
        r = new _lt(e);
      this._fileWatcherRouter.dispatch(r), n && this._recordExtHostDispatch(Date.now() - a);
    }
    _recordExtHostDispatch(e) {
      this._fileWatcherMetricsEnabled && (this._pendingDispatchMs += e, clt(this._pendingDispatchDurations, e), this._scheduleWatcherEventMetricFlush());
    }
    _recordWatcherEventMetric(e, n, a, r) {
      if (!this._fileWatcherMetricsEnabled || r === 0) return;
      const s = mlt(e, n, a),
        o = this._watcherMetricCounts.get(s);
      if (o ? o.value += r : this._watcherMetricCounts.set(s, {
        extensionBucket: e,
        eventType: n,
        outcome: a,
        value: r
      }), this._watcherMetricCounts.size >= ilt) {
        this._flushWatcherEventMetrics();
        return;
      }
      this._scheduleWatcherEventMetricFlush();
    }
    _scheduleWatcherEventMetricFlush() {
      this._watcherMetricFlushHandle === void 0 && (this._watcherMetricFlushHandle = setTimeout(() => {
        this._watcherMetricFlushHandle = void 0, this._flushWatcherEventMetrics();
      }, this._watcherMetricFlushDelayMs));
    }
    _flushWatcherEventMetrics() {
      if (this._watcherMetricFlushHandle !== void 0 && (clearTimeout(this._watcherMetricFlushHandle), this._watcherMetricFlushHandle = void 0), this._watcherMetricCounts.size > 0) {
        const e = Array.from(this._watcherMetricCounts.values());
        this._watcherMetricCounts.clear(), this._mainThreadFileSystemEventService.$reportWatcherEventMetrics(e);
      }
      if (this._pendingDispatchDurations.observed > 0) {
        const e = [{
          dispatchMs: this._pendingDispatchMs,
          dispatchBatches: this._pendingDispatchDurations.observed,
          dispatchDurationSamplesMs: this._pendingDispatchDurations.samples
        }];
        this._pendingDispatchMs = 0, this._pendingDispatchDurations.samples = [], this._pendingDispatchDurations.observed = 0, this._mainThreadFileSystemEventService.$reportWatcherDispatchMetrics(e);
      }
    }
    $onDidRunFileOperation(e, n) {
      switch (e) {
        case 2:
          this._onDidRenameFile.fire(Object.freeze({
            files: n.map(a => ({
              oldUri: A.revive(a.source),
              newUri: A.revive(a.target)
            }))
          }));
          break;
        case 1:
          this._onDidDeleteFile.fire(Object.freeze({
            files: n.map(a => A.revive(a.target))
          }));
          break;
        case 0:
        case 3:
          this._onDidCreateFile.fire(Object.freeze({
            files: n.map(a => A.revive(a.target))
          }));
          break;
        default:
      }
    }
    getOnWillRenameFileEvent(e) {
      return this._createWillExecuteEvent(e, this._onWillRenameFile);
    }
    getOnWillCreateFileEvent(e) {
      return this._createWillExecuteEvent(e, this._onWillCreateFile);
    }
    getOnWillDeleteFileEvent(e) {
      return this._createWillExecuteEvent(e, this._onWillDeleteFile);
    }
    _createWillExecuteEvent(e, n) {
      return (a, r, s) => {
        const o = function (l) {
          a.call(r, l);
        };
        return o.extension = e, n.event(o, void 0, s);
      };
    }
    async $onWillRunFileOperation(e, n, a, r) {
      switch (e) {
        case 2:
          return await this._fireWillEvent(this._onWillRenameFile, {
            files: n.map(s => ({
              oldUri: A.revive(s.source),
              newUri: A.revive(s.target)
            }))
          }, a, r);
        case 1:
          return await this._fireWillEvent(this._onWillDeleteFile, {
            files: n.map(s => A.revive(s.target))
          }, a, r);
        case 0:
        case 3:
          return await this._fireWillEvent(this._onWillCreateFile, {
            files: n.map(s => A.revive(s.target))
          }, a, r);
      }
    }
    $startWatcherRecording() {
      CG = !0;
      for (const [, e] of Yg) e.eventsConsumed = 0, e.eventsFiltered = 0;
      this._logService.info("[FSWatcher] Started watcher recording");
    }
    $stopWatcherRecording() {
      CG = !1;
      const e = [];
      for (const [n, a] of Yg) {
        const r = typeof a.pattern == "string" ? a.pattern : `${a.pattern.baseUri?.path}:${a.pattern.pattern}`;
        e.push({
          watcherId: n,
          extensionId: a.extensionId,
          pattern: r,
          createdAt: a.createdAt,
          eventsConsumed: a.eventsConsumed,
          eventsFiltered: a.eventsFiltered
        });
      }
      return this._logService.info(`[FSWatcher] Stopped watcher recording, collected stats for ${e.length} watchers`), Promise.resolve(e);
    }
    async _fireWillEvent(e, n, a, r) {
      const s = new Set(),
        o = [];
      if (await e.fireAsync(n, r, async (l, m) => {
        const d = Date.now(),
          u = await Promise.resolve(l);
        u instanceof sm && (o.push([m.extension, u]), s.add(m.extension.displayName ?? m.extension.identifier.value)), Date.now() - d > a && this._logService.warn("SLOW file-participant", m.extension.identifier);
      }), r.isCancellationRequested || o.length === 0) return;
      const i = {
        edits: []
      };
      for (const [, l] of o) {
        const {
          edits: m
        } = Xt.from(l, {
          getTextDocumentVersion: d => this._extHostDocumentsAndEditors.getDocument(d)?.version,
          getNotebookDocumentVersion: () => {}
        });
        i.edits = i.edits.concat(m);
      }
      return {
        edit: i,
        extensionNames: Array.from(s)
      };
    }
  };
T();
var glt = class {
  constructor(e, n, a, r, s) {
    this._extHostNotebooks = n, this._textDocumentsAndEditors = a, this._commands = r;
    const o = new Fe("interactive.open", "_interactive.open", "Open interactive window and return notebook editor and input URI", [new le("showOptions", "Show Options", i => !0, i => i), new le("resource", "Interactive resource Uri", i => !0, i => i), new le("controllerId", "Notebook controller Id", i => !0, i => i), new le("title", "Interactive editor title", i => !0, i => i)], new Ge("Notebook and input URI", i => {
      if (s.debug("[ExtHostInteractive] open iw with notebook editor id", i.notebookEditorId), i.notebookEditorId !== void 0) {
        const l = this._extHostNotebooks.getEditorById(i.notebookEditorId);
        return s.debug("[ExtHostInteractive] notebook editor found", l.id), {
          notebookUri: A.revive(i.notebookUri),
          inputUri: A.revive(i.inputUri),
          notebookEditor: l.apiEditor
        };
      }
      return s.debug("[ExtHostInteractive] notebook editor not found, uris for the interactive document", i.notebookUri, i.inputUri), {
        notebookUri: A.revive(i.notebookUri),
        inputUri: A.revive(i.inputUri)
      };
    }));
    this._commands.registerApiCommand(o);
  }
  $willAddInteractiveDocument(e, n, a, r) {
    this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
      addedDocuments: [{
        EOL: n,
        lines: [""],
        languageId: a,
        uri: e,
        isDirty: !1,
        versionId: 1,
        encoding: "utf8"
      }]
    });
  }
  $willRemoveInteractiveDocument(e, n) {
    this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
      removedDocuments: [e]
    });
  }
};
T();
var klt = class {
  constructor(e) {
    this._handlePool = 0, this._proxy = e.getProxy(Te.MainThreadLabelService);
  }
  $registerResourceLabelFormatter(e) {
    const n = this._handlePool++;
    return this._proxy.$registerResourceLabelFormatter(n, e), de(() => {
      this._proxy.$unregisterResourceLabelFormatter(n);
    });
  }
};
T(), T();