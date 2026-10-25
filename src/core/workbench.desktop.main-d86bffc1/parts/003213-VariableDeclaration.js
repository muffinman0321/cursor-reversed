var UWm = "anysphere.cursor-commits",
  Ati = class extends Ice {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z) {
      const Y = e.createInstance(WBa),
        Z = e.createInstance(jBa),
        X = D.getCursorExtensionsIsolationEnabled(),
        K = new.target._preferWebWorkerExtHostFromEnvironment(n),
        Q = {},
        te = {
          createExtensionHost: (oe, ce, le) => {
            const ue = Q.current;
            if (!ue) throw new Error("NativeExtensionHostFactory used before NativeExtensionService finished constructing");
            return ue.createExtensionHost(oe, ce, le);
          }
        };
      super({
        hasLocalProcess: !0,
        allowRemoteExtensionsInLocalWebWorker: !1
      }, X, L.isCursorAgentHostEnabled(), K, Y, te, new ZMr(n, l, h, K), e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, M, j), this._nativeHostService = y, this._hostService = w, this._remoteExplorerService = E, this._extensionGalleryService = x, this._workspaceTrustManagementService = A, this._privateInferenceEnablementService = O, this._experimentService = F, this._metricsService = B, this._reactiveStorageService = G, this._structuredLogService = q, this._agentHostModuleService = z, this._localCrashTracker = new XMr(), this._transportHostCrashTracker = new XMr({
        keepRestartingPastLimit: !0
      }), this._remoteGrandfatherPromiseByAuthority = new Map(), this._extensionScanner = this._register(Z), Q.current = this._createExtensionHostFactory(Y, Z, X, n, e), this._register(this._nativeHostService.onWillShutdownOS(() => {
        this._expectExtensionHostTeardown("os session end", Ati.OS_SESSION_END_TEARDOWN_WINDOW_MS);
      })), this._runningLocations.setCheckGate(oe => this._experimentService.checkFeatureGate(oe, {
        disableExposureLog: !1
      })), H.setExtensionService(this);
      const ee = l.getValue("application.experimental.extensionMonitor.enabled"),
        ne = () => new Promise(oe => {
          this._scheduleExtensionHostStart(() => {
            this._initialize().then(() => {
              ee && Promise.all([this.getExtensionHostsInfo(1, !0), this.getExtensionHostsInfo(3, !1)]).then(([ce, le]) => {
                $h.send("vscode:registerWorkbenchExtensionHosts", {
                  localHosts: ce,
                  remoteHosts: le
                });
              });
            }).catch(ce => {
              this._logService.error("Failed to initialize extension hosts", ce);
            }).finally(() => oe());
          });
        });
      f instanceof hne ? this._register(f.registerProcessParticipant({
        id: "extension-hosts",
        order: 0,
        start: () => ne(),
        stop: async () => {
          const oe = this._remoteAgentService.getConnection();
          if (oe) try {
            await this._remoteAgentService.endConnection();
          } catch (ce) {
            this._logService.warn("Error while disconnecting remote agent", ce);
          } finally {
            try {
              await this._doStopExtensionHosts();
            } finally {
              oe.dispose();
            }
          } else await this._doStopExtensionHosts();
        }
      })) : f.when(2).then(ne), ee && this._register(f.onWillShutdown(oe => {
        $h.send("vscode:unregisterWorkbenchExtensionHosts");
      })), this._register(a.onDidInstallExtensions(oe => {
        this._onExtensionsInstalled(oe);
      })), this._register(a.onDidUninstallExtension(oe => {
        this._onExtensionUninstalled(oe);
      }));
    }
    static _preferWebWorkerExtHostFromEnvironment(e) {
      return !!e.args["web-worker-exthost"];
    }
    _recordRemoteResolveEpisode(e) {
      this._metricsService.increment({
        stat: "remote.workspace.startup_episode",
        tags: {
          remoteName: e.remoteName,
          outcome: e.outcome,
          attempts: e.attempts
        }
      });
    }
    _createExtensionHostFactory(e, t, n, i, r) {
      return new qBa(e, t, () => this._getExtensionRegistrySnapshotWhenReady(), () => this._isExtensionSignatureVerificationEnabled(), () => this._experimentService.checkFeatureGate("remote_exthost_watchdog", {
        disableExposureLog: !1
      }), () => this._shouldDeferCursorAgentExecActivation(), n, this._privateInferenceEnablementService.enablement === "enabled", r, i, this._extensionEnablementService, this._storageService, this._configurationService, this._remoteAgentService, this._remoteAuthorityResolverService, this._logService);
    }
    _scheduleExtensionHostStart(e) {
      YO(rn, e, 50);
    }
    _filterExtensionsForScan(e) {
      return e;
    }
    _resolverHostKind() {
      return 1;
    }
    _shouldSkipWorkspaceTrustForRemote(e) {
      return !1;
    }
    _shouldNotifyRemoteEnvironmentFailure(e) {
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
      const e = [];
      for (const s of this._getExtensionHostManagers(1)) {
        const o = s.pid;
        typeof o == "number" && o > 0 && e.push({
          manager: s,
          pid: o
        });
      }
      const t = e.map(({
        pid: s
      }) => s);
      if (this._logService.warn(`[NativeExtensionService] Crashing local extension host(s) on dev request: ${t.join(", ") || "(none found)"}.`), e.length === 0) return [];
      const n = Date.now() + OBa,
        i = [];
      let r;
      for (const {
        manager: s,
        pid: o
      } of e) {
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
    async _killLocalExtensionHostProcess(e) {
      const t = e.pid;
      return typeof t != "number" || t <= 0 ? !1 : (await this._nativeHostService.killProcess(t, "SIGKILL"), !0);
    }
    async crashLocalExtensionHostForDev(e) {
      const t = this._getExtensionHostManagers(1).find(i => i.pid === e);
      if (!t) return this._logService.warn(`[NativeExtensionService] No local extension host with pid ${e} found to crash on dev request.`), !1;
      const n = Date.now() + OBa;
      this._holdExtensionHostRecoveryForDev(t, n);
      try {
        await this._nativeHostService.killProcess(e, "SIGKILL");
      } catch (i) {
        throw this._clearExtensionHostRecoveryHoldForDev(t), this._logService.warn(`[NativeExtensionService] Failed to crash local extension host on dev request (pid ${e}).`, i), i;
      }
      return !0;
    }
    _onExtensionUninstalled(e) {}
    _getHashStorageKey(e) {
      let t;
      return typeof e == "string" ? t = e : e?.scheme === ft.vscodeRemote && (t = e.authority), t ? `cursor/grandfatheredExtensionHashes_${t}` : "cursor/grandfatheredExtensionHashes";
    }
    _getEnabledAtStorageKey() {
      return "cursor/extensionSigningEnabledAt";
    }
    _getStoredHashes(e) {
      const t = this._storageService.get(e, 0);
      if (!t) return {};
      try {
        return JSON.parse(t);
      } catch {
        return {};
      }
    }
    _getExtensionHashKey(e, t) {
      return `${Bu.toKey(e)}@${t}`;
    }
    async _onExtensionsInstalled(e) {
      if (!this._isExtensionSignatureVerificationEnabled()) return;
      const t = new Map();
      for (const n of e) {
        if (n.error || !n.local) continue;
        const i = this._getHashStorageKey(n.local.location);
        t.has(i) || t.set(i, []), t.get(i).push({
          result: n,
          storageKey: i
        });
      }
      for (const [n, i] of t) {
        const r = this._getStoredHashes(n);
        let s = !1;
        const o = {
          ...r
        };
        for (const {
          result: a
        } of i) {
          const c = a.local,
            l = this._getExtensionHashKey(c.identifier.id, c.manifest.version);
          if (!o[l] && !this._shouldSkipSignatureVerification(c.identifier.id)) try {
            const u = await this._extensionManagementService.computeExtensionHash(c.location);
            o[l] = u, s = !0;
          } catch (u) {
            this._logService.warn(`Failed to compute hash for ${l}:`, u);
          }
        }
        s && this._storageService.store(n, JSON.stringify(o), 0, 1);
      }
    }
    _shouldSkipSignatureVerification(e) {
      const t = e.toLowerCase();
      if (t.startsWith("anysphere.")) return !0;
      const i = this._experimentService.getDynamicConfig("extension_signature_verification_bypass_list", {
        disableExposureLog: !1
      })?.extensionIds ?? [];
      return new Set(i.map(s => s.toLowerCase())).has(t);
    }
    async _scanAllLocalExtensions() {
      const e = await this._extensionScanner.scannedExtensions,
        t = this._filterExtensionsForScan(this._filterOutCursorCommitsIfNeeded(e)),
        n = this._isExtensionSignatureVerificationEnabled(),
        i = this._getEnabledAtStorageKey(),
        r = this._getHashStorageKey(),
        s = this._storageService.getNumber(i, 0, 0);
      if (!n && s !== 0 && (this._storageService.store(i, 0, 0, 1), this._storageService.remove(r, 0)), !n) return t;
      if (s === 0) if (this._localGrandfatherPromise !== void 0) await this._localGrandfatherPromise;else {
        this._localGrandfatherPromise = this._grandfatherExtensions(t);
        try {
          await this._localGrandfatherPromise;
        } finally {
          this._localGrandfatherPromise = void 0;
        }
      }
      return await this._verifyExtensions(t, void 0);
    }
    async _verifyRemoteExtensions(e, t) {
      const n = this._isExtensionSignatureVerificationEnabled(),
        i = this._getHashStorageKey(t),
        r = this._getStoredHashes(i);
      if (!n) return Object.keys(r).length > 0 && this._storageService.remove(i, 0), e;
      if (!this._isRemoteExtensionVerificationSupported()) return this._logService.info(`[ExtensionSigning] [Remote: ${t}] Remote extension verification not supported at this version, skipping`), e;
      if (Object.keys(r).length === 0) {
        let o = this._remoteGrandfatherPromiseByAuthority.get(t);
        if (o === void 0) {
          o = this._grandfatherRemoteExtensions(e, t), this._remoteGrandfatherPromiseByAuthority.set(t, o);
          try {
            await o;
          } finally {
            this._remoteGrandfatherPromiseByAuthority.delete(t);
          }
        } else await o;
      }
      return this._verifyExtensions(e, t);
    }
    _isRemoteExtensionVerificationSupported() {
      const n = this._experimentService.getDynamicConfig("extension_signature_verification_bypass_list", {
          disableExposureLog: !1
        })?.remoteVerificationMinVersion ?? "2.25.0",
        i = this._productService.version;
      try {
        return VXo(i, n);
      } catch {
        return this._logService.warn(`[ExtensionSigning] Could not parse version for remote verification check (product="${i}", min="${n}")`), !1;
      }
    }
    async _verifyExtensions(e, t) {
      const n = [],
        i = [],
        r = this._getHashStorageKey(t),
        s = this._getStoredHashes(r);
      for (const o of e) {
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
            location: t ? "remote" : "local",
            reason: a.reasonCode
          }
        }), a.success ? n.push(o) : i.push({
          extension: o,
          reason: a.reason
        });
      }
      if (i.length > 0) {
        const o = t ? `[Remote: ${t}] ` : "",
          a = Object.keys(s).length,
          c = this._isExtensionSignatureVerificationEnabled(),
          l = t === void 0 ? this._storageService.getNumber(this._getEnabledAtStorageKey(), 0, 0) : void 0,
          u = this._getSignatureVerificationLogContext();
        for (const {
          extension: p,
          reason: g
        } of i) this._structuredLogService.warn("extension_security", `${o}Extension signature verification failed: ${p.identifier.value}`, {
          extensionId: p.identifier.value,
          extensionName: p.displayName || p.identifier.value,
          extensionVersion: p.version,
          failureReason: g,
          isRemote: !!t,
          storedHashCount: a,
          enabledAt: l,
          verificationEnabled: c,
          ...u,
          lookupKey: this._getExtensionHashKey(p.identifier, p.version)
        });
        const h = i.map(p => `${p.extension.displayName || p.extension.identifier.value} (${p.reason})`).join(", ");
        this._notificationService.warn(k(12798, null, h));
      }
      return n;
    }
    async _grandfatherExtensions(e) {
      const t = {};
      for (const s of e) if (!(s.isBuiltin || this._shouldSkipSignatureVerification(s.identifier.value))) try {
        const o = await this._extensionManagementService.computeExtensionHash(s.extensionLocation);
        if (o) {
          const a = this._getExtensionHashKey(s.identifier, s.version);
          t[a] = o;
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
      this._storageService.store(r, JSON.stringify(t), 0, 1), this._storageService.store(i, n, 0, 1), this._structuredLogService.info("extension_security", "[ExtensionSigning] Grandfathering complete", {
        hashesStored: Object.keys(t).length,
        extensionCount: e.length,
        isRemote: !1
      });
    }
    async _grandfatherRemoteExtensions(e, t) {
      const n = {};
      for (const r of e) if (!(r.isBuiltin || this._shouldSkipSignatureVerification(r.identifier.value))) try {
        const s = await this._extensionManagementService.computeExtensionHash(r.extensionLocation);
        if (s) {
          const o = this._getExtensionHashKey(r.identifier, r.version);
          n[o] = s;
        } else this._logService.warn(`[ExtensionSigning] [Remote: ${t}] Empty hash returned for ${r.identifier.value}, skipping`), this._structuredLogService.warn("extension_security", `[ExtensionSigning] [Remote] Grandfathering skipped: empty hash for ${r.identifier.value}`, {
          extensionId: r.identifier.value,
          extensionVersion: r.version,
          reason: "hash_empty",
          isRemote: !0
        });
      } catch (s) {
        this._logService.warn(`[Remote: ${t}] Failed to compute hash for ${r.identifier.value}:`, s), this._structuredLogService.warn("extension_security", `[ExtensionSigning] [Remote] Grandfathering skipped: hash computation failed for ${r.identifier.value}`, {
          extensionId: r.identifier.value,
          extensionVersion: r.version,
          reason: "hash_error",
          isRemote: !0,
          errorMessage: s instanceof Error ? s.message : String(s)
        });
      }
      const i = this._getHashStorageKey(t);
      this._storageService.store(i, JSON.stringify(n), 0, 1), this._structuredLogService.info("extension_security", "[ExtensionSigning] Grandfathering complete", {
        hashesStored: Object.keys(n).length,
        extensionCount: e.length,
        isRemote: !0
      });
    }
    async _verifyExtension(e, t, n) {
      const i = this._getExtensionHashKey(e.identifier, e.version),
        r = t[i];
      if (r) try {
        return (await this._extensionManagementService.computeExtensionHash(e.extensionLocation)) === r ? {
          success: !0,
          reason: "",
          reasonCode: "ok"
        } : {
          success: !1,
          reason: k(12799, null),
          reasonCode: "hash_mismatch"
        };
      } catch (s) {
        return this._logService.error(`Extension ${i}: hash computation error`, s), {
          success: !1,
          reason: k(12800, null),
          reasonCode: "hash_error"
        };
      }
      try {
        const s = await this._extensionManagementService.computeExtensionHash(e.extensionLocation);
        if (s) return t[i] = s, this._persistLazyHash(n, i, s), this._structuredLogService.info("extension_security", `[ExtensionSigning] Lazy-grandfathered missing hash for ${e.identifier.value}`, {
          extensionId: e.identifier.value,
          extensionVersion: e.version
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
        reason: k(12801, null),
        reasonCode: "not_verified"
      };
    }
    _persistLazyHash(e, t, n) {
      const i = this._getStoredHashes(e);
      i[t] = n, this._storageService.store(e, JSON.stringify(i), 0, 1);
    }
    _isExtensionSignatureVerificationEnabled() {
      if (!this._experimentService.checkFeatureGate("extension_signature_verification", {
        disableExposureLog: !1
      })) return !1;
      const t = this._productService.extensionsGallery?.serviceUrl ?? "";
      if (!Gma(t)) return !1;
      try {
        const i = this._reactiveStorageService?.applicationUserPersistentStorage?.teamAdminSettings?.extensionSigningSettings?.verificationEnabled,
          r = ph(this._storageService, "extensionSigningVerificationEnabled");
        return i || r || !1;
      } catch (i) {
        return this._logService.error("Failed to read extension signature verification settings:", i), !1;
      }
    }
    _filterOutCursorCommitsIfNeeded(e) {
      return this._cursorIsolationEnabled ? e : e.filter(t => t.identifier.value !== UWm);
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
    _isUnresponsiveExtHostEnhancedAttachmentsGateEnabled(e = {
      disableExposureLog: !1
    }) {
      return Promise.resolve(this._experimentService.checkFeatureGate("unresponsive_ext_host_enhanced_attachments", e));
    }
    _agentHostModuleReport() {
      return c_a(this._agentHostModuleService);
    }
    _isUserHostIsolatedRecoveryEnabled() {
      return !0;
    }
    _onExtensionHostCrashed(e, t, n) {
      const i = [],
        r = this.getExtensionsStatus(),
        s = this._shouldRecoverExtensionHostInIsolation(e),
        o = this._hasExtensionHostRecoveryHoldForDev(e);
      for (const a of Object.keys(r)) {
        const c = r[a];
        c.activationStarted && e.containsExtension(c.id) && i.push(c.id);
      }
      if (super._onExtensionHostCrashed(e, t, n), e.kind === 1) {
        if (t === 55) {
          this._notificationService.prompt(_i.Error, k(12802, null), [{
            label: k(12803, null, this._productService.nameLong),
            run: () => {
              this._instantiationService.invokeFunction(l => {
                l.get(ec).restart();
              });
            }
          }], {
            id: "extensionService.versionMismatchCrash"
          });
          return;
        }
        this._logExtensionHostCrash(e, i);
        const a = this._hostsCursorAlwaysLocal(e) ? this._transportHostCrashTracker : this._localCrashTracker;
        o || a.registerCrash();
        const c = o ? 0 : a.restartDelayMs();
        if (c !== void 0) {
          const l = e.role !== void 0 ? dL(e.role) : "unknown";
          this._logService.info(`Automatically restarting the extension host (role=${l}, isolated=${s})${c > 0 ? ` in ${c}ms after repeated crashes` : ""}.`), this._notificationService.status(k(12804, null), {
            hideAfter: 5e3
          }), c === 0 ? this._restartExtensionHostAfterCrash(e) : this._startMissingExtensionHostsAfterCrashDelay(c);
        }
        if (c === void 0 || !o && a.isAtCrashLimit()) {
          const l = [];
          this._environmentService.isBuilt ? l.push({
            label: k(12805, null),
            run: () => {
              this._instantiationService.invokeFunction(u => {
                u.get(Wn).executeCommand("extension.bisect.start");
              });
            }
          }) : l.push({
            label: k(12806, null),
            run: () => this._nativeHostService.openDevTools()
          }), l.push({
            label: k(12807, null),
            run: () => s ? this._startMissingExtensionHosts() : this.startExtensionHosts()
          }), this._environmentService.isBuilt && l.push({
            label: k(12808, null),
            run: () => {
              this._instantiationService.invokeFunction(u => {
                u.get(zs).open("https://aka.ms/vscode-extension-bisect");
              });
            }
          }), this._notificationService.prompt(_i.Error, k(12809, null), l);
        }
      }
    }
    async _resolveAuthority(e, t) {
      if (e.indexOf("+") === -1) {
        const {
          host: r,
          port: s
        } = a7v(e);
        return l7v(r) || (await this._confirmDirectRemoteConnection(r, s)), {
          authority: {
            authority: e,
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
      return this._resolveAuthorityOnExtensionHosts(i, e, t);
    }
    async _confirmDirectRemoteConnection(e, t) {
      const {
        confirmed: n
      } = await this._dialogService.confirm({
        type: _i.Warning,
        message: k(12810, null, e, t),
        detail: k(12811, null, e, t),
        primaryButton: k(12812, null)
      });
      if (!n) throw new TF(k(12813, null, e, t), Whe.NotAvailable);
    }
    async repairRemoteAuthority(e) {
      const t = await this._repairRemoteAuthority(e);
      this._remoteExplorerService.setTunnelInformation(t.tunnelInformation);
    }
    async _getCanonicalURI(e, t) {
      if (e.indexOf("+") === -1) return t;
      const i = this._resolverHostKind(),
        r = this._getExtensionHostManagers(i);
      if (r.length === 0) throw new Error("Cannot resolve canonical URI");
      const s = await Promise.all(r.map(o => o.getCanonicalURI(e, t)));
      for (const o of s) if (o) return o;
      return t;
    }
    _resolveExtensions() {
      return new NW(e => this._doResolveExtensions(e));
    }
    _shouldSuspendRemoteInitializationAfterResolverFailure() {
      return !1;
    }
    _shouldRethrowRemoteAuthorityResolverError() {
      return !1;
    }
    async _doResolveExtensions(e) {
      this._extensionScanner.startScanningExtensions();
      const t = this._environmentService.remoteAuthority;
      let n = null,
        i = [];
      if (t) {
        this._remoteAuthorityResolverService._setCanonicalURIProvider(async p => {
          if (p.scheme !== ft.vscodeRemote || p.authority !== t) return p;
          Vl(`code/willGetCanonicalURI/${Ent(t)}`), _6 && this._logService.info(`Invoking getCanonicalURI for authority ${Ent(t)}...`);
          try {
            return this._getCanonicalURI(t, p);
          } finally {
            Vl(`code/didGetCanonicalURI/${Ent(t)}`), _6 && this._logService.info(`getCanonicalURI returned for authority ${Ent(t)}.`);
          }
        }), _6 && this._logService.info("Starting to wait on IWorkspaceTrustManagementService.workspaceResolved..."), this._shouldSkipWorkspaceTrustForRemote(t) || (await this._workspaceTrustManagementService.workspaceResolved), _6 && this._logService.info("Finished waiting on IWorkspaceTrustManagementService.workspaceResolved.");
        const r = await this._scanAllLocalExtensions(),
          s = r.filter(p => Dtw(p));
        if (s.length && e.emitOne(new DWm(s)), this._shouldPrimeCursorFanoutHosts()) {
          const p = ran(this._logService, this._extensionEnablementService, this._extensionsProposedApi, r, !0),
            g = new _oe(p.map(v => v.identifier)),
            f = this._runningLocations.primeCursorFanoutRunningLocations(g, new _oe(s.map(v => v.identifier)));
          f > 0 && (this._logService.info(`[NativeExtensionService] Primed ${f} fanout host(s) for authority resolution`), this._startExtensionHostsIfNecessary(!0, []));
        }
        const o = this._remoteAgentService.getConnection()?.whenInitialConnectionGateOpen();
        o && (await o);
        let a,
          c = !1;
        const l = {};
        try {
          a = await this._resolveAuthorityInitial(t, l);
        } catch (p) {
          if (TF.isNoResolverFound(p) ? p.isHandled = await this._handleNoResolverFound(t) : TF.isHandled(p) && console.log("Error handled: Not showing a notification for the error"), Ia(p) ? this._clearResolvedAuthorityForOperation(t, l) : this._setResolvedAuthorityErrorForOperation(t, p, l), !TF.isNoResolverFound(p) && this._shouldSuspendRemoteInitializationAfterResolverFailure()) a = await this._waitForRemoteExtensionInitializationResume(t), c = !0;else {
            if (this._shouldRethrowRemoteAuthorityResolverError()) throw p;
            return this._startLocalExtensionHost(e);
          }
        }
        if (!c && !this._setResolvedAuthorityForOperation(a, l)) throw await this._rollbackResolvedAuthorityOperation(l), new Ml();
        this._remoteExplorerService.setTunnelInformation(a.tunnelInformation);
        const u = this._remoteAgentService.getConnection();
        if (u && (this._register(u.onDidStateChange(async p => {
          p.type === 0 && this._remoteAuthorityResolverService._clearResolvedAuthority(t);
        })), this._register(u.onReconnecting(() => this._resolveAuthorityAgain()))), [n, i] = await Promise.all([this._remoteAgentService.getEnvironment(), this._remoteExtensionsScannerService.scanExtensions()]), i = this._filterOutCursorCommitsIfNeeded(i), !n) return this._shouldNotifyRemoteEnvironmentFailure(t) && this._notificationService.notify({
          severity: _i.Error,
          message: k(12814, null)
        }), this._startLocalExtensionHost(e);
        const h = n.useHostProxy;
        this._register(this._configurationService.onDidChangeConfiguration(p => {
          p.source !== 7 && p.affectsConfiguration("http.useLocalProxyConfiguration") && Q5p(this._configurationService.getValue("http.useLocalProxyConfiguration"), h);
        })), Q5p(this._configurationService.getValue("http.useLocalProxyConfiguration"), h);
      } else this._remoteAuthorityResolverService._setCanonicalURIProvider(async r => r);
      return this._startLocalExtensionHost(e, i, t);
    }
    async _startLocalExtensionHost(e, t = [], n) {
      if (await this._workspaceTrustManagementService.workspaceTrustInitialized, t.length && n) try {
        const r = await this._verifyRemoteExtensions(t, n);
        r.length && e.emitOne(new UBa(r));
      } catch (r) {
        this._logService.error("[ExtensionSigning] Remote extension verification failed unexpectedly. Remote extensions will NOT be loaded (fail-closed for security):", r);
      } else t.length && e.emitOne(new UBa(t));
      const i = await this._scanAllLocalExtensions();
      e.emitOne(new PWm(i));
    }
    async _onExtensionHostExit(e) {
      await this._doStopExtensionHosts(), this._remoteAgentService.getConnection()?.dispose(), tJt(this._environmentService).isExtensionDevTestFromCli ? (_6 && this._logService.info(`Asking native host service to exit with code ${e}.`), this._nativeHostService.exit(e)) : this._nativeHostService.closeWindow();
    }
    async _handleNoResolverFound(e) {
      const t = e.split(/@|%40/g).reverse(),
        n = await this._scanAllLocalExtensions();
      for (const i of t) {
        const r = sLe(i),
          s = this._productService.remoteExtensionTips?.[r];
        if (!s) continue;
        const o = s.extensionId,
          a = o.replace("ms-vscode-remote", "anysphere"),
          c = [o];
        a !== o && c.push(a);
        const l = {};
        for (const p of n) c.includes(p.identifier.value) && (l[p.identifier.value] = p);
        const u = (p, g) => {
          const f = l[p];
          if (!f) return !1;
          if (!Otw(this._logService, this._extensionEnablementService, f, !1)) {
            const v = k(12815, null, g);
            return this._notificationService.prompt(_i.Info, v, [{
              label: k(12816, null),
              run: async () => {
                await this._extensionEnablementService.setEnablement([DNe(f)], 11), await this._hostService.reload();
              }
            }], {
              sticky: !0,
              priority: Cy.URGENT
            }), !0;
          }
          return !1;
        };
        if (u(o, s.friendlyName)) return !0;
        if (u(a, s.friendlyName)) return !0;
        if (l[o] || l[a]) continue;
        const h = k(12817, null, s.friendlyName);
        return this._notificationService.prompt(_i.Info, h, [{
          label: k(12818, null),
          run: async () => {
            const [p] = await this._extensionGalleryService.getExtensions([{
              id: o
            }], ur.None);
            p ? (await this._extensionManagementService.installFromGallery(p), await this._hostService.reload()) : this._notificationService.error(k(12819, null, s.friendlyName));
          }
        }], {
          sticky: !0,
          priority: Cy.URGENT
        }), !0;
      }
      return !1;
    }
  };
Ati.OS_SESSION_END_TEARDOWN_WINDOW_MS = 6e4, Ati = re([C(0, wt), C(1, pi), C(2, yv), C(3, jh), C(4, qk), C(5, Mi), C(6, Ko), C(7, aP), C(8, ei), C(9, qt), C(10, N4), C(11, Gn), C(12, Jd), C(13, pzn), C(14, Ed), C(15, F2), C(16, rxt), C(17, yd), C(18, ec), C(19, IL), C(20, l0), C(21, oE), C(22, Mc), C(23, gnt), C(24, rpe), C(25, A1), C(26, zr), C(27, fZ), C(28, yp), C(29, Co), C(30, _n), C(31, Yh), C(32, XLe)], Ati);