function _d0(t) {
  return Object.defineProperty(t, SSl, {
    value: !0
  }), t;
}
function bd0(t) {
  return t instanceof Error && t[SSl] === !0;
}
function pms(t, e) {
  const n = [];
  return e.bcId && n.push(`cloud subagent ${e.bcId}`), e.requestId && n.push(`server request ID ${e.requestId}`), n.length === 0 ? t : `${t} (${n.join(", ")})`;
}
async function E9f(t, e) {
  await t.pauseBackgroundComposer(new rKa({
    bcId: e,
    source: Ll.AS_SUBAGENT_FROM_LOCAL
  }));
}
var I9f,
  j2i,
  SSl,
  mms,
  x9f = L({
    "cloudSubagentRunner.js"() {
      "use strict";

      E(), Ef(), Su(), pZ(), Hu(), bi(), Ve(), ta(), kt(), S_(), jm(), wr(), jc(), fT(), j1(), Rs(), vb(), vT(), ul(), rKt(), O2n(), Hbl(), Bh(), qf(), hle(), Io0(), bLf(), ds(), bs(), rp(), A3f(), Hl(), U2i(), _a(), I9f = 3e4, j2i = Ubl, SSl = Symbol("cloudSubagentCorrelatedError"), mms = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this.aiService = t, this.cloudAgentCacheService = e, this.agentRepositoryService = n, this.workspaceMetadataService = i, this.workspaceContextService = r, this.modelConfigService = s, this.structuredLogService = o, this.instantiationService = a, this.selectedContextService = l, this.gitContextService = c, this.cursorAuthenticationService = u, this.composerDataService = d, this.metricsService = h, this.sessions = new Map(), this.liveStreams = new Set(), this.clearEpochAborts = new Set(), this.cacheEpoch = 0, this._disposed = !1, this._register(this.cloudAgentCacheService.onWillClearAll(() => {
            this.cacheEpoch++, this.abortLiveProducersForCacheClear();
          }));
        }
        abortLiveProducersForCacheClear() {
          for (const t of this.clearEpochAborts) t.abort();
          for (const t of this.liveStreams) t.abort();
        }
        dispose() {
          this._disposed = !0, this.abortLiveProducersForCacheClear(), super.dispose();
        }
        throwIfDisposed() {
          if (this._disposed) throw new Mc();
        }
        isStaleEpoch(t) {
          return t !== this.cacheEpoch;
        }
        throwIfDisposedOrStaleEpoch(t) {
          if (this.throwIfDisposed(), this.isStaleEpoch(t)) throw new Mc();
        }
        async createOrResumeCloudSubagent(t) {
          this.throwIfDisposed();
          const e = this.cacheEpoch;
          if (t.forkAgentId) throw new Error('environment: "cloud" does not support forkAgentId/resume="self" yet.');
          if (t.continuationConfig) throw new Error('environment: "cloud" does not support continuation subagents yet.');
          if (t.resumeAgentId) {
            const o = await this.createSessionForExistingCloudSubagent(t, e);
            return this.commitCanonicalSession(o).bcId;
          }
          const n = this.composerDataService.getHandleIfLoaded(t.parentConversationId)?.data,
            i = n?.isProject === !0 ? t.parentConversationId : iIt({
              composer: n,
              getComposer: o => this.composerDataService.getHandleIfLoaded(o)?.data
            }),
            r = C3f({
              parentConversationId: t.parentConversationId,
              parentComposer: n,
              getComposer: o => this.composerDataService.getHandleIfLoaded(o)?.data
            }),
            s = performance.now();
          try {
            const o = await this.createNewCloudSubagent(t, e, r, i);
            return VRi(this.metricsService, {
              phase: "total",
              surfaceKind: r,
              durationMs: performance.now() - s,
              outcome: "ok"
            }), o;
          } catch (o) {
            throw VRi(this.metricsService, {
              phase: "total",
              surfaceKind: r,
              durationMs: performance.now() - s,
              outcome: Ra(o) ? "aborted" : "error"
            }), o;
          }
        }
        async createNewCloudSubagent(t, e, n, i) {
          const r = this.resolveCloudEnvironment(t),
            s = await this.resolveCloudStartRef(t),
            o = `bc-${xi()}`,
            a = xi(),
            l = await this.buildStartRequestModelFields(t.modelId, t.modelParameters),
            c = new Qk({
              text: t.prompt,
              messageId: a,
              selectedContext: t.selectedContext
            }),
            {
              conversationAction: u,
              startingMessageType: d
            } = n2n(c, void 0);
          let h = [];
          try {
            h = await this.instantiationService.invokeFunction(async k => {
              const w = k.get(sr),
                T = k.get(Pr);
              if (!Ghs(T)) return [];
              const I = performance.now();
              await gLf({
                commandService: w,
                experimentService: T,
                parentConversationId: t.parentConversationId,
                childConversationId: o,
                registerLocalShellMounts: !1
              }), VRi(this.metricsService, {
                phase: "store_inherit",
                surfaceKind: n,
                durationMs: performance.now() - I,
                outcome: "ok"
              });
              const A = so0(t.parentConversationId);
              i !== void 0 && !A.includes(i) && A.push(i);
              const P = performance.now();
              return await ro0({
                commandService: w,
                experimentService: T,
                agentIds: A
              }), VRi(this.metricsService, {
                phase: "store_flush",
                surfaceKind: n,
                durationMs: performance.now() - P,
                outcome: "ok"
              }), A;
            });
          } catch {}
          const p = i === void 0 ? void 0 : {
              name: this.composerDataService.getHandleIfLoaded(i)?.data.name?.trim() || void 0,
              subagent: {
                storeDir: h.includes(i) ? `${dve}/${i}` : void 0
              }
            },
            f = new qot({
              bcId: o,
              snapshotNameOrId: r.repoUrl,
              devcontainerStartingPoint: new Got({
                url: r.fullRepoUrl,
                ref: s
              }),
              snapshotWorkspaceRootPath: k8,
              returnImmediately: !0,
              repoUrl: r.fullRepoUrl,
              source: Ll.AS_SUBAGENT_FROM_LOCAL,
              autoBranch: !0,
              baseBranch: s,
              conversationAction: u,
              startingMessageType: d,
              addInitialMessageToResponses: !0,
              repositoryInfo: {
                pathEncryptionKey: "",
                shouldSyncIndex: !1
              },
              modelDetails: l.legacyModelDetails,
              requestedModels: l.requestedModels,
              teamId: this.cursorAuthenticationService.getTeamId(),
              cloudSubagentParent: new xIn({
                parentAgentId: t.parentConversationId,
                parentToolCallId: t.toolCallId,
                parentAgentType: $ot.LOCAL,
                subagentTypeName: t.subagentType
              }),
              requestedAdditionalStoreIds: h,
              projectDetails: p,
              skills: []
            }),
            g = xi();
          this.structuredLogService.info("background_composer", "CloudSubagentRunner: starting cloud subagent", {
            bcId: o,
            requestId: g,
            parentConversationId: t.parentConversationId,
            toolCallId: t.toolCallId,
            subagentType: t.subagentType
          }), this.throwIfDisposedOrStaleEpoch(e);
          let _;
          const b = performance.now();
          try {
            _ = await this.aiService.backgroundComposerSyncClient.startBackgroundComposerFromSnapshot(f, {
              signal: t.abortSignal,
              headers: bh(g)
            }), VRi(this.metricsService, {
              phase: "start_rpc",
              surfaceKind: n,
              durationMs: performance.now() - b,
              outcome: "ok"
            });
          } catch (k) {
            const w = j2i(k);
            throw this.structuredLogService.error("background_composer", "CloudSubagentRunner: StartBackgroundComposerFromSnapshot failed", void 0, {
              bcId: o,
              requestId: g,
              parentConversationId: t.parentConversationId,
              toolCallId: t.toolCallId,
              subagentType: t.subagentType,
              error: w
            }), new Error(pms(w, {
              bcId: o,
              requestId: g
            }), {
              cause: k
            });
          }
          const y = _.composer?.bcId || o;
          if (y !== o) throw new Error(`Cloud subagent returned unexpected agent id: ${y}`);
          const S = {
            bcId: o,
            kickoffMessageId: a,
            parentConversationId: t.parentConversationId,
            cacheEpoch: e,
            interruptedRunIds: new Set(),
            activeRuns: 0,
            nextRunId: 0,
            activeRunIds: new Set()
          };
          return this.commitCanonicalSession(S), o;
        }
        async resolveCloudStartRef(t) {
          const e = t.cloudBaseBranch?.trim();
          return e && e.length > 0 ? this.normalizeBaseBranchName(e) : await this.resolveCurrentBranch();
        }
        async resolveCurrentBranch() {
          const t = (await this.gitContextService.getCurrentBranch())?.trim() ?? "";
          if (!t) throw new Error('environment: "cloud" requires a base branch; no cloud_base_branch was provided and the current branch could not be determined.');
          return this.normalizeBaseBranchName(t);
        }
        normalizeBaseBranchName(t) {
          let e = t.trim();
          if (e.startsWith("refs/heads/") ? e = e.slice(11) : e.startsWith("heads/") ? e = e.slice(6) : e.startsWith("refs/remotes/") ? e = e.slice(13) : e.startsWith("remotes/") && (e = e.slice(8)), e.startsWith("origin/") && (e = e.slice(7)), !e || e.startsWith("-")) throw new Error(`Invalid cloud base branch: ${t}`);
          return e;
        }
        async runCloudSubagent(t, e) {
          const n = this.sessions.get(t) ?? (await this.createSessionForExistingCloudSubagent({
            ...e,
            resumeAgentId: t
          }, this.cacheEpoch));
          let i, r;
          try {
            ({
              session: i,
              runId: r
            } = this.acquireSessionForRun(n));
          } catch (s) {
            if (!Ra(s)) throw s;
            return {
              success: !1,
              composerId: t,
              error: "Cloud subagent was aborted",
              terminationReason: "aborted"
            };
          }
          try {
            let s = i.kickoffMessageId,
              o;
            return e.resumeAgentId && (s = this.prepareCloudFollowup(i), o = async a => {
              await this.submitCloudFollowup(i, e, s), a.requestReconnect();
            }), await this.runWithCompletionStream(i, e, s, r, o);
          } finally {
            this.releaseSession(i, r);
          }
        }
        isCloudSubagentOwnedByParent(t, e) {
          const n = this.sessions.get(t);
          return n ? n.parentConversationId === e : !1;
        }
        markAsInterrupted(t) {
          const e = this.sessions.get(t),
            n = e ? this.latestActiveRunId(e) : void 0;
          e !== void 0 && n !== void 0 && e.interruptedRunIds.add(n);
        }
        async abortCloudSubagent(t) {
          try {
            await E9f(this.aiService.backgroundComposerSyncClient, t);
          } finally {
            this.deleteSessionIfIdle(t);
          }
        }
        resolveCloudEnvironment(t) {
          const e = t.parentConversationId ? this.agentRepositoryService.getAgentHeader(t.parentConversationId) : void 0,
            n = e ? Fk(e.trackedGitRepos.value) : [],
            i = n.length > 0 ? n : this.getWorkspaceRepoUrls(),
            r = [...new Set(i.map(a => cg(a)).filter(Boolean))];
          if (r.length !== 1) throw new Error(`environment: "cloud" requires exactly one known git remote for the parent workspace; found ${r.length}.`);
          const s = r[0],
            o = EO(s);
          if (!o) throw new Error(`environment: "cloud" could not normalize git remote: ${s}`);
          return {
            repoUrl: s,
            fullRepoUrl: o
          };
        }
        getWorkspaceRepoUrls() {
          const t = _w(this.workspaceContextService.getWorkspace());
          return lle(this.workspaceMetadataService.getMetadata(t));
        }
        async createSessionForExistingCloudSubagent(t, e) {
          const n = t.resumeAgentId;
          if (!n) throw new Error("Missing cloud subagent id.");
          return await this.assertCloudSubagentBelongsToParent(n, t.parentConversationId, t.abortSignal), {
            bcId: n,
            kickoffMessageId: xi(),
            parentConversationId: t.parentConversationId,
            cacheEpoch: e,
            interruptedRunIds: new Set(),
            activeRuns: 0,
            nextRunId: 0,
            activeRunIds: new Set()
          };
        }
        async assertCloudSubagentBelongsToParent(t, e, n) {
          const i = e.trim();
          if (!i) throw new Error("Missing parent conversation id for cloud subagent resume.");
          const r = xi();
          let s;
          try {
            s = await this.aiService.backgroundComposerSyncClient.getBackgroundComposerInfo(new xqe({
              bcId: t,
              includeDiff: !1,
              doNotThrowIfSetupNotFinished: !0
            }), {
              signal: n,
              headers: bh(r)
            });
          } catch (a) {
            const l = j2i(a);
            throw this.structuredLogService.error("background_composer", "CloudSubagentRunner: GetBackgroundComposerInfo failed for resume", void 0, {
              bcId: t,
              requestId: r,
              parentConversationId: i,
              error: l
            }), new Error(pms(l, {
              bcId: t,
              requestId: r
            }), {
              cause: a
            });
          }
          const o = s.composer?.composer?.cloudSubagentParent;
          if (o?.parentAgentType !== $ot.LOCAL || o.parentAgentId.trim() !== i) throw new Error("Cloud subagent parent mismatch for resume.");
        }
        commitCanonicalSession(t) {
          const e = this.sessions.get(t.bcId);
          e !== void 0 && this.isStaleEpoch(e.cacheEpoch) && this.sessions.delete(t.bcId), this.throwIfDisposedOrStaleEpoch(t.cacheEpoch);
          const n = this.sessions.get(t.bcId) ?? t;
          return this.throwIfDisposedOrStaleEpoch(n.cacheEpoch), this.sessions.set(n.bcId, n), n;
        }
        acquireSessionForRun(t) {
          const e = this.commitCanonicalSession(t),
            n = e.nextRunId + 1;
          return e.nextRunId = n, e.activeRunIds.add(n), e.activeRuns = e.activeRunIds.size, {
            session: e,
            runId: n
          };
        }
        releaseSession(t, e) {
          t.activeRunIds.delete(e), t.activeRuns = t.activeRunIds.size, t.activeRuns === 0 && this.sessions.get(t.bcId) === t && this.sessions.delete(t.bcId);
        }
        latestActiveRunId(t) {
          let e;
          for (const n of t.activeRunIds) e = n;
          return e;
        }
        deleteSessionIfIdle(t) {
          const e = this.sessions.get(t);
          (!e || e.activeRuns === 0) && this.sessions.delete(t);
        }
        prepareCloudFollowup(t) {
          const e = xi();
          return t.kickoffMessageId = e, e;
        }
        async submitCloudFollowup(t, e, n) {
          const i = new Qk({
              text: e.prompt,
              messageId: n,
              selectedContext: e.selectedContext
            }),
            {
              conversationAction: r
            } = n2n(i, void 0),
            s = await this.buildStartRequestModelFields(e.modelId, e.modelParameters),
            o = xi();
          let a = "AddAsyncFollowupBackgroundComposer",
            l = o;
          try {
            await this.aiService.backgroundComposerSyncClient.addAsyncFollowupBackgroundComposer(new Eqe({
              bcId: t.bcId,
              synchronous: !1,
              followupConversationAction: r,
              followupId: n,
              followupSource: Ll.AS_SUBAGENT_FROM_LOCAL,
              modelDetails: s.legacyModelDetails,
              requestedModel: s.requestedModels[0]
            }), {
              signal: e.abortSignal,
              headers: bh(o)
            }), e.interrupt && (a = "SubmitPendingFollowupNow", l = xi(), await this.aiService.backgroundComposerSyncClient.submitPendingFollowupNow(new ces({
              bcId: t.bcId,
              followupId: n
            }), {
              signal: e.abortSignal,
              headers: bh(l)
            }));
          } catch (c) {
            const u = j2i(c);
            throw this.structuredLogService.error("background_composer", "CloudSubagentRunner: cloud subagent followup submit failed", void 0, {
              bcId: t.bcId,
              requestId: l,
              rpc: a,
              parentConversationId: t.parentConversationId,
              toolCallId: e.toolCallId,
              followupId: n,
              error: u
            }), _d0(new Error(pms(u, {
              bcId: t.bcId,
              requestId: l
            }), {
              cause: c
            }));
          }
        }
        async buildStartRequestModelFields(t, e) {
          const n = this.modelConfigService.fixupModelConfigForCurrentFlag(this.modelConfigService.getModelConfig("composer")),
            i = (e?.length ? {
              modelId: t,
              parameters: e.map(s => ({
                ...s
              }))
            } : void 0) ?? n.selectedModels?.find(s => s.modelId === t);
          if (i === void 0) return {
            requestedModels: [new mD({
              modelId: t,
              maxMode: n.maxMode
            })],
            legacyModelDetails: void 0
          };
          const r = this.modelConfigService.resolveModelParametersForSubmission(t, i.parameters, n.maxMode);
          return {
            requestedModels: [new mD({
              modelId: t,
              maxMode: n.maxMode,
              parameters: r.map(s => new F3({
                id: s.id,
                value: s.value
              }))
            })],
            legacyModelDetails: void 0
          };
        }
        createCloudStream(t, e, n) {
          const i = this.instantiationService.invokeFunction(s => s.get(Pr)),
            r = new Kbl(t, e.onInteractionUpdate, this.aiService, this.cloudAgentCacheService, this.structuredLogService, e.onWorkflowStatus, void 0, i, void 0, this.metricsService);
          return r.conversationStateListeners.add(e.onConversationState), this._disposed || n?.aborted ? (r.abort(), r) : (this.liveStreams.add(r), r);
        }
        releaseCloudStream(t) {
          t !== void 0 && (t.abort(), this.liveStreams.delete(t));
        }
        async runWithCompletionStream(t, e, n, i, r) {
          let s, o;
          const a = new AbortController();
          this.clearEpochAborts.add(a);
          const l = AbortSignal.any([e.abortSignal, a.signal]);
          try {
            if (this._disposed || this.isStaleEpoch(t.cacheEpoch) || l.aborted) return !this._disposed && e.abortSignal.aborted && !t.interruptedRunIds.delete(i) && (await this.abortCloudSubagent(t.bcId).catch(() => {})), {
              success: !1,
              composerId: t.bcId,
              error: "Cloud subagent was aborted",
              terminationReason: "aborted"
            };
            const c = this.createCloudTurnCompletionPromise(() => s, l, n),
              u = {
                onInteractionUpdate: _ => {
                  o !== void 0 && o.applyInteractionUpdate(_, s?.getLatestOffsetKey()), c.listeners.onInteractionUpdate(_);
                },
                onWorkflowStatus: c.listeners.onWorkflowStatus,
                onConversationState: () => {
                  const _ = s?.conversationState.value;
                  o !== void 0 && _ !== void 0 && o.seedFromState(_, s?.getLatestOffsetKey()), c.listeners.onConversationState();
                }
              };
            s = this.createCloudStream(t.bcId, u, l), o = new iOf({
              targetMessageId: n,
              fallbackStartTurnIndex: 0,
              blobStore: s.blobStore,
              instantiationService: this.instantiationService,
              selectedContextService: this.selectedContextService,
              structuredLogService: this.structuredLogService,
              toolCallId: e.toolCallId,
              parentConversationId: t.parentConversationId
            }), await this.waitForInitialState(s, l), c.captureBaseline();
            const d = s.conversationState.value,
              h = d?.turns.length ?? 0;
            o.setFallbackStartTurnIndex(h), d !== void 0 && (await o.seedFromState(d, s.getLatestOffsetKey())), await r?.(s);
            const p = await c.promise;
            await o.whenIdle();
            const f = o.getFinalMessage();
            if (f !== void 0) return {
              success: !0,
              composerId: t.bcId,
              finalMessage: f,
              toolCallCount: o.getToolCallCount(),
              terminationReason: "completed"
            };
            const g = await this.extractResultFromState(e, s, p.state, n, p.baselineTurnCount);
            return {
              success: !0,
              composerId: t.bcId,
              finalMessage: g.finalMessage,
              toolCallCount: g.toolCallCount,
              terminationReason: "completed"
            };
          } catch (c) {
            if (l.aborted) return e.abortSignal.aborted && !t.interruptedRunIds.delete(i) && (await this.abortCloudSubagent(t.bcId).catch(() => {})), {
              success: !1,
              composerId: t.bcId,
              error: "Cloud subagent was aborted",
              terminationReason: "aborted"
            };
            const u = bd0(c),
              d = u ? c instanceof Error ? c.message : String(c) : j2i(c);
            return this.structuredLogService.error("background_composer", "CloudSubagentRunner: cloud subagent run failed", void 0, {
              bcId: t.bcId,
              streamRequestId: s?.requestId,
              parentConversationId: t.parentConversationId,
              toolCallId: e.toolCallId,
              subagentType: e.subagentType,
              error: d
            }), {
              success: !1,
              composerId: t.bcId,
              error: u ? d : pms(d, {
                bcId: t.bcId,
                requestId: s?.requestId
              }),
              terminationReason: "error"
            };
          } finally {
            t.interruptedRunIds.delete(i), this.clearEpochAborts.delete(a), this.releaseCloudStream(s);
          }
        }
        createCloudTurnCompletionPromise(t, e, n) {
          let i = !1,
            r = !1,
            s = !1,
            o = -1,
            a,
            l = !1,
            c = !1,
            u = !1,
            d,
            h;
          const p = new Promise((I, A) => {
              d = I, h = A;
            }),
            f = () => {
              if (o >= 0) return;
              o = t().conversationState.value?.turns.length ?? 0;
            },
            g = () => {
              if (i || !s || !r) return;
              const I = t().conversationState.value ?? new mg(),
                A = Math.max(0, o);
              (a !== void 0 && I.turns.length > a || I.turns.length > A) && (i = !0, d({
                state: I,
                baselineTurnCount: a !== void 0 ? Math.min(A, a) : A
              }));
            },
            _ = I => {
              i || (i = !0, h(new Error(I)));
            },
            b = () => {
              u && (s = !0, u = !1), g();
            },
            y = async I => {
              if (a !== void 0) return r = !0, !0;
              if (l) return c = !0, !1;
              l = !0;
              try {
                const A = I ?? t().conversationState.value ?? new mg(),
                  P = await this.findTargetTurnIndex(t(), A, n);
                return P !== void 0 && (a = P, r = !0, (o < 0 || P < o) && (o = P)), a !== void 0;
              } catch (A) {
                const P = A instanceof Error ? A.message : String(A);
                return _(`Failed to inspect cloud subagent conversation state: ${P}`), !1;
              } finally {
                l = !1;
                const A = c && !i && a === void 0;
                c = !1, A && y().then(P => {
                  P && b();
                });
              }
            },
            S = () => {
              (r || a !== void 0) && (u = !0);
              const I = t().conversationState.value ?? new mg();
              y(I).then(A => {
                A && (s = !0, u = !1, g());
              });
            },
            k = I => {
              if (I.message.case === "userMessageAppended") {
                I.message.value.userMessage?.messageId === n && (r = !0, y().then(A => {
                  A && b();
                }), g());
                return;
              }
              I.message.case === "turnEnded" && S();
            },
            w = I => {
              if ((I === Oh.IDLE || I === Oh.ARCHIVED) && S(), I === Oh.ERROR || I === Oh.EXPIRED) {
                const A = t().getLatestUserFacingErrorDetails();
                _(A?.errorMessage ?? `Cloud subagent ended with status ${Oh[I]}`);
              }
            },
            T = () => {
              f(), (r || s) && a === void 0 && y().then(I => {
                I && b();
              }), g();
            };
          return e.addEventListener("abort", () => _("Cloud subagent was aborted"), {
            once: !0
          }), {
            promise: p,
            captureBaseline: f,
            listeners: {
              onInteractionUpdate: k,
              onWorkflowStatus: w,
              onConversationState: T
            }
          };
        }
        async findTargetTurnIndex(t, e, n) {
          return nOf(t.blobStore, e, n);
        }
        async waitForInitialState(t, e) {
          let n;
          const i = new Promise((r, s) => {
            n = setTimeout(() => s(new Error("Timed out waiting for cloud subagent initial state")), I9f);
          });
          try {
            await Promise.race([t.ready, i, new Promise((r, s) => {
              e.addEventListener("abort", () => s(new Error("aborted")), {
                once: !0
              });
            })]);
          } finally {
            n && clearTimeout(n);
          }
        }
        async extractResultFromState(t, e, n, i, r) {
          try {
            let s,
              o = 0;
            const l = (await this.findTargetTurnIndex(e, n, i)) ?? Math.max(0, Math.min(r, n.turns.length));
            for (let c = l; c < n.turns.length; c++) {
              const u = await e.blobStore.getBlob(Yp(), n.turns[c]);
              if (!u) continue;
              const d = vW.fromBinary(u);
              if (d.turn.case === "agentConversationTurn") for (const h of d.turn.value.steps) {
                const p = await e.blobStore.getBlob(Yp(), h);
                if (!p) continue;
                const f = gW.fromBinary(p);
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
              toolCallId: t.toolCallId
            }), {
              finalMessage: void 0,
              toolCallCount: 0
            };
          }
        }
      }, mms = Ae([F(0, Ql), F(1, bEt), F(2, oa), F(3, tg), F(4, kr), F(5, Om), F(6, qh), F(7, _n), F(8, TG), F(9, ob), F(10, ts), F(11, no), F(12, Mh)], mms);
    }
  });
function yd0(t, e) {
  const n = t ?? [],
    i = e ?? [];
  if (n.length !== i.length) return !1;
  const r = new Map(n.map(s => [s.id, s.value]));
  return r.size !== n.length ? n.every((s, o) => s.id === i[o]?.id && s.value === i[o]?.value) : i.every(s => r.get(s.id) === s.value);
}
function A9f(t, e, n) {
  if (t.length === 0 || !e || (n?.length ?? 0) === 0) return t;
  let i = !1;
  const r = t.map(s => s.modelId !== e || (s.parameters?.length ?? 0) > 0 ? s : (i = !0, {
    ...s,
    parameters: n.map(o => ({
      ...o
    }))
  }));
  return i ? r : t;
}
var Sd0 = L({
  "subagentModelParameterInheritance.js"() {
    "use strict";

    E();
  }
});
function kd0(t) {
  return t instanceof Error && /agent host (bridge disposed|provider disconnected)/i.test(t.message);
}
function R9f(t) {
  return t instanceof Error && /event stream ended before the turn completed/i.test(t.message);
}
function kSl(t) {
  return t.hasProvider === !1 || t.providerRegistrationChanged === !0;
}
function wSl(t, e) {
  return kd0(t) ? !0 : Ra(t) ? kSl(e) : !1;
}
function wd0(t, e) {
  return e.turnStarted ? !1 : wSl(t, e);
}
function Cd0(t, e) {
  return !e.turnStarted || e.disposed ? !1 : wSl(t, e) ? !0 : R9f(t) && kSl(e);
}
function Td0(t, e) {
  return wSl(t, e) || e.turnStarted && R9f(t) && kSl(e);
}
function Ed0(t) {
  const e = t.action.value;
  if (e !== void 0 && "requestContext" in e) return e.requestContext;
}
function Id0(t) {
  return new FI({
    action: {
      case: "resumeAction",
      value: new nvn({
        requestContext: Ed0(t)
      })
    }
  });
}
function CSl(t, e = "pre_send") {
  return e === "mid_turn" ? new uL("Cursor lost its connection to the agent host during this turn; please retry.", {
    ...(t instanceof Error ? {
      cause: t
    } : {}),
    displayInfo: {
      title: "Agent connection lost",
      detail: "The connection to the agent host dropped. Click Retry to continue.",
      isRetryable: !0
    }
  }) : new uL("Cursor lost its connection to the agent host before this message was sent; please retry.", {
    ...(t instanceof Error ? {
      cause: t
    } : {}),
    displayInfo: {
      title: "Agent connection lost",
      detail: "The connection to the agent host dropped before this message was sent. Click Retry to continue.",
      isRetryable: !0
    }
  });
}
var P9f = L({
  "agentHostBridgeLoss.js"() {
    "use strict";

    E(), bi(), dV(), Su();
  }
});
function M9f(...t) {
  return t.filter(e => e !== void 0);
}
var TSl,
  fms,
  xd0 = L({
    "agentHostBridgeRecovery.js"() {
      "use strict";

      E(), dV(), Xi(), rp(), Iie(), P9f(), TSl = "agent_host.bridge_retry", fms = class {
        constructor(t, e, n, i, r) {
          this._lifetime = t, this._providerService = n, this._logService = i, this._metricsService = r, this._windowMs = e.windowMs ?? 1e4, this.maxAttempts = e.maxAttempts ?? 10, this._backoffMs = e.backoffMs ?? (e.windowMs !== void 0 ? 0 : void 0);
        }
        snapshotPresenceAtFailure(t) {
          t.providerPresentAtFailure === void 0 && (t.providerPresentAtFailure = this._providerService.hasProvider?.());
        }
        lossFlags(t) {
          const e = this._providerService.getRegistrationDiagnostics?.()?.generation;
          return {
            turnStarted: t.turnStarted,
            disposed: this._lifetime.isDisposed(),
            hasProvider: t.providerPresentAtFailure ?? this._providerService.hasProvider?.(),
            providerRegistrationChanged: t.registrationGenerationAtStart !== void 0 && e !== void 0 && e !== t.registrationGenerationAtStart
          };
        }
        isRetryableBeforeSend(t, e) {
          return wd0(t, this.lossFlags(e));
        }
        isRetryableAfterSend(t, e) {
          return Cd0(t, this.lossFlags(e));
        }
        upgradeToRetriableError(t, e) {
          const n = this.lossFlags(e);
          if (Td0(t, n)) return CSl(t, n.turnStarted ? "mid_turn" : "pre_send");
        }
        recordTimeout(t) {
          this._logService.warn("[AgentHostService] the agent host bridge was not recreated within the recovery window", t), this._metricsService?.increment({
            stat: TSl,
            tags: {
              outcome: "recovery_timeout"
            }
          });
        }
        async backoff(t, e) {
          const n = this._backoffMs ?? Math.min(1e3 * 2 ** t, 6e4);
          if (n <= 0) return;
          const i = AbortSignal.any(M9f(e.abortController.signal, e.conversationActionManager.signal, e.ctx.signal, this._lifetime.signal));
          await new Promise((r, s) => {
            if (i.aborted) {
              s(new IS("Cancelled during backoff"));
              return;
            }
            const o = setTimeout(() => {
              i.removeEventListener("abort", a), r();
            }, n);
            function a() {
              clearTimeout(o), s(new IS("Cancelled during backoff"));
            }
            i.addEventListener("abort", a, {
              once: !0
            });
          });
        }
        async waitForRecovery(t, e) {
          if (e(), this._providerService.hasProvider?.() === !0) return !0;
          const n = AbortSignal.any(M9f(t.abortController.signal, t.conversationActionManager.signal, t.ctx.signal, this._lifetime.signal, AbortSignal.timeout(this._windowMs)));
          try {
            return await this._providerService.waitForProviderRegistration?.(n), !0;
          } catch {
            return e(), !1;
          }
        }
      }, fms = Ae([F(2, AV), F(3, Ni), F(4, Mh)], fms);
    }
  });
function ESl(t, e, n, i) {
  return typeof t != "number" || !Number.isFinite(t) ? e : Math.min(i, Math.max(n, Math.floor(t)));
}
function ISl(t) {
  const e = {
    initialTimeoutMs: lPn,
    retryTimeoutMs: O2i,
    maxAttempts: Y4e
  };
  if (t === void 0) return e;
  try {
    const n = t.getDynamicConfig("agent_host_bridge_wait", {
      disableExposureLog: !0
    });
    return {
      initialTimeoutMs: ESl(n.initial_timeout_ms, e.initialTimeoutMs, 5e3, 12e4),
      retryTimeoutMs: ESl(n.retry_timeout_ms, e.retryTimeoutMs, 1e3, 3e4),
      maxAttempts: ESl(n.max_attempts, e.maxAttempts, 1, 20)
    };
  } catch {
    return e;
  }
}
async function xSl(t) {
  const e = t.initialTimeoutMs ?? lPn,
    n = t.retryTimeoutMs ?? O2i,
    i = Math.max(1, t.maxAttempts ?? Y4e),
    r = Date.now();
  for (let s = 1; s <= i; s++) try {
    await aV(o => Promise.resolve(t.providerService.waitForProviderRegistration?.(o)), {
      timeoutMs: s === 1 ? e : n,
      ...(t.signal === void 0 ? {} : {
        signal: t.signal
      })
    });
    return;
  } catch (o) {
    if (!DJa(o)) throw o;
    if (s === i) throw t.onExhausted?.({
      attempts: i,
      totalWaitMs: Date.now() - r
    }), new uzt(ASl, {
      errorType: "retriable",
      errorCode: "agent_host_bridge_unavailable"
    });
    s === 1 && t.onRetryPhaseEntered?.();
  }
}
var ASl,
  gms,
  D9f = L({
    "agentHostBridgeWait.js"() {
      "use strict";

      E(), Kg(), Xi(), bs(), rp(), zo(), cSl(), Iie(), ASl = "Timed out waiting for the agent host bridge to register; please retry.", gms = class {
        constructor(t, e, n, i, r) {
          this._overrides = t, this._providerService = e, this._logService = n, this._metricsService = i, this._experimentService = r;
        }
        async waitUntilRegistered(t) {
          const e = ISl(this._experimentService);
          await xSl({
            providerService: this._providerService,
            signal: t,
            initialTimeoutMs: this._overrides.initialTimeoutMs ?? e.initialTimeoutMs,
            retryTimeoutMs: this._overrides.retryTimeoutMs ?? e.retryTimeoutMs,
            maxAttempts: this._overrides.maxAttempts ?? e.maxAttempts,
            onExhausted: n => this.recordTimeout(n)
          });
        }
        recordTimeout(t) {
          const e = this._providerService.getRegistrationDiagnostics?.();
          this._logService.error(`[AgentHostService] agent host bridge registration wait exhausted (${t.attempts} attempts, ~${t.totalWaitMs}ms)`, e), this._metricsService?.increment({
            stat: "cursor.agent_host.provider_wait_timeout",
            tags: i9f("pre_send", e)
          });
        }
      }, gms = Ae([F(1, AV), F(2, Ni), F(3, Mh), F(4, Pr)], gms);
    }
  });