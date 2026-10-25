var js,
  fS,
  vn,
  _S,
  zn = g({
    "storageMainService.js"() {
      "use strict";

      p(), Se(), re(), j(), Gr(), Wt(), ne(), Vt(), te(), wk(), jVe(), qVe(), Ws(), Oc(), Wi(), $e(), Ea(), Le(), ZVe(), e$e(), t$e(), js = Q("storageMainService"), fS = class extends Y {
        constructor(e, t, n, r, s, i, a) {
          super(), this.logService = e, this.environmentService = t, this.userDataProfilesService = n, this.lifecycleMainService = r, this.fileService = s, this.uriIdentityService = i, this.dialogMainService = a, this.shutdownReason = void 0, this.disableSqliteStorageBackupShutdownSnapshot = void 0, this.incrementalAutoVacuumShutdownSnapshot = !1, this.storageErrorDialogShown = !1, this._onDidChangeProfileStorage = this._register(new N()), this.onDidChangeProfileStorage = this._onDidChangeProfileStorage.event, this.mapProfileToStorage = new Map(), this.profileStorageListeners = this._register(new ii()), this.mapWorkspaceToStorage = new Map(), this.workspaceStorageListeners = this._register(new ii()), this.applicationStorage = this._register(this.createApplicationStorage()), this.registerListeners();
        }
        getStorageOptions() {
          return {
            useInMemoryStorage: !!this.environmentService.extensionTestsLocationURI,
            disableBackup: () => this.shouldDisableSqliteStorageBackup(),
            incrementalAutoVacuumOnClose: () => this.incrementalAutoVacuumShutdownSnapshot
          };
        }
        registerListeners() {
          (async () => {
            await this.lifecycleMainService.when(3);
            try {
              await this.applicationStorage.init();
            } catch (e) {
              await this.showStorageError(e, this.applicationStorage, "application");
            }
          })(), this._register(this.lifecycleMainService.onWillLoadWindow(async e => {
            if (e.window.profile) {
              const t = this.profileStorage(e.window.profile);
              try {
                await t.init();
              } catch (n) {
                await this.showStorageError(n, t, "profile");
              }
            }
            if (e.workspace) {
              const t = this.workspaceStorage(e.workspace);
              try {
                await t.init();
              } catch (n) {
                await this.showStorageError(n, t, "workspace");
              }
            }
          })), this._register(this.lifecycleMainService.onWillShutdown(e => {
            this.logService.trace("storageMainService#onWillShutdown()"), this.shutdownReason = e.reason, this.shouldDisableSqliteStorageBackup({
              snapshotForShutdown: !0
            }), this.incrementalAutoVacuumShutdownSnapshot = e.reason !== 2 && this.applicationStorage.get(PG) === "true", e.join("applicationStorage", this.applicationStorage.close());
            for (const [, t] of this.mapProfileToStorage) e.join("profileStorage", t.close());
            for (const [, t] of this.mapWorkspaceToStorage) e.join("workspaceStorage", t.close());
          })), this._register(this.userDataProfilesService.onWillCreateProfile(e => {
            e.join((async () => {
              (await this.fileService.exists(e.profile.globalStorageHome)) || (await this.fileService.createFolder(e.profile.globalStorageHome));
            })());
          })), this._register(this.userDataProfilesService.onWillRemoveProfile(e => {
            const t = this.mapProfileToStorage.get(e.profile.id);
            t && e.join(t.close());
          }));
        }
        shouldDisableSqliteStorageBackup(e) {
          return e?.snapshotForShutdown === !0 && this.disableSqliteStorageBackupShutdownSnapshot === void 0 && (this.disableSqliteStorageBackupShutdownSnapshot = this.applicationStorage.get(mA) === "true"), this.disableSqliteStorageBackupShutdownSnapshot ?? this.applicationStorage.get(mA) === "true";
        }
        async showStorageError(e, t, n) {
          const r = e instanceof Error ? e.message : String(e);
          if (this.logService.error(`[storage ${n}] Storage initialization failed: ${r}`), this.storageErrorDialogShown) return;
          this.storageErrorDialogShown = !0;
          const {
            response: s
          } = await this.dialogMainService.showMessageBox({
            type: "error",
            title: E(2242, null),
            message: E(2243, null),
            detail: E(2244, null, t.path ?? "unknown"),
            buttons: [E(2245, null), E(2246, null)],
            noLink: !0
          });
          s === 0 ? await this.lifecycleMainService.relaunch() : await this.lifecycleMainService.quit();
        }
        createApplicationStorage() {
          this.logService.trace("StorageMainService: creating application storage");
          const e = new yG({
            ...this.getStorageOptions(),
            itemValueCodec: t => HVe(this.environmentService.useInMemorySecretStorage ? void 0 : n$e.safeStorage, t.get(NG) === "true", this.logService)
          }, this.userDataProfilesService, this.logService, this.fileService);
          return this._register(O.once(e.onDidCloseStorage)(() => {
            this.logService.trace("StorageMainService: closed application storage");
          })), e;
        }
        profileStorage(e) {
          if (HC(e)) return this.applicationStorage;
          let t = this.mapProfileToStorage.get(e.id);
          if (!t) {
            this.logService.trace(`StorageMainService: creating profile storage (${e.name})`), t = this._register(this.createProfileStorage(e)), this.mapProfileToStorage.set(e.id, t);
            const n = new Te();
            n.add(t.onDidChangeStorage(r => this._onDidChangeProfileStorage.fire({
              ...r,
              storage: t,
              profile: e
            }))), n.add(O.once(t.onDidCloseStorage)(() => {
              this.logService.trace(`StorageMainService: closed profile storage (${e.name})`), this.mapProfileToStorage.delete(e.id), this.profileStorageListeners.deleteAndDispose(e.id);
            })), this.profileStorageListeners.set(e.id, n);
          }
          return t;
        }
        createProfileStorage(e) {
          return this.shutdownReason === 2 ? new aA(this.logService, this.fileService) : new SG(e, this.getStorageOptions(), this.logService, this.fileService);
        }
        workspaceStorage(e) {
          let t = this.mapWorkspaceToStorage.get(e.id);
          if (!t) {
            this.logService.trace(`StorageMainService: creating workspace storage (${e.id})`), t = this._register(this.createWorkspaceStorage(e)), this.mapWorkspaceToStorage.set(e.id, t);
            const n = new Te();
            n.add(O.once(t.onDidCloseStorage)(() => {
              this.logService.trace(`StorageMainService: closed workspace storage (${e.id})`), this.mapWorkspaceToStorage.delete(e.id), this.workspaceStorageListeners.deleteAndDispose(e.id);
            })), this.workspaceStorageListeners.set(e.id, n);
          }
          return t;
        }
        createWorkspaceStorage(e) {
          return this.shutdownReason === 2 ? new aA(this.logService, this.fileService) : new wG(e, this.getStorageOptions(), this.logService, this.environmentService, this.fileService);
        }
        isUsed(e) {
          const t = F.file(e);
          for (const n of [this.applicationStorage, ...this.mapProfileToStorage.values(), ...this.mapWorkspaceToStorage.values()]) if (n.path && this.uriIdentityService.extUri.isEqualOrParent(F.file(n.path), t)) return !0;
          return !1;
        }
      }, fS = W([w(0, Z), w(1, Ds), w(2, ji), w(3, ft), w(4, dn), w(5, $r), w(6, ui)], fS), vn = Q("applicationStorageMainService"), _S = class extends _W {
        constructor(e, t) {
          super(), this.userDataProfilesService = e, this.storageMainService = t, this.whenReady = this.storageMainService.applicationStorage.whenInit;
        }
        doInitialize() {
          return this.storageMainService.applicationStorage.whenInit;
        }
        getStorage(e) {
          if (e === -1) return this.storageMainService.applicationStorage.storage;
        }
        getLogDetails(e) {
          if (e === -1) return this.userDataProfilesService.defaultProfile.globalStorageHome.with({
            scheme: $.file
          }).fsPath;
        }
        shouldFlushWhenIdle() {
          return !1;
        }
        switch() {
          throw new Error("Migrating storage is unsupported from main process");
        }
        switchToProfile() {
          throw new Error("Switching storage profile is unsupported from main process");
        }
        switchToWorkspace() {
          throw new Error("Switching storage workspace is unsupported from main process");
        }
        hasScope() {
          throw new Error("Main process is never profile or workspace scoped");
        }
      }, _S = W([w(0, Fs), w(1, js)], _S);
    }
  });
import { app as r$e } from "electron";
var vS,
  TS,
  DG = g({
    "auth.js"() {
      "use strict";

      p(), Nt(), re(), so(), j(), Se(), Bn(), ot(), dd(), ze(), ne(), te(), zn(), gt(), vS = Q("proxyAuthService"), TS = class extends Y {
        constructor(e, t, n, r, s, i) {
          super(), this.logService = e, this.windowsMainService = t, this.encryptionMainService = n, this.applicationStorageMainService = r, this.configurationService = s, this.environmentMainService = i, this.PROXY_CREDENTIALS_SERVICE_KEY = "proxy-credentials://", this.pendingProxyResolves = new Map(), this.currentDialog = void 0, this.cancelledAuthInfoHashes = new Set(), this.sessionCredentials = new Map(), this.registerListeners();
        }
        registerListeners() {
          const e = O.fromNodeEventEmitter(r$e, "login", (t, n, r, s, i) => ({
            event: t,
            authInfo: {
              ...s,
              attempt: r.firstAuthAttempt ? 1 : 2
            },
            callback: i
          }));
          this._register(e(this.onLogin, this));
        }
        async lookupAuthorization(e) {
          return this.onLogin({
            authInfo: e
          });
        }
        async onLogin({
          event: e,
          authInfo: t,
          callback: n
        }) {
          if (!t.isProxy) return;
          e?.preventDefault();
          const r = String(ro({
            scheme: t.scheme,
            host: t.host,
            port: t.port
          }));
          let s,
            i = this.pendingProxyResolves.get(r);
          if (i) this.logService.trace("auth#onLogin (proxy) - pending proxy handling found"), s = await i;else {
            this.logService.trace("auth#onLogin (proxy) - no pending proxy handling found, starting new"), i = this.resolveProxyCredentials(t, r), this.pendingProxyResolves.set(r, i);
            try {
              s = await i;
            } finally {
              this.pendingProxyResolves.delete(r);
            }
          }
          return n?.(s?.username, s?.password), s;
        }
        async resolveProxyCredentials(e, t) {
          this.logService.trace("auth#resolveProxyCredentials (proxy) - enter");
          try {
            const n = await this.doResolveProxyCredentials(e, t);
            if (n) return this.logService.trace("auth#resolveProxyCredentials (proxy) - got credentials"), n;
            this.logService.trace("auth#resolveProxyCredentials (proxy) - did not get credentials");
          } finally {
            this.logService.trace("auth#resolveProxyCredentials (proxy) - exit");
          }
        }
        async doResolveProxyCredentials(e, t) {
          if (this.logService.trace("auth#doResolveProxyCredentials - enter", e), this.environmentMainService.extensionTestsLocationURI) {
            try {
              const l = Buffer.from(e.realm, "base64").toString("utf-8");
              if (l.startsWith("{")) return JSON.parse(l);
            } catch {}
            return;
          }
          const n = (this.configurationService.getValue("http.proxy") || "").trim() || (process.env.https_proxy || process.env.HTTPS_PROXY || process.env.http_proxy || process.env.HTTP_PROXY || "").trim() || void 0;
          if (n?.indexOf("@") !== -1) {
            const l = F.parse(n),
              d = l.authority.indexOf("@");
            if (d !== -1) {
              if (e.attempt > 1) {
                this.logService.trace("auth#doResolveProxyCredentials (proxy) - exit - ignoring previously used config/envvar credentials");
                return;
              }
              this.logService.trace("auth#doResolveProxyCredentials (proxy) - exit - found config/envvar credentials to use");
              const u = l.authority.substring(0, d),
                m = u.indexOf(":");
              return m !== -1 ? {
                username: u.substring(0, m),
                password: u.substring(m + 1)
              } : {
                username: u,
                password: ""
              };
            }
          }
          const r = e.attempt === 1 && this.sessionCredentials.get(t);
          if (r) {
            this.logService.trace("auth#doResolveProxyCredentials (proxy) - exit - found session credentials to use");
            const {
              username: l,
              password: d
            } = r;
            return {
              username: l,
              password: d
            };
          }
          let s, i;
          try {
            const l = this.applicationStorageMainService.get(this.PROXY_CREDENTIALS_SERVICE_KEY + t, -1);
            if (l) {
              const d = JSON.parse(await this.encryptionMainService.decrypt(l));
              s = d.username, i = d.password;
            }
          } catch (l) {
            this.logService.error(l);
          }
          if (e.attempt === 1 && typeof s == "string" && typeof i == "string") return this.logService.trace("auth#doResolveProxyCredentials (proxy) - exit - found stored credentials to use"), this.sessionCredentials.set(t, {
            username: s,
            password: i
          }), {
            username: s,
            password: i
          };
          const a = this.currentDialog,
            o = this.currentDialog = (async () => {
              await a;
              const l = await this.showProxyCredentialsDialog(e, t, s, i);
              return this.currentDialog === o && (this.currentDialog = void 0), l;
            })();
          return o;
        }
        async showProxyCredentialsDialog(e, t, n, r) {
          if (this.cancelledAuthInfoHashes.has(t)) {
            this.logService.trace("auth#doResolveProxyCredentials (proxy) - exit - login dialog was cancelled before, not showing again");
            return;
          }
          const s = this.windowsMainService.getFocusedWindow() || this.windowsMainService.getLastActiveWindow();
          if (!s) {
            this.logService.trace("auth#doResolveProxyCredentials (proxy) - exit - no opened window found to show dialog in");
            return;
          }
          this.logService.trace(`auth#doResolveProxyCredentials (proxy) - asking window ${s.id} to handle proxy login`);
          const i = this.sessionCredentials.get(t),
            a = {
              authInfo: e,
              username: i?.username ?? n,
              password: i?.password ?? r,
              replyChannel: `vscode:proxyAuthResponse:${St()}`
            };
          s.sendWhenReady("vscode:openProxyAuthenticationDialog", Ae.None, a);
          const o = await new Promise(l => {
            const d = async (u, m, f) => {
              if (m === a.replyChannel) if (this.logService.trace(`auth#doResolveProxyCredentials - exit - received credentials from window ${s.id}`), s.win?.webContents.off("ipc-message", d), f) {
                const v = {
                  username: f.username,
                  password: f.password
                };
                try {
                  if (f.remember) {
                    const T = await this.encryptionMainService.encrypt(JSON.stringify(v));
                    this.applicationStorageMainService.store(this.PROXY_CREDENTIALS_SERVICE_KEY + t, T, -1, 1);
                  } else this.applicationStorageMainService.remove(this.PROXY_CREDENTIALS_SERVICE_KEY + t, -1);
                } catch (T) {
                  this.logService.error(T);
                }
                l({
                  username: v.username,
                  password: v.password
                });
              } else this.cancelledAuthInfoHashes.add(t), l(void 0);
            };
            s.win?.webContents.on("ipc-message", d);
          });
          return this.sessionCredentials.set(t, o), o;
        }
      }, TS = W([w(0, Z), w(1, dt), w(2, gc), w(3, vn), w(4, lt), w(5, je)], TS);
    }
  }),
  Wd,
  lh = g({
    "backup.js"() {
      "use strict";

      p(), ne(), Wd = Q("backupMainService");
    }
  });
function s$e(e) {
  return typeof e?.backupFolder == "string";
}
function i$e(e) {
  let t = [];
  try {
    Array.isArray(e.workspaces) && (t = e.workspaces.map(n => ({
      workspace: {
        id: n.id,
        configPath: F.parse(n.configURIPath)
      },
      remoteAuthority: n.remoteAuthority
    })));
  } catch {}
  return t;
}
function a$e(e) {
  let t = [];
  try {
    Array.isArray(e.folders) && (t = e.folders.map(n => ({
      folderUri: F.parse(n.folderUri),
      remoteAuthority: n.remoteAuthority
    })));
  } catch {}
  return t;
}
var o$e = g({
  "backup.js"() {
    "use strict";

    p(), Se();
  }
});
function c$e(e) {
  return e && e.hasOwnProperty("folderUri");
}
var l$e = g({
  "backup.js"() {
    "use strict";

    p();
  }
});
import { createHash as pA } from "crypto";
function Uc(e) {
  function t() {
    let n = e.scheme === $.file ? ms(e) : e.toString();
    return Be || (n = n.toLowerCase()), pA("md5").update(n).digest("hex");
  }
  return {
    id: t(),
    configPath: e
  };
}
function dh(e, t) {
  function n() {
    if (e.scheme !== $.file) return pA("md5").update(e.toString()).digest("hex");
    if (!t) return;
    let s;
    return Be ? s = t.ino : q ? s = t.birthtime.getTime() : ee && (typeof t.birthtimeMs == "number" ? s = Math.floor(t.birthtimeMs) : s = t.birthtime.getTime()), pA("md5").update(e.fsPath).update(s ? String(s) : "").digest("hex");
  }
  const r = n();
  if (typeof r == "string") return {
    id: r,
    uri: e
  };
}
function hA() {
  return {
    id: (Date.now() + Math.round(Math.random() * 1e3)).toString()
  };
}
var d$e,
  gA = g({
    "workspaces.js"() {
      "use strict";

      p(), $e(), oe(), Ft(), d$e = 128 / 4;
    }
  });
import { createHash as u$e } from "crypto";
var xc,
  m$e = g({
    "backupMainService.js"() {
      "use strict";

      p(), Er(), $e(), be(), oe(), Ft(), fn(), o$e(), ot(), ze(), Cr(), Wt(), te(), l$e(), Cn(), gA(), ht(), xc = class {
        constructor(e, t, n, r, s) {
          this.environmentMainService = e, this.configurationService = t, this.productService = n, this.logService = r, this.stateService = s, this.workspaces = [], this.folders = [], this.emptyWindows = [], this.backupUriComparer = yt, this.backupPathComparer = {
            isEqual: (i, a) => gp(i, a, !Be)
          }, this.backupHome = e.backupHome;
        }
        async initialize() {
          const e = this.stateService.getItem(xc.backupWorkspacesMetadataStorageKey) ?? {
            workspaces: [],
            folders: [],
            emptyWindows: []
          };
          this.emptyWindows = await this.validateEmptyWorkspaces(e.emptyWindows), this.workspaces = await this.validateWorkspaces(i$e(e)), this.folders = await this.validateFolders(a$e(e)), this.storeWorkspacesMetadata();
        }
        getWorkspaceBackups() {
          return this.isHotExitOnExitAndWindowClose() ? [] : this.workspaces.slice(0);
        }
        getFolderBackups() {
          return this.isHotExitOnExitAndWindowClose() ? [] : this.folders.slice(0);
        }
        isHotExitEnabled() {
          return this.getHotExitConfig() !== uk.OFF;
        }
        isHotExitOnExitAndWindowClose() {
          return this.getHotExitConfig() === uk.ON_EXIT_AND_WINDOW_CLOSE;
        }
        getHotExitConfig() {
          return this.configurationService.getValue()?.files?.hotExit || uk.ON_EXIT;
        }
        getEmptyWindowBackups() {
          return this.emptyWindows.slice(0);
        }
        registerWorkspaceBackup(e, t) {
          this.workspaces.some(r => e.workspace.id === r.workspace.id) || (this.workspaces.push(e), this.storeWorkspacesMetadata());
          const n = L(this.backupHome, e.workspace.id);
          return t ? this.moveBackupFolder(n, t).then(() => n) : n;
        }
        async moveBackupFolder(e, t) {
          if ((await ae.exists(e)) && (await this.convertToEmptyWindowBackup(e)), await ae.exists(t)) try {
            await ae.rename(t, e, !1);
          } catch (n) {
            this.logService.error(`Backup: Could not move backup folder to new location: ${n.toString()}`);
          }
        }
        registerFolderBackup(e) {
          return this.folders.some(t => this.backupUriComparer.isEqual(e.folderUri, t.folderUri)) || (this.folders.push(e), this.storeWorkspacesMetadata()), L(this.backupHome, this.getFolderHash(e));
        }
        registerEmptyWindowBackup(e) {
          return this.emptyWindows.some(t => !!t.backupFolder && this.backupPathComparer.isEqual(t.backupFolder, e.backupFolder)) || (this.emptyWindows.push(e), this.storeWorkspacesMetadata()), L(this.backupHome, e.backupFolder);
        }
        async validateWorkspaces(e) {
          if (!Array.isArray(e)) return [];
          const t = new Set(),
            n = [];
          for (const r of e) {
            const s = r.workspace;
            if (!sr(s)) return [];
            const i = J8e(this.environmentMainService, this.productService);
            if (!s.configPath.fsPath.startsWith(i.fsPath) && !t.has(s.id)) {
              t.add(s.id);
              const a = L(this.backupHome, s.id);
              (await this.doHasBackups(a)) ? s.configPath.scheme !== $.file || (await ae.exists(s.configPath.fsPath)) ? n.push(r) : await this.convertToEmptyWindowBackup(a) : await this.deleteStaleBackup(a);
            }
          }
          return n;
        }
        async validateFolders(e) {
          if (!Array.isArray(e)) return [];
          const t = [],
            n = new Set();
          for (const r of e) {
            const s = r.folderUri,
              i = this.backupUriComparer.getComparisonKey(s);
            if (!n.has(i)) {
              n.add(i);
              const a = L(this.backupHome, this.getFolderHash(r));
              (await this.doHasBackups(a)) ? s.scheme !== $.file || (await ae.exists(s.fsPath)) ? t.push(r) : await this.convertToEmptyWindowBackup(a) : await this.deleteStaleBackup(a);
            }
          }
          return t;
        }
        async validateEmptyWorkspaces(e) {
          if (!Array.isArray(e)) return [];
          const t = [],
            n = new Set();
          for (const r of e) {
            const s = r.backupFolder;
            if (typeof s != "string") return [];
            if (!n.has(s)) {
              n.add(s);
              const i = L(this.backupHome, s);
              (await this.doHasBackups(i)) ? t.push(r) : await this.deleteStaleBackup(i);
            }
          }
          return t;
        }
        async deleteStaleBackup(e) {
          try {
            await ae.rm(e, OT.MOVE);
          } catch (t) {
            this.logService.error(`Backup: Could not delete stale backup: ${t.toString()}`);
          }
        }
        prepareNewEmptyWindowBackup() {
          let e = hA();
          for (; this.emptyWindows.some(t => !!t.backupFolder && this.backupPathComparer.isEqual(t.backupFolder, e.id));) e = hA();
          return {
            backupFolder: e.id
          };
        }
        async convertToEmptyWindowBackup(e) {
          const t = this.prepareNewEmptyWindowBackup(),
            n = L(this.backupHome, t.backupFolder);
          try {
            await ae.rename(e, n, !1);
          } catch (r) {
            return this.logService.error(`Backup: Could not rename backup folder: ${r.toString()}`), !1;
          }
          return this.emptyWindows.push(t), !0;
        }
        async getDirtyWorkspaces() {
          const e = [];
          for (const t of this.workspaces) (await this.hasBackups(t)) && e.push(t);
          for (const t of this.folders) (await this.hasBackups(t)) && e.push(t);
          return e;
        }
        hasBackups(e) {
          let t;
          return s$e(e) ? t = L(this.backupHome, e.backupFolder) : c$e(e) ? t = L(this.backupHome, this.getFolderHash(e)) : t = L(this.backupHome, e.workspace.id), this.doHasBackups(t);
        }
        async doHasBackups(e) {
          try {
            const t = await ae.readdir(e);
            for (const n of t) try {
              if ((await ae.readdir(L(e, n))).length > 0) return !0;
            } catch {}
          } catch {}
          return !1;
        }
        storeWorkspacesMetadata() {
          const e = {
            workspaces: this.workspaces.map(({
              workspace: t,
              remoteAuthority: n
            }) => {
              const r = {
                id: t.id,
                configURIPath: t.configPath.toString()
              };
              return n && (r.remoteAuthority = n), r;
            }),
            folders: this.folders.map(({
              folderUri: t,
              remoteAuthority: n
            }) => {
              const r = {
                folderUri: t.toString()
              };
              return n && (r.remoteAuthority = n), r;
            }),
            emptyWindows: this.emptyWindows.map(({
              backupFolder: t,
              remoteAuthority: n
            }) => {
              const r = {
                backupFolder: t
              };
              return n && (r.remoteAuthority = n), r;
            })
          };
          this.stateService.setItem(xc.backupWorkspacesMetadataStorageKey, e);
        }
        getFolderHash(e) {
          const t = e.folderUri;
          let n;
          return t.scheme === $.file ? n = Be ? t.fsPath : t.fsPath.toLowerCase() : n = t.toString().toLowerCase(), u$e("md5").update(n).digest("hex");
        }
      }, xc.backupWorkspacesMetadataStorageKey = "backupWorkspaces", xc = W([w(0, je), w(1, lt), w(2, Qe), w(3, Z), w(4, _r)], xc);
    }
  }),
  fA,
  p$e = g({
    "extensionHostDebugIpc.js"() {
      "use strict";

      p(), re(), j(), fA = class {
        constructor() {
          this._onCloseEmitter = new N(), this._onReloadEmitter = new N(), this._onTerminateEmitter = new N(), this._onAttachEmitter = new N();
        }
        call(e, t, n) {
          switch (t) {
            case "close":
              return Promise.resolve(this._onCloseEmitter.fire({
                sessionId: n[0]
              }));
            case "reload":
              return Promise.resolve(this._onReloadEmitter.fire({
                sessionId: n[0]
              }));
            case "terminate":
              return Promise.resolve(this._onTerminateEmitter.fire({
                sessionId: n[0]
              }));
            case "attach":
              return Promise.resolve(this._onAttachEmitter.fire({
                sessionId: n[0],
                port: n[1],
                subId: n[2]
              }));
          }
          throw new Error("Method not implemented.");
        }
        listen(e, t, n) {
          switch (t) {
            case "close":
              return this._onCloseEmitter.event;
            case "reload":
              return this._onReloadEmitter.event;
            case "terminate":
              return this._onTerminateEmitter.event;
            case "attach":
              return this._onAttachEmitter.event;
          }
          throw new Error("Method not implemented.");
        }
      }, fA.ChannelName = "extensionhostdebugservice";
    }
  });
function _A(e, t, n = UG) {
  const r = e.find(f => f.length > 0 && f[0] !== "-"),
    s = {},
    i = ["_"],
    a = [],
    o = {};
  let l;
  for (const f in t) {
    const v = t[f];
    v.type === "subcommand" ? f === r && (l = v) : (v.alias && (s[f] = v.alias), v.type === "string" || v.type === "string[]" ? (i.push(f), v.deprecates && i.push(...v.deprecates)) : v.type === "boolean" && (a.push(f), v.deprecates && a.push(...v.deprecates)), v.global && (o[f] = v));
  }
  if (l && r) {
    const f = o;
    for (const k in l.options) f[k] = l.options[k];
    const v = [...e];
    v.splice(v.indexOf(r), 1);
    const T = n.getSubcommandReporter ? n.getSubcommandReporter(r) : void 0,
      S = _A(v, f, T);
    return {
      [r]: S,
      _: []
    };
  }
  const d = (0, OG.default)(e, {
      string: i,
      boolean: a,
      alias: s
    }),
    u = {},
    m = d;
  u._ = d._.map(f => String(f)).filter(f => f.length > 0), delete m._;
  for (const f in t) {
    const v = t[f];
    if (v.type === "subcommand") continue;
    v.alias && delete m[v.alias];
    let T = m[f];
    if (v.deprecates) for (const S of v.deprecates) m.hasOwnProperty(S) && (T || (T = m[S], T && n.onDeprecatedOption(S, v.deprecationMessage || E(1906, null, f))), delete m[S]);
    if (typeof T < "u") {
      if (v.type === "string[]") {
        if (Array.isArray(T) || (T = [T]), !v.allowEmptyValue) {
          const S = T.filter(k => k.length > 0);
          S.length !== T.length && (n.onEmptyValue(f), T = S.length > 0 ? S : void 0);
        }
      } else v.type === "string" && (Array.isArray(T) ? (T = T.pop(), n.onMultipleValues(f, T)) : !T && !v.allowEmptyValue && (n.onEmptyValue(f), T = void 0));
      u[f] = T, v.deprecationMessage && n.onDeprecatedOption(f, v.deprecationMessage);
    }
    delete m[f];
  }
  for (const f in m) n.onUnknownOption(f);
  return u;
}