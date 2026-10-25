function pB_(e) {
  return Object.defineProperty(e, hOo, {
    value: !0
  }), e;
}
function mB_(e) {
  return e instanceof Error && e[hOo] === !0;
}
function lor(e, t) {
  const n = [];
  return t.bcId && n.push(`cloud subagent ${t.bcId}`), t.requestId && n.push(`server request ID ${t.requestId}`), n.length === 0 ? e : `${e} (${n.join(", ")})`;
}
async function XHh(e, t) {
  await e.pauseBackgroundComposer(new qdo({
    bcId: t,
    source: Rc.AS_SUBAGENT_FROM_LOCAL
  }));
}
var ZHh,
  U4n,
  hOo,
  uor,
  QHh = W({
    "cloudSubagentRunner.js"() {
      "use strict";

      I(), Np(), Md(), Dq(), Rp(), ii(), we(), eo(), nt(), Kw(), em(), di(), eh(), Cw(), B0(), wo(), a9(), wz(), N_(), azt(), MKt(), ULo(), d0(), Vw(), rae(), uN_(), q6h(), wi(), Ks(), Tp(), e9h(), rl(), cor(), Sc(), ZHh = 3e4, U4n = OLo, hOo = Symbol("cloudSubagentCorrelatedError"), uor = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
          super(), this.aiService = e, this.cloudAgentCacheService = t, this.agentRepositoryService = n, this.workspaceMetadataService = i, this.workspaceContextService = r, this.modelConfigService = s, this.structuredLogService = o, this.instantiationService = a, this.selectedContextService = c, this.gitContextService = l, this.cursorAuthenticationService = u, this.composerDataService = h, this.metricsService = p, this.sessions = new Map(), this.liveStreams = new Set(), this.clearEpochAborts = new Set(), this.cacheEpoch = 0, this._disposed = !1, this._register(this.cloudAgentCacheService.onWillClearAll(() => {
            this.cacheEpoch++, this.abortLiveProducersForCacheClear();
          }));
        }
        abortLiveProducersForCacheClear() {
          for (const e of this.clearEpochAborts) e.abort();
          for (const e of this.liveStreams) e.abort();
        }
        dispose() {
          this._disposed = !0, this.abortLiveProducersForCacheClear(), super.dispose();
        }
        throwIfDisposed() {
          if (this._disposed) throw new Ml();
        }
        isStaleEpoch(e) {
          return e !== this.cacheEpoch;
        }
        throwIfDisposedOrStaleEpoch(e) {
          if (this.throwIfDisposed(), this.isStaleEpoch(e)) throw new Ml();
        }
        async createOrResumeCloudSubagent(e) {
          this.throwIfDisposed();
          const t = this.cacheEpoch;
          if (e.forkAgentId) throw new Error('environment: "cloud" does not support forkAgentId/resume="self" yet.');
          if (e.continuationConfig) throw new Error('environment: "cloud" does not support continuation subagents yet.');
          if (e.resumeAgentId) {
            const o = await this.createSessionForExistingCloudSubagent(e, t);
            return this.commitCanonicalSession(o).bcId;
          }
          const n = this.composerDataService.getHandleIfLoaded(e.parentConversationId)?.data,
            i = n?.isProject === !0 ? e.parentConversationId : zit({
              composer: n,
              getComposer: o => this.composerDataService.getHandleIfLoaded(o)?.data
            }),
            r = Y5h({
              parentConversationId: e.parentConversationId,
              parentComposer: n,
              getComposer: o => this.composerDataService.getHandleIfLoaded(o)?.data
            }),
            s = performance.now();
          try {
            const o = await this.createNewCloudSubagent(e, t, r, i);
            return e4n(this.metricsService, {
              phase: "total",
              surfaceKind: r,
              durationMs: performance.now() - s,
              outcome: "ok"
            }), o;
          } catch (o) {
            throw e4n(this.metricsService, {
              phase: "total",
              surfaceKind: r,
              durationMs: performance.now() - s,
              outcome: Ia(o) ? "aborted" : "error"
            }), o;
          }
        }
        async createNewCloudSubagent(e, t, n, i) {
          const r = this.resolveCloudEnvironment(e),
            s = await this.resolveCloudStartRef(e),
            o = `bc-${zn()}`,
            a = zn(),
            c = await this.buildStartRequestModelFields(e.modelId, e.modelParameters),
            l = new o0({
              text: e.prompt,
              messageId: a,
              selectedContext: e.selectedContext
            }),
            {
              conversationAction: u,
              startingMessageType: h
            } = iKt(l, void 0);
          let p = [];
          try {
            p = await this.instantiationService.invokeFunction(async x => {
              const A = x.get(Wn),
                M = x.get(zr);
              if (!Vrr(M)) return [];
              const D = performance.now();
              await G6h({
                commandService: A,
                experimentService: M,
                parentConversationId: e.parentConversationId,
                childConversationId: o,
                registerLocalShellMounts: !1
              }), e4n(this.metricsService, {
                phase: "store_inherit",
                surfaceKind: n,
                durationMs: performance.now() - D,
                outcome: "ok"
              });
              const L = WL_(e.parentConversationId);
              i !== void 0 && !L.includes(i) && L.push(i);
              const O = performance.now();
              return await HL_({
                commandService: A,
                experimentService: M,
                agentIds: L
              }), e4n(this.metricsService, {
                phase: "store_flush",
                surfaceKind: n,
                durationMs: performance.now() - O,
                outcome: "ok"
              }), L;
            });
          } catch {}
          const g = i === void 0 ? void 0 : {
              name: this.composerDataService.getHandleIfLoaded(i)?.data.name?.trim() || void 0,
              subagent: {
                storeDir: p.includes(i) ? `${Ise}/${i}` : void 0
              }
            },
            f = new K8e({
              bcId: o,
              snapshotNameOrId: r.repoUrl,
              devcontainerStartingPoint: new z8e({
                url: r.fullRepoUrl,
                ref: s
              }),
              snapshotWorkspaceRootPath: XU,
              returnImmediately: !0,
              repoUrl: r.fullRepoUrl,
              source: Rc.AS_SUBAGENT_FROM_LOCAL,
              autoBranch: !0,
              baseBranch: s,
              conversationAction: u,
              startingMessageType: h,
              addInitialMessageToResponses: !0,
              repositoryInfo: {
                pathEncryptionKey: "",
                shouldSyncIndex: !1
              },
              modelDetails: c.legacyModelDetails,
              requestedModels: c.requestedModels,
              teamId: this.cursorAuthenticationService.getTeamId(),
              cloudSubagentParent: new Mjt({
                parentAgentId: e.parentConversationId,
                parentToolCallId: e.toolCallId,
                parentAgentType: q8e.LOCAL,
                subagentTypeName: e.subagentType
              }),
              requestedAdditionalStoreIds: p,
              projectDetails: g,
              skills: []
            }),
            v = zn();
          this.structuredLogService.info("background_composer", "CloudSubagentRunner: starting cloud subagent", {
            bcId: o,
            requestId: v,
            parentConversationId: e.parentConversationId,
            toolCallId: e.toolCallId,
            subagentType: e.subagentType
          }), this.throwIfDisposedOrStaleEpoch(t);
          let b;
          const y = performance.now();
          try {
            b = await this.aiService.backgroundComposerSyncClient.startBackgroundComposerFromSnapshot(f, {
              signal: e.abortSignal,
              headers: od(v)
            }), e4n(this.metricsService, {
              phase: "start_rpc",
              surfaceKind: n,
              durationMs: performance.now() - y,
              outcome: "ok"
            });
          } catch (x) {
            const A = U4n(x);
            throw this.structuredLogService.error("background_composer", "CloudSubagentRunner: StartBackgroundComposerFromSnapshot failed", void 0, {
              bcId: o,
              requestId: v,
              parentConversationId: e.parentConversationId,
              toolCallId: e.toolCallId,
              subagentType: e.subagentType,
              error: A
            }), new Error(lor(A, {
              bcId: o,
              requestId: v
            }), {
              cause: x
            });
          }
          const w = b.composer?.bcId || o;
          if (w !== o) throw new Error(`Cloud subagent returned unexpected agent id: ${w}`);
          const E = {
            bcId: o,
            kickoffMessageId: a,
            parentConversationId: e.parentConversationId,
            cacheEpoch: t,
            interruptedRunIds: new Set(),
            activeRuns: 0,
            nextRunId: 0,
            activeRunIds: new Set()
          };
          return this.commitCanonicalSession(E), o;
        }
        async resolveCloudStartRef(e) {
          const t = e.cloudBaseBranch?.trim();
          return t && t.length > 0 ? this.normalizeBaseBranchName(t) : await this.resolveCurrentBranch();
        }
        async resolveCurrentBranch() {
          const e = (await this.gitContextService.getCurrentBranch())?.trim() ?? "";
          if (!e) throw new Error('environment: "cloud" requires a base branch; no cloud_base_branch was provided and the current branch could not be determined.');
          return this.normalizeBaseBranchName(e);
        }
        normalizeBaseBranchName(e) {
          let t = e.trim();
          if (t.startsWith("refs/heads/") ? t = t.slice(11) : t.startsWith("heads/") ? t = t.slice(6) : t.startsWith("refs/remotes/") ? t = t.slice(13) : t.startsWith("remotes/") && (t = t.slice(8)), t.startsWith("origin/") && (t = t.slice(7)), !t || t.startsWith("-")) throw new Error(`Invalid cloud base branch: ${e}`);
          return t;
        }
        async runCloudSubagent(e, t) {
          const n = this.sessions.get(e) ?? (await this.createSessionForExistingCloudSubagent({
            ...t,
            resumeAgentId: e
          }, this.cacheEpoch));
          let i, r;
          try {
            ({
              session: i,
              runId: r
            } = this.acquireSessionForRun(n));
          } catch (s) {
            if (!Ia(s)) throw s;
            return {
              success: !1,
              composerId: e,
              error: "Cloud subagent was aborted",
              terminationReason: "aborted"
            };
          }
          try {
            let s = i.kickoffMessageId,
              o;
            return t.resumeAgentId && (s = this.prepareCloudFollowup(i), o = async a => {
              await this.submitCloudFollowup(i, t, s), a.requestReconnect();
            }), await this.runWithCompletionStream(i, t, s, r, o);
          } finally {
            this.releaseSession(i, r);
          }
        }
        isCloudSubagentOwnedByParent(e, t) {
          const n = this.sessions.get(e);
          return n ? n.parentConversationId === t : !1;
        }
        markAsInterrupted(e) {
          const t = this.sessions.get(e),
            n = t ? this.latestActiveRunId(t) : void 0;
          t !== void 0 && n !== void 0 && t.interruptedRunIds.add(n);
        }
        async abortCloudSubagent(e) {
          try {
            await XHh(this.aiService.backgroundComposerSyncClient, e);
          } finally {
            this.deleteSessionIfIdle(e);
          }
        }
        resolveCloudEnvironment(e) {
          const t = e.parentConversationId ? this.agentRepositoryService.getAgentHeader(e.parentConversationId) : void 0,
            n = t ? RNe(t.trackedGitRepos.value) : [],
            i = n.length > 0 ? n : this.getWorkspaceRepoUrls(),
            r = [...new Set(i.map(a => a0(a)).filter(Boolean))];
          if (r.length !== 1) throw new Error(`environment: "cloud" requires exactly one known git remote for the parent workspace; found ${r.length}.`);
          const s = r[0],
            o = Doe(s);
          if (!o) throw new Error(`environment: "cloud" could not normalize git remote: ${s}`);
          return {
            repoUrl: s,
            fullRepoUrl: o
          };
        }
        getWorkspaceRepoUrls() {
          const e = fS(this.workspaceContextService.getWorkspace());
          return kzt(this.workspaceMetadataService.getMetadata(e));
        }
        async createSessionForExistingCloudSubagent(e, t) {
          const n = e.resumeAgentId;
          if (!n) throw new Error("Missing cloud subagent id.");
          return await this.assertCloudSubagentBelongsToParent(n, e.parentConversationId, e.abortSignal), {
            bcId: n,
            kickoffMessageId: zn(),
            parentConversationId: e.parentConversationId,
            cacheEpoch: t,
            interruptedRunIds: new Set(),
            activeRuns: 0,
            nextRunId: 0,
            activeRunIds: new Set()
          };
        }
        async assertCloudSubagentBelongsToParent(e, t, n) {
          const i = t.trim();
          if (!i) throw new Error("Missing parent conversation id for cloud subagent resume.");
          const r = zn();
          let s;
          try {
            s = await this.aiService.backgroundComposerSyncClient.getBackgroundComposerInfo(new Y8e({
              bcId: e,
              includeDiff: !1,
              doNotThrowIfSetupNotFinished: !0
            }), {
              signal: n,
              headers: od(r)
            });
          } catch (a) {
            const c = U4n(a);
            throw this.structuredLogService.error("background_composer", "CloudSubagentRunner: GetBackgroundComposerInfo failed for resume", void 0, {
              bcId: e,
              requestId: r,
              parentConversationId: i,
              error: c
            }), new Error(lor(c, {
              bcId: e,
              requestId: r
            }), {
              cause: a
            });
          }
          const o = s.composer?.composer?.cloudSubagentParent;
          if (o?.parentAgentType !== q8e.LOCAL || o.parentAgentId.trim() !== i) throw new Error("Cloud subagent parent mismatch for resume.");
        }
        commitCanonicalSession(e) {
          const t = this.sessions.get(e.bcId);
          t !== void 0 && this.isStaleEpoch(t.cacheEpoch) && this.sessions.delete(e.bcId), this.throwIfDisposedOrStaleEpoch(e.cacheEpoch);
          const n = this.sessions.get(e.bcId) ?? e;
          return this.throwIfDisposedOrStaleEpoch(n.cacheEpoch), this.sessions.set(n.bcId, n), n;
        }
        acquireSessionForRun(e) {
          const t = this.commitCanonicalSession(e),
            n = t.nextRunId + 1;
          return t.nextRunId = n, t.activeRunIds.add(n), t.activeRuns = t.activeRunIds.size, {
            session: t,
            runId: n
          };
        }
        releaseSession(e, t) {
          e.activeRunIds.delete(t), e.activeRuns = e.activeRunIds.size, e.activeRuns === 0 && this.sessions.get(e.bcId) === e && this.sessions.delete(e.bcId);
        }
        latestActiveRunId(e) {
          let t;
          for (const n of e.activeRunIds) t = n;
          return t;
        }
        deleteSessionIfIdle(e) {
          const t = this.sessions.get(e);
          (!t || t.activeRuns === 0) && this.sessions.delete(e);
        }
        prepareCloudFollowup(e) {
          const t = zn();
          return e.kickoffMessageId = t, t;
        }
        async submitCloudFollowup(e, t, n) {
          const i = new o0({
              text: t.prompt,
              messageId: n,
              selectedContext: t.selectedContext
            }),
            {
              conversationAction: r
            } = iKt(i, void 0),
            s = await this.buildStartRequestModelFields(t.modelId, t.modelParameters),
            o = zn();
          let a = "AddAsyncFollowupBackgroundComposer",
            c = o;
          try {
            await this.aiService.backgroundComposerSyncClient.addAsyncFollowupBackgroundComposer(new NLe({
              bcId: e.bcId,
              synchronous: !1,
              followupConversationAction: r,
              followupId: n,
              followupSource: Rc.AS_SUBAGENT_FROM_LOCAL,
              modelDetails: s.legacyModelDetails,
              requestedModel: s.requestedModels[0]
            }), {
              signal: t.abortSignal,
              headers: od(o)
            }), t.interrupt && (a = "SubmitPendingFollowupNow", c = zn(), await this.aiService.backgroundComposerSyncClient.submitPendingFollowupNow(new Zqi({
              bcId: e.bcId,
              followupId: n
            }), {
              signal: t.abortSignal,
              headers: od(c)
            }));
          } catch (l) {
            const u = U4n(l);
            throw this.structuredLogService.error("background_composer", "CloudSubagentRunner: cloud subagent followup submit failed", void 0, {
              bcId: e.bcId,
              requestId: c,
              rpc: a,
              parentConversationId: e.parentConversationId,
              toolCallId: t.toolCallId,
              followupId: n,
              error: u
            }), pB_(new Error(lor(u, {
              bcId: e.bcId,
              requestId: c
            }), {
              cause: l
            }));
          }
        }
        async buildStartRequestModelFields(e, t) {
          const n = this.modelConfigService.fixupModelConfigForCurrentFlag(this.modelConfigService.getModelConfig("composer")),
            i = (t?.length ? {
              modelId: e,
              parameters: t.map(s => ({
                ...s
              }))
            } : void 0) ?? n.selectedModels?.find(s => s.modelId === e);
          if (i === void 0) return {
            requestedModels: [new LM({
              modelId: e,
              maxMode: n.maxMode
            })],
            legacyModelDetails: void 0
          };
          const r = this.modelConfigService.resolveModelParametersForSubmission(e, i.parameters, n.maxMode);
          return {
            requestedModels: [new LM({
              modelId: e,
              maxMode: n.maxMode,
              parameters: r.map(s => new NM({
                id: s.id,
                value: s.value
              }))
            })],
            legacyModelDetails: void 0
          };
        }
        createCloudStream(e, t, n) {
          const i = this.instantiationService.invokeFunction(s => s.get(zr)),
            r = new VLo(e, t.onInteractionUpdate, this.aiService, this.cloudAgentCacheService, this.structuredLogService, t.onWorkflowStatus, void 0, i, void 0, this.metricsService);
          return r.conversationStateListeners.add(t.onConversationState), this._disposed || n?.aborted ? (r.abort(), r) : (this.liveStreams.add(r), r);
        }
        releaseCloudStream(e) {
          e !== void 0 && (e.abort(), this.liveStreams.delete(e));
        }
        async runWithCompletionStream(e, t, n, i, r) {
          let s, o;
          const a = new AbortController();
          this.clearEpochAborts.add(a);
          const c = AbortSignal.any([t.abortSignal, a.signal]);
          try {
            if (this._disposed || this.isStaleEpoch(e.cacheEpoch) || c.aborted) return !this._disposed && t.abortSignal.aborted && !e.interruptedRunIds.delete(i) && (await this.abortCloudSubagent(e.bcId).catch(() => {})), {
              success: !1,
              composerId: e.bcId,
              error: "Cloud subagent was aborted",
              terminationReason: "aborted"
            };
            const l = this.createCloudTurnCompletionPromise(() => s, c, n),
              u = {
                onInteractionUpdate: b => {
                  o !== void 0 && o.applyInteractionUpdate(b, s?.getLatestOffsetKey()), l.listeners.onInteractionUpdate(b);
                },
                onWorkflowStatus: l.listeners.onWorkflowStatus,
                onConversationState: () => {
                  const b = s?.conversationState.value;
                  o !== void 0 && b !== void 0 && o.seedFromState(b, s?.getLatestOffsetKey()), l.listeners.onConversationState();
                }
              };
            s = this.createCloudStream(e.bcId, u, c), o = new R4h({
              targetMessageId: n,
              fallbackStartTurnIndex: 0,
              blobStore: s.blobStore,
              instantiationService: this.instantiationService,
              selectedContextService: this.selectedContextService,
              structuredLogService: this.structuredLogService,
              toolCallId: t.toolCallId,
              parentConversationId: e.parentConversationId
            }), await this.waitForInitialState(s, c), l.captureBaseline();
            const h = s.conversationState.value,
              p = h?.turns.length ?? 0;
            o.setFallbackStartTurnIndex(p), h !== void 0 && (await o.seedFromState(h, s.getLatestOffsetKey())), await r?.(s);
            const g = await l.promise;
            await o.whenIdle();
            const f = o.getFinalMessage();
            if (f !== void 0) return {
              success: !0,
              composerId: e.bcId,
              finalMessage: f,
              toolCallCount: o.getToolCallCount(),
              terminationReason: "completed"
            };
            const v = await this.extractResultFromState(t, s, g.state, n, g.baselineTurnCount);
            return {
              success: !0,
              composerId: e.bcId,
              finalMessage: v.finalMessage,
              toolCallCount: v.toolCallCount,
              terminationReason: "completed"
            };
          } catch (l) {
            if (c.aborted) return t.abortSignal.aborted && !e.interruptedRunIds.delete(i) && (await this.abortCloudSubagent(e.bcId).catch(() => {})), {
              success: !1,
              composerId: e.bcId,
              error: "Cloud subagent was aborted",
              terminationReason: "aborted"
            };
            const u = mB_(l),
              h = u ? l instanceof Error ? l.message : String(l) : U4n(l);
            return this.structuredLogService.error("background_composer", "CloudSubagentRunner: cloud subagent run failed", void 0, {
              bcId: e.bcId,
              streamRequestId: s?.requestId,
              parentConversationId: e.parentConversationId,
              toolCallId: t.toolCallId,
              subagentType: t.subagentType,
              error: h
            }), {
              success: !1,
              composerId: e.bcId,
              error: u ? h : lor(h, {
                bcId: e.bcId,
                requestId: s?.requestId
              }),
              terminationReason: "error"
            };
          } finally {
            e.interruptedRunIds.delete(i), this.clearEpochAborts.delete(a), this.releaseCloudStream(s);
          }
        }
        createCloudTurnCompletionPromise(e, t, n) {
          let i = !1,
            r = !1,
            s = !1,
            o = -1,
            a,
            c = !1,
            l = !1,
            u = !1,
            h,
            p;
          const g = new Promise((D, L) => {
              h = D, p = L;
            }),
            f = () => {
              if (o >= 0) return;
              o = e().conversationState.value?.turns.length ?? 0;
            },
            v = () => {
              if (i || !s || !r) return;
              const D = e().conversationState.value ?? new ig(),
                L = Math.max(0, o);
              (a !== void 0 && D.turns.length > a || D.turns.length > L) && (i = !0, h({
                state: D,
                baselineTurnCount: a !== void 0 ? Math.min(L, a) : L
              }));
            },
            b = D => {
              i || (i = !0, p(new Error(D)));
            },
            y = () => {
              u && (s = !0, u = !1), v();
            },
            w = async D => {
              if (a !== void 0) return r = !0, !0;
              if (c) return l = !0, !1;
              c = !0;
              try {
                const L = D ?? e().conversationState.value ?? new ig(),
                  O = await this.findTargetTurnIndex(e(), L, n);
                return O !== void 0 && (a = O, r = !0, (o < 0 || O < o) && (o = O)), a !== void 0;
              } catch (L) {
                const O = L instanceof Error ? L.message : String(L);
                return b(`Failed to inspect cloud subagent conversation state: ${O}`), !1;
              } finally {
                c = !1;
                const L = l && !i && a === void 0;
                l = !1, L && w().then(O => {
                  O && y();
                });
              }
            },
            E = () => {
              (r || a !== void 0) && (u = !0);
              const D = e().conversationState.value ?? new ig();
              w(D).then(L => {
                L && (s = !0, u = !1, v());
              });
            },
            x = D => {
              if (D.message.case === "userMessageAppended") {
                D.message.value.userMessage?.messageId === n && (r = !0, w().then(L => {
                  L && y();
                }), v());
                return;
              }
              D.message.case === "turnEnded" && E();
            },
            A = D => {
              if ((D === _d.IDLE || D === _d.ARCHIVED) && E(), D === _d.ERROR || D === _d.EXPIRED) {
                const L = e().getLatestUserFacingErrorDetails();
                b(L?.errorMessage ?? `Cloud subagent ended with status ${_d[D]}`);
              }
            },
            M = () => {
              f(), (r || s) && a === void 0 && w().then(D => {
                D && y();
              }), v();
            };
          return t.addEventListener("abort", () => b("Cloud subagent was aborted"), {
            once: !0
          }), {
            promise: g,
            captureBaseline: f,
            listeners: {
              onInteractionUpdate: x,
              onWorkflowStatus: A,
              onConversationState: M
            }
          };
        }
        async findTargetTurnIndex(e, t, n) {
          return A4h(e.blobStore, t, n);
        }
        async waitForInitialState(e, t) {
          let n;
          const i = new Promise((r, s) => {
            n = setTimeout(() => s(new Error("Timed out waiting for cloud subagent initial state")), ZHh);
          });
          try {
            await Promise.race([e.ready, i, new Promise((r, s) => {
              t.addEventListener("abort", () => s(new Error("aborted")), {
                once: !0
              });
            })]);
          } finally {
            n && clearTimeout(n);
          }
        }
        async extractResultFromState(e, t, n, i, r) {
          try {
            let s,
              o = 0;
            const c = (await this.findTargetTurnIndex(t, n, i)) ?? Math.max(0, Math.min(r, n.turns.length));
            for (let l = c; l < n.turns.length; l++) {
              const u = await t.blobStore.getBlob(Vh(), n.turns[l]);
              if (!u) continue;
              const h = LG.fromBinary(u);
              if (h.turn.case === "agentConversationTurn") for (const p of h.turn.value.steps) {
                const g = await t.blobStore.getBlob(Vh(), p);
                if (!g) continue;
                const f = Pq.fromBinary(g);
                f.message.case === "assistantMessage" ? s = f.message.value.text : f.message.case === "toolCall" && o++;
              }
            }
            return {
              finalMessage: s,
              toolCallCount: o
            };
          } catch (s) {
            return this.structuredLogService.debug("background_composer", "CloudSubagentRunner: failed to extract final state", {
              error: s instanceof Error ? s.message : String(s),
              toolCallId: e.toolCallId
            }), {
              finalMessage: void 0,
              toolCallCount: 0
            };
          }
        }
      }, uor = re([C(0, ju), C(1, y1t), C(2, $f), C(3, G2), C(4, ei), C(5, Jy), C(6, Yh), C(7, wt), C(8, OZ), C(9, Gk), C(10, Xs), C(11, Qs), C(12, yp)], uor);
    }
  });
function gB_(e, t) {
  const n = e ?? [],
    i = t ?? [];
  if (n.length !== i.length) return !1;
  const r = new Map(n.map(s => [s.id, s.value]));
  return r.size !== n.length ? n.every((s, o) => s.id === i[o]?.id && s.value === i[o]?.value) : i.every(s => r.get(s.id) === s.value);
}
function JHh(e, t, n) {
  if (e.length === 0 || !t || (n?.length ?? 0) === 0) return e;
  let i = !1;
  const r = e.map(s => s.modelId !== t || (s.parameters?.length ?? 0) > 0 ? s : (i = !0, {
    ...s,
    parameters: n.map(o => ({
      ...o
    }))
  }));
  return i ? r : e;
}
var fB_ = W({
  "subagentModelParameterInheritance.js"() {
    "use strict";

    I();
  }
});
function vB_(e) {
  return e instanceof Error && /agent host (bridge disposed|provider disconnected)/i.test(e.message);
}
function eWh(e) {
  return e instanceof Error && /event stream ended before the turn completed/i.test(e.message);
}
function pOo(e) {
  return e.hasProvider === !1 || e.providerRegistrationChanged === !0;
}
function mOo(e, t) {
  return vB_(e) ? !0 : Ia(e) ? pOo(t) : !1;
}
function _B_(e, t) {
  return t.turnStarted ? !1 : mOo(e, t);
}
function bB_(e, t) {
  return !t.turnStarted || t.disposed ? !1 : mOo(e, t) ? !0 : eWh(e) && pOo(t);
}
function yB_(e, t) {
  return mOo(e, t) || t.turnStarted && eWh(e) && pOo(t);
}
function SB_(e) {
  const t = e.action.value;
  if (t !== void 0 && "requestContext" in t) return t.requestContext;
}
function kB_(e) {
  return new T1({
    action: {
      case: "resumeAction",
      value: new NGt({
        requestContext: SB_(e)
      })
    }
  });
}
function gOo(e, t = "pre_send") {
  return t === "mid_turn" ? new HM("Cursor lost its connection to the agent host during this turn; please retry.", {
    ...(e instanceof Error ? {
      cause: e
    } : {}),
    displayInfo: {
      title: "Agent connection lost",
      detail: "The connection to the agent host dropped. Click Retry to continue.",
      isRetryable: !0
    }
  }) : new HM("Cursor lost its connection to the agent host before this message was sent; please retry.", {
    ...(e instanceof Error ? {
      cause: e
    } : {}),
    displayInfo: {
      title: "Agent connection lost",
      detail: "The connection to the agent host dropped before this message was sent. Click Retry to continue.",
      isRetryable: !0
    }
  });
}
var tWh = W({
  "agentHostBridgeLoss.js"() {
    "use strict";

    I(), ii(), iH(), Md();
  }
});
function nWh(...e) {
  return e.filter(t => t !== void 0);
}
var fOo,
  dor,
  wB_ = W({
    "agentHostBridgeRecovery.js"() {
      "use strict";

      I(), iH(), Xn(), Tp(), dye(), tWh(), fOo = "agent_host.bridge_retry", dor = class {
        constructor(e, t, n, i, r) {
          this._lifetime = e, this._providerService = n, this._logService = i, this._metricsService = r, this._windowMs = t.windowMs ?? 1e4, this.maxAttempts = t.maxAttempts ?? 10, this._backoffMs = t.backoffMs ?? (t.windowMs !== void 0 ? 0 : void 0);
        }
        snapshotPresenceAtFailure(e) {
          e.providerPresentAtFailure === void 0 && (e.providerPresentAtFailure = this._providerService.hasProvider?.());
        }
        lossFlags(e) {
          const t = this._providerService.getRegistrationDiagnostics?.()?.generation;
          return {
            turnStarted: e.turnStarted,
            disposed: this._lifetime.isDisposed(),
            hasProvider: e.providerPresentAtFailure ?? this._providerService.hasProvider?.(),
            providerRegistrationChanged: e.registrationGenerationAtStart !== void 0 && t !== void 0 && t !== e.registrationGenerationAtStart
          };
        }
        isRetryableBeforeSend(e, t) {
          return _B_(e, this.lossFlags(t));
        }
        isRetryableAfterSend(e, t) {
          return bB_(e, this.lossFlags(t));
        }
        upgradeToRetriableError(e, t) {
          const n = this.lossFlags(t);
          if (yB_(e, n)) return gOo(e, n.turnStarted ? "mid_turn" : "pre_send");
        }
        recordTimeout(e) {
          this._logService.warn("[AgentHostService] the agent host bridge was not recreated within the recovery window", e), this._metricsService?.increment({
            stat: fOo,
            tags: {
              outcome: "recovery_timeout"
            }
          });
        }
        async backoff(e, t) {
          const n = this._backoffMs ?? Math.min(1e3 * 2 ** e, 6e4);
          if (n <= 0) return;
          const i = AbortSignal.any(nWh(t.abortController.signal, t.conversationActionManager.signal, t.ctx.signal, this._lifetime.signal));
          await new Promise((r, s) => {
            if (i.aborted) {
              s(new vb("Cancelled during backoff"));
              return;
            }
            const o = setTimeout(() => {
              i.removeEventListener("abort", a), r();
            }, n);
            function a() {
              clearTimeout(o), s(new vb("Cancelled during backoff"));
            }
            i.addEventListener("abort", a, {
              once: !0
            });
          });
        }
        async waitForRecovery(e, t) {
          if (t(), this._providerService.hasProvider?.() === !0) return !0;
          const n = AbortSignal.any(nWh(e.abortController.signal, e.conversationActionManager.signal, e.ctx.signal, this._lifetime.signal, AbortSignal.timeout(this._windowMs)));
          try {
            return await this._providerService.waitForProviderRegistration?.(n), !0;
          } catch {
            return t(), !1;
          }
        }
      }, dor = re([C(2, hpe), C(3, Gn), C(4, yp)], dor);
    }
  });
function vOo(e, t, n, i) {
  return typeof e != "number" || !Number.isFinite(e) ? t : Math.min(i, Math.max(n, Math.floor(e)));
}
function _Oo(e) {
  const t = {
    initialTimeoutMs: rYt,
    retryTimeoutMs: F4n,
    maxAttempts: EEe
  };
  if (e === void 0) return t;
  try {
    const n = e.getDynamicConfig("agent_host_bridge_wait", {
      disableExposureLog: !0
    });
    return {
      initialTimeoutMs: vOo(n.initial_timeout_ms, t.initialTimeoutMs, 5e3, 12e4),
      retryTimeoutMs: vOo(n.retry_timeout_ms, t.retryTimeoutMs, 1e3, 3e4),
      maxAttempts: vOo(n.max_attempts, t.maxAttempts, 1, 20)
    };
  } catch {
    return t;
  }
}
async function bOo(e) {
  const t = e.initialTimeoutMs ?? rYt,
    n = e.retryTimeoutMs ?? F4n,
    i = Math.max(1, e.maxAttempts ?? EEe),
    r = Date.now();
  for (let s = 1; s <= i; s++) try {
    await Dhe(o => Promise.resolve(e.providerService.waitForProviderRegistration?.(o)), {
      timeoutMs: s === 1 ? t : n,
      ...(e.signal === void 0 ? {} : {
        signal: e.signal
      })
    });
    return;
  } catch (o) {
    if (!Mfo(o)) throw o;
    if (s === i) throw e.onExhausted?.({
      attempts: i,
      totalWaitMs: Date.now() - r
    }), new ECt(yOo, {
      errorType: "retriable",
      errorCode: "agent_host_bridge_unavailable"
    });
    s === 1 && e.onRetryPhaseEntered?.();
  }
}
var yOo,
  hor,
  iWh = W({
    "agentHostBridgeWait.js"() {
      "use strict";

      I(), Ov(), Xn(), Ks(), Tp(), Il(), J2o(), dye(), yOo = "Timed out waiting for the agent host bridge to register; please retry.", hor = class {
        constructor(e, t, n, i, r) {
          this._overrides = e, this._providerService = t, this._logService = n, this._metricsService = i, this._experimentService = r;
        }
        async waitUntilRegistered(e) {
          const t = _Oo(this._experimentService);
          await bOo({
            providerService: this._providerService,
            signal: e,
            initialTimeoutMs: this._overrides.initialTimeoutMs ?? t.initialTimeoutMs,
            retryTimeoutMs: this._overrides.retryTimeoutMs ?? t.retryTimeoutMs,
            maxAttempts: this._overrides.maxAttempts ?? t.maxAttempts,
            onExhausted: n => this.recordTimeout(n)
          });
        }
        recordTimeout(e) {
          const t = this._providerService.getRegistrationDiagnostics?.();
          this._logService.error(`[AgentHostService] agent host bridge registration wait exhausted (${e.attempts} attempts, ~${e.totalWaitMs}ms)`, t), this._metricsService?.increment({
            stat: "cursor.agent_host.provider_wait_timeout",
            tags: IHh("pre_send", t)
          });
        }
      }, hor = re([C(1, hpe), C(2, Gn), C(3, yp), C(4, zr)], hor);
    }
  });