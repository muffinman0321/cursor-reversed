var _isRecordingWatchers = !1,
  _activeWatchers = new Map(),
  _watcherIdCounter = 0,
  FileSystemWatcher = class {
    constructor(e, a, n, t, s, r, o, i, l, m) {
      this._recordWatcherMetric = l, this._flushWatcherMetrics = m, this.session = Math.random(), this._watcherId = ++_watcherIdCounter, this._onDidCreate = new Emitter(), this._onDidChange = new Emitter(), this._onDidDelete = new Emitter(), this._config = 0, this._extensionBucket = getWatcherMetricExtensionBucket(s), i.ignoreCreateEvents && (this._config += 1), i.ignoreChangeEvents && (this._config += 2), i.ignoreDeleteEvents && (this._config += 4), _activeWatchers.set(this._watcherId, {
        extensionId: s.identifier.value,
        pattern: o,
        createdAt: Date.now(),
        eventsConsumed: 0,
        eventsFiltered: 0
      });
      const d = typeof o == "string" ? !((n.getCapabilities(Schemas.file) ?? 0) & 1024) : n.extUri.ignorePathCasing(URI.revive(o.baseUri));
      let c = o;
      d && (c = typeof o == "string" ? o.toLowerCase() : {
        base: o.base.toLowerCase(),
        pattern: o.pattern.toLowerCase()
      });
      const u = typeof o == "string",
        _ = {
          watcherId: this._watcherId,
          session: this.session,
          extensionBucket: this._extensionBucket,
          ignoreCreateEvents: !!i.ignoreCreateEvents,
          ignoreChangeEvents: !!i.ignoreChangeEvents,
          ignoreDeleteEvents: !!i.ignoreDeleteEvents,
          excludeOutOfWorkspaceEvents: u,
          onDidCreate: this._onDidCreate,
          onDidChange: this._onDidChange,
          onDidDelete: this._onDidDelete,
          recordMetric: (v, g, h, S) => this._recordMetric(g, h, S),
          recordRecording: (v, g) => {
            if (!_isRecordingWatchers) return;
            const h = _activeWatchers.get(v);
            h && (g ? h.eventsConsumed++ : h.eventsFiltered++);
          },
          getWorkspaceFolder: v => t.getWorkspaceFolder(v)
        },
        T = typeof o == "string" ? r.registerString(typeof c == "string" ? c : c.pattern, _, d) : r.registerRelative(normalizeWatcherPath(typeof c == "string" ? c : c.base, d), typeof c == "string" ? c : c.pattern, _, d);
      this._disposable = Disposable2.from(this.ensureWatching(e, t, a, s, o, i, !1), this._onDidCreate, this._onDidChange, this._onDidDelete, T);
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
    _recordMetric(e, a, n) {
      n !== 0 && this._recordWatcherMetric(this._extensionBucket, e, a, n);
    }
    ensureWatching(e, a, n, t, s, r, o) {
      const i = Disposable2.from();
      if (typeof s == "string" || r.ignoreChangeEvents && r.ignoreCreateEvents && r.ignoreDeleteEvents) return i;
      const l = e.getProxy(MainContext.MainThreadFileSystemEventService);
      let m = !1;
      (s.pattern.includes(GLOBSTAR) || s.pattern.includes(GLOB_SPLIT)) && (m = !0);
      const d = [...(r.excludes ?? [])];
      let c, u;
      if (o) (r.ignoreChangeEvents || r.ignoreCreateEvents || r.ignoreDeleteEvents) && (u = 14, r.ignoreChangeEvents && (u &= -3), r.ignoreCreateEvents && (u &= -5), r.ignoreDeleteEvents && (u &= -9));else if (m) {
        const _ = a.getWorkspaceFolder(URI.revive(s.baseUri)),
          T = n.getConfiguration("files", _).get("watcherExclude");
        if (T) for (const v in T) v && T[v] === !0 && d.push(v);
      } else if (!m) {
        const _ = a.getWorkspaceFolder(URI.revive(s.baseUri));
        if (_) {
          const T = n.getConfiguration("files", _).get("watcherExclude");
          if (T) {
            for (const v in T) if (v && T[v] === !0) {
              const g = `${rtrim(v, "/")}/${GLOBSTAR}`;
              c || (c = []), c.push(normalizeWatcherPattern(_.uri.fsPath, g));
            }
          }
          if (!c || c.length === 0) return i;
        }
      }
      return l.$watch(t.identifier.value, this.session, s.baseUri, {
        recursive: m,
        excludes: d,
        includes: c,
        filter: u
      }, !!o), Disposable2.from({
        dispose: () => l.$unwatch(this.session)
      });
    }
    dispose() {
      this._flushWatcherMetrics(), _activeWatchers.delete(this._watcherId), this._disposable.dispose();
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
  LazyRevivedFileSystemEvents = class qn {
    constructor(a) {
      this._events = a, this._created = new Lazy(() => this._events.created.map(qn._revive)), this._changed = new Lazy(() => this._events.changed.map(qn._revive)), this._deleted = new Lazy(() => this._events.deleted.map(qn._revive)), this.session = this._events.session;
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
    static _revive(a) {
      const n = URI.revive(a);
      return {
        uri: n,
        lowerCaseFsPath: n.fsPath.toLowerCase()
      };
    }
  },
  ExtHostFileSystemEventService = class {
    constructor(e, a, n, t, s) {
      this._mainContext = e, this._logService = a, this._extHostDocumentsAndEditors = n, this._fileSystemInfo = t, this._fileWatcherRouter = new ExtHostFileWatcherRouter(), this._watcherMetricCounts = new Map(), this._watcherMetricFlushDelayMs = DEFAULT_FILE_WATCHER_METRIC_FLUSH_DELAY_MS, this._fileWatcherMetricsEnabled = !1, this._pendingDispatchMs = 0, this._pendingDispatchDurations = {
        samples: [],
        observed: 0
      }, this._onDidRenameFile = new Emitter(), this._onDidCreateFile = new Emitter(), this._onDidDeleteFile = new Emitter(), this._onWillRenameFile = new AsyncEmitter(), this._onWillCreateFile = new AsyncEmitter(), this._onWillDeleteFile = new AsyncEmitter(), this.onDidRenameFile = this._onDidRenameFile.event, this.onDidCreateFile = this._onDidCreateFile.event, this.onDidDeleteFile = this._onDidDeleteFile.event, this._mainThreadFileSystemEventService = this._mainContext.getProxy(MainContext.MainThreadFileSystemEventService), s.checkFeatureGate(FILE_WATCHER_METRICS_FLAG, {
        disableExposureLog: !0
      }).then(r => {
        this._fileWatcherMetricsEnabled = r;
      }, () => {}), s.getDynamicConfigValue(FILE_WATCHER_METRICS_CONFIG, {
        disableExposureLog: !0
      }).then(r => {
        this._watcherMetricFlushDelayMs = getWatcherMetricFlushDelayMs(r);
      }, () => {});
    }
    createFileSystemWatcher(e, a, n, t, s) {
      return new FileSystemWatcher(this._mainContext, a, this._fileSystemInfo, e, n, this._fileWatcherRouter, GlobPattern.from(t), s, (r, o, i, l) => {
        this._recordWatcherEventMetric(r, o, i, l);
      }, () => {
        this._flushWatcherEventMetrics();
      });
    }
    $onFileEvent(e) {
      const a = this._fileWatcherMetricsEnabled,
        n = a ? Date.now() : 0,
        t = new LazyRevivedFileSystemEvents(e);
      this._fileWatcherRouter.dispatch(t), a && this._recordExtHostDispatch(Date.now() - n);
    }
    _recordExtHostDispatch(e) {
      this._fileWatcherMetricsEnabled && (this._pendingDispatchMs += e, reservoirSampleDispatchDuration(this._pendingDispatchDurations, e), this._scheduleWatcherEventMetricFlush());
    }
    _recordWatcherEventMetric(e, a, n, t) {
      if (!this._fileWatcherMetricsEnabled || t === 0) return;
      const s = getWatcherMetricKey(e, a, n),
        r = this._watcherMetricCounts.get(s);
      if (r ? r.value += t : this._watcherMetricCounts.set(s, {
        extensionBucket: e,
        eventType: a,
        outcome: n,
        value: t
      }), this._watcherMetricCounts.size >= FILE_WATCHER_METRIC_MAX_PENDING_KEYS) {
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
    $onDidRunFileOperation(e, a) {
      switch (e) {
        case 2:
          this._onDidRenameFile.fire(Object.freeze({
            files: a.map(n => ({
              oldUri: URI.revive(n.source),
              newUri: URI.revive(n.target)
            }))
          }));
          break;
        case 1:
          this._onDidDeleteFile.fire(Object.freeze({
            files: a.map(n => URI.revive(n.target))
          }));
          break;
        case 0:
        case 3:
          this._onDidCreateFile.fire(Object.freeze({
            files: a.map(n => URI.revive(n.target))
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
    _createWillExecuteEvent(e, a) {
      return (n, t, s) => {
        const r = function (i) {
          n.call(t, i);
        };
        return r.extension = e, a.event(r, void 0, s);
      };
    }
    async $onWillRunFileOperation(e, a, n, t) {
      switch (e) {
        case 2:
          return await this._fireWillEvent(this._onWillRenameFile, {
            files: a.map(s => ({
              oldUri: URI.revive(s.source),
              newUri: URI.revive(s.target)
            }))
          }, n, t);
        case 1:
          return await this._fireWillEvent(this._onWillDeleteFile, {
            files: a.map(s => URI.revive(s.target))
          }, n, t);
        case 0:
        case 3:
          return await this._fireWillEvent(this._onWillCreateFile, {
            files: a.map(s => URI.revive(s.target))
          }, n, t);
      }
    }
    $startWatcherRecording() {
      _isRecordingWatchers = !0;
      for (const [, e] of _activeWatchers) e.eventsConsumed = 0, e.eventsFiltered = 0;
      this._logService.info("[FSWatcher] Started watcher recording");
    }
    $stopWatcherRecording() {
      _isRecordingWatchers = !1;
      const e = [];
      for (const [a, n] of _activeWatchers) {
        const t = typeof n.pattern == "string" ? n.pattern : `${n.pattern.baseUri?.path}:${n.pattern.pattern}`;
        e.push({
          watcherId: a,
          extensionId: n.extensionId,
          pattern: t,
          createdAt: n.createdAt,
          eventsConsumed: n.eventsConsumed,
          eventsFiltered: n.eventsFiltered
        });
      }
      return this._logService.info(`[FSWatcher] Stopped watcher recording, collected stats for ${e.length} watchers`), Promise.resolve(e);
    }
    async _fireWillEvent(e, a, n, t) {
      const s = new Set(),
        r = [];
      if (await e.fireAsync(a, t, async (i, l) => {
        const m = Date.now(),
          d = await Promise.resolve(i);
        d instanceof WorkspaceEdit && (r.push([l.extension, d]), s.add(l.extension.displayName ?? l.extension.identifier.value)), Date.now() - m > n && this._logService.warn("SLOW file-participant", l.extension.identifier);
      }), t.isCancellationRequested || r.length === 0) return;
      const o = {
        edits: []
      };
      for (const [, i] of r) {
        const {
          edits: l
        } = WorkspaceEdit2.from(i, {
          getTextDocumentVersion: m => this._extHostDocumentsAndEditors.getDocument(m)?.version,
          getNotebookDocumentVersion: () => {}
        });
        o.edits = o.edits.concat(l);
      }
      return {
        edit: o,
        extensionNames: Array.from(s)
      };
    }
  },
  ExtHostInteractive = class {
    constructor(e, a, n, t, s) {
      this._extHostNotebooks = a, this._textDocumentsAndEditors = n, this._commands = t;
      const r = new ApiCommand("interactive.open", "_interactive.open", "Open interactive window and return notebook editor and input URI", [new ApiCommandArgument("showOptions", "Show Options", o => !0, o => o), new ApiCommandArgument("resource", "Interactive resource Uri", o => !0, o => o), new ApiCommandArgument("controllerId", "Notebook controller Id", o => !0, o => o), new ApiCommandArgument("title", "Interactive editor title", o => !0, o => o)], new ApiCommandResult("Notebook and input URI", o => {
        if (s.debug("[ExtHostInteractive] open iw with notebook editor id", o.notebookEditorId), o.notebookEditorId !== void 0) {
          const i = this._extHostNotebooks.getEditorById(o.notebookEditorId);
          return s.debug("[ExtHostInteractive] notebook editor found", i.id), {
            notebookUri: URI.revive(o.notebookUri),
            inputUri: URI.revive(o.inputUri),
            notebookEditor: i.apiEditor
          };
        }
        return s.debug("[ExtHostInteractive] notebook editor not found, uris for the interactive document", o.notebookUri, o.inputUri), {
          notebookUri: URI.revive(o.notebookUri),
          inputUri: URI.revive(o.inputUri)
        };
      }));
      this._commands.registerApiCommand(r);
    }
    $willAddInteractiveDocument(e, a, n, t) {
      this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
        addedDocuments: [{
          EOL: a,
          lines: [""],
          languageId: n,
          uri: e,
          isDirty: !1,
          versionId: 1,
          encoding: "utf8"
        }]
      });
    }
    $willRemoveInteractiveDocument(e, a) {
      this._textDocumentsAndEditors.acceptDocumentsAndEditorsDelta({
        removedDocuments: [e]
      });
    }
  },
  ExtHostLabelService = class {
    constructor(e) {
      this._handlePool = 0, this._proxy = e.getProxy(MainContext.MainThreadLabelService);
    }
    $registerResourceLabelFormatter(e) {
      const a = this._handlePool++;
      return this._proxy.$registerResourceLabelFormatter(a, e), toDisposable(() => {
        this._proxy.$unregisterResourceLabelFormatter(a);
      });
    }
  },
  Selection3 = class ye extends Range {
    constructor(a, n, t, s) {
      super(a, n, t, s), this.selectionStartLineNumber = a, this.selectionStartColumn = n, this.positionLineNumber = t, this.positionColumn = s;
    }
    toString() {
      return "[" + this.selectionStartLineNumber + "," + this.selectionStartColumn + " -> " + this.positionLineNumber + "," + this.positionColumn + "]";
    }
    equalsSelection(a) {
      return ye.selectionsEqual(this, a);
    }
    static selectionsEqual(a, n) {
      return a.selectionStartLineNumber === n.selectionStartLineNumber && a.selectionStartColumn === n.selectionStartColumn && a.positionLineNumber === n.positionLineNumber && a.positionColumn === n.positionColumn;
    }
    getDirection() {
      return this.selectionStartLineNumber === this.startLineNumber && this.selectionStartColumn === this.startColumn ? 0 : 1;
    }
    setEndPosition(a, n) {
      return this.getDirection() === 0 ? new ye(this.startLineNumber, this.startColumn, a, n) : new ye(a, n, this.startLineNumber, this.startColumn);
    }
    getPosition() {
      return new Position(this.positionLineNumber, this.positionColumn);
    }
    getSelectionStart() {
      return new Position(this.selectionStartLineNumber, this.selectionStartColumn);
    }
    setStartPosition(a, n) {
      return this.getDirection() === 0 ? new ye(a, n, this.endLineNumber, this.endColumn) : new ye(this.endLineNumber, this.endColumn, a, n);
    }
    static fromPositions(a, n = a) {
      return new ye(a.lineNumber, a.column, n.lineNumber, n.column);
    }
    static fromRange(a, n) {
      return n === 0 ? new ye(a.startLineNumber, a.startColumn, a.endLineNumber, a.endColumn) : new ye(a.endLineNumber, a.endColumn, a.startLineNumber, a.startColumn);
    }
    static liftSelection(a) {
      return new ye(a.selectionStartLineNumber, a.selectionStartColumn, a.positionLineNumber, a.positionColumn);
    }
    static selectionsArrEqual(a, n) {
      if (a && !n || !a && n) return !1;
      if (!a && !n) return !0;
      if (a.length !== n.length) return !1;
      for (let t = 0, s = a.length; t < s; t++) if (!this.selectionsEqual(a[t], n[t])) return !1;
      return !0;
    }
    static isISelection(a) {
      return a && typeof a.selectionStartLineNumber == "number" && typeof a.selectionStartColumn == "number" && typeof a.positionLineNumber == "number" && typeof a.positionColumn == "number";
    }
    static createWithDirection(a, n, t, s, r) {
      return r === 0 ? new ye(a, n, t, s) : new ye(t, s, a, n);
    }
  },
  __knownSymbol2 = (e, a) => (a = Symbol[e]) ? a : Symbol.for("Symbol." + e),
  __typeError3 = e => {
    throw TypeError(e);
  },
  __using2 = (e, a, n) => {
    if (a != null) {
      typeof a != "object" && typeof a != "function" && __typeError3("Object expected");
      var t, s;
      n && (t = a[__knownSymbol2("asyncDispose")]), t === void 0 && (t = a[__knownSymbol2("dispose")], n && (s = t)), typeof t != "function" && __typeError3("Object not disposable"), s && (t = function () {
        try {
          s.call(this);
        } catch (r) {
          return Promise.reject(r);
        }
      }), e.push([n, t, a]);
    } else n && e.push([n]);
    return a;
  },
  __callDispose2 = (e, a, n) => {
    var t = typeof SuppressedError == "function" ? SuppressedError : function (o, i, l, m) {
        return m = Error(l), m.name = "SuppressedError", m.error = o, m.suppressed = i, m;
      },
      s = o => a = n ? new t(o, a, "An error was suppressed during disposal") : (n = !0, o),
      r = o => {
        for (; o = e.pop();) try {
          var i = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(i).then(r, l => (s(l), r()));
        } catch (l) {
          s(l);
        }
        if (n) throw a;
      };
    return r();
  },
  DocumentSymbolAdapter = class Ns {
    constructor(a, n) {
      this._documents = a, this._provider = n;
    }
    async provideDocumentSymbols(a, n) {
      const t = this._documents.getDocument(a),
        s = await this._provider.provideDocumentSymbols(t, n);
      if (!isFalsyOrEmpty(s)) return s[0] instanceof DocumentSymbol ? s.map(DocumentSymbol2.from) : Ns._asDocumentSymbolTree(s);
    }
    static _asDocumentSymbolTree(a) {
      a = a.slice(0).sort((s, r) => {
        let o = s.location.range.start.compareTo(r.location.range.start);
        return o === 0 && (o = r.location.range.end.compareTo(s.location.range.end)), o;
      });
      const n = [],
        t = [];
      for (const s of a) {
        const r = {
          name: s.name || "!!MISSING: name!!",
          kind: SymbolKind3.from(s.kind),
          tags: s.tags?.map(SymbolTag3.from) || [],
          detail: "",
          containerName: s.containerName,
          range: Range3.from(s.location.range),
          selectionRange: Range3.from(s.location.range),
          children: []
        };
        for (;;) {
          if (t.length === 0) {
            t.push(r), n.push(r);
            break;
          }
          const o = t[t.length - 1];
          if (Range.containsRange(o.range, r.range) && !Range.equalsRange(o.range, r.range)) {
            o.children?.push(r), t.push(r);
            break;
          }
          t.pop();
        }
      }
      return n;
    }
  },
  CodeLensAdapter = class {
    constructor(e, a, n, t, s, r) {
      this._documents = e, this._commands = a, this._provider = n, this._extension = t, this._extTelemetry = s, this._logService = r, this._cache = new Cache2("CodeLens"), this._disposables = new Map();
    }
    async provideCodeLenses(e, a) {
      const n = this._documents.getDocument(e),
        t = await this._provider.provideCodeLenses(n, a);
      if (!t || a.isCancellationRequested) return;
      const s = this._cache.add(t),
        r = new DisposableStore();
      this._disposables.set(s, r);
      const o = {
        cacheId: s,
        lenses: []
      };
      for (let i = 0; i < t.length; i++) {
        if (!Range2.isRange(t[i].range)) {
          console.warn("INVALID code lens, range is not defined", this._extension.identifier.value);
          continue;
        }
        o.lenses.push({
          cacheId: [s, i],
          range: Range3.from(t[i].range),
          command: this._commands.toInternal(t[i].command, r)
        });
      }
      return o;
    }
    async resolveCodeLens(e, a) {
      const n = e.cacheId && this._cache.get(...e.cacheId);
      if (!n) return;
      let t;
      if (typeof this._provider.resolveCodeLens != "function" || n.isResolved ? t = n : t = await this._provider.resolveCodeLens(n, a), t || (t = n), a.isCancellationRequested) return;
      const s = e.cacheId && this._disposables.get(e.cacheId[0]);
      if (s) {
        if (!t.command) {
          const r = new Error("INVALID code lens resolved, lacks command: " + this._extension.identifier.value);
          this._extTelemetry.onExtensionError(this._extension.identifier, r), this._logService.error(r);
          return;
        }
        return e.command = this._commands.toInternal(t.command, s), e;
      }
    }
    releaseCodeLenses(e) {
      this._disposables.get(e)?.dispose(), this._disposables.delete(e), this._cache.delete(e);
    }
  };
function convertToLocationLinks(e) {
  return Array.isArray(e) ? e.map(DefinitionLink.from) : e ? [DefinitionLink.from(e)] : [];
}
var DefinitionAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideDefinition(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideDefinition(t, s, n);
      return convertToLocationLinks(r);
    }
  },
  DeclarationAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideDeclaration(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideDeclaration(t, s, n);
      return convertToLocationLinks(r);
    }
  },
  ImplementationAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideImplementation(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideImplementation(t, s, n);
      return convertToLocationLinks(r);
    }
  },
  TypeDefinitionAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideTypeDefinition(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideTypeDefinition(t, s, n);
      return convertToLocationLinks(r);
    }
  },
  _HoverAdapter = class Ms {
    constructor(a, n) {
      this._documents = a, this._provider = n, this._hoverCounter = 0, this._hoverMap = new Map();
    }
    async provideHover(a, n, t, s) {
      const r = this._documents.getDocument(a),
        o = Position3.to(n);
      let i;
      if (t && t.verbosityRequest) {
        const c = t.verbosityRequest.previousHover.id,
          u = this._hoverMap.get(c);
        if (!u) throw new Error(`Hover with id ${c} not found`);
        const _ = {
          verbosityDelta: t.verbosityRequest.verbosityDelta,
          previousHover: u
        };
        i = await this._provider.provideHover(r, o, s, _);
      } else i = await this._provider.provideHover(r, o, s);
      if (!i || isFalsyOrEmpty(i.contents)) return;
      i.range || (i.range = r.getWordRangeAtPosition(o)), i.range || (i.range = new Range2(o, o));
      const l = Hover2.from(i),
        m = this._hoverCounter;
      if (this._hoverMap.size === Ms.HOVER_MAP_MAX_SIZE) {
        const c = Math.min(...this._hoverMap.keys());
        this._hoverMap.delete(c);
      }
      return this._hoverMap.set(m, i), this._hoverCounter += 1, {
        ...l,
        id: m
      };
    }
    releaseHover(a) {
      this._hoverMap.delete(a);
    }
  };
_HoverAdapter.HOVER_MAP_MAX_SIZE = 10;
var HoverAdapter = _HoverAdapter,
  EvaluatableExpressionAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideEvaluatableExpression(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideEvaluatableExpression(t, s, n);
      if (r) return EvaluatableExpression2.from(r);
    }
  },
  InlineValuesAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideInlineValues(e, a, n, t) {
      const s = this._documents.getDocument(e),
        r = await this._provider.provideInlineValues(s, Range3.to(a), InlineValueContext2.to(n), t);
      if (Array.isArray(r)) return r.map(o => InlineValue.from(o));
    }
  },
  DocumentHighlightAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideDocumentHighlights(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideDocumentHighlights(t, s, n);
      if (Array.isArray(r)) return r.map(DocumentHighlight2.from);
    }
  },
  MultiDocumentHighlightAdapter = class {
    constructor(e, a, n) {
      this._documents = e, this._provider = a, this._logService = n;
    }
    async provideMultiDocumentHighlights(e, a, n, t) {
      const s = this._documents.getDocument(e),
        r = n.map(l => {
          try {
            return this._documents.getDocument(l);
          } catch (m) {
            this._logService.error("Error: Unable to retrieve document from URI: " + l + ". Error message: " + m);
            return;
          }
        }).filter(l => l !== void 0),
        o = Position3.to(a),
        i = await this._provider.provideMultiDocumentHighlights(s, o, r, t);
      if (Array.isArray(i)) return i.map(MultiDocumentHighlight2.from);
    }
  },
  LinkedEditingRangeAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideLinkedEditingRanges(e, a, n) {
      const t = this._documents.getDocument(e),
        s = Position3.to(a),
        r = await this._provider.provideLinkedEditingRanges(t, s, n);
      if (r && Array.isArray(r.ranges)) return {
        ranges: coalesce(r.ranges.map(Range3.from)),
        wordPattern: r.wordPattern
      };
    }
  },
  ReferenceAdapter = class {
    constructor(e, a) {
      this._documents = e, this._provider = a;
    }
    async provideReferences(e, a, n, t) {
      const s = this._documents.getDocument(e),
        r = Position3.to(a),
        o = await this._provider.provideReferences(s, r, n, t);
      if (Array.isArray(o)) return o.map(location.from);
    }
  },
  _CodeActionAdapter = class Hn {
    constructor(a, n, t, s, r, o, i) {
      this._documents = a, this._commands = n, this._diagnostics = t, this._provider = s, this._logService = r, this._extension = o, this._apiDeprecation = i, this._cache = new Cache2("CodeAction"), this._disposables = new Map();
    }
    async provideCodeActions(a, n, t, s) {
      const r = this._documents.getDocument(a),
        o = Selection3.isISelection(n) ? Selection2.to(n) : Range3.to(n),
        i = [];
      for (const _ of this._diagnostics.getDiagnostics(a)) if (o.intersection(_.range) && i.push(_) > Hn._maxCodeActionsPerFile) break;
      const l = {
          diagnostics: i,
          only: t.only ? new CodeActionKind(t.only) : void 0,
          triggerKind: CodeActionTriggerKind2.to(t.trigger)
        },
        m = await this._provider.provideCodeActions(r, o, l, s);
      if (!isNonEmptyArray(m) || s.isCancellationRequested) return;
      const d = this._cache.add(m),
        c = new DisposableStore();
      this._disposables.set(d, c);
      const u = [];
      for (let _ = 0; _ < m.length; _++) {
        const T = m[_];
        if (T) if (Hn._isCommand(T) && !(T instanceof CodeAction)) this._apiDeprecation.report("CodeActionProvider.provideCodeActions - return commands", this._extension, "Return 'CodeAction' instances instead."), u.push({
          _isSynthetic: !0,
          title: T.title,
          command: this._commands.toInternal(T, c)
        });else {
          const v = T;
          l.only && (v.kind ? l.only.contains(v.kind) || this._logService.warn(`${this._extension.identifier.value} - Code actions of kind '${l.only.value}' requested but returned code action is of kind '${v.kind.value}'. Code action will be dropped. Please check 'CodeActionContext.only' to only return requested code actions.`) : this._logService.warn(`${this._extension.identifier.value} - Code actions of kind '${l.only.value}' requested but returned code action does not have a 'kind'. Code action will be dropped. Please set 'CodeAction.kind'.`));
          const g = v.ranges ?? [];
          u.push({
            cacheId: [d, _],
            title: v.title,
            command: v.command && this._commands.toInternal(v.command, c),
            diagnostics: v.diagnostics && v.diagnostics.map(Diagnostic2.from),
            edit: v.edit && WorkspaceEdit2.from(v.edit, void 0),
            kind: v.kind && v.kind.value,
            isPreferred: v.isPreferred,
            isAI: isProposedApiEnabled(this._extension, "codeActionAI") ? v.isAI : !1,
            ranges: isProposedApiEnabled(this._extension, "codeActionRanges") ? coalesce(g.map(Range3.from)) : void 0,
            disabled: v.disabled?.reason
          });
        }
      }
      return {
        cacheId: d,
        actions: u
      };
    }
    async resolveCodeAction(a, n) {
      const [t, s] = a,
        r = this._cache.get(t, s);
      if (!r || Hn._isCommand(r)) return {};
      if (!this._provider.resolveCodeAction) return {};
      const o = (await this._provider.resolveCodeAction(r, n)) ?? r;
      let i;
      o.edit && (i = WorkspaceEdit2.from(o.edit, void 0));
      let l;
      if (o.command) {
        const m = this._disposables.get(t);
        m && (l = this._commands.toInternal(o.command, m));
      }
      return {
        edit: i,
        command: l
      };
    }
    releaseCodeActions(a) {
      this._disposables.get(a)?.dispose(), this._disposables.delete(a), this._cache.delete(a);
    }
    static _isCommand(a) {
      return typeof a.command == "string" && typeof a.title == "string";
    }
  };
_CodeActionAdapter._maxCodeActionsPerFile = 1e3;