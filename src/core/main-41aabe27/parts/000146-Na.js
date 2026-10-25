function Na(e) {
  if (!e) return;
  const t = e.split("+");
  if (t.length < 2) return;
  const n = t[0];
  if (!n || n !== "background-composer") return;
  const r = t[1];
  if (r) return r;
}
var t1 = g({
  "bcIdFromAuthority.js"() {
    "use strict";

    p();
  }
});
import { BrowserWindow as n1, contentTracing as mf, screen as pf, webContents as uZe } from "electron";
import * as yge from "fs";
function EO(e, t, n) {
  if (!e || !t?.size) return !1;
  if (typeof e.pid == "number" && t.has(e.pid)) return e.children || (e.children = []), n.name = "remote agent", r1(n), e.children.push(n), !0;
  if (Array.isArray(e.children)) {
    for (const r of e.children) if (EO(r, t, n)) return !0;
  }
  return !1;
}
function r1(e) {
  if (e.isRemote = !0, typeof e.mem == "number" && (e.remoteMem = e.mem, e.mem = 0), Array.isArray(e.children)) for (const t of e.children) r1(t);
}
function mZe(e) {
  if (!e?.workspaceEntries?.length) return [];
  const t = new Set(),
    n = [];
  for (const r of e.workspaceEntries) t.has(r.workspaceId) || (t.add(r.workspaceId), n.push({
    workspaceId: r.workspaceId,
    displayName: r.displayName
  }));
  return n;
}
function bO(e) {
  return {
    ...e,
    children: void 0
  };
}
function RO(e, t = new Set()) {
  const n = bO(e);
  if (t.has(e)) return n;
  t.add(e);
  const r = [];
  for (const s of e.children ?? []) {
    if (t.has(s)) {
      r.push(bO(s));
      continue;
    }
    r.push(RO(s, t));
  }
  return t.delete(e), r.length && (n.children = r), n;
}
function wge(e, t, n = new Set()) {
  if (n.has(e)) return;
  n.add(e);
  const r = t.get(e.pid);
  if (r) return r;
  for (const s of e.children ?? []) {
    const i = wge(s, t, n);
    if (i) return i;
  }
}
function Ege(e, t = new Set()) {
  if (t.has(e)) return 0;
  t.add(e);
  let n = e.load;
  for (const r of e.children ?? []) n += Ege(r, t);
  return n;
}
function bge(e, t = new Set()) {
  if (t.has(e)) return 0;
  t.add(e);
  let n = e.mem;
  for (const r of e.children ?? []) n += bge(r, t);
  return n;
}
function Rge(e, t, n, r, s) {
  const i = r.reduce((l, d) => l + Ege(d), 0),
    a = r.reduce((l, d) => l + bge(d), 0),
    o = {
      name: `${t} processes`,
      cmd: "",
      pid: s,
      ppid: 0,
      load: i,
      mem: a,
      children: r
    };
  return o.isGroupRoot = !0, {
    workspaceId: e,
    displayName: t,
    isShared: n,
    rootProcess: o
  };
}
function pZe(e) {
  return typeof e != "object" || e === null ? !1 : "x" in e && "y" in e && "width" in e && "height" in e;
}
var CO,
  ol,
  Cge,
  IO,
  xu,
  hZe = g({
    "processMainService.js"() {
      "use strict";

      p(), Er(), j(), $e(), oe(), wO(), gr(), Le(), SA(), YG(), Ea(), ze(), Vd(), iZe(), dZe(), te(), qi(), Ja(), ht(), uf(), Cr(), Hi(), Fi(), t1(), gt(), CO = "issue.processExplorerWindowState", ol = "__shared__", Cge = "Shared", IO = /bc-[a-f0-9\-]{8,}/i, xu = class {
        constructor(e, t, n, r, s, i, a, o, l, d, u, m) {
          this.userEnv = e, this.environmentMainService = t, this.logService = n, this.diagnosticsService = r, this.diagnosticsMainService = s, this.dialogMainService = i, this.nativeHostMainService = a, this.protocolMainService = o, this.productService = l, this.stateService = d, this.cssDevelopmentService = u, this.windowsMainService = m, this.processExplorerWindow = null, this.processExplorerParentWindow = null, this.isProfiling = !1, this.profilerProcessLabels = new Map(), this.rendererProcessInventoryCollector = new Sge(), this.registerListeners();
        }
        registerListeners() {
          ke.on("vscode:listProcesses", async e => {
            const t = [];
            try {
              t.push({
                name: E(2176, null),
                rootProcess: await Lu(process.pid)
              });
              const n = await this.diagnosticsMainService.getMainDiagnostics(),
                r = await this.diagnosticsMainService.getRemoteDiagnostics({
                  includeProcesses: !0
                }),
                s = this.buildBcIdToPids(n),
                i = t[0]?.rootProcess;
              r.forEach(a => {
                if (kS(a)) {
                  this.logService.info(`[ProcessExplorer] Remote diagnostic error: ${a.hostName}`), t.push({
                    name: a.hostName,
                    rootProcess: a
                  });
                  return;
                }
                const o = a.hostName ? IO.exec(a.hostName) : null;
                if (o && a.processes) {
                  const l = o[0],
                    d = s.get(l);
                  let u = !1;
                  i && d?.length && (u = EO(i, new Set(d), a.processes)), u || t.push({
                    name: a.hostName,
                    rootProcess: a.processes
                  });
                } else a.processes && t.push({
                  name: a.hostName,
                  rootProcess: a.processes
                });
              });
            } catch (n) {
              this.logService.error(`Listing processes failed: ${n}`);
            }
            this.safeSend(e, "vscode:listProcessesResponse", t);
          }), ke.on("vscode:listProcessesForWorkspaces", async (e, t) => {
            const n = mZe(t),
              r = new Map();
            for (const l of n) r.set(l.workspaceId, {
              workspaceId: l.workspaceId,
              displayName: l.displayName,
              isShared: !1,
              children: []
            });
            r.set(ol, {
              workspaceId: ol,
              displayName: Cge,
              isShared: !0,
              children: []
            });
            try {
              const l = await Lu(process.pid),
                d = await this.diagnosticsMainService.getMainDiagnostics(),
                u = await this.diagnosticsMainService.getRemoteDiagnostics({
                  includeProcesses: !0
                }),
                m = this.buildBcIdToPids(d),
                f = new Map();
              for (const k of t?.workspaceEntries ?? []) {
                const y = Na(k.remoteAuthority);
                y && f.set(y, k.workspaceId);
              }
              const v = new Map();
              for (const [k, y] of m) {
                const b = f.get(k);
                if (b) for (const I of y) v.set(I, b);
              }
              const T = r.get(ol);
              T && T.children.push(bO(l));
              const S = [];
              for (const k of u) {
                if (kS(k)) {
                  this.logService.info(`[ProcessExplorer] Remote diagnostic error: ${k.hostName}`);
                  continue;
                }
                const b = (k.hostName ? IO.exec(k.hostName) : null)?.[0],
                  I = b ? f.get(b) : void 0;
                if (k.processes && b) {
                  const B = m.get(b);
                  (B?.length ? EO(l, new Set(B), k.processes) : !1) || (r1(k.processes), S.push({
                    workspaceId: I,
                    process: k.processes
                  }));
                  continue;
                }
                k.processes && (r1(k.processes), S.push({
                  workspaceId: I,
                  process: k.processes
                }));
              }
              for (const k of l.children ?? []) {
                const y = wge(k, v);
                ((y ? r.get(y) : void 0) ?? r.get(ol))?.children.push(RO(k));
              }
              for (const k of S) ((k.workspaceId ? r.get(k.workspaceId) : void 0) ?? r.get(ol))?.children.push(RO(k.process));
            } catch (l) {
              this.logService.error(`[ProcessExplorer] Listing workspace-grouped processes failed: ${l}`);
            }
            let s = -1;
            const i = [];
            for (const l of n) {
              const d = r.get(l.workspaceId);
              d && i.push(Rge(d.workspaceId, d.displayName, d.isShared, d.children, s--));
            }
            const a = r.get(ol);
            a && i.push(Rge(a.workspaceId, a.displayName, a.isShared, a.children, s--));
            const o = {
              groups: i
            };
            this.safeSend(e, "vscode:listProcessesForWorkspacesResponse", o);
          }), ke.on("vscode:workbenchCommand", (e, t) => {
            const {
              id: n,
              from: r,
              args: s
            } = t;
            if (n === "workbench.action.openDevToolsForBgWindow" && r === "processExplorer") {
              this.openDevToolsForPid(s[0]?.pid);
              return;
            }
            let i;
            switch (r) {
              case "processExplorer":
                i = this.processExplorerParentWindow;
                break;
              default:
                throw new Error(`Unexpected command source: ${r}`);
            }
            i?.webContents.send("vscode:runAction", {
              id: n,
              from: r,
              args: s
            });
          }), ke.on("vscode:closeProcessExplorer", e => {
            this.processExplorerWindow?.close();
          }), ke.on("vscode:pidToNameRequest", async e => {
            const t = await this.getKnownProcessLabels();
            this.safeSend(e, "vscode:pidToNameResponse", Array.from(t.entries()));
          });
        }
        async getKnownProcessLabels() {
          const e = await this.diagnosticsMainService.getMainDiagnostics(),
            t = new Map([[e.mainPID, `${this.productService.applicationName} main process`]]);
          try {
            this.addProcessTreeLabels(await Lu(process.pid), t);
          } catch (n) {
            this.logService.warn(`[ProcessMainService] Could not collect process tree labels: ${n instanceof Error ? n.message : String(n)}`);
          }
          for (const n of e.windows) {
            const r = Na(n.remoteAuthority);
            r ? t.set(n.pid, `bg-window (${r})`) : t.set(n.pid, `window [${n.id}] (${n.title})`);
          }
          for (const n of this.windowsMainService.getWindows()) {
            const r = n.browserView;
            if (r?.webContents && !r.webContents.isDestroyed()) {
              const s = r.webContents.getOSProcessId();
              if (!t.has(s)) {
                const i = Na(n.remoteAuthority);
                t.set(s, i ? `bg-window (${i})` : "bg-window");
              }
            }
          }
          this.addWebviewGuestLabels(t);
          for (const {
            pid: n,
            name: r,
            processTitle: s
          } of cr.getAll()) t.set(n, s || r);
          return t;
        }
        addWebviewGuestLabels(e) {
          for (const t of uZe.getAllWebContents()) {
            if (t.isDestroyed() || t.getType() !== "webview") continue;
            let n;
            try {
              n = t.getOSProcessId();
            } catch {
              continue;
            }
            const r = t.hostWebContents,
              s = r && !r.isDestroyed() ? this.windowsMainService.getWindowByWebContents(r) : void 0,
              i = sZe(t.getURL(), s?.id),
              a = e.get(n);
            e.set(n, a?.startsWith("browser webview") ? `${a}, ${_ge(t.getURL())}` : i);
          }
        }
        addProcessTreeLabels(e, t) {
          t.has(e.pid) || t.set(e.pid, this.getProcessTreeLabel(e));
          for (const n of e.children ?? []) this.addProcessTreeLabels(n, t);
        }
        getProcessTreeLabel(e) {
          return e.name.length > 0 ? e.name : e.cmd;
        }
        buildBcIdToPids(e) {
          const t = new Map(),
            n = (r, s) => {
              if (!r) return;
              const i = t.get(r);
              i ? i.push(s) : t.set(r, [s]);
            };
          for (const r of e.windows) n(Na(r.remoteAuthority), r.pid);
          for (const r of this.windowsMainService.getWindows()) {
            const s = r.browserView;
            s?.webContents && !s.webContents.isDestroyed() && n(Na(r.remoteAuthority), s.webContents.getOSProcessId());
          }
          return t;
        }
        async openProcessExplorer(e) {
          if (!this.processExplorerWindow && (this.processExplorerParentWindow = n1.getFocusedWindow(), this.processExplorerParentWindow)) {
            const t = new Te(),
              n = t.add(this.protocolMainService.createIPCObjectUrl()),
              r = this.stateService.getItem(CO, void 0),
              s = pZe(r) ? r : this.getWindowPosition(this.processExplorerParentWindow, 800, 500);
            this.processExplorerWindow = this.createBrowserWindow(s, n, {
              backgroundColor: e.styles.backgroundColor,
              title: e.mode === "workspaceGroups" ? E(2177, null) : E(2178, null),
              zoomLevel: e.zoomLevel,
              alwaysOnTop: !0
            }, "process-explorer"), n.update({
              appRoot: this.environmentMainService.appRoot,
              windowId: this.processExplorerWindow.id,
              userEnv: this.userEnv,
              data: e,
              product: Qn,
              nls: {
                messages: Qv(),
                language: Um()
              },
              cssModules: this.cssDevelopmentService.isEnabled ? await this.cssDevelopmentService.getCssModules() : void 0
            }), this.processExplorerWindow.loadURL(Yt.asBrowserUri(`vs/code/electron-sandbox/processExplorer/processExplorer${this.environmentMainService.isBuilt ? "" : "-dev"}.html`).toString(!0)), this.processExplorerWindow.on("close", () => {
              this.processExplorerWindow = null, t.dispose();
            }), this.processExplorerParentWindow.on("close", () => {
              this.processExplorerWindow && (this.processExplorerWindow.close(), this.processExplorerWindow = null, t.dispose());
            });
            const i = () => {
              if (!this.processExplorerWindow) return;
              const a = this.processExplorerWindow.getSize(),
                o = this.processExplorerWindow.getPosition();
              if (!a || !o) return;
              const l = {
                width: a[0],
                height: a[1],
                x: o[0],
                y: o[1]
              };
              this.stateService.setItem(CO, l);
            };
            this.processExplorerWindow.on("moved", i), this.processExplorerWindow.on("resized", i);
          }
          this.processExplorerWindow && this.focusWindow(this.processExplorerWindow);
        }
        focusWindow(e) {
          e.isMinimized() && e.restore(), e.focus();
        }
        getWindowPosition(e, t, n) {
          let r;
          const s = pf.getAllDisplays();
          if (s.length === 1) r = s[0];else {
            if (q) {
              const o = pf.getCursorScreenPoint();
              r = pf.getDisplayNearestPoint(o);
            }
            !r && e && (r = pf.getDisplayMatching(e.getBounds())), r || (r = pf.getPrimaryDisplay() || s[0]);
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
        async cursorIsProfilerRunning() {
          return this.isProfiling;
        }
        async getRendererProcessInventory() {
          return this.rendererProcessInventoryCollector.collect();
        }
        async cursorStartProfilerCPU() {
          if (this.isProfiling) return;
          this.isProfiling = !0, this.profilerProcessLabels = await this.getKnownProcessLabels();
          const e = {
            recording_mode: "record-until-full",
            included_categories: ["disabled-by-default-v8.cpu_profiler", "disabled-by-default-v8.cpu_profiler.hires"],
            excluded_categories: ["*"]
          };
          await mf.startRecording(e);
        }
        async cursorStartProfilerMemory() {
          if (this.isProfiling) return;
          this.isProfiling = !0, this.profilerProcessLabels = await this.getKnownProcessLabels();
          const t = this.environmentMainService.args["trace-category-filter"]?.split(",") || [];
          t.push("disabled-by-default-memory-infra", "disabled-by-default-memory-infra.v8.code_stats");
          const n = {
            included_categories: t,
            excluded_categories: ["*"],
            memory_dump_config: {
              allowed_dump_modes: ["light", "detailed"],
              triggers: [{
                type: "periodic_interval",
                mode: "detailed",
                min_time_between_dumps_ms: 1e4
              }, {
                type: "periodic_interval",
                mode: "light",
                min_time_between_dumps_ms: 1e3
              }]
            }
          };
          await mf.startRecording(n);
        }
        async cursorStartProfilerGC() {
          if (this.isProfiling) return;
          this.isProfiling = !0, this.profilerProcessLabels = await this.getKnownProcessLabels();
          const e = {
            recording_mode: "record-until-full",
            included_categories: ["disabled-by-default-v8.gc_stats"],
            excluded_categories: ["*"]
          };
          await mf.startRecording(e);
        }
        async addKnownProcessLabelsToProfile(e) {
          try {
            const t = new Map([...this.profilerProcessLabels, ...(await this.getKnownProcessLabels())]);
            this.profilerProcessLabels = new Map();
            const n = await yge.promises.readFile(e, "utf8"),
              r = this.rewriteProfileMetadata(n, t);
            r !== n && (await yge.promises.writeFile(e, r, "utf8"));
          } catch (t) {
            this.logService.warn(`[ProcessMainService] Could not add process labels to profile: ${t instanceof Error ? t.message : String(t)}`);
          }
        }
        rewriteProfileMetadata(e, t) {
          const n = new Set(),
            r = [],
            s = /\{"args":\{"name":"([^"]*)"\},"cat":"__metadata","name":"process_name","ph":"M","pid":(\d+),"tid":0,"ts":0\}/g;
          let i = e.replace(s, (v, T, S) => {
            const k = Number(S),
              y = t.get(k);
            return y ? (n.add(k), JSON.stringify(this.createProfileProcessNameEvent(k, y))) : v;
          });
          const a = /\{"args":\{"name":"([^"]*)"\},"cat":"__metadata","name":"thread_name","ph":"M","pid":(\d+),"tid":(\d+),"ts":0\}/g;
          i = i.replace(a, (v, T, S, k) => {
            const y = Number(S),
              b = Number(k),
              I = t.get(y);
            return !I || !Number.isFinite(b) ? v : JSON.stringify(this.createProfileThreadNameEvent(y, b, this.getProfileThreadName(I, T)));
          });
          for (const [v, T] of t) n.has(v) || r.push(this.createProfileProcessNameEvent(v, T));
          if (r.length === 0) return i;
          const l = i.lastIndexOf('],"metadata":');
          if (l === -1) return this.logService.warn("[ProcessMainService] Could not add missing process labels to profile: traceEvents end marker not found"), i;
          const d = i.slice(0, l),
            u = i.slice(l),
            m = d.trimEnd().endsWith("[") ? "" : ",",
            f = r.map(v => JSON.stringify(v)).join(",");
          return `${d}${m}${f}${u}`;
        }
        createProfileProcessNameEvent(e, t) {
          return {
            args: {
              name: t
            },
            cat: "__metadata",
            name: "process_name",
            ph: "M",
            pid: e,
            tid: 0,
            ts: 0
          };
        }
        createProfileThreadNameEvent(e, t, n) {
          return {
            args: {
              name: n
            },
            cat: "__metadata",
            name: "thread_name",
            ph: "M",
            pid: e,
            tid: t,
            ts: 0
          };
        }
        getProfileThreadName(e, t) {
          return t === "CrBrowserMain" || t === "CrRendererMain" || t === "node.CrUtilityMain" ? e : t === "v8:ProfEvntProc" ? `${e} CPU profiler` : `${e} (${t})`;
        }
        async cursorStopProfiler() {
          if (!this.isProfiling) return;
          this.isProfiling = !1;
          const e = `${lc(this.environmentMainService.userHome.fsPath, this.productService.applicationName)}-${this.productService.commit ?? "dev"}.profile.txt`,
            t = await mf.stopRecording(e);
          await this.addKnownProcessLabelsToProfile(t), this.nativeHostMainService.showItemInFolder(void 0, t);
        }
        async stopTracing() {
          if (!this.environmentMainService.args.trace) return;
          const e = await mf.stopRecording(`${lc(this.environmentMainService.userHome.fsPath, this.productService.applicationName)}.trace.txt`);
          await this.dialogMainService.showMessageBox({
            type: "info",
            message: E(2179, null),
            detail: E(2180, null, e),
            buttons: [E(2181, null)]
          }, n1.getFocusedWindow() ?? void 0), this.nativeHostMainService.showItemInFolder(void 0, e);
        }
        async getSystemStatus() {
          const [e, t] = await Promise.all([this.diagnosticsMainService.getMainDiagnostics(), this.diagnosticsMainService.getRemoteDiagnostics({
            includeProcesses: !1,
            includeWorkspaceMetadata: !1
          })]);
          return this.diagnosticsService.getDiagnostics(e, t);
        }
        async $getSystemInfo() {
          const [e, t] = await Promise.all([this.diagnosticsMainService.getMainDiagnostics(), this.diagnosticsMainService.getRemoteDiagnostics({
            includeProcesses: !1,
            includeWorkspaceMetadata: !1
          })]);
          return await this.diagnosticsService.getSystemInfo(e, t);
        }
        async $getPerformanceInfo() {
          try {
            const [e, t] = await Promise.all([this.diagnosticsMainService.getMainDiagnostics(), this.diagnosticsMainService.getRemoteDiagnostics({
              includeProcesses: !0,
              includeWorkspaceMetadata: !0
            })]);
            return await this.diagnosticsService.getPerformanceInfo(e, t);
          } catch (e) {
            throw this.logService.warn("issueService#getPerformanceInfo ", e.message), e;
          }
        }
        createBrowserWindow(e, t, n, r) {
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
              backgroundColor: n.backgroundColor || xu.DEFAULT_BACKGROUND_COLOR,
              webPreferences: {
                preload: Yt.asFileUri("vs/base/parts/sandbox/electron-sandbox/preload.js").fsPath,
                additionalArguments: [`--vscode-window-config=${t.resource.toString()}`],
                v8CacheOptions: this.environmentMainService.useCodeCache ? "bypassHeatCheck" : "none",
                enableWebSQL: !1,
                spellcheck: !1,
                zoomFactor: NC(n.zoomLevel),
                sandbox: !0
              },
              alwaysOnTop: n.alwaysOnTop,
              experimentalDarkMode: !0
            },
            i = new n1(s);
          return i.setMenuBarVisibility(!1), i;
        }
        safeSend(e, t, ...n) {
          e.sender.isDestroyed() || e.sender.send(t, ...n);
        }
        async closeProcessExplorer() {
          this.processExplorerWindow?.close();
        }
        openDevToolsForPid(e) {
          if (e) {
            for (const t of n1.getAllWindows()) if (t.webContents && !t.webContents.isDestroyed() && t.webContents.getOSProcessId() === e) {
              t.webContents.openDevTools();
              return;
            }
            for (const t of this.windowsMainService.getWindows()) {
              const n = t.browserView;
              if (n?.webContents && !n.webContents.isDestroyed() && n.webContents.getOSProcessId() === e) {
                n.webContents.openDevTools();
                return;
              }
            }
            this.logService.warn(`[ProcessExplorer] Could not find window or view with PID ${e} to open devtools`);
          }
        }
      }, xu.DEFAULT_BACKGROUND_COLOR = "#1E1E1E", xu = W([w(1, je), w(2, Z), w(3, kA), w(4, CS), w(5, ui), w(6, Ss), w(7, Uu), w(8, Qe), w(9, _r), w(10, Gc), w(11, dt)], xu);
    }
  }),
  s1,
  Ige = g({
    "power.js"() {
      "use strict";

      p(), ne(), s1 = Q("powerMainService");
    }
  }),
  Age,
  gZe = g({
    "powerChannel.js"() {
      "use strict";

      p(), Age = class {
        constructor(e) {
          this.powerMainService = e;
        }
        listen(e, t) {
          switch (t) {
            case "onDidChangeOnBatteryPower":
              return this.powerMainService.onDidChangeOnBatteryPower;
            case "onDidSuspend":
              return this.powerMainService.onDidSuspend;
            case "onDidResume":
              return this.powerMainService.onDidResume;
            default:
              throw new Error(`Event not found: ${t}`);
          }
        }
        async call(e, t, n) {
          switch (t) {
            case "isOnBatteryPower":
              return this.powerMainService.isOnBatteryPower();
            case "getLastSuspendAtMs":
              return this.powerMainService.getLastSuspendAtMs();
            case "startWakelock":
              {
                const [r] = n ?? [];
                return this.powerMainService.startWakelockForOwner(e, r);
              }
            case "stopWakelock":
              {
                const [r] = n ?? [];
                await this.powerMainService.stopWakelock(r);
                return;
              }
            case "isWakelockActive":
              {
                const [r] = n ?? [];
                return this.powerMainService.isWakelockActive(r);
              }
            case "startBackgroundThrottlingDisable":
              {
                const [r] = n ?? [];
                return this.powerMainService.startBackgroundThrottlingDisableForOwner(e, r);
              }
            case "stopBackgroundThrottlingDisable":
              {
                const [r] = n ?? [];
                await this.powerMainService.stopBackgroundThrottlingDisable(r);
                return;
              }
            default:
              throw new Error(`Call not found: ${t}`);
          }
        }
      };
    }
  });
import { powerMonitor as hf, powerSaveBlocker as i1 } from "electron";