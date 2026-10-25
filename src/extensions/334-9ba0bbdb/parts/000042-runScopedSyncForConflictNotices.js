async runScopedSyncForConflictNotices(e, t, i) {
        if ("lazy" === this.syncConfig.mountPolicy && this.shouldJoinLazySelfOpen(e)) {
          if ("absent" === (await this.prepareExplicitSelfSync(e, "explicit_sync", {
            openEmpty: !0
          }))) return {
            kind: "absent"
          };
        }
        const s = await this.sessionAfterOpen(e);
        if (this.isMountSyncDenied(e)) return {
          kind: "denied"
        };
        if (void 0 === s) return {
          kind: "absent"
        };
        const n = await s.syncPaths(t, {
          passiveWaitTimeoutMs: i ?? this.syncConfig.writeBarrierTimeoutMs
        });
        return void 0 === n ? this.conflictNoticeSkipIsDenied(e, s) ? {
          kind: "denied"
        } : {
          kind: "passive"
        } : {
          kind: "summary",
          summary: n
        };
      }
      resolveRelPathWithinMount(e, t, i) {
        const s = void 0 !== i && i.length > 0 ? i : [void 0],
          n = this.storeMountRoots();
        for (const i of s) {
          const s = (0, gr.o1)(t, i),
            r = gl(s, n);
          if (void 0 === r || r.mountKey !== e) continue;
          const o = f.relative(r.filesDir, s);
          if (0 === o.length || o.startsWith("..") || f.isAbsolute(o)) return;
          try {
            return v(o);
          } catch {
            return;
          }
        }
      }
      writeBarrierTimeoutMs() {
        return this.syncConfig.writeBarrierTimeoutMs;
      }
      mountPolicy() {
        return this.syncConfig.mountPolicy;
      }
      recordMountRequested(e, t) {
        "write_detected" === t && this.dirtyMounts.add(e), "resume" === t && this.admittedResumeStores.add(e);
        try {
          this.syncMetrics?.emitter.recordMountRequested?.({
            agentId: e,
            reason: t,
            policy: this.syncConfig.mountPolicy
          });
        } catch {}
      }
      hasSelfMount(e) {
        const t = this.mountMetadata.get(e)?.mountKind;
        if (void 0 !== t) return "self" === t;
        const i = this.sessions?.get(e);
        return void 0 !== i && !i.isClosed();
      }
      hasAdmittedResume(e) {
        return this.admittedResumeStores.has(e);
      }
      hasNonSelfMount(e) {
        const t = this.mountMetadata.get(e)?.mountKind;
        return void 0 !== t && "self" !== t;
      }
      localStoreIndexIsPopulated(e) {
        try {
          return u.statSync((0, bt.mD)(this.pathParts(e))).size > 0;
        } catch {
          return !1;
        }
      }
      noteDeferredLocalStore(e, t) {
        this.hasSelfMount(e) || this.hasNonSelfMount(e) || this.deferredLocalStores.has(e) || this.deferredLocalStores.set(e, t);
      }
      forgetDeferredLocalStore(e) {
        this.deferredLocalStores.delete(e);
      }
      async prepareExplicitSelfSync(e, t, i) {
        if ("lazy" !== this.syncConfig.mountPolicy) return "proceed";
        if (this.hasNonSelfMount(e)) return "absent";
        if (!this.hasSelfMount(e)) {
          if (!0 !== i?.openEmpty && !this.localFilesDirHasEntries(e) && !this.lazyEmptyDirShouldOpen(e)) return "absent";
          this.recordMountRequested(e, t);
        }
        const s = await this.ensureMountedSelfAwaited(e);
        return "mounted" === s.outcome || "already-present" === s.outcome ? (this.forgetDeferredLocalStore(e), this.lazySelfOpens.delete(e), "proceed") : "absent";
      }
      localFilesDirHasEntries(e) {
        try {
          return u.readdirSync((0, bt.f$)(this.pathParts(e))).length > 0;
        } catch {
          return !1;
        }
      }
      lazyEmptyDirShouldOpen(e) {
        return !(!this.admittedResumeStores.has(e) && !this.lazySelfOpens.has(e)) || "mount" === Ps({
          agentId: e,
          policy: "lazy",
          reason: "explicit_sync",
          indexPopulated: this.localStoreIndexIsPopulated(e)
        }).action;
      }
      requestDeferredSelfMount(e, t) {
        return this.beginLazySelfOpen(e, t);
      }
      openAdmittedLazySelf(e, t) {
        return this.hasNonSelfMount(e) ? Promise.resolve() : this.hasSelfMount(e) ? (this.deferredLocalStores.delete(e), this.lazySelfOpens.delete(e), Promise.resolve()) : this.startLazySelfOpen(e, t);
      }
      beginLazySelfOpen(e, t) {
        if (this.hasNonSelfMount(e)) return Promise.resolve();
        if (this.hasSelfMount(e)) return this.deferredLocalStores.delete(e), this.lazySelfOpens.delete(e), Promise.resolve();
        const i = this.lazySelfOpenSettled.get(e);
        return void 0 !== i ? i : this.deferredLocalStores.has(e) ? this.startLazySelfOpen(e, t) : Promise.resolve();
      }
      startLazySelfOpen(e, t) {
        const i = this.lazySelfOpenSettled.get(e);
        if (void 0 !== i) return i;
        this.lazySelfOpens.add(e), this.recordMountRequested(e, t);
        const s = this.ensureMountedSelf(e).then(i => {
          this.lazySelfOpens.delete(e), this.hasSelfMount(e) || "mounted" === i.outcome || "already-present" === i.outcome ? this.deferredLocalStores.delete(e) : this.deferredLocalStores.has(e) || this.deferredLocalStores.set(e, t);
        }).finally(() => {
          this.lazySelfOpenSettled.delete(e);
        });
        return this.lazySelfOpenSettled.set(e, s), s;
      }
      mountDeferredStoreForWrite(e) {
        this.beginLazySelfOpen(e, "write_detected");
      }
      mountDeferredLocalStoresWithFiles() {
        if ("lazy" === this.syncConfig.mountPolicy) for (const [e, t] of [...this.deferredLocalStores.entries()]) {
          const i = this.localFilesDirHasEntries(e);
          (i || this.lazyEmptyDirShouldOpen(e)) && this.beginLazySelfOpen(e, i ? "write_detected" : t);
        }
      }
      mountDeferredLocalStoresNow() {
        const e = [...this.deferredLocalStores.entries()];
        for (const [t, i] of e) this.hasSelfMount(t) || this.hasNonSelfMount(t) ? this.deferredLocalStores.delete(t) : this.startLazySelfOpen(t, i);
      }
      recordWriteBarrier(e) {
        try {
          this.syncMetrics?.emitter.recordWriteBarrier?.({
            agentId: this.windowId,
            durationMs: e.durationMs,
            outcome: e.outcome
          });
        } catch {}
      }
      async dispose() {
        if (!this.disposed) {
          this.disposed = !0, this.deferredLocalStores.clear(), this.lazySelfOpens.clear(), this.lazySelfOpenSettled.clear(), this.admittedResumeStores.clear(), this.resolvedStoreIds.clear(), this.resolvedStoreIdWriters.clear(), this.resolvedStoreIdListeners.clear(), (0, br.Nh)(this);
          for (const e of this.disposables.splice(0)) try {
            e.dispose();
          } catch {}
          for (const e of [...this.mountMetadata.keys()]) this.logShutdownFlushSkipIfNeeded(e);
          try {
            await this.sessions?.closeAll({
              flush: !0
            });
          } catch (e) {
            this.log.appendLine(`[agent-store-sync] dispose failed: ${this.ports.sanitizeLogMessage(e)}`);
          } finally {
            this.mountMetadata.clear(), this.lastDiskFullToastMs.clear(), this.dirtyMounts.clear(), this.dirtyPassiveStalledSince.clear(), this.dirtyPassiveStalledReported.clear(), this.inheritedConflictNoticeMounts.clear(), this.periodicScheduler.dispose();
          }
        }
      }
      logShutdownFlushSkipIfNeeded(e) {
        const t = this.guardedPathsForMount(e);
        if (void 0 !== t) try {
          for (const e of t) (0, bt.rs)(e);
        } catch (t) {
          this.log.appendLine(`[agent-store-sync] skipping final flush for ${e}: ${this.ports.sanitizeLogMessage(t)}`);
        }
      }
      pathParts(e) {
        return (0, bt.WX)(this.harness, e);
      }
      guardedPathsForMount(e) {
        try {
          const t = this.pathParts(e),
            i = (0, bt.DE)(t),
            s = (0, bt.mD)(t),
            n = (0, bt.N1)(t),
            r = (0, bt.BE)(t),
            o = (0, bt.VN)(t);
          return [i, s, n, r, o, (0, bt.AC)(t)];
        } catch {
          return;
        }
      }
      async openSession(e, t = {}) {
        const i = await this.loadModule();
        if (void 0 === i) throw new Error("agent-store-sync module load failed");
        const s = this.pathParts(e),
          n = (0, bt.f$)(s),
          r = (0, bt.DE)(s),
          o = (0, bt.mD)(s),
          a = [r, o, (0, bt.N1)(s), (0, bt.BE)(s), (0, bt.VN)(s), (0, bt.AC)(s)],
          d = () => {
            for (const e of a) (0, bt.rs)(e);
          };
        d();
        const l = await this.loadSqlite();
        d();
        const c = this.mountMetadata.get(e);
        if (void 0 === c) throw new Error(`missing mount metadata for ${e}`);
        const h = ("self" === c.mountKind || "peer" === c.mountKind) && (0, ws.PZ)(e),
          u = h ? () => this.readTeamProjectsGate() : void 0,
          m = h ? () => !this.teamProjectsSeenOn() : void 0,
          p = (await this.ports.getAgentStoreRpcService?.()) ?? Le,
          g = new i.BcsAgentStoreTransport({
            transport: this.ports.getConnectTransport(),
            rpcTimeoutMs: this.syncConfig.rpcTimeoutMs,
            service: p,
            largeTargetTtlMs: this.syncConfig.largeTargetTtlMs
          }),
          y = this.syncMetrics,
          v = y?.emitter;
        v?.bindRpcService(p);
        const M = Symbol(e);
        this.resolvedStoreIdWriters.set(e, M);
        const S = () => this.syncConfig.mintRetryPolicyVersion,
          w = new i.TokenCachingAgentStoreClient(g, {
            metrics: v,
            refreshBufferMs: this.syncConfig.tokenRefreshBufferMs,
            tokenRefreshJitterRatio: this.syncConfig.tokenRefreshJitterRatio,
            minTokenSlackMs: this.syncConfig.minTokenSlackMs,
            mintTerminalDenialCacheMs: () => this.syncConfig.mintTerminalDenialCacheMs,
            mintHonorHintOnBackoffCodes: () => this.syncConfig.mintHonorHintOnBackoffCodes,
            mintTransientNegativeCacheBaseMs: () => this.syncConfig.mintTransientNegativeCacheBaseMs,
            mintTransientNegativeCacheMaxMs: () => this.syncConfig.mintTransientNegativeCacheMaxMs,
            mintRetryBudget: this.mintRetryBudget,
            mintGate: this.mintGate,
            mintRetryPolicyVersion: S,
            mintRetryMaxAttempts: this.syncConfig.mintRetryMaxAttempts,
            mintRetryBaseDelayMs: this.syncConfig.mintRetryBaseDelayMs,
            mintRetryMaxDelayMs: this.syncConfig.mintRetryMaxDelayMs,
            onResolvedStoreIdChanged: ({
              storeId: t
            }) => {
              this.updateResolvedStoreId(e, t, M);
            },
            onSyncDisabledMint: e => {
              this.onSyncDisabled?.(e.message, {
                retryAfterMs: e.retryAfterMs
              });
            }
          });
        this.mintClients.set(e, w);
        const P = new i.RetryingAgentStoreClient(w, {
            listener: v,
            maxAttempts: this.syncConfig.rpcRetryMaxAttempts,
            baseDelayMs: this.syncConfig.rpcRetryBaseDelayMs,
            maxDelayMs: this.syncConfig.rpcRetryMaxDelayMs,
            multiplier: this.syncConfig.rpcRetryMultiplier,
            mintRetryPolicyVersion: S
          }),
          b = "self" === c.mountKind ? P : new i.MountScopedAgentStoreClient({
            inner: P,
            target: c.remoteTarget
          }),
          R = this.getSharedQueues(i),
          k = this.ports.getCursorCreds()?.backendUrl ?? "",
          I = i.isLocalAgentStoreBackendUrl(k);
        let _;
        try {
          return _ = await id({
            store: this.harness,
            mountKey: e,
            windowId: this.windowId,
            purpose: "foreground",
            metrics: v
          }), _.acquired || this.log.appendLine(`[agent-store-sync] ${e} store pin not acquired` + (void 0 !== _.error ? `: ${this.ports.sanitizeLogMessage(_.error)}` : "")), await i.AgentStoreSyncSession.open({
            key: e,
            ...t,
            rootPin: _,
            storeEvictionContext: {
              storesRoot: f.join(this.harness.base, this.harness.tmpDirName),
              evictionMode: () => this.latestSyncConfig.storeEvictionMode
            },
            client: b,
            openIndex: e => i.openAgentStoreLocalIndex(e, {
              sqlite: l,
              statSchemaEnabled: Li(this.syncConfig.localStatFastPath, process.platform)
            }),
            queues: R,
            validatePresignedUrl: i.createAgentStorePresignedUrlValidatorForBackend(k),
            blobTransfer: new i.HttpAgentStoreBlobTransfer({
              allowInsecureScheme: I,
              maxFileSizeBytes: this.syncConfig.maxFileSizeBytes,
              blobIdleTimeoutMs: this.syncConfig.blobIdleTimeoutMs,
              blobConnectTimeoutMs: this.syncConfig.blobConnectTimeoutMs,
              onTransferTiming: e => {
                v?.onBlobTransferTiming?.(e);
              }
            }),
            syncMode: c.syncMode,
            pinStoreIdentity: u,
            teamProjectsNeverOn: m,
            onFilesKeptAside: ({
              count: t,
              dir: i
            }) => {
              this.log.appendLine(`[agent-store-sync] ${e} kept ${t} unsynced file(s) in ${i}`), this.ports.showWarningMessage(`This agent's store changed, so ${t} unsynced ${1 === t ? "file was" : "files were"} set aside in ${i}.`);
            },
            lockProvider: this.lockProviderFor(i, e),
            lockOwnerId: this.windowId,
            paths: {
              filesDir: n,
              tmpDir: r,
              indexPath: o
            },
            guardedPaths: a,
            validatePaths: d,
            metricsEmitter: v,
            pathHashSalt: y?.pathHashSalt,
            ...i.agentStoreSyncSessionOptionsFromClientConfig(this.syncConfig, t.isProjectStore),
            storeBaseSource: this.harness.source,
            periodicScheduler: this.periodicScheduler,
            versionProbe: this.versionProbe,
            mintGate: this.mintGate,
            mintDeniedUntilMs: () => w.mintDeniedUntilMs(),
            skipDeniedMountSync: () => 1 === this.syncConfig.skipDeniedMountSync,
            onPassiveIndexUpdated: e => {
              this.recordHolderIndexProgress(e.agentId);
            },
            onResumeDetected: e => {
              this.clearDirtyPassiveStallTracking(e.agentId);
            },
            onStateChanged: e => {
              this.log.appendLine(`[agent-store-sync] ${e.agentId} ${e.fromState} → ${e.toState} (${e.reason})`), "lock_lost" === e.reason && this.log.appendLine(`[agent-store-sync] ${e.agentId} relinquished write lock (lock_lost); going passive`), rc(e) && v?.onLockEvent?.({
                agentId: e.agentId,
                kind: "passive_took_over"
              });
            },
            onSyncSummary: t => {
              this.handleSyncSummary({
                mountKey: e,
                summary: t,
                sync: i
              });
            },
            onSyncError: t => {
              if (function (e) {
                return "object" == typeof e && null !== e && "code" in e && "string" == typeof e.code;
              }(t)) return this.log.appendLine(`[agent-store-sync] ${e} ${t.code}` + (void 0 === t.relPath ? "" : ` relPathHash=${i.hashRelPath({
                relPath: t.relPath,
                salt: this.windowId
              })}`) + `: ${this.ports.sanitizeLogMessage(t.message)}`), void ("fs_write_failed" === t.code && this.maybeShowDiskFullToast(e));
              this.log.appendLine(`[agent-store-sync] ${e} sync failed: ${this.ports.sanitizeLogMessage(t)}`), i.isAgentStoreSyncDisabledError(t) && this.onSyncDisabled?.(t instanceof Error ? t.message : String(t), {
                retryAfterMs: Se(t)
              });
            },
            onInvalidated: t => {
              this.handleSessionInvalidated({
                mountKey: e,
                reason: t,
                writer: M
              });
            },
            onWarn: (t, i) => {
              this.log.appendLine(`[agent-store-sync] ${e} ${t}` + (void 0 !== i ? `: ${this.ports.sanitizeLogMessage(i)}` : ""));
            }
          });
        } catch (t) {
          throw await _?.release(), this.revokeResolvedStoreIdWriter(e, M), t;
        }
      }
      handleSyncSummary(e) {
        const {
          mountKey: t,
          summary: i,
          sync: s
        } = e;
        if (0 === i.errors.length && (this.dirtyMounts.delete(t), this.clearDirtyPassiveStallTracking(t)), i.filesConflicted > 0) {
          const e = i.conflicts[0];
          this.log.appendLine(`[agent-store-sync] ${t} conflicts=${i.filesConflicted}` + (void 0 !== e ? ` first=${s.hashRelPath({
            relPath: e.relPath,
            salt: this.windowId
          })}→${s.hashRelPath({
            relPath: e.conflictRelPath,
            salt: this.windowId
          })}` : ""));
        }
        const n = {
          onConflict: e => {
            this.log.appendLine(`[agent-store-sync] ${e.agentId} conflict_file storeKind=${e.storeKind}` + (void 0 !== e.relPathHash ? ` relPathHash=${e.relPathHash}` : ""));
          }
        };
        try {
          s.notifySummaryMetrics({
            agentId: t,
            summary: i,
            metricsEmitter: n,
            pathHashSalt: this.windowId
          });
        } catch (e) {
          this.log.appendLine(`[agent-store-sync] ${t} summary metrics failed: ${this.ports.sanitizeLogMessage(e)}`);
        }
        this.refreshSessionRemoteTiming(t);
      }
      async loadSyncClientConfig() {
        let e;
        try {
          e = await this.ports.getDynamicConfigValue(ws.$8);
        } catch (e) {
          this.log.appendLine(`[agent-store-sync] sync client config unavailable: ${this.ports.sanitizeLogMessage(e)}`);
        }
        return jl(e, "ide", {
          onWarn: e => {
            this.log.appendLine(`[agent-store-sync] ${e}`);
          }
        });
      }
      promoteMountedProjectStore(e, t) {
        !0 === t && (this.markMountMetadataProjectStore(e.key), e.promoteToProjectStore() && (this.log.appendLine(`[agent-store-sync] ${e.key} promoted to project sync timing`), this.applySessionRemoteTiming(e, this.latestSyncConfig)));
      }
      markMountMetadataProjectStore(e) {
        const t = this.mountMetadata.get(e);
        void 0 !== t && "peer" === t.mountKind && !0 !== t.isProjectStore && this.mountMetadata.set(e, {
          ...t,
          isProjectStore: !0
        });
      }
      applySessionRemoteTiming(e, t) {
        e.setRemoteTiming({
          ...Jl(t, e.isProjectStore),
          idleBackoffFactor: t.idleBackoffFactor,
          syncIdleMaxMs: Gl(t, e.isProjectStore),
          pathSyncRequestPollMs: t.pathSyncRequestPollMs,
          localStatFastPath: t.localStatFastPath,
          localStatFastPathAuditRate: t.localStatFastPathAuditRate,
          localStatRacyMarginMs: t.localStatRacyMarginMs,
          pathSyncRequestWaitPollMs: t.pathSyncRequestWaitPollMs,
          exclusiveMutationClaimPollMs: t.exclusiveMutationClaimPollMs,
          syncRoundTimeoutMs: t.syncRoundTimeoutMs,
          syncRoundProgressTimeoutMs: t.syncRoundProgressTimeoutMs,
          syncRoundHardCapMs: t.syncRoundHardCapMs,
          resumeGapThresholdMs: t.resumeGapThresholdMs,
          resumeDetectionMode: t.resumeDetectionMode,
          passiveIndexPollIntervalMs: t.passiveIndexPollIntervalMs,
          passiveRetryIntervalMs: t.passiveRetryIntervalMs,
          pathRefreshMinIntervalMs: t.pathRefreshMinIntervalMs,
          ...Xl(t),
          ...Yl(t),
          acceptSameVolumeFilesRootDevRenumber: t.acceptSameVolumeFilesRootDevRenumber
        });
      }
      async refreshSessionRemoteTiming(e) {
        if (this.disposed) return;
        const t = this.sessions?.get(e);
        if (void 0 === t || t.isClosed() || t.isClosing()) return;
        const i = ++this.controllerSyncConfigLoadSeq,
          s = await this.loadSyncClientConfig();
        this.disposed || (this.applyNewestControllerSyncConfig(s, i), this.disposed || this.sessions?.get(e) !== t || t.isClosed() || t.isClosing() || this.applySessionRemoteTiming(t, this.latestSyncConfig));
      }
      applyNewestControllerSyncConfig(e, t) {
        t <= this.controllerSyncConfigAppliedSeq || (this.controllerSyncConfigAppliedSeq = t, this.latestSyncConfig = e, this.applyControllerSyncConfig(e));
      }
      async handleSessionInvalidated({
        mountKey: e,
        reason: t,
        writer: i
      }) {
        if (this.resolvedStoreIdWriters.get(e) !== i) return;
        const s = this.mountMetadata.get(e);
        this.log.appendLine(`[agent-store-sync] unmounting ${e}: ${t}`), this.revokeResolvedStoreIdWriter(e, i);
        try {
          await this.sessions?.close(e, {
            flush: !1
          });
        } catch (t) {
          this.log.appendLine(`[agent-store-sync] invalidated session close ${e} failed: ${this.ports.sanitizeLogMessage(t)}`);
        }
        this.mountMetadata.delete(e), this.lastDiskFullToastMs.delete(e), this.dirtyMounts.delete(e), this.clearDirtyPassiveStallTracking(e);
        const n = await this.loadModule();
        if (void 0 === n) return;
        const r = this.mountBackoff.get(e)?.scheduler ?? nc(n),
          o = r.recordFailure();
        this.mountBackoff.set(e, {
          scheduler: r,
          readyAtMs: Date.now() + o
        });
        try {
          this.onMountInvalidated?.({
            mountKey: e,
            mountKind: s?.mountKind ?? "peer"
          });
        } catch (e) {
          this.log.appendLine(`[agent-store-sync] mount invalidation callback failed: ${this.ports.sanitizeLogMessage(e)}`);
        }
      }
      writeMountConfig(e, t) {
        const i = t.mountKey,
          s = (0, bt.BE)(this.pathParts(i));
        try {
          (0, bt.rs)(s), u.writeFileSync(s, e.encodeAgentStoreMountConfig(t), {
            mode: 384
          });
        } catch (e) {
          this.log.appendLine(`[agent-store-sync] failed to write mount config for ${i}: ${this.ports.sanitizeLogMessage(e)}`);
        }
      }
      async loadModule() {
        return void 0 === this.modulePromise && (this.modulePromise = (async () => {
          try {
            return await this.ports.loadSyncModule();
          } catch (e) {
            return void this.log.appendLine(`[agent-store-sync] failed to load @anysphere/agent-store-sync: ${String(e)}`);
          }
        })()), await this.modulePromise;
      }
      async loadSqlite() {
        return void 0 === this.sqliteCtor && (this.sqliteCtor = await this.ports.loadSqlite()), this.sqliteCtor;
      }
      async readTeamProjectsGate() {
        if (void 0 === this.ports.isTeamProjectsEnabled) return !1;
        const e = !0 === (await this.ports.isTeamProjectsEnabled());
        if (e && !this.teamProjectsSeenOn()) {
          this.teamProjectsSeenOnCached = !0;
          try {
            u.mkdirSync(this.harness.base, {
              recursive: !0
            }), u.writeFileSync(this.teamProjectsSeenMarkerPath(), "");
          } catch (e) {
            this.log.appendLine(`[agent-store-sync] could not record cloud_team_projects: ${String(e)}`);
          }
        }
        return e;
      }
      teamProjectsSeenOn() {
        return !this.teamProjectsSeenOnCached && u.existsSync(this.teamProjectsSeenMarkerPath()) && (this.teamProjectsSeenOnCached = !0), this.teamProjectsSeenOnCached;
      }
      teamProjectsSeenMarkerPath() {
        return f.join(this.harness.base, ".cloud-team-projects-seen");
      }
      getSessions(e) {
        return void 0 === this.sessions && (this.sessions = new e.AgentStoreSyncSessionController()), this.sessions;
      }
      updateResolvedStoreId(e, t, i) {
        if (this.disposed || void 0 !== i && this.resolvedStoreIdWriters.get(e) !== i || this.resolvedStoreIds.get(e) === t) return;
        void 0 === t ? this.resolvedStoreIds.delete(e) : this.resolvedStoreIds.set(e, t);
        const s = {
          mountKey: e,
          storeId: t
        };
        for (const e of [...this.resolvedStoreIdListeners]) try {
          e(s);
        } catch {}
      }
      revokeResolvedStoreIdWriter(e, t) {
        void 0 !== t && this.resolvedStoreIdWriters.get(e) !== t || (this.resolvedStoreIdWriters.delete(e), this.mintClients.delete(e), this.updateResolvedStoreId(e, void 0));
      }
      lockProviderFor(e, t) {
        const i = this.pathParts(t),
          s = (0, bt.N1)(i),
          n = (0, bt.f$)(i),
          r = this.windowId;
        let o;
        return {
          async acquire() {
            o = void 0;
            try {
              (0, bt.rs)(s);
            } catch {
              return;
            }
            const t = await e.readAgentStoreExclusiveMutationClaimOwner({
              filesDir: n
            });
            if (void 0 !== t && t.windowId !== r) return;
            const i = await e.tryAcquireStoreLock({
              lockPath: s,
              windowId: r,
              ownerKind: "ide"
            });
            if ("acquired" === i.kind) return {
              release: async () => {
                try {
                  await i.lock.dispose();
                } catch {}
              },
              verifyStillOwned: () => i.lock.verifyStillOwned(),
              markUnhealthy: () => i.lock.markUnhealthy()
            };
            o = i.owner;
          },
          peekHeldOwner: () => o
        };
      }
      maybeShowDiskFullToast(e) {
        const t = Date.now();
        t - (this.lastDiskFullToastMs.get(e) ?? 0) < 3e5 || (this.lastDiskFullToastMs.set(e, t), this.ports.showWarningMessage(`Cursor agent store can't write to ${this.harness.base}. Some agent files won't sync until space is freed.`));
      }
      onOnlineEvent() {
        const e = this.sessions;
        if (void 0 === e) return;
        const t = [];
        for (const [i] of this.mountMetadata) {
          const s = e.get(i);
          void 0 !== s && "running" === s.getEngineState() && t.push(s);
        }
        if (0 !== t.length) {
          this.log.appendLine(`[agent-store-sync] online → waking ${t.length} engine(s)`);
          for (const e of t) e.wake();
        }
      }