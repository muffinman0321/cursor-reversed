class a_r {
      constructor(t, r) {
        this.context = t, this.aiConnectTransport = r, this.observationDisposables = [], this.maxFileSizeToSyncBytes = s_r, this.successiveSyncsRequiredForReliance = 5, this.ONE_HUNDRED_MS = 100, this.config = new $gr(this.context), this.client = new Ggr(this.config, this.aiConnectTransport), this.recentUpdatesManager = new e_r(), this.syncerAndUploader = new u_r(this.client, this.config, this.recentUpdatesManager), this.decorationProvider = new n_r(this), this.initialize(), this.observationDisposables.push(o.window.registerFileDecorationProvider(this.decorationProvider));
      }
      async initialize() {
        try {
          await this.client.initialize(), await new Promise(t => setTimeout(t, 3 * this.ONE_HUNDRED_MS)), this.observationDisposables.push(o.cursor.onDidChangeFileSyncClientEnabled(this.handleFileSyncEnabledChange.bind(this))), this.config.addCredChangeCallback(() => this.syncVisibleTabs()), this.registerEventListeners(), this.syncVisibleTabs(), this.registerFileSyncActions();
        } catch (t) {
          d6t.error("Failed to initialize FileSyncer", t), this.config.isDevelopment() && this.config.isFileSyncEnabled() && o.window.showErrorMessage("Failed to initialize file sync. Please try reloading the window." + (t instanceof Error ? ` Error: ${t.message}` : ""));
        }
      }
      registerFileSyncActions() {
        g6t(eor.GetFileSyncUpdates, async t => {
          if (!this.config.isFileSyncEnabled()) return [];
          return (await this.getRecentFilesyncUpdates(t)).map(t => t.toJson());
        }), g6t(eor.ShouldRelyOnFileSyncForFile, async t => this.shouldRelyOnFileSyncForFile(t.relativeWorkspacePath, t.modelVersion)), g6t(eor.GetFileSyncEncryptionHeader, async () => this.getFileSyncEncryptionHeader()), g6t(eor.ResetSequentialSuccessfulSync, async t => {
          this.resetSequentialSuccessfulSync(t.relativeWorkspacePath);
        }), g6t(eor.TriggerFileSync, async t => {
          await this.triggerFileSync(t.relativePath, t.content, t.version);
        });
      }
      async scheduleFSConfigUpdate() {
        await this.client.fsConfigUpdate(), this.updateConfig(this.config.fsConfig), void 0 !== this.fsConfigUpdateInterval && clearInterval(this.fsConfigUpdateInterval), this.fsConfigUpdateInterval = setInterval(async () => {
          await this.client.fsConfigUpdate(), this.updateConfig(this.config.fsConfig);
        }, 3e5);
      }
      updateConfig(t) {
        this.syncerAndUploader.updateConfig(t), this.recentUpdatesManager.updateConfig(t), this.client.updateConfig(t), this.maxFileSizeToSyncBytes = t?.maxFileSizeToSyncBytes ?? s_r, this.successiveSyncsRequiredForReliance = t?.successiveSyncsRequiredForReliance ?? 5;
      }
      async getRecentFilesyncUpdates({
        maxUpdates: t,
        relativeWorkspacePath: r,
        requestedModelVersion: e
      }) {
        if (void 0 !== r && void 0 !== e) {
          const t = 8,
            n = 4;
          for (let s = 0; s < t; s++) {
            const t = this.recentUpdatesManager.getLatestModelVersion(r);
            if (void 0 !== t && t >= e) break;
            await new Promise(t => setTimeout(t, n));
          }
        }
        return this.recentUpdatesManager.getRecentUpdates(t, r);
      }
      getFileSyncEncryptionHeader() {
        return this.client.getFileSyncEncryptionHeader();
      }
      registerEventListeners() {
        d6t.info("[registerEventListeners] Registering event listeners"), this.observationDisposables.push(o.workspace.onDidChangeTextDocument(this.handleDocumentChange.bind(this)), o.window.onDidChangeVisibleTextEditors(this.handleVisibleEditorsChange.bind(this)));
      }
      handleDocumentChange(t) {
        if (!this.fastAllowSyncDocument(t.document)) return;
        if (!this.config.isFileSyncEnabled()) return;
        const r = function (t) {
          return {
            relativeWorkspacePath: o_r(t.document),
            modelVersion: t.document.version,
            contentChanges: t.contentChanges,
            contentLength: t.document.getTextLength()
          };
        }(t);
        this.pushToRecentUpdatesManager(r), this.asyncShouldSyncDocument(t.document).then(async e => {
          if (!e) return;
          const n = await this.getRecentFilesyncUpdates({
            relativeWorkspacePath: r.relativeWorkspacePath
          });
          this.syncerAndUploader.syncDocumentChanges(t.document, r, n);
        }).catch(t => {
          d6t.error("Failed to handle document change", t);
        });
      }
      pushToRecentUpdatesManager(t) {
        const r = t.modelVersion,
          e = t.contentChanges.map(t => new snr({
            startPosition: t.rangeOffset,
            endPosition: t.rangeOffset + t.rangeLength,
            changeLength: t.rangeLength,
            replacedString: t.text
          }));
        this.recentUpdatesManager.push(new nnr({
          modelVersion: r,
          relativeWorkspacePath: t.relativeWorkspacePath,
          updates: e,
          expectedFileLength: t.contentLength
        }));
      }
      handleVisibleEditorsChange(t) {
        if (!this.config.isFileSyncEnabled()) return;
        const r = performance.now();
        Promise.all(t.map(async t => {
          this.fastAllowSyncDocument(t.document) && (await this.asyncShouldSyncDocument(t.document)) && (await this.syncerAndUploader.syncFullDocument(t.document));
        })).then(() => {
          const t = performance.now();
          d6t.info(`Handled visible editors change in ${t - r}ms`);
        }).catch(t => {
          d6t.error("Failed to handle visible editors change", t);
        });
      }
      async handleFileSyncEnabledChange(t) {
        this.config.refresh(), await this.client.fsConfigUpdate(), d6t.info(`File sync enabled status: ${this.config.isFileSyncEnabled()}`), this.config.isFileSyncEnabled() && (await this.syncVisibleTabs());
      }
      async syncVisibleTabs() {
        if (!this.config.isFileSyncEnabled()) return;
        d6t.info("Starting sync of visible tabs");
        const t = performance.now(),
          r = o.window.visibleTextEditors;
        Promise.all(r.map(async t => {
          this.fastAllowSyncDocument(t.document) && (await this.asyncShouldSyncDocument(t.document)) && (await this.syncerAndUploader.syncFullDocument(t.document));
        })).then(() => {
          const r = performance.now();
          d6t.info(`Synced all visible tabs in ${r - t}ms`);
        }).catch(t => {
          d6t.error("Failed to sync all visible tabs", t);
        });
      }
      fastAllowSyncDocument(t) {
        return ("file" === t.uri.scheme || "untitled" === t.uri.scheme || "vscode-remote" === t.uri.scheme || "vscode-notebook-cell" === t.uri.scheme) && !(this.syncerAndUploader.getLatestDocumentVersionSynced(o_r(t)) === t.version && !this.config.isDevelopment()) && (!(t.getTextLength() > this.maxFileSizeToSyncBytes || !oor(o.cursor.cppEnabled(), {
          languageId: t.languageId,
          fsPath: t.uri.fsPath
        }, o.workspace.getConfiguration().get("cursor.cpp.disabledLanguages") ?? [])) || (this.syncerAndUploader.resetSequentialSuccessfulSync(o_r(t)), !1));
      }
      async asyncShouldSyncDocument(t) {
        return !(await o.cursor.shouldBlockUriFromReading(t.uri)) || (this.syncerAndUploader.resetSequentialSuccessfulSync(o_r(t)), !1);
      }
      dispose() {
        void 0 !== this.fsConfigUpdateInterval && (clearInterval(this.fsConfigUpdateInterval), this.fsConfigUpdateInterval = void 0), this.observationDisposables.forEach(t => t.dispose()), this.observationDisposables.length = 0, this.config.dispose();
      }
      shouldRelyOnFileSyncForFile(t, r) {
        if (!this.config.isFileSyncEnabled() || 1 === r) return !1;
        const e = this.syncerAndUploader.getLatestDocumentVersionSynced(t);
        if (void 0 === e || void 0 !== r && e < r - 10) return !1;
        const n = this.syncerAndUploader.getSequentialSuccessfulSyncCount(t);
        return void 0 !== n && n >= this.successiveSyncsRequiredForReliance;
      }
      resetSequentialSuccessfulSync(t) {
        this.syncerAndUploader.resetSequentialSuccessfulSync(t);
      }
      async triggerFileSync(t, r, e) {
        return this.syncerAndUploader.triggerFileSync(t, r, e);
      }
    }
    class u_r {
      constructor(t, r, e) {
        this.client = t, this.config = r, this.recentUpdatesManager = e, this.retryConfig = {
          numOfAttempts: 3,
          startingDelay: 20,
          timeMultiple: 2
        }, this.extraSuccessfulSyncsNeededAfterError = 0, this.syncDebounceMs = 250, this.syncUpdateThreshold = 20, this.pendingSyncs = new Map(), this.documentSyncDetails = this.newFileSyncStatusCache(5, i_r), this.config.addCredChangeCallback(() => this.documentSyncDetails.clear());
      }
      newFileSyncStatusCache(t, r) {
        return new r_r({
          max: t,
          ttl: r,
          updateAgeOnGet: !1,
          updateAgeOnHas: !1,
          allowStale: !1,
          noUpdateTTL: !1
        });
      }
      updateConfig(t) {
        this.recentUpdatesManager.updateConfig(t), this.retryConfig.numOfAttempts = t?.syncRetryMaxAttempts ?? this.retryConfig.numOfAttempts, this.retryConfig.startingDelay = t?.syncRetryInitialDelayMs ?? this.retryConfig.startingDelay, this.retryConfig.timeMultiple = t?.syncRetryTimeMultiplier ?? this.retryConfig.timeMultiple, this.extraSuccessfulSyncsNeededAfterError = t?.syncRetryMaxAttempts ?? this.extraSuccessfulSyncsNeededAfterError, this.syncDebounceMs = t?.syncDebounceMs ?? this.syncDebounceMs, this.syncUpdateThreshold = t?.syncUpdateThreshold ?? this.syncUpdateThreshold;
        const r = t?.fileSyncStatusMaxCacheSize ?? 5,
          e = t?.fileSyncStatusTtlMs ?? i_r;
        if (this.documentSyncDetails.max !== r || this.documentSyncDetails.ttl !== e) {
          const t = this.documentSyncDetails;
          this.documentSyncDetails = this.newFileSyncStatusCache(r, e), this.documentSyncDetails.load(t.dump());
        }
      }
      maybeGetFileHash(t) {
        const r = this.config.fsConfig?.checkFilesyncHashPercent || 0;
        if (this.config.isDevelopment() || Math.random() < r) return this.getFileSHA256(t);
      }
      async syncDocumentChanges(t, r, e) {
        const n = this.getLatestDocumentVersionSynced(r.relativeWorkspacePath),
          s = e.filter(t => t.relativeWorkspacePath === r.relativeWorkspacePath).map(t => t.modelVersion).sort((t, r) => t - r).pop();
        if (void 0 === s) return;
        if (s <= 1 || void 0 === n || n < s - 100 || n > s) return this.resetSequentialSuccessfulSync(r.relativeWorkspacePath, !0), await this.syncFullDocument(t);
        const i = this.pendingSyncs.get(r.relativeWorkspacePath);
        if (i && clearTimeout(i), e.length >= this.syncUpdateThreshold && e.length % this.syncUpdateThreshold == 0) return this.pendingSyncs.delete(r.relativeWorkspacePath), await this.performSync(t, e, r.relativeWorkspacePath, s);
        const o = setTimeout(() => {
          this.pendingSyncs.delete(r.relativeWorkspacePath), this.performSync(t, e, r.relativeWorkspacePath, s);
        }, this.syncDebounceMs);
        this.pendingSyncs.set(r.relativeWorkspacePath, o);
      }
      shouldRetry(t) {
        if (t instanceof Dgr) return !1;
        if (t instanceof V.T) {
          const r = t.findDetails(Mer)[0];
          if (!1 === r?.details?.isRetryable) return !1;
        }
        return !0;
      }
      async performSync(t, r, e, n) {
        const s = r.filter(t => t.relativeWorkspacePath === e).map(t => t.modelVersion).sort((t, r) => t - r).pop();
        if (void 0 === s) return;
        const i = n === t.version ? this.maybeGetFileHash(t.getText()) : void 0,
          o = this.shouldRetry;
        try {
          await (0, zgr.backOff)(async () => {
            await this.client.syncFile({
              relativeWorkspacePath: e,
              modelVersion: s,
              filesyncUpdates: r,
              sha256Hash: i
            }), this.recentUpdatesManager.clearUpdatesUpToVersion(e, s);
          }, {
            ...this.retryConfig,
            retry: (t, r) => !!o(t) && (d6t.warn(`Failed to sync changes for ${e}, version=${s}, retrying (attempt ${r})`, t), !0)
          }), this.incrementSequentialSuccessfulSync(e, s);
        } catch (r) {
          d6t.error(`Failed to sync changes for ${e}, version=${s}, attempting full file sync`, r), this.resetSequentialSuccessfulSync(e, !0), await this.syncFullDocument(t);
        }
      }
      async syncFullDocument(t) {
        const r = o_r(t),
          e = t.version,
          n = t.getText(),
          s = this.maybeGetFileHash(n),
          i = this.shouldRetry;
        try {
          await (0, zgr.backOff)(async () => {
            await this.client.uploadFile({
              relativeWorkspacePath: r,
              modelVersion: e,
              contents: n,
              sha256Hash: s
            }), this.recentUpdatesManager.clearUpdatesUpToVersion(r, e);
          }, {
            ...this.retryConfig,
            retry: (t, n) => !!i(t) && (d6t.warn(`Failed to sync full file ${r}, version=${e}, retrying (attempt ${n})`, t), !0)
          }), this.incrementSequentialSuccessfulSync(r, e);
        } catch (t) {
          throw d6t.error(`Failed to sync full file after all retries for ${r}, version=${e}`, t), this.resetSequentialSuccessfulSync(r, !0), t;
        }
      }
      getFileSHA256(t) {
        return (0, Rr.createHash)("sha256").update(t).digest("hex");
      }
      incrementSequentialSuccessfulSync(t, r) {
        const e = this.documentSyncDetails.get(t) || {
          modelVersion: r,
          sequentialSuccessfulSyncCount: 0
        };
        e.sequentialSuccessfulSyncCount += 1, e.modelVersion = r, this.documentSyncDetails.set(t, e);
      }
      getLatestDocumentVersionSynced(t) {
        return this.documentSyncDetails.get(t)?.modelVersion;
      }
      resetSequentialSuccessfulSync(t, r = !1) {
        const e = this.documentSyncDetails.get(t);
        void 0 !== e && (r ? e.sequentialSuccessfulSyncCount = -this.extraSuccessfulSyncsNeededAfterError : this.documentSyncDetails.delete(t));
      }
      getSequentialSuccessfulSyncCount(t) {
        return this.documentSyncDetails.get(t)?.sequentialSuccessfulSyncCount;
      }
      async triggerFileSync(t, r, e) {
        if (!this.config.isFileSyncEnabled()) return;
        const n = this.maybeGetFileHash(r),
          s = this.shouldRetry;
        try {
          await (0, zgr.backOff)(async () => {
            await this.client.uploadFile({
              relativeWorkspacePath: t,
              modelVersion: e,
              contents: r,
              sha256Hash: n
            });
          }, {
            ...this.retryConfig,
            retry: (r, n) => !!s(r) && (d6t.warn(`Failed to trigger file sync for ${t}, version=${e}, retrying (attempt ${n})`, r), !0)
          });
        } catch (r) {
          throw d6t.error(`Failed to trigger file sync for ${t}, version=${e}`, r), r;
        }
      }
    }
    const c_r = require("path"),
      l_r = require("fs/promises");
    function m_r(t, r) {
      let e;
      return (...n) => {
        clearTimeout(e), e = setTimeout(() => t(...n), r);
      };
    }
    const d_r = require("child_process");
    class f_r {
      constructor(t) {
        this.extensionPath = t, this.worker = null, this.requestId = 0, this.pendingRequests = new Map(), this.readyResolve = null, this.readyReject = null, this.disposed = !1, this.isRespawning = !1, this.consecutiveDeaths = 0, this.respawnTimer = null, this.requestTimeout = 3e4, this.ready = this.createReadyPromise(), this.spawnWorker();
      }
      createReadyPromise() {
        const t = new Promise((t, r) => {
          this.readyResolve = t, this.readyReject = r;
        });
        return t.catch(() => {}), t;
      }
      spawnWorker() {
        if (this.disposed) return;
        const t = -1 !== (o.extensions.getExtension("anysphere.cursor-always-local")?.packageJSON?.main || "").indexOf("/dist/") ? "dist" : "out",
          r = c_r.join(this.extensionPath, t, "gitWorker.js");
        try {
          this.worker = (0, d_r.fork)(r, [], {
            stdio: ["pipe", "pipe", "pipe", "ipc"],
            env: {
              ...process.env,
              NODE_OPTIONS: ""
            }
          }), this.worker.on("message", t => {
            if ("type" in t && "ready" === t.type) return en.info("git", "Git worker ready", {
              subkey: "git_worker_ready"
            }), this.consecutiveDeaths = 0, void this.readyResolve?.();
            const r = t,
              e = this.pendingRequests.get(r.id);
            e && (clearTimeout(e.timer), this.pendingRequests.delete(r.id), r.success ? e.resolve(r.result) : e.reject(new Error(r.error || "Unknown worker error")));
          }), this.worker.on("error", t => {
            en.error("git", "Git worker error", t, {
              subkey: "git_worker_error",
              errorMessage: t.message
            }), this.handleWorkerDeath();
          }), this.worker.on("exit", (t, r) => {
            this.disposed || (en.warn("git", "Git worker exited unexpectedly", {
              subkey: "git_worker_exit",
              code: t,
              signal: r
            }), this.handleWorkerDeath(t, r));
          }), this.worker.stderr?.on("data", t => {
            en.debug("git", "Git worker stderr", {
              subkey: "git_worker_stderr",
              output: t.toString()
            });
          });
        } catch (t) {
          en.error("git", "Failed to spawn git worker", t instanceof Error ? t : void 0, {
            subkey: "git_worker_spawn_failed",
            errorMessage: t instanceof Error ? t.message : String(t)
          }), this.readyReject?.(t instanceof Error ? t : new Error(String(t)));
        }
      }
      handleWorkerDeath(t, r) {
        if (this.isRespawning) return;
        this.isRespawning = !0;
        for (const [t, r] of this.pendingRequests) clearTimeout(r.timer), r.reject(new Error("Worker died")), this.pendingRequests.delete(t);
        if (this.readyReject?.(new Error("Worker died")), this.disposed) return;
        if (this.consecutiveDeaths++, this.consecutiveDeaths >= 5) return en.warn("git", "Git worker respawn disabled after repeated failures", {
          subkey: "git_worker_respawn_disabled",
          attempts: this.consecutiveDeaths,
          code: t,
          signal: r
        }), this.worker = null, this.readyResolve = null, void (this.readyReject = null);
        const e = Math.min(1e3 * 2 ** (this.consecutiveDeaths - 1), 3e4);
        this.ready = this.createReadyPromise(), this.respawnTimer = setTimeout(() => {
          this.respawnTimer = null, this.isRespawning = !1, this.spawnWorker();
        }, e);
      }
      async sendRequest(t, r, e) {
        if (!this.worker || this.disposed) throw new Error("Worker not available");
        await this.ready;
        const n = ++this.requestId,
          s = {
            id: n,
            type: t,
            workspacePath: r,
            args: e
          };
        return new Promise((r, e) => {
          const i = setTimeout(() => {
            this.pendingRequests.delete(n), e(new Error(`Request ${t} timed out after ${this.requestTimeout}ms`));
          }, this.requestTimeout);
          this.pendingRequests.set(n, {
            resolve: r,
            reject: e,
            timer: i
          }), this.worker?.send(s);
        });
      }
      async getRepoState(t) {
        return this.sendRequest("getRepoState", t);
      }
      async getBranches(t) {
        return this.sendRequest("getBranches", t);
      }
      async getTags(t) {
        return this.sendRequest("getTags", t);
      }
      async getRemoteRefs(t) {
        return this.sendRequest("getRemoteRefs", t);
      }
      async getCurrentCommitHash(t) {
        return this.sendRequest("getCurrentCommitHash", t);
      }
      async getCurrentBranch(t) {
        return this.sendRequest("getCurrentBranch", t);
      }
      async getDefaultBranch(t) {
        return this.sendRequest("getDefaultBranch", t);
      }
      async getFetchHead(t) {
        return this.sendRequest("getFetchHead", t);
      }
      async getStashHash(t) {
        return this.sendRequest("getStashHash", t);
      }
      async isRebasing(t) {
        return this.sendRequest("isRebasing", t);
      }
      async fileExists(t, r) {
        return this.sendRequest("fileExists", t, {
          filePath: r
        });
      }
      async getRemoteUrl(t, r) {
        return this.sendRequest("getRemoteUrl", t, {
          remoteName: r
        });
      }
      dispose() {
        this.disposed = !0, this.respawnTimer && (clearTimeout(this.respawnTimer), this.respawnTimer = null);
        for (const [t, r] of this.pendingRequests) clearTimeout(r.timer), r.reject(new Error("Client disposed")), this.pendingRequests.delete(t);
        this.worker && (this.worker.kill(), this.worker = null);
      }
    }