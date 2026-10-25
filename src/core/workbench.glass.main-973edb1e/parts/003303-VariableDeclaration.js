var tIe = class {
  constructor(t, e) {
    this._fileService = e, this._fileProvider = new ua(), this._disposables = new Pt(), this._proxy = t.getProxy(kb.ExtHostFileSystem);
    const n = t.getProxy(kb.ExtHostFileSystemInfo);
    for (const i of e.listCapabilities()) n.$acceptProviderInfos(st.from({
      scheme: i.scheme,
      path: "/dummy"
    }), i.capabilities);
    this._disposables.add(e.onDidChangeFileSystemProviderRegistrations(i => n.$acceptProviderInfos(st.from({
      scheme: i.scheme,
      path: "/dummy"
    }), i.provider?.capabilities ?? null))), this._disposables.add(e.onDidChangeFileSystemProviderCapabilities(i => n.$acceptProviderInfos(st.from({
      scheme: i.scheme,
      path: "/dummy"
    }), i.provider.capabilities)));
  }
  dispose() {
    this._disposables.dispose(), this._fileProvider.dispose();
  }
  async $registerFileSystemProvider(t, e, n, i) {
    this._fileProvider.set(t, new I0E(this._fileService, e, n, i, t, this._proxy));
  }
  $unregisterProvider(t) {
    this._fileProvider.deleteAndDispose(t);
  }
  $onFileSystemChange(t, e) {
    const n = this._fileProvider.get(t);
    if (!n) throw new Error("Unknown file provider");
    n.$onFileSystemChange(e);
  }
  async $stat(t) {
    try {
      const e = await this._fileService.stat(st.revive(t));
      return {
        ctime: e.ctime,
        mtime: e.mtime,
        size: e.size,
        permissions: e.readonly ? rtt.Readonly : void 0,
        type: tIe._asFileType(e)
      };
    } catch (e) {
      return tIe._handleError(e);
    }
  }
  async $readdir(t) {
    try {
      const e = await this._fileService.resolve(st.revive(t), {
        resolveMetadata: !1
      });
      if (!e.isDirectory) {
        const n = new Error(e.name);
        throw n.name = sk.FileNotADirectory, n;
      }
      return e.children ? e.children.map(n => [n.name, tIe._asFileType(n)]) : [];
    } catch (e) {
      return tIe._handleError(e);
    }
  }
  static _asFileType(t) {
    let e = 0;
    return t.isFile ? e += R6.File : t.isDirectory && (e += R6.Directory), t.isSymbolicLink && (e += R6.SymbolicLink), e;
  }
  async $readFile(t) {
    try {
      return (await this._fileService.readFile(st.revive(t))).value;
    } catch (e) {
      return tIe._handleError(e);
    }
  }
  async $writeFile(t, e) {
    try {
      await this._fileService.writeFile(st.revive(t), e);
    } catch (n) {
      return tIe._handleError(n);
    }
  }
  async $rename(t, e, n) {
    try {
      await this._fileService.move(st.revive(t), st.revive(e), n.overwrite);
    } catch (i) {
      return tIe._handleError(i);
    }
  }
  async $copy(t, e, n) {
    try {
      await this._fileService.copy(st.revive(t), st.revive(e), n.overwrite);
    } catch (i) {
      return tIe._handleError(i);
    }
  }
  async $mkdir(t) {
    try {
      await this._fileService.createFolder(st.revive(t));
    } catch (e) {
      return tIe._handleError(e);
    }
  }
  async $delete(t, e) {
    try {
      return await this._fileService.del(st.revive(t), e);
    } catch (n) {
      return tIe._handleError(n);
    }
  }
  async $realpath(t) {
    try {
      return (await this._fileService.resolve(st.revive(t), {
        resolveMetadata: !1
      })).resource;
    } catch (e) {
      return tIe._handleError(e);
    }
  }
  static _handleError(t) {
    if (t instanceof vA) switch (t.fileOperationResult) {
      case 1:
        t.name = sk.FileNotFound;
        break;
      case 0:
        t.name = sk.FileIsADirectory;
        break;
      case 6:
        t.name = sk.NoPermissions;
        break;
      case 4:
        t.name = sk.FileExists;
        break;
    } else if (t instanceof Error) {
      const e = yAe(t);
      e !== sk.Unknown && (t.name = e);
    }
    throw t;
  }
  $ensureActivation(t) {
    return this._fileService.activateProvider(t);
  }
};
tIe = Ae([Uv(hg.MainThreadFileSystem), F(1, Vr)], tIe);
var I0E = class hmy {
  constructor(e, n, i, r, s, o) {
    this.readOnlyMessage = r, this._handle = s, this._proxy = o, this._onDidChange = new Ze(), this.onDidChangeFile = this._onDidChange.event, this.onDidChangeCapabilities = sn.None, this.capabilities = i, this._registration = e.registerProvider(n, this);
  }
  dispose() {
    this._registration.dispose(), this._onDidChange.dispose();
  }
  watch(e, n) {
    const i = Math.random();
    return this._proxy.$watch(this._handle, i, e, n), On(() => {
      this._proxy.$unwatch(this._handle, i);
    });
  }
  $onFileSystemChange(e) {
    this._onDidChange.fire(e.map(hmy._createFileChange));
  }
  static _createFileChange(e) {
    return {
      resource: st.revive(e.resource),
      type: e.type
    };
  }
  async stat(e) {
    try {
      return await this._proxy.$stat(this._handle, e);
    } catch (n) {
      throw n;
    }
  }
  async readFile(e) {
    return (await this._proxy.$readFile(this._handle, e)).buffer;
  }
  async writeFile(e, n, i) {
    await this._proxy.$writeFile(this._handle, e, Ar.wrap(n), i);
  }
  delete(e, n) {
    return this._proxy.$delete(this._handle, e, n);
  }
  mkdir(e) {
    return this._proxy.$mkdir(this._handle, e);
  }
  readdir(e) {
    return this._proxy.$readdir(this._handle, e);
  }
  rename(e, n, i) {
    return this._proxy.$rename(this._handle, e, n, i);
  }
  copy(e, n, i) {
    return this._proxy.$copy(this._handle, e, n, i);
  }
  open(e, n) {
    return this._proxy.$open(this._handle, e, n);
  }
  close(e) {
    return this._proxy.$close(this._handle, e);
  }
  async read(e, n, i, r, s) {
    const o = await this._proxy.$read(this._handle, e, n, s);
    return i.set(o.buffer, r), o.byteLength;
  }
  write(e, n, i, r, s) {
    return this._proxy.$write(this._handle, e, n, Ar.wrap(i).slice(r, r + s));
  }
};
E(), Ve(), fs(), Lt(), Hle(), Wj(), sb(), Xn(), fo(), _d(), rb(), er(), ss(), Xi(), ao(), zp(), Sn(), E(), kt();
var aVs = Qn("fileWatchRecordingService");
cV(), rp(), bs(), E(), Ve(), fs(), kt(), Un(), Xi(), zp(), wr(), ao(), bs(), E(), Rr(), Da(), ta(), wV(), g_();
function rgb(t) {
  const e = x4e(t);
  return e === "none" ? "local" : e;
}
function sgb(t = Date.now()) {
  return {
    id: xi(),
    startedAt: t,
    batches: 0,
    added: 0,
    updated: 0,
    deleted: 0,
    sourceBuckets: new Map()
  };
}
function x0E(t) {
  const e = t.toLowerCase();
  return e.includes("/node_modules/.pnpm/") ? "node_modules/.pnpm" : e.includes("/node_modules/") ? "node_modules" : e.includes("/.git/") ? ".git" : e.includes("/.build/") ? ".build" : e.includes("/out/") ? "out" : "other";
}
function A0E(t, e) {
  return Array.from(t.entries()).sort((n, i) => i[1] - n[1]).slice(0, e);
}
function R0E(t, e) {
  return e.ignoreCase ? q0(t, e.path) || X_t(t, e.pathWithSeparator) : t === e.path || t.startsWith(e.pathWithSeparator);
}
var P0E = class {
    constructor(t, e, n, i, r) {
      this._logService = t, this._uriIdentityService = e, this._workspaceContextService = n, this._extHostType = i, this._config = r, this._window = sgb(), this._lastReportAt = 0;
    }
    recordBatch(t, e = Date.now()) {
      t.created.length + t.changed.length + t.deleted.length !== 0 && (e - this._window.startedAt > this._config.window_ms && (this._window = sgb(e)), this._recordWindowEvents(t), this._maybeReportWindow(e));
    }
    _recordWindowEvents(t) {
      this._window.batches++, this._window.added += t.created.length, this._window.updated += t.changed.length, this._window.deleted += t.deleted.length;
      const e = this._snapshotFolderKeys();
      this._recordSourceBuckets(t.created, e), this._recordSourceBuckets(t.changed, e), this._recordSourceBuckets(t.deleted, e);
    }
    _snapshotFolderKeys() {
      const t = this._workspaceContextService.getWorkspace().folders,
        e = [];
      for (let n = 0; n < t.length; n++) {
        const i = t[n].uri,
          r = i.path;
        e.push({
          index: n,
          scheme: i.scheme,
          authority: i.authority,
          path: r,
          pathWithSeparator: r.endsWith("/") ? r : `${r}/`,
          ignoreCase: this._uriIdentityService.extUri.ignorePathCasing(i)
        });
      }
      return e;
    }
    _recordSourceBuckets(t, e) {
      for (const n of t) {
        const i = this._getSourceBucket(n, e);
        this._window.sourceBuckets.set(i, (this._window.sourceBuckets.get(i) ?? 0) + 1);
      }
    }
    _getSourceBucket(t, e) {
      const n = t.path ?? "",
        i = x0E(n),
        r = t.authority ?? "";
      for (const s of e) if (s.scheme === t.scheme && obt(s.authority, r) && R0E(n, s)) return `workspace:${s.index}:${i}`;
      return `outside_workspace:${i}`;
    }
    _maybeReportWindow(t) {
      this._window.added + this._window.updated + this._window.deleted < this._config.min_events || t - this._lastReportAt < this._config.report_throttle_ms || (this._lastReportAt = t, this._reportWindow(this._window, t));
    }
    _reportWindow(t, e) {
      const n = e - t.startedAt,
        i = t.added + t.updated + t.deleted,
        r = A0E(t.sourceBuckets, this._config.top_buckets),
        s = r.map(([a, l]) => `  ${a}: ${l}`).join(`
`),
        o = [`Burst ID: ${t.id}`, `Events: ${i}`, `Batches: ${t.batches}`, `Elapsed ms: ${n}`, `Ext host type: ${this._extHostType}`, `Created: ${t.added}`, `Changed: ${t.updated}`, `Deleted: ${t.deleted}`, "", "Top redacted source buckets:", s || "  none"].join(`
`);
      this._logService.warn(`[FileWatcher] Forwarded file event storm detected: ${i} events in ${n}ms (burstId: ${t.id})`);
      try {
        M3(new Error(`[FileWatcher] Forwarded file event storm detected: ${i} events`), {
          attachments: [{
            filename: "file-watcher-forwarded-storm.txt",
            data: new TextEncoder().encode(o),
            contentType: "text/plain"
          }],
          captureContext: {
            tags: {
              client_error_type: "file_watcher_forwarded_storm",
              ext_host_type: this._extHostType
            },
            extra: {
              burstId: t.id,
              totalEvents: i,
              batches: t.batches,
              elapsedMs: n,
              created: t.added,
              changed: t.updated,
              deleted: t.deleted,
              topSourceBuckets: Object.fromEntries(r)
            },
            fingerprint: ["file-watcher-forwarded-storm"]
          }
        });
      } catch (a) {
        this._logService.warn("Failed to report file watcher forwarded storm diagnostic.", a);
      }
    }
  },
  M0E = "file_watcher_metrics",
  D0E = "file_watcher_forwarded_storm_config",
  ogb = Qn("fileWatcherStormMonitorService"),
  y7c = class extends at {
    constructor(t, e, n, i, r, s) {
      if (super(), this._trackerErrorLogged = !1, !s.checkFeatureGate(M0E, {
        disableExposureLog: !0
      })) return;
      const o = new P0E(e, n, i, rgb(r.remoteAuthority), s.getDynamicConfig(D0E, {
        disableExposureLog: !0
      }));
      this._register(t.onDidFilesChange(a => {
        try {
          o.recordBatch({
            created: a.rawAdded,
            changed: a.rawUpdated,
            deleted: a.rawDeleted
          });
        } catch (l) {
          this._trackerErrorLogged || (this._trackerErrorLogged = !0, e.warn("Failed to record forwarded file watcher storm diagnostic.", l));
        }
      }));
    }
    ensureMonitoring() {}
  };
y7c = Ae([F(0, Vr), F(1, Ni), F(2, rh), F(3, kr), F(4, cs), F(5, Pr)], y7c), Cn(ogb, y7c, 1);
var N0E = "file_watcher_metrics",
  L0E = "renderer.file_watcher.raw_events_forwarded_to_exthost",
  O0E = "renderer.file_watcher.batches_forwarded_to_exthost",
  F0E = "renderer.file_watcher.forwarded_batch_size",
  B0E = "renderer.file_watcher.watcher_events",
  U0E = "renderer.file_watcher.exthost_dispatch_ms",
  j0E = "renderer.file_watcher.exthost_dispatch_batches",
  $0E = "renderer.file_watcher.exthost_dispatch_batch_ms",
  oUn = class {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
      this._fileService = e, this._uriIdentService = l, this._logService = c, this._fileWatchRecordingService = u, this._metricsService = d, this._listener = new Pt(), this._watches = new ua(), this._isDisposed = !1, this._fileWatcherMetricErrorLogged = !1, this._proxy = t.getProxy(kb.ExtHostFileSystemEventService);
      const f = t.extensionHostLabel ?? XI(t.extensionHostKind);
      this._extensionHostKind = XI(t.extensionHostKind), this._extHostType = rgb(a.remoteAuthority), this._fileWatcherMetricsEnabled = h.checkFeatureGate(N0E, {
        disableExposureLog: !0
      }), p.ensureMonitoring(), this._listener.add(u.registerExtensionHost(f)), this._listener.add(u.onDidChangeRecordingState(async b => {
        if (b) this._proxy.$startWatcherRecording();else {
          const y = await this._proxy.$stopWatcherRecording();
          this._fileWatchRecordingService.setWatcherStats(f, y.map(S => ({
            extensionHostLabel: f,
            watcherId: S.watcherId,
            extensionId: S.extensionId,
            pattern: S.pattern,
            createdAt: S.createdAt,
            eventsConsumed: S.eventsConsumed,
            eventsFiltered: S.eventsFiltered
          })));
        }
      })), u.isRecording && this._proxy.$startWatcherRecording(), this._listener.add(e.onDidFilesChange(b => {
        this._forwardFileEventBatch({
          created: b.rawAdded,
          changed: b.rawUpdated,
          deleted: b.rawDeleted
        });
      }));
      const g = this,
        _ = new class {
          async participate(b, y, S, k, w) {
            if (S?.isUndoing) return;
            const T = new Al(w),
              I = setTimeout(() => T.cancel(), k),
              A = await r.withProgress({
                location: 15,
                title: this._progressLabel(y),
                cancellable: !0,
                delay: Math.min(k / 2, 3e3)
              }, () => {
                const N = g._proxy.$onWillRunFileOperation(y, b, k, T.token);
                return QE(N, T.token);
              }, () => {
                T.cancel();
              }).finally(() => {
                T.dispose(), clearTimeout(I);
              });
            if (!A || A.edit.edits.length === 0) return;
            const P = A.edit.edits.some(N => N.metadata?.needsConfirmation);
            let M = o.getBoolean(oUn.MementoKeyAdditionalEdits, 0);
            if (a.extensionTestsLocationURI && (M = !1), M === void 0) {
              let N;
              if (A.extensionNames.length === 1 ? y === 0 ? N = D(2755, null, A.extensionNames[0]) : y === 3 ? N = D(2756, null, A.extensionNames[0]) : y === 2 ? N = D(2757, null, A.extensionNames[0]) : N = D(2758, null, A.extensionNames[0]) : y === 0 ? N = D(2759, null, A.extensionNames.length) : y === 3 ? N = D(2760, null, A.extensionNames.length) : y === 2 ? N = D(2761, null, A.extensionNames.length) : N = D(2762, null, A.extensionNames.length), P) {
                const {
                  confirmed: O
                } = await s.confirm({
                  type: Wa.Info,
                  message: N,
                  primaryButton: D(2763, null),
                  cancelButton: D(2764, null)
                });
                if (M = !0, !O) return;
              } else {
                let O;
                ($ => {
                  $[$.OK = 0] = "OK", $[$.Preview = 1] = "Preview", $[$.Cancel = 2] = "Cancel";
                })(O || (O = {}));
                const {
                  result: U,
                  checkboxChecked: j
                } = await s.prompt({
                  type: Wa.Info,
                  message: N,
                  buttons: [{
                    label: D(2765, null),
                    run: () => 0
                  }, {
                    label: D(2766, null),
                    run: () => 1
                  }],
                  cancelButton: {
                    label: D(2767, null),
                    run: () => 2
                  },
                  checkbox: {
                    label: D(2768, null)
                  }
                });
                if (U === 2) return;
                M = U === 1, j && o.store(oUn.MementoKeyAdditionalEdits, M, 0, 0);
              }
            }
            g._logService.info("[onWill-handler] applying additional workspace edit from extensions", A.extensionNames), await i.apply(Ept(A.edit, g._uriIdentService), {
              undoRedoGroupId: S?.undoRedoGroupId,
              showPreview: M
            });
          }
          _progressLabel(b) {
            switch (b) {
              case 0:
                return D(2769, null);
              case 2:
                return D(2770, null);
              case 3:
                return D(2771, null);
              case 1:
                return D(2772, null);
              case 4:
                return D(2773, null);
            }
          }
        }();
      this._listener.add(n.addFileOperationParticipant(_)), this._listener.add(n.onDidRunWorkingCopyFileOperation(b => this._proxy.$onDidRunFileOperation(b.operation, b.files)));
    }
    async $watch(t, e, n, i, r) {
      const s = st.revive(n),
        o = {
          ...i
        };
      if (o.recursive) try {
        (await this._fileService.stat(s)).isDirectory || (o.recursive = !1);
      } catch {}
      if (!this._isDisposed) if (r && !o.recursive) {
        this._logService.trace(`MainThreadFileSystemEventService#$watch(): request to start watching correlated (extension: ${t}, path: ${s.toString(!0)}, recursive: ${o.recursive}, session: ${e}, excludes: ${JSON.stringify(o.excludes)}, includes: ${JSON.stringify(o.includes)})`);
        const a = new Pt(),
          l = a.add(this._fileService.createWatcher(s, {
            ...o,
            recursive: !1
          }));
        if (a.add(l.onDidChange(c => {
          this._forwardFileEventBatch({
            session: e,
            created: c.rawAdded,
            changed: c.rawUpdated,
            deleted: c.rawDeleted
          });
        })), this._isDisposed) {
          a.dispose();
          return;
        }
        this._watches.set(e, a);
      } else {
        this._logService.trace(`MainThreadFileSystemEventService#$watch(): request to start watching uncorrelated (extension: ${t}, path: ${s.toString(!0)}, recursive: ${o.recursive}, session: ${e}, excludes: ${JSON.stringify(o.excludes)}, includes: ${JSON.stringify(o.includes)})`);
        const a = this._fileService.watch(s, o);
        if (this._isDisposed) {
          a.dispose();
          return;
        }
        this._watches.set(e, a);
      }
    }
    _forwardFileEventBatch(t) {
      this._recordForwardedFileEventBatch(t), this._proxy.$onFileEvent(t);
    }
    _recordForwardedFileEventBatch(t) {
      if (!this._fileWatcherMetricsEnabled) return;
      const e = t.created.length + t.changed.length + t.deleted.length;
      this._recordForwardedFileEvents("added", t.created.length), this._recordForwardedFileEvents("updated", t.changed.length), this._recordForwardedFileEvents("deleted", t.deleted.length), e !== 0 && (this._tryRecordFileWatcherDistribution({
        stat: F0E,
        value: e,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType
        }
      }), this._tryIncrementFileWatcherMetric({
        stat: O0E,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType
        }
      }));
    }
    _recordForwardedFileEvents(t, e) {
      e !== 0 && this._tryIncrementFileWatcherMetric({
        stat: L0E,
        value: e,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType,
          event_type: t
        }
      });
    }
    $unwatch(t) {
      this._watches.has(t) && (this._logService.trace(`MainThreadFileSystemEventService#$unwatch(): request to stop watching (session: ${t})`), this._watches.deleteAndDispose(t));
    }
    $reportWatcherEventMetrics(t) {
      if (this._fileWatcherMetricsEnabled) for (const e of t) e.value !== 0 && this._tryIncrementFileWatcherMetric({
        stat: B0E,
        value: e.value,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType,
          extension_bucket: e.extensionBucket,
          event_type: e.eventType,
          outcome: e.outcome
        }
      });
    }
    $reportWatcherDispatchMetrics(t) {
      if (this._fileWatcherMetricsEnabled) {
        for (const e of t) if (e.dispatchBatches !== 0) {
          this._tryIncrementFileWatcherMetric({
            stat: U0E,
            value: e.dispatchMs,
            tags: {
              extension_host_kind: this._extensionHostKind,
              ext_host_type: this._extHostType
            }
          }), this._tryIncrementFileWatcherMetric({
            stat: j0E,
            value: e.dispatchBatches,
            tags: {
              extension_host_kind: this._extensionHostKind,
              ext_host_type: this._extHostType
            }
          });
          for (const n of e.dispatchDurationSamplesMs) this._tryRecordFileWatcherDistribution({
            stat: $0E,
            value: n,
            tags: {
              extension_host_kind: this._extensionHostKind,
              ext_host_type: this._extHostType
            }
          });
        }
      }
    }
    _tryIncrementFileWatcherMetric(t) {
      try {
        this._metricsService.increment(t);
      } catch (e) {
        this._fileWatcherMetricErrorLogged || (this._fileWatcherMetricErrorLogged = !0, this._logService.warn("Failed to record file watcher metric.", e));
      }
    }
    _tryRecordFileWatcherDistribution(t) {
      try {
        this._metricsService.distribution(t);
      } catch (e) {
        if (this._fileWatcherMetricErrorLogged) return;
        this._fileWatcherMetricErrorLogged = !0, this._logService.warn("Failed to record file watcher metric.", e);
      }
    }
    dispose() {
      this._isDisposed = !0, this._listener.dispose(), this._watches.dispose();
    }
  };
oUn.MementoKeyAdditionalEdits = "file.particpants.additionalEdits", oUn = Ae([Uv(hg.MainThreadFileSystemEventService), F(1, Vr), F(2, NX), F(3, R6e), F(4, HS), F(5, ud), F(6, yi), F(7, cs), F(8, rh), F(9, Ni), F(10, aVs), F(11, Mh), F(12, Pr), F(13, ogb)], oUn), Ht(class extends ln {
  constructor() {
    super({
      id: "files.participants.resetChoice",
      title: {
        value: D(2774, null),
        original: "Reset choice for 'File operation needs preview'"
      },
      f1: !0
    });
  }
  run(e) {
    e.get(yi).remove(oUn.MementoKeyAdditionalEdits, 0);
  }
}), E(), Ynt(), bi(), qt(), zve(), Ve(), hu(), uz(), sp(), Sn(), Ey(), Vp(), vD(), Bf(), XXf(), zp(), E(), ho(), za(), Ynt(), Nse(), Rk(), hu(), yJo(), uz(), tB(), sp(), Ri(), E(), PT();
var eue = Symbol("unset"),
  H0E = class {
    constructor() {
      this.root = new S7c(), this._size = 0;
    }
    get size() {
      return this._size;
    }
    get nodes() {
      return this.root.children?.values() || ip.empty();
    }
    get entries() {
      return this.root.children?.entries() || ip.empty();
    }
    insert(t, e, n) {
      this.opNode(t, i => i._value = e, n);
    }
    mutate(t, e) {
      this.opNode(t, n => n._value = e(n._value === eue ? void 0 : n._value));
    }
    mutatePath(t, e) {
      this.opNode(t, () => {}, n => e(n));
    }
    delete(t) {
      const e = this.getPathToKey(t);
      if (!e) return;
      let n = e.length - 1;
      const i = e[n].node._value;
      if (i !== eue) {
        for (this._size--, e[n].node._value = eue; n > 0; n--) {
          const {
            node: r,
            part: s
          } = e[n];
          if (r.children?.size || r._value !== eue) break;
          e[n - 1].node.children.delete(s);
        }
        return i;
      }
    }
    *deleteRecursive(t) {
      const e = this.getPathToKey(t);
      if (!e) return;
      const n = e[e.length - 1].node;
      for (let i = e.length - 1; i > 0; i--) {
        const r = e[i - 1];
        if (r.node.children.delete(e[i].part), r.node.children.size > 0 || r.node._value !== eue) break;
      }
      for (const i of agb(n)) i._value !== eue && (this._size--, yield i._value);
      n === this.root && (this.root._value = eue, this.root.children = void 0);
    }
    find(t) {
      let e = this.root;
      for (const n of t) {
        const i = e.children?.get(n);
        if (!i) return;
        e = i;
      }
      return e._value === eue ? void 0 : e._value;
    }
    hasKeyOrParent(t) {
      let e = this.root;
      for (const n of t) {
        const i = e.children?.get(n);
        if (!i) return !1;
        if (i._value !== eue) return !0;
        e = i;
      }
      return !1;
    }
    hasKeyOrChildren(t) {
      let e = this.root;
      for (const n of t) {
        const i = e.children?.get(n);
        if (!i) return !1;
        e = i;
      }
      return !0;
    }
    hasKey(t) {
      let e = this.root;
      for (const n of t) {
        const i = e.children?.get(n);
        if (!i) return !1;
        e = i;
      }
      return e._value !== eue;
    }
    getPathToKey(t) {
      const e = [{
        part: "",
        node: this.root
      }];
      let n = 0;
      for (const i of t) {
        const r = e[n].node.children?.get(i);
        if (!r) return;
        e.push({
          part: i,
          node: r
        }), n++;
      }
      return e;
    }
    opNode(t, e, n) {
      let i = this.root;
      for (const o of t) {
        if (i.children) {
          if (i.children.has(o)) i = i.children.get(o);else {
            const a = new S7c();
            i.children.set(o, a), i = a;
          }
        } else {
          const a = new S7c();
          i.children = new Map([[o, a]]), i = a;
        }
        n?.(i);
      }
      const r = i._value === eue ? 0 : 1;
      e(i);
      const s = i._value === eue ? 0 : 1;
      this._size += s - r;
    }
    *values() {
      for (const {
        _value: t
      } of agb(this.root)) t !== eue && (yield t);
    }
  };
function* agb(t) {
  const e = [t];
  for (; e.length > 0;) {
    const n = e.pop();
    if (yield n, n.children) for (const i of n.children.values()) e.push(i);
  }
}
var S7c = class {
  constructor() {
    this._value = eue;
  }
  get value() {
    return this._value === eue ? void 0 : this._value;
  }
  set value(t) {
    this._value = t === void 0 ? eue : t;
  }
};
Eo(), Sn(), ta(), Js(), Wyt(), Ey(), oT(), cd(), oU(), E();
var pzi = class INe {
  constructor(e, n = e.length) {
    if (this.path = e, this.viewEnd = n, e.length === 0 || n < 1) throw new Error("cannot create test with empty path");
  }
  static fromExtHostTestItem(e, n, i = e.parent) {
    if (e._isRoot) return new INe([n]);
    const r = [e.id];
    for (let s = i; s && s.id !== n; s = s.parent) r.push(s.id);
    return r.push(n), new INe(r.reverse());
  }
  static isRoot(e) {
    return !e.includes("\0");
  }
  static root(e) {
    const n = e.indexOf("\0");
    return n === -1 ? e : e.slice(0, n);
  }
  static fromString(e) {
    return new INe(e.split("\0"));
  }
  static join(e, n) {
    return new INe([...e.path, n]);
  }
  static split(e) {
    return e.split("\0");
  }
  static joinToString(e, n) {
    return e.toString() + "\0" + n;
  }
  static parentId(e) {
    const n = e.lastIndexOf("\0");
    return n === -1 ? void 0 : e.slice(0, n);
  }
  static localId(e) {
    const n = e.lastIndexOf("\0");
    return n === -1 ? e : e.slice(n + 1);
  }
  static isChild(e, n) {
    return n[e.length] === "\0" && n.startsWith(e);
  }
  static compare(e, n) {
    return e === n ? 0 : INe.isChild(e, n) ? 2 : INe.isChild(n, e) ? 3 : 1;
  }
  static getLengthOfCommonPrefix(e, n) {
    if (e === 0) return 0;
    let i = 0;
    for (; i < e - 1;) {
      for (let r = 1; r < e; r++) {
        const s = n(r - 1),
          o = n(r);
        if (s.path[i] !== o.path[i]) return i;
      }
      i++;
    }
    return i;
  }
  get rootId() {
    return new INe(this.path, 1);
  }
  get parentId() {
    return this.viewEnd > 1 ? new INe(this.path, this.viewEnd - 1) : void 0;
  }
  get localId() {
    return this.path[this.viewEnd - 1];
  }
  get controllerId() {
    return this.path[0];
  }
  get isRoot() {
    return this.viewEnd === 1;
  }
  *idsFromRoot() {
    for (let e = 1; e <= this.viewEnd; e++) yield new INe(this.path, e);
  }
  *idsToRoot() {
    for (let e = this.viewEnd; e > 0; e--) yield new INe(this.path, e);
  }
  compare(e) {
    if (typeof e == "string") return INe.compare(this.toString(), e);
    for (let n = 0; n < e.viewEnd && n < this.viewEnd; n++) if (e.path[n] !== this.path[n]) return 1;
    return e.viewEnd > this.viewEnd ? 2 : e.viewEnd < this.viewEnd ? 3 : 0;
  }
  toJSON() {
    return this.toString();
  }
  toString() {
    if (!this.stringifed) {
      this.stringifed = this.path[0];
      for (let e = 1; e < this.viewEnd; e++) this.stringifed += "\0", this.stringifed += this.path[e];
    }
    return this.stringifed;
  }
};
E(), Sn(), qc(), Js(), Lt();
var MjR = {
    2: D(11263, null),
    4: D(11264, null),
    8: D(11265, null)
  },
  aUn;
(t => {
  t.serialize = e => ({
    range: e.range.toJSON(),
    uri: e.uri.toJSON()
  }), t.deserialize = (e, n) => ({
    range: zt.lift(n.range),
    uri: e.asCanonicalUri(st.revive(n.uri))
  });
})(aUn || (aUn = {}));
var lVs;
(t => {
  t.serialize = e => ({
    label: e.label,
    uri: e.uri?.toJSON(),
    position: e.position?.toJSON()
  }), t.deserialize = (e, n) => ({
    label: n.label,
    uri: n.uri ? e.asCanonicalUri(st.revive(n.uri)) : void 0,
    position: n.position ? rr.lift(n.position) : void 0
  });
})(lVs || (lVs = {}));
var cVs;
(t => {
  t.serialize = e => ({
    message: e.message,
    type: 0,
    expected: e.expected,
    actual: e.actual,
    contextValue: e.contextValue,
    location: e.location && aUn.serialize(e.location),
    stackTrace: e.stackTrace?.map(lVs.serialize)
  }), t.deserialize = (e, n) => ({
    message: n.message,
    type: 0,
    expected: n.expected,
    actual: n.actual,
    contextValue: n.contextValue,
    location: n.location && aUn.deserialize(e, n.location),
    stackTrace: n.stackTrace && n.stackTrace.map(i => lVs.deserialize(e, i))
  });
})(cVs || (cVs = {}));
var uVs;
(t => {
  t.serialize = e => ({
    message: e.message,
    type: 1,
    offset: e.offset,
    length: e.length,
    location: e.location && aUn.serialize(e.location)
  }), t.deserialize = (e, n) => ({
    message: n.message,
    type: 1,
    offset: n.offset,
    length: n.length,
    location: n.location && aUn.deserialize(e, n.location)
  });
})(uVs || (uVs = {}));
var dVs;
(t => {
  t.serialize = e => e.type === 0 ? cVs.serialize(e) : uVs.serialize(e), t.deserialize = (e, n) => n.type === 0 ? cVs.deserialize(e, n) : uVs.deserialize(e, n), t.isDiffable = e => e.type === 0 && e.actual !== void 0 && e.expected !== void 0;
})(dVs || (dVs = {}));
var mzi;
(t => {
  t.serializeWithoutMessages = e => ({
    state: e.state,
    duration: e.duration,
    messages: []
  }), t.serialize = e => ({
    state: e.state,
    duration: e.duration,
    messages: e.messages.map(dVs.serialize)
  }), t.deserialize = (e, n) => ({
    state: n.state,
    duration: n.duration,
    messages: n.messages.map(i => dVs.deserialize(e, i))
  });
})(mzi || (mzi = {}));
var lgb = "\0",
  W0E = (t, e) => t + lgb + e,
  G0E = t => {
    const e = t.indexOf(lgb);
    return {
      ctrlId: t.slice(0, e),
      tagId: t.slice(e + 1)
    };
  },
  hVs;
(t => {
  t.serialize = e => ({
    extId: e.extId,
    label: e.label,
    tags: e.tags,
    busy: e.busy,
    children: void 0,
    uri: e.uri?.toJSON(),
    range: e.range?.toJSON() || null,
    description: e.description,
    error: e.error,
    sortText: e.sortText
  }), t.deserialize = (e, n) => ({
    extId: n.extId,
    label: n.label,
    tags: n.tags,
    busy: n.busy,
    children: void 0,
    uri: n.uri ? e.asCanonicalUri(st.revive(n.uri)) : void 0,
    range: n.range ? zt.lift(n.range) : null,
    description: n.description,
    error: n.error,
    sortText: n.sortText
  });
})(hVs || (hVs = {}));
var Vrn;
(t => {
  t.serialize = e => ({
    expand: e.expand,
    item: hVs.serialize(e.item)
  }), t.deserialize = (e, n) => ({
    controllerId: pzi.root(n.item.extId),
    expand: n.expand,
    item: hVs.deserialize(e, n.item)
  });
})(Vrn || (Vrn = {}));
var pVs;
(t => {
  t.serialize = e => {
    let n;
    return e.item && (n = {}, e.item.label !== void 0 && (n.label = e.item.label), e.item.tags !== void 0 && (n.tags = e.item.tags), e.item.busy !== void 0 && (n.busy = e.item.busy), e.item.uri !== void 0 && (n.uri = e.item.uri?.toJSON()), e.item.range !== void 0 && (n.range = e.item.range?.toJSON()), e.item.description !== void 0 && (n.description = e.item.description), e.item.error !== void 0 && (n.error = e.item.error), e.item.sortText !== void 0 && (n.sortText = e.item.sortText)), {
      extId: e.extId,
      expand: e.expand,
      item: n
    };
  }, t.deserialize = e => {
    let n;
    return e.item && (n = {}, e.item.label !== void 0 && (n.label = e.item.label), e.item.tags !== void 0 && (n.tags = e.item.tags), e.item.busy !== void 0 && (n.busy = e.item.busy), e.item.range !== void 0 && (n.range = e.item.range ? zt.lift(e.item.range) : null), e.item.description !== void 0 && (n.description = e.item.description), e.item.error !== void 0 && (n.error = e.item.error), e.item.sortText !== void 0 && (n.sortText = e.item.sortText)), {
      extId: e.extId,
      expand: e.expand,
      item: n
    };
  };
})(pVs || (pVs = {}));
var cgb;
(t => {
  t.serializeWithoutMessages = e => ({
    ...Vrn.serialize(e),
    ownComputedState: e.ownComputedState,
    computedState: e.computedState,
    tasks: e.tasks.map(mzi.serializeWithoutMessages)
  }), t.serialize = e => ({
    ...Vrn.serialize(e),
    ownComputedState: e.ownComputedState,
    computedState: e.computedState,
    tasks: e.tasks.map(mzi.serialize)
  }), t.deserialize = (e, n) => ({
    ...Vrn.deserialize(e, n),
    ownComputedState: n.ownComputedState,
    computedState: n.computedState,
    tasks: n.tasks.map(i => mzi.deserialize(e, i)),
    retired: !0
  });
})(cgb || (cgb = {}));
var k7c;
(t => {
  t.empty = () => ({
    covered: 0,
    total: 0
  }), t.sum = (e, n) => {
    e.covered += n.covered, e.total += n.total;
  };
})(k7c || (k7c = {}));
var ugb;
(t => {
  t.serialize = e => ({
    id: e.id,
    statement: e.statement,
    branch: e.branch,
    declaration: e.declaration,
    testIds: e.testIds,
    uri: e.uri.toJSON()
  }), t.deserialize = (e, n) => ({
    id: n.id,
    statement: n.statement,
    branch: n.branch,
    declaration: n.declaration,
    testIds: n.testIds,
    uri: e.asCanonicalUri(st.revive(n.uri))
  }), t.empty = (e, n) => ({
    id: e,
    uri: n,
    statement: k7c.empty()
  });
})(ugb || (ugb = {}));
function w7c(t) {
  return {
    ...t,
    location: t.location?.toJSON()
  };
}
function C7c(t) {
  return t.location = t.location ? rr.isIPosition(t.location) ? rr.lift(t.location) : zt.lift(t.location) : void 0, t;
}
var dgb;
(t => {
  t.serialize = e => e.type === 0 ? fVs.serialize(e) : gVs.serialize(e), t.deserialize = e => e.type === 0 ? fVs.deserialize(e) : gVs.deserialize(e);
})(dgb || (dgb = {}));
var mVs;
(t => {
  t.serialize = w7c, t.deserialize = C7c;
})(mVs || (mVs = {}));
var fVs;
(t => {
  t.serialize = w7c, t.deserialize = C7c;
})(fVs || (fVs = {}));
var gVs;
(t => {
  t.serialize = e => ({
    ...w7c(e),
    branches: e.branches?.map(mVs.serialize)
  }), t.deserialize = e => ({
    ...C7c(e),
    branches: e.branches?.map(mVs.deserialize)
  });
})(gVs || (gVs = {}));
var hgb;
(t => {
  t.deserialize = (e, n) => n.op === 0 ? {
    op: n.op,
    item: Vrn.deserialize(e, n.item)
  } : n.op === 1 ? {
    op: n.op,
    item: pVs.deserialize(n.item)
  } : n.op === 2 ? {
    op: n.op,
    uri: e.asCanonicalUri(st.revive(n.uri)),
    docv: n.docv
  } : n, t.serialize = e => e.op === 0 ? {
    op: e.op,
    item: Vrn.serialize(e.item)
  } : e.op === 1 ? {
    op: e.op,
    item: pVs.serialize(e.item)
  } : e;
})(hgb || (hgb = {})), $o(), id(), E(), E(), Xn(), qt(), Ve(), gE();
var fzi = (t, e) => t === e,
  q0E = {
    range: (t, e) => t === e ? !0 : !t || !e ? !1 : t.equalsRange(e),
    busy: fzi,
    label: fzi,
    description: fzi,
    error: fzi,
    sortText: fzi,
    tags: (t, e) => !(t.length !== e.length || t.some(n => !e.includes(n)))
  },
  DjR = Object.entries(q0E),
  z0E = class extends Error {
    constructor(t) {
      super(`TestItem with ID "${t}" is invalid. Make sure to create it from the createTestItem method.`);
    }
  },
  V0E = new WeakMap(),
  K0E = t => {
    const e = V0E.get(t);
    if (!e) throw new z0E(t?.id || "<unknown>");
    return e;
  },
  pgb;