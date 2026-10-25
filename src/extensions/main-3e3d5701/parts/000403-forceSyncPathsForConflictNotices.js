async forceSyncPathsForConflictNotices(e) {
          const {
            mountKey: t,
            absPaths: r,
            basePaths: n,
            timeoutMs: s
          } = e;
          if (this.isMountSyncDenied(t)) return "denied";
          const o = [];
          for (const e of r) {
            const r = this.resolveRelPathWithinMount(t, e, n);
            if (void 0 === r) return await this.forceSyncForConflictNotices(t);
            o.push(r);
          }
          return 0 === o.length ? await this.forceSyncForConflictNotices(t) : await this.scopedSyncCoalescer.request(t, o, {
            timeoutMs: s
          });
        }
        shouldJoinLazySelfOpen(e) {
          const t = this.mountMetadata.get(e);
          return void 0 !== t ? (this.lazySelfOpens.delete(e), "self" === t.mountKind) : this.deferredLocalStores.has(e) || this.lazySelfOpens.has(e) || this.admittedResumeStores.has(e);
        }
        async runScopedSyncForConflictNotices(e, t, r) {
          if ("lazy" === this.syncConfig.mountPolicy && this.shouldJoinLazySelfOpen(e)) {
            if ("absent" === (await this.prepareExplicitSelfSync(e, "explicit_sync", {
              openEmpty: !0
            }))) return {
              kind: "absent"
            };
          }
          const n = await this.sessionAfterOpen(e);
          if (this.isMountSyncDenied(e)) return {
            kind: "denied"
          };
          if (void 0 === n) return {
            kind: "absent"
          };
          const s = await n.syncPaths(t, {
            passiveWaitTimeoutMs: r ?? this.syncConfig.writeBarrierTimeoutMs
          });
          return void 0 === s ? this.conflictNoticeSkipIsDenied(e, n) ? {
            kind: "denied"
          } : {
            kind: "passive"
          } : {
            kind: "summary",
            summary: s
          };
        }
        resolveRelPathWithinMount(e, t, r) {
          const n = void 0 !== r && r.length > 0 ? r : [void 0],
            s = this.storeMountRoots();
          for (const r of n) {
            const n = (0, Ao.o1)(t, r),
              o = Al(n, s);
            if (void 0 === o || o.mountKey !== e) continue;
            const i = h.relative(o.filesDir, n);
            if (0 === i.length || i.startsWith("..") || h.isAbsolute(i)) return;
            try {
              return w(i);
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
          const r = this.sessions?.get(e);
          return void 0 !== r && !r.isClosed();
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
            return p.statSync((0, Jt.mD)(this.pathParts(e))).size > 0;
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
        async prepareExplicitSelfSync(e, t, r) {
          if ("lazy" !== this.syncConfig.mountPolicy) return "proceed";
          if (this.hasNonSelfMount(e)) return "absent";
          if (!this.hasSelfMount(e)) {
            if (!0 !== r?.openEmpty && !this.localFilesDirHasEntries(e) && !this.lazyEmptyDirShouldOpen(e)) return "absent";
            this.recordMountRequested(e, t);
          }
          const n = await this.ensureMountedSelfAwaited(e);
          return "mounted" === n.outcome || "already-present" === n.outcome ? (this.forgetDeferredLocalStore(e), this.lazySelfOpens.delete(e), "proceed") : "absent";
        }
        localFilesDirHasEntries(e) {
          try {
            return p.readdirSync((0, Jt.f$)(this.pathParts(e))).length > 0;
          } catch {
            return !1;
          }
        }
        lazyEmptyDirShouldOpen(e) {
          return !(!this.admittedResumeStores.has(e) && !this.lazySelfOpens.has(e)) || "mount" === Jn({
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
          const r = this.lazySelfOpenSettled.get(e);
          return void 0 !== r ? r : this.deferredLocalStores.has(e) ? this.startLazySelfOpen(e, t) : Promise.resolve();
        }
        startLazySelfOpen(e, t) {
          const r = this.lazySelfOpenSettled.get(e);
          if (void 0 !== r) return r;
          this.lazySelfOpens.add(e), this.recordMountRequested(e, t);
          const n = this.ensureMountedSelf(e).then(r => {
            this.lazySelfOpens.delete(e), this.hasSelfMount(e) || "mounted" === r.outcome || "already-present" === r.outcome ? this.deferredLocalStores.delete(e) : this.deferredLocalStores.has(e) || this.deferredLocalStores.set(e, t);
          }).finally(() => {
            this.lazySelfOpenSettled.delete(e);
          });
          return this.lazySelfOpenSettled.set(e, n), n;
        }
        mountDeferredStoreForWrite(e) {
          this.beginLazySelfOpen(e, "write_detected");
        }
        mountDeferredLocalStoresWithFiles() {
          if ("lazy" === this.syncConfig.mountPolicy) for (const [e, t] of [...this.deferredLocalStores.entries()]) {
            const r = this.localFilesDirHasEntries(e);
            (r || this.lazyEmptyDirShouldOpen(e)) && this.beginLazySelfOpen(e, r ? "write_detected" : t);
          }
        }
        mountDeferredLocalStoresNow() {
          const e = [...this.deferredLocalStores.entries()];
          for (const [t, r] of e) this.hasSelfMount(t) || this.hasNonSelfMount(t) ? this.deferredLocalStores.delete(t) : this.startLazySelfOpen(t, r);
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
            var e;
            this.disposed = !0, this.deferredLocalStores.clear(), this.lazySelfOpens.clear(), this.lazySelfOpenSettled.clear(), this.admittedResumeStores.clear(), this.resolvedStoreIds.clear(), this.resolvedStoreIdWriters.clear(), this.resolvedStoreIdListeners.clear(), e = this, No().delete(e);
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
            for (const e of t) (0, Jt.rs)(e);
          } catch (t) {
            this.log.appendLine(`[agent-store-sync] skipping final flush for ${e}: ${this.ports.sanitizeLogMessage(t)}`);
          }
        }
        pathParts(e) {
          return (0, Jt.WX)(this.harness, e);
        }
        guardedPathsForMount(e) {
          try {
            const t = this.pathParts(e),
              r = (0, Jt.DE)(t),
              n = (0, Jt.mD)(t),
              s = (0, Jt.N1)(t),
              o = (0, Jt.BE)(t),
              i = (0, Jt.VN)(t);
            return [r, n, s, o, i, (0, Jt.AC)(t)];
          } catch {
            return;
          }
        }
        async openSession(e, t = {}) {
          const r = await this.loadModule();
          if (void 0 === r) throw new Error("agent-store-sync module load failed");
          const n = this.pathParts(e),
            s = (0, Jt.f$)(n),
            o = (0, Jt.DE)(n),
            i = (0, Jt.mD)(n),
            a = [o, i, (0, Jt.N1)(n), (0, Jt.BE)(n), (0, Jt.VN)(n), (0, Jt.AC)(n)],
            c = () => {
              for (const e of a) (0, Jt.rs)(e);
            };
          c();
          const l = await this.loadSqlite();
          c();
          const u = this.mountMetadata.get(e);
          if (void 0 === u) throw new Error(`missing mount metadata for ${e}`);
          const d = ("self" === u.mountKind || "peer" === u.mountKind) && (0, Mn.PZ)(e),
            p = d ? () => this.readTeamProjectsGate() : void 0,
            m = d ? () => !this.teamProjectsSeenOn() : void 0,
            f = (await this.ports.getAgentStoreRpcService?.()) ?? We,
            g = new r.BcsAgentStoreTransport({
              transport: this.ports.getConnectTransport(),
              rpcTimeoutMs: this.syncConfig.rpcTimeoutMs,
              service: f,
              largeTargetTtlMs: this.syncConfig.largeTargetTtlMs
            }),
            y = this.syncMetrics,
            w = y?.emitter;
          w?.bindRpcService(f);
          const v = Symbol(e);
          this.resolvedStoreIdWriters.set(e, v);
          const _ = () => this.syncConfig.mintRetryPolicyVersion,
            b = new r.TokenCachingAgentStoreClient(g, {
              metrics: w,
              refreshBufferMs: this.syncConfig.tokenRefreshBufferMs,
              tokenRefreshJitterRatio: this.syncConfig.tokenRefreshJitterRatio,
              minTokenSlackMs: this.syncConfig.minTokenSlackMs,
              mintTerminalDenialCacheMs: () => this.syncConfig.mintTerminalDenialCacheMs,
              mintHonorHintOnBackoffCodes: () => this.syncConfig.mintHonorHintOnBackoffCodes,
              mintTransientNegativeCacheBaseMs: () => this.syncConfig.mintTransientNegativeCacheBaseMs,
              mintTransientNegativeCacheMaxMs: () => this.syncConfig.mintTransientNegativeCacheMaxMs,
              mintRetryBudget: this.mintRetryBudget,
              mintGate: this.mintGate,
              mintRetryPolicyVersion: _,
              mintRetryMaxAttempts: this.syncConfig.mintRetryMaxAttempts,
              mintRetryBaseDelayMs: this.syncConfig.mintRetryBaseDelayMs,
              mintRetryMaxDelayMs: this.syncConfig.mintRetryMaxDelayMs,
              onResolvedStoreIdChanged: ({
                storeId: t
              }) => {
                this.updateResolvedStoreId(e, t, v);
              },
              onSyncDisabledMint: e => {
                this.onSyncDisabled?.(e.message, {
                  retryAfterMs: e.retryAfterMs
                });
              }
            });
          this.mintClients.set(e, b);
          const S = new r.RetryingAgentStoreClient(b, {
              listener: w,
              maxAttempts: this.syncConfig.rpcRetryMaxAttempts,
              baseDelayMs: this.syncConfig.rpcRetryBaseDelayMs,
              maxDelayMs: this.syncConfig.rpcRetryMaxDelayMs,
              multiplier: this.syncConfig.rpcRetryMultiplier,
              mintRetryPolicyVersion: _
            }),
            k = "self" === u.mountKind ? S : new r.MountScopedAgentStoreClient({
              inner: S,
              target: u.remoteTarget
            }),
            x = this.getSharedQueues(r),
            E = this.ports.getCursorCreds()?.backendUrl ?? "",
            I = r.isLocalAgentStoreBackendUrl(E);
          let T;
          try {
            return T = await gc({
              store: this.harness,
              mountKey: e,
              windowId: this.windowId,
              purpose: "foreground",
              metrics: w
            }), T.acquired || this.log.appendLine(`[agent-store-sync] ${e} store pin not acquired` + (void 0 !== T.error ? `: ${this.ports.sanitizeLogMessage(T.error)}` : "")), await r.AgentStoreSyncSession.open({
              key: e,
              ...t,
              rootPin: T,
              storeEvictionContext: {
                storesRoot: h.join(this.harness.base, this.harness.tmpDirName),
                evictionMode: () => this.latestSyncConfig.storeEvictionMode
              },
              client: k,
              openIndex: e => r.openAgentStoreLocalIndex(e, {
                sqlite: l,
                statSchemaEnabled: Wr(this.syncConfig.localStatFastPath, process.platform)
              }),
              queues: x,
              validatePresignedUrl: r.createAgentStorePresignedUrlValidatorForBackend(E),
              blobTransfer: new r.HttpAgentStoreBlobTransfer({
                allowInsecureScheme: I,
                maxFileSizeBytes: this.syncConfig.maxFileSizeBytes,
                blobIdleTimeoutMs: this.syncConfig.blobIdleTimeoutMs,
                blobConnectTimeoutMs: this.syncConfig.blobConnectTimeoutMs,
                onTransferTiming: e => {
                  w?.onBlobTransferTiming?.(e);
                }
              }),
              syncMode: u.syncMode,
              pinStoreIdentity: p,
              teamProjectsNeverOn: m,
              onFilesKeptAside: ({
                count: t,
                dir: r
              }) => {
                this.log.appendLine(`[agent-store-sync] ${e} kept ${t} unsynced file(s) in ${r}`), this.ports.showWarningMessage(`This agent's store changed, so ${t} unsynced ${1 === t ? "file was" : "files were"} set aside in ${r}.`);
              },
              lockProvider: this.lockProviderFor(r, e),
              lockOwnerId: this.windowId,
              paths: {
                filesDir: s,
                tmpDir: o,
                indexPath: i
              },
              guardedPaths: a,
              validatePaths: c,
              metricsEmitter: w,
              pathHashSalt: y?.pathHashSalt,
              ...r.agentStoreSyncSessionOptionsFromClientConfig(this.syncConfig, t.isProjectStore),
              storeBaseSource: this.harness.source,
              periodicScheduler: this.periodicScheduler,
              versionProbe: this.versionProbe,
              mintGate: this.mintGate,
              mintDeniedUntilMs: () => b.mintDeniedUntilMs(),
              skipDeniedMountSync: () => 1 === this.syncConfig.skipDeniedMountSync,
              onPassiveIndexUpdated: e => {
                this.recordHolderIndexProgress(e.agentId);
              },
              onResumeDetected: e => {
                this.clearDirtyPassiveStallTracking(e.agentId);
              },
              onStateChanged: e => {
                this.log.appendLine(`[agent-store-sync] ${e.agentId} ${e.fromState} → ${e.toState} (${e.reason})`), "lock_lost" === e.reason && this.log.appendLine(`[agent-store-sync] ${e.agentId} relinquished write lock (lock_lost); going passive`), vu(e) && w?.onLockEvent?.({
                  agentId: e.agentId,
                  kind: "passive_took_over"
                });
              },
              onSyncSummary: t => {
                this.handleSyncSummary({
                  mountKey: e,
                  summary: t,
                  sync: r
                });
              },
              onSyncError: t => {
                if (function (e) {
                  return "object" == typeof e && null !== e && "code" in e && "string" == typeof e.code;
                }(t)) return this.log.appendLine(`[agent-store-sync] ${e} ${t.code}` + (void 0 === t.relPath ? "" : ` relPathHash=${r.hashRelPath({
                  relPath: t.relPath,
                  salt: this.windowId
                })}`) + `: ${this.ports.sanitizeLogMessage(t.message)}`), void ("fs_write_failed" === t.code && this.maybeShowDiskFullToast(e));
                this.log.appendLine(`[agent-store-sync] ${e} sync failed: ${this.ports.sanitizeLogMessage(t)}`), r.isAgentStoreSyncDisabledError(t) && this.onSyncDisabled?.(t instanceof Error ? t.message : String(t), {
                  retryAfterMs: Ae(t)
                });
              },
              onInvalidated: t => {
                this.handleSessionInvalidated({
                  mountKey: e,
                  reason: t,
                  writer: v
                });
              },
              onWarn: (t, r) => {
                this.log.appendLine(`[agent-store-sync] ${e} ${t}` + (void 0 !== r ? `: ${this.ports.sanitizeLogMessage(r)}` : ""));
              }
            });
          } catch (t) {
            throw await T?.release(), this.revokeResolvedStoreIdWriter(e, v), t;
          }
        }
        handleSyncSummary(e) {
          const {
            mountKey: t,
            summary: r,
            sync: n
          } = e;
          if (0 === r.errors.length && (this.dirtyMounts.delete(t), this.clearDirtyPassiveStallTracking(t)), r.filesConflicted > 0) {
            const e = r.conflicts[0];
            this.log.appendLine(`[agent-store-sync] ${t} conflicts=${r.filesConflicted}` + (void 0 !== e ? ` first=${n.hashRelPath({
              relPath: e.relPath,
              salt: this.windowId
            })}→${n.hashRelPath({
              relPath: e.conflictRelPath,
              salt: this.windowId
            })}` : ""));
          }
          const s = {
            onConflict: e => {
              this.log.appendLine(`[agent-store-sync] ${e.agentId} conflict_file storeKind=${e.storeKind}` + (void 0 !== e.relPathHash ? ` relPathHash=${e.relPathHash}` : ""));
            }
          };
          try {
            n.notifySummaryMetrics({
              agentId: t,
              summary: r,
              metricsEmitter: s,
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
            e = await this.ports.getDynamicConfigValue(Mn.$8);
          } catch (e) {
            this.log.appendLine(`[agent-store-sync] sync client config unavailable: ${this.ports.sanitizeLogMessage(e)}`);
          }
          return ou(e, "ide", {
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
            ...lu(t, e.isProjectStore),
            idleBackoffFactor: t.idleBackoffFactor,
            syncIdleMaxMs: au(t, e.isProjectStore),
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
            ...du(t),
            ...pu(t),
            acceptSameVolumeFilesRootDevRenumber: t.acceptSameVolumeFilesRootDevRenumber
          });
        }
        async refreshSessionRemoteTiming(e) {
          if (this.disposed) return;
          const t = this.sessions?.get(e);
          if (void 0 === t || t.isClosed() || t.isClosing()) return;
          const r = ++this.controllerSyncConfigLoadSeq,
            n = await this.loadSyncClientConfig();
          this.disposed || (this.applyNewestControllerSyncConfig(n, r), this.disposed || this.sessions?.get(e) !== t || t.isClosed() || t.isClosing() || this.applySessionRemoteTiming(t, this.latestSyncConfig));
        }
        applyNewestControllerSyncConfig(e, t) {
          t <= this.controllerSyncConfigAppliedSeq || (this.controllerSyncConfigAppliedSeq = t, this.latestSyncConfig = e, this.applyControllerSyncConfig(e));
        }
        async handleSessionInvalidated({
          mountKey: e,
          reason: t,
          writer: r
        }) {
          if (this.resolvedStoreIdWriters.get(e) !== r) return;
          const n = this.mountMetadata.get(e);
          this.log.appendLine(`[agent-store-sync] unmounting ${e}: ${t}`), this.revokeResolvedStoreIdWriter(e, r);
          try {
            await this.sessions?.close(e, {
              flush: !1
            });
          } catch (t) {
            this.log.appendLine(`[agent-store-sync] invalidated session close ${e} failed: ${this.ports.sanitizeLogMessage(t)}`);
          }
          this.mountMetadata.delete(e), this.lastDiskFullToastMs.delete(e), this.dirtyMounts.delete(e), this.clearDirtyPassiveStallTracking(e);
          const s = await this.loadModule();
          if (void 0 === s) return;
          const o = this.mountBackoff.get(e)?.scheduler ?? wu(s),
            i = o.recordFailure();
          this.mountBackoff.set(e, {
            scheduler: o,
            readyAtMs: Date.now() + i
          });
          try {
            this.onMountInvalidated?.({
              mountKey: e,
              mountKind: n?.mountKind ?? "peer"
            });
          } catch (e) {
            this.log.appendLine(`[agent-store-sync] mount invalidation callback failed: ${this.ports.sanitizeLogMessage(e)}`);
          }
        }
        writeMountConfig(e, t) {
          const r = t.mountKey,
            n = (0, Jt.BE)(this.pathParts(r));
          try {
            (0, Jt.rs)(n), p.writeFileSync(n, e.encodeAgentStoreMountConfig(t), {
              mode: 384
            });
          } catch (e) {
            this.log.appendLine(`[agent-store-sync] failed to write mount config for ${r}: ${this.ports.sanitizeLogMessage(e)}`);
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
              p.mkdirSync(this.harness.base, {
                recursive: !0
              }), p.writeFileSync(this.teamProjectsSeenMarkerPath(), "");
            } catch (e) {
              this.log.appendLine(`[agent-store-sync] could not record cloud_team_projects: ${String(e)}`);
            }
          }
          return e;
        }
        teamProjectsSeenOn() {
          return !this.teamProjectsSeenOnCached && p.existsSync(this.teamProjectsSeenMarkerPath()) && (this.teamProjectsSeenOnCached = !0), this.teamProjectsSeenOnCached;
        }
        teamProjectsSeenMarkerPath() {
          return h.join(this.harness.base, ".cloud-team-projects-seen");
        }
        getSessions(e) {
          return void 0 === this.sessions && (this.sessions = new e.AgentStoreSyncSessionController()), this.sessions;
        }
        updateResolvedStoreId(e, t, r) {
          if (this.disposed || void 0 !== r && this.resolvedStoreIdWriters.get(e) !== r || this.resolvedStoreIds.get(e) === t) return;
          void 0 === t ? this.resolvedStoreIds.delete(e) : this.resolvedStoreIds.set(e, t);
          const n = {
            mountKey: e,
            storeId: t
          };
          for (const e of [...this.resolvedStoreIdListeners]) try {
            e(n);
          } catch {}
        }
        revokeResolvedStoreIdWriter(e, t) {
          void 0 !== t && this.resolvedStoreIdWriters.get(e) !== t || (this.resolvedStoreIdWriters.delete(e), this.mintClients.delete(e), this.updateResolvedStoreId(e, void 0));
        }
        lockProviderFor(e, t) {
          const r = this.pathParts(t),
            n = (0, Jt.N1)(r),
            s = (0, Jt.f$)(r),
            o = this.windowId;
          let i;
          return {
            async acquire() {
              i = void 0;
              try {
                (0, Jt.rs)(n);
              } catch {
                return;
              }
              const t = await e.readAgentStoreExclusiveMutationClaimOwner({
                filesDir: s
              });
              if (void 0 !== t && t.windowId !== o) return;
              const r = await e.tryAcquireStoreLock({
                lockPath: n,
                windowId: o,
                ownerKind: "ide"
              });
              if ("acquired" === r.kind) return {
                release: async () => {
                  try {
                    await r.lock.dispose();
                  } catch {}
                },
                verifyStillOwned: () => r.lock.verifyStillOwned(),
                markUnhealthy: () => r.lock.markUnhealthy()
              };
              i = r.owner;
            },
            peekHeldOwner: () => i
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
          for (const [r] of this.mountMetadata) {
            const n = e.get(r);
            void 0 !== n && "running" === n.getEngineState() && t.push(n);
          }
          if (0 !== t.length) {
            this.log.appendLine(`[agent-store-sync] online → waking ${t.length} engine(s)`);
            for (const e of t) e.wake();
          }
        }