var fo,
  bS,
  Wc = g({
    "workspacesManagementMainService.js"() {
      "use strict";

      p(), re(), ei(), j(), $e(), be(), Ft(), fn(), Le(), lh(), Ea(), ze(), ne(), te(), Oc(), BG(), Cn(), ES(), gA(), fo = Q("workspacesManagementMainService"), bS = class extends Y {
        constructor(e, t, n, r, s) {
          super(), this.environmentMainService = e, this.logService = t, this.userDataProfilesMainService = n, this.backupMainService = r, this.dialogMainService = s, this._onDidDeleteUntitledWorkspace = this._register(new N()), this.onDidDeleteUntitledWorkspace = this._onDidDeleteUntitledWorkspace.event, this._onDidEnterWorkspace = this._register(new N()), this.onDidEnterWorkspace = this._onDidEnterWorkspace.event, this.untitledWorkspaces = [], this.untitledWorkspacesHome = this.environmentMainService.untitledWorkspacesHome;
        }
        async initialize() {
          this.untitledWorkspaces = [];
          try {
            const e = (await ae.readdir(this.untitledWorkspacesHome.with({
              scheme: $.file
            }).fsPath)).map(t => De(this.untitledWorkspacesHome, t, $C));
            for (const t of e) {
              const n = Uc(t),
                r = await this.resolveLocalWorkspace(t);
              r ? this.untitledWorkspaces.push({
                workspace: n,
                remoteAuthority: r.remoteAuthority
              }) : await this.deleteUntitledWorkspace(n);
            }
          } catch (e) {
            e.code !== "ENOENT" && this.logService.warn(`Unable to read folders in ${this.untitledWorkspacesHome} (${e}).`);
          }
        }
        resolveLocalWorkspace(e) {
          return this.doResolveLocalWorkspace(e, t => bA.promises.readFile(t, "utf8"));
        }
        doResolveLocalWorkspace(e, t) {
          if (this.isWorkspacePath(e) && e.scheme === $.file) try {
            const n = t(e.fsPath);
            return n instanceof Promise ? n.then(r => this.doResolveWorkspace(e, r), r => {}) : this.doResolveWorkspace(e, n);
          } catch {
            return;
          }
        }
        isWorkspacePath(e) {
          return mW(e, this.environmentMainService) || mo(e);
        }
        doResolveWorkspace(e, t) {
          try {
            const n = this.doParseStoredWorkspace(e, t),
              r = Uc(e);
            return {
              id: r.id,
              configPath: r.configPath,
              folders: P$e(n.folders, r.configPath, yt),
              remoteAuthority: n.remoteAuthority,
              transient: n.transient
            };
          } catch (n) {
            this.logService.warn(n.toString());
          }
        }
        doParseStoredWorkspace(e, t) {
          const n = ma(t);
          if (n && Array.isArray(n.folders)) n.folders = n.folders.filter(r => A$e(r));else throw new Error(`${e.toString(!0)} looks like an invalid workspace file.`);
          return n;
        }
        async createUntitledWorkspace(e, t) {
          const {
              workspace: n,
              storedWorkspace: r
            } = this.newUntitledWorkspace(e, t),
            s = n.configPath.fsPath;
          return await bA.promises.mkdir(it(s), {
            recursive: !0
          }), await ae.writeFile(s, JSON.stringify(r, null, "	")), this.untitledWorkspaces.push({
            workspace: n,
            remoteAuthority: t
          }), n;
        }
        newUntitledWorkspace(e = [], t) {
          const n = (Date.now() + Math.round(Math.random() * 1e3)).toString(),
            r = De(this.untitledWorkspacesHome, n),
            s = De(r, $C),
            i = [];
          for (const a of e) i.push(M$e(a.uri, !0, a.name, r, yt));
          return {
            workspace: Uc(s),
            storedWorkspace: {
              folders: i,
              remoteAuthority: t
            }
          };
        }
        async getWorkspaceIdentifier(e) {
          return Uc(e);
        }
        async getSingleFolderWorkspaceIdentifier(e) {
          if (e.scheme !== $.file) return dh(e);
          try {
            const t = await bA.promises.stat(e.fsPath);
            return t.isDirectory() ? dh(e, t) : void 0;
          } catch {
            return;
          }
        }
        isUntitledWorkspace(e) {
          return mW(e.configPath, this.environmentMainService);
        }
        async deleteUntitledWorkspace(e) {
          this.isUntitledWorkspace(e) && (await this.doDeleteUntitledWorkspace(e), this.userDataProfilesMainService.unsetWorkspace(e), this._onDidDeleteUntitledWorkspace.fire(e));
        }
        async doDeleteUntitledWorkspace(e) {
          const t = ms(e.configPath);
          try {
            await ae.rm(it(t));
            const n = L(this.environmentMainService.workspaceStorageHome.with({
              scheme: $.file
            }).fsPath, e.id);
            (await ae.exists(n)) && (await ae.writeFile(L(n, "obsolete"), "")), this.untitledWorkspaces = this.untitledWorkspaces.filter(r => r.workspace.id !== e.id);
          } catch (n) {
            this.logService.warn(`Unable to delete untitled workspace ${t} (${n}).`);
          }
        }
        getUntitledWorkspaces() {
          return this.untitledWorkspaces;
        }
        async enterWorkspace(e, t, n) {
          if (!e || !e.win || !e.isReady || !(await this.isValidTargetWorkspacePath(e, t, n))) return;
          const s = await this.doEnterWorkspace(e, Uc(n));
          if (s) return this._onDidEnterWorkspace.fire({
            window: e,
            workspace: s.workspace
          }), s;
        }
        async isValidTargetWorkspacePath(e, t, n) {
          return n ? sr(e.openedWorkspace) && yt.isEqual(e.openedWorkspace.configPath, n) ? !1 : Bd(t, n) ? (await this.dialogMainService.showMessageBox({
            type: "info",
            buttons: [E(2703, null)],
            message: E(2704, null, Oi(n)),
            detail: E(2705, null)
          }, x$e.BrowserWindow.getFocusedWindow() ?? void 0), !1) : !0 : !0;
        }
        async doEnterWorkspace(e, t) {
          if (!e.config) return;
          e.focus();
          let n;
          return e.config.extensionDevelopmentPath || (e.config.backupPath ? n = await this.backupMainService.registerWorkspaceBackup({
            workspace: t,
            remoteAuthority: e.remoteAuthority
          }, e.config.backupPath) : n = this.backupMainService.registerWorkspaceBackup({
            workspace: t,
            remoteAuthority: e.remoteAuthority
          })), sr(e.openedWorkspace) && this.isUntitledWorkspace(e.openedWorkspace) && (await this.deleteUntitledWorkspace(e.openedWorkspace)), e.config.workspace = t, e.config.backupPath = n, {
            workspace: t,
            backupPath: n
          };
        }
      }, bS = W([w(0, je), w(1, Z), w(2, ji), w(3, Wd), w(4, ui)], bS);
    }
  });
function F$e(e, ...t) {
  const n = t.reduce((i, a) => (i[a] = !0, i), {}),
    r = [/^ELECTRON_.+$/, /^VSCODE_(?!(PORTABLE|SHELL_LOGIN|ENV_REPLACE|ENV_APPEND|ENV_PREPEND)).+$/, /^SNAP(|_.*)$/, /^GDK_PIXBUF_.+$/];
  Object.keys(e).filter(i => !n[i]).forEach(i => {
    for (let a = 0; a < r.length; a++) if (i.search(r[a]) !== -1) {
      delete e[i];
      break;
    }
  });
}
function HG(e) {
  if (!e) return;
  const t = new Set(["DEBUG", "NODE_OPTIONS", "VSCODE_NODE_OPTIONS", "LD_PRELOAD", "DYLD_INSERT_LIBRARIES"]);
  for (const n of Object.keys(e)) t.has(n.toUpperCase()) && delete e[n];
}
var RS = g({
  "processes.js"() {
    "use strict";

    p();
  }
});
function W$e(e) {
  return e.length > 0 && !/^[0-9]/.test(e);
}
var B$e = g({
  "envKey.js"() {
    "use strict";

    p();
  }
});
import { MessageChannelMain as G$e, app as V$e, utilityProcess as $$e } from "electron";
import { StringDecoder as qG } from "string_decoder";
function j$e(e) {
  return typeof e.responseWindowId == "number";
}
var cr,
  ph,
  Hi = g({
    "utilityProcess.js"() {
      "use strict";

      p(), j(), re(), te(), le(), $e(), gt(), hS(), Vt(), RS(), ss(), oe(), Om(), B$e(), cr = class extends Y {
        constructor(e, t) {
          super(), this.logService = e, this.lifecycleMainService = t, this.id = String(++cr.ID_COUNTER), this._onStdout = this._register(new N()), this.onStdout = this._onStdout.event, this._onStderr = this._register(new N()), this.onStderr = this._onStderr.event, this._onMessage = this._register(new N()), this.onMessage = this._onMessage.event, this._onSpawn = this._register(new N()), this.onSpawn = this._onSpawn.event, this._onExit = this._register(new N()), this.onExit = this._onExit.event, this._onCrash = this._register(new N()), this.onCrash = this._onCrash.event, this.process = void 0, this.processPid = void 0, this.configuration = void 0;
        }
        static getAll() {
          return Array.from(cr.all.values());
        }
        log(e, t) {
          let n;
          switch (this.configuration?.correlationId ? n = `[UtilityProcess id: ${this.configuration?.correlationId}, type: ${this.configuration?.type}, pid: ${this.processPid ?? "<none>"}]: ${e}` : n = `[UtilityProcess type: ${this.configuration?.type}, pid: ${this.processPid ?? "<none>"}]: ${e}`, t) {
            case st.Error:
              this.logService.error(n);
              break;
            case st.Warning:
              this.logService.warn(n);
              break;
            case st.Info:
              this.logService.trace(n);
              break;
          }
        }
        validateCanStart() {
          return this.process ? (this.log("Cannot start utility process because it is already running...", st.Error), !1) : !0;
        }
        start(e) {
          const t = this.doStart(e);
          return t && e.payload && this.postMessage(e.payload) && this.log("payload sent via postMessage()", st.Info), t;
        }
        doStart(e) {
          if (!this.validateCanStart()) return !1;
          this.configuration = e;
          const t = `${this.configuration.type}-${this.id}`,
            n = Yt.asFileUri("bootstrap-fork.js").fsPath,
            r = this.configuration.args ?? [],
            s = this.configuration.execArgv ?? [],
            i = this.configuration.allowLoadingUnsignedLibraries,
            a = this.configuration.respondToAuthRequestsFromMainProcess,
            o = "pipe",
            l = this.createEnv(e);
          return this.log("creating new...", st.Info), this.process = $$e.fork(n, r, {
            serviceName: t,
            env: l,
            execArgv: s,
            allowLoadingUnsignedLibraries: i,
            respondToAuthRequestsFromMainProcess: a,
            stdio: o
          }), this.registerListeners(this.process, this.configuration, t), !0;
        }
        createEnv(e) {
          const t = e.env ? {
            ...e.env
          } : {
            ...Vs(process.env)
          };
          t.VSCODE_PROCESS_TITLE = e.processTitle, t.VSCODE_ESM_ENTRYPOINT = e.entryPoint, typeof e.parentLifecycleBound == "number" && (t.VSCODE_PARENT_PID = String(e.parentLifecycleBound)), t.VSCODE_CRASH_REPORTER_PROCESS_TYPE = e.type, ee && (TFe() ? t.NODE_DISABLE_UNC_ACCESS_CHECKS = "1" : t.NODE_UNC_HOST_ALLOWLIST = fFe().join("\\")), HG(t);
          for (const n of Object.keys(t)) {
            if (!W$e(n)) {
              this.logService.warn(`UtilityProcess: ignoring environment variable with an invalid name: '${n}'`), delete t[n];
              continue;
            }
            t[n] = String(t[n]);
          }
          return t;
        }
        registerListeners(e, t, n) {
          if (e.stdout) {
            const r = new qG("utf-8");
            this._register(O.fromNodeEventEmitter(e.stdout, "data")(s => this._onStdout.fire(typeof s == "string" ? s : r.write(s))));
          }
          if (e.stderr) {
            const r = new qG("utf-8");
            this._register(O.fromNodeEventEmitter(e.stderr, "data")(s => this._onStderr.fire(typeof s == "string" ? s : r.write(s))));
          }
          this._register(O.fromNodeEventEmitter(e, "message")(r => this._onMessage.fire(r))), this._register(O.fromNodeEventEmitter(e, "spawn")(() => {
            this.processPid = e.pid, typeof e.pid == "number" && cr.all.set(e.pid, {
              pid: e.pid,
              name: j$e(t) ? `${t.type} [${t.responseWindowId}]` : t.type,
              processTitle: t.processTitle
            }), this.log("successfully created", st.Info), this._onSpawn.fire(e.pid);
          })), this._register(O.fromNodeEventEmitter(e, "exit")(r => {
            this.log(`received exit event with code ${r}`, st.Info), this._onExit.fire({
              pid: this.processPid,
              code: r,
              signal: "unknown"
            }), this.onDidExitOrCrashOrKill();
          })), this._register(O.fromNodeEventEmitter(e, "error", (r, s, i) => ({
            type: r,
            location: s,
            report: i
          }))(({
            type: r,
            location: s,
            report: i
          }) => {
            let a;
            try {
              const l = (typeof i == "string" ? JSON.parse(i) : i)?.javascriptHeap;
              l && (a = `javascriptHeap: used ${l.usedMemory}, total ${l.totalMemory}, limit ${l.memoryLimit ?? l.heapSizeLimit}`);
            } catch {}
            a ? this.log(`crashed due to ${r} from V8 at ${s} (${a})`, st.Error) : this.log(`crashed due to ${r} from V8 at ${s}`, st.Info);
          })), this._register(O.fromNodeEventEmitter(V$e, "child-process-gone", (r, s) => ({
            event: r,
            details: s
          }))(({
            details: r
          }) => {
            r.type === "Utility" && r.name === n && (this.log(`crashed with code ${r.exitCode} and reason '${r.reason}'`, st.Error), this._onCrash.fire({
              pid: this.processPid,
              code: r.exitCode,
              reason: r.reason
            }), this.onDidExitOrCrashOrKill());
          }));
        }
        once(e, t) {
          const n = this._register(this._onMessage.event(r => {
            r === e && (n.dispose(), t());
          }));
        }
        postMessage(e, t) {
          return this.process ? (this.process.postMessage(e, t), !0) : !1;
        }
        connect(e) {
          const {
            port1: t,
            port2: n
          } = new G$e();
          return this.postMessage(e, [n]), t;
        }
        enableInspectPort() {
          if (!this.process || typeof this.processPid != "number") return !1;
          this.log("enabling inspect port", st.Info);
          const e = process;
          return typeof e._debugProcess == "function" ? (e._debugProcess(this.processPid), !0) : !1;
        }
        kill() {
          if (!this.process) return;
          this.log("attempting to kill the process...", st.Info), this.process.kill() ? (this.log("successfully killed the process", st.Info), this.onDidExitOrCrashOrKill()) : this.log("unable to kill the process", st.Warning);
        }
        onDidExitOrCrashOrKill() {
          typeof this.processPid == "number" && cr.all.delete(this.processPid), this.process = void 0;
        }
        async waitForExit(e) {
          this.process && (this.log("waiting to exit...", st.Info), await Promise.race([O.toPromise(this.onExit), Rn(e)]), this.process && (this.log(`did not exit within ${e}ms, will kill it now...`, st.Info), this.kill()));
        }
      }, cr.ID_COUNTER = 0, cr.all = new Map(), cr = W([w(0, Z), w(1, ft)], cr), ph = class extends cr {
        constructor(e, t, n) {
          super(e, n), this.windowsMainService = t;
        }
        start(e) {
          const t = this.windowsMainService.getWindowById(e.responseWindowId);
          if (t === void 0 || t.webContents === void 0 || t?.win?.isDestroyed() === !0 || t?.webContents?.isDestroyed() === !0) return this.log("Refusing to start utility process because requesting window cannot be found or is destroyed...", st.Error), !0;
          if (!super.doStart(e)) return !1;
          t?.win && this.registerWindowListeners(t.win, e);
          const r = this.connect(e.payload);
          return t.webContents.postMessage(e.responseChannel, e.responseNonce, [r]), !0;
        }
        registerWindowListeners(e, t) {
          t.windowLifecycleBound && (this._register(O.filter(this.lifecycleMainService.onWillLoadWindow, n => n.window.win === e)(() => this.kill())), this._register(O.fromNodeEventEmitter(e, "closed")(() => this.kill())));
        }
      }, ph = W([w(0, Z), w(1, dt), w(2, ft)], ph);
    }
  });
import { app as KG } from "electron";
var zG,
  CS,
  IS,
  YG = g({
    "diagnosticsMainService.js"() {
      "use strict";

      p(), gr(), Nt(), ne(), gt(), Cn(), Wc(), tt(), te(), Hi(), zG = "diagnosticsMainService", CS = Q(zG), IS = class {
        constructor(e, t, n) {
          this.windowsMainService = e, this.workspacesManagementMainService = t, this.logService = n;
        }
        async getRemoteDiagnostics(e) {
          const t = this.windowsMainService.getWindows();
          return (await Promise.all(t.map(async r => {
            const s = r.remoteAuthority;
            if (!s) return;
            const i = `vscode:getDiagnosticInfoResponse${r.id}`,
              a = {
                includeProcesses: e.includeProcesses,
                folders: e.includeWorkspaceMetadata ? await this.getFolderURIs(r) : void 0
              };
            return new Promise(o => {
              r.sendWhenReady("vscode:getDiagnosticInfo", Ae.None, {
                replyChannel: i,
                args: a
              }), ke.once(i, (l, d) => {
                d || o({
                  hostName: s,
                  errorMessage: `Unable to resolve connection to '${s}'.`
                }), o(d);
              }), setTimeout(() => {
                o({
                  hostName: s,
                  errorMessage: `Connection to '${s}' could not be established`
                });
              }, 5e3);
            });
          }))).filter(r => !!r);
        }
        async getMainDiagnostics() {
          this.logService.trace("Received request for main process info from other instance.");
          const e = [];
          for (const n of uo()) {
            const r = this.windowsMainService.getWindowById(n.id);
            r ? e.push(await this.codeWindowToInfo(r)) : e.push(this.browserWindowToInfo(n));
          }
          const t = [];
          for (const {
            pid: n,
            name: r
          } of cr.getAll()) t.push({
            pid: n,
            name: r
          });
          return {
            mainPID: process.pid,
            mainArguments: process.argv.slice(1),
            windows: e,
            pidToNames: t,
            screenReader: !!KG.accessibilitySupportEnabled,
            gpuFeatureStatus: KG.getGPUFeatureStatus()
          };
        }
        async codeWindowToInfo(e) {
          const t = await this.getFolderURIs(e),
            n = Hl(e.win);
          return this.browserWindowToInfo(n, t, e.remoteAuthority);
        }
        browserWindowToInfo(e, t = [], n) {
          return {
            id: e.id,
            pid: e.webContents.getOSProcessId(),
            title: e.getTitle(),
            folderURIs: t,
            remoteAuthority: n
          };
        }
        async getFolderURIs(e) {
          const t = [],
            n = e.openedWorkspace;
          if (ts(n)) t.push(n.uri);else if (sr(n)) {
            const r = await this.workspacesManagementMainService.resolveLocalWorkspace(n.configPath);
            r && r.folders.forEach(i => {
              t.push(i.uri);
            });
          }
          return t;
        }
      }, IS = W([w(0, dt), w(1, fo), w(2, Z)], IS);
    }
  });
function H$e(e) {
  if (e === void 0) return {};
  const t = String(e);
  return Object.fromEntries([RA, ...CA].map(n => [n, t]));
}
var RA,
  CA,
  q$e = g({
    "agent-host-module.ts"() {
      "use strict";

      p(), RA = "module_publish_version", CA = ["module_sequence"];
    }
  }),
  JG,
  XG,
  QG,
  IA,
  AA,
  K$e,
  z$e,
  Y$e = g({
    "agent-store-ids.ts"() {
      "use strict";

      p(), JG = "user", XG = "automation", QG = 100 * 1024 * 1024, IA = "/cursor/stores", AA = "canvases", K$e = `${IA}/${JG}/${AA}`, z$e = `${IA}/${XG}/${AA}`;
    }
  }),
  ZG,
  J$e = g({
    "auto-spillover-ui.ts"() {
      "use strict";

      p(), ZG = {
        autoTitle: "Cursor Models",
        autoDescription: "Includes Cursor Grok and Composer",
        apiTitle: "Other Models",
        apiDescription: "Consumed by named models.",
        autoBeyondLimitDescription: "Additional usage beyond limits consumes Other Models quota or on-demand spend.",
        autoUsageBarLabel: "your included total usage",
        apiUsageBarLabel: "your included API usage"
      };
    }
  });
function eV(e) {
  return typeof e == "string" && e.length > 0;
}
function X$e({
  homeDir: e,
  envOverride: t
}) {
  return t !== void 0 ? t : `${e.replace(/[\\/]+$/, "")}/.cursor/desktop-bridge`;
}
function tV(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Q$e(e) {
  return e === "local" || e === "cloud" || e === "draft" || e === "claude-code";
}
function Z$e(e) {
  return e === "idle" || e === "running" || e === "completed" || e === "error" || e === "unknown";
}
function eje(e) {
  if (!(!tV(e) || !eV(e.id) || typeof e.title != "string" || !Q$e(e.source) || !Z$e(e.status) || typeof e.lastUpdatedAt != "number" || !Number.isFinite(e.lastUpdatedAt) || typeof e.windowId != "number" || !Number.isInteger(e.windowId))) return {
    id: e.id,
    title: e.title,
    source: e.source,
    status: e.status,
    lastUpdatedAt: e.lastUpdatedAt,
    windowId: e.windowId
  };
}
function tje(e) {
  return e === void 0 || typeof e == "boolean";
}
function nje(e) {
  return new TextEncoder().encode(e).byteLength;
}
function rje(e) {
  if (!(!tV(e) || typeof e.type != "string")) {
    if (e.type === "listThreads") return {
      type: "listThreads"
    };
    if (!(e.type !== "sendMessage" || !eV(e.threadId) || typeof e.text != "string" || nje(e.text) > MA || !tje(e.force))) return {
      type: "sendMessage",
      threadId: e.threadId,
      text: e.text,
      ...(e.force === void 0 ? {} : {
        force: e.force
      })
    };
  }
}
var nV,
  MA,
  sje = g({
    "desktop-bridge.ts"() {
      "use strict";

      p(), nV = 1, MA = 256 * 1024;
    }
  }),
  rV,
  sV,
  iV,
  ije = g({
    "environment-setup.ts"() {
      "use strict";

      p(), rV = 10080 * 60 * 1e3, sV = 3600 * 1e3, iV = 720 * 60 * 60 * 1e3;
    }
  }),
  aV,
  aje = g({
    "glass-perf-vote-config.ts"() {
      "use strict";

      p(), aV = {
        enabled: !1,
        tagLabel: "Perf vibe check",
        yellowTooltip: "Report slow perf experience",
        redTooltip: "Report disruptive perf experience",
        yellowTitle: "Slow perf",
        redTitle: "Disruptive perf",
        noteSubtitle: "Add a note? (optional)",
        notePlaceholder: "What happened? e.g. switching chats took ~5s"
      };
    }
  });
function oje(e) {
  const t = new URL(hh);
  return t.port = String(e), t.toString();
}
function cje(e) {
  try {
    const t = new URL(e);
    if (t.protocol !== "http:") return !1;
    const n = t.hostname;
    return n === "localhost" || n === "127.0.0.1" || n === "[::1]";
  } catch {
    return !1;
  }
}
function lje(e) {
  const t = e.redirectUrl ?? hh;
  if (e.loopbackIpv4 !== !0 || !cje(t)) return t;
  const n = new URL(t);
  return n.hostname = kV, n.toString();
}
var PA,
  NA,
  _o,
  AS,
  oV,
  cV,
  lV,
  dje,
  uje,
  DA,
  dV,
  uV,
  mje,
  pje,
  mV,
  pV,
  hje,
  hV,
  hh,
  gV,
  fV,
  MS,
  _V,
  vV,
  TV,
  gje,
  fje,
  kV,
  _je,
  SV,
  vje,
  Tje = g({
    "mcp.ts"() {
      "use strict";

      p(), PA = "https://grok.com/connectors-oauth-exchange-code/", NA = "https://x.com/i/connectors/oauth_callback", _o = {
        provider: "google-workspace",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !0,
        authorizationParams: {
          access_type: "offline",
          prompt: "select_account consent"
        }
      }, AS = {
        provider: "x-money",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0,
        registeredAppRedirectUris: [PA, NA]
      }, oV = {
        provider: "hubspot",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        backendOnlyTokenExchange: !0
      }, cV = {
        notConnected: "scm_not_connected",
        tokenUnavailable: "scm_token_unavailable",
        tokenRejected: "scm_token_rejected",
        repoNotAccessible: "scm_repo_not_accessible",
        orgBlocked: "scm_org_blocked"
      }, lV = {
        originNotEnabled: "origin_not_enabled",
        teamDisabled: "team_disabled",
        admissionRejected: "admission_rejected"
      }, dje = new Set(Object.values(cV)), uje = new Set(Object.values(lV)), DA = {
        provider: "grok-connectors",
        clientRegistration: "static",
        rejectsCustomSchemeRedirects: !0,
        unauthenticatedConnect: !1,
        scopes: ["grok-plugins:access", "offline_access"]
      }, dV = new Map([["gmailmcp.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/gmail.readonly", "https://www.googleapis.com/auth/gmail.compose", "https://www.googleapis.com/auth/gmail.modify"]
      }], ["drivemcp.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/drive.readonly", "https://www.googleapis.com/auth/drive.file"]
      }], ["calendarmcp.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/calendar.events", "https://www.googleapis.com/auth/calendar.calendarlist.readonly", "https://www.googleapis.com/auth/calendar.events.readonly", "https://www.googleapis.com/auth/calendar.events.freebusy"]
      }], ["docsmcp.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/documents"]
      }], ["sheetsmcp.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/spreadsheets"]
      }], ["slidesmcp.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/presentations"]
      }], ["bigquery.googleapis.com", {
        ..._o,
        scopes: ["https://www.googleapis.com/auth/bigquery"]
      }], ["api.x.com", {
        provider: "x",
        clientRegistration: "static",
        unauthenticatedConnect: !1,
        rejectsCustomSchemeRedirects: !1,
        scopes: ["tweet.read", "users.read", "follows.read", "space.read", "mute.read", "like.read", "list.read", "list.write", "block.read", "block.write", "bookmark.read", "bookmark.write", "dm.read", "dm.write", "developer.billing.write", "developer.write", "offline.access"],
        pinsScopesOverConfiguredScopes: !0
      }], ["mcp.money-dev.x.com", AS], ["mcp.money-staging.x.com", AS], ["mcp.money.x.com", AS], ["connectors-gateway.grok.gcp.mouseion.dev", DA], ["connectors-gateway.grok.com", DA], ["mcp.hubspot.com", oV], ["setup.shopify.com", {
        provider: "shopify",
        clientRegistration: "static",
        unauthenticatedConnect: !0,
        rejectsCustomSchemeRedirects: !1
      }]]), uV = "https://gtm-api.corp.anysphere.co", mje = new URL(uV), pje = new Set([...dV].filter(([, e]) => e.provider === "google-workspace").map(([e]) => e)), mV = "anysphere.cursor-mcp", pV = "/oauth/return", hje = `cursor://${mV}${pV}`, hV = "grokbot://mcp/oauth/callback", hh = "http://localhost:8787/callback", gV = "gb", fV = "gw", MS = "gd", _V = "xa", vV = ".t", TV = [18787, 28787, 31787], gje = `${vV}${MS}`, fje = new Map([[gV, hV], [fV, PA], [MS, hh], [_V, NA], ...TV.map(e => [`${MS}${e}`, oje(e)])]), kV = "127.0.0.1", _je = lje({
        loopbackIpv4: !0
      }), SV = "/oauth/mcp-client.json", vje = `https://cursor.com${SV}`;
    }
  }),
  yV,
  kje,
  wV,
  Sje,
  EV,
  yje,
  bV,
  wje,
  RV,
  Eje,
  CV,
  bje,
  IV,
  Rje,
  AV,
  Cje,
  MV,
  Ije,
  Aje = g({
    "permissions.ts"() {
      "use strict";

      p(), yV = {
        ReadSpend: "team.spend.read",
        ReadTeamMemberSpend: "team.member_spend.read",
        ReadPrivacyMode: "team.privacy_mode.read",
        ReadSsoConfiguration: "team.sso.read",
        ReadTeamRules: "team.rules.read",
        ManageTeamRules: "team.rules.manage",
        ReadTeamHooks: "team.hooks.read",
        ManageTeamHooks: "team.hooks.manage",
        ReadCommitMetrics: "team.commit_metrics.read",
        ManageDirectoryGroups: "team.directory_groups.manage",
        ManageProtectedGitScopes: "team.protected_git_scopes.manage",
        ReadBackgroundComposers: "team.background_composers.read",
        ListTeamBackgroundComposers: "team.background_composers.list",
        ManageTeamBackgroundComposers: "team.background_composers.manage",
        ManageFullSelfDriving: "team.full_self_driving.manage",
        ManagePublicProfileSettings: "team.public_profile_settings.manage",
        ManageMemberSpendLimits: "team.member_spend_limits.manage",
        ManageTeamMcpServers: "team.mcp_servers.manage",
        ManageScimConfiguration: "team.scim_configuration.manage",
        ManageBillingGroups: "team.billing_groups.manage",
        ReadGroups: "team.groups.read",
        ManageGroups: "team.groups.manage",
        ReadTeamMembers: "team.members.read",
        ManageTeamMembers: "team.members.manage",
        ReadTeamMembership: "team.membership.read",
        ReadTeamInvites: "team.invites.read",
        ManageTeamInvites: "team.invites.manage",
        ManageTeamApiKeys: "team.api_keys.manage",
        ReadTeamRepos: "team.repos.read",
        ManageTeamRepos: "team.repos.manage",
        ReadTeamSettings: "team.settings.read",
        ManageTeamSettings: "team.settings.manage",
        ReadTeamBilling: "team.billing.read",
        ManageTeamBilling: "team.billing.manage",
        ReadAuditLogs: "team.audit_logs.read",
        ReadTeamAnalytics: "team.analytics.read",
        ManageTeamAnalytics: "team.analytics.manage",
        ManageTeamPrivacy: "team.privacy.manage",
        ReadTeamCommands: "team.commands.read",
        ManageTeamCommands: "team.commands.manage",
        ReadBugbot: "team.bugbot.read",
        ManageBugbot: "team.bugbot.manage",
        ReadTeamSharingSettings: "team.sharing_settings.read",
        ManageTeamSharingSettings: "team.sharing_settings.manage",
        ManageTeamBackgroundAgentSettings: "team.background_agent_settings.manage",
        ReadTeamPlugins: "team.plugins.read",
        ManageTeamPlugins: "team.plugins.manage",
        ReadTeamIntegrations: "team.integrations.read",
        ManageTeamIntegrations: "team.integrations.manage",
        ReadDataExports: "team.data_exports.read",
        ReadGithubIdentityMappings: "team.github_identity_mappings.read"
      }, kje = Object.values(yV), wV = {
        ReadMembers: "organization.members.read",
        WriteMembers: "organization.members.write",
        ManageMemberships: "organization.memberships.manage",
        ManageOrganization: "organization.manage",
        ManageTeams: "organization.teams.manage",
        ReadGroups: "organization.groups.read",
        ManageGroups: "organization.groups.manage",
        ManageApiKeys: "organization.api_keys.manage",
        ManageIdentityProviders: "organization.identity_providers.manage",
        ReadSpend: "organization.spend.read",
        ReadAuditLogs: "organization.audit_logs.read",
        ReadBilling: "organization.billing.read",
        ManagePrivateInference: "organization.private_inference.manage"
      }, Sje = Object.values(wV), EV = {
        ReadAgentStore: "agent_store.read",
        WriteAgentStore: "agent_store.write",
        ShareAgentStore: "agent_store.share"
      }, yje = Object.values(EV), bV = {
        ReadAgentStoreShare: "agent_store_share.read"
      }, wje = Object.values(bV), RV = {
        ReadGrokBotTemplate: "grok_bot_template.read",
        WriteGrokBotTemplate: "grok_bot_template.write",
        ShareGrokBotTemplate: "grok_bot_template.share",
        DeleteGrokBotTemplate: "grok_bot_template.delete"
      }, Eje = Object.values(RV), CV = {
        ManageGrokBotAgent: "grok_bot_agent.manage",
        UseGrokBotAgent: "grok_bot_agent.use",
        ViewGrokBotAgent: "grok_bot_agent.view",
        ShareGrokBotAgent: "grok_bot_agent.share"
      }, bje = Object.values(CV), IV = {
        ManageKeyring: "keyring.manage",
        AttachKeyring: "keyring.attach"
      }, Rje = Object.values(IV), AV = {
        ManageEnvironmentSecurity: "environment.security.manage",
        ManageEnvironmentWorkload: "environment.workload.manage",
        UseEnvironment: "environment.use"
      }, Cje = Object.values(AV), MV = {
        ReadAgentServeDeployment: "agent_serve_deployment.read",
        DeployAgentServeDeployment: "agent_serve_deployment.deploy",
        ManageAgentServeDeploymentSecrets: "agent_serve_deployment.secrets",
        ManageAgentServeDeploymentAccess: "agent_serve_deployment.manage_access"
      }, Ije = Object.values(MV);
    }
  });
function Mje(e, t, n, r = Math.random) {
  const s = t * 2 ** e,
    i = Math.min(s, n);
  return r() * i;
}
var Pje = g({
    "retry.ts"() {
      "use strict";

      p();
    }
  }),
  Hs = g({
    "index.ts"() {
      p(), q$e(), Y$e(), J$e(), sje(), ije(), aje(), Tje(), Aje(), Pje();
    }
  });
import * as PV from "fs";
async function PS(e) {
  try {
    return await ae.realpath(e);
  } catch {
    const n = Nje(e);
    return await PV.promises.access(n, PV.constants.R_OK), n;
  }
}
function Nje(e) {
  return ic(ln(e), Fn);
}
var OA = g({
  "extpath.js"() {
    "use strict";

    p(), be(), oe(), Hn(), fn();
  }
});
import { networkInterfaces as Dje } from "os";
function Oje(e) {
  const t = e.replace(/\-/g, ":").toLowerCase();
  return !NV.has(t);
}
function Lje() {
  const e = Dje();
  for (const t in e) {
    const n = e[t];
    if (n) {
      for (const {
        mac: r
      } of n) if (Oje(r)) return r;
    }
  }
  throw new Error("Unable to retrieve mac address (unexpected format)");
}
var NV,
  Uje = g({
    "macAddress.js"() {
      "use strict";

      p(), NV = new Set(["00:00:00:00:00:00", "ff:ff:ff:ff:ff:ff", "ac:de:48:00:11:22"]);
    }
  });
import { networkInterfaces as xje } from "os";
import { platform as LA } from "process";
import { execSync as Fje } from "child_process";
async function Wje(e) {
  return UA || (UA = (async () => {
    let t;
    try {
      t = await OV(!1);
    } catch (n) {
      e(n);
    }
    return t || St();
  })()), UA;
}
async function DV(e) {
  try {
    const t = await import("crypto"),
      n = Lje();
    return t.createHash("sha256").update(n, "utf8").digest("hex");
  } catch (t) {
    e(t);
    return;
  }
}
function Bje() {
  return LA !== "win32" ? "notdefined" : process.arch === "ia32" && process.env.hasOwnProperty("PROCESSOR_ARCHITEW6432") ? "mixed" : "native";
}
function Gje(e) {
  switch (LA) {
    case "darwin":
      return e.split("IOPlatformUUID")[1].split(`
`)[0].replace(/\=|\s+|\"/ig, "").toLowerCase();
    case "win32":
      return e.toString().split("REG_SZ")[1].replace(/\r+|\n+|\s+/ig, "").toLowerCase();
    case "linux":
      return e.toString().replace(/\r+|\n+|\s+/ig, "").toLowerCase();
    case "freebsd":
      return e.toString().replace(/\r+|\n+|\s+/ig, "").toLowerCase();
    default:
      throw new Error(`Unsupported platform: ${process.platform}`);
  }
}
async function OV(e) {
  let t = Gje(Fje(xV[LA], {
      timeout: 5e3
    }).toString()),
    n;
  try {
    n = (await import("crypto")).createHash("sha256").update(t, "utf8").digest("hex");
  } catch {
    n = St();
  }
  return e ? t : n;
}
async function Vje(e) {
  if (ee) {
    const t = await import("@vscode/windows-registry");
    try {
      return t.GetStringRegKey("HKEY_LOCAL_MACHINE", FV, "MachineId") || "";
    } catch (n) {
      return e(n), "";
    }
  }
  return "";
}
async function LV(e) {
  try {
    return await (await import("@vscode/deviceid")).getDeviceId();
  } catch (t) {
    return e(t), St();
  }
}