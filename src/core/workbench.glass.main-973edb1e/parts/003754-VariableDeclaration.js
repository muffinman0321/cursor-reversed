var JJb = "anysphere.cursor-commits",
  mWn = class extends Q1e {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H) {
      const W = t.createInstance(Fcu),
        z = t.createInstance(jcu),
        K = I.getCursorExtensionsIsolationEnabled(),
        G = new.target._preferWebWorkerExtHostFromEnvironment(n),
        Y = {},
        Q = {
          createExtensionHost: (te, ie, re) => {
            const se = Y.current;
            if (!se) throw new Error("NativeExtensionHostFactory used before NativeExtensionService finished constructing");
            return se.createExtensionHost(te, ie, re);
          }
        };
      super({
        hasLocalProcess: !0,
        allowRemoteExtensionsInLocalWebWorker: !1
      }, K, A.isCursorAgentHostEnabled(), G, W, Q, new Hno(n, c, d, G), t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, T, j), this._nativeHostService = b, this._hostService = y, this._remoteExplorerService = S, this._extensionGalleryService = k, this._workspaceTrustManagementService = w, this._privateInferenceEnablementService = P, this._experimentService = M, this._metricsService = O, this._reactiveStorageService = U, this._structuredLogService = $, this._agentHostModuleService = H, this._localCrashTracker = new jno(), this._transportHostCrashTracker = new jno({
        keepRestartingPastLimit: !0
      }), this._remoteGrandfatherPromiseByAuthority = new Map(), this._extensionScanner = this._register(z), Y.current = this._createExtensionHostFactory(W, z, K, n, t), this._register(this._nativeHostService.onWillShutdownOS(() => {
        this._expectExtensionHostTeardown("os session end", mWn.OS_SESSION_END_TEARDOWN_WINDOW_MS);
      })), this._runningLocations.setCheckGate(te => this._experimentService.checkFeatureGate(te, {
        disableExposureLog: !1
      })), N.setExtensionService(this);
      const X = c.getValue("application.experimental.extensionMonitor.enabled"),
        ee = () => new Promise(te => {
          this._scheduleExtensionHostStart(() => {
            this._initialize().then(() => {
              X && Promise.all([this.getExtensionHostsInfo(1, !0), this.getExtensionHostsInfo(3, !1)]).then(([ie, re]) => {
                Cm.send("vscode:registerWorkbenchExtensionHosts", {
                  localHosts: ie,
                  remoteHosts: re
                });
              });
            }).catch(ie => {
              this._logService.error("Failed to initialize extension hosts", ie);
            }).finally(() => te());
          });
        });
      f instanceof Hie ? this._register(f.registerProcessParticipant({
        id: "extension-hosts",
        order: 0,
        start: () => ee(),
        stop: async () => {
          const te = this._remoteAgentService.getConnection();
          if (te) try {
            await this._remoteAgentService.endConnection();
          } catch (ie) {
            this._logService.warn("Error while disconnecting remote agent", ie);
          } finally {
            try {
              await this._doStopExtensionHosts();
            } finally {
              te.dispose();
            }
          } else await this._doStopExtensionHosts();
        }
      })) : f.when(2).then(ee), X && this._register(f.onWillShutdown(te => {
        Cm.send("vscode:unregisterWorkbenchExtensionHosts");
      })), this._register(a.onDidInstallExtensions(te => {
        this._onExtensionsInstalled(te);
      })), this._register(a.onDidUninstallExtension(te => {
        this._onExtensionUninstalled(te);
      }));
    }
    static _preferWebWorkerExtHostFromEnvironment(t) {
      return !!t.args["web-worker-exthost"];
    }
    _recordRemoteResolveEpisode(t) {
      this._metricsService.increment({
        stat: "remote.workspace.startup_episode",
        tags: {
          remoteName: t.remoteName,
          outcome: t.outcome,
          attempts: t.attempts
        }
      });
    }
    _createExtensionHostFactory(t, e, n, i, r) {
      return new $no(t, e, () => this._getExtensionRegistrySnapshotWhenReady(), () => this._isExtensionSignatureVerificationEnabled(), () => this._experimentService.checkFeatureGate("remote_exthost_watchdog", {
        disableExposureLog: !1
      }), () => this._shouldDeferCursorAgentExecActivation(), n, this._privateInferenceEnablementService.enablement === "enabled", r, i, this._extensionEnablementService, this._storageService, this._configurationService, this._remoteAgentService, this._remoteAuthorityResolverService, this._logService);
    }
    _scheduleExtensionHostStart(t) {
      _4(Ut, t, 50);
    }
    _filterExtensionsForScan(t) {
      return t;
    }
    _resolverHostKind() {
      return 1;
    }
    _shouldSkipWorkspaceTrustForRemote(t) {
      return !1;
    }
    _shouldNotifyRemoteEnvironmentFailure(t) {
      return !0;
    }
    _shouldPrimeCursorFanoutHosts() {
      return this._cursorIsolationEnabled;
    }
    _getSignatureVerificationLogContext() {
      return {
        isGlass: !1
      };
    }
    async crashLocalExtensionHostsForDev() {
      const t = [];
      for (const s of this._getExtensionHostManagers(1)) {
        const o = s.pid;
        typeof o == "number" && o > 0 && t.push({
          manager: s,
          pid: o
        });
      }
      const e = t.map(({
        pid: s
      }) => s);
      if (this._logService.warn(`[NativeExtensionService] Crashing local extension host(s) on dev request: ${e.join(", ") || "(none found)"}.`), t.length === 0) return [];
      const n = Date.now() + Pcu,
        i = [];
      let r;
      for (const {
        manager: s,
        pid: o
      } of t) {
        this._holdExtensionHostRecoveryForDev(s, n);
        try {
          await this._nativeHostService.killProcess(o, "SIGKILL"), i.push(o);
        } catch (a) {
          r ??= a, this._clearExtensionHostRecoveryHoldForDev(s), this._logService.warn(`[NativeExtensionService] Failed to crash local extension host on dev request (pid ${o}).`, a);
        }
      }
      if (i.length === 0 && r !== void 0) throw r;
      return i;
    }
    async _killLocalExtensionHostProcess(t) {
      const e = t.pid;
      return typeof e != "number" || e <= 0 ? !1 : (await this._nativeHostService.killProcess(e, "SIGKILL"), !0);
    }
    async crashLocalExtensionHostForDev(t) {
      const e = this._getExtensionHostManagers(1).find(i => i.pid === t);
      if (!e) return this._logService.warn(`[NativeExtensionService] No local extension host with pid ${t} found to crash on dev request.`), !1;
      const n = Date.now() + Pcu;
      this._holdExtensionHostRecoveryForDev(e, n);
      try {
        await this._nativeHostService.killProcess(t, "SIGKILL");
      } catch (i) {
        throw this._clearExtensionHostRecoveryHoldForDev(e), this._logService.warn(`[NativeExtensionService] Failed to crash local extension host on dev request (pid ${t}).`, i), i;
      }
      return !0;
    }
    _onExtensionUninstalled(t) {}
    _getHashStorageKey(t) {
      let e;
      return typeof t == "string" ? e = t : t?.scheme === Mt.vscodeRemote && (e = t.authority), e ? `cursor/grandfatheredExtensionHashes_${e}` : "cursor/grandfatheredExtensionHashes";
    }
    _getEnabledAtStorageKey() {
      return "cursor/extensionSigningEnabledAt";
    }
    _getStoredHashes(t) {
      const e = this._storageService.get(t, 0);
      if (!e) return {};
      try {
        return JSON.parse(e);
      } catch {
        return {};
      }
    }
    _getExtensionHashKey(t, e) {
      return `${am.toKey(t)}@${e}`;
    }
    async _onExtensionsInstalled(t) {
      if (!this._isExtensionSignatureVerificationEnabled()) return;
      const e = new Map();
      for (const n of t) {
        if (n.error || !n.local) continue;
        const i = this._getHashStorageKey(n.local.location);
        e.has(i) || e.set(i, []), e.get(i).push({
          result: n,
          storageKey: i
        });
      }
      for (const [n, i] of e) {
        const r = this._getStoredHashes(n);
        let s = !1;
        const o = {
          ...r
        };
        for (const {
          result: a
        } of i) {
          const l = a.local,
            c = this._getExtensionHashKey(l.identifier.id, l.manifest.version);
          if (!o[c] && !this._shouldSkipSignatureVerification(l.identifier.id)) try {
            const u = await this._extensionManagementService.computeExtensionHash(l.location);
            o[c] = u, s = !0;
          } catch (u) {
            this._logService.warn(`Failed to compute hash for ${c}:`, u);
          }
        }
        s && this._storageService.store(n, JSON.stringify(o), 0, 1);
      }
    }
    _shouldSkipSignatureVerification(t) {
      const e = t.toLowerCase();
      if (e.startsWith("anysphere.")) return !0;
      const i = this._experimentService.getDynamicConfig("extension_signature_verification_bypass_list", {
        disableExposureLog: !1
      })?.extensionIds ?? [];
      return new Set(i.map(s => s.toLowerCase())).has(e);
    }
    async _scanAllLocalExtensions() {
      const t = await this._extensionScanner.scannedExtensions,
        e = this._filterExtensionsForScan(this._filterOutCursorCommitsIfNeeded(t)),
        n = this._isExtensionSignatureVerificationEnabled(),
        i = this._getEnabledAtStorageKey(),
        r = this._getHashStorageKey(),
        s = this._storageService.getNumber(i, 0, 0);
      if (!n && s !== 0 && (this._storageService.store(i, 0, 0, 1), this._storageService.remove(r, 0)), !n) return e;
      if (s === 0) if (this._localGrandfatherPromise !== void 0) await this._localGrandfatherPromise;else {
        this._localGrandfatherPromise = this._grandfatherExtensions(e);
        try {
          await this._localGrandfatherPromise;
        } finally {
          this._localGrandfatherPromise = void 0;
        }
      }
      return await this._verifyExtensions(e, void 0);
    }
    async _verifyRemoteExtensions(t, e) {
      const n = this._isExtensionSignatureVerificationEnabled(),
        i = this._getHashStorageKey(e),
        r = this._getStoredHashes(i);
      if (!n) return Object.keys(r).length > 0 && this._storageService.remove(i, 0), t;
      if (!this._isRemoteExtensionVerificationSupported()) return this._logService.info(`[ExtensionSigning] [Remote: ${e}] Remote extension verification not supported at this version, skipping`), t;
      if (Object.keys(r).length === 0) {
        let o = this._remoteGrandfatherPromiseByAuthority.get(e);
        if (o === void 0) {
          o = this._grandfatherRemoteExtensions(t, e), this._remoteGrandfatherPromiseByAuthority.set(e, o);
          try {
            await o;
          } finally {
            this._remoteGrandfatherPromiseByAuthority.delete(e);
          }
        } else await o;
      }
      return this._verifyExtensions(t, e);
    }
    _isRemoteExtensionVerificationSupported() {
      const n = this._experimentService.getDynamicConfig("extension_signature_verification_bypass_list", {
          disableExposureLog: !1
        })?.remoteVerificationMinVersion ?? "2.25.0",
        i = this._productService.version;
      try {
        return _3i(i, n);
      } catch {
        return this._logService.warn(`[ExtensionSigning] Could not parse version for remote verification check (product="${i}", min="${n}")`), !1;
      }
    }
    async _verifyExtensions(t, e) {
      const n = [],
        i = [],
        r = this._getHashStorageKey(e),
        s = this._getStoredHashes(r);
      for (const o of t) {
        if (o.isBuiltin) {
          n.push(o);
          continue;
        }
        if (this._shouldSkipSignatureVerification(o.identifier.value)) {
          n.push(o);
          continue;
        }
        const a = await this._verifyExtension(o, s, r);
        this._metricsService.increment({
          stat: "extension_signature_verification",
          value: 1,
          tags: {
            passed: a.success ? "true" : "false",
            location: e ? "remote" : "local",
            reason: a.reasonCode
          }
        }), a.success ? n.push(o) : i.push({
          extension: o,
          reason: a.reason
        });
      }
      if (i.length > 0) {
        const o = e ? `[Remote: ${e}] ` : "",
          a = Object.keys(s).length,
          l = this._isExtensionSignatureVerificationEnabled(),
          c = e === void 0 ? this._storageService.getNumber(this._getEnabledAtStorageKey(), 0, 0) : void 0,
          u = this._getSignatureVerificationLogContext();
        for (const {
          extension: h,
          reason: p
        } of i) this._structuredLogService.warn("extension_security", `${o}Extension signature verification failed: ${h.identifier.value}`, {
          extensionId: h.identifier.value,
          extensionName: h.displayName || h.identifier.value,
          extensionVersion: h.version,
          failureReason: p,
          isRemote: !!e,
          storedHashCount: a,
          enabledAt: c,
          verificationEnabled: l,
          ...u,
          lookupKey: this._getExtensionHashKey(h.identifier, h.version)
        });
        const d = i.map(h => `${h.extension.displayName || h.extension.identifier.value} (${h.reason})`).join(", ");
        this._notificationService.warn(D(12798, null, d));
      }
      return n;
    }
    async _grandfatherExtensions(t) {
      const e = {};
      for (const s of t) if (!(s.isBuiltin || this._shouldSkipSignatureVerification(s.identifier.value))) try {
        const o = await this._extensionManagementService.computeExtensionHash(s.extensionLocation);
        if (o) {
          const a = this._getExtensionHashKey(s.identifier, s.version);
          e[a] = o;
        } else this._logService.warn(`[ExtensionSigning] Empty hash returned for ${s.identifier.value}, skipping`), this._structuredLogService.warn("extension_security", `[ExtensionSigning] Grandfathering skipped: empty hash for ${s.identifier.value}`, {
          extensionId: s.identifier.value,
          extensionVersion: s.version,
          reason: "hash_empty"
        });
      } catch (o) {
        this._logService.warn(`Failed to compute hash for ${s.identifier.value}:`, o), this._structuredLogService.warn("extension_security", `[ExtensionSigning] Grandfathering skipped: hash computation failed for ${s.identifier.value}`, {
          extensionId: s.identifier.value,
          extensionVersion: s.version,
          reason: "hash_error",
          errorMessage: o instanceof Error ? o.message : String(o)
        });
      }
      const n = Date.now(),
        i = this._getEnabledAtStorageKey(),
        r = this._getHashStorageKey();
      this._storageService.store(r, JSON.stringify(e), 0, 1), this._storageService.store(i, n, 0, 1), this._structuredLogService.info("extension_security", "[ExtensionSigning] Grandfathering complete", {
        hashesStored: Object.keys(e).length,
        extensionCount: t.length,
        isRemote: !1
      });
    }
    async _grandfatherRemoteExtensions(t, e) {
      const n = {};
      for (const r of t) if (!(r.isBuiltin || this._shouldSkipSignatureVerification(r.identifier.value))) try {
        const s = await this._extensionManagementService.computeExtensionHash(r.extensionLocation);
        if (s) {
          const o = this._getExtensionHashKey(r.identifier, r.version);
          n[o] = s;
        } else this._logService.warn(`[ExtensionSigning] [Remote: ${e}] Empty hash returned for ${r.identifier.value}, skipping`), this._structuredLogService.warn("extension_security", `[ExtensionSigning] [Remote] Grandfathering skipped: empty hash for ${r.identifier.value}`, {
          extensionId: r.identifier.value,
          extensionVersion: r.version,
          reason: "hash_empty",
          isRemote: !0
        });
      } catch (s) {
        this._logService.warn(`[Remote: ${e}] Failed to compute hash for ${r.identifier.value}:`, s), this._structuredLogService.warn("extension_security", `[ExtensionSigning] [Remote] Grandfathering skipped: hash computation failed for ${r.identifier.value}`, {
          extensionId: r.identifier.value,
          extensionVersion: r.version,
          reason: "hash_error",
          isRemote: !0,
          errorMessage: s instanceof Error ? s.message : String(s)
        });
      }
      const i = this._getHashStorageKey(e);
      this._storageService.store(i, JSON.stringify(n), 0, 1), this._structuredLogService.info("extension_security", "[ExtensionSigning] Grandfathering complete", {
        hashesStored: Object.keys(n).length,
        extensionCount: t.length,
        isRemote: !0
      });
    }
    async _verifyExtension(t, e, n) {
      const i = this._getExtensionHashKey(t.identifier, t.version),
        r = e[i];
      if (r) try {
        return (await this._extensionManagementService.computeExtensionHash(t.extensionLocation)) === r ? {
          success: !0,
          reason: "",
          reasonCode: "ok"
        } : {
          success: !1,
          reason: D(12799, null),
          reasonCode: "hash_mismatch"
        };
      } catch (s) {
        return this._logService.error(`Extension ${i}: hash computation error`, s), {
          success: !1,
          reason: D(12800, null),
          reasonCode: "hash_error"
        };
      }
      try {
        const s = await this._extensionManagementService.computeExtensionHash(t.extensionLocation);
        if (s) return e[i] = s, this._persistLazyHash(n, i, s), this._structuredLogService.info("extension_security", `[ExtensionSigning] Lazy-grandfathered missing hash for ${t.identifier.value}`, {
          extensionId: t.identifier.value,
          extensionVersion: t.version
        }), {
          success: !0,
          reason: "",
          reasonCode: "lazy_grandfathered"
        };
      } catch (s) {
        this._logService.warn(`[ExtensionSigning] Lazy grandfathering failed for ${i}:`, s);
      }
      return {
        success: !1,
        reason: D(12801, null),
        reasonCode: "not_verified"
      };
    }
    _persistLazyHash(t, e, n) {
      const i = this._getStoredHashes(t);
      i[e] = n, this._storageService.store(t, JSON.stringify(i), 0, 1);
    }
    _isExtensionSignatureVerificationEnabled() {
      if (!this._experimentService.checkFeatureGate("extension_signature_verification", {
        disableExposureLog: !1
      })) return !1;
      const e = this._productService.extensionsGallery?.serviceUrl ?? "";
      if (!dHc(e)) return !1;
      try {
        const i = this._reactiveStorageService?.applicationUserPersistentStorage?.teamAdminSettings?.extensionSigningSettings?.verificationEnabled,
          r = Lh(this._storageService, "extensionSigningVerificationEnabled");
        return i || r || !1;
      } catch (i) {
        return this._logService.error("Failed to read extension signature verification settings:", i), !1;
      }
    }
    _filterOutCursorCommitsIfNeeded(t) {
      return this._cursorIsolationEnabled ? t : t.filter(e => e.identifier.value !== JJb);
    }
    _isDeferCursorAgentExecActivationEnabled() {
      return this._experimentService.checkFeatureGate("defer_cursor_agent_exec_activation", {
        disableExposureLog: !1
      });
    }
    _isCollectSampleForUnresponsiveExtHostGateEnabled() {
      return Promise.resolve(this._experimentService.checkFeatureGate("collect_sample_for_unresponsive_ext_host", {
        disableExposureLog: !1
      }));
    }
    _isUnresponsiveExtHostEnhancedAttachmentsGateEnabled(t = {
      disableExposureLog: !1
    }) {
      return Promise.resolve(this._experimentService.checkFeatureGate("unresponsive_ext_host_enhanced_attachments", t));
    }
    _agentHostModuleReport() {
      return Iqc(this._agentHostModuleService);
    }
    _isUserHostIsolatedRecoveryEnabled() {
      return !0;
    }
    _onExtensionHostCrashed(t, e, n) {
      const i = [],
        r = this.getExtensionsStatus(),
        s = this._shouldRecoverExtensionHostInIsolation(t),
        o = this._hasExtensionHostRecoveryHoldForDev(t);
      for (const a of Object.keys(r)) {
        const l = r[a];
        l.activationStarted && t.containsExtension(l.id) && i.push(l.id);
      }
      if (super._onExtensionHostCrashed(t, e, n), t.kind === 1) {
        if (e === 55) {
          this._notificationService.prompt(ii.Error, D(12802, null), [{
            label: D(12803, null, this._productService.nameLong),
            run: () => {
              this._instantiationService.invokeFunction(c => {
                c.get(Ec).restart();
              });
            }
          }], {
            id: "extensionService.versionMismatchCrash"
          });
          return;
        }
        this._logExtensionHostCrash(t, i);
        const a = this._hostsCursorAlwaysLocal(t) ? this._transportHostCrashTracker : this._localCrashTracker;
        o || a.registerCrash();
        const l = o ? 0 : a.restartDelayMs();
        if (l !== void 0) {
          const c = t.role !== void 0 ? J6(t.role) : "unknown";
          this._logService.info(`Automatically restarting the extension host (role=${c}, isolated=${s})${l > 0 ? ` in ${l}ms after repeated crashes` : ""}.`), this._notificationService.status(D(12804, null), {
            hideAfter: 5e3
          }), l === 0 ? this._restartExtensionHostAfterCrash(t) : this._startMissingExtensionHostsAfterCrashDelay(l);
        }
        if (l === void 0 || !o && a.isAtCrashLimit()) {
          const c = [];
          this._environmentService.isBuilt ? c.push({
            label: D(12805, null),
            run: () => {
              this._instantiationService.invokeFunction(u => {
                u.get(sr).executeCommand("extension.bisect.start");
              });
            }
          }) : c.push({
            label: D(12806, null),
            run: () => this._nativeHostService.openDevTools()
          }), c.push({
            label: D(12807, null),
            run: () => s ? this._startMissingExtensionHosts() : this.startExtensionHosts()
          }), this._environmentService.isBuilt && c.push({
            label: D(12808, null),
            run: () => {
              this._instantiationService.invokeFunction(u => {
                u.get(oc).open("https://aka.ms/vscode-extension-bisect");
              });
            }
          }), this._notificationService.prompt(ii.Error, D(12809, null), c);
        }
      }
    }
    async _resolveAuthority(t, e) {
      if (t.indexOf("+") === -1) {
        const {
          host: r,
          port: s
        } = $gk(t);
        return Wgk(r) || (await this._confirmDirectRemoteConnection(r, s)), {
          authority: {
            authority: t,
            connectTo: {
              type: 0,
              host: r,
              port: s
            },
            connectionToken: void 0
          }
        };
      }
      const i = this._resolverHostKind();
      return this._resolveAuthorityOnExtensionHosts(i, t, e);
    }
    async _confirmDirectRemoteConnection(t, e) {
      const {
        confirmed: n
      } = await this._dialogService.confirm({
        type: ii.Warning,
        message: D(12810, null, t, e),
        detail: D(12811, null, t, e),
        primaryButton: D(12812, null)
      });
      if (!n) throw new B4(D(12813, null, t, e), ICe.NotAvailable);
    }
    async repairRemoteAuthority(t) {
      const e = await this._repairRemoteAuthority(t);
      this._remoteExplorerService.setTunnelInformation(e.tunnelInformation);
    }
    async _getCanonicalURI(t, e) {
      if (t.indexOf("+") === -1) return e;
      const i = this._resolverHostKind(),
        r = this._getExtensionHostManagers(i);
      if (r.length === 0) throw new Error("Cannot resolve canonical URI");
      const s = await Promise.all(r.map(o => o.getCanonicalURI(t, e)));
      for (const o of s) if (o) return o;
      return e;
    }
    _resolveExtensions() {
      return new Ite(t => this._doResolveExtensions(t));
    }
    _shouldSuspendRemoteInitializationAfterResolverFailure() {
      return !1;
    }
    _shouldRethrowRemoteAuthorityResolverError() {
      return !1;
    }
    async _doResolveExtensions(t) {
      this._extensionScanner.startScanningExtensions();
      const e = this._environmentService.remoteAuthority;
      let n = null,
        i = [];
      if (e) {
        this._remoteAuthorityResolverService._setCanonicalURIProvider(async h => {
          if (h.scheme !== Mt.vscodeRemote || h.authority !== e) return h;
          ad(`code/willGetCanonicalURI/${e4e(e)}`), sW && this._logService.info(`Invoking getCanonicalURI for authority ${e4e(e)}...`);
          try {
            return this._getCanonicalURI(e, h);
          } finally {
            ad(`code/didGetCanonicalURI/${e4e(e)}`), sW && this._logService.info(`getCanonicalURI returned for authority ${e4e(e)}.`);
          }
        }), sW && this._logService.info("Starting to wait on IWorkspaceTrustManagementService.workspaceResolved..."), this._shouldSkipWorkspaceTrustForRemote(e) || (await this._workspaceTrustManagementService.workspaceResolved), sW && this._logService.info("Finished waiting on IWorkspaceTrustManagementService.workspaceResolved.");
        const r = await this._scanAllLocalExtensions(),
          s = r.filter(h => yDx(h));
        if (s.length && t.emitOne(new qJb(s)), this._shouldPrimeCursorFanoutHosts()) {
          const h = hWn(this._logService, this._extensionEnablementService, this._extensionsProposedApi, r, !0),
            p = new ebe(h.map(g => g.identifier)),
            f = this._runningLocations.primeCursorFanoutRunningLocations(p, new ebe(s.map(g => g.identifier)));
          f > 0 && (this._logService.info(`[NativeExtensionService] Primed ${f} fanout host(s) for authority resolution`), this._startExtensionHostsIfNecessary(!0, []));
        }
        const o = this._remoteAgentService.getConnection()?.whenInitialConnectionGateOpen();
        o && (await o);
        let a,
          l = !1;
        const c = {};
        try {
          a = await this._resolveAuthorityInitial(e, c);
        } catch (h) {
          if (B4.isNoResolverFound(h) ? h.isHandled = await this._handleNoResolverFound(e) : B4.isHandled(h) && console.log("Error handled: Not showing a notification for the error"), Ra(h) ? this._clearResolvedAuthorityForOperation(e, c) : this._setResolvedAuthorityErrorForOperation(e, h, c), !B4.isNoResolverFound(h) && this._shouldSuspendRemoteInitializationAfterResolverFailure()) a = await this._waitForRemoteExtensionInitializationResume(e), l = !0;else {
            if (this._shouldRethrowRemoteAuthorityResolverError()) throw h;
            return this._startLocalExtensionHost(t);
          }
        }
        if (!l && !this._setResolvedAuthorityForOperation(a, c)) throw await this._rollbackResolvedAuthorityOperation(c), new Mc();
        this._remoteExplorerService.setTunnelInformation(a.tunnelInformation);
        const u = this._remoteAgentService.getConnection();
        if (u && (this._register(u.onDidStateChange(async h => {
          h.type === 0 && this._remoteAuthorityResolverService._clearResolvedAuthority(e);
        })), this._register(u.onReconnecting(() => this._resolveAuthorityAgain()))), [n, i] = await Promise.all([this._remoteAgentService.getEnvironment(), this._remoteExtensionsScannerService.scanExtensions()]), i = this._filterOutCursorCommitsIfNeeded(i), !n) return this._shouldNotifyRemoteEnvironmentFailure(e) && this._notificationService.notify({
          severity: ii.Error,
          message: D(12814, null)
        }), this._startLocalExtensionHost(t);
        const d = n.useHostProxy;
        this._register(this._configurationService.onDidChangeConfiguration(h => {
          h.source !== 7 && h.affectsConfiguration("http.useLocalProxyConfiguration") && l_b(this._configurationService.getValue("http.useLocalProxyConfiguration"), d);
        })), l_b(this._configurationService.getValue("http.useLocalProxyConfiguration"), d);
      } else this._remoteAuthorityResolverService._setCanonicalURIProvider(async r => r);
      return this._startLocalExtensionHost(t, i, e);
    }
    async _startLocalExtensionHost(t, e = [], n) {
      if (await this._workspaceTrustManagementService.workspaceTrustInitialized, e.length && n) try {
        const r = await this._verifyRemoteExtensions(e, n);
        r.length && t.emitOne(new Ncu(r));
      } catch (r) {
        this._logService.error("[ExtensionSigning] Remote extension verification failed unexpectedly. Remote extensions will NOT be loaded (fail-closed for security):", r);
      } else e.length && t.emitOne(new Ncu(e));
      const i = await this._scanAllLocalExtensions();
      t.emitOne(new zJb(i));
    }
    async _onExtensionHostExit(t) {
      await this._doStopExtensionHosts(), this._remoteAgentService.getConnection()?.dispose(), iUn(this._environmentService).isExtensionDevTestFromCli ? (sW && this._logService.info(`Asking native host service to exit with code ${t}.`), this._nativeHostService.exit(t)) : this._nativeHostService.closeWindow();
    }
    async _handleNoResolverFound(t) {
      const e = t.split(/@|%40/g).reverse(),
        n = await this._scanAllLocalExtensions();
      for (const i of e) {
        const r = xFe(i),
          s = this._productService.remoteExtensionTips?.[r];
        if (!s) continue;
        const o = s.extensionId,
          a = o.replace("ms-vscode-remote", "anysphere"),
          l = [o];
        a !== o && l.push(a);
        const c = {};
        for (const h of n) l.includes(h.identifier.value) && (c[h.identifier.value] = h);
        const u = (h, p) => {
          const f = c[h];
          if (!f) return !1;
          if (!CDx(this._logService, this._extensionEnablementService, f, !1)) {
            const g = D(12815, null, p);
            return this._notificationService.prompt(ii.Info, g, [{
              label: D(12816, null),
              run: async () => {
                await this._extensionEnablementService.setEnablement([fKt(f)], 11), await this._hostService.reload();
              }
            }], {
              sticky: !0,
              priority: $S.URGENT
            }), !0;
          }
          return !1;
        };
        if (u(o, s.friendlyName)) return !0;
        if (u(a, s.friendlyName)) return !0;
        if (c[o] || c[a]) continue;
        const d = D(12817, null, s.friendlyName);
        return this._notificationService.prompt(ii.Info, d, [{
          label: D(12818, null),
          run: async () => {
            const [h] = await this._extensionGalleryService.getExtensions([{
              id: o
            }], Qs.None);
            h ? (await this._extensionManagementService.installFromGallery(h), await this._hostService.reload()) : this._notificationService.error(D(12819, null, s.friendlyName));
          }
        }], {
          sticky: !0,
          priority: $S.URGENT
        }), !0;
      }
      return !1;
    }
  };
mWn.OS_SESSION_END_TEARDOWN_WINDOW_MS = 6e4, mWn = Ae([F(0, _n), F(1, $r), F(2, wb), F(3, Ov), F(4, mU), F(5, Vr), F(6, _c), F(7, NG), F(8, kr), F(9, fi), F(10, gye), F(11, Ni), F(12, Fh), F(13, OVi), F(14, Cp), F(15, EF), F(16, iQe), F(17, Ah), F(18, Ec), F(19, l3), F(20, $D), F(21, NM), F(22, ud), F(23, hat), F(24, Sie), F(25, zT), F(26, Pr), F(27, SY), F(28, Mh), F(29, ia), F(30, yi), F(31, qh), F(32, VFe)], mWn);