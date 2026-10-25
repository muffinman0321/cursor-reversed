var NO,
  ra,
  yZe = g({
    "extensionMonitorMainService.js"() {
      "use strict";

      p(), le(), j(), $e(), oe(), gr(), Le(), ze(), Vd(), te(), Ja(), uf(), Cr(), Fi(), Nge(), Se(), tt(), _c(), ks(), NO = "issue.extensionMonitorWindowState", ra = class extends Y {
        constructor(e, t, n, r, s, i, a) {
          super(), this.userEnv = e, this._environmentMainService = t, this._logService = n, this.protocolMainService = r, this._stateService = s, this._cssDevelopmentService = i, this._requestService = a, this._monitorWindowByWorkbenchId = new Map(), this._workbenchIdByMonitorWindowId = new Map(), this._monitorWindowDisposables = new Map(), this._workbenchReadyPromises = new Map(), this._workbenchReadyResolvers = new Map(), this._openExtensionMonitorLocks = new Map(), this._pathTreeByExtHost = new Map(), this._profilersByWorkbench = new Map(), this._extensionDataByWorkbench = new Map(), this._extensionProcessesByWorkbench = new Map(), this._refreshIntervalByWorkbench = this._register(new ii()), this._activeRefreshPromiseByWorkbench = new Map(), this._pendingProcessSpawnTimeouts = this._register(new ii()), this._registerWorkbenchHandler = (o, l) => {
            const d = o.sender.id;
            this._registerWorkbench(d, l);
          }, this._unregisterWorkbenchHandler = o => {
            const l = o.sender.id;
            this._unregisterWorkbench(l);
          }, this._closeExtensionMonitorHandler = o => {
            const l = o.sender.id,
              d = this._workbenchIdByMonitorWindowId.get(l);
            if (d) try {
              this._closeExtensionMonitorWindow(d);
            } catch (u) {
              this._logService.error("[ExtensionMonitor] Error closing specific explorer:", u);
            } else this._logService.warn(`[ExtensionMonitor] Could not find parent for monitor window ${l}`);
          }, this._extensionProcessSpawnedHandler = (o, l) => {
            const d = o.sender.id;
            this._handleProcessSpawned(l, d);
          }, this._registerListeners();
        }
        dispose() {
          super.dispose();
          const e = Array.from(this._extensionDataByWorkbench.keys());
          for (const t of e) this._unregisterWorkbenchSync(t);
          this._monitorWindowDisposables.forEach(t => t.dispose()), this._monitorWindowDisposables.clear();
        }
        async openExtensionMonitor(e) {
          const t = PO.getFocusedWindow();
          if (!t) {
            this._logService.warn("[ExtensionMonitor] No focused window found to use as parent");
            return;
          }
          const n = t.id,
            r = this._openExtensionMonitorLocks.get(n);
          if (r) {
            this._logService.info(`[ExtensionMonitor] Another openExtensionMonitor call is already in progress for workbench ${n}`), await r;
            const a = this._monitorWindowByWorkbenchId.get(n);
            if (a && !a.isDestroyed()) {
              this._logService.info(`[ExtensionMonitor] Extension monitor already exists for parent window ${n}, focusing it`), this._focusWindow(a);
              return;
            }
          }
          let s;
          const i = new Promise(a => {
            s = a;
          });
          this._openExtensionMonitorLocks.set(n, i);
          try {
            await this._doOpenExtensionMonitor(t, e);
          } finally {
            this._openExtensionMonitorLocks.delete(n), s();
          }
        }
        async _doOpenExtensionMonitor(e, t) {
          const n = e.id;
          await this._ensureWorkbenchReady(n);
          const r = this._monitorWindowByWorkbenchId.get(n);
          if (r && !r.isDestroyed()) {
            this._logService.info(`[ExtensionMonitor] Extension monitor already exists for parent window ${n}, focusing it`), this._focusWindow(r);
            return;
          }
          const s = this._profilersByWorkbench.get(n);
          await s?.localProfiler?.start(), await s?.remoteProfiler?.start(), await this._startRefreshIntervals(n);
          const i = new Te(),
            a = i.add(this.protocolMainService.createIPCObjectUrl()),
            o = this._stateService.getItem(`${NO}.${n}`, void 0),
            l = SZe(o) ? o : this._getWindowPosition(e, 800, 500);
          let d;
          try {
            d = this._createBrowserWindow(l, a, {
              backgroundColor: t.styles.backgroundColor,
              title: E(2016, null),
              zoomLevel: t.zoomLevel,
              alwaysOnTop: !0
            }, "extension-monitor"), this._monitorWindowDisposables.set(d.id, i), d.on("close", () => {
              this._cleanUpExtensionMonitor(n).catch(m => {
                this._logService.error("[ExtensionMonitor] Error during monitor window cleanup:", m);
              });
            });
            const u = () => {
              if (d.isDestroyed()) return;
              const m = d.getSize(),
                f = d.getPosition();
              if (!m || !f) return;
              const v = {
                width: m[0],
                height: m[1],
                x: f[0],
                y: f[1]
              };
              this._stateService.setItem(`${NO}.${n}`, v);
            };
            i.add(ge(() => {
              d.isDestroyed() || (d.off("moved", u), d.off("resized", u));
            })), d.on("moved", u), d.on("resized", u), a.update({
              appRoot: this._environmentMainService.appRoot,
              windowId: d.id,
              userEnv: this.userEnv,
              data: t,
              product: Qn,
              nls: {
                messages: Qv(),
                language: Um()
              },
              cssModules: this._cssDevelopmentService.isEnabled ? await this._cssDevelopmentService.getCssModules() : void 0
            }), d.loadURL(Yt.asBrowserUri(`vs/code/electron-sandbox/extensionMonitor/extensionMonitor${this._environmentMainService.isBuilt ? "" : "-dev"}.html`).toString(!0)), this._monitorWindowByWorkbenchId.set(n, d), this._workbenchIdByMonitorWindowId.set(d.webContents.id, n), this._focusWindow(d);
          } catch (u) {
            throw i.dispose(), u;
          }
        }
        _registerListeners() {
          const e = async t => {
            const n = t.sender.id,
              r = this._workbenchIdByMonitorWindowId.get(n);
            if (!r) {
              this._logService.warn(`[ExtensionMonitor] No parent window ID found for monitor window ${n}`), this._safeSend(t, "vscode:listAllExtensionsResponse", {
                hosts: []
              });
              return;
            }
            const s = this._getParentWindow(r);
            if (s && !s.isDestroyed()) {
              if (this._extensionDataByWorkbench.get(r)) {
                const a = await this._getPreparedExtensionMonitorData(r);
                this._safeSend(t, "vscode:listAllExtensionsResponse", a);
              } else this._safeSend(t, "vscode:listAllExtensionsResponse", {
                hosts: []
              });
            } else this._logService.warn("[ExtensionMonitor] No parent window available to request extension data from"), this._safeSend(t, "vscode:listAllExtensionsResponse", {
              hosts: []
            });
          };
          this._register(ge(() => {
            ke.removeListener("vscode:registerWorkbenchExtensionHosts", this._registerWorkbenchHandler), ke.removeListener("vscode:unregisterWorkbenchExtensionHosts", this._unregisterWorkbenchHandler), ke.removeListener("vscode:listAllExtensions", e), ke.removeListener("vscode:closeExtensionMonitor", this._closeExtensionMonitorHandler), ke.removeListener("vscode:extensionProcessSpawned", this._extensionProcessSpawnedHandler);
          })), ke.on("vscode:registerWorkbenchExtensionHosts", this._registerWorkbenchHandler), ke.on("vscode:unregisterWorkbenchExtensionHosts", this._unregisterWorkbenchHandler), ke.on("vscode:listAllExtensions", e), ke.on("vscode:closeExtensionMonitor", this._closeExtensionMonitorHandler), ke.on("vscode:extensionProcessSpawned", this._extensionProcessSpawnedHandler);
        }
        _getWindowPosition(e, t, n) {
          let r;
          const s = gf.getAllDisplays();
          if (s.length === 1) r = s[0];else {
            if (q) {
              const o = gf.getCursorScreenPoint();
              r = gf.getDisplayNearestPoint(o);
            }
            !r && e && (r = gf.getDisplayMatching(e.getBounds())), r || (r = gf.getPrimaryDisplay() || s[0]);
          }
          const i = r.bounds,
            a = {
              width: t,
              height: n,
              x: i.x + i.width / 2 - t / 2,
              y: i.y + i.height / 2 - n / 2
            };
          return i.width > 0 && i.height > 0 && (a.x < i.x && (a.x = i.x), a.y < i.y && (a.y = i.y), a.x > i.x + i.width && (a.x = i.x), a.y > i.y + i.height && (a.y = i.y), a.width > i.width && (a.width = i.width), a.height > i.height && (a.height = i.height)), a;
        }
        _focusWindow(e) {
          e.isMinimized() && e.restore(), e.focus();
        }
        _createBrowserWindow(e, t, n, r) {
          const s = {
              fullscreen: !1,
              skipTaskbar: !1,
              resizable: !0,
              width: e.width,
              height: e.height,
              minWidth: 300,
              minHeight: 200,
              x: e.x,
              y: e.y,
              title: n.title,
              backgroundColor: n.backgroundColor || ra.DEFAULT_BACKGROUND_COLOR,
              webPreferences: {
                preload: Yt.asFileUri("vs/base/parts/sandbox/electron-sandbox/preload.js").fsPath,
                additionalArguments: [`--vscode-window-config=${t.resource.toString()}`],
                v8CacheOptions: this._environmentMainService.useCodeCache ? "bypassHeatCheck" : "none",
                enableWebSQL: !1,
                spellcheck: !1,
                zoomFactor: NC(n.zoomLevel),
                sandbox: !0
              },
              alwaysOnTop: n.alwaysOnTop,
              experimentalDarkMode: !0
            },
            i = new PO(s);
          return i.setMenuBarVisibility(!1), i;
        }
        _safeSend(e, t, ...n) {
          e.sender.isDestroyed() || e.sender.send(t, ...n);
        }
        _getParentWindow(e) {
          return PO.getAllWindows().find(n => n.id === e) || null;
        }
        async _ensureWorkbenchReady(e) {
          let t = this._workbenchReadyPromises.get(e);
          if (t) {
            await t;
            return;
          }
          t = new Promise(n => {
            this._workbenchReadyResolvers.set(e, n);
          }), this._workbenchReadyPromises.set(e, t), await t;
        }
        async _cleanUpExtensionMonitor(e) {
          const t = this._monitorWindowByWorkbenchId.get(e);
          if (!t) return;
          const n = t.webContents.id,
            r = t.id;
          this._monitorWindowByWorkbenchId.delete(e), this._workbenchIdByMonitorWindowId.delete(n), await this._stopRefreshIntervals(e);
          const s = this._profilersByWorkbench.get(e);
          s?.localProfiler?.stop(), s?.remoteProfiler?.stop();
          const i = this._monitorWindowDisposables.get(r);
          i && (i.dispose(), this._monitorWindowDisposables.delete(r));
        }
        _cleanUpExtensionMonitorSync(e) {
          const t = this._monitorWindowByWorkbenchId.get(e);
          if (!t) return;
          const n = t.webContents.id,
            r = t.id;
          this._monitorWindowByWorkbenchId.delete(e), this._workbenchIdByMonitorWindowId.delete(n), this._stopRefreshIntervalsSync(e);
          const s = this._profilersByWorkbench.get(e);
          s && (s.localProfiler?.stop().catch(a => {
            this._logService.error("[ExtensionMonitor] Error stopping local profiler during sync disposal:", a);
          }), s.remoteProfiler?.stop().catch(a => {
            this._logService.error("[ExtensionMonitor] Error stopping remote profiler during sync disposal:", a);
          }));
          const i = this._monitorWindowDisposables.get(r);
          i && (i.dispose(), this._monitorWindowDisposables.delete(r));
        }
        async _registerWorkbench(e, t) {
          if (!this._workbenchReadyPromises.has(e)) {
            const r = new Promise(s => {
              this._workbenchReadyResolvers.set(e, s);
            });
            this._workbenchReadyPromises.set(e, r);
          }
          await this._doRegisterWorkbench(e, t);
          const n = this._workbenchReadyResolvers.get(e);
          n && (n(), this._workbenchReadyResolvers.delete(e));
        }
        async _doRegisterWorkbench(e, t) {
          this._resetWindowData(e, t.localHosts, t.remoteHosts), this._logService.info(`[ExtensionMonitor] Workbench ${e} reset window data: ${t.localHosts.length} local hosts and ${t.remoteHosts.length} remote hosts`);
          const n = t.localHosts.map(i => {
              if (i.extHostPid) return {
                extensionHostId: i.extHostPid.toString(),
                webSocketPort: i.inspectInfo.port
              };
            }).filter(Hm),
            r = t.remoteHosts.map(i => {
              if (i.inspectInfo) return {
                extensionHostId: `remote:${i.inspectInfo.port}`,
                webSocketPort: i.inspectInfo.port
              };
            }).filter(Hm);
          this._logService.info(`[ExtensionMonitor] Workbench ${e} found ${n.length} local targets and ${r.length} remote targets`);
          const s = {};
          n.length > 0 && (s.localProfiler = new Mo(this._logService, this._requestService, n, (i, a) => this._getExtensionIdFromPath(i, a))), r.length > 0 && (s.remoteProfiler = new Mo(this._logService, this._requestService, r, (i, a) => this._getExtensionIdFromPath(i, a))), this._profilersByWorkbench.set(e, s);
        }
        async _unregisterWorkbench(e) {
          this._closeExtensionMonitorWindow(e), await this._cleanUpExtensionMonitor(e), this._unregisterWorkbenchCommon(e);
        }
        _unregisterWorkbenchSync(e) {
          this._closeExtensionMonitorWindow(e), this._cleanUpExtensionMonitorSync(e), this._unregisterWorkbenchCommon(e);
        }
        _unregisterWorkbenchCommon(e) {
          this._profilersByWorkbench.delete(e);
          const t = this._extensionDataByWorkbench.get(e);
          t && (t.localHosts.forEach((n, r) => {
            this._pathTreeByExtHost.delete(r);
          }), t.remoteHosts.forEach((n, r) => {
            this._pathTreeByExtHost.delete(r);
          })), this._extensionDataByWorkbench.delete(e), this._extensionProcessesByWorkbench.delete(e), this._activeRefreshPromiseByWorkbench.delete(e), this._pendingProcessSpawnTimeouts.deleteAndDispose(e);
        }
        async _startRefreshIntervals(e) {
          await this._stopRefreshIntervals(e);
          const t = () => {
            if (!this._extensionDataByWorkbench.has(e)) return;
            const n = Wn(async () => {
              if (!this._refreshIntervalByWorkbench.has(e)) return;
              const r = (async () => {
                try {
                  await Promise.all([this._refreshAllExtensionMetrics(e), this._refreshProcessData(e)]);
                } catch (s) {
                  this._logService.error(`[ExtensionMonitor] Error during refresh for workbench ${e}:`, s);
                }
              })();
              this._activeRefreshPromiseByWorkbench.set(e, r);
              try {
                await r;
              } finally {
                this._activeRefreshPromiseByWorkbench.delete(e), this._refreshIntervalByWorkbench.has(e) && t();
              }
            }, ra.REFRESH_INTERVAL_MS);
            this._refreshIntervalByWorkbench.set(e, n);
          };
          t();
        }
        async _stopRefreshIntervals(e) {
          this._refreshIntervalByWorkbench.deleteAndDispose(e);
          const t = this._activeRefreshPromiseByWorkbench.get(e);
          if (t) try {
            await t;
          } catch (n) {
            this._logService.error(`[ExtensionMonitor] Active refresh completed with error during cleanup: ${n}`);
          }
        }
        _stopRefreshIntervalsSync(e) {
          this._refreshIntervalByWorkbench.deleteAndDispose(e);
        }
        _closeExtensionMonitorWindow(e) {
          const t = this._monitorWindowByWorkbenchId.get(e);
          t && !t.isDestroyed() && t.close();
        }
        async _getPreparedExtensionMonitorData(e) {
          const t = this._extensionDataByWorkbench.get(e);
          if (!t) return {
            hosts: []
          };
          const n = this._getCleanExtensionData(e, t.localHosts),
            r = this._getCleanExtensionData(e, t.remoteHosts);
          return {
            hosts: [...n, ...r]
          };
        }
        _getCleanExtensionData(e, t) {
          const n = r => !!(r.metrics?.pctCPU && r.metrics.pctCPU > 0 || r.metrics?.pctExtHost && r.metrics.pctExtHost > 0 || r.metrics?.memKB && r.metrics.memKB > 0 || r.processes && r.processes.length > 0);
          return Array.from(t.entries()).map(([r, {
            extensions: s,
            hostSysMem: i,
            isRemote: a
          }]) => {
            const o = Array.from(s.entries()).map(([l, d]) => {
              const u = this._extensionProcessesByWorkbench.get(e)?.get(l);
              return {
                ...d,
                processes: u
              };
            });
            return {
              id: r,
              extensions: Array.from(o).filter(n),
              hostSysMem: i,
              isRemote: a
            };
          });
        }
        _resetWindowData(e, t, n) {
          const r = this._getMapFromHosts(t),
            s = this._getMapFromHosts(n);
          this._extensionDataByWorkbench.set(e, {
            localHosts: r,
            remoteHosts: s
          });
        }
        _getMapFromHosts(e) {
          const t = new Map();
          for (const {
            extHostPid: n,
            extensions: r,
            inspectInfo: s,
            isRemote: i
          } of e) {
            let a;
            if (i ? a = s ? `remote:${s.port}` : void 0 : a = n?.toString(), !a) continue;
            const o = Sa.forPaths(!1),
              l = new Map();
            for (const d of r) {
              const u = F.from(d.extensionLocation);
              o.set(u.fsPath, d.id), l.set(d.id, {
                staticInfo: d
              });
            }
            l.set("<ext-host-runtime>", {
              staticInfo: {
                id: "<ext-host-runtime>",
                name: "<ext-host-runtime>",
                extensionLocation: F.parse(""),
                isBuiltin: !0
              }
            }), t.set(a, {
              isRemote: i,
              inspectUrl: `http://localhost:${s.port}`,
              extensions: l
            }), this._pathTreeByExtHost.set(a, o);
          }
          return t;
        }
        async _refreshAllExtensionMetrics(e) {
          const t = this._extensionDataByWorkbench.get(e);
          if (!t) {
            this._logService.error(`[ExtensionMonitor] No extension data found for workbench ${e}`);
            return;
          }
          const n = this._profilersByWorkbench.get(e);
          if (!n) return;
          const r = [];
          n.localProfiler && r.push(this._refreshExtensionMetrics(n.localProfiler, t.localHosts)), n.remoteProfiler && r.push(this._refreshExtensionMetrics(n.remoteProfiler, t.remoteHosts)), await Promise.all(r);
        }
        async _refreshExtensionMetrics(e, t) {
          const n = await e.captureMetricsForAllHosts();
          for (const [r, s] of t.entries()) {
            const {
                extensions: i,
                inspectUrl: a
              } = s,
              o = n[r];
            if (Hm(o)) for (const [l, d] of i.entries()) if (o && o[l]) {
              const u = o[l];
              i.set(l, {
                staticInfo: d.staticInfo,
                metrics: u
              });
            } else i.set(l, {
              staticInfo: d.staticInfo
            });
          }
        }
        async _refreshProcessData(e) {
          const t = this._extensionProcessesByWorkbench.get(e),
            n = this._extensionDataByWorkbench.get(e);
          if (!t || !n || process.platform !== "darwin" && process.platform !== "linux") return;
          const r = Array.from(n.localHosts.keys()).map(a => Number(a)).filter(a => !isNaN(a));
          r.length !== n.localHosts.size && this._logService.error("[ExtensionMonitor] Some local extension host IDs are not numbers and could not be used as PIDs");
          const s = this._getUnixProcessesInfo(r).then(a => {
              a.forEach(({
                pid: o,
                memRssKB: l
              }) => {
                const d = o.toString(),
                  u = n.localHosts.get(d);
                u ? n.localHosts.set(d, {
                  ...u,
                  hostSysMem: l
                }) : this._logService.error(`[ExtensionMonitor] No extension host found for PID ${d} retrieved from 'ps'`);
              });
            }),
            i = Array.from(t.entries()).map(async ([a, o]) => {
              const l = await this._getUnixProcessesInfo(o.map(d => d.pid));
              t.set(a, l);
            });
          await Promise.all([...i, s]);
        }
        async _handleProcessSpawned(e, t) {
          if (process.platform !== "darwin" && process.platform !== "linux") return;
          let n = this._pendingProcessSpawnTimeouts.get(t);
          n || (n = new Te(), this._pendingProcessSpawnTimeouts.set(t, n)), Wn(() => {
            this._extensionDataByWorkbench.has(t) && this._getUnixProcessesInfo([e.spawnedPid]).then(r => {
              if (this._extensionDataByWorkbench.has(t) && r.length === 1) {
                const s = this._findExtensionIdFromStackTrace(e.stackTrace, e.extHostPid.toString());
                if (!s) {
                  this._logService.warn(`[ExtensionMonitor] No extension ID found for process ${e.spawnedPid} in stack trace: ${e.stackTrace}`);
                  return;
                }
                let i = this._extensionProcessesByWorkbench.get(t);
                if (i || (i = new Map(), this._extensionProcessesByWorkbench.set(t, i)), !i.has(s)) {
                  i.set(s, r);
                  return;
                }
                i.get(s).push(...r);
              }
            }).catch(r => {
              this._logService.error(`[ExtensionMonitor] Error getting processes info for PID ${e.spawnedPid}: ${r}`);
            });
          }, ra.PROCESS_SPAWN_SETTLING_TIME_MS, n);
        }
        async _getUnixProcessesInfo(e) {
          return new Promise((t, n) => {
            Dge("which ps", (r, s, i) => {
              if (r || i) return n(r || new Error(i.toString()));
              const a = s.trim();
              Dge(`${a} -p ${e.join(",")} -o pid,%cpu,rss,command`, (o, l, d) => {
                if (o) return t([]);
                const u = l.split(`
`).map(m => m.trim()).filter(m => m.length > 0);
                if (u.length > 1) {
                  const m = u[0].split(/\s+/),
                    f = [];
                  for (const v of u.slice(1)) {
                    const T = v.split(/\s+/),
                      S = T.slice(0, m.length - 1);
                    if (S.length !== m.length - 1) return n(new Error(`Invalid ps output line: "${v}"`));
                    const k = T.slice(m.length - 1).join(" "),
                      y = Number(S[1]),
                      b = Number(S[2]),
                      I = Number(T[0]);
                    isNaN(y) || isNaN(b) || isNaN(I) || f.push({
                      pid: I,
                      command: k,
                      pctCPU: y,
                      memRssKB: b
                    });
                  }
                  t(f);
                } else t([]);
              });
            });
          });
        }
        _getExtensionIdFromPath(e, t) {
          const n = e.startsWith("file://") ? F.parse(e).fsPath : F.file(e).fsPath,
            r = this._pathTreeByExtHost.get(t);
          if (r) return r.findSubstr(n);
        }
        _findExtensionIdFromStackTrace(e, t) {
          const n = e.split(`
`);
          for (const r of n) {
            let s = r.trim();
            if (s.startsWith("at")) {
              s = s.slice(s.indexOf("(") + 1, s.lastIndexOf(":"));
              const i = s.slice(0, s.lastIndexOf(":")),
                a = this._getExtensionIdFromPath(i, t);
              if (a) return a;
            }
          }
        }
      }, ra.DEFAULT_BACKGROUND_COLOR = "#1E1E1E", ra.REFRESH_INTERVAL_MS = 1e3, ra.PROCESS_SPAWN_SETTLING_TIME_MS = 3e3, ra = W([w(1, je), w(2, Z), w(3, Uu), w(4, _r), w(5, Gc), w(6, mi)], ra);
    }
  }),
  Oge,
  wZe = g({
    "extHostContinuousProfilingService.js"() {
      "use strict";

      p(), ne(), Oge = Q("extHostContinuousProfilingService");
    }
  });
function Lge(e) {
  const t = e.getKeyMap(),
    n = e.getCurrentKeyboardLayout();
  return {
    keyboardMapping: t,
    keyboardLayoutInfo: n
  };
}
var DO,
  o1,
  EZe = g({
    "keyboardLayoutMainService.js"() {
      "use strict";

      p(), oe(), re(), j(), ne(), Vt(), DO = Q("keyboardLayoutMainService"), o1 = class extends Y {
        constructor(e) {
          super(), this._onDidChangeKeyboardLayout = this._register(new N()), this.onDidChangeKeyboardLayout = this._onDidChangeKeyboardLayout.event, this._initPromise = null, this._keyboardLayoutData = null, e.when(3).then(() => this._initialize());
        }
        _initialize() {
          return this._initPromise || (this._initPromise = this._doInitialize()), this._initPromise;
        }
        async _doInitialize() {
          const e = await import("native-keymap");
          this._keyboardLayoutData = Lge(e), A5 || e.onDidChangeKeyboardLayout(() => {
            this._keyboardLayoutData = Lge(e), this._onDidChangeKeyboardLayout.fire(this._keyboardLayoutData);
          });
        }
        async getKeyboardLayoutData() {
          return await this._initialize(), this._keyboardLayoutData;
        }
      }, o1 = W([w(0, ft)], o1);
    }
  });
function Uge(e) {
  return `window:${e}`;
}
var xge = g({
    "electronMainProcessRendererConnection.js"() {
      "use strict";

      p();
    }
  }),
  ff,
  Fge = g({
    "url.js"() {
      "use strict";

      p(), ne(), ff = Q("urlService");
    }
  });
function bZe(e, t) {
  switch (e) {
    case Xr.Windows:
      return t === "x64" ? "win32-x64" : t === "arm64" ? "win32-arm64" : "unknown";
    case Xr.Linux:
      return t === "x64" ? "linux-x64" : t === "arm64" ? "linux-arm64" : t === "arm" ? "linux-armhf" : "unknown";
    case "alpine":
      return t === "x64" ? "alpine-x64" : t === "arm64" ? "alpine-arm64" : "unknown";
    case Xr.Mac:
      return t === "x64" ? "darwin-x64" : t === "arm64" ? "darwin-arm64" : "unknown";
    case Xr.Web:
      return "web";
  }
}
function RZe(e) {
  return e && typeof e == "object" && typeof e.id == "string" && (!e.uuid || typeof e.uuid == "string");
}
var Wge,
  OO,
  CZe,
  ws,
  IZe,
  AZe,
  MZe,
  PZe,
  NZe,
  DZe,
  c1 = g({
    "extensionManagement.js"() {
      "use strict";

      p(), oe(), Le(), ne(), Wge = "^([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$", OO = new RegExp(Wge), CZe = Q("extensionGalleryService"), ws = (e => (e.NotSigned = "NotSigned", e.Success = "Success", e.RequiredArgumentMissing = "RequiredArgumentMissing", e.InvalidArgument = "InvalidArgument", e.PackageIsUnreadable = "PackageIsUnreadable", e.UnhandledException = "UnhandledException", e.SignatureManifestIsMissing = "SignatureManifestIsMissing", e.SignatureManifestIsUnreadable = "SignatureManifestIsUnreadable", e.SignatureIsMissing = "SignatureIsMissing", e.SignatureIsUnreadable = "SignatureIsUnreadable", e.CertificateIsUnreadable = "CertificateIsUnreadable", e.SignatureArchiveIsUnreadable = "SignatureArchiveIsUnreadable", e.FileAlreadyExists = "FileAlreadyExists", e.SignatureArchiveIsInvalidZip = "SignatureArchiveIsInvalidZip", e.SignatureArchiveHasSameSignatureFile = "SignatureArchiveHasSameSignatureFile", e.PackageIntegrityCheckFailed = "PackageIntegrityCheckFailed", e.SignatureIsInvalid = "SignatureIsInvalid", e.SignatureManifestIsInvalid = "SignatureManifestIsInvalid", e.SignatureIntegrityCheckFailed = "SignatureIntegrityCheckFailed", e.EntryIsMissing = "EntryIsMissing", e.EntryIsTampered = "EntryIsTampered", e.Untrusted = "Untrusted", e.CertificateRevoked = "CertificateRevoked", e.SignatureIsNotValid = "SignatureIsNotValid", e.UnknownError = "UnknownError", e.PackageIsInvalidZip = "PackageIsInvalidZip", e.SignatureArchiveHasTooManyEntries = "SignatureArchiveHasTooManyEntries", e))(ws || {}), IZe = Q("extensionManagementService"), AZe = Q("IGlobalExtensionEnablementService"), MZe = Q("IExtensionTipsService"), PZe = Q("IAllowedExtensionsService"), NZe = k5(1942, "Extensions"), DZe = k5(1943, "Preferences");
    }
  });
function l1(e, t) {
  const n = t?.targetWindowId;
  if (n !== void 0 && Number.isSafeInteger(n) && n > 0) return n;
  const r = new URLSearchParams(e.query).get("windowId");
  if (r === null || !/^[1-9]\d*$/.test(r)) return;
  const s = Number(r);
  return Number.isSafeInteger(s) ? s : void 0;
}
function Bge(e) {
  const t = new URLSearchParams(e.query);
  return t.get("windowId") !== "_blank" ? e : (t.delete("windowId"), e.with({
    query: t.toString()
  }));
}
var LO = g({
  "protocolUrlWindowTarget.js"() {
    "use strict";

    p();
  }
});
function cl(e) {
  return !e.isExtensionDevelopmentHost && !e.isExtensionTestHost && !e.config?.shadowWindowForWorkspaceId && e.config?.windowInWindow === void 0;
}
function UO(e) {
  const t = e.getFocusedWindow();
  if (t?.isReady && cl(t)) return t.id;
  const n = e.getLastActiveWindow();
  return n?.isReady && cl(n) ? n.id : e.getWindows().find(r => r.isReady && cl(r))?.id;
}
function OZe(e) {
  return e.config?.glass !== !0 && cl(e);
}
function d1(e) {
  const t = e.uri.authority.toLowerCase();
  return e.uri.scheme === e.urlProtocol && OO.test(t) && !FO.has(t) && e.targetedWindowIsGlass !== !1;
}
function xO(e, t) {
  const n = e.authority.toLowerCase();
  return e.scheme === t && OO.test(n) && FO.has(n) && l1(e) === void 0 && new URLSearchParams(e.query).get("windowId") !== "_blank";
}
function Gge(e, t, n) {
  return n !== void 0 && xO(e, t) ? n : void 0;
}
function LZe(e, t, n) {
  return new URLSearchParams(e.query).get("windowId") !== "_blank" || !d1({
    uri: e,
    urlProtocol: n,
    targetedWindowIsGlass: void 0
  }) ? !1 : t.some(r => xO(r, n));
}
var FO,
  Vge,
  $ge,
  WO = g({
    "extensionProtocolUrlWindowRouting.js"() {
      "use strict";

      p(), le(), no(), c1(), LO(), gt(), FO = new Set(A6.map(e => e.toLowerCase())), Vge = class {
        constructor(e, t) {
          this.urlService = e, this.urlProtocol = t, this.sequencer = new B3();
        }
        enqueue(e, t, n) {
          return this.sequencer.queue(async () => {
            const r = t?.targetWindowId ?? Gge(e, this.urlProtocol, await n);
            return this.urlService.open(e, {
              ...t,
              targetWindowId: r
            });
          });
        }
      }, $ge = class {
        constructor(e, t, n, r, s) {
          this.windowsMainService = e, this.rendererUrlHandler = t, this.cli = n, this.urlProtocol = r, this.logService = s;
        }
        async route(e, t) {
          const n = l1(e, t),
            r = n === void 0 ? void 0 : this.windowsMainService.getWindowById(n),
            s = r && cl(r) ? r.config?.glass === !0 : void 0;
          if (d1({
            uri: e,
            urlProtocol: this.urlProtocol,
            targetedWindowIsGlass: s
          })) try {
            return await this.openInClassicWindow(e, t);
          } catch (i) {
            throw this.logService.error("ExtensionProtocolUrlWindowRouter#route(): failed to route extension URL to a classic window", i), i;
          }
        }
        async openInClassicWindow(e, t) {
          const n = t?.targetWindowId === void 0 && new URLSearchParams(e.query).get("windowId") === "_blank",
            r = await this.getOrOpenClassicWindow(n);
          if (!r) throw new Error("Failed to open a classic window for an extension URL");
          await r.ready(), r.focus(), this.logService.trace("ExtensionProtocolUrlWindowRouter#openInClassicWindow(): routing protocol URL to classic window", r.id);
          const s = n ? Bge(e) : e;
          if (!(await this.rendererUrlHandler.handleURL(s, {
            ...t,
            targetWindowId: r.id
          }))) throw new Error(`Classic window ${r.id} did not handle the extension URL`);
          return !0;
        }
        async getOrOpenClassicWindow(e) {
          const t = e ? void 0 : LC(this.windowsMainService.getWindows().filter(OZe));
          if (t) return t;
          if (e) return this.openClassicWindow();
          this.classicWindowPromise || (this.classicWindowPromise = this.openClassicWindow());
          const n = this.classicWindowPromise;
          try {
            return await n;
          } finally {
            this.classicWindowPromise === n && (this.classicWindowPromise = void 0);
          }
        }
        async openClassicWindow() {
          return (await this.windowsMainService.open({
            context: 6,
            cli: {
              ...this.cli,
              classic: !0,
              glass: !1
            },
            forceNewWindow: !0,
            forceEmpty: !0,
            gotoLineMode: !0
          })).at(0);
        }
      };
    }
  });
import { app as UZe } from "electron";