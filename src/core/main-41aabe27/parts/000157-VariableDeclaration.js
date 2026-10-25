var G1,
  V1,
  Ont = g({
    "updateService.snap.js"() {
      "use strict";

      p(), le(), re(), be(), ze(), Vt(), te(), Po(), G1 = class {
        constructor(e, t, n) {
          if (this.lifecycleMainService = e, this.logService = n, this._state = xe.Uninitialized, this._onStateChange = new N(), this.onStateChange = this._onStateChange.event, t.disableUpdates) {
            this.logService.info("update#ctor - updates are disabled");
            return;
          }
          this.setState(xe.Idle(this.getUpdateType())), this.scheduleCheckForUpdates(30 * 1e3).then(void 0, r => this.logService.error(r));
        }
        get state() {
          return this._state;
        }
        setState(e) {
          this.logService.info("update#setState", e.type), this._state = e, this._onStateChange.fire(e);
        }
        scheduleCheckForUpdates(e = 3600 * 1e3) {
          return Rn(e).then(() => this.checkForUpdates(!1)).then(() => this.scheduleCheckForUpdates(3600 * 1e3));
        }
        async checkForUpdates(e) {
          this.logService.trace("update#checkForUpdates, state = ", this.state.type), this.state.type === "idle" && this.doCheckForUpdates(e);
        }
        async downloadUpdate() {
          this.logService.trace("update#downloadUpdate, state = ", this.state.type), this.state.type === "available for download" && (await this.doDownloadUpdate(this.state));
        }
        doDownloadUpdate(e) {
          return Promise.resolve(void 0);
        }
        async applyUpdate() {
          this.logService.trace("update#applyUpdate, state = ", this.state.type), this.state.type === "downloaded" && (await this.doApplyUpdate());
        }
        doApplyUpdate() {
          return Promise.resolve(void 0);
        }
        quitAndInstall() {
          return this.logService.trace("update#quitAndInstall, state = ", this.state.type), this.state.type !== "ready" || (this.logService.trace("update#quitAndInstall(): before lifecycle quit()"), this.lifecycleMainService.quit(!0).then(e => {
            this.logService.trace(`update#quitAndInstall(): after lifecycle quit() with veto: ${e}`), !e && (this.logService.trace("update#quitAndInstall(): running raw#quitAndInstall()"), this.doQuitAndInstall());
          })), Promise.resolve(void 0);
        }
        getUpdateType() {
          return 2;
        }
        doQuitAndInstall() {}
        async _applySpecificUpdate(e) {}
        async _setUpdateBaseUrl(e) {}
      }, G1 = W([w(0, ft), w(1, je), w(2, Z)], G1), V1 = class extends G1 {
        constructor(e, t, n, r, s) {
          super(n, r, s), this.snap = e, this.snapRevision = t;
          const i = Dnt(it(this.snap)),
            a = O.fromNodeEventEmitter(i, "change", (u, m) => m),
            o = O.filter(a, u => u === "current"),
            d = O.debounce(o, (u, m) => m, 2e3)(() => this.checkForUpdates(!1));
          n.onWillShutdown(() => {
            d.dispose(), i.close();
          });
        }
        doCheckForUpdates() {
          this.setState(xe.CheckingForUpdates(!1)), this.isUpdateAvailable().then(e => {
            e ? this.setState(xe.Ready({
              version: "something"
            })) : this.setState(xe.Idle(2));
          }, e => {
            this.logService.error(e), this.setState(xe.Idle(2, e.message || e));
          });
        }
        doQuitAndInstall() {
          this.logService.trace("update#quitAndInstall(): running raw#quitAndInstall()"), Pnt("sleep 3 && " + kt(process.argv[0]), {
            shell: !0,
            detached: !0,
            stdio: "ignore"
          });
        }
        async isUpdateAvailable() {
          const e = await new Promise((n, r) => Nnt(`${it(this.snap)}/current`, (s, i) => s ? r(s) : n(i))),
            t = kt(e);
          return this.snapRevision !== t;
        }
        isLatestVersion() {
          return this.isUpdateAvailable().then(void 0, e => {
            this.logService.error("update#checkForSnapUpdate(): Could not get realpath of application.");
          });
        }
      }, V1 = W([w(2, ft), w(3, je), w(4, Z)], V1);
    }
  });
import * as Lnt from "crypto";
import * as Unt from "fs";
async function xnt(e, t) {
  if ((await new Promise((s, i) => {
    const a = Unt.createReadStream(e),
      o = Lnt.createHash("sha256");
    a.pipe(o);
    const l = rT((d, u) => {
      a.removeAllListeners(), o.removeAllListeners(), a.destroy(), d ? i(d) : s(u);
    });
    a.once("error", l), a.once("end", l), o.once("error", l), o.once("data", d => l(void 0, d.toString("hex")));
  })) !== t) throw new Error("Hash mismatch");
}
var Fnt = g({
  "crypto.js"() {
    "use strict";

    p(), sT();
  }
});
import { spawn as $1 } from "child_process";
import * as jt from "fs";
import { tmpdir as Wnt } from "os";
async function Bnt(e, t = 1e3) {
  for (; !e();) await Rn(t);
}
function Uo() {
  return typeof q1 > "u" && (q1 = [L(it(process.execPath), "unins000.exe"), L(it(process.execPath), "Uninstall Cursor.exe"), L(it(process.execPath), "Uninstall Cursor Nightly.exe"), L(it(process.execPath), "Uninstall Cursor Lab.exe")].find(n => {
    try {
      return jt.existsSync(n);
    } catch {
      return !1;
    }
  }) ? 0 : 1), q1;
}
function Gnt(e) {
  return `CursorUpdateSupervisor-${e}`;
}
function lve(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (!Vnt(t)) return;
  const n = t.schemaVersion,
    r = t.installationId,
    s = t.targetVersion,
    i = t.createdAtUnixMs;
  if (!(n !== j1 || typeof r != "string" || !dve(r) || typeof s != "string" || s.length === 0 || s.length > 128 || typeof i != "number" || !Number.isInteger(i) || Date.now() - i > vve || i - Date.now() > Tve)) return {
    schemaVersion: n,
    installationId: r,
    targetVersion: s,
    createdAtUnixMs: i
  };
}
function dve(e) {
  return e.length > 0 && e.length <= 128 && /^[a-zA-Z0-9-]+$/.test(e);
}
function Vnt(e) {
  return typeof e == "object" && e !== null;
}
function uve(e, t) {
  const n = it(e),
    r = `${e}.${process.pid}.tmp`;
  jt.mkdirSync(n, {
    recursive: !0
  }), jt.writeFileSync(r, `${JSON.stringify(t, void 0, 2)}
`);
  try {
    jt.renameSync(r, e);
  } catch {
    jt.copyFileSync(r, e), jt.rmSync(r, {
      force: !0
    });
  }
}
var j1,
  mve,
  pve,
  hve,
  gl,
  gve,
  fve,
  _ve,
  vve,
  Tve,
  H1,
  q1,
  Rf,
  $nt = g({
    "updateService.win32.js"() {
      "use strict";

      p(), le(), Nt(), uc(), re(), be(), Se(), Fnt(), fn(), ot(), ze(), Wt(), Vt(), te(), qi(), ht(), ks(), rs(), Po(), C2(), zn(), ove(), j1 = 1, mve = "update-supervisor", pve = "win32", hve = "active.json", gl = "inno_updater.exe", gve = "cursor-update.journal.json", fve = "_bak", _ve = 1e3, vve = 1440 * 60 * 1e3, Tve = 300 * 1e3, H1 = "cursor.update.installationId", q1 = void 0, Rf = class extends ye {
        constructor(e, t, n, r, s, i, a, o, l, d, u) {
          super(t, n, s, i, a, d, u), this.machineId = e, this.telemetryService = r, this.fileService = o, this.nativeHostMainService = l, this.isSystemShuttingDown = !1, t.setRelaunchHandler(this), this._register(t.onWillShutdown(m => {
            const f = this.preparedUpdateSupervisor;
            if (f) {
              if (!this.isUpdateSupervisorEnabled()) {
                this.clearPreparedQuitAndInstall();
                return;
              }
              m.join("win32UpdateSupervisor", this.armUpdateSupervisor(f));
            }
          })), this._register(O.once(this.nativeHostMainService.onWillShutdownOS)(() => {
            if (this.isSystemShuttingDown = !0, this.logService.info("Win32UpdateService: system shutdown detected; skipping updates."), this.state.type === "ready" && this.state.update) {
              const m = this.applicationStorageMainService.get(H1, -1, void 0);
              this.queueShutdownSafeUpdateEvent({
                type: "cursor.update.win32.shutdownDuringPendingUpdate",
                data: {
                  updateVersion: this.state.update.version,
                  hasStagedFlag: !!this.availableUpdate?.updateFilePath,
                  ...this.getStoredUpdateTelemetryContext(),
                  ...(m !== void 0 ? {
                    installationId: m
                  } : {})
                }
              });
            }
          }));
        }
        get cachePath() {
          const e = Math.random().toString(36).substring(2, 15),
            t = L(Wnt(), `vscode-${this.productService.quality}-${this.productService.target}-${process.arch}-${e}`);
          return jt.promises.mkdir(t, {
            recursive: !0
          }).then(() => t);
        }
        handleRelaunch(e) {
          return e?.addArgs || e?.removeArgs ? !1 : this.isSystemShuttingDown ? (this.logService.trace("update#handleRelaunch(): system shutdown detected; not applying update"), !1) : this.state.type !== "ready" || !this.availableUpdate ? !1 : (this.logService.trace("update#handleRelaunch(): running raw#quitAndInstall()"), this.markUpdateInstallation(), this.doQuitAndInstall(), !0);
        }
        async initialize() {
          if (await this.applicationStorageMainService.whenReady, this.drainShutdownSafeUpdateEvents(), this.productService.target === "user" && (await this.nativeHostMainService.isAdmin(void 0))) {
            this.setState(xe.Disabled(5)), this.logService.info("update#ctor - updates are disabled due to running as Admin in user setup");
            return;
          }
          this.recoverInterruptedUpdateSwap(), this.storeMarkerlessPostRestartSnapshot(), await super.initialize();
        }
        shouldSendAuthHeaders() {
          return this.applicationStorageMainService.getBoolean(G2, -1, !1);
        }
        buildUpdateFeedUrl(e, t = !1) {
          let n = `win32-${process.arch}`;
          return Uo() === 1 ? n += "-archive" : this.productService.target === "user" && (n += "-user"), this.createUpdateURL(n, e, this.productService, t);
        }
        getPendingUpdateVersionIfAbortable() {
          if (this.state.type === "ready") return this.availableUpdate?.updateFilePath ? void 0 : this.state.update?.version;
          if (this.state.type === "downloaded") return this.state.update?.version;
        }
        async getOutdatedUpdateCheckResponseVersion(e) {
          const t = await jd(e);
          return t?.url ? t.version : void 0;
        }
        invalidateUpdate(e, t) {
          this.availableUpdate = void 0, this.setState(xe.Idle(Uo()));
        }
        doCheckForUpdates(e) {
          if (!this.url) return;
          this.setState(xe.CheckingForUpdates(e));
          let t;
          this.shouldSendAuthHeaders() ? t = this.requestService.request({
            url: this.url,
            headers: this.getUpdateRequestHeaders()
          }, Ae.None) : t = this.requestService.request({
            url: this.url
          }, Ae.None), t.then(jd).then(n => {
            const r = Uo();
            return !n || !n.url || !n.version || !n.productVersion ? (this.setState(xe.Idle(r)), Promise.resolve(null)) : r === 1 ? (this.setState(xe.AvailableForDownload(n)), Promise.resolve(null)) : (this.setState(xe.Downloading), this.cleanup(n.version).then(() => this.getUpdatePackagePath(n.version).then(s => ae.exists(s).then(i => {
              if (i) return Promise.resolve(s);
              const a = `${s}.tmp`;
              return this.requestService.request({
                url: n.url
              }, Ae.None).then(o => {
                if (!$d(o)) throw new Error("Server returned " + o.res.statusCode);
                if (n$(o)) throw new Error("Server returned no content");
                return o;
              }).then(o => this.fileService.writeFile(F.file(a), o.stream)).then(n.sha256hash ? () => xnt(a, n.sha256hash) : () => {}).then(() => ae.rename(a, s, !1)).then(() => s);
            })).then(async s => {
              if (this.availableUpdate = {
                packagePath: s
              }, this.setState(xe.Downloaded(n)), this.scheduleCheckForOutdatedUpdate(), this.configurationService.getValue("update.enableWindowsBackgroundUpdates")) {
                if (this.productService.target === "user") {
                  if ((await this.abortBeforeReadyIfOutdated(n.version)) || this.state.type !== "downloaded") return;
                  this.doApplyUpdate();
                }
              } else {
                if ((await this.abortBeforeReadyIfOutdated(n.version)) || this.state.type !== "downloaded") return;
                this.setState(xe.Ready(n));
              }
            })));
          }).catch(n => {
            this.logService.error(n);
            const r = e ? n.message || n : void 0;
            this.setState(xe.Idle(Uo(), r));
          });
        }
        async doDownloadUpdate(e) {
          e.update.url && this.nativeHostMainService.openExternal(void 0, e.update.url), this.setState(xe.Idle(Uo()));
        }
        async getUpdatePackagePath(e) {
          const t = await this.cachePath;
          return L(t, `CodeSetup-${this.productService.quality}-${e}.exe`);
        }
        async cleanup(e = null) {
          const t = e ? i => !new RegExp(`${this.productService.quality}-${e}\\.exe$`).test(i) : () => !0,
            n = await this.cachePath,
            s = (await ae.readdir(n)).filter(t).map(async i => {
              try {
                await jt.promises.unlink(L(n, i));
              } catch {}
            });
          await Promise.all(s);
        }
        async doApplyUpdate() {
          if (this.isSystemShuttingDown) return this.logService.info("update#doApplyUpdate(): system shutdown in progress; skipping update"), Promise.resolve(void 0);
          if (this.state.type !== "downloaded" || !this.availableUpdate) return Promise.resolve(void 0);
          const e = this.state.update;
          this.setState(xe.Updating(e));
          const t = await this.cachePath;
          this.availableUpdate.updateFilePath = L(t, `CodeSetup-${this.productService.quality}-${e.version}.flag`), this.isUpdateSupervisorEnabled() && this.supportsUpdateSupervisorProtocol(e) && (this.availableUpdate.supervisorManifestPath = this.getUpdateSupervisorManifestPath()), await ae.writeFile(this.availableUpdate.updateFilePath, "flag");
          const n = ["/verysilent", "/log", `/update="${this.availableUpdate.updateFilePath}"`, "/nocloseapplications", "/mergetasks=!desktopicon,!quicklaunchicon"];
          this.availableUpdate.supervisorManifestPath && n.push(`/supervisor="${this.availableUpdate.supervisorManifestPath}"`), $1(this.availableUpdate.packagePath, n, {
            detached: !0,
            stdio: ["ignore", "ignore", "ignore"],
            windowsVerbatimArguments: !0
          }).once("exit", () => {
            this.availableUpdate = void 0, this.setState(xe.Idle(Uo()));
          });
          const s = `${this.productService.win32MutexName}-ready`,
            i = await import("@vscode/windows-mutex");
          Bnt(() => i.isActive(s)).then(() => {
            this.setState(xe.Ready(e)), this.productService.target !== "user" && this.quitAndInstall();
          });
        }
        doQuitAndInstall() {
          if (this.isSystemShuttingDown) {
            this.logService.info("update#quitAndInstall(): system shutdown in progress; skipping update"), this.clearPreparedQuitAndInstall();
            return;
          }
          if (this.state.type !== "ready" || !this.availableUpdate) {
            this.clearPreparedQuitAndInstall();
            return;
          }
          this.logService.trace("update#quitAndInstall(): running raw#quitAndInstall()");
          const e = this.state.update,
            t = this.applicationStorageMainService.get(H1, -1, void 0),
            n = {
              updateVersion: e.version,
              ...this.getStoredUpdateTelemetryContext(),
              ...(t !== void 0 ? {
                installationId: t
              } : {})
            };
          this.availableUpdate.updateFilePath ? (this.queueShutdownSafeUpdateEvent({
            type: "cursor.update.win32.promotionTriggered",
            data: {
              ...n,
              triggerKind: "updateFlagUnlinked"
            }
          }), jt.unlinkSync(this.availableUpdate.updateFilePath)) : (this.queueShutdownSafeUpdateEvent({
            type: "cursor.update.win32.promotionTriggered",
            data: {
              ...n,
              triggerKind: "installerSpawned"
            }
          }), $1(this.availableUpdate.packagePath, ["/silent", "/log", "/mergetasks=!desktopicon,!quicklaunchicon"], {
            detached: !0,
            stdio: ["ignore", "ignore", "ignore"]
          })), this.preparedUpdateSupervisor = void 0;
        }
        prepareForQuitAndInstall() {
          if (this.preparedUpdateSupervisor = void 0, !this.isUpdateSupervisorEnabled()) return;
          const e = this.availableUpdate?.supervisorManifestPath,
            t = this.getPendingUpdateInstallationInfo();
          if (!e || !this.availableUpdate?.updateFilePath || !t || !dve(t.installationId)) return;
          const n = L(it(process.execPath), "tools", gl);
          if (!jt.existsSync(n)) {
            this.logService.warn("[UpdateSupervisor] Win32 helper is unavailable");
            return;
          }
          const r = it(e),
            s = L(r, t.installationId),
            i = L(s, gl),
            a = {
              schemaVersion: j1,
              installationId: t.installationId,
              targetVersion: t.targetVersion,
              createdAtUnixMs: Date.now()
            };
          try {
            this.pruneUpdateSupervisorAttempts(r), jt.mkdirSync(s, {
              recursive: !0
            }), jt.copyFileSync(n, i), uve(e, a), this.preparedUpdateSupervisor = {
              installation: t,
              manifestPath: e,
              attemptDirectory: s,
              supervisorPath: i
            }, this.logService.info(`[UpdateSupervisor] Prepared Win32 supervisor (installationId=${t.installationId}, targetVersion=${t.targetVersion})`);
          } catch (o) {
            this.logService.warn("[UpdateSupervisor] Failed to prepare Win32 supervisor", o), this.removeUpdateSupervisorAttempt({
              manifestPath: e,
              attemptDirectory: s,
              installationId: t.installationId
            });
          }
        }
        clearPreparedQuitAndInstall() {
          const e = this.preparedUpdateSupervisor;
          this.preparedUpdateSupervisor = void 0, e && (this.logService.info(`[UpdateSupervisor] Discarding Win32 supervisor (installationId=${e.installation.installationId})`), this.removeUpdateSupervisorAttempt({
            manifestPath: e.manifestPath,
            attemptDirectory: e.attemptDirectory,
            installationId: e.installation.installationId
          }));
        }
        onUpdateRestartCompleted(e) {
          if (!e.installationId) return;
          const t = this.readUpdateSupervisorManifest();
          if (!t || t.installationId !== e.installationId || t.targetVersion !== e.targetVersion) {
            this.logService.warn(`[UpdateSupervisor] Win32 restart acknowledgement skipped (installationId=${e.installationId}, targetVersion=${e.targetVersion})`);
            return;
          }
          const n = L(this.getUpdateSupervisorRoot(), t.installationId, "app-ready.json");
          try {
            uve(n, {
              schemaVersion: j1,
              installationId: t.installationId,
              currentVersion: e.currentVersion
            }), this.logService.info(`[UpdateSupervisor] Win32 restart acknowledged (installationId=${t.installationId}, currentVersion=${e.currentVersion})`);
          } catch (r) {
            this.logService.warn("[UpdateSupervisor] Failed to acknowledge Win32 restart", r);
          }
        }
        supportsUpdateSupervisorProtocol(e) {
          return this.productService.target === "user" && Uo() === 0 && e.version !== "unknown" && e.productVersion !== "unknown" && jt.existsSync(L(it(process.execPath), "tools", gl));
        }
        async armUpdateSupervisor(e) {
          try {
            const t = $1(e.supervisorPath, ["--supervise", e.manifestPath], {
              detached: !0,
              stdio: "ignore"
            });
            t.once("error", i => {
              this.logService.warn(`[UpdateSupervisor] Win32 supervisor process error (installationId=${e.installation.installationId})`, i);
            }), t.unref();
            const n = await import("@vscode/windows-mutex"),
              r = Gnt(e.installation.installationId),
              s = Date.now() + _ve;
            for (; Date.now() < s;) {
              if (n.isActive(r)) {
                this.logService.info(`[UpdateSupervisor] Armed Win32 supervisor (installationId=${e.installation.installationId}, pid=${t.pid ?? "unknown"})`);
                return;
              }
              await Rn(50);
            }
            this.logService.warn(`[UpdateSupervisor] Win32 supervisor did not become ready (installationId=${e.installation.installationId})`);
          } catch (t) {
            this.logService.warn(`[UpdateSupervisor] Failed to arm Win32 supervisor (installationId=${e.installation.installationId})`, t);
          }
        }
        getUpdateSupervisorRoot() {
          return L(this.environmentMainService.userDataPath, mve, pve);
        }
        getUpdateSupervisorManifestPath() {
          return L(this.getUpdateSupervisorRoot(), hve);
        }
        readUpdateSupervisorManifest() {
          try {
            return lve(jt.readFileSync(this.getUpdateSupervisorManifestPath(), "utf8"));
          } catch {
            return;
          }
        }
        pruneUpdateSupervisorAttempts(e) {
          try {
            jt.mkdirSync(e, {
              recursive: !0
            });
            for (const t of jt.readdirSync(e, {
              withFileTypes: !0
            })) try {
              jt.rmSync(L(e, t.name), {
                force: !0,
                recursive: t.isDirectory()
              });
            } catch {}
          } catch {}
        }
        removeUpdateSupervisorAttempt(e) {
          try {
            lve(jt.readFileSync(e.manifestPath, "utf8"))?.installationId === e.installationId && jt.rmSync(e.manifestPath, {
              force: !0
            });
          } catch {}
          try {
            jt.rmSync(e.attemptDirectory, {
              force: !0,
              recursive: !0
            });
          } catch {}
        }
        getPostRestartUpdateSnapshot() {
          const e = it(process.execPath),
            t = kt(e).toLowerCase() === "_",
            n = t ? it(e) : e,
            r = kt(process.execPath),
            s = L(n, "_");
          return {
            hadRestartMarker: !0,
            rootInstallDirExists: this.pathExists(n),
            rootCursorExeExists: this.pathExists(L(n, r)),
            stagedDirExists: this.pathExists(s),
            stagedCursorExeExists: this.pathExists(L(s, r)),
            execPathUnderStagedDir: t
          };
        }
        pathExists(e) {
          try {
            return jt.existsSync(e);
          } catch {
            return !1;
          }
        }
        storeMarkerlessPostRestartSnapshot() {
          try {
            const e = this.applicationStorageMainService.getBoolean("cursor.update.restartMarker", -1, !1);
            if (e && this.applicationStorageMainService.get("cursor.update.targetVersion", -1, void 0)) return;
            const t = this.getPostRestartUpdateSnapshot();
            if (!t.stagedDirExists && !t.execPathUnderStagedDir) return;
            const n = this.applicationStorageMainService.get(H1, -1, void 0);
            this.storeUpdateEvent({
              type: "cursor.update.win32.postRestartSnapshot",
              data: {
                currentVersion: this.productService.version,
                ...t,
                hadRestartMarker: e,
                ...this.getStoredUpdateTelemetryContext(),
                ...(n !== void 0 ? {
                  installationId: n
                } : {})
              }
            });
          } catch (e) {
            this.logService.error("update#initialize - failed to report markerless post-restart snapshot", e);
          }
        }
        recoverInterruptedUpdateSwap() {
          try {
            if (!this.applicationStorageMainService.getBoolean(ave, -1, !1)) return;
            const e = it(process.execPath),
              n = kt(e).toLowerCase() === "_" ? it(e) : e,
              r = this.pathExists(L(n, gve)),
              s = this.pathExists(L(n, fve));
            if (!r && !s) return;
            const a = [L(n, "_", "tools", gl), L(n, "tools", gl)].find(o => this.pathExists(o));
            if (a !== void 0) try {
              const o = $1(a, ["--recover", n], {
                detached: !0,
                stdio: "ignore"
              });
              o.once("error", l => this.logService.warn("update#initialize - interrupted update swap recovery failed to start", l)), o.unref();
            } catch (o) {
              this.logService.warn("update#initialize - interrupted update swap recovery failed to spawn", o);
            } else this.logService.warn(`update#initialize - interrupted update swap detected but ${gl} is missing; cannot recover`);
          } catch (e) {
            this.logService.error("update#initialize - failed to recover interrupted update swap", e);
          }
        }
        getShutdownSafeUpdateEventsPath() {
          return L(this.environmentMainService.userDataPath, "cursor-update-pending-events.json");
        }
        readShutdownSafeUpdateEvents(e) {
          for (const t of [`${e}.tmp`, e]) try {
            const n = JSON.parse(jt.readFileSync(t, "utf8"));
            if (Array.isArray(n)) return n;
          } catch {}
          return [];
        }
        queueShutdownSafeUpdateEvent(e) {
          try {
            const t = this.getShutdownSafeUpdateEventsPath(),
              n = this.readShutdownSafeUpdateEvents(t);
            for (; n.length >= 20;) n.shift();
            n.push(e.recordedAtUnixMs === void 0 ? {
              ...e,
              recordedAtUnixMs: Date.now()
            } : e);
            const r = `${t}.tmp`;
            jt.writeFileSync(r, JSON.stringify(n), {
              flush: !0
            }), jt.renameSync(r, t);
          } catch (t) {
            this.logService.error("update#queueShutdownSafeUpdateEvent - failed to persist event", t);
          }
        }
        drainShutdownSafeUpdateEvents() {
          try {
            const e = this.getShutdownSafeUpdateEventsPath(),
              t = `${e}.tmp`;
            if (!jt.existsSync(e) && !jt.existsSync(t)) return;
            const n = this.readShutdownSafeUpdateEvents(e);
            jt.rmSync(e, {
              force: !0
            }), jt.rmSync(t, {
              force: !0
            });
            for (const r of n) this.storeUpdateEvent(r);
          } catch (e) {
            this.logService.error("update#drainShutdownSafeUpdateEvents - failed", e);
          }
        }
        storeUpdateEvent(e) {
          const t = this.applicationStorageMainService.get(dl, -1, "[]"),
            n = JSON.parse(t);
          for (; n.length > 30;) n.shift();
          n.push(e.recordedAtUnixMs === void 0 ? {
            ...e,
            recordedAtUnixMs: Date.now()
          } : e), this.applicationStorageMainService.store(dl, JSON.stringify(n), -1, 1);
        }
        getUpdateType() {
          return Uo();
        }
        async _applySpecificUpdate(e) {
          if (this.state.type !== "idle") return;
          const t = this.configurationService.getValue("update.enableWindowsBackgroundUpdates"),
            n = {
              version: "unknown",
              productVersion: "unknown"
            };
          this.setState(xe.Downloading), this.availableUpdate = {
            packagePath: e
          }, this.setState(xe.Downloaded(n)), t ? this.productService.target === "user" && this.doApplyUpdate() : this.setState(xe.Ready(n));
        }
      }, W([Fe], Rf.prototype, "cachePath", null), Rf = W([w(1, ft), w(2, lt), w(3, $i), w(4, je), w(5, mi), w(6, Z), w(7, dn), w(8, Ss), w(9, Qe), w(10, vn)], Rf);
    }
  });
function jnt(e, t, n) {
  const r = l1(t, n);
  if (r === void 0) return;
  const s = Uge(r);
  return e.find(i => i.ctx === s);
}
var kve,
  Sve,
  Hnt = g({
    "urlIpc.js"() {
      "use strict";

      p(), Se(), xge(), LO(), kve = class {
        constructor(e) {
          this.channel = e;
        }
        handleURL(e, t) {
          return this.channel.call("handleURL", [e.toJSON(), t]);
        }
      }, Sve = class {
        constructor(e, t) {
          this.next = e, this.logService = t;
        }
        async routeCall(e, t, n, r) {
          if (t !== "handleURL") throw new Error(`Call not found: ${t}`);
          if (Array.isArray(n) && n.length > 0) {
            const s = F.revive(n[0]),
              i = n[1];
            this.logService.trace("URLHandlerRouter#routeCall() with URI argument", s.toString(!0));
            const a = l1(s, i);
            if (a !== void 0) {
              this.logService.trace(`URLHandlerRouter#routeCall(): found target window with id "${a}"`);
              const o = jnt(e.connections, s, i);
              if (o) return this.logService.trace("URLHandlerRouter#routeCall(): found a connection to route"), o;
              if (this.logService.trace("URLHandlerRouter#routeCall(): did not find a connection to route"), i?.targetWindowId !== void 0) throw new Error(`URL target window ${a} is not connected`);
            } else this.logService.trace("URLHandlerRouter#routeCall(): did not find a target window");
          } else this.logService.trace("URLHandlerRouter#routeCall() without URI argument");
          return this.next.routeCall(e, t, n, r);
        }
        routeEvent(e, t) {
          throw new Error(`Event not found: ${t}`);
        }
      };
    }
  }),
  yve,
  K1,
  qnt = g({
    "urlService.js"() {
      "use strict";

      p(), le(), j(), Se(), ht(), yve = class extends Y {
        constructor() {
          super(...arguments), this.handlers = new Set();
        }
        open(e, t) {
          const n = [...this.handlers.values()];
          return k6e(n.map(r => () => r.handleURL(e, t)), void 0, !1).then(r => r || !1);
        }
        registerHandler(e) {
          return this.handlers.add(e), ge(() => this.handlers.delete(e));
        }
      }, K1 = class extends yve {
        constructor(e) {
          super(), this.productService = e;
        }
        create(e) {
          let {
            authority: t,
            path: n,
            query: r,
            fragment: s
          } = e || {
            authority: void 0,
            path: void 0,
            query: void 0,
            fragment: void 0
          };
          return t && n && n.indexOf("/") !== 0 && (n = `/${n}`), F.from({
            scheme: this.productService.urlProtocol,
            authority: t,
            path: n,
            query: r,
            fragment: s
          });
        }
      }, K1 = W([w(0, Qe)], K1);
    }
  });
import { app as wve } from "electron";
var Eve,
  Knt = g({
    "electronUrlListener.js"() {
      "use strict";

      p(), le(), re(), j(), oe(), Se(), WO(), Eve = class extends Y {
        constructor(e, t, n, r, s, i) {
          if (super(), this.windowsMainService = n, this.logService = i, this.uris = [], this.retryCount = 0, this.initialTargetWindowCaptured = !1, this.waitingForInitialWindow = !0, this.urlProtocol = s.urlProtocol, this.urlDispatchQueue = new Vge(t, s.urlProtocol), e && (i.trace("ElectronURLListener initialUrisToHandle:", e.map(o => o.originalUrl)), this.uris = e), ee) {
            const o = r.isBuilt ? [] : [`"${r.appRoot}"`];
            o.push("--open-url", "--"), wve.setAsDefaultProtocolClient(s.urlProtocol, process.execPath, o);
          }
          const a = O.map(O.fromNodeEventEmitter(wve, "open-url", (o, l) => ({
            event: o,
            url: l
          })), ({
            event: o,
            url: l
          }) => (o.preventDefault(), l));
          this._register(a(o => {
            const l = this.uriFromRawUrl(o);
            if (!l) return;
            if (this.waitingForInitialWindow && !this.hasReadyWindow()) {
              this.uris.push({
                uri: l,
                originalUrl: o
              });
              return;
            }
            const d = this.getActiveWindowId(),
              u = d === void 0 && xO(l, this.urlProtocol) ? this.getOrOpenActiveWindow() : d;
            this.urlDispatchQueue.enqueue(l, {
              originalUrl: o
            }, u).then(m => {
              m || this.logService.error("ElectronURLListener: URL was not handled");
            }).catch(m => {
              this.logService.error("ElectronURLListener: failed to handle URL", m);
            });
          })), this.hasReadyWindow() ? (i.trace("ElectronURLListener: window is ready to handle URLs"), this.waitingForInitialWindow = !1, this.flush()) : (i.trace("ElectronURLListener: waiting for window to be ready to handle URLs..."), this._register(O.once(n.onDidSignalReadyWindow)(() => {
            this.waitingForInitialWindow = !1, this.flush();
          })));
        }
        hasReadyWindow() {
          return this.windowsMainService.getWindows().some(e => e.isReady);
        }
        getActiveWindowId() {
          return UO(this.windowsMainService);
        }
        getOrOpenActiveWindow() {
          if (!this.activeWindowPromise) {
            const t = this.openActiveWindow().finally(() => {
              this.activeWindowPromise === t && (this.activeWindowPromise = void 0);
            });
            this.activeWindowPromise = t;
          }
          return this.activeWindowPromise;
        }
        async openActiveWindow() {
          const e = (await this.windowsMainService.openEmptyWindow({
            context: 6
          })).at(0);
          if (!e) throw new Error("Failed to open a window for a protocol URL");
          if (await e.ready(), !cl(e)) throw new Error(`Window ${e.id} cannot handle protocol URLs`);
          return e.id;
        }
        uriFromRawUrl(e) {
          try {
            return F.parse(e);
          } catch {
            return;
          }
        }
        flush() {
          this.doFlush().catch(e => {
            this.logService.error("ElectronURLListener#flush(): failed unexpectedly", e);
          });
        }
        async doFlush() {
          if (this.retryCount++ > 10) {
            this.logService.error("ElectronURLListener#flush(): giving up after 10 retries");
            return;
          }
          this.logService.trace("ElectronURLListener#flush(): flushing URLs"), this.initialTargetWindowCaptured || (this.initialTargetWindowId = this.getActiveWindowId(), this.initialTargetWindowCaptured = !0);
          const e = [];
          await Promise.all(this.uris.map(async t => {
            try {
              (await this.urlDispatchQueue.enqueue(t.uri, {
                originalUrl: t.originalUrl
              }, this.initialTargetWindowId)) ? this.logService.trace("ElectronURLListener#flush(): URL was handled", t.originalUrl) : (this.logService.trace("ElectronURLListener#flush(): URL was not yet handled", t.originalUrl), e.push(t));
            } catch (n) {
              this.logService.error("ElectronURLListener#flush(): failed to handle URL", n), e.push(t);
            }
          })), e.length !== 0 && (this.uris = e, Wn(() => this.flush(), 500, this._store));
        }
      };
    }
  }),
  V2,
  znt = g({
    "webviewManagerService.js"() {
      "use strict";

      p(), ne(), V2 = Q("webviewManagerService");
    }
  });
import { protocol as Ynt } from "electron";