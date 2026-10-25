vt = class extends Y {
        constructor(e, t, n, r, s, i) {
          super(), this.environmentService = e, this.loggerMainService = t, this.logService = n, this.productService = r, this.windowsMainService = s, this.configurationService = i, this._buffer = [], this._clientTracingConfig = {
            ...vt.DEFAULT_CLIENT_TRACING_CONFIG
          }, this._replayConfig = {
            ...vt.DEFAULT_REPLAY_CONFIG
          }, this._automaticUploadGate = new Gke(), this._startedAtMs = Date.now(), this._debuggingDataPruner = this._register(new Br(() => void this._pruneDebuggingData(), vt.DEBUGGING_DATA_PRUNE_DELAY_MS)), this._isLegacyPrivacyMode = null, this._isInternalUser = !1, this._transport = null, this._userEmail = null, this._userId = null, this._watchedRenderers = new Map(), this._watcherDisposables = this._register(new Te()), this._failedStatusCodes = [], this._eventIdToProfile = new jl(100), this._rateLimiter = new sSe(60 * 1e3), this._processConfigUpdateEvent = this._register(new N()), this._rendererCrashTagStore = new Fke(), this._crashMetricDedupeKeys = new jl(vt.CRASH_METRIC_DEDUPE_MAX_ENTRIES), this._mainMetricUploadBuffer = [], this._shutdownHasBegun = !1, this.onProcessConfigUpdate = this._processConfigUpdateEvent.event, this._mainMetricsUploader = new pSe(this.logService, this.productService, this.configurationService, () => this._isLegacyPrivacyMode, () => this._privateInferenceLockdown !== "disabled", Wf, () => this._lastRegisteredUserIsDev, dqe(this.environmentService.args)), this._initializeTransport().then(() => this._register(jat("main", this))).catch(a => this.logService.error("TracingService: failed to initialize transport", a)), Ff.on("before-quit", () => this.shutdownHasBegun()), this._debuggingDataPruner.schedule(), this._register(this.windowsMainService.onDidDestroyWindow(a => {
            this._rendererCrashTagStore.removeWindow(a.id);
          })), this._register(this.windowsMainService.onDidChangeWindowsCount(() => {
            const a = new Set(this.windowsMainService.getWindows().map(o => o.id));
            this._rendererCrashTagStore.reconcileWithOpenWorkbenchWindows(a);
          })), this._register(this.windowsMainService.onDidOpenWindow(a => {
            const o = a.webContents;
            if (!o) return;
            let l = o.getOSProcessId();
            o.on("did-finish-load", () => {
              l = o.getOSProcessId();
            });
            const d = (u, m) => {
              if (m.reason === "clean-exit" || m.reason === "normal-exit") return;
              const f = this._getCrashReportingTagsByWorkbenchWindowId(a.id) ?? this._getCrashReportingTagsByRendererOsPid(l),
                v = `${l}:application.crash`;
              if (this._claimCrashMetricDedupeKey(v) && this._uploadMainMetric("application.crash", {
                "crash.process": "renderer",
                ...(f ?? {})
              }), m.reason === "oom") {
                const T = `${l}:application.oom`;
                this._claimCrashMetricDedupeKey(T) && this._uploadMainMetric("application.oom", {
                  "crash.process": "renderer",
                  "crash.type": "os",
                  ...(f ?? {})
                });
              }
              if (this._claimCrashMetricDedupeKey(`${l}:renderer_process_gone.event`)) try {
                Ts(new hSe(m.reason, m.exitCode, a.id), {
                  captureContext: {
                    level: "warning",
                    tags: {
                      "event.process": "renderer",
                      client_error_type: "renderer_process_gone",
                      "gone.reason": m.reason,
                      "gone.exit_code": String(m.exitCode ?? "unknown"),
                      "gone.during_shutdown": String(this._shutdownHasBegun),
                      window_id: String(a.id),
                      ...(f ?? {})
                    },
                    extra: {
                      renderer_pid: l
                    },
                    fingerprint: ["renderer_process_gone"]
                  }
                });
              } catch (T) {
                this.logService.warn(`TracingService: failed to emit renderer_process_gone event: ${T}`);
              }
            };
            o.on("render-process-gone", d), this._register({
              dispose: () => o.removeListener("render-process-gone", d)
            });
          }));
        }
        async _getDirectorySize(e) {
          let t = 0;
          try {
            const n = await Ee.promises.readdir(e, {
              withFileTypes: !0
            });
            for (const r of n) {
              const s = rn.join(e, r.name);
              if (r.isDirectory()) t += await this._getDirectorySize(s);else if (r.isFile()) {
                const i = await Ee.promises.stat(s);
                t += i.size;
              }
            }
          } catch (n) {
            this.logService.warn(`TracingService: error calculating directory size for ${e}`, n);
          }
          return t;
        }
        async _collectRecentFiles(e, t) {
          const n = Date.now() - t,
            r = [],
            s = async i => {
              let a;
              try {
                a = await Ee.promises.readdir(i, {
                  withFileTypes: !0
                });
              } catch {
                return;
              }
              for (const o of a) {
                const l = rn.join(i, o.name);
                if (!o.isSymbolicLink()) {
                  if (o.isDirectory()) await s(l);else if (o.isFile()) try {
                    const d = await Ee.promises.stat(l);
                    d.mtimeMs >= n && r.push({
                      absPath: l,
                      relPath: rn.relative(e, l).split(rn.sep).join(rn.posix.sep),
                      size: d.size,
                      mtimeMs: d.mtimeMs
                    });
                  } catch {}
                }
              }
            };
          try {
            await s(e);
          } catch (i) {
            this.logService.warn(`TracingService: error collecting recent files from ${e}`, i);
          }
          return r.sort((i, a) => a.mtimeMs - i.mtimeMs), r;
        }
        async _flushAllLogs() {
          this.logService.info("TracingService: flushing all logs"), this.logService.flush();
          for (const t of this.loggerMainService.getRegisteredLoggers()) this.loggerMainService.getLogger(t.resource)?.flush();
          const e = {
            id: "_cursor.flushExtensionHostLogs",
            from: "menu"
          };
          for (const t of this.windowsMainService.getWindows()) t.sendWhenReady("vscode:runAction", Ae.None, e);
          await new Promise(t => setTimeout(t, 100));
        }
        _getDebuggingDataDir() {
          return rn.join(Ff.getPath("userData"), vt.DEBUGGING_DATA_DIR_NAME);
        }
        async _pruneDebuggingData() {
          const e = await sot(this._getDebuggingDataDir(), {
            nowMs: Date.now(),
            sessionStartMs: this._startedAtMs
          });
          e.length > 0 && this.logService.info(`TracingService: pruned ${e.length} debugging data file(s)`);
        }
        async _readProcessMonitorData(e) {
          const t = rn.join(e, vt.PROCESS_MONITOR_DIR_NAME);
          if (!Ee.existsSync(t)) return "";
          const r = (await Ee.promises.readdir(t)).filter(i => i.endsWith(".log")).map(i => ({
              name: i,
              bucket: Number(i.slice(0, -4))
            })).filter(i => Number.isFinite(i.bucket)).sort((i, a) => i.bucket - a.bucket),
            s = [];
          for (const i of r) try {
            const a = await Ee.promises.readFile(rn.join(t, i.name), {
              encoding: "utf8"
            });
            a.length > 0 && s.push(a);
          } catch {
            this.logService.trace("TracingService: skipping unreadable process-monitor shard", i.name);
          }
          return s.join("");
        }
        async captureAndSendDebuggingData(e, t) {
          const n = t.uploadUrl,
            r = n === void 0 || n === "";
          r && this.logService.info("TracingService: no upload URL provided, saving debugging data locally");
          const s = (await import("archiver")).default,
            i = this._getDebuggingDataDir();
          Ee.existsSync(i) || Ee.mkdirSync(i, {
            recursive: !0
          });
          const a = t.captureNewHeapSnapshot === !0 || t.rendererHeapSnapshotFile !== void 0,
            o = t.includeLogs !== !1,
            l = t.includeFeatureFlagsAndExtensionSummary !== !1,
            d = t.featureGatesData !== void 0 || t.extensionsData !== void 0,
            u = t.agentTranscriptsDir !== void 0 && (this._isLegacyPrivacyMode === !1 || t.userInitiated === !0),
            m = a ? t.rendererHeapSnapshotFile ?? rn.join(i, `renderer-${e}-${Date.now()}.heapsnapshot`) : void 0;
          if (m !== void 0 && t.rendererHeapSnapshotFile === void 0 && this._isLegacyPrivacyMode === !1) {
            const ce = L9.getAllWebContents().filter(R => R.getOSProcessId() === e)[0];
            if (ce !== void 0) try {
              this.logService.info("TracingService: taking heap snapshot"), await ce.takeHeapSnapshot(m);
            } catch (R) {
              this.logService.warn("TracingService: failed to take heap snapshot", R);
            }
          }
          const f = Ff.getPath("userData"),
            v = rn.join(f, "User");
          let T,
            S = !1,
            k;
          const y = 2 * 1024 * 1024 * 1024;
          if (t.excludeUserDirectory === !0) S = !0, k = "Excluded by request";else if (this._isLegacyPrivacyMode !== !1 && t.userInitiated !== !0) S = !0, k = "Legacy privacy mode is enabled";else if (Ee.existsSync(v)) {
            this.logService.info("TracingService: checking user directory size");
            try {
              T = await this._getDirectorySize(v);
              const ce = T / (1024 * 1024 * 1024);
              this.logService.info(`TracingService: user directory size is ${ce.toFixed(2)} GB`), T > y && (S = !0, k = `Directory size (${ce.toFixed(2)} GB) exceeds 2 GB limit`, this.logService.info(`TracingService: skipping user directory - ${k}`));
            } catch (ce) {
              S = !0, k = "Error calculating directory size", this.logService.warn("TracingService: error checking user directory size, will skip", ce);
            }
          } else Ee.existsSync(v) || (S = !0, k = "Directory does not exist");
          const b = [];
          let I = !1,
            B;
          if (t.agentTranscriptsDir === void 0) I = !0, B = "Not requested";else if (!u) I = !0, B = "Legacy privacy mode is enabled";else if (!Ee.existsSync(t.agentTranscriptsDir)) I = !0, B = "Directory does not exist";else {
            this.logService.info("TracingService: collecting recent agent transcripts");
            const ce = await this._collectRecentFiles(t.agentTranscriptsDir, vt.RECENT_AGENT_TRANSCRIPTS_WINDOW_MS);
            let R = 0;
            for (const A of ce) {
              if (R + A.size > vt.MAX_AGENT_TRANSCRIPTS_SIZE_BYTES) {
                B = `Truncated at ${vt.MAX_AGENT_TRANSCRIPTS_SIZE_BYTES} byte limit`;
                break;
              }
              R += A.size, b.push({
                absPath: A.absPath,
                relPath: A.relPath
              });
            }
          }
          const x = t.includeProcessDiagnostics === !0,
            X = rn.join(i, `process-diagnostics-${Date.now()}.jsonl`);
          let G = !1,
            z;
          if (!x) z = "Not requested";else {
            this.logService.info("TracingService: collecting process diagnostics history");
            try {
              const ce = await this._readProcessMonitorData(f);
              ce.length === 0 ? z = "No process diagnostics data available" : (await Ee.promises.writeFile(X, ce), G = !0);
            } catch (ce) {
              z = "Error reading process diagnostics data", this.logService.warn("TracingService: failed to collect process diagnostics history", ce);
            }
          }
          const H = rn.join(i, `process-snapshot-${Date.now()}.json`);
          let ue = !1;
          if (t.processSnapshotData !== void 0) {
            this.logService.info("TracingService: writing process snapshot file");
            try {
              await Ee.promises.writeFile(H, t.processSnapshotData), ue = !0;
            } catch (ce) {
              this.logService.warn("TracingService: failed to write process snapshot file", ce);
            }
          }
          const Ce = rn.join(i, `metadata-${Date.now()}.json`),
            pe = this._getCrashReportingTagsByRendererOsPid(e)?.layout,
            Ht = t.isGlassRenderer ?? pe === "glass";
          this.logService.info("TracingService: writing metadata file");
          try {
            await Ee.promises.writeFile(Ce, JSON.stringify({
              debuggerEvent: t.debuggerEvent,
              debuggerScripts: t.debuggerScripts,
              description: t.description,
              heapStatistics: t.rendererHeapStatistics,
              isGlassRenderer: Ht,
              layout: pe,
              requestedData: {
                heapSnapshot: a,
                logs: o,
                featureFlagsAndExtensionSummary: l && d,
                userDirectory: t.excludeUserDirectory !== !0,
                agentTranscripts: t.agentTranscriptsDir !== void 0,
                processDiagnostics: x,
                processSnapshot: t.processSnapshotData !== void 0
              },
              version: this.productService.version,
              workspaceId: this._isLegacyPrivacyMode === !1 ? t.workspaceId : void 0,
              userDirectory: {
                included: !S,
                skipped: S,
                skipReason: k,
                sizeBytes: T
              },
              agentTranscripts: {
                included: b.length > 0,
                skipped: I,
                skipReason: B,
                fileCount: b.length
              },
              processDiagnostics: {
                included: G,
                skipped: !G,
                skipReason: z
              },
              processSnapshot: {
                included: ue
              }
            }, null, 2));
          } catch (ce) {
            this.logService.warn("TracingService: failed to write metadata file", ce);
          }
          const Me = rn.join(i, `feature-gates-${Date.now()}.json`);
          if (l && t.featureGatesData) {
            this.logService.info("TracingService: writing feature gates file");
            try {
              await Ee.promises.writeFile(Me, t.featureGatesData);
            } catch (ce) {
              this.logService.warn("TracingService: failed to write feature gates file", ce);
            }
          }
          const se = rn.join(i, `extensions-summary-${Date.now()}.json`);
          if (l && t.extensionsData) {
            this.logService.info("TracingService: writing extensions summary file");
            try {
              await Ee.promises.writeFile(se, t.extensionsData);
            } catch (ce) {
              this.logService.warn("TracingService: failed to write extensions summary file", ce);
            }
          }
          const K = rn.join(i, `debugging-data-${Date.now()}.zip`);
          o && (await this._flushAllLogs());
          const he = rn.join(f, "logs"),
            de = o ? await _at(he, vt.RECENT_LOGS_WINDOW_MS) : [];
          try {
            this.logService.info("TracingService: creating debugging data zip"), await new Promise((ce, R) => {
              const A = s("zip"),
                M = Ee.createWriteStream(K);
              M.on("close", () => ce()), A.on("error", J => R(J)), A.pipe(M), m !== void 0 && this._isLegacyPrivacyMode === !1 && Ee.existsSync(m) && A.file(m, {
                name: "snapshots/renderer.heapsnapshot"
              });
              for (const J of de) A.directory(J, rn.posix.join("logs", rn.basename(J)));
              !S && Ee.existsSync(v) && A.directory(v, "user");
              for (const J of b) A.file(J.absPath, {
                name: rn.posix.join("agent-transcripts", J.relPath)
              });
              Ee.existsSync(Ce) && A.file(Ce, {
                name: "metadata.json"
              }), Ee.existsSync(Me) && A.file(Me, {
                name: "feature-gates.json"
              }), Ee.existsSync(se) && A.file(se, {
                name: "extensions-summary.json"
              }), G && Ee.existsSync(X) && A.file(X, {
                name: "process-diagnostics/process-history.jsonl"
              }), ue && Ee.existsSync(H) && A.file(H, {
                name: "process-diagnostics/process-snapshot.json"
              }), A.finalize();
            });
          } catch (ce) {
            this.logService.warn("TracingService: failed to create debugging data zip", ce);
          }
          let ve = !1;
          if (!r) try {
            this.logService.info("TracingService: uploading debugging data");
            const ce = Ee.createReadStream(K),
              R = await Wf(n, {
                method: "PUT",
                body: ce,
                headers: {
                  "Content-Length": Ee.statSync(K).size.toString()
                }
              });
            R.ok ? (this.logService.info("TracingService: successfully uploaded debugging data"), ve = !0) : this.logService.warn(`TracingService: upload failed with status ${R.status}`);
          } catch (ce) {
            this.logService.warn("TracingService: failed to upload debugging data", ce);
          }
          if (m !== void 0 && Ee.existsSync(m) && (await Ee.promises.unlink(m)), Ee.existsSync(Ce) && (await Ee.promises.unlink(Ce)), Ee.existsSync(Me) && (await Ee.promises.unlink(Me)), Ee.existsSync(se) && (await Ee.promises.unlink(se)), Ee.existsSync(X) && (await Ee.promises.unlink(X)), Ee.existsSync(H) && (await Ee.promises.unlink(H)), this._debuggingDataPruner.schedule(), ve) {
            Ee.existsSync(K) && (await Ee.promises.unlink(K));
            return;
          } else return this.logService.info(`TracingService: debugging data saved locally at ${K}`), K;
        }
        _isEgressPolicyPending() {
          return this._isLegacyPrivacyMode === null || this._privateInferenceLockdown === void 0;
        }
        async incrementMainMetric(e, t) {
          if (!qtt(e, t)) {
            this.logService.warn("TracingService: dropped a main-process metric whose name or tags are not listed in MainMetricStat");
            return;
          }
          this._uploadMainMetric(e, t);
        }
        _uploadMainMetric(e, t, n = 1) {
          if (this._isEgressPolicyPending()) {
            this._mainMetricUploadBuffer.length < vt.MAX_STARTUP_BUFFER_SIZE && this._mainMetricUploadBuffer.push({
              kind: "increment",
              stat: e,
              tags: t,
              value: n
            });
            return;
          }
          this._mainMetricsUploader.uploadIncrement(e, t, n);
        }
        async distributionMainMetric(e, t, n) {
          if (!Ktt(e, t, n)) {
            this.logService.warn("TracingService: dropped a main-process distribution whose name, value or tags are not listed in MainDistributionStat");
            return;
          }
          if (this._isEgressPolicyPending()) {
            this._mainMetricUploadBuffer.length < vt.MAX_STARTUP_BUFFER_SIZE && this._mainMetricUploadBuffer.push({
              kind: "distribution",
              stat: e,
              tags: n,
              value: t
            });
            return;
          }
          this._mainMetricsUploader.uploadDistribution(e, n, t);
        }
        _flushMainMetricUploadBuffer() {
          if (this._mainMetricUploadBuffer.length === 0) return;
          this.logService.debug(`TracingService: flushing main metric upload buffer with ${this._mainMetricUploadBuffer.length} items`);
          const e = this._mainMetricUploadBuffer.splice(0);
          for (const t of e) t.kind === "distribution" ? this._mainMetricsUploader.uploadDistribution(t.stat, t.tags, t.value) : this._mainMetricsUploader.uploadIncrement(t.stat, t.tags, t.value);
        }
        _claimCrashMetricDedupeKey(e) {
          if (e === void 0) return !0;
          const t = Date.now(),
            n = this._crashMetricDedupeKeys.peek(e);
          return n !== void 0 && t - n < vt.CRASH_METRIC_DEDUPE_TTL_MS ? !1 : (this._crashMetricDedupeKeys.set(e, t), !0);
        }
        getIsWatchingForCrashes() {
          return Promise.resolve(this._watchedRenderers.size > 0);
        }
        async sendEnvelope(e, t) {
          if (this._isEgressPolicyPending()) {
            this._buffer.length < vt.MAX_STARTUP_BUFFER_SIZE && this._buffer.push([e, t]);
            return;
          }
          return e === "main" ? this._handleEnvelopeMain(t) : this._handleEnvelopeNotMain(e, t);
        }
        async sendScopeUpdate(e, t) {
          if (e === "main") {
            this.logService.warn("TracingService: unexpected scope update from main");
            return;
          }
          const n = fs();
          t.breadcrumbs !== void 0 && t.breadcrumbs.forEach(r => n?.addBreadcrumb(Tat(r, e)));
        }
        async setClientTracingConfig(e) {
          this._clientTracingConfig = {
            globalSampleRate: Math.min(1, Math.max(0, e.globalSampleRate)),
            loggerSampleRate: Math.min(1, Math.max(0, e.loggerSampleRate)),
            minidumpSampleRate: Math.min(1, Math.max(0, e.minidumpSampleRate)),
            errorRateLimit: Math.max(0, e.errorRateLimit),
            performanceUnitRateLimit: Math.max(0, e.performanceUnitRateLimit),
            profilesSampleRate: Math.min(1, Math.max(0, e.profilesSampleRate)),
            jsonStringifySampleRate: Math.min(1, Math.max(0, e.jsonStringifySampleRate))
          }, this.logService.debug(`TracingService: set client tracing config to ${JSON.stringify(this._clientTracingConfig)}`), this._fireProcessConfigUpdate();
        }
        async setSessionReplayConfig(e) {
          this._replayConfig = {
            replaysSessionSampleRate: Math.min(1, Math.max(0, e.replaysSessionSampleRate))
          }, this._isInternalUser = e.isInternalUser ?? !1, this.logService.debug(`TracingService: set session replay config to ${JSON.stringify(this._replayConfig)}, isInternalUser=${this._isInternalUser}`), this._fireProcessConfigUpdate();
        }
        async setDebuggingDataUploadUrl(e) {
          if (e === "") {
            this._automaticUploadGate.clearUploadUrl();
            return;
          }
          const t = wE(e, "setDebuggingDataUploadUrl", this.logService);
          if (!t) return;
          const n = this._automaticUploadGate.setUploadUrl(t, Date.now());
          n === "noLifetime" ? this.logService.warn("TracingService: rejected debugging data upload URL from setDebuggingDataUploadUrl because it has no presigned lifetime") : n === "privacyModeNotKnownOff" && this.logService.info("TracingService: ignored debugging data upload URL because privacy mode is on or not yet known");
        }
        async setIsPrivacyModeEnabled(e) {
          this._automaticUploadGate.setPrivacyModeEnabled(e);
        }
        async setIsLegacyPrivacyMode(e) {
          const t = this._isLegacyPrivacyMode;
          this._isLegacyPrivacyMode = e, this._automaticUploadGate.setLegacyPrivacyMode(e), this._releaseHeldEgressIfPolicyKnown(), t !== this._isLegacyPrivacyMode && (this.logService.debug(`TracingService: set is legacy privacy mode to ${e}`), this._fireProcessConfigUpdate());
        }
        async setPrivateInferenceLockdown(e) {
          const t = this._privateInferenceLockdown;
          this._privateInferenceLockdown = e, e === "enabled" && (this._buffer = [], this._mainMetricUploadBuffer.length = 0), this._releaseHeldEgressIfPolicyKnown(), t !== e && (this.logService.info(`TracingService: private inference lockdown ${e}`), this._fireProcessConfigUpdate());
        }
        _releaseHeldEgressIfPolicyKnown() {
          if (!this._isEgressPolicyPending()) {
            if (this._buffer.length > 0) {
              this.logService.debug(`TracingService: flushing buffer with ${this._buffer.length} items`);
              const e = this._buffer;
              this._buffer = [], e.forEach(([t, n]) => this.sendEnvelope(t, n));
            }
            this._flushMainMetricUploadBuffer();
          }
        }
        async getIsLegacyPrivacyMode() {
          return this._isLegacyPrivacyMode;
        }
        async setUser(e, t) {
          const n = this._userEmail,
            r = this._userId;
          this._userEmail = e, this._userId = t, this._userEmail !== null || this._userId !== null ? fs().setUser({
            email: this._userEmail ?? void 0,
            id: this._userId ?? void 0
          }) : fs().setUser(null), fs().setTag("synthetic_session", tot(this._userEmail) ? "true" : "false"), (n !== this._userEmail || r !== this._userId) && this.logService.debug(`TracingService: set user to ${JSON.stringify(fs()?.getUser())}`);
        }
        async toggleWatchForCrashes() {
          return this._watchedRenderers.size > 0 ? (this._unwatchRendererProcesses(), !1) : (this._watchRendererProcesses(), !0);
        }
        _fireProcessConfigUpdate() {
          const e = this._privateInferenceLockdown !== "disabled",
            t = {
              enabled: this._isLegacyPrivacyMode !== !0 ? this._clientTracingConfig.globalSampleRate > 0 : !1,
              allowCrashReportsWhenDisabled: this._isLegacyPrivacyMode === !0 && !e,
              loggerSampleRate: this._isLegacyPrivacyMode !== !0 ? this._clientTracingConfig.loggerSampleRate : 0,
              profilesSampleRate: this._isLegacyPrivacyMode !== !0 ? this._clientTracingConfig.profilesSampleRate : 0,
              jsonStringifySampleRate: this._isLegacyPrivacyMode !== !0 ? this._clientTracingConfig.jsonStringifySampleRate : 0,
              replaysSessionSampleRate: this._isLegacyPrivacyMode !== !0 ? this._replayConfig.replaysSessionSampleRate : 0,
              isInternalUser: this._isInternalUser
            };
          this._processConfigUpdateEvent.fire(t), this.logService.debug(`TracingService: fired process config update ${JSON.stringify(t)}`);
        }
        async _initializeTransport() {
          if (this._transport !== null) return;
          const e = Kn()?.getDsn();
          if (e === void 0) {
            this.logService.warn("TracingService: no dsn found");
            return;
          }
          const t = On().sentry.makeElectronOfflineTransport;
          if (t === void 0 || typeof t != "function") {
            this.logService.warn("TracingService: transport constructor is not available");
            return;
          }
          this._transport = t()({
            bufferSize: vt.MAX_TRANSPORT_BUFFER_SIZE,
            url: NB(e, Kn()?.getOptions().tunnel, Kn()?.getSdkMetadata()?.sdk),
            recordDroppedEvent: (n, r) => {
              this.logService.debug(`TracingService: dropped ${r} event due to ${n}`);
            }
          }), this.logService.debug("TracingService: created transport");
        }
        _handleEnvelopeNotMain(e, t) {
          const n = _G(t);
          if (n === void 0) {
            const a = t[1].map(l => l[0]?.type);
            if (a.includes("replay_event") || a.includes("replay_recording")) {
              this._sendReplayEnvelope(t);
              return;
            }
            this.logService.warn("TracingService: dropping unsupported envelope");
            return;
          }
          const [r, s, i] = n;
          delete r.environment, delete r.sdk?.name, delete r.sdk?.version, delete r.sdk?.packages, r.tags = {
            ...r.tags,
            "event.process": e
          }, r.event_id !== void 0 && i !== void 0 && this._eventIdToProfile.set(r.event_id, i), Ar()?.captureEvent(r, {
            attachments: s
          });
        }
        _handleEnvelopeMain(e) {
          const t = _G(e);
          if (t === void 0) {
            if (this._isLegacyPrivacyMode === !0 || this._privateInferenceLockdown !== "disabled") {
              this.logService.debug("TracingService: dropping non-event envelope due to privacy policy");
              return;
            }
            return this._internalSendEnvelope(e);
          }
          const [n, r] = t,
            s = n.tags?.["event.process"],
            i = s === "main" || s === "renderer" || s === "browser",
            a = this._lookupRendererTagsForFatalEvent(n);
          a !== void 0 && (n.tags = {
            ...n.tags,
            ...a
          });
          const o = s === "renderer" ? this._extractRendererCrashPid(n) ?? this._parseOomRendererPidTag(n) : void 0,
            l = s === "browser" ? "main" : String(s);
          if (n.level === "fatal" && i) {
            const v = o !== void 0 ? `${o}:application.crash` : void 0;
            this._claimCrashMetricDedupeKey(v) && this._uploadMainMetric("application.crash", {
              "crash.process": l,
              ...(a ?? {})
            });
          }
          const d = n.contexts?.electron?.["crashpad.v8-oom-location"],
            u = Jat(r),
            m = Kat({
              exitReason: n.tags?.["exit.reason"],
              v8OomLocation: d,
              windowsSystemCommitRemainingBytes: u
            });
          if (n.level === "fatal" && i && m !== void 0) {
            const v = o !== void 0 ? `${o}:application.oom` : void 0;
            this._claimCrashMetricDedupeKey(v) && this._uploadMainMetric("application.oom", {
              "crash.process": l,
              "crash.type": m.crashType,
              ...(m.source === "windows_commit_exhaustion" ? {
                "oom.source": m.source
              } : {}),
              ...(a ?? {})
            });
          }
          if (this._isLegacyPrivacyMode === !0 && n.tags?.["event.process"] !== "unknown" && this._writeSentryEventToMirror(n), this._shouldDropEvent(n, r)) return;
          const f = n.tags?.["event.process"];
          if ((f === void 0 || f === "browser") && (n.tags = {
            ...n.tags,
            "event.process": "main"
          }), n.event_id !== void 0) {
            const v = this._eventIdToProfile.get(n.event_id);
            v !== void 0 && (this._eventIdToProfile.remove(n.event_id), e = DBe(e, [{
              type: "profile"
            }, v]));
          }
          this._internalSendEnvelope(e);
        }
        _writeSentryEventToMirror(e) {
          try {
            if (this._sentryMirrorLogger === void 0) {
              const t = De(this.environmentService.logsHome, "cursor-sentry-events.log");
              this._sentryMirrorLogger = this._register(this.loggerMainService.createLogger(t, {
                id: "cursorSentryEvents",
                name: "Cursor Sentry Events"
              }));
            }
            this._sentryMirrorLogger.info(JSON.stringify(e));
          } catch (t) {
            this.logService.debug("TracingService: failed to mirror Sentry event locally", t);
          }
        }
        _shouldDropEvent(e, t) {
          if (this._privateInferenceLockdown !== "disabled" || e.tags?.["event.process"] === "unknown" || wat(e, this._crashMetricDedupeKeys, vt.CRASH_METRIC_DEDUPE_TTL_MS, Date.now())) return !0;
          e.contexts?.electron?.["crashpad.exiting"] && (e.level = "error");
          const n = e.tags?.force_upload === "forced";
          if (this._isLegacyPrivacyMode === !0 && !n && e.level !== "fatal") return !0;
          if (e.exception?.values !== void 0) {
            for (const r of e.exception.values) if (this._shouldDropException(r)) return !0;
          }
          for (const r of t) if (this._shouldDropAttachment(r)) return !0;
          return this._shouldDropEventBasedOnRateLimit(e);
        }
        _shouldDropException(e) {
          return !1;
        }
        _shouldDropAttachment(e) {
          return e.attachmentType === "event.minidump" ? Math.random() >= this._clientTracingConfig.minidumpSampleRate : !1;
        }
        _shouldDropEventBasedOnRateLimit(e) {
          const t = this._clientTracingConfig.errorRateLimit,
            n = this._clientTracingConfig.performanceUnitRateLimit;
          return e.type === "transaction" ? this._rateLimiter.increment("performanceUnit", 1) > n : this._rateLimiter.increment("error", 1) > t;
        }
        _internalSendEnvelope(e) {
          if (this._privateInferenceLockdown !== "disabled") return;
          const t = this._clientTracingConfig.globalSampleRate;
          if (t <= 0 || t < 1 && Math.random() >= t) {
            this.logService.debug("TracingService: dropping envelope due to global sample rate");
            return;
          }
          this._transport?.send(e).then(n => {
            const r = n.statusCode ?? 0;
            r !== 200 && !this._failedStatusCodes.includes(r) && (this._failedStatusCodes.push(r), this.logService.info("TracingService: failed to send envelope", n.statusCode, n.headers));
          });
        }
        async _sendReplayEnvelope(e) {
          if (this._isLegacyPrivacyMode === !0 || this._privateInferenceLockdown !== "disabled" || !this._isInternalUser || this._replayConfig.replaysSessionSampleRate <= 0) return;
          const t = Kn(),
            n = t?.getDsn(),
            r = t?.getOptions(),
            s = t?.getSdkMetadata()?.sdk;
          if (!n || !r) return;
          if (this._userEmail !== null || this._userId !== null) {
            const l = e[1];
            for (const d of l) {
              const [u, m] = d;
              if (u.type === "replay_event" && typeof m == "object" && m !== null) {
                m.user = {
                  ...m.user,
                  email: this._userEmail ?? void 0,
                  id: this._userId ?? void 0
                };
                break;
              }
            }
          }
          const i = NB(n, r.tunnel, s),
            a = OBe(e),
            o = typeof a == "string" ? a : Buffer.from(a);
          try {
            const l = await Wf(i, {
              method: "POST",
              body: o,
              headers: {
                "content-type": "application/x-sentry-envelope"
              }
            });
            l.ok || this.logService.info("TracingService: failed to send replay envelope", l.status, l.statusText);
          } catch (l) {
            this.logService.info("TracingService: error sending replay envelope", l);
          }
        }
        _toDebuggingDataGoLink(e, t) {
          const n = wE(e, t, this.logService);
          if (n) return `http://go/debugdata${n.pathname}`;
        }
        _tryClaimAutomaticCapture() {
          const e = Date.now();
          return this._automaticUploadGate.uploadUrl(e) === null || this._lastAutomaticCaptureMs !== void 0 && e - this._lastAutomaticCaptureMs < vt.AUTOMATIC_CAPTURE_COOLDOWN_MS ? !1 : (this._lastAutomaticCaptureMs = e, !0);
        }
        async _captureDebuggingDataAndEmitOomJsStackEvent(e, t, n, r) {
          const s = this._getCrashReportingTagsForOomWebContents(n);
          let i;
          try {
            const a = await this.captureAndSendDebuggingData(n.rendererOsPid, r);
            if (a !== void 0) {
              const o = this._automaticUploadGate.uploadUrl(Date.now());
              o !== null && (await this.uploadDebuggingData({
                localFilePath: a,
                uploadUrl: o
              })) ? i = this._toDebuggingDataGoLink(o, "oomJsStackEvent") : this.logService.info("TracingService: discarding OOM debugging data whose upload failed"), await Ee.promises.rm(a, {
                force: !0
              });
            }
          } catch (a) {
            this.logService.warn("TracingService: failed to capture debugging data for OOM event", a);
          }
          this._emitOomJsStackEvent(e, t, n, i, s);
        }
        _emitOomJsStackEvent(e, t, n, r, s) {
          const i = n.rendererOsPid;
          try {
            const a = e.callFrames ?? [];
            if (a.length === 0) return;
            const o = new Map();
            for (const k of t) k.scriptId && k.url && o.set(k.scriptId, k.url);
            const l = k => k.replace(/^vscode-file:\/\/vscode-app/, ""),
              d = new Set(),
              u = [];
            for (let k = a.length - 1; k >= 0; k--) {
              const y = a[k],
                b = y.location?.scriptId ? o.get(y.location.scriptId) : void 0,
                I = y.url || b || "<unknown>",
                B = l(I);
              d.add(B), u.push({
                filename: B,
                function: y.functionName || "(anonymous)",
                lineno: (y.location?.lineNumber ?? 0) + 1,
                colno: (y.location?.columnNumber ?? 0) + 1,
                in_app: !B.includes("node_modules")
              });
            }
            const m = [],
              f = Ff.getAppPath();
            for (const k of d) {
              const y = k.startsWith("/") ? k : rn.join(f, k),
                b = this._readDebugIdFromFile(y);
              b && m.push({
                type: "sourcemap",
                code_file: k,
                debug_id: b
              });
            }
            const v = s ?? this._getCrashReportingTagsForOomWebContents(n),
              T = {
                level: "fatal",
                exception: {
                  values: [{
                    type: "RendererOOM",
                    value: `Renderer process (pid ${i}) ran out of memory`,
                    stacktrace: {
                      frames: u
                    }
                  }]
                },
                tags: {
                  "event.process": "renderer",
                  "oom.source": "cdp_crash_watcher",
                  "oom.renderer_pid": String(i),
                  ...(r ? {
                    "oom.debug_data_url": r
                  } : {}),
                  ...(v ?? {})
                },
                ...(m.length > 0 ? {
                  debug_meta: {
                    images: m
                  }
                } : {})
              };
            Ar()?.captureEvent(T), this.logService.info(`TracingService: emitted OOM JS stack event with ${u.length} frames for renderer pid ${i}`);
            const S = `${i}:application.oom`;
            this._claimCrashMetricDedupeKey(S) && this._uploadMainMetric("application.oom", {
              "crash.process": "renderer",
              "crash.type": "v8",
              ...(v ?? {})
            });
          } catch (a) {
            this.logService.warn("TracingService: failed to emit OOM JS stack event", a);
          }
        }
        _readDebugIdFromFile(e) {
          try {
            const t = Ee.openSync(e, "r");
            try {
              const n = Ee.fstatSync(t),
                r = Math.min(n.size, 500),
                s = Buffer.alloc(r);
              return Ee.readSync(t, s, 0, r, n.size - r), s.toString("utf-8").match(/\/\/# debugId=([0-9a-f-]+)/i)?.[1];
            } finally {
              Ee.closeSync(t);
            }
          } catch {
            return;
          }
        }
        async _watchRendererProcess(e) {
          const t = L9.fromId(e);
          if (t === void 0 || t.getType() !== "window") return;
          const n = t.debugger;
          if (n.isAttached()) return;
          const r = [];
          this._watchedRenderers.set(t.id, r), this.logService.debug(`TracingService: watching renderer process ${e}`);
          const s = t.getOSProcessId(),
            i = rn.join(vot(), `renderer-${s}-${Date.now()}.heapsnapshot`),
            a = [],
            o = m => {
              if (m.reason !== "OOM") {
                this.logService.debug("TracingService: ignoring non-OOM debugger pause", m), t.isDevToolsOpened() || n.sendCommand("Debugger.resume").catch(() => {});
                return;
              }
              if (this.logService.info("TracingService: paused renderer before crash"), !this._tryClaimAutomaticCapture()) {
                const S = {
                  webContentsId: t.id,
                  rendererOsPid: s
                };
                this._emitOomJsStackEvent(m, a, S, void 0, this._getCrashReportingTagsForOomWebContents(S)), t.isDevToolsOpened() || n.sendCommand("Debugger.resume").catch(() => {});
                return;
              }
              this.logService.info("TracingService: taking heap snapshot");
              const f = 3e4,
                v = n.sendCommand("HeapProfiler.takeHeapSnapshot"),
                T = new Promise((S, k) => setTimeout(() => k(new Error(`HeapProfiler.takeHeapSnapshot timed out after ${f}ms`)), f));
              Promise.race([v, T]).then(() => {
                this.logService.info("TracingService: heap snapshot succeeded");
              }).catch(S => {
                this.logService.warn("TracingService: heap snapshot failed", S);
              }).finally(() => {
                t.isDevToolsOpened() || n.sendCommand("Debugger.resume").catch(() => {}), setTimeout(() => {
                  this._captureDebuggingDataAndEmitOomJsStackEvent(m, a, {
                    webContentsId: t.id,
                    rendererOsPid: s
                  }, {
                    debuggerEvent: m,
                    debuggerScripts: a,
                    rendererHeapSnapshotFile: i
                  }).catch(() => {});
                }, 1e3);
              });
            },
            l = m => {
              a.push({
                scriptId: m?.scriptId,
                url: m?.url
              });
            },
            d = m => {
              Ee.appendFileSync(i, m.chunk);
            };
          n.attach(), r.push({
            dispose: () => n.detach()
          }), this.logService.debug(`TracingService: attached to renderer process ${e}`);
          const u = (m, f, v) => {
            switch (f) {
              case "Debugger.paused":
                o(v);
                break;
              case "Debugger.scriptParsed":
                l(v);
                break;
              case "HeapProfiler.addHeapSnapshotChunk":
                d(v);
                break;
            }
          };
          n.on("message", u), r.push({
            dispose: () => n.removeListener("message", u)
          }), await n.sendCommand("Debugger.enable"), await n.sendCommand("Debugger.setPauseOnExceptions", {
            state: "none"
          }), r.push({
            dispose: () => n.sendCommand("Debugger.disable").catch(() => {})
          }), this.logService.debug(`TracingService: enabled debugger for renderer process ${e}`);
        }
        async _unwatchRendererProcess(e) {
          const t = this._watchedRenderers.get(e);
          if (t !== void 0) {
            for (; t.length > 0;) t.pop()?.dispose();
            this._watchedRenderers.delete(e), this.logService.debug(`TracingService: unwatching renderer process ${e}`);
          }
        }
        _watchRendererProcesses() {
          this._watcherDisposables.add(this.windowsMainService.onDidChangeWindowsCount(() => {
            const e = new Set(this.windowsMainService.getWindows().map(t => t.id));
            for (const t of [...this._watchedRenderers.keys()]) e.has(t) || this._unwatchRendererProcess(t).catch(() => {});
            for (const t of e) this._watchedRenderers.has(t) || this._watchRendererProcess(t).catch(() => {});
          })), this.windowsMainService.getWindows().forEach(e => {
            this._watchRendererProcess(e.id).catch(() => {});
          });
        }
        _unwatchRendererProcesses() {
          this._watcherDisposables.clear();
          for (const e of [...this._watchedRenderers.keys()]) this._unwatchRendererProcess(e).catch(() => {});
        }
        async uploadDebuggingData({
          localFilePath: e,
          uploadUrl: t
        }) {
          try {
            const n = Aat(e, this._getDebuggingDataDir(), this.logService);
            if (!n) return !1;
            const r = wE(t, "uploadDebuggingData", this.logService);
            if (!r) return !1;
            this.logService.info("TracingService: uploading previously saved debugging data");
            const s = Ee.statSync(n).size,
              i = Ee.createReadStream(n),
              a = await Wf(r.toString(), {
                method: "PUT",
                body: i,
                headers: {
                  "Content-Length": s.toString()
                }
              });
            return a.ok ? (this.logService.info("TracingService: successfully uploaded debugging data"), !0) : (this.logService.warn(`TracingService: upload failed with status ${a.status}`), !1);
          } catch (n) {
            return this.logService.warn("TracingService: failed to upload debugging data", n), !1;
          }
        }
        async uploadEmergencyProfile(e, t) {
          if (!this._automaticUploadGate.allowsAutomaticDebuggingData()) return this.logService.info("TracingService: not uploading emergency profile because privacy mode is on or not yet known"), !1;
          try {
            const n = wE(t, "uploadEmergencyProfile", this.logService);
            if (!n) return !1;
            const r = Ee.realpathSync(rn.join(Ff.getPath("userData"), "emergency-profiles")),
              s = Ee.realpathSync(e),
              i = rn.relative(r, s);
            if (i === "" || i.startsWith("..") || rn.isAbsolute(i)) return this.logService.warn("TracingService: rejected emergency profile upload outside the trusted emergency-profiles directory"), !1;
            if (!Ee.statSync(s).isFile()) return this.logService.warn("TracingService: rejected emergency profile upload because the resolved path is not a file"), !1;
            const a = Ee.statSync(s),
              o = Ee.createReadStream(s),
              l = await Wf(n.toString(), {
                method: "PUT",
                body: o,
                headers: {
                  "Content-Length": a.size.toString()
                }
              });
            return l.ok ? (this.logService.info(`TracingService: successfully uploaded emergency profile ${s}`), await Ee.promises.unlink(s).catch(d => this.logService.warn("TracingService: failed to delete uploaded emergency profile", d)), !0) : (this.logService.warn(`TracingService: emergency profile upload failed with status ${l.status}`), !1);
          } catch (n) {
            return this.logService.warn("TracingService: failed to upload emergency profile", n), !1;
          }
        }
        async registerRendererTagsForCrashReporting(e, t) {
          if (Object.keys(t).length === 0) return;
          const n = t["user.is_dev"];
          (n === "true" || n === "false") && (this._lastRegisteredUserIsDev = n);
          const s = this.windowsMainService.getWindowById(e)?.webContents,
            i = s !== void 0 ? s.getOSProcessId() : void 0;
          this._rendererCrashTagStore.register(e, t, i);
        }
        async unregisterRendererTagsForCrashReporting(e, t) {
          this._rendererCrashTagStore.unregister(e, t);
        }
        _getCrashReportingTagsByWorkbenchWindowId(e) {
          return this._rendererCrashTagStore.getTagsForWorkbenchWindow(e);
        }
        _getCrashReportingTagsByRendererOsPid(e) {
          return this._rendererCrashTagStore.getTagsForRendererOsPid(e);
        }
        _getCrashReportingTagsByWebContentsId(e) {
          const t = L9.fromId(e);
          if (t !== void 0) {
            const n = this.windowsMainService.getWindowByWebContents(t);
            if (n !== void 0) {
              const s = this._getCrashReportingTagsByWorkbenchWindowId(n.id);
              if (s !== void 0) return s;
            }
            const r = this._getCrashReportingTagsByRendererOsPid(t.getOSProcessId());
            if (r !== void 0) return r;
          }
          return this._getCrashReportingTagsByWorkbenchWindowId(e);
        }
        _getCrashReportingTagsForOomWebContents(e) {
          return this._getCrashReportingTagsByWebContentsId(e.webContentsId) ?? this._getCrashReportingTagsByRendererOsPid(e.rendererOsPid);
        }
        _lookupRendererTagsForFatalEvent(e) {
          if (e.level !== "fatal" || e.tags?.["event.process"] !== "renderer") return;
          const t = this._extractRendererCrashPid(e);
          if (t !== void 0) return this._getCrashReportingTagsByRendererOsPid(t);
        }
        _extractRendererCrashPid(e) {
          return Rat(e.contexts?.electron);
        }
        _parseOomRendererPidTag(e) {
          const t = e.tags?.["oom.renderer_pid"];
          if (t === void 0) return;
          const n = typeof t == "string" ? parseInt(t, 10) : Number(t);
          return Number.isFinite(n) && n > 0 ? n : void 0;
        }
        shutdownHasBegun() {
          this._shutdownHasBegun = !0, _ot.addExtraParameter("exiting", "true");
        }
      }