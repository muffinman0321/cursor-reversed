createConversationTurnHandleSerde() {
          return {
            deserialize: e => {
              const t = JSe.deserialize(e);
              switch (t.turn.case) {
                case "agentConversationTurn":
                  return new lke(this.blobStore, this.serdes, this.privacyMode, t.turn.value, this.rootPromptBuilder);
                case "shellConversationTurn":
                  return new ake(this.blobStore, this.serdes, t.turn.value);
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
        static async fromConversationStateStructure(e, t, r, n, o, s, i, a) {
          const l = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const c = fxe(l, (0, ph.VI)(e.withName("fromConversationStateStructure")), !1),
              u = performance.now();
            let d = 0;
            const p = a?.shouldTrackAgentTypeChange ?? !1,
              h = a?.loadRootPromptBlobs ?? !0,
              m = a?.restoreBlobFetchConcurrency ?? 32,
              f = rke(r._privacyMode);
            let g = 0,
              y = 0,
              v = 0,
              w = 0;
            const b = performance.now();
            if (h) {
              const o = (0, ph.VI)(c.ctx.withName("loadRootPromptMessages")),
                s = wt((0, ph.OA)(o.ctx), "root_prompt_message"),
                i = await (0, au.PH)(r.rootPromptMessagesJson, async e => {
                  const r = await t.getBlob(s, e);
                  if (d++, !r) return {
                    kind: "missing",
                    blobIdHex: it(e)
                  };
                  try {
                    const t = f.coreMessage.deserialize(r);
                    Qxe.set(t, {
                      blobId: e,
                      blobData: r
                    });
                    const n = Dr(t, Zt.UNSAFE_ALWAYS_ALLOWED),
                      o = function (e) {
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
                        imageBytes: o.imageBytes,
                        imagePartCount: o.imagePartCount
                      }
                    };
                  } catch (e) {
                    return {
                      kind: "failed",
                      error: e
                    };
                  }
                }, {
                  max: m
                }),
                l = i.flatMap(e => "missing" === e.kind ? [e.blobIdHex] : []);
              if (l.length > 0) throw o.span.setAttribute("missingBlobCount", l.length), o.span.end(), new bt(l);
              const u = i.find(e => "failed" === e.kind);
              if (void 0 !== u && "failed" === u.kind) throw o.span.end(), u.error;
              const p = i.flatMap(e => "loaded" === e.kind ? [e.entry] : []),
                h = p.map(({
                  message: e
                }) => e);
              if (void 0 !== a?.onRootPromptImagePresence) {
                const e = p.map(({
                  plainMessage: e
                }) => e);
                a.onRootPromptImagePresence(function (e) {
                  let t = 0;
                  for (let r = e.length - 1; r >= 0; r--) {
                    const n = e[r];
                    if (zve(n)) return {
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
              g = p.reduce((e, t) => e + t.blobBytes, 0), y = p.reduce((e, t) => e + t.imageBytes, 0), v = p.reduce((e, t) => e + t.imagePartCount, 0), w = h.length;
              for (const {
                message: e,
                plainMessage: t
              } of p) eke.set(t, e);
              n.clearMessages(), n.appendMessages(h), o.span.setAttribute("getBlobCount", d), o.span.setAttribute("rootPromptBytes", g), o.span.setAttribute("rootPromptImageBytes", y), o.span.setAttribute("rootPromptImagePartCount", v), o.span.end(), e.get(Am)?.({
                messageCount: w,
                bytes: g
              });
            } else n.clearMessages(), w = r.rootPromptMessagesJson.length;
            const _ = performance.now() - b,
              S = (0, ph.VI)(c.ctx.withName("loadFileStates")),
              x = (0, ph.OA)(S.ctx),
              k = new uke(t, r, n, o, s, a),
              T = performance.now(),
              E = r.subagentStateRefs;
            k.deferSubagentStateRefLoads ? void 0 !== E && E.size > 0 && (k.unloadedSubagentStateRefs = new Map(E)) : await k.loadSubagentStateRefs(x, E);
            const C = performance.now() - T;
            k.skippedRootPromptBlobs = !h, k.originalRootPromptMessagesJson = h ? [] : [...r.rootPromptMessagesJson];
            const I = k.agentType;
            void 0 !== i && (k.agentTypeChangedFromPersistedState = p && void 0 !== I && I !== i, k.agentType = i);
            const A = r.fileStatesV2,
              P = Array.from(A.entries()),
              M = performance.now();
            for (const [e, r] of P) {
              const n = e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
                o = r.content?.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
                s = r.initialContent?.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
              k.fileStates.set(n, {
                content: void 0 !== o ? new Lt(nt, t, o) : void 0,
                initialContent: void 0 !== s ? new Lt(nt, t, s) : void 0
              });
            }
            S.span.setAttribute("fileStatePathCount", P.length), S.span.end();
            const R = performance.now() - M;
            for (const e of r.readPaths) k.recordReadPath(e);
            for (const e of r.completedAskQuestionToolCallIds ?? []) k.completedAskQuestionToolCallIds.add(e);
            if (r.plans) for (const [e, t] of r.plans) k.plans.set(e, zz(t, Zt.UNSAFE_ALWAYS_ALLOWED));
            void 0 !== r.goalState && (k.goalState = Wz(r.goalState, Zt.UNSAFE_ALWAYS_ALLOWED));
            const O = performance.now() - u,
              D = g >= 2097152 || y >= 524288 || O >= 200,
              N = {
                crossed_large_threshold: D ? "true" : "false"
              },
              F = _ + R + C,
              L = Math.max(0, O - F);
            if (Wxe.histogram(c.ctx, _, {
              phase: "root_prompt_messages",
              ...N
            }), Wxe.histogram(c.ctx, R, {
              phase: "file_states",
              ...N
            }), Wxe.histogram(c.ctx, C, {
              phase: "subagent_state_refs",
              ...N
            }), Wxe.histogram(c.ctx, L, {
              phase: "other",
              ...N
            }), qxe.histogram(c.ctx, O, N), Gxe.histogram(c.ctx, m), jxe.histogram(c.ctx, w, N), Jxe.histogram(c.ctx, r.turns.length, N), zxe.histogram(c.ctx, P.length, N), Hxe.histogram(c.ctx, g, N), D) {
              const e = process.memoryUsage();
              wxe.warn(c.ctx, "Large conversation state restore", {
                restoreDurationMs: O,
                rootPromptBytes: g,
                rootPromptImageBytes: y,
                rootPromptImagePartCount: v,
                rootPromptMessageCount: w,
                turnReferenceCount: r.turns.length,
                fileStateCount: P.length,
                rss: e.rss,
                heapUsed: e.heapUsed,
                external: e.external,
                arrayBuffers: e.arrayBuffers
              });
            }
            return k;
          } catch (e) {
            l.error = e, l.hasError = !0;
          } finally {
            gxe(l);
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
        constructor(e, t, r, n, o, s) {
          pxe.add(this), this.blobStore = e, this.conversationStateStructure = t, this.rootPromptBuilder = r, this.formattingOptions = n, this.modelId = o, this.agentTypeChangedFromPersistedState = !1, this.isRootProjectConversation = !1, this.mentionedAgentIds = [], this.plans = new Map(), this.durableSkillBlocks = [], this.fileStates = new Map(), this.readPaths = new Set(), this.completedAskQuestionToolCallIds = new Set(), this.communicateUpdateHistory = [], this.communicateUpdateStatesByParentToolCallId = new Map(), this.backgroundSummarizationPromiseInfo = null, this.messagesUndergoingSummarization = null, this.backgroundSummarizationHasCompleted = !1, this.backgroundSummarizationGenerationDurationMs = null, this.backgroundSummarizationCancellationToken = null, this.tokenDetailsStaleAfterSummarization = !1, this.messageCountAtLastCompaction = void 0, this.recentUserMessageIds = [], this.olderAgentTurnCount = 0, this.summaryArchives = [], this.persistedSummaryArchiveBlobIds = new WeakMap(), this.pushedSummaryArchiveCounts = new WeakMap(), this.createdTurnSimulatedFields = new WeakMap(), this.selfSummaryCount = 0, this.selfSummaryInputLimitFailureTokenCount = 0, this.trackedGitRepoBranches = [], this.subagentStates = new Map(), this.subagentIdsPersistedBeforeRefLoad = new Set(), this.subagentStateSummariesBesideRefs = new Map(), this.subagentRunsByParentToolCallId = new Map(), this.subagentThreads = new Map(), this.lastSubagentByType = new Map(), this.turnUsage = {
            inputTokens: 0,
            outputTokens: 0,
            cacheReadTokens: 0,
            cacheWriteTokens: 0,
            reasoningTokens: 0
          }, this.pendingComputeStructure = null, this.skippedRootPromptBlobs = !1, this.originalRootPromptMessagesJson = [], this.rootPromptPrefixInvalidated = !1, this.privacyMode = this.conversationStateStructure._privacyMode, this.serdes = rke(this.privacyMode, !0 === s?.chunkedStepWrites ? {
            minValues: s.chunkedStepWriteMinValues ?? 1e4
          } : void 0), this.serializeSubagentStatesAsBlobRefs = !0 === s?.serializeSubagentStatesAsBlobRefs, this.inlineSubagentStateSummaries = !0 === s?.inlineSubagentStateSummaries, this.restoreBlobFetchConcurrency = s?.restoreBlobFetchConcurrency ?? 32, this.deferSubagentStateRefLoads = !0 === s?.deferSubagentStateRefLoads && !this.inlineSubagentStateSummaries, this.persistedStateHygiene = s?.persistedStateHygiene ?? {}, this.previousWorkspaceUris = this.conversationStateStructure.previousWorkspaceUris.length > 0 ? [...this.conversationStateStructure.previousWorkspaceUris] : void 0, this.trackedGitRepoBranches = (this.conversationStateStructure.trackedGitRepoBranches ?? []).map(e => ({
            repoPath: e.repoPath.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
            branchName: e.branchName
          })), this.mode = this.conversationStateStructure.mode, this.agentType = oke(this.conversationStateStructure.agentType), this.activeBranchName = this.conversationStateStructure.activeBranchName, this.isRootProjectConversation = !0 === this.conversationStateStructure.isRootProjectConversation, this.mentionedAgentIds = [...(this.conversationStateStructure.mentionedAgentIds ?? [])];
          const i = this.conversationStateStructure.durableSkillBlocks.map(e => e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)).filter(e => e.length > 0);
          this.durableSkillBlocks = i, this.durableCustomModeId = this.conversationStateStructure.durableCustomModeId?.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED), this.conversationStartedTimestampMs = this.conversationStateStructure.conversationStartedTimestampMs, this.conversationStartedTimeZone = this.conversationStateStructure.conversationStartedTimeZone;
          const a = this.createConversationTurnHandleSerde();
          if (this.turns = this.conversationStateStructure.turns.map(e => new Lt(a, this.blobStore, e)), this.todos = this.conversationStateStructure.todos.map(e => new Lt(this.serdes.todoItem, this.blobStore, e)), this.tokenDetails = this.conversationStateStructure.tokenDetails ?? sH(this.conversationStateStructure._privacyMode, {}), this.conversationStateStructure.summary && (this.summary = new Lt(this.serdes.conversationSummary, this.blobStore, this.conversationStateStructure.summary)), this.conversationStateStructure.plan && (this.plan = new Lt(this.serdes.conversationPlan, this.blobStore, this.conversationStateStructure.plan)), this.conversationStateStructure.summaryArchives && (this.summaryArchives = this.conversationStateStructure.summaryArchives.map(e => {
            const t = new Lt(this.serdes.conversationSummaryArchive, this.blobStore, e);
            return this.persistedSummaryArchiveBlobIds.set(t, e), t;
          })), this.selfSummaryCount = this.conversationStateStructure.selfSummaryCount ?? 0, this.messageCountAtLastCompaction = this.conversationStateStructure.messageCountAtLastCompaction, this.recentUserMessageIds = [...(this.conversationStateStructure.recentUserMessageIds ?? [])], this.olderAgentTurnCount = this.conversationStateStructure.recentUserMessageIdsOlderTurnCount ?? this.turns.length, this.conversationStateStructure.subagentStates) {
            const e = this.conversationStateStructure.subagentStateRefs;
            for (const [t, r] of this.conversationStateStructure.subagentStates) {
              const n = fH(r, Zt.UNSAFE_ALWAYS_ALLOWED);
              !0 === e?.has(t) ? this.subagentStateSummariesBesideRefs.set(t, n) : this.subagentStates.set(t, n);
            }
          }
          if (this.conversationStateStructure.subagentRunsByParentToolCallId) for (const [e, t] of this.conversationStateStructure.subagentRunsByParentToolCallId) this.subagentRunsByParentToolCallId.set(e, Kj(t, Zt.UNSAFE_ALWAYS_ALLOWED));
          const l = this.conversationStateStructure.subagentThreads;
          if (l instanceof Map) for (const [e, t] of l) {
            const r = Oxe(t);
            void 0 !== r && this.subagentThreads.set(e, r);
          } else if (void 0 !== l) for (const [e, t] of Object.entries(l)) {
            const r = Oxe(t);
            void 0 !== r && this.subagentThreads.set(e, r);
          }
          const c = (this.conversationStateStructure.communicateUpdateHistory ?? []).map(e => new X.NH9({
              step: e.step.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
              messageIndex: e.messageIndex
            })),
            u = this.conversationStateStructure.communicateUpdateFinalSummary?.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED),
            d = this.conversationStateStructure.communicateUpdateCompletedSubtitle?.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
          this.communicateUpdateHistory = c, this.communicateUpdateFinalSummary = u, this.communicateUpdateCompletedSubtitle = d;
          const p = this.conversationStateStructure.communicateUpdateStatesByParentToolCallId;
          if (p instanceof Map) for (const [e, t] of p) this.communicateUpdateStatesByParentToolCallId.set(e, new X.RCW({
            ...Fxe(t)
          }));else if (void 0 !== p) for (const [e, t] of Object.entries(p)) this.communicateUpdateStatesByParentToolCallId.set(e, new X.RCW({
            ...Fxe(t)
          }));
          this.computeSubagentTrackingFromTimestamps();
        }
        computeSubagentTrackingFromTimestamps() {
          const e = function (e) {
            let t,
              r = BigInt(0);
            const n = new Map();
            for (const [o, s] of e) {
              const e = s.lastUsedTimestampMs,
                i = s.subagentType;
              if (e > r && (r = e, t = o), i) {
                const t = Qye(i),
                  r = n.get(t);
                (!r || e > r.timestamp) && n.set(t, {
                  id: o,
                  timestamp: e
                });
              }
            }
            const o = new Map();
            for (const [e, {
              id: t
            }] of n) o.set(e, t);
            return {
              lastUsedSubagentId: t,
              lastSubagentByType: o
            };
          }(this.subagentStates);
          this.lastUsedSubagentId = e.lastUsedSubagentId, this.lastSubagentByType = e.lastSubagentByType;
        }
        async loadSubagentStateRefs(e, t) {
          if (void 0 === t || 0 === t.size) return;
          const r = wt(e, "subagent_state"),
            n = await (0, au.PH)(Array.from(t.entries()), async ([e, t]) => {
              const n = await this.blobStore.getBlob(r, t);
              if (!n) return {
                kind: "missing",
                subagentId: e,
                blobIdHex: it(t)
              };
              try {
                const r = this.serdes.subagentPersistedState.deserialize(n);
                return {
                  kind: "loaded",
                  subagentId: e,
                  state: fH(r, Zt.UNSAFE_ALWAYS_ALLOWED),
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
            o = n.find(e => "failed" === e.kind);
          if (void 0 !== o && "failed" === o.kind) throw o.error;
          for (const t of n) "loaded" === t.kind ? (tke.set(t.state, {
            blobId: t.blobId,
            blobData: t.blobData
          }), this.subagentIdsPersistedBeforeRefLoad.has(t.subagentId) || this.subagentStates.set(t.subagentId, t.state), this.subagentStateSummariesBesideRefs.delete(t.subagentId)) : "missing" === t.kind && (this.degradeMissingSubagentStateRef(e, t.subagentId, t.blobIdHex), this.subagentStateSummariesBesideRefs.delete(t.subagentId));
          this.computeSubagentTrackingFromTimestamps();
        }
        degradeMissingSubagentStateRef(e, t, r) {
          const n = this.subagentStateSummariesBesideRefs.get(t);
          let o;
          this.subagentIdsPersistedBeforeRefLoad.has(t) ? o = "superseded" : void 0 !== n ? (o = "inline", this.subagentStates.set(t, n)) : o = "dropped", mt(e, {
            reader: "conversation_state",
            fallback: o,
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
          return HW(this.modelId);
        }
        getOrInitializeConversationStartedDate(e, t) {
          if (void 0 !== this.conversationStartedTimestampMs) {
            if (void 0 === this.conversationStartedTimeZone) throw new Error("conversationStartedTimestampMs was set without conversationStartedTimeZone");
            return Xxe(this.conversationStartedTimestampMs, this.conversationStartedTimeZone);
          }
          if (void 0 !== this.conversationStartedTimeZone) throw new Error("conversationStartedTimeZone was set without conversationStartedTimestampMs");
          const r = BigInt(t?.getTime() ?? Date.now()),
            n = function (e) {
              return e && Zxe(e) ? e : Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
            }(e),
            o = Xxe(r, n);
          return this.conversationStartedTimestampMs = r, this.conversationStartedTimeZone = n, o;
        }
        setTodos(e) {
          this.todos.length = 0, this.todos.push(...e.map(e => new Ft(this.serdes.todoItem, this.blobStore, e)));
        }
        setSummary(e) {
          this.summary = new Ft(this.serdes.conversationSummary, this.blobStore, e);
        }
        pushSummaryArchive(e) {
          const t = new Ft(this.serdes.conversationSummaryArchive, this.blobStore, e);
          this.summaryArchives.push(t), this.pushedSummaryArchiveCounts.set(t, e.summarizedMessages.length);
        }
        readSummarizedMessageCount(e, t) {
          const r = this.pushedSummaryArchiveCounts.get(t);
          if (void 0 !== r) return r;
          const n = this.persistedSummaryArchiveBlobIds.get(t);
          return void 0 === n ? t.get(e).then(e => e.summarizedMessages.length) : this.blobStore.getBlob(e, n).then(e => {
            if (void 0 === e) throw new bt([it(n)]);
            return this.serdes.conversationSummaryArchive.deserialize(e).summarizedMessages.length;
          });
        }
        readUserMessageSimulatedFields(e, t) {
          const r = this.createdTurnSimulatedFields.get(t);
          return void 0 !== r ? r : t.get(e).then(async t => t instanceof lke ? kxe(await t.userMessage.get(e)) : xxe);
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
          this.plan = e ? new Ft(this.serdes.conversationPlan, this.blobStore, e) : void 0;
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
          !function (e, t, r, n, o, s) {
            const i = e.get(r),
              a = void 0 === i ? {
                content: nke(t, n),
                initialContent: nke(t, o)
              } : {
                content: nke(t, n),
                initialContent: i.initialContent
              };
            if (s) return void e.set(r, a);
            const l = Array.from(e).filter(([e]) => e !== r);
            e.clear(), e.set(r, a);
            for (const [t, r] of l) e.set(t, r);
          }(this.fileStates, this.blobStore, e, t, r, n);
        }
        async getFileState(e, t) {
          const r = this.fileStates.get(t)?.content;
          if (void 0 !== r) return r.get(e);
        }
        async hydrateUserMessageBlobText(e, t) {
          const [r, n] = await Promise.all([0 === t.text.length && void 0 !== t.textBlobId && t.textBlobId.length > 0 ? this.blobStore.getBlob(e, t.textBlobId) : Promise.resolve(void 0), (void 0 === t.richText || 0 === t.richText.length) && void 0 !== t.richTextBlobId && t.richTextBlobId.length > 0 ? this.blobStore.getBlob(e, t.richTextBlobId) : Promise.resolve(void 0)]);
          void 0 !== r ? t.text = bxe.decode(r) : 0 === t.text.length && void 0 !== t.textBlobId && t.textBlobId.length > 0 && wxe.warn(e, "Failed to hydrate user message text blob", {
            textBlobIdLength: t.textBlobId.length
          }), void 0 !== n ? t.richText = bxe.decode(n) : (void 0 === t.richText || 0 === t.richText.length) && void 0 !== t.richTextBlobId && t.richTextBlobId.length > 0 && wxe.warn(e, "Failed to hydrate user message rich text blob", {
            richTextBlobIdLength: t.richTextBlobId.length
          });
        }
        async getLastUserPromptText(e) {
          for (let t = this.turns.length - 1; t >= 0; t--) {
            const r = await this.turns[t].get(e);
            if (r instanceof lke) {
              const t = await r.userMessage.get(e);
              if (!0 !== t.isSimulatedMsg) return t.text.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED);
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
            let o = !1;
            for (let s = e.length - 1; s >= 0; s--) {
              const i = e[s].trim();
              if (0 !== i.length) {
                if (t.messageIds.has(i) && (r.add(i), r.size === t.messageIds.size)) return r;
                if (n.length > 0 && i === n) {
                  o = !0;
                  break;
                }
              }
            }
            return r.size === t.messageIds.size || o || 0 === t.olderTurnCount ? r : void 0;
          }(this.recentUserMessageIds, {
            ...t,
            olderTurnCount: this.olderAgentTurnCount
          });
          if (void 0 !== n) return n;
          for (let n = this.turns.length - 1; n >= 0; n--) {
            const o = await this.turns[n].get(e);
            if (!(o instanceof lke)) continue;
            let s = o.getInnerStructure().userMessageId?.trim() ?? "";
            if (0 === s.length && (s = (await o.userMessage.get(e)).messageId), 0 !== s.length) {
              if (t.messageIds.has(s) && (r.add(s), r.size === t.messageIds.size)) break;
              if (s === t.stopAtMessageId) break;
            }
          }
          return r;
        }
        async getUserPromptTextsByReferenceId(e) {
          const t = new Map();
          for (const r of this.turns) {
            const n = await r.get(e);
            if (!(n instanceof lke)) continue;
            const o = await n.userMessage.get(e);
            if (!0 === o.isSimulatedMsg) continue;
            const s = o.promptReferenceId;
            void 0 === s || 0 === s.length || t.has(s) || t.set(s, o.text.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED));
          }
          return t;
        }
        async resolvePromptReferenceUserMessageMatches(e, t) {
          const r = new Set(t.filter(e => e.length > 0));
          if (0 === r.size) return [];
          const n = new Set(),
            o = [];
          for (let t = 0; t < this.turns.length; t++) {
            const s = await this.turns[t].get(e);
            if (!(s instanceof lke)) continue;
            const i = await s.userMessage.get(e);
            if (!0 === i.isSimulatedMsg) continue;
            const a = i.promptReferenceId;
            if (void 0 !== a && 0 !== a.length && r.has(a) && !n.has(a) && (o.push({
              promptReferenceId: a,
              messageId: i.messageId,
              threadId: Uxe(i) ?? a,
              turnIndex: t
            }), n.add(a), n.size >= r.size)) break;
          }
          return o;
        }
        async reassignThreadIds(e, t, r) {
          if (0 !== t.size && 0 !== r.length) {
            for (const n of this.turns) {
              const o = await n.get(e);
              if (!(o instanceof lke)) continue;
              const s = await o.userMessage.get(e),
                i = Lxe(s);
              void 0 !== i && t.has(i) && i !== r && o.setUserMessage(Bxe(s, r));
            }
            for (const [e, n] of this.subagentThreads) t.has(n) && n !== r && this.subagentThreads.set(e, r);
          }
        }
        async assignPromptReferenceMatchesToThread(e, t, r) {
          for (const n of t) {
            const t = this.turns[n.turnIndex];
            if (void 0 === t) continue;
            const o = await t.get(e);
            if (!(o instanceof lke)) continue;
            const s = await o.userMessage.get(e);
            Lxe(s) !== r && o.setUserMessage(Bxe(s, r));
          }
        }
        async getEarliestTurnIndexByThreadId(e, t) {
          const r = new Map();
          if (0 === t.size) return r;
          for (let n = 0; n < this.turns.length; n++) {
            const o = await this.turns[n].get(e);
            if (!(o instanceof lke)) continue;
            const s = Uxe(await o.userMessage.get(e));
            if (void 0 !== s && t.has(s) && !r.has(s) && (r.set(s, n), r.size >= t.size)) break;
          }
          return r;
        }
        async resolveCanonicalThreadIdForPromptReferenceMatches(e, t, r = []) {
          const n = [],
            o = e => {
              const t = Oxe(e);
              void 0 === t || n.includes(t) || n.push(t);
            };
          for (const e of r) o(e);
          for (const e of t) o(e.threadId);
          if (0 === n.length) return;
          const s = await this.getEarliestTurnIndexByThreadId(e, new Set(n));
          let i = n[0],
            a = s.get(i) ?? 1 / 0;
          for (const e of n.slice(1)) {
            const t = s.get(e) ?? 1 / 0;
            (t < a || t === a && e < i) && (i = e, a = t);
          }
          return i;
        }
        async canonicalizePromptReferenceMatchThreads(e) {
          const {
              ctx: t,
              matches: r,
              canonicalThreadId: n,
              additionalThreadIds: o = []
            } = e,
            s = Oxe(n);
          if (void 0 === s) return;
          const i = new Set();
          for (const e of o) {
            const t = Oxe(e);
            void 0 !== t && t !== s && i.add(t);
          }
          for (const e of r) e.threadId !== s && i.add(e.threadId);
          await this.reassignThreadIds(t, i, s), await this.assignPromptReferenceMatchesToThread(t, r, s);
        }
        getSubagentThreadId(e) {
          const t = this.subagentThreads.get(e);
          if (void 0 !== t && 0 !== t.length) return t;
        }
        setSubagentThreadId(e, t) {
          0 !== e.length && (void 0 !== t && 0 !== t.length ? this.subagentThreads.set(e, t) : this.subagentThreads.delete(e));
        }
        recordReadPath(e) {
          this.readPaths.add(e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED));
        }
        hasReadPath(e) {
          return this.readPaths.has(e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED));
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
            const o = new Map(t),
              s = {
                stepReads: 400
              },
              i = Math.min(r, this.turns.length) - 1,
              a = Math.max(0, i + 1 - 20);
            let l = 0;
            try {
              for (let t = i; t >= a && !(0 === o.size || s.stepReads <= 0); t--) {
                const r = await this.turns[t].get(e);
                r instanceof lke && (l += await r.settleAsyncAskQuestionSteps(e, o, s));
              }
            } catch (r) {
              return Vxe.increment(e, t.size, {
                outcome: "error"
              }), void wxe.warn(e, "Failed to record delivered answers on ask_question steps", {
                error: r
              });
            }
            l > 0 && Vxe.increment(e, l, {
              outcome: "rewritten"
            });
            const c = t.size - o.size - l;
            c > 0 && Vxe.increment(e, c, {
              outcome: "already_settled"
            }), o.size > 0 && Vxe.increment(e, o.size, {
              outcome: s.stepReads <= 0 ? "budget_exhausted" : "not_found"
            });
          })();
        }
        appendCommunicateUpdateHistoryEntry(e) {
          const t = new X.NH9({
              step: e.step,
              messageIndex: e.messageIndex
            }),
            r = Oxe(e.parentToolCallId);
          if (void 0 === r) this.communicateUpdateHistory.push(t), void 0 !== e.finalSummary && (this.communicateUpdateFinalSummary = e.finalSummary), void 0 !== e.completedSubtitle && (this.communicateUpdateCompletedSubtitle = e.completedSubtitle);else {
            const n = this.communicateUpdateStatesByParentToolCallId.get(r),
              o = [...(n?.history ?? []), t];
            this.communicateUpdateStatesByParentToolCallId.set(r, new X.RCW({
              history: o,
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
          return void 0 === n ? "" : D_e(n, e, t, r);
        }
        serialize() {
          return jSe.serialize(wH(this.conversationStateStructure, Zt.UNSAFE_ALWAYS_ALLOWED));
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