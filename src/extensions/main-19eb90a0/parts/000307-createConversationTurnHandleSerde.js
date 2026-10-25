createConversationTurnHandleSerde() {
          return {
            deserialize: e => {
              const t = TS.deserialize(e);
              switch (t.turn.case) {
                case "agentConversationTurn":
                  return new Wk(this.blobStore, this.serdes, this.privacyMode, t.turn.value, this.rootPromptBuilder);
                case "shellConversationTurn":
                  return new Hk(this.blobStore, this.serdes, t.turn.value);
                default:
                  throw new Error("Invalid ConversationTurnStructure: missing turn case");
              }
            },
            serialize: e => e.serialize(),
            getBlobType: () => ({
              kind: "proto",
              typeName: "agent.v1.ConversationTurnStructure"
            })
          };
        }
        static async fromConversationStateStructure(e, t, r, n, s, o, i, c) {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const u = ek(l, (0, d.VI)(e.withName("fromConversationStateStructure")), !1),
              p = performance.now();
            let h = 0;
            const f = c?.shouldTrackAgentTypeChange ?? !1,
              y = c?.loadRootPromptBlobs ?? !0,
              w = c?.restoreBlobFetchConcurrency ?? 32,
              v = $k(r._privacyMode);
            let _ = 0,
              b = 0,
              S = 0,
              k = 0;
            const I = performance.now();
            if (y) {
              const s = (0, d.VI)(u.ctx.withName("loadRootPromptMessages")),
                o = (0, a.CI)((0, d.OA)(s.ctx), "root_prompt_message"),
                i = await (0, m.PH)(r.rootPromptMessagesJson, async e => {
                  const r = await t.getBlob(o, e);
                  if (h++, !r) return {
                    kind: "missing",
                    blobIdHex: (0, a.nj)(e)
                  };
                  try {
                    const t = v.coreMessage.deserialize(r);
                    Nk.set(t, {
                      blobId: e,
                      blobData: r
                    });
                    const n = (0, g.$P)(t, g.P$.UNSAFE_ALWAYS_ALLOWED),
                      s = function (e) {
                        const t = {
                          imageBytes: 0,
                          imagePartCount: 0
                        };
                        if (!Array.isArray(e.content)) return t;
                        for (const n of e.content) if (n && "object" == typeof n && "image" === n.type) {
                          const e = n;
                          t.imagePartCount++, t.imageBytes += "string" == typeof (r = e.image ?? e.data) ? Buffer.byteLength(r, "utf8") : r instanceof Uint8Array || r instanceof ArrayBuffer ? r.byteLength : r instanceof URL ? Buffer.byteLength(r.toString(), "utf8") : 0;
                        }
                        var r;
                        return t;
                      }(n);
                    return {
                      kind: "loaded",
                      entry: {
                        message: t,
                        plainMessage: n,
                        blobBytes: r.byteLength,
                        imageBytes: s.imageBytes,
                        imagePartCount: s.imagePartCount
                      }
                    };
                  } catch (e) {
                    return {
                      kind: "failed",
                      error: e
                    };
                  }
                }, {
                  max: w
                }),
                l = i.flatMap(e => "missing" === e.kind ? [e.blobIdHex] : []);
              if (l.length > 0) throw s.span.setAttribute("missingBlobCount", l.length), s.span.end(), new a.Bc(l);
              const p = i.find(e => "failed" === e.kind);
              if (void 0 !== p && "failed" === p.kind) throw s.span.end(), p.error;
              const f = i.flatMap(e => "loaded" === e.kind ? [e.entry] : []),
                y = f.map(({
                  message: e
                }) => e);
              if (void 0 !== c?.onRootPromptImagePresence) {
                const e = f.map(({
                  plainMessage: e
                }) => e);
                c.onRootPromptImagePresence(function (e) {
                  let t = 0;
                  for (let r = e.length - 1; r >= 0; r--) {
                    const n = e[r];
                    if (kw(n)) return {
                      containsImage: !0,
                      suffixNumberOfTurnsWithoutImages: t
                    };
                    "user" === n.role && t++;
                  }
                  return {
                    containsImage: !1,
                    suffixNumberOfTurnsWithoutImages: t
                  };
                }(e));
              }
              _ = f.reduce((e, t) => e + t.blobBytes, 0), b = f.reduce((e, t) => e + t.imageBytes, 0), S = f.reduce((e, t) => e + t.imagePartCount, 0), k = y.length;
              for (const {
                message: e,
                plainMessage: t
              } of f) Uk.set(t, e);
              n.clearMessages(), n.appendMessages(y), s.span.setAttribute("getBlobCount", h), s.span.setAttribute("rootPromptBytes", _), s.span.setAttribute("rootPromptImageBytes", b), s.span.setAttribute("rootPromptImagePartCount", S), s.span.end(), e.get(O.SP)?.({
                messageCount: k,
                bytes: _
              });
            } else n.clearMessages(), k = r.rootPromptMessagesJson.length;
            const x = performance.now() - I,
              E = (0, d.VI)(u.ctx.withName("loadFileStates")),
              C = (0, d.OA)(E.ctx),
              T = new Vk(t, r, n, s, o, c),
              P = performance.now(),
              A = r.subagentStateRefs;
            T.deferSubagentStateRefLoads ? void 0 !== A && A.size > 0 && (T.unloadedSubagentStateRefs = new Map(A)) : await T.loadSubagentStateRefs(C, A);
            const J = performance.now() - P;
            T.skippedRootPromptBlobs = !y, T.originalRootPromptMessagesJson = y ? [] : [...r.rootPromptMessagesJson];
            const R = T.agentType;
            void 0 !== i && (T.agentTypeChangedFromPersistedState = f && void 0 !== R && R !== i, T.agentType = i);
            const B = r.fileStatesV2,
              M = Array.from(B.entries()),
              q = performance.now();
            for (const [e, r] of M) {
              const n = e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
                s = r.content?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
                o = r.initialContent?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED);
              T.fileStates.set(n, {
                content: void 0 !== s ? new a.wf(a.bO, t, s) : void 0,
                initialContent: void 0 !== o ? new a.wf(a.bO, t, o) : void 0
              });
            }
            E.span.setAttribute("fileStatePathCount", M.length), E.span.end();
            const D = performance.now() - q;
            for (const e of r.readPaths) T.recordReadPath(e);
            for (const e of r.completedAskQuestionToolCallIds ?? []) T.completedAskQuestionToolCallIds.add(e);
            if (r.plans) for (const [e, t] of r.plans) T.plans.set(e, (0, Ze.hB4)(t, g.P$.UNSAFE_ALWAYS_ALLOWED));
            void 0 !== r.goalState && (T.goalState = (0, Ze.XU9)(r.goalState, g.P$.UNSAFE_ALWAYS_ALLOWED));
            const N = performance.now() - p,
              U = _ >= 2097152 || b >= 524288 || N >= 200,
              F = {
                crossed_large_threshold: U ? "true" : "false"
              },
              $ = x + D + J,
              L = Math.max(0, N - $);
            if (Jk.histogram(u.ctx, x, {
              phase: "root_prompt_messages",
              ...F
            }), Jk.histogram(u.ctx, D, {
              phase: "file_states",
              ...F
            }), Jk.histogram(u.ctx, J, {
              phase: "subagent_state_refs",
              ...F
            }), Jk.histogram(u.ctx, L, {
              phase: "other",
              ...F
            }), Ek.histogram(u.ctx, N, F), Rk.histogram(u.ctx, w), Ck.histogram(u.ctx, k, F), Tk.histogram(u.ctx, r.turns.length, F), Pk.histogram(u.ctx, M.length, F), Ak.histogram(u.ctx, _, F), U) {
              const e = process.memoryUsage();
              sk.warn(u.ctx, "Large conversation state restore", {
                restoreDurationMs: N,
                rootPromptBytes: _,
                rootPromptImageBytes: b,
                rootPromptImagePartCount: S,
                rootPromptMessageCount: k,
                turnReferenceCount: r.turns.length,
                fileStateCount: M.length,
                rss: e.rss,
                heapUsed: e.heapUsed,
                external: e.external,
                arrayBuffers: e.arrayBuffers
              });
            }
            return T;
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            tk(l);
          }
        }
        getRawPendingMessages() {
          return this.conversationStateStructure.pendingToolCalls;
        }
        getBlobStore() {
          return this.blobStore;
        }
        getProjectSendMessageToolName() {
          return this.projectSendMessageToolName;
        }
        getPrivacyMode() {
          return this.privacyMode;
        }
        assertRootPromptBlobsLoadedForFullPromptRead() {
          if (this.skippedRootPromptBlobs) throw new Error("Cannot read full root prompt messages when root prompt blobs were not loaded");
        }
        invalidateRootPromptPrefix() {
          this.skippedRootPromptBlobs && (this.rootPromptPrefixInvalidated = !0);
        }
        constructor(e, t, r, n, s, o) {
          ZS.add(this), this.blobStore = e, this.conversationStateStructure = t, this.rootPromptBuilder = r, this.formattingOptions = n, this.modelId = s, this.agentTypeChangedFromPersistedState = !1, this.isRootProjectConversation = !1, this.mentionedAgentIds = [], this.plans = new Map(), this.durableSkillBlocks = [], this.fileStates = new Map(), this.readPaths = new Set(), this.completedAskQuestionToolCallIds = new Set(), this.communicateUpdateHistory = [], this.communicateUpdateStatesByParentToolCallId = new Map(), this.backgroundSummarizationPromiseInfo = null, this.messagesUndergoingSummarization = null, this.backgroundSummarizationHasCompleted = !1, this.backgroundSummarizationGenerationDurationMs = null, this.backgroundSummarizationCancellationToken = null, this.tokenDetailsStaleAfterSummarization = !1, this.messageCountAtLastCompaction = void 0, this.recentUserMessageIds = [], this.olderAgentTurnCount = 0, this.summaryArchives = [], this.persistedSummaryArchiveBlobIds = new WeakMap(), this.pushedSummaryArchiveCounts = new WeakMap(), this.createdTurnSimulatedFields = new WeakMap(), this.selfSummaryCount = 0, this.selfSummaryInputLimitFailureTokenCount = 0, this.trackedGitRepoBranches = [], this.subagentStates = new Map(), this.subagentIdsPersistedBeforeRefLoad = new Set(), this.subagentStateSummariesBesideRefs = new Map(), this.subagentRunsByParentToolCallId = new Map(), this.subagentThreads = new Map(), this.lastSubagentByType = new Map(), this.turnUsage = {
            inputTokens: 0,
            outputTokens: 0,
            cacheReadTokens: 0,
            cacheWriteTokens: 0,
            reasoningTokens: 0
          }, this.pendingComputeStructure = null, this.skippedRootPromptBlobs = !1, this.originalRootPromptMessagesJson = [], this.rootPromptPrefixInvalidated = !1, this.privacyMode = this.conversationStateStructure._privacyMode, this.serdes = $k(this.privacyMode, !0 === o?.chunkedStepWrites ? {
            minValues: o.chunkedStepWriteMinValues ?? 1e4
          } : void 0), this.serializeSubagentStatesAsBlobRefs = !0 === o?.serializeSubagentStatesAsBlobRefs, this.inlineSubagentStateSummaries = !0 === o?.inlineSubagentStateSummaries, this.restoreBlobFetchConcurrency = o?.restoreBlobFetchConcurrency ?? 32, this.deferSubagentStateRefLoads = !0 === o?.deferSubagentStateRefLoads && !this.inlineSubagentStateSummaries, this.persistedStateHygiene = o?.persistedStateHygiene ?? {}, this.previousWorkspaceUris = this.conversationStateStructure.previousWorkspaceUris.length > 0 ? [...this.conversationStateStructure.previousWorkspaceUris] : void 0, this.trackedGitRepoBranches = (this.conversationStateStructure.trackedGitRepoBranches ?? []).map(e => ({
            repoPath: e.repoPath.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
            branchName: e.branchName
          })), this.mode = this.conversationStateStructure.mode, this.agentType = jk(this.conversationStateStructure.agentType), this.activeBranchName = this.conversationStateStructure.activeBranchName, this.isRootProjectConversation = !0 === this.conversationStateStructure.isRootProjectConversation, this.mentionedAgentIds = [...(this.conversationStateStructure.mentionedAgentIds ?? [])];
          const i = this.conversationStateStructure.durableSkillBlocks.map(e => e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)).filter(e => e.length > 0);
          this.durableSkillBlocks = i, this.durableCustomModeId = this.conversationStateStructure.durableCustomModeId?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED), this.conversationStartedTimestampMs = this.conversationStateStructure.conversationStartedTimestampMs, this.conversationStartedTimeZone = this.conversationStateStructure.conversationStartedTimeZone;
          const c = this.createConversationTurnHandleSerde();
          if (this.turns = this.conversationStateStructure.turns.map(e => new a.wf(c, this.blobStore, e)), this.todos = this.conversationStateStructure.todos.map(e => new a.wf(this.serdes.todoItem, this.blobStore, e)), this.tokenDetails = this.conversationStateStructure.tokenDetails ?? (0, Ze.zcK)(this.conversationStateStructure._privacyMode, {}), this.conversationStateStructure.summary && (this.summary = new a.wf(this.serdes.conversationSummary, this.blobStore, this.conversationStateStructure.summary)), this.conversationStateStructure.plan && (this.plan = new a.wf(this.serdes.conversationPlan, this.blobStore, this.conversationStateStructure.plan)), this.conversationStateStructure.summaryArchives && (this.summaryArchives = this.conversationStateStructure.summaryArchives.map(e => {
            const t = new a.wf(this.serdes.conversationSummaryArchive, this.blobStore, e);
            return this.persistedSummaryArchiveBlobIds.set(t, e), t;
          })), this.selfSummaryCount = this.conversationStateStructure.selfSummaryCount ?? 0, this.messageCountAtLastCompaction = this.conversationStateStructure.messageCountAtLastCompaction, this.recentUserMessageIds = [...(this.conversationStateStructure.recentUserMessageIds ?? [])], this.olderAgentTurnCount = this.conversationStateStructure.recentUserMessageIdsOlderTurnCount ?? this.turns.length, this.conversationStateStructure.subagentStates) {
            const e = this.conversationStateStructure.subagentStateRefs;
            for (const [t, r] of this.conversationStateStructure.subagentStates) {
              const n = (0, Ze.iQl)(r, g.P$.UNSAFE_ALWAYS_ALLOWED);
              !0 === e?.has(t) ? this.subagentStateSummariesBesideRefs.set(t, n) : this.subagentStates.set(t, n);
            }
          }
          if (this.conversationStateStructure.subagentRunsByParentToolCallId) for (const [e, t] of this.conversationStateStructure.subagentRunsByParentToolCallId) this.subagentRunsByParentToolCallId.set(e, (0, Ze.EvW)(t, g.P$.UNSAFE_ALWAYS_ALLOWED));
          const l = this.conversationStateStructure.subagentThreads;
          if (l instanceof Map) for (const [e, t] of l) {
            const r = wk(t);
            void 0 !== r && this.subagentThreads.set(e, r);
          } else if (void 0 !== l) for (const [e, t] of Object.entries(l)) {
            const r = wk(t);
            void 0 !== r && this.subagentThreads.set(e, r);
          }
          const u = (this.conversationStateStructure.communicateUpdateHistory ?? []).map(e => new ts.NH9({
              step: e.step.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
              messageIndex: e.messageIndex
            })),
            d = this.conversationStateStructure.communicateUpdateFinalSummary?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED),
            p = this.conversationStateStructure.communicateUpdateCompletedSubtitle?.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED);
          this.communicateUpdateHistory = u, this.communicateUpdateFinalSummary = d, this.communicateUpdateCompletedSubtitle = p;
          const m = this.conversationStateStructure.communicateUpdateStatesByParentToolCallId;
          if (m instanceof Map) for (const [e, t] of m) this.communicateUpdateStatesByParentToolCallId.set(e, new ts.RCW({
            ...bk(t)
          }));else if (void 0 !== m) for (const [e, t] of Object.entries(m)) this.communicateUpdateStatesByParentToolCallId.set(e, new ts.RCW({
            ...bk(t)
          }));
          this.computeSubagentTrackingFromTimestamps();
        }
        computeSubagentTrackingFromTimestamps() {
          const e = function (e) {
            let t,
              r = BigInt(0);
            const n = new Map();
            for (const [s, o] of e) {
              const e = o.lastUsedTimestampMs,
                i = o.subagentType;
              if (e > r && (r = e, t = s), i) {
                const t = Jy(i),
                  r = n.get(t);
                (!r || e > r.timestamp) && n.set(t, {
                  id: s,
                  timestamp: e
                });
              }
            }
            const s = new Map();
            for (const [e, {
              id: t
            }] of n) s.set(e, t);
            return {
              lastUsedSubagentId: t,
              lastSubagentByType: s
            };
          }(this.subagentStates);
          this.lastUsedSubagentId = e.lastUsedSubagentId, this.lastSubagentByType = e.lastSubagentByType;
        }
        async loadSubagentStateRefs(e, t) {
          if (void 0 === t || 0 === t.size) return;
          const r = (0, a.CI)(e, "subagent_state"),
            n = await (0, m.PH)(Array.from(t.entries()), async ([e, t]) => {
              const n = await this.blobStore.getBlob(r, t);
              if (!n) return {
                kind: "missing",
                subagentId: e,
                blobIdHex: (0, a.nj)(t)
              };
              try {
                const r = this.serdes.subagentPersistedState.deserialize(n);
                return {
                  kind: "loaded",
                  subagentId: e,
                  state: (0, Ze.iQl)(r, g.P$.UNSAFE_ALWAYS_ALLOWED),
                  blobId: t,
                  blobData: n
                };
              } catch (e) {
                return {
                  kind: "failed",
                  error: e
                };
              }
            }, {
              max: this.restoreBlobFetchConcurrency
            }),
            s = n.find(e => "failed" === e.kind);
          if (void 0 !== s && "failed" === s.kind) throw s.error;
          for (const t of n) "loaded" === t.kind ? (Fk.set(t.state, {
            blobId: t.blobId,
            blobData: t.blobData
          }), this.subagentIdsPersistedBeforeRefLoad.has(t.subagentId) || this.subagentStates.set(t.subagentId, t.state), this.subagentStateSummariesBesideRefs.delete(t.subagentId)) : "missing" === t.kind && (this.degradeMissingSubagentStateRef(e, t.subagentId, t.blobIdHex), this.subagentStateSummariesBesideRefs.delete(t.subagentId));
          this.computeSubagentTrackingFromTimestamps();
        }
        degradeMissingSubagentStateRef(e, t, r) {
          const n = this.subagentStateSummariesBesideRefs.get(t);
          let s;
          this.subagentIdsPersistedBeforeRefLoad.has(t) ? s = "superseded" : void 0 !== n ? (s = "inline", this.subagentStates.set(t, n)) : s = "dropped", (0, a.n)(e, {
            reader: "conversation_state",
            fallback: s,
            subagentId: t,
            blobIdHex: r
          });
        }
        ensureSubagentStatesLoaded(e) {
          const t = this.unloadedSubagentStateRefs;
          return void 0 === t ? Promise.resolve() : (this.subagentStateRefsLoad ??= this.loadSubagentStateRefs(e, t).then(() => {
            this.unloadedSubagentStateRefs === t && (this.unloadedSubagentStateRefs = void 0);
          }, e => {
            throw this.subagentStateRefsLoad = void 0, e;
          }), this.subagentStateRefsLoad);
        }
        isDsv3() {
          return et(this.modelId);
        }
        getOrInitializeConversationStartedDate(e, t) {
          if (void 0 !== this.conversationStartedTimestampMs) {
            if (void 0 === this.conversationStartedTimeZone) throw new Error("conversationStartedTimestampMs was set without conversationStartedTimeZone");
            return Dk(this.conversationStartedTimestampMs, this.conversationStartedTimeZone);
          }
          if (void 0 !== this.conversationStartedTimeZone) throw new Error("conversationStartedTimeZone was set without conversationStartedTimestampMs");
          const r = BigInt(t?.getTime() ?? Date.now()),
            n = function (e) {
              return e && Ok(e) ? e : Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
            }(e),
            s = Dk(r, n);
          return this.conversationStartedTimestampMs = r, this.conversationStartedTimeZone = n, s;
        }
        setTodos(e) {
          this.todos.length = 0, this.todos.push(...e.map(e => new a.aq(this.serdes.todoItem, this.blobStore, e)));
        }
        setSummary(e) {
          this.summary = new a.aq(this.serdes.conversationSummary, this.blobStore, e);
        }
        pushSummaryArchive(e) {
          const t = new a.aq(this.serdes.conversationSummaryArchive, this.blobStore, e);
          this.summaryArchives.push(t), this.pushedSummaryArchiveCounts.set(t, e.summarizedMessages.length);
        }
        readSummarizedMessageCount(e, t) {
          const r = this.pushedSummaryArchiveCounts.get(t);
          if (void 0 !== r) return r;
          const n = this.persistedSummaryArchiveBlobIds.get(t);
          return void 0 === n ? t.get(e).then(e => e.summarizedMessages.length) : this.blobStore.getBlob(e, n).then(e => {
            if (void 0 === e) throw new a.Bc([(0, a.nj)(n)]);
            return this.serdes.conversationSummaryArchive.deserialize(e).summarizedMessages.length;
          });
        }
        readUserMessageSimulatedFields(e, t) {
          const r = this.createdTurnSimulatedFields.get(t);
          return void 0 !== r ? r : t.get(e).then(async t => t instanceof Wk ? lk(await t.userMessage.get(e)) : ck);
        }
        incrementSelfSummaryCount() {
          this.selfSummaryCount++, this.clearSelfSummaryInputLimitFailureTokenCount();
        }
        resetSelfSummaryCount() {
          this.selfSummaryCount = 0;
        }
        setSelfSummaryInputLimitFailureTokenCount(e) {
          this.selfSummaryInputLimitFailureTokenCount = e;
        }
        clearSelfSummaryInputLimitFailureTokenCount() {
          this.selfSummaryInputLimitFailureTokenCount = 0;
        }
        shouldSuppressSelfSummaryAfterInputLimitFailure(e) {
          return 0 !== this.selfSummaryInputLimitFailureTokenCount && e >= this.selfSummaryInputLimitFailureTokenCount;
        }
        setPlan(e) {
          this.plan = e ? new a.aq(this.serdes.conversationPlan, this.blobStore, e) : void 0;
        }
        async getPlan(e) {
          if (this.plan) return await this.plan.get(e);
        }
        upsertPlanEntry(e) {
          this.plans.set(e.id, e);
        }
        setGoalState(e) {
          this.goalState = e;
        }
        recordFileState(e, t, r, n) {
          !function (e, t, r, n, s, o) {
            const i = e.get(r),
              a = void 0 === i ? {
                content: Lk(t, n),
                initialContent: Lk(t, s)
              } : {
                content: Lk(t, n),
                initialContent: i.initialContent
              };
            if (o) return void e.set(r, a);
            const c = Array.from(e).filter(([e]) => e !== r);
            e.clear(), e.set(r, a);
            for (const [t, r] of c) e.set(t, r);
          }(this.fileStates, this.blobStore, e, t, r, n);
        }
        async getFileState(e, t) {
          const r = this.fileStates.get(t)?.content;
          if (void 0 !== r) return r.get(e);
        }
        async hydrateUserMessageBlobText(e, t) {
          const [r, n] = await Promise.all([0 === t.text.length && void 0 !== t.textBlobId && t.textBlobId.length > 0 ? this.blobStore.getBlob(e, t.textBlobId) : Promise.resolve(void 0), (void 0 === t.richText || 0 === t.richText.length) && void 0 !== t.richTextBlobId && t.richTextBlobId.length > 0 ? this.blobStore.getBlob(e, t.richTextBlobId) : Promise.resolve(void 0)]);
          void 0 !== r ? t.text = ok.decode(r) : 0 === t.text.length && void 0 !== t.textBlobId && t.textBlobId.length > 0 && sk.warn(e, "Failed to hydrate user message text blob", {
            textBlobIdLength: t.textBlobId.length
          }), void 0 !== n ? t.richText = ok.decode(n) : (void 0 === t.richText || 0 === t.richText.length) && void 0 !== t.richTextBlobId && t.richTextBlobId.length > 0 && sk.warn(e, "Failed to hydrate user message rich text blob", {
            richTextBlobIdLength: t.richTextBlobId.length
          });
        }
        async getLastUserPromptText(e) {
          for (let t = this.turns.length - 1; t >= 0; t--) {
            const r = await this.turns[t].get(e);
            if (r instanceof Wk) {
              const t = await r.userMessage.get(e);
              if (!0 !== t.isSimulatedMsg) return t.text.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED);
            }
          }
        }
        async findUserTurnMessageIds(e, t) {
          const r = new Set();
          if (0 === t.messageIds.size) return r;
          const n = function (e, t) {
            if (0 === t.messageIds.size) return new Set();
            if (0 === e.length && 0 !== t.olderTurnCount) return;
            const r = new Set(),
              n = t.stopAtMessageId?.trim() ?? "";
            let s = !1;
            for (let o = e.length - 1; o >= 0; o--) {
              const i = e[o].trim();
              if (0 !== i.length) {
                if (t.messageIds.has(i) && (r.add(i), r.size === t.messageIds.size)) return r;
                if (n.length > 0 && i === n) {
                  s = !0;
                  break;
                }
              }
            }
            return r.size === t.messageIds.size || s || 0 === t.olderTurnCount ? r : void 0;
          }(this.recentUserMessageIds, {
            ...t,
            olderTurnCount: this.olderAgentTurnCount
          });
          if (void 0 !== n) return n;
          for (let n = this.turns.length - 1; n >= 0; n--) {
            const s = await this.turns[n].get(e);
            if (!(s instanceof Wk)) continue;
            let o = s.getInnerStructure().userMessageId?.trim() ?? "";
            if (0 === o.length && (o = (await s.userMessage.get(e)).messageId), 0 !== o.length) {
              if (t.messageIds.has(o) && (r.add(o), r.size === t.messageIds.size)) break;
              if (o === t.stopAtMessageId) break;
            }
          }
          return r;
        }
        async getUserPromptTextsByReferenceId(e) {
          const t = new Map();
          for (const r of this.turns) {
            const n = await r.get(e);
            if (!(n instanceof Wk)) continue;
            const s = await n.userMessage.get(e);
            if (!0 === s.isSimulatedMsg) continue;
            const o = s.promptReferenceId;
            void 0 === o || 0 === o.length || t.has(o) || t.set(o, s.text.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED));
          }
          return t;
        }
        async resolvePromptReferenceUserMessageMatches(e, t) {
          const r = new Set(t.filter(e => e.length > 0));
          if (0 === r.size) return [];
          const n = new Set(),
            s = [];
          for (let t = 0; t < this.turns.length; t++) {
            const o = await this.turns[t].get(e);
            if (!(o instanceof Wk)) continue;
            const i = await o.userMessage.get(e);
            if (!0 === i.isSimulatedMsg) continue;
            const a = i.promptReferenceId;
            if (void 0 !== a && 0 !== a.length && r.has(a) && !n.has(a) && (s.push({
              promptReferenceId: a,
              messageId: i.messageId,
              threadId: kk(i) ?? a,
              turnIndex: t
            }), n.add(a), n.size >= r.size)) break;
          }
          return s;
        }
        async reassignThreadIds(e, t, r) {
          if (0 !== t.size && 0 !== r.length) {
            for (const n of this.turns) {
              const s = await n.get(e);
              if (!(s instanceof Wk)) continue;
              const o = await s.userMessage.get(e),
                i = Sk(o);
              void 0 !== i && t.has(i) && i !== r && s.setUserMessage(Ik(o, r));
            }
            for (const [e, n] of this.subagentThreads) t.has(n) && n !== r && this.subagentThreads.set(e, r);
          }
        }
        async assignPromptReferenceMatchesToThread(e, t, r) {
          for (const n of t) {
            const t = this.turns[n.turnIndex];
            if (void 0 === t) continue;
            const s = await t.get(e);
            if (!(s instanceof Wk)) continue;
            const o = await s.userMessage.get(e);
            Sk(o) !== r && s.setUserMessage(Ik(o, r));
          }
        }
        async getEarliestTurnIndexByThreadId(e, t) {
          const r = new Map();
          if (0 === t.size) return r;
          for (let n = 0; n < this.turns.length; n++) {
            const s = await this.turns[n].get(e);
            if (!(s instanceof Wk)) continue;
            const o = kk(await s.userMessage.get(e));
            if (void 0 !== o && t.has(o) && !r.has(o) && (r.set(o, n), r.size >= t.size)) break;
          }
          return r;
        }
        async resolveCanonicalThreadIdForPromptReferenceMatches(e, t, r = []) {
          const n = [],
            s = e => {
              const t = wk(e);
              void 0 === t || n.includes(t) || n.push(t);
            };
          for (const e of r) s(e);
          for (const e of t) s(e.threadId);
          if (0 === n.length) return;
          const o = await this.getEarliestTurnIndexByThreadId(e, new Set(n));
          let i = n[0],
            a = o.get(i) ?? 1 / 0;
          for (const e of n.slice(1)) {
            const t = o.get(e) ?? 1 / 0;
            (t < a || t === a && e < i) && (i = e, a = t);
          }
          return i;
        }
        async canonicalizePromptReferenceMatchThreads(e) {
          const {
              ctx: t,
              matches: r,
              canonicalThreadId: n,
              additionalThreadIds: s = []
            } = e,
            o = wk(n);
          if (void 0 === o) return;
          const i = new Set();
          for (const e of s) {
            const t = wk(e);
            void 0 !== t && t !== o && i.add(t);
          }
          for (const e of r) e.threadId !== o && i.add(e.threadId);
          await this.reassignThreadIds(t, i, o), await this.assignPromptReferenceMatchesToThread(t, r, o);
        }
        getSubagentThreadId(e) {
          const t = this.subagentThreads.get(e);
          if (void 0 !== t && 0 !== t.length) return t;
        }
        setSubagentThreadId(e, t) {
          0 !== e.length && (void 0 !== t && 0 !== t.length ? this.subagentThreads.set(e, t) : this.subagentThreads.delete(e));
        }
        recordReadPath(e) {
          this.readPaths.add(e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED));
        }
        hasReadPath(e) {
          return this.readPaths.has(e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED));
        }
        hasCompletedAskQuestion(e) {
          return this.completedAskQuestionToolCallIds.has(e);
        }
        markAskQuestionCompleted(e) {
          this.completedAskQuestionToolCallIds.add(e);
        }
        retainCompletedAskQuestionReceipts(e) {
          for (const t of this.completedAskQuestionToolCallIds) e.has(t) || this.completedAskQuestionToolCallIds.delete(t);
        }
        settleRecordedAskQuestions(e, t, r) {
          if (0 === t.size) return;
          const n = this.pendingAskQuestionSettlement;
          this.pendingAskQuestionSettlement = (async () => {
            await n;
            const s = new Map(t),
              o = {
                stepReads: 400
              },
              i = Math.min(r, this.turns.length) - 1,
              a = Math.max(0, i + 1 - 20);
            let c = 0;
            try {
              for (let t = i; t >= a && !(0 === s.size || o.stepReads <= 0); t--) {
                const r = await this.turns[t].get(e);
                r instanceof Wk && (c += await r.settleAsyncAskQuestionSteps(e, s, o));
              }
            } catch (r) {
              return Mk.increment(e, t.size, {
                outcome: "error"
              }), void sk.warn(e, "Failed to record delivered answers on ask_question steps", {
                error: r
              });
            }
            c > 0 && Mk.increment(e, c, {
              outcome: "rewritten"
            });
            const l = t.size - s.size - c;
            l > 0 && Mk.increment(e, l, {
              outcome: "already_settled"
            }), s.size > 0 && Mk.increment(e, s.size, {
              outcome: o.stepReads <= 0 ? "budget_exhausted" : "not_found"
            });
          })();
        }
        appendCommunicateUpdateHistoryEntry(e) {
          const t = new ts.NH9({
              step: e.step,
              messageIndex: e.messageIndex
            }),
            r = wk(e.parentToolCallId);
          if (void 0 === r) this.communicateUpdateHistory.push(t), void 0 !== e.finalSummary && (this.communicateUpdateFinalSummary = e.finalSummary), void 0 !== e.completedSubtitle && (this.communicateUpdateCompletedSubtitle = e.completedSubtitle);else {
            const n = this.communicateUpdateStatesByParentToolCallId.get(r),
              s = [...(n?.history ?? []), t];
            this.communicateUpdateStatesByParentToolCallId.set(r, new ts.RCW({
              history: s,
              finalSummary: e.finalSummary ?? n?.finalSummary ?? void 0,
              completedSubtitle: e.completedSubtitle ?? n?.completedSubtitle ?? void 0
            }));
          }
        }
        getNextMessageIndex() {
          const e = this.rootPromptBuilder.getState().length;
          return this.skippedRootPromptBlobs ? this.originalRootPromptMessagesJson.length + e : e > 0 ? e : this.conversationStateStructure.rootPromptMessagesJson.length;
        }
        generateModeChangeContent(e, t, r) {
          const n = this.mode;
          return void 0 === n ? "" : vb(n, e, t, r);
        }
        serialize() {
          return CS.serialize((0, Ze.eqd)(this.conversationStateStructure, g.P$.UNSAFE_ALWAYS_ALLOWED));
        }
        async clearTurns() {
          this.turns.length = 0, this.recentUserMessageIds.length = 0, this.olderAgentTurnCount = 0;
        }
        isMentionedAgent(e) {
          return this.mentionedAgentIds.includes(e);
        }
        recordMentionedAgentIds(e) {
          for (const t of e) {
            const e = t.agentId.trim();
            if (0 === e.length) continue;
            const r = this.mentionedAgentIds.indexOf(e);
            -1 !== r && this.mentionedAgentIds.splice(r, 1), this.mentionedAgentIds.push(e);
          }
          this.mentionedAgentIds.length > 256 && this.mentionedAgentIds.splice(0, this.mentionedAgentIds.length - 256);
        }
        async computeNewStructure(e) {
          const t = this.pendingComputeStructure,
            r = (async () => (t && (await t.catch(() => {})), await this.pendingAskQuestionSettlement, this.doComputeNewStructure(e)))();
          return this.pendingComputeStructure = r, r;
        }