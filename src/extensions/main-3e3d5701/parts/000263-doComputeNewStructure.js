async doComputeNewStructure(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = ere(t, (0, Ju.VI)(e.withName("computeNewStructure")), !1),
              n = r.ctx,
              s = (0, Ju.OA)(n),
              o = performance.now();
            let i = 0;
            const a = async e => await Promise.all(e.map(async e => {
                const t = Nre.get(e);
                if (void 0 !== t) return le(this.blobStore, t.blobId) || (await this.blobStore.setBlob(s, t.blobId, t.blobData)), t.blobId;
                let r;
                {
                  const t = Date.now(),
                    s = performance.now();
                  r = this.serdes.coreMessage.serialize(e);
                  const o = performance.now() - s;
                  o > 1 && (0, Ju.xd)(n.withName("serializeMessage.slow"), {
                    startTime: t,
                    attributes: {
                      serializedMessageLength: r.length,
                      durationMs: o,
                      slowThresholdMs: 1
                    }
                  }, t + o), o > 1e4 && sre.warn(n, "Serializing message took more than 10 seconds", {
                    serializedMessageLength: r.length,
                    serializationDuration: o
                  });
                }
                const o = await de(r);
                return i++, Re(this.blobStore)?.({
                  blobId: o,
                  blobType: {
                    kind: "json"
                  }
                }), await this.blobStore.setBlob(s, o, r), Nre.set(e, {
                  blobId: o,
                  blobData: r
                }), o;
              })),
              c = this.rootPromptBuilder.getState();
            r.span.setAttribute("rootPromptBlobMode", this.skippedRootPromptBlobs ? "skipped" : "loaded");
            const l = (async () => {
                if (!this.skippedRootPromptBlobs) return Jre.increment(n, 1, {
                  mode: "full"
                }), a(c);
                if (this.rootPromptPrefixInvalidated) throw Jre.increment(n, 1, {
                  mode: "invalidated"
                }), new Error("Cannot compute root prompt pass-through after root prompt prefix was invalidated");
                Jre.increment(n, 1, {
                  mode: "passthrough"
                });
                const e = await a(c);
                return [...this.originalRootPromptMessagesJson, ...e];
              })(),
              u = Promise.all(this.turns.map(e => (i++, e.writeToBlobStore(s)))),
              d = Promise.all(this.todos.map(e => (i++, e.writeToBlobStore(s))));
            let p, m, h;
            this.summary && (i++, p = this.summary.writeToBlobStore(s)), this.summaryArchives.length > 0 && (m = Promise.all(this.summaryArchives.map(e => (i++, e.writeToBlobStore(s))))), this.plan && (i++, h = this.plan.writeToBlobStore(s));
            const f = Promise.all(Array.from(this.fileStates.entries()).map(async ([e, t]) => {
              let r = Promise.resolve(void 0);
              void 0 !== t.content && (i++, r = t.content.writeToBlobStore(s));
              let n = Promise.resolve(void 0);
              void 0 !== t.initialContent && (i++, n = t.initialContent.writeToBlobStore(s));
              const [o, a] = await Promise.all([r, n]);
              return [e, new L.rhc({
                content: o,
                initialContent: a
              })];
            }));
            for (const e of [l, u, d, p, m, h, f]) e?.catch(() => {});
            const g = {},
              y = {};
            let w;
            this.serializeSubagentStatesAsBlobRefs || (await this.ensureSubagentStatesLoaded(s));
            const v = new Map(Array.from(this.unloadedSubagentStateRefs ?? []).filter(([e]) => !this.subagentIdsPersistedBeforeRefLoad.has(e)));
            if (this.serializeSubagentStatesAsBlobRefs) {
              for (const [e, t] of v) y[e] = t;
              w = Promise.all(Array.from(this.subagentStates.entries()).filter(([e]) => !v.has(e)).map(async ([e, t]) => {
                this.inlineSubagentStateSummaries && (g[e] = new L.aK_({
                  ...t,
                  conversationState: void 0
                }));
                const r = Ure.get(t);
                if (void 0 !== r) return le(this.blobStore, r.blobId) || (await this.blobStore.setBlob(s, r.blobId, r.blobData)), void (y[e] = r.blobId);
                const n = this.serdes.subagentPersistedState.serialize(W$(t, this.privacyMode)),
                  o = await de(n);
                i++, Re(this.blobStore)?.({
                  blobId: o,
                  blobType: {
                    kind: "proto",
                    typeName: "agent.v1.SubagentPersistedState"
                  }
                }), await this.blobStore.setBlob(s, o, n), Ure.set(t, {
                  blobId: o,
                  blobData: n
                }), y[e] = o;
              })).then(() => {});
            } else for (const [e, t] of this.subagentStates) g[e] = t;
            const _ = {},
              b = !0 === this.persistedStateHygiene.omitSubagentRunDetail;
            for (const [e, t] of this.subagentRunsByParentToolCallId) b && (t.detail = void 0), _[e] = t;
            const S = {};
            for (const [e, t] of this.subagentThreads) S[e] = t;
            const k = {};
            for (const [e, t] of this.communicateUpdateStatesByParentToolCallId) k[e] = new L.RCW({
              ...bre(t)
            });
            const x = {};
            for (const [e, t] of this.plans) x[e] = {
              id: t.id,
              path: t.path
            };
            await w;
            const E = await l,
              I = D$(this.tokenDetails, Xe.UNSAFE_ALWAYS_ALLOWED),
              T = {
                rootPromptMessagesJson: E,
                turns: await u,
                todos: await d,
                tokenDetails: I,
                summary: await p,
                plan: await h,
                summaryArchives: await m,
                previousWorkspaceUris: this.previousWorkspaceUris?.map(e => e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)) ?? [],
                trackedGitRepoBranches: this.trackedGitRepoBranches.map(e => ({
                  repoPath: e.repoPath,
                  branchName: e.branchName
                })),
                mode: this.mode,
                agentType: this.agentType,
                activeBranchName: this.activeBranchName,
                isRootProjectConversation: this.isRootProjectConversation || void 0,
                mentionedAgentIds: [...this.mentionedAgentIds],
                durableSkillBlocks: this.durableSkillBlocks,
                durableCustomModeId: this.durableCustomModeId,
                conversationStartedTimestampMs: this.conversationStartedTimestampMs,
                conversationStartedTimeZone: this.conversationStartedTimeZone,
                fileStatesV2: Object.fromEntries(await f),
                subagentStates: g,
                subagentStateRefs: y,
                subagentRunsByParentToolCallId: _,
                subagentThreads: S,
                selfSummaryCount: this.selfSummaryCount,
                messageCountAtLastCompaction: this.messageCountAtLastCompaction,
                recentUserMessageIds: [...this.recentUserMessageIds],
                recentUserMessageIdsOlderTurnCount: this.olderAgentTurnCount,
                readPaths: Array.from(this.readPaths),
                completedAskQuestionToolCallIds: Array.from(this.completedAskQuestionToolCallIds),
                plans: x,
                goalState: this.goalState,
                communicateUpdateHistory: this.communicateUpdateHistory.map(e => new L.NH9({
                  step: e.step,
                  messageIndex: e.messageIndex
                })),
                communicateUpdateFinalSummary: this.communicateUpdateFinalSummary,
                communicateUpdateCompletedSubtitle: this.communicateUpdateCompletedSubtitle,
                communicateUpdateStatesByParentToolCallId: k
              },
              C = new L.Y9z(T);
            !0 === this.persistedStateHygiene.stripUnsupportedPromptContextUsageTrees && Yte(C);
            const P = Y$(C, this.conversationStateStructure._privacyMode),
              A = performance.now() - o;
            return r.span.setAttribute("setBlobCount", i), r.span.setAttribute("serializeDurationMs", A), (i >= 50 || A >= 200) && sre.debug(r.ctx, "Large conversation state serialize", {
              serializeDurationMs: A,
              setBlobCount: i,
              rootPromptMessageCount: C.rootPromptMessagesJson.length,
              turnCount: C.turns.length,
              todoCount: C.todos.length,
              fileStateCount: Object.keys(C.fileStatesV2).length,
              hasSummary: void 0 !== C.summary,
              summaryArchiveCount: C.summaryArchives.length
            }), this.conversationStateStructure = P, P;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            tre(t);
          }
        }
        addTurnUsage(e) {
          this.turnUsage.inputTokens += e.inputTokens, this.turnUsage.outputTokens += e.outputTokens, this.turnUsage.cacheReadTokens += e.cacheReadTokens, this.turnUsage.cacheWriteTokens += e.cacheWriteTokens, this.turnUsage.reasoningTokens = (this.turnUsage.reasoningTokens ?? 0) + (e.reasoningTokens ?? 0);
        }
        getTurnUsageAndReset() {
          const e = {
            ...this.turnUsage
          };
          return this.turnUsage = {
            inputTokens: 0,
            outputTokens: 0,
            cacheReadTokens: 0,
            cacheWriteTokens: 0,
            reasoningTokens: 0
          }, e;
        }
        setTokenDetails(e) {
          this.tokenDetails = e, this.tokenDetailsStaleAfterSummarization = !1;
        }
        resolveTurnMode(e) {
          const t = wee(this.mode, e.mode);
          return rre(this, Qte, "m", Xte).call(this, t) ? L.xyI.AGENT : t;
        }
        resolveStepMode(e) {
          const t = (r = this.mode, n = e.mode, void 0 !== r && r !== L.xyI.UNSPECIFIED ? r : wee(r, n));
          var r, n;
          return rre(this, Qte, "m", Xte).call(this, t) ? L.xyI.AGENT : t;
        }
        setMode(e) {
          rre(this, Qte, "m", Xte).call(this, e) || this.mode === e || (this.mode = e, this.conversationStateStructure.mode = e);
        }
        hasAgentTypeChangedFromPersistedState() {
          return this.agentTypeChangedFromPersistedState;
        }
        setActiveBranchName(e) {
          this.activeBranchName = e;
        }
        setBackgroundSummarizationState(e, t, r) {
          this.backgroundSummarizationPromiseInfo = e, this.messagesUndergoingSummarization = t, this.backgroundSummarizationHasCompleted = !1, this.backgroundSummarizationCancellationToken = r;
        }
        setBackgroundSummarizationHasCompleted(e) {
          this.backgroundSummarizationHasCompleted = !0, this.backgroundSummarizationGenerationDurationMs = e;
        }
        clearBackgroundSummarizationState() {
          this.backgroundSummarizationPromiseInfo = null, this.messagesUndergoingSummarization = null, this.backgroundSummarizationHasCompleted = !1, this.backgroundSummarizationGenerationDurationMs = null, this.backgroundSummarizationCancellationToken = null;
        }
        persistSubagentState(e, t, r, n) {
          const s = BigInt(Date.now()),
            o = this.subagentStates.get(t),
            i = o?.createdTimestampMs ?? s,
            a = n.modelId ?? o?.modelId,
            c = new L.aK_({
              ...n,
              createdTimestampMs: i,
              lastUsedTimestampMs: s,
              subagentType: r,
              modelId: a
            });
          this.subagentStates.set(t, c), void 0 !== this.unloadedSubagentStateRefs && this.subagentIdsPersistedBeforeRefLoad.add(t);
          const l = B6(r);
          this.lastSubagentByType.set(l, t), this.lastUsedSubagentId = t;
        }
        recordSubagentRunCompletion(e) {
          const t = Rte(e);
          if (void 0 === t) return;
          const r = wre(e.subagentId) ?? wre(e.taskId),
            n = Mte({
              completion: e,
              existingRun: this.subagentRunsByParentToolCallId.get(t),
              persistedSubagentState: void 0 !== r ? this.subagentStates.get(this.resolveSubagentId(r) ?? r) : void 0,
              omitDetail: !0 === this.persistedStateHygiene.omitSubagentRunDetail
            });
          void 0 !== n && this.subagentRunsByParentToolCallId.set(t, n);
        }
        resolveSubagentId(e) {
          if (this.subagentStates.has(e)) return e;
          for (const [t, r] of this.subagentStates) if (r.cloudSubagent?.bcId === e) return t;
        }
        restoreSubagentState(e, t) {
          const r = this.resolveSubagentId(t);
          return void 0 !== r ? this.subagentStates.get(r) : void 0;
        }
        getSubagentIdToResume(e, t) {
          switch (t) {
            case "DEFAULT":
              return;
            case "LAST_AGENT":
              return this.lastUsedSubagentId;
            case "LAST_AGENT_SAME_TYPE":
              return this.lastSubagentByType.get(e);
            default:
              throw new Error(`Unknown resume mode: ${t}`);
          }
        }
        async createShellTurn(e, t) {
          const r = this.serdes.shellCommand.serialize(t),
            n = await de(r);
          Re(this.blobStore)?.({
            blobId: n,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ShellCommand"
            }
          }), await this.blobStore.setBlob(e, n, r);
          const s = y$(new L.qKL({
              stdout: "",
              stderr: "",
              exitCode: 0
            }), this.privacyMode),
            o = this.serdes.shellOutput.serialize(s),
            i = await de(o);
          Re(this.blobStore)?.({
            blobId: i,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ShellOutput"
            }
          }), await this.blobStore.setBlob(e, i, o);
          const a = new L.sk_({
              shellCommand: new Uint8Array(n),
              shellOutput: new Uint8Array(i)
            }),
            c = new Wre(this.blobStore, this.serdes, a);
          return this.turns.push(new qe({
            deserialize: e => {
              const t = Cte.deserialize(e);
              if ("shellConversationTurn" !== t.turn.case) throw new Error("Expected shell turn");
              return new Wre(this.blobStore, this.serdes, t.turn.value);
            },
            serialize: e => e.serialize()
          }, this.blobStore, c)), c;
        }
        async createAgentTurn(e, t, r, n, s, o) {
          const {
            turn: i
          } = await rre(this, Qte, "m", Zte).call(this, e, t, r, n, s, o, !1);
          return i;
        }
        async createBackgroundTaskCompletionTurn(e, t, r, n, s, o) {
          return await rre(this, Qte, "m", Zte).call(this, e, t, r, n, s, o, !0);
        }