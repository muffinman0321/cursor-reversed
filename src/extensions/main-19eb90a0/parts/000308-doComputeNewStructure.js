async doComputeNewStructure(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = ek(t, (0, d.VI)(e.withName("computeNewStructure")), !1),
              n = r.ctx,
              s = (0, d.OA)(n),
              o = performance.now();
            let i = 0;
            const c = async e => await Promise.all(e.map(async e => {
                const t = Nk.get(e);
                if (void 0 !== t) return (0, a.d_)(this.blobStore, t.blobId) || (await this.blobStore.setBlob(s, t.blobId, t.blobData)), t.blobId;
                let r;
                {
                  const t = Date.now(),
                    s = performance.now();
                  r = this.serdes.coreMessage.serialize(e);
                  const o = performance.now() - s;
                  o > 1 && (0, d.xd)(n.withName("serializeMessage.slow"), {
                    startTime: t,
                    attributes: {
                      serializedMessageLength: r.length,
                      durationMs: o,
                      slowThresholdMs: 1
                    }
                  }, t + o), o > 1e4 && sk.warn(n, "Serializing message took more than 10 seconds", {
                    serializedMessageLength: r.length,
                    serializationDuration: o
                  });
                }
                const o = await (0, a.Bk)(r);
                return i++, (0, a.Yy)(this.blobStore)?.({
                  blobId: o,
                  blobType: {
                    kind: "json"
                  }
                }), await this.blobStore.setBlob(s, o, r), Nk.set(e, {
                  blobId: o,
                  blobData: r
                }), o;
              })),
              l = this.rootPromptBuilder.getState();
            r.span.setAttribute("rootPromptBlobMode", this.skippedRootPromptBlobs ? "skipped" : "loaded");
            const u = (async () => {
                if (!this.skippedRootPromptBlobs) return Bk.increment(n, 1, {
                  mode: "full"
                }), c(l);
                if (this.rootPromptPrefixInvalidated) throw Bk.increment(n, 1, {
                  mode: "invalidated"
                }), new Error("Cannot compute root prompt pass-through after root prompt prefix was invalidated");
                Bk.increment(n, 1, {
                  mode: "passthrough"
                });
                const e = await c(l);
                return [...this.originalRootPromptMessagesJson, ...e];
              })(),
              p = Promise.all(this.turns.map(e => (i++, e.writeToBlobStore(s)))),
              m = Promise.all(this.todos.map(e => (i++, e.writeToBlobStore(s))));
            let h, f, y;
            this.summary && (i++, h = this.summary.writeToBlobStore(s)), this.summaryArchives.length > 0 && (f = Promise.all(this.summaryArchives.map(e => (i++, e.writeToBlobStore(s))))), this.plan && (i++, y = this.plan.writeToBlobStore(s));
            const w = Promise.all(Array.from(this.fileStates.entries()).map(async ([e, t]) => {
              let r = Promise.resolve(void 0);
              void 0 !== t.content && (i++, r = t.content.writeToBlobStore(s));
              let n = Promise.resolve(void 0);
              void 0 !== t.initialContent && (i++, n = t.initialContent.writeToBlobStore(s));
              const [o, a] = await Promise.all([r, n]);
              return [e, new ts.rhc({
                content: o,
                initialContent: a
              })];
            }));
            for (const e of [u, p, m, h, f, y, w]) e?.catch(() => {});
            const v = {},
              _ = {};
            let b;
            this.serializeSubagentStatesAsBlobRefs || (await this.ensureSubagentStatesLoaded(s));
            const S = new Map(Array.from(this.unloadedSubagentStateRefs ?? []).filter(([e]) => !this.subagentIdsPersistedBeforeRefLoad.has(e)));
            if (this.serializeSubagentStatesAsBlobRefs) {
              for (const [e, t] of S) _[e] = t;
              b = Promise.all(Array.from(this.subagentStates.entries()).filter(([e]) => !S.has(e)).map(async ([e, t]) => {
                this.inlineSubagentStateSummaries && (v[e] = new ts.aK_({
                  ...t,
                  conversationState: void 0
                }));
                const r = Fk.get(t);
                if (void 0 !== r) return (0, a.d_)(this.blobStore, r.blobId) || (await this.blobStore.setBlob(s, r.blobId, r.blobData)), void (_[e] = r.blobId);
                const n = this.serdes.subagentPersistedState.serialize((0, Ze.TnL)(t, this.privacyMode)),
                  o = await (0, a.Bk)(n);
                i++, (0, a.Yy)(this.blobStore)?.({
                  blobId: o,
                  blobType: {
                    kind: "proto",
                    typeName: "agent.v1.SubagentPersistedState"
                  }
                }), await this.blobStore.setBlob(s, o, n), Fk.set(t, {
                  blobId: o,
                  blobData: n
                }), _[e] = o;
              })).then(() => {});
            } else for (const [e, t] of this.subagentStates) v[e] = t;
            const k = {},
              I = !0 === this.persistedStateHygiene.omitSubagentRunDetail;
            for (const [e, t] of this.subagentRunsByParentToolCallId) I && (t.detail = void 0), k[e] = t;
            const x = {};
            for (const [e, t] of this.subagentThreads) x[e] = t;
            const E = {};
            for (const [e, t] of this.communicateUpdateStatesByParentToolCallId) E[e] = new ts.RCW({
              ...bk(t)
            });
            const C = {};
            for (const [e, t] of this.plans) C[e] = {
              id: t.id,
              path: t.path
            };
            await b;
            const T = await u,
              P = (0, Ze.DO4)(this.tokenDetails, g.P$.UNSAFE_ALWAYS_ALLOWED),
              A = {
                rootPromptMessagesJson: T,
                turns: await p,
                todos: await m,
                tokenDetails: P,
                summary: await h,
                plan: await y,
                summaryArchives: await f,
                previousWorkspaceUris: this.previousWorkspaceUris?.map(e => e.unwrap(g.P$.UNSAFE_ALWAYS_ALLOWED)) ?? [],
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
                fileStatesV2: Object.fromEntries(await w),
                subagentStates: v,
                subagentStateRefs: _,
                subagentRunsByParentToolCallId: k,
                subagentThreads: x,
                selfSummaryCount: this.selfSummaryCount,
                messageCountAtLastCompaction: this.messageCountAtLastCompaction,
                recentUserMessageIds: [...this.recentUserMessageIds],
                recentUserMessageIdsOlderTurnCount: this.olderAgentTurnCount,
                readPaths: Array.from(this.readPaths),
                completedAskQuestionToolCallIds: Array.from(this.completedAskQuestionToolCallIds),
                plans: C,
                goalState: this.goalState,
                communicateUpdateHistory: this.communicateUpdateHistory.map(e => new ts.NH9({
                  step: e.step,
                  messageIndex: e.messageIndex
                })),
                communicateUpdateFinalSummary: this.communicateUpdateFinalSummary,
                communicateUpdateCompletedSubtitle: this.communicateUpdateCompletedSubtitle,
                communicateUpdateStatesByParentToolCallId: E
              },
              J = new ts.Y9z(A);
            !0 === this.persistedStateHygiene.stripUnsupportedPromptContextUsageTrees && YS(J);
            const R = (0, Ze.bvF)(J, this.conversationStateStructure._privacyMode),
              B = performance.now() - o;
            return r.span.setAttribute("setBlobCount", i), r.span.setAttribute("serializeDurationMs", B), (i >= 50 || B >= 200) && sk.debug(r.ctx, "Large conversation state serialize", {
              serializeDurationMs: B,
              setBlobCount: i,
              rootPromptMessageCount: J.rootPromptMessagesJson.length,
              turnCount: J.turns.length,
              todoCount: J.todos.length,
              fileStateCount: Object.keys(J.fileStatesV2).length,
              hasSummary: void 0 !== J.summary,
              summaryArchiveCount: J.summaryArchives.length
            }), this.conversationStateStructure = R, R;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            tk(t);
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
          const t = wb(this.mode, e.mode);
          return rk(this, ZS, "m", QS).call(this, t) ? ts.xyI.AGENT : t;
        }
        resolveStepMode(e) {
          const t = (r = this.mode, n = e.mode, void 0 !== r && r !== ts.xyI.UNSPECIFIED ? r : wb(r, n));
          var r, n;
          return rk(this, ZS, "m", QS).call(this, t) ? ts.xyI.AGENT : t;
        }
        setMode(e) {
          rk(this, ZS, "m", QS).call(this, e) || this.mode === e || (this.mode = e, this.conversationStateStructure.mode = e);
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
            c = new ts.aK_({
              ...n,
              createdTimestampMs: i,
              lastUsedTimestampMs: s,
              subagentType: r,
              modelId: a
            });
          this.subagentStates.set(t, c), void 0 !== this.unloadedSubagentStateRefs && this.subagentIdsPersistedBeforeRefLoad.add(t);
          const l = Jy(r);
          this.lastSubagentByType.set(l, t), this.lastUsedSubagentId = t;
        }
        recordSubagentRunCompletion(e) {
          const t = JS(e);
          if (void 0 === t) return;
          const r = wk(e.subagentId) ?? wk(e.taskId),
            n = RS({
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
            n = await (0, a.Bk)(r);
          (0, a.Yy)(this.blobStore)?.({
            blobId: n,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ShellCommand"
            }
          }), await this.blobStore.setBlob(e, n, r);
          const s = (0, Ze.x36)(new ts.qKL({
              stdout: "",
              stderr: "",
              exitCode: 0
            }), this.privacyMode),
            o = this.serdes.shellOutput.serialize(s),
            i = await (0, a.Bk)(o);
          (0, a.Yy)(this.blobStore)?.({
            blobId: i,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ShellOutput"
            }
          }), await this.blobStore.setBlob(e, i, o);
          const c = new ts.sk_({
              shellCommand: new Uint8Array(n),
              shellOutput: new Uint8Array(i)
            }),
            l = new Hk(this.blobStore, this.serdes, c);
          return this.turns.push(new a.aq({
            deserialize: e => {
              const t = TS.deserialize(e);
              if ("shellConversationTurn" !== t.turn.case) throw new Error("Expected shell turn");
              return new Hk(this.blobStore, this.serdes, t.turn.value);
            },
            serialize: e => e.serialize()
          }, this.blobStore, l)), l;
        }
        async createAgentTurn(e, t, r, n, s, o) {
          const {
            turn: i
          } = await rk(this, ZS, "m", XS).call(this, e, t, r, n, s, o, !1);
          return i;
        }
        async createBackgroundTaskCompletionTurn(e, t, r, n, s, o) {
          return await rk(this, ZS, "m", XS).call(this, e, t, r, n, s, o, !0);
        }