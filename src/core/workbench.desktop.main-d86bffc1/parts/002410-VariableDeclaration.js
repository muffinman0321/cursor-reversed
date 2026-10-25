var U3p = class {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    this._extensionService = t, this._notificationService = n, this._extensionsWorkbenchService = i, this._hostService = r, this._extensionEnablementService = s, this._timerService = o, this._commandService = a, this._environmentService = c, this._remoteConnectionProgressService = l, this._extensionHostKind = e.extensionHostKind, this._extensionHostRole = e.extensionHostRole;
    const u = e;
    this._internalExtensionService = u.internalExtensionService, u._setExtensionHostProxy(new I9b(e.getProxy(og.ExtHostExtensionService))), u._setAllMainProxyIdentifiers(Object.keys(zp).map(h => zp[h]));
  }
  dispose() {}
  $getExtension(e) {
    return this._extensionService.getExtension(e);
  }
  $activateExtension(e, t) {
    return this._internalExtensionService._activateById(e, t);
  }
  async $onWillActivateExtension(e) {
    this._internalExtensionService._onWillActivateExtension(e);
  }
  $onDidActivateExtension(e, t, n, i, r) {
    this._internalExtensionService._onDidActivateExtension(e, t, n, i, r);
  }
  $onExtensionRuntimeError(e, t) {
    const n = hFt(t);
    this._internalExtensionService._onExtensionRuntimeError(e, n), console.error(`[${e.value}]${n.message}`), console.error(n.stack);
  }
  async $onExtensionActivationError(e, t, n) {
    const i = hFt(t);
    if (this._internalExtensionService._onDidActivateExtensionError(e, i), n) {
      const s = await this._extensionService.getExtension(e.value);
      if (s) {
        const a = (await this._extensionsWorkbenchService.queryLocal()).find(c => Ao(c.identifier, {
          id: n.dependency
        }));
        if (a?.local) {
          await this._handleMissingInstalledDependency(s, a.local);
          return;
        } else {
          await this._handleMissingNotInstalledDependency(s, n.dependency);
          return;
        }
      }
    }
    if (!this._environmentService.isBuilt || this._environmentService.isExtensionDevelopment) {
      console.log("[Extension Activation Error]", i), this._notificationService.error(i);
      return;
    }
    console.error(i.message);
  }
  async _handleMissingInstalledDependency(e, t) {
    const n = e.displayName || e.name;
    if (this._extensionEnablementService.isEnabled(t)) this._notificationService.notify({
      severity: Ws.Error,
      message: k(2744, null, n, t.manifest.displayName || t.manifest.name),
      actions: {
        primary: [new dr("reload", k(2745, null), "", !0, () => this._hostService.reload())]
      }
    });else {
      const i = this._extensionEnablementService.getEnablementState(t);
      i === 5 ? this._notificationService.notify({
        severity: Ws.Error,
        message: k(2746, null, n, t.manifest.displayName || t.manifest.name)
      }) : i === 0 ? this._notificationService.notify({
        severity: Ws.Error,
        message: k(2747, null, n, t.manifest.displayName || t.manifest.name),
        actions: {
          primary: [new dr("manageWorkspaceTrust", k(2748, null), "", !0, () => this._commandService.executeCommand("workbench.trust.manage"))]
        }
      }) : this._extensionEnablementService.canChangeEnablement(t) ? this._notificationService.notify({
        severity: Ws.Error,
        message: k(2749, null, n, t.manifest.displayName || t.manifest.name),
        actions: {
          primary: [new dr("enable", k(2750, null), "", !0, () => this._extensionEnablementService.setEnablement([t], i === 9 ? 11 : 12).then(() => this._hostService.reload(), r => this._notificationService.error(r)))]
        }
      }) : this._notificationService.notify({
        severity: Ws.Error,
        message: k(2751, null, n, t.manifest.displayName || t.manifest.name)
      });
    }
  }
  async _handleMissingNotInstalledDependency(e, t) {
    const n = e.displayName || e.name;
    let i = null;
    try {
      i = (await this._extensionsWorkbenchService.getExtensions([{
        id: t
      }], ur.None))[0];
    } catch {}
    i ? this._notificationService.notify({
      severity: Ws.Error,
      message: k(2752, null, n, i.displayName, i.publisherDisplayName),
      actions: {
        primary: [new dr("install", k(2753, null), "", !0, () => this._extensionsWorkbenchService.install(i).then(() => this._hostService.reload(), r => this._notificationService.error(r)))]
      }
    }) : this._notificationService.error(k(2754, null, n, t));
  }
  $reportRemoteAuthorityResolverCanCancelConnecting(e, t) {
    this._remoteConnectionProgressService.reportCanCancelConnecting(e, t);
  }
  $reportRemoteConnectionProgress(e, t, n) {
    this._remoteConnectionProgressService.reportResolveTransportProgress({
      authority: e,
      phase: t,
      resolveAttempt: n
    });
  }
  $reportRemoteConnectionResolverProgress(e, t, n) {
    this._remoteConnectionProgressService.reportResolverProgress({
      authority: e,
      phase: t,
      resolveAttempt: n
    });
  }
  $reportRemoteConnectionState(e, t, n) {
    this._remoteConnectionProgressService.reportResolverActivity({
      authority: e,
      activity: t,
      resolveAttempt: n
    });
  }
  async $setPerformanceMarks(e) {
    if (this._extensionHostKind === 1) {
      const t = this._extensionHostRole ? dL(this._extensionHostRole) : "user";
      this._timerService.setPerformanceMarks(`${CEt}${t}`, e);
    } else this._extensionHostKind === 2 ? this._timerService.setPerformanceMarks("workerExtHost", e) : this._timerService.setPerformanceMarks("remoteExtHost", e);
  }
  async $asBrowserUri(e) {
    return $d.uriToBrowserUri(Ae.revive(e));
  }
};
U3p = re([Wg(zp.MainThreadExtensionService), C(1, Ua), C(2, pi), C(3, mh), C(4, ec), C(5, qk), C(6, k2e), C(7, Wn), C(8, nr), C(9, rxt)], U3p);
var I9b = class {
  constructor(e) {
    this._actual = e;
  }
  async resolveAuthority(e, t, n) {
    return x9b(await this._actual.$resolveAuthority(e, t, n));
  }
  async rollbackResolvedAuthority(e) {
    await this._actual.$rollbackResolvedAuthority(e);
  }
  async getCanonicalURI(e, t) {
    const n = await this._actual.$getCanonicalURI(e, t);
    return n && Ae.revive(n);
  }
  startExtensionHost(e) {
    return this._actual.$startExtensionHost(e);
  }
  extensionTestsExecute() {
    return this._actual.$extensionTestsExecute();
  }
  activateByEvent(e, t, n = () => {}, i) {
    return n(`activateByEvent:${e}:start`), j5e(this._actual.$activateByEvent(e, t).finally(() => {
      n(`activateByEvent:${e}:end`);
    }), "Activate by event aborted", i);
  }
  activate(e, t) {
    return this._actual.$activate(e, t);
  }
  setRemoteEnvironment(e) {
    return this._actual.$setRemoteEnvironment(e);
  }
  updateRemoteConnectionData(e) {
    return this._actual.$updateRemoteConnectionData(e);
  }
  deltaExtensions(e) {
    return this._actual.$deltaExtensions(e);
  }
  dumpRecentEventLoopDelay() {
    return this._actual.$dumpRecentEventLoopDelay();
  }
  dumpActiveResources() {
    return this._actual.$dumpActiveResources();
  }
  dumpChildProcesses() {
    return this._actual.$dumpChildProcesses();
  }
  test_latency(e) {
    return this._actual.$test_latency(e);
  }
  test_up(e) {
    return this._actual.$test_up(e);
  }
  test_down(e) {
    return this._actual.$test_down(e);
  }
};
function x9b(e) {
  return e.type === "ok" ? {
    type: "ok",
    value: {
      ...e.value,
      authority: A9b(e.value.authority)
    }
  } : e;
}
function A9b(e) {
  return {
    ...e,
    connectTo: R9b(e.connectTo)
  };
}
function R9b(e) {
  return e.type === 0 ? new zdh(e.host, e.port) : new qdh(e.id);
}
I(), Ct(), we(), Qt(), Wi(), Fo();
var Xpe = class {
  constructor(e, t) {
    this._fileService = t, this._fileProvider = new fo(), this._disposables = new We(), this._proxy = e.getProxy(og.ExtHostFileSystem);
    const n = e.getProxy(og.ExtHostFileSystemInfo);
    for (const i of t.listCapabilities()) n.$acceptProviderInfos(Ae.from({
      scheme: i.scheme,
      path: "/dummy"
    }), i.capabilities);
    this._disposables.add(t.onDidChangeFileSystemProviderRegistrations(i => n.$acceptProviderInfos(Ae.from({
      scheme: i.scheme,
      path: "/dummy"
    }), i.provider?.capabilities ?? null))), this._disposables.add(t.onDidChangeFileSystemProviderCapabilities(i => n.$acceptProviderInfos(Ae.from({
      scheme: i.scheme,
      path: "/dummy"
    }), i.provider.capabilities)));
  }
  dispose() {
    this._disposables.dispose(), this._fileProvider.dispose();
  }
  async $registerFileSystemProvider(e, t, n, i) {
    this._fileProvider.set(e, new M9b(this._fileService, t, n, i, e, this._proxy));
  }
  $unregisterProvider(e) {
    this._fileProvider.deleteAndDispose(e);
  }
  $onFileSystemChange(e, t) {
    const n = this._fileProvider.get(e);
    if (!n) throw new Error("Unknown file provider");
    n.$onFileSystemChange(t);
  }
  async $stat(e) {
    try {
      const t = await this._fileService.stat(Ae.revive(e));
      return {
        ctime: t.ctime,
        mtime: t.mtime,
        size: t.size,
        permissions: t.readonly ? B9e.Readonly : void 0,
        type: Xpe._asFileType(t)
      };
    } catch (t) {
      return Xpe._handleError(t);
    }
  }
  async $readdir(e) {
    try {
      const t = await this._fileService.resolve(Ae.revive(e), {
        resolveMetadata: !1
      });
      if (!t.isDirectory) {
        const n = new Error(t.name);
        throw n.name = xb.FileNotADirectory, n;
      }
      return t.children ? t.children.map(n => [n.name, Xpe._asFileType(n)]) : [];
    } catch (t) {
      return Xpe._handleError(t);
    }
  }
  static _asFileType(e) {
    let t = 0;
    return e.isFile ? t += GP.File : e.isDirectory && (t += GP.Directory), e.isSymbolicLink && (t += GP.SymbolicLink), t;
  }
  async $readFile(e) {
    try {
      return (await this._fileService.readFile(Ae.revive(e))).value;
    } catch (t) {
      return Xpe._handleError(t);
    }
  }
  async $writeFile(e, t) {
    try {
      await this._fileService.writeFile(Ae.revive(e), t);
    } catch (n) {
      return Xpe._handleError(n);
    }
  }
  async $rename(e, t, n) {
    try {
      await this._fileService.move(Ae.revive(e), Ae.revive(t), n.overwrite);
    } catch (i) {
      return Xpe._handleError(i);
    }
  }
  async $copy(e, t, n) {
    try {
      await this._fileService.copy(Ae.revive(e), Ae.revive(t), n.overwrite);
    } catch (i) {
      return Xpe._handleError(i);
    }
  }
  async $mkdir(e) {
    try {
      await this._fileService.createFolder(Ae.revive(e));
    } catch (t) {
      return Xpe._handleError(t);
    }
  }
  async $delete(e, t) {
    try {
      return await this._fileService.del(Ae.revive(e), t);
    } catch (n) {
      return Xpe._handleError(n);
    }
  }
  async $realpath(e) {
    try {
      return (await this._fileService.resolve(Ae.revive(e), {
        resolveMetadata: !1
      })).resource;
    } catch (t) {
      return Xpe._handleError(t);
    }
  }
  static _handleError(e) {
    if (e instanceof qT) switch (e.fileOperationResult) {
      case 1:
        e.name = xb.FileNotFound;
        break;
      case 0:
        e.name = xb.FileIsADirectory;
        break;
      case 6:
        e.name = xb.NoPermissions;
        break;
      case 4:
        e.name = xb.FileExists;
        break;
    } else if (e instanceof Error) {
      const t = xYe(e);
      t !== xb.Unknown && (e.name = t);
    }
    throw e;
  }
  $ensureActivation(e) {
    return this._fileService.activateProvider(e);
  }
};
Xpe = re([Wg(zp.MainThreadFileSystem), C(1, Mi)], Xpe);
var M9b = class HQm {
  constructor(t, n, i, r, s, o) {
    this.readOnlyMessage = r, this._handle = s, this._proxy = o, this._onDidChange = new be(), this.onDidChangeFile = this._onDidChange.event, this.onDidChangeCapabilities = It.None, this.capabilities = i, this._registration = t.registerProvider(n, this);
  }
  dispose() {
    this._registration.dispose(), this._onDidChange.dispose();
  }
  watch(t, n) {
    const i = Math.random();
    return this._proxy.$watch(this._handle, i, t, n), en(() => {
      this._proxy.$unwatch(this._handle, i);
    });
  }
  $onFileSystemChange(t) {
    this._onDidChange.fire(t.map(HQm._createFileChange));
  }
  static _createFileChange(t) {
    return {
      resource: Ae.revive(t.resource),
      type: t.type
    };
  }
  async stat(t) {
    try {
      return await this._proxy.$stat(this._handle, t);
    } catch (n) {
      throw n;
    }
  }
  async readFile(t) {
    return (await this._proxy.$readFile(this._handle, t)).buffer;
  }
  async writeFile(t, n, i) {
    await this._proxy.$writeFile(this._handle, t, Ai.wrap(n), i);
  }
  delete(t, n) {
    return this._proxy.$delete(this._handle, t, n);
  }
  mkdir(t) {
    return this._proxy.$mkdir(this._handle, t);
  }
  readdir(t) {
    return this._proxy.$readdir(this._handle, t);
  }
  rename(t, n, i) {
    return this._proxy.$rename(this._handle, t, n, i);
  }
  copy(t, n, i) {
    return this._proxy.$copy(this._handle, t, n, i);
  }
  open(t, n) {
    return this._proxy.$open(this._handle, t, n);
  }
  close(t) {
    return this._proxy.$close(this._handle, t);
  }
  async read(t, n, i, r, s) {
    const o = await this._proxy.$read(this._handle, t, n, s);
    return i.set(o.buffer, r), o.byteLength;
  }
  write(t, n, i, r, s) {
    return this._proxy.$write(this._handle, t, n, Ai.wrap(i).slice(r, r + s));
  }
};
I(), we(), Wi(), ut(), bp(), gn(), Lr(), jc(), Zp(), Vn(), ni(), Xn(), jr(), ul(), Qt(), I(), nt();
var VZo = vn("fileWatchRecordingService");
k8(), Tp(), Ks(), I(), we(), Wi(), nt(), Mn(), Xn(), ul(), di(), jr(), Ks(), I(), Ui(), Ls(), eo(), _4(), fv();
function $3p(e) {
  const t = oEe(e);
  return t === "none" ? "local" : t;
}
function H3p(e = Date.now()) {
  return {
    id: zn(),
    startedAt: e,
    batches: 0,
    added: 0,
    updated: 0,
    deleted: 0,
    sourceBuckets: new Map()
  };
}
function D9b(e) {
  const t = e.toLowerCase();
  return t.includes("/node_modules/.pnpm/") ? "node_modules/.pnpm" : t.includes("/node_modules/") ? "node_modules" : t.includes("/.git/") ? ".git" : t.includes("/.build/") ? ".build" : t.includes("/out/") ? "out" : "other";
}
function P9b(e, t) {
  return Array.from(e.entries()).sort((n, i) => i[1] - n[1]).slice(0, t);
}
function L9b(e, t) {
  return t.ignoreCase ? jb(e, t.path) || WKe(e, t.pathWithSeparator) : e === t.path || e.startsWith(t.pathWithSeparator);
}
var N9b = class {
    constructor(e, t, n, i, r) {
      this._logService = e, this._uriIdentityService = t, this._workspaceContextService = n, this._extHostType = i, this._config = r, this._window = H3p(), this._lastReportAt = 0;
    }
    recordBatch(e, t = Date.now()) {
      e.created.length + e.changed.length + e.deleted.length !== 0 && (t - this._window.startedAt > this._config.window_ms && (this._window = H3p(t)), this._recordWindowEvents(e), this._maybeReportWindow(t));
    }
    _recordWindowEvents(e) {
      this._window.batches++, this._window.added += e.created.length, this._window.updated += e.changed.length, this._window.deleted += e.deleted.length;
      const t = this._snapshotFolderKeys();
      this._recordSourceBuckets(e.created, t), this._recordSourceBuckets(e.changed, t), this._recordSourceBuckets(e.deleted, t);
    }
    _snapshotFolderKeys() {
      const e = this._workspaceContextService.getWorkspace().folders,
        t = [];
      for (let n = 0; n < e.length; n++) {
        const i = e[n].uri,
          r = i.path;
        t.push({
          index: n,
          scheme: i.scheme,
          authority: i.authority,
          path: r,
          pathWithSeparator: r.endsWith("/") ? r : `${r}/`,
          ignoreCase: this._uriIdentityService.extUri.ignorePathCasing(i)
        });
      }
      return t;
    }
    _recordSourceBuckets(e, t) {
      for (const n of e) {
        const i = this._getSourceBucket(n, t);
        this._window.sourceBuckets.set(i, (this._window.sourceBuckets.get(i) ?? 0) + 1);
      }
    }
    _getSourceBucket(e, t) {
      const n = e.path ?? "",
        i = D9b(n),
        r = e.authority ?? "";
      for (const s of t) if (s.scheme === e.scheme && ogt(s.authority, r) && L9b(n, s)) return `workspace:${s.index}:${i}`;
      return `outside_workspace:${i}`;
    }
    _maybeReportWindow(e) {
      this._window.added + this._window.updated + this._window.deleted < this._config.min_events || e - this._lastReportAt < this._config.report_throttle_ms || (this._lastReportAt = e, this._reportWindow(this._window, e));
    }
    _reportWindow(e, t) {
      const n = t - e.startedAt,
        i = e.added + e.updated + e.deleted,
        r = P9b(e.sourceBuckets, this._config.top_buckets),
        s = r.map(([a, c]) => `  ${a}: ${c}`).join(`
`),
        o = [`Burst ID: ${e.id}`, `Events: ${i}`, `Batches: ${e.batches}`, `Elapsed ms: ${n}`, `Ext host type: ${this._extHostType}`, `Created: ${e.added}`, `Changed: ${e.updated}`, `Deleted: ${e.deleted}`, "", "Top redacted source buckets:", s || "  none"].join(`
`);
      this._logService.warn(`[FileWatcher] Forwarded file event storm detected: ${i} events in ${n}ms (burstId: ${e.id})`);
      try {
        u2(new Error(`[FileWatcher] Forwarded file event storm detected: ${i} events`), {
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
              burstId: e.id,
              totalEvents: i,
              batches: e.batches,
              elapsedMs: n,
              created: e.added,
              changed: e.updated,
              deleted: e.deleted,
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
  O9b = "file_watcher_metrics",
  F9b = "file_watcher_forwarded_storm_config",
  W3p = vn("fileWatcherStormMonitorService"),
  qZo = class extends Ee {
    constructor(e, t, n, i, r, s) {
      if (super(), this._trackerErrorLogged = !1, !s.checkFeatureGate(O9b, {
        disableExposureLog: !0
      })) return;
      const o = new N9b(t, n, i, $3p(r.remoteAuthority), s.getDynamicConfig(F9b, {
        disableExposureLog: !0
      }));
      this._register(e.onDidFilesChange(a => {
        try {
          o.recordBatch({
            created: a.rawAdded,
            changed: a.rawUpdated,
            deleted: a.rawDeleted
          });
        } catch (c) {
          this._trackerErrorLogged || (this._trackerErrorLogged = !0, t.warn("Failed to record forwarded file watcher storm diagnostic.", c));
        }
      }));
    }
    ensureMonitoring() {}
  };
qZo = re([C(0, Mi), C(1, Gn), C(2, xa), C(3, ei), C(4, nr), C(5, zr)], qZo), un(W3p, qZo, 1);
var B9b = "file_watcher_metrics",
  U9b = "renderer.file_watcher.raw_events_forwarded_to_exthost",
  $9b = "renderer.file_watcher.batches_forwarded_to_exthost",
  H9b = "renderer.file_watcher.forwarded_batch_size",
  W9b = "renderer.file_watcher.watcher_events",
  G9b = "renderer.file_watcher.exthost_dispatch_ms",
  j9b = "renderer.file_watcher.exthost_dispatch_batches",
  V9b = "renderer.file_watcher.exthost_dispatch_batch_ms",
  oJt = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      this._fileService = t, this._uriIdentService = c, this._logService = l, this._fileWatchRecordingService = u, this._metricsService = h, this._listener = new We(), this._watches = new fo(), this._isDisposed = !1, this._fileWatcherMetricErrorLogged = !1, this._proxy = e.getProxy(og.ExtHostFileSystemEventService);
      const f = e.extensionHostLabel ?? F0(e.extensionHostKind);
      this._extensionHostKind = F0(e.extensionHostKind), this._extHostType = $3p(a.remoteAuthority), this._fileWatcherMetricsEnabled = p.checkFeatureGate(B9b, {
        disableExposureLog: !0
      }), g.ensureMonitoring(), this._listener.add(u.registerExtensionHost(f)), this._listener.add(u.onDidChangeRecordingState(async y => {
        if (y) this._proxy.$startWatcherRecording();else {
          const w = await this._proxy.$stopWatcherRecording();
          this._fileWatchRecordingService.setWatcherStats(f, w.map(E => ({
            extensionHostLabel: f,
            watcherId: E.watcherId,
            extensionId: E.extensionId,
            pattern: E.pattern,
            createdAt: E.createdAt,
            eventsConsumed: E.eventsConsumed,
            eventsFiltered: E.eventsFiltered
          })));
        }
      })), u.isRecording && this._proxy.$startWatcherRecording(), this._listener.add(t.onDidFilesChange(y => {
        this._forwardFileEventBatch({
          created: y.rawAdded,
          changed: y.rawUpdated,
          deleted: y.rawDeleted
        });
      }));
      const v = this,
        b = new class {
          async participate(y, w, E, x, A) {
            if (E?.isUndoing) return;
            const M = new So(A),
              D = setTimeout(() => M.cancel(), x),
              L = await r.withProgress({
                location: 15,
                title: this._progressLabel(w),
                cancellable: !0,
                delay: Math.min(x / 2, 3e3)
              }, () => {
                const H = v._proxy.$onWillRunFileOperation(w, y, x, M.token);
                return Pk(H, M.token);
              }, () => {
                M.cancel();
              }).finally(() => {
                M.dispose(), clearTimeout(D);
              });
            if (!L || L.edit.edits.length === 0) return;
            const O = L.edit.edits.some(H => H.metadata?.needsConfirmation);
            let F = o.getBoolean(oJt.MementoKeyAdditionalEdits, 0);
            if (a.extensionTestsLocationURI && (F = !1), F === void 0) {
              let H;
              if (L.extensionNames.length === 1 ? w === 0 ? H = k(2755, null, L.extensionNames[0]) : w === 3 ? H = k(2756, null, L.extensionNames[0]) : w === 2 ? H = k(2757, null, L.extensionNames[0]) : H = k(2758, null, L.extensionNames[0]) : w === 0 ? H = k(2759, null, L.extensionNames.length) : w === 3 ? H = k(2760, null, L.extensionNames.length) : w === 2 ? H = k(2761, null, L.extensionNames.length) : H = k(2762, null, L.extensionNames.length), O) {
                const {
                  confirmed: B
                } = await s.confirm({
                  type: Ws.Info,
                  message: H,
                  primaryButton: k(2763, null),
                  cancelButton: k(2764, null)
                });
                if (F = !0, !B) return;
              } else {
                let B;
                (q => {
                  q[q.OK = 0] = "OK", q[q.Preview = 1] = "Preview", q[q.Cancel = 2] = "Cancel";
                })(B || (B = {}));
                const {
                  result: G,
                  checkboxChecked: j
                } = await s.prompt({
                  type: Ws.Info,
                  message: H,
                  buttons: [{
                    label: k(2765, null),
                    run: () => 0
                  }, {
                    label: k(2766, null),
                    run: () => 1
                  }],
                  cancelButton: {
                    label: k(2767, null),
                    run: () => 2
                  },
                  checkbox: {
                    label: k(2768, null)
                  }
                });
                if (G === 2) return;
                F = G === 1, j && o.store(oJt.MementoKeyAdditionalEdits, F, 0, 0);
              }
            }
            v._logService.info("[onWill-handler] applying additional workspace edit from extensions", L.extensionNames), await i.apply(sWe(L.edit, v._uriIdentService), {
              undoRedoGroupId: E?.undoRedoGroupId,
              showPreview: F
            });
          }
          _progressLabel(y) {
            switch (y) {
              case 0:
                return k(2769, null);
              case 2:
                return k(2770, null);
              case 3:
                return k(2771, null);
              case 1:
                return k(2772, null);
              case 4:
                return k(2773, null);
            }
          }
        }();
      this._listener.add(n.addFileOperationParticipant(b)), this._listener.add(n.onDidRunWorkingCopyFileOperation(y => this._proxy.$onDidRunFileOperation(y.operation, y.files)));
    }
    async $watch(e, t, n, i, r) {
      const s = Ae.revive(n),
        o = {
          ...i
        };
      if (o.recursive) try {
        (await this._fileService.stat(s)).isDirectory || (o.recursive = !1);
      } catch {}
      if (!this._isDisposed) if (r && !o.recursive) {
        this._logService.trace(`MainThreadFileSystemEventService#$watch(): request to start watching correlated (extension: ${e}, path: ${s.toString(!0)}, recursive: ${o.recursive}, session: ${t}, excludes: ${JSON.stringify(o.excludes)}, includes: ${JSON.stringify(o.includes)})`);
        const a = new We(),
          c = a.add(this._fileService.createWatcher(s, {
            ...o,
            recursive: !1
          }));
        if (a.add(c.onDidChange(l => {
          this._forwardFileEventBatch({
            session: t,
            created: l.rawAdded,
            changed: l.rawUpdated,
            deleted: l.rawDeleted
          });
        })), this._isDisposed) {
          a.dispose();
          return;
        }
        this._watches.set(t, a);
      } else {
        this._logService.trace(`MainThreadFileSystemEventService#$watch(): request to start watching uncorrelated (extension: ${e}, path: ${s.toString(!0)}, recursive: ${o.recursive}, session: ${t}, excludes: ${JSON.stringify(o.excludes)}, includes: ${JSON.stringify(o.includes)})`);
        const a = this._fileService.watch(s, o);
        if (this._isDisposed) {
          a.dispose();
          return;
        }
        this._watches.set(t, a);
      }
    }
    _forwardFileEventBatch(e) {
      this._recordForwardedFileEventBatch(e), this._proxy.$onFileEvent(e);
    }
    _recordForwardedFileEventBatch(e) {
      if (!this._fileWatcherMetricsEnabled) return;
      const t = e.created.length + e.changed.length + e.deleted.length;
      this._recordForwardedFileEvents("added", e.created.length), this._recordForwardedFileEvents("updated", e.changed.length), this._recordForwardedFileEvents("deleted", e.deleted.length), t !== 0 && (this._tryRecordFileWatcherDistribution({
        stat: H9b,
        value: t,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType
        }
      }), this._tryIncrementFileWatcherMetric({
        stat: $9b,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType
        }
      }));
    }
    _recordForwardedFileEvents(e, t) {
      t !== 0 && this._tryIncrementFileWatcherMetric({
        stat: U9b,
        value: t,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType,
          event_type: e
        }
      });
    }
    $unwatch(e) {
      this._watches.has(e) && (this._logService.trace(`MainThreadFileSystemEventService#$unwatch(): request to stop watching (session: ${e})`), this._watches.deleteAndDispose(e));
    }
    $reportWatcherEventMetrics(e) {
      if (this._fileWatcherMetricsEnabled) for (const t of e) t.value !== 0 && this._tryIncrementFileWatcherMetric({
        stat: W9b,
        value: t.value,
        tags: {
          extension_host_kind: this._extensionHostKind,
          ext_host_type: this._extHostType,
          extension_bucket: t.extensionBucket,
          event_type: t.eventType,
          outcome: t.outcome
        }
      });
    }
    $reportWatcherDispatchMetrics(e) {
      if (this._fileWatcherMetricsEnabled) {
        for (const t of e) if (t.dispatchBatches !== 0) {
          this._tryIncrementFileWatcherMetric({
            stat: G9b,
            value: t.dispatchMs,
            tags: {
              extension_host_kind: this._extensionHostKind,
              ext_host_type: this._extHostType
            }
          }), this._tryIncrementFileWatcherMetric({
            stat: j9b,
            value: t.dispatchBatches,
            tags: {
              extension_host_kind: this._extensionHostKind,
              ext_host_type: this._extHostType
            }
          });
          for (const n of t.dispatchDurationSamplesMs) this._tryRecordFileWatcherDistribution({
            stat: V9b,
            value: n,
            tags: {
              extension_host_kind: this._extensionHostKind,
              ext_host_type: this._extHostType
            }
          });
        }
      }
    }
    _tryIncrementFileWatcherMetric(e) {
      try {
        this._metricsService.increment(e);
      } catch (t) {
        this._fileWatcherMetricErrorLogged || (this._fileWatcherMetricErrorLogged = !0, this._logService.warn("Failed to record file watcher metric.", t));
      }
    }
    _tryRecordFileWatcherDistribution(e) {
      try {
        this._metricsService.distribution(e);
      } catch (t) {
        if (this._fileWatcherMetricErrorLogged) return;
        this._fileWatcherMetricErrorLogged = !0, this._logService.warn("Failed to record file watcher metric.", t);
      }
    }
    dispose() {
      this._isDisposed = !0, this._listener.dispose(), this._watches.dispose();
    }
  };
oJt.MementoKeyAdditionalEdits = "file.particpants.additionalEdits", oJt = re([Wg(zp.MainThreadFileSystemEventService), C(1, Mi), C(2, RH), C(3, wL), C(4, Om), C(5, Mc), C(6, _n), C(7, nr), C(8, xa), C(9, Gn), C(10, VZo), C(11, yp), C(12, zr), C(13, W3p)], oJt), Ye(class extends vt {
  constructor() {
    super({
      id: "files.participants.resetChoice",
      title: {
        value: k(2774, null),
        original: "Reset choice for 'File operation needs preview'"
      },
      f1: !0
    });
  }
  run(t) {
    t.get(_n).remove(oJt.MementoKeyAdditionalEdits, 0);
  }
}), I(), ii(), Ct(), we(), lc(), f2(), bu(), Qt(), Vp(), El(), VT(), Ih(), ul(), I(), br(), Fo(), r$(), kg(), lc(), P5t(), f2(), E6(), bu(), qn(), I(), Ag();
var gQ = Symbol("unset"),
  aJt = class {
    constructor() {
      this.root = new zZo(), this._size = 0;
    }
    get size() {
      return this._size;
    }
    get nodes() {
      return this.root.children?.values() || ba.empty();
    }
    get entries() {
      return this.root.children?.entries() || ba.empty();
    }
    insert(e, t, n) {
      this.opNode(e, i => i._value = t, n);
    }
    mutate(e, t) {
      this.opNode(e, n => n._value = t(n._value === gQ ? void 0 : n._value));
    }
    mutatePath(e, t) {
      this.opNode(e, () => {}, n => t(n));
    }
    delete(e) {
      const t = this.getPathToKey(e);
      if (!t) return;
      let n = t.length - 1;
      const i = t[n].node._value;
      if (i !== gQ) {
        for (this._size--, t[n].node._value = gQ; n > 0; n--) {
          const {
            node: r,
            part: s
          } = t[n];
          if (r.children?.size || r._value !== gQ) break;
          t[n - 1].node.children.delete(s);
        }
        return i;
      }
    }
    *deleteRecursive(e) {
      const t = this.getPathToKey(e);
      if (!t) return;
      const n = t[t.length - 1].node;
      for (let i = t.length - 1; i > 0; i--) {
        const r = t[i - 1];
        if (r.node.children.delete(t[i].part), r.node.children.size > 0 || r.node._value !== gQ) break;
      }
      for (const i of G3p(n)) i._value !== gQ && (this._size--, yield i._value);
      n === this.root && (this.root._value = gQ, this.root.children = void 0);
    }
    find(e) {
      let t = this.root;
      for (const n of e) {
        const i = t.children?.get(n);
        if (!i) return;
        t = i;
      }
      return t._value === gQ ? void 0 : t._value;
    }
    hasKeyOrParent(e) {
      let t = this.root;
      for (const n of e) {
        const i = t.children?.get(n);
        if (!i) return !1;
        if (i._value !== gQ) return !0;
        t = i;
      }
      return !1;
    }
    hasKeyOrChildren(e) {
      let t = this.root;
      for (const n of e) {
        const i = t.children?.get(n);
        if (!i) return !1;
        t = i;
      }
      return !0;
    }
    hasKey(e) {
      let t = this.root;
      for (const n of e) {
        const i = t.children?.get(n);
        if (!i) return !1;
        t = i;
      }
      return t._value !== gQ;
    }
    getPathToKey(e) {
      const t = [{
        part: "",
        node: this.root
      }];
      let n = 0;
      for (const i of e) {
        const r = t[n].node.children?.get(i);
        if (!r) return;
        t.push({
          part: i,
          node: r
        }), n++;
      }
      return t;
    }
    opNode(e, t, n) {
      let i = this.root;
      for (const o of e) {
        if (i.children) {
          if (i.children.has(o)) i = i.children.get(o);else {
            const a = new zZo();
            i.children.set(o, a), i = a;
          }
        } else {
          const a = new zZo();
          i.children = new Map([[o, a]]), i = a;
        }
        n?.(i);
      }
      const r = i._value === gQ ? 0 : 1;
      t(i);
      const s = i._value === gQ ? 0 : 1;
      this._size += s - r;
    }
    *values() {
      for (const {
        _value: e
      } of G3p(this.root)) e !== gQ && (yield e);
    }
  };
function* G3p(e) {
  const t = [e];
  for (; t.length > 0;) {
    const n = t.pop();
    if (yield n, n.children) for (const i of n.children.values()) t.push(i);
  }
}
var zZo = class {
  constructor() {
    this._value = gQ;
  }
  get value() {
    return this._value === gQ ? void 0 : this._value;
  }
  set value(e) {
    this._value = e === void 0 ? gQ : e;
  }
};
Ir(), Qt(), eo(), rr(), x9e(), Vp(), W_(), Nc(), dd(), I();
var RS = class fke {
  constructor(t, n = t.length) {
    if (this.path = t, this.viewEnd = n, t.length === 0 || n < 1) throw new Error("cannot create test with empty path");
  }
  static fromExtHostTestItem(t, n, i = t.parent) {
    if (t._isRoot) return new fke([n]);
    const r = [t.id];
    for (let s = i; s && s.id !== n; s = s.parent) r.push(s.id);
    return r.push(n), new fke(r.reverse());
  }
  static isRoot(t) {
    return !t.includes("\0");
  }
  static root(t) {
    const n = t.indexOf("\0");
    return n === -1 ? t : t.slice(0, n);
  }
  static fromString(t) {
    return new fke(t.split("\0"));
  }
  static join(t, n) {
    return new fke([...t.path, n]);
  }
  static split(t) {
    return t.split("\0");
  }
  static joinToString(t, n) {
    return t.toString() + "\0" + n;
  }
  static parentId(t) {
    const n = t.lastIndexOf("\0");
    return n === -1 ? void 0 : t.slice(0, n);
  }
  static localId(t) {
    const n = t.lastIndexOf("\0");
    return n === -1 ? t : t.slice(n + 1);
  }
  static isChild(t, n) {
    return n[t.length] === "\0" && n.startsWith(t);
  }
  static compare(t, n) {
    return t === n ? 0 : fke.isChild(t, n) ? 2 : fke.isChild(n, t) ? 3 : 1;
  }
  static getLengthOfCommonPrefix(t, n) {
    if (t === 0) return 0;
    let i = 0;
    for (; i < t - 1;) {
      for (let r = 1; r < t; r++) {
        const s = n(r - 1),
          o = n(r);
        if (s.path[i] !== o.path[i]) return i;
      }
      i++;
    }
    return i;
  }
  get rootId() {
    return new fke(this.path, 1);
  }
  get parentId() {
    return this.viewEnd > 1 ? new fke(this.path, this.viewEnd - 1) : void 0;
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
    for (let t = 1; t <= this.viewEnd; t++) yield new fke(this.path, t);
  }
  *idsToRoot() {
    for (let t = this.viewEnd; t > 0; t--) yield new fke(this.path, t);
  }
  compare(t) {
    if (typeof t == "string") return fke.compare(this.toString(), t);
    for (let n = 0; n < t.viewEnd && n < this.viewEnd; n++) if (t.path[n] !== this.path[n]) return 1;
    return t.viewEnd > this.viewEnd ? 2 : t.viewEnd < this.viewEnd ? 3 : 0;
  }
  toJSON() {
    return this.toString();
  }
  toString() {
    if (!this.stringifed) {
      this.stringifed = this.path[0];
      for (let t = 1; t < this.viewEnd; t++) this.stringifed += "\0", this.stringifed += this.path[t];
    }
    return this.stringifed;
  }
};
I(), Qt(), ya(), rr(), ut();
var j3p = {
    0: "unset",
    1: "queued",
    2: "running",
    3: "passed",
    4: "failed",
    5: "skipped",
    6: "errored"
  },
  V3p = {
    2: k(11263, null),
    4: k(11264, null),
    8: k(11265, null)
  },
  q9b = [2, 4, 8, 16, 32, 64],
  cJt;