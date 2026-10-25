var L2,
  nve,
  rve,
  sve,
  W1,
  U2,
  x2,
  ive,
  F2,
  W2,
  B2,
  Lo,
  wnt = g({
    "updateService.darwin.js"() {
      "use strict";

      p(), le(), uc(), re(), j(), $e(), ot(), ze(), Vt(), te(), ht(), ks(), rs(), Po(), btt(), S_e(), C2(), zn(), ya(), F1(), o2(), wc(), snt(), cnt(), dnt(), L2 = 5e3, nve = "darwin-update-exit-watchdog.json", rve = 6e4, sve = 1e4, W1 = "cursor-update-supervisor", U2 = "update-supervisor", x2 = "active.json", ive = 3600 * 1e3, F2 = 113, W2 = "cursor.update.shipItCacheResetTarget", B2 = "cursor.update.shipItCacheResetAt", Lo = class extends ye {
        constructor(e, t, n, r, s, i, a, o, l, d, u) {
          super(t, n, s, i, a, o, l), this.machineId = e, this.telemetryService = r, this.tracingService = d, this.themeMainService = u, this.disposables = new Te(), this._usingBackupUrl = !1, this.installAuthorizationFailed = !1, t.setRelaunchHandler(this);
        }
        get onRawError() {
          return O.fromNodeEventEmitter(xa.autoUpdater, "error", (e, t) => t);
        }
        get onRawUpdateNotAvailable() {
          return O.fromNodeEventEmitter(xa.autoUpdater, "update-not-available");
        }
        get onRawUpdateAvailable() {
          return O.fromNodeEventEmitter(xa.autoUpdater, "update-available");
        }
        get onRawUpdateDownloaded() {
          return O.fromNodeEventEmitter(xa.autoUpdater, "update-downloaded", (e, t, n, r) => ({
            version: n,
            productVersion: n,
            timestamp: r
          }));
        }
        handleRelaunch(e) {
          return e?.addArgs || e?.removeArgs || this.state.type !== "ready" ? !1 : (this.logService.trace("update#handleRelaunch(): running raw#quitAndInstall()"), this.markUpdateInstallation(), this.doQuitAndInstall(), !0);
        }
        async initialize() {
          this.onRawError(this.onError, this, this.disposables), this.onRawUpdateAvailable(this.onUpdateAvailable, this, this.disposables), this.onRawUpdateDownloaded(this.onUpdateDownloaded, this, this.disposables), this.onRawUpdateNotAvailable(this.onUpdateNotAvailable, this, this.disposables), await super.initialize(), this.reportExitWatchdogMarkerIfPresent(), this.logUpdateSupervisorGate("startup"), this.disposables.add(this.applicationStorageMainService.onDidChangeValue(-1, v2, this.disposables)(() => this.logUpdateSupervisorGate("storage-change")));
        }
        logUpdateSupervisorGate(e) {
          this.logService.info(`[UpdateSupervisor] Cached gate ${e} (enabled=${this.isUpdateSupervisorEnabled()})`);
        }
        onError(e) {
          if (this.logService.info("UpdateService onError()"), this.logService.error("UpdateService (using backup url: " + this._usingBackupUrl + ") error:", e), this.state.type === "downloading") {
            this.onInterruptedDownload("error", e);
            return;
          }
          const n = this.state.type === "checking for updates" && this.state.explicit ? e : void 0;
          this.setState(xe.Idle(1, n));
        }
        onInterruptedDownload(e, t) {
          const n = pnt(t);
          this.reportInterruptedDownloadToSentry(e, n);
          const r = n !== void 0 && hnt(n);
          if (r && (this.installAuthorizationFailed = !0, this.logService.warn(`UpdateService pausing automatic update checks: the administrator prompt to install the update failed (OSStatus ${n})`)), this.stagedUpdate) {
            this.logService.warn(`UpdateService offering staged update ${this.stagedUpdate.version} again after interrupted download (${e})`), this.setState(xe.Ready(this.stagedUpdate)), r || this.scheduleCheckForOutdatedUpdate(ive);
            return;
          }
          this.setState(xe.Idle(1)), r || this.resetNativeUpdaterAfterInterruptedDownload(e);
        }
        resetNativeUpdaterAfterInterruptedDownload(e) {
          if (!this.url) {
            this.logService.warn(`UpdateService could not reset native updater after interrupted download (${e}): no feed URL`);
            return;
          }
          this.logService.warn(`UpdateService resetting native updater after interrupted download (${e})`), this.setFeedURL(this.url);
        }
        async reportInterruptedDownloadToSentry(e, t) {
          try {
            if (!(await this.waitForSentryBootstrap())) return;
            const n = {
              level: "warning",
              exception: {
                values: [{
                  type: "DarwinUpdateDownloadInterrupted",
                  value: `Update download interrupted (${e})`
                }]
              },
              tags: {
                "event.process": "main",
                cursor_update_event: "darwin_update_download_interrupted",
                interruption_reason: e,
                ...(t !== void 0 ? {
                  os_status: t
                } : {})
              },
              extra: {
                product_version: this.productService.version,
                product_quality: this.productService.quality
              }
            };
            Ar()?.captureEvent(n);
          } catch (n) {
            this.logService.warn("UpdateService reportInterruptedDownloadToSentry() - failed", n);
          }
        }
        async reportExitWatchdogMarkerIfPresent() {
          const e = this.getExitWatchdogMarkerPath();
          if (nn.existsSync(e)) try {
            const t = _nt(nn.readFileSync(e, "utf8"));
            try {
              nn.unlinkSync(e);
            } catch {}
            if (!t || (this.logService.warn(`UpdateService detected previous Darwin exit watchdog timeout (elapsed=${t.elapsedMs}ms)`), !(await this.waitForSentryBootstrap()))) return;
            const n = ynt(t.samplePath),
              r = {
                level: "warning",
                exception: {
                  values: [{
                    type: "DarwinUpdateExitWatchdogTimeout",
                    value: "Darwin update exit watchdog timed out"
                  }]
                },
                tags: {
                  "event.process": "main",
                  cursor_update_event: "darwin_exit_watchdog_timeout",
                  schema_version: String(t.schemaVersion),
                  expected_command: t.expectedCommand,
                  sample_attached: String(n !== void 0)
                },
                extra: {
                  created_at: t.createdAt,
                  parent_pid: t.parentPid,
                  timeout_ms: t.timeoutMs,
                  elapsed_ms: t.elapsedMs,
                  sigkill_sent: t.sigkillSent,
                  product_version: this.productService.version,
                  product_quality: this.productService.quality
                }
              };
            Ar()?.captureEvent(r, {
              attachments: n ? [n] : []
            });
          } catch (t) {
            this.logService.warn("UpdateService reportExitWatchdogMarkerIfPresent() - failed to process marker", t);
          }
        }
        async waitForSentryBootstrap(e = {}) {
          try {
            await this.applicationStorageMainService.whenReady;
            const t = this.applicationStorageMainService.get("cursorAuth/accessToken", -1),
              n = await knt({
                tracingService: this.tracingService,
                shouldWaitForUser: !!t,
                timeoutMs: rve
              });
            if (n.privacyMode === !0) return this.logService.info("UpdateService waitForSentryBootstrap() - skipping report because privacy mode is enabled"), !1;
            if (n.privacyMode === null && (this.logService.warn("UpdateService waitForSentryBootstrap() - timed out waiting for privacy mode state"), e.requireKnownPrivacyMode)) return !1;
            t && !n.hasUser && this.logService.warn("UpdateService waitForSentryBootstrap() - timed out waiting for Sentry user context");
          } catch (t) {
            if (this.logService.warn("UpdateService waitForSentryBootstrap() - failed while waiting for Sentry bootstrap", t), e.requireKnownPrivacyMode) return !1;
          }
          return !0;
        }
        buildUpdateFeedUrl(e, t = !1) {
          let n;
          this.productService.darwinUniversalAssetId ? n = this.productService.darwinUniversalAssetId : n = process.arch === "x64" ? "darwin" : "darwin-arm64";
          const r = this.createUpdateURL(n, e, this.productService, t);
          return t ? r : this.setFeedURL(r);
        }
        shouldSendAuthHeaders() {
          return !0;
        }
        setFeedURL(e) {
          try {
            const t = this.getUpdateRequestHeaders();
            return xa.autoUpdater.setFeedURL({
              url: e,
              headers: t
            }), this.nativeUpdaterRequestHeaders = JSON.stringify(t), this.stagedUpdate = void 0, e;
          } catch (t) {
            this.logService.error("Failed to set update feed URL", t);
            return;
          }
        }
        getPendingUpdateVersionIfAbortable() {
          return this.state.type === "ready" ? this.state.update?.version : void 0;
        }
        async checkForOutdatedUpdate() {
          if (this.installAuthorizationFailed) {
            this.logService.info("UpdateService skipping outdated update check: the administrator prompt to install the last update failed");
            return;
          }
          await super.checkForOutdatedUpdate();
        }
        async getOutdatedUpdateCheckResponseVersion(e) {
          const t = await jd(e);
          return t?.url ? t.name : void 0;
        }
        invalidateUpdate(e, t) {
          if (!t) {
            const n = this.getReinstallUpdateCheckURL();
            if (n) {
              this.setFeedURL(n), this.doCheckForUpdates(!1);
              return;
            }
          }
          this.setState(xe.Idle(1));
        }
        doCheckForUpdates(e) {
          const t = e === !0;
          if (this.installAuthorizationFailed && !t) {
            this.logService.info("UpdateService skipping automatic update check: the administrator prompt to install the last update failed");
            return;
          }
          this.setState(xe.CheckingForUpdates(e)), this.url && this.shouldReplaceNativeUpdater() && this.setFeedURL(this.url), this.installAuthorizationFailed = !1, xa.autoUpdater.checkForUpdates();
        }
        shouldReplaceNativeUpdater() {
          return xa.autoUpdater.getFeedURL() !== this.url || this.installAuthorizationFailed ? !0 : !this.stagedUpdate && this.nativeUpdaterRequestHeaders !== JSON.stringify(this.getUpdateRequestHeaders());
        }
        onUpdateAvailable() {
          this.logService.info("UpdateService onUpdateAvailable()"), this.state.type === "checking for updates" && this.setState(xe.Downloading);
        }
        async onUpdateDownloaded(e) {
          if (this.logService.info("UpdateService onUpdateDownloaded()"), this.stagedUpdate = e, this.state.type === "downloading") {
            if (this.isReinstallUpdateCheckURL(xa.autoUpdater.getFeedURL()) && this.url) {
              this.logService.info("update#onUpdateDownloaded() - canceled outdated update"), this.setFeedURL(this.url), this.setState(xe.Idle(1));
              return;
            }
            this.setState(xe.Downloaded(e)), !(await this.abortBeforeReadyIfOutdated(e.version)) && this.state.type === "downloaded" && (this.setState(xe.Ready(e)), this.scheduleCheckForOutdatedUpdate());
          }
        }
        onUpdateNotAvailable() {
          this.logService.info("UpdateService onUpdateNotAvailable()");
          const e = this.state.type === "downloading";
          if (!(this.state.type !== "checking for updates" && !e)) {
            if (e) {
              this.onInterruptedDownload("update-not-available");
              return;
            }
            this.setState(xe.Idle(1));
          }
        }
        doQuitAndInstall() {
          this.logService.info("UpdateService doQuitAndInstall()"), this.logService.trace("update#quitAndInstall(): running raw#quitAndInstall()"), this.armPostUpdateSupervisor(), xa.autoUpdater.quitAndInstall(), this.armPostUpdateExitWatchdog();
        }
        prepareForQuitAndInstall() {
          this.preparedUpdateSupervisor = void 0;
          const e = this.isUpdateSupervisorEnabled();
          if (this.logService.info(`[UpdateSupervisor] Snapshotting before quit (enabled=${e})`), !e) return;
          const t = this.getPendingUpdateInstallationInfo(),
            n = D2(),
            r = Z_e(),
            s = this.getUpdateSupervisorSourcePath();
          if (!t || !n || !r || !s) {
            this.logService.warn(`[UpdateSupervisor] Preparation failed (installation=${t !== void 0}, bundleIdentifier=${n !== void 0}, shipItLog=${r !== void 0}, helper=${s !== void 0})`);
            return;
          }
          this.preparedUpdateSupervisor = {
            installation: t,
            bundleIdentifier: n,
            shipItLogPath: r,
            shipItLogStartOffset: Tnt(r),
            supervisorSourcePath: s,
            appearance: this.themeMainService.getColorScheme().dark ? "dark" : "light",
            targetBundlePath: Ti(Ti(Ti(process.execPath)))
          }, this.logService.info(`[UpdateSupervisor] Prepared before quit (installationId=${t.installationId}, targetVersion=${t.targetVersion})`);
        }
        clearPreparedQuitAndInstall() {
          this.preparedUpdateSupervisor && this.logService.info(`[UpdateSupervisor] Discarding prepared attempt after shutdown veto (installationId=${this.preparedUpdateSupervisor.installation.installationId})`), this.preparedUpdateSupervisor = void 0;
        }
        armPostUpdateSupervisor() {
          const e = this.preparedUpdateSupervisor;
          if (this.preparedUpdateSupervisor = void 0, !e) {
            this.logService.info("[UpdateSupervisor] Arm skipped: no prepared attempt");
            return;
          }
          const {
              installation: t
            } = e,
            n = this.getUpdateSupervisorRoot(),
            r = Sn(n, t.installationId),
            s = Sn(r, W1),
            i = Sn(n, x2),
            a = Sn(r, "app-ready.json"),
            o = {
              schemaVersion: 1,
              installationId: t.installationId,
              currentVersion: this.productService.version,
              targetVersion: t.targetVersion,
              appearance: e.appearance,
              bundleIdentifier: e.bundleIdentifier,
              targetBundlePath: e.targetBundlePath,
              shipItStatePath: Sn(Ti(e.shipItLogPath), "ShipItState.plist"),
              shipItLogPath: e.shipItLogPath,
              shipItLogStartOffset: e.shipItLogStartOffset,
              eventsPath: Sn(r, "events.jsonl"),
              resultPath: Sn(r, "result.json"),
              appReadyPath: a,
              oldMainPid: process.pid,
              createdAt: new Date().toISOString(),
              reopenAfterStuckInstall: !this.isShipItCacheResetKilled()
            };
          try {
            this.logService.info(`[UpdateSupervisor] Arming after semantic shutdown (installationId=${t.installationId}, targetVersion=${t.targetVersion})`), nn.mkdirSync(r, {
              recursive: !0
            }), nn.copyFileSync(e.supervisorSourcePath, s), nn.chmodSync(s, 493);
            try {
              nn.unlinkSync(a);
            } catch {}
            tve(i, o);
            const l = Q_e(s, [i], {
              detached: !0,
              stdio: "ignore"
            });
            l.on("error", d => {
              this.logService.warn(`[UpdateSupervisor] Process error (installationId=${t.installationId})`, d);
              try {
                nn.unlinkSync(i);
              } catch {}
            }), l.unref(), this.logService.info(`[UpdateSupervisor] Armed (installationId=${t.installationId}, pid=${l.pid ?? "unknown"})`);
          } catch (l) {
            this.logService.warn(`[UpdateSupervisor] Failed to arm (installationId=${t.installationId})`, l);
          }
        }
        getUpdateSupervisorSourcePath() {
          const e = Sn(this.environmentMainService.appRoot, "resources", "helpers", W1);
          if (nn.existsSync(e)) return e;
          const t = Sn(this.environmentMainService.appRoot, ".build", U2, `darwin-${process.arch}`, W1);
          return nn.existsSync(t) ? t : void 0;
        }
        getUpdateSupervisorRoot() {
          return Sn(this.environmentMainService.userDataPath, U2);
        }
        armPostUpdateExitWatchdog() {
          const e = String(process.pid),
            t = process.execPath,
            n = this.getExitWatchdogMarkerPath(),
            r = this.applicationStorageMainService.getBoolean(Gfe, -1, !1),
            s = Yt.asFileUri("vs/platform/update/electron-main/darwinUpdateExitWatchdog.js").fsPath;
          try {
            const i = Q_e(process.execPath, [s, e, String(L2), t, n, r ? "1" : "0"], {
              detached: !0,
              env: {
                ...process.env,
                ELECTRON_RUN_AS_NODE: "1"
              },
              stdio: "ignore"
            });
            i.on("error", a => {
              this.logService.warn("UpdateService doQuitAndInstall() - exit watchdog process error", a);
            }), i.unref(), this.logService.info(`UpdateService doQuitAndInstall() - armed exit watchdog (${L2}ms, sigkill=${r})`);
          } catch (i) {
            this.logService.warn("UpdateService doQuitAndInstall() - failed to arm exit watchdog", i);
          }
        }
        getExitWatchdogMarkerPath() {
          return Sn(N2(), this.productService.dataFolderName ?? ".cursor", nve);
        }
        getUpdateSupervisorRestartTelemetry(e) {
          if (!e) return;
          const t = Sn(this.getUpdateSupervisorRoot(), e);
          let n;
          try {
            n = nn.readFileSync(Sn(t, "result.json"), "utf8");
          } catch {
            return nn.existsSync(t) ? {
              supervisorStatus: "pending"
            } : void 0;
          }
          return lnt({
            raw: n,
            installationId: e
          });
        }
        onUpdateRestartCompleted(e) {
          return this.acknowledgeUpdateSupervisor(e), this.retryStuckShipItInstall(e);
        }
        retryStuckShipItInstall({
          targetVersion: e,
          updateSuccess: t,
          supervisorResult: n
        }) {
          if (this.isShipItCacheResetKilled()) return;
          if (this.applicationStorageMainService.get(W2, -1) === e) return {
            retryUpdate: !1,
            shipItCacheResetAt: this.applicationStorageMainService.getNumber(B2, -1, 0)
          };
          const r = n?.supervisorFailureCode === "shipit_install_error" || n?.supervisorFailureCode === "shipit_attempts_exhausted" || n?.supervisorFailureCode === "overall_timeout" && n.supervisorTimeoutPhase === "installing";
          if (t || !r || !this.resetShipItForThisApp()) return;
          const s = Date.now();
          return this.applicationStorageMainService.store(W2, e, -1, 1), this.applicationStorageMainService.store(B2, s, -1, 1), this.logService.info(`update#retryStuckShipItInstall - cleared ShipIt's cache after ${n?.supervisorFailureCode} for ${e}`), {
            retryUpdate: !0,
            shipItCacheResetAt: s
          };
        }
        resetShipItForThisApp() {
          const e = D2(),
            t = process.getuid?.();
          if (!e || t === void 0) return !1;
          const n = P2("/bin/launchctl", ["print", `system/${e}.ShipIt`], {
            timeout: 1e3
          });
          if (n.status !== F2) return this.logService.info(`update#resetShipItForThisApp - left ShipIt alone, system job print status ${n.status}`), !1;
          const r = `gui/${t}/${e}.ShipIt`,
            s = P2("/bin/launchctl", ["print", r], {
              encoding: "utf8",
              timeout: 1e3
            }),
            i = s.status === F2;
          if (!i && (s.status !== 0 || /\bpid\s*=\s*\d+/.test(s.stdout))) return this.logService.info(`update#resetShipItForThisApp - left ${r} alone, launchctl print status ${s.status}`), !1;
          if (!i) {
            const a = P2("/bin/launchctl", ["bootout", r], {
              timeout: 1e3
            });
            if (this.logService.info(`update#resetShipItForThisApp - booted out ${r}, status ${a.status}`), a.status !== 0) return !1;
          }
          return gnt(eve(e));
        }
        isShipItCacheResetKilled() {
          return this.applicationStorageMainService.getBoolean(k_e, -1, !1);
        }
        acknowledgeUpdateSupervisor(e) {
          if (!e.installationId) return;
          const t = this.getUpdateSupervisorRoot(),
            n = Sn(t, x2);
          let r;
          try {
            r = vnt(nn.readFileSync(n, "utf8"));
          } catch {
            this.logService.warn(`[UpdateSupervisor] Restart acknowledgement skipped: active manifest unavailable (installationId=${e.installationId})`);
            return;
          }
          const s = Sn(t, e.installationId),
            i = r ? Date.parse(r.createdAt) : Number.NaN;
          if (!r || r.installationId !== e.installationId || r.targetVersion !== e.targetVersion || r.appReadyPath !== Sn(s, "app-ready.json") || !Number.isFinite(i) || Math.abs(Date.now() - i) > 1440 * 60 * 1e3) {
            this.logService.warn(`[UpdateSupervisor] Restart acknowledgement skipped: manifest validation failed (installationId=${e.installationId}, manifestParsed=${r !== void 0}, targetVersion=${e.targetVersion})`);
            return;
          }
          try {
            tve(r.appReadyPath, {
              schemaVersion: 1,
              installationId: e.installationId,
              currentVersion: e.currentVersion,
              pid: process.pid,
              readyAt: new Date().toISOString()
            }), this.logService.info(`[UpdateSupervisor] Restart acknowledged (installationId=${e.installationId}, success=${e.updateSuccess}, currentVersion=${e.currentVersion})`);
          } catch (a) {
            this.logService.warn(`[UpdateSupervisor] Failed to write restart acknowledgement (installationId=${e.installationId})`, a);
          }
        }
        reportRestartDiagnostics(e) {
          try {
            const t = this.readUpdateDiagnosticsConfig();
            if (!t.enabled) return;
            const n = e.restartTimeSeconds !== void 0 && e.restartTimeSeconds >= t.restartTimeThresholdSeconds;
            if (e.updateSuccess && !n) return;
            this.reportRestartDiagnosticsToSentry(e, t, n);
          } catch (t) {
            this.logService.warn("UpdateService reportRestartDiagnostics() - failed", t);
          }
        }
        readUpdateDiagnosticsConfig() {
          try {
            const e = this.applicationStorageMainService.get(T_e, -1, void 0);
            if (!e) return Oo;
            const t = JSON.parse(e);
            return O2(t) ? {
              enabled: typeof t.enabled == "boolean" ? t.enabled : Oo.enabled,
              restartTimeThresholdSeconds: typeof t.restartTimeThresholdSeconds == "number" ? t.restartTimeThresholdSeconds : Oo.restartTimeThresholdSeconds,
              attachShipItLog: typeof t.attachShipItLog == "boolean" ? t.attachShipItLog : Oo.attachShipItLog,
              maxAttachmentBytes: typeof t.maxAttachmentBytes == "number" ? t.maxAttachmentBytes : Oo.maxAttachmentBytes
            } : Oo;
          } catch {
            return Oo;
          }
        }
        async reportRestartDiagnosticsToSentry(e, t, n) {
          try {
            if (!(await this.waitForSentryBootstrap({
              requireKnownPrivacyMode: !0
            }))) return;
            const r = t.attachShipItLog ? await fnt(t.maxAttachmentBytes) : void 0;
            if (!e.updateSuccess) {
              this.logService.warn(`UpdateService detected failed Darwin update install (targetVersion=${e.targetVersion}, currentVersion=${e.currentVersion})`);
              const s = {
                level: "error",
                exception: {
                  values: [{
                    type: "DarwinUpdateInstallFailed",
                    value: "Darwin update install did not reach the target version"
                  }]
                },
                tags: {
                  "event.process": "main",
                  cursor_update_event: "darwin_update_install_failed",
                  ship_it_log_attached: String(r !== void 0)
                },
                extra: {
                  restart_time_seconds: e.restartTimeSeconds,
                  target_version: e.targetVersion,
                  current_version: e.currentVersion,
                  quit_time: e.quitTime,
                  product_version: this.productService.version,
                  product_quality: this.productService.quality
                }
              };
              Ar()?.captureEvent(s, {
                attachments: r ? [r] : []
              });
            }
            if (n) {
              this.logService.warn(`UpdateService detected slow update restart (restartTime=${e.restartTimeSeconds}s >= ${t.restartTimeThresholdSeconds}s)`);
              const s = {
                level: "warning",
                exception: {
                  values: [{
                    type: "SlowUpdateRestart",
                    value: `Update restart took ${e.restartTimeSeconds}s (threshold ${t.restartTimeThresholdSeconds}s)`
                  }]
                },
                tags: {
                  "event.process": "main",
                  cursor_update_event: "slow_update_restart",
                  update_success: String(e.updateSuccess),
                  ship_it_log_attached: String(r !== void 0)
                },
                extra: {
                  restart_time_seconds: e.restartTimeSeconds,
                  threshold_seconds: t.restartTimeThresholdSeconds,
                  target_version: e.targetVersion,
                  current_version: e.currentVersion,
                  update_success: e.updateSuccess,
                  quit_time: e.quitTime,
                  product_version: this.productService.version,
                  product_quality: this.productService.quality
                }
              };
              Ar()?.captureEvent(s, {
                attachments: r ? [r] : []
              });
            }
          } catch (r) {
            this.logService.warn("UpdateService reportRestartDiagnosticsToSentry() - failed", r);
          }
        }
        dispose() {
          this.disposables.dispose(), super.dispose();
        }
      }, W([Fe], Lo.prototype, "onRawError", null), W([Fe], Lo.prototype, "onRawUpdateNotAvailable", null), W([Fe], Lo.prototype, "onRawUpdateAvailable", null), W([Fe], Lo.prototype, "onRawUpdateDownloaded", null), Lo = W([w(1, ft), w(2, lt), w(3, $i), w(4, je), w(5, mi), w(6, Z), w(7, Qe), w(8, vn), w(9, Ef), w(10, co)], Lo);
    }
  }),
  G2,
  ave,
  ove = g({
    "updateStorageKeys.js"() {
      "use strict";

      p(), G2 = "cursor.update.sendAuthHeaders", ave = "cursor.update.recoveryWindowsEnabled";
    }
  });
import { readFileSync as Ent } from "fs";
import bnt from "path";
function Rnt(e = process.resourcesPath, t = r => Ent(r, "utf8"), n = process.env.APPIMAGE !== void 0) {
  if (!n) try {
    const r = t(bnt.join(e, cve)).trim();
    return r === "deb" || r === "rpm" ? r : void 0;
  } catch {
    return;
  }
}
var cve,
  Cnt = g({
    "linuxPackageManager.js"() {
      "use strict";

      p(), cve = "cursor-package-manager";
    }
  });
import Int from "node:path";
import { spawn as Ant } from "node:child_process";
var B1,
  Mnt = g({
    "updateService.linux.js"() {
      "use strict";

      p(), Nt(), Le(), ot(), ze(), Vt(), te(), qi(), ht(), ks(), Po(), C2(), zn(), ove(), Cnt(), B1 = class extends ye {
        constructor(e, t, n, r, s, i, a, o, l) {
          super(t, n, r, s, i, o, l), this.machineId = e, this.nativeHostMainService = a, t.setRelaunchHandler(this);
        }
        shouldSendAuthHeaders() {
          return this.applicationStorageMainService.getBoolean(G2, -1, !1);
        }
        buildUpdateFeedUrl(e, t = !1) {
          return this.createUpdateURL(`linux-${process.arch}`, e, this.productService, t);
        }
        isAppImage() {
          return process.env.APPIMAGE !== void 0;
        }
        handleRelaunch(e) {
          return e?.addArgs || e?.removeArgs || this.state.type !== "ready" ? !1 : (this.logService.trace("update#handleRelaunch(): running raw#quitAndInstall()"), this.isAppImage() ? (this.markUpdateInstallation(), this.doQuitAndInstall(), !0) : (this.logService.info("Not running in an appimage; cannot auto-update"), !1));
        }
        async linuxCheckForUpdates(e, t) {
          try {
            let n;
            this.shouldSendAuthHeaders() ? n = await this.requestService.request({
              url: t,
              headers: this.getUpdateRequestHeaders()
            }, Ae.None) : n = await this.requestService.request({
              url: t
            }, Ae.None);
            const r = await jd(n);
            if (!r || !r.url || !r.version || !r.productVersion) return this.setState(xe.Idle(1)), !1;
            if (this.url = t, this.isAppImage()) {
              if (await this.abortBeforeReadyIfOutdated(r.version)) return !0;
              this.scheduleCheckForOutdatedUpdate(), this.setState(xe.Ready(r));
            } else {
              this.scheduleCheckForOutdatedUpdate();
              const s = Rnt();
              this.setState(s ? xe.PackageUpdateAvailable(r, s) : xe.AvailableForDownload(r));
            }
            return !0;
          } catch (n) {
            this.logService.error(n);
            const r = e ? n.message || n : void 0;
            return this.setState(xe.Idle(1, r)), !1;
          }
        }
        getPendingUpdateVersionIfAbortable() {
          return this.state.type === "ready" ? this.state.update?.version : void 0;
        }
        async getOutdatedUpdateCheckResponseVersion(e) {
          const t = await jd(e);
          return t?.url ? t.version : void 0;
        }
        invalidateUpdate(e, t) {
          this.setState(xe.Idle(1));
        }
        async doCheckForUpdates(e) {
          this.logService.debug("UpdateService: doCheckForUpdates"), this.setState(xe.CheckingForUpdates(e));
          for (const t of [this.url]) if (t) try {
            if (await this.linuxCheckForUpdates(e, t)) return;
          } catch (n) {
            this.logService.error("Failed to check for updates:", n);
          }
        }
        async doDownloadUpdate(e) {
          if (e.packageManager) {
            await this.offerPackageUpgradeCommand(e.packageManager);
            return;
          }
          !this.isAppImage() && this.productService.downloadUrl && this.productService.downloadUrl.length > 0 ? this.nativeHostMainService.openExternal(void 0, this.productService.downloadUrl) : e.update.url && this.nativeHostMainService.openExternal(void 0, e.update.url), this.setState(xe.Idle(1));
        }
        async offerPackageUpgradeCommand(e) {
          const t = WZe(e, this.productService.applicationName),
            {
              response: n
            } = await this.nativeHostMainService.showMessageBox(void 0, {
              type: "info",
              message: E(2631, null, this.productService.nameShort),
              detail: E(2632, null, this.productService.nameShort, t),
              buttons: [E(2633, null), E(2634, null)],
              cancelId: 1
            });
          n === 0 && (await this.nativeHostMainService.writeClipboardText(void 0, t));
        }
        doQuitAndInstall() {
          if (this.state.type !== "ready") {
            this.logService.info("update#quitAndInstall(): Not ready; skippingupdate");
            return;
          } else if (this.isAppImage()) {
            if (!this.state.update?.url) {
              this.logService.warn("update#quitAndInstall(): No update url; skipping update");
              return;
            }
          } else {
            this.logService.info("update#quitAndInstall(): Unsupported installer type; skipping update");
            return;
          }
          const e = process.env.APPIMAGE;
          this.logService.debug("update#quitAndInstall(): updating appImage at " + e);
          const n = `${Int.join(process.resourcesPath, "appimageupdatetool.AppImage")} -u "zsync|${this.state.update.url}" -O "${e}"; ${e} &`;
          this.logService.info("update#quitAndInstall(): starting updater with command " + n), Ant(n, {
            detached: !0,
            stdio: "inherit",
            shell: !0
          });
        }
      }, B1 = W([w(1, ft), w(2, lt), w(3, je), w(4, mi), w(5, Z), w(6, Ss), w(7, Qe), w(8, vn)], B1);
    }
  });
import { spawn as Pnt } from "child_process";
import { realpath as Nnt, watch as Dnt } from "fs";