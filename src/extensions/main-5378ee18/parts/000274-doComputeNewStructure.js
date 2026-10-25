async doComputeNewStructure(e) {
          const t = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const r = fxe(t, (0, ph.VI)(e.withName("computeNewStructure")), !1),
              n = r.ctx,
              o = (0, ph.OA)(n),
              s = performance.now();
            let i = 0;
            const a = async e => await Promise.all(e.map(async e => {
                const t = Qxe.get(e);
                if (void 0 !== t) return lt(this.blobStore, t.blobId) || (await this.blobStore.setBlob(o, t.blobId, t.blobData)), t.blobId;
                let r;
                {
                  const t = Date.now(),
                    o = performance.now();
                  r = this.serdes.coreMessage.serialize(e);
                  const s = performance.now() - o;
                  s > 1 && (0, ph.xd)(n.withName("serializeMessage.slow"), {
                    startTime: t,
                    attributes: {
                      serializedMessageLength: r.length,
                      durationMs: s,
                      slowThresholdMs: 1
                    }
                  }, t + s), s > 1e4 && wxe.warn(n, "Serializing message took more than 10 seconds", {
                    serializedMessageLength: r.length,
                    serializationDuration: s
                  });
                }
                const s = await ut(r);
                return i++, Pt(this.blobStore)?.({
                  blobId: s,
                  blobType: {
                    kind: "json"
                  }
                }), await this.blobStore.setBlob(o, s, r), Qxe.set(e, {
                  blobId: s,
                  blobData: r
                }), s;
              })),
              l = this.rootPromptBuilder.getState();
            r.span.setAttribute("rootPromptBlobMode", this.skippedRootPromptBlobs ? "skipped" : "loaded");
            const c = (async () => {
                if (!this.skippedRootPromptBlobs) return Yxe.increment(n, 1, {
                  mode: "full"
                }), a(l);
                if (this.rootPromptPrefixInvalidated) throw Yxe.increment(n, 1, {
                  mode: "invalidated"
                }), new Error("Cannot compute root prompt pass-through after root prompt prefix was invalidated");
                Yxe.increment(n, 1, {
                  mode: "passthrough"
                });
                const e = await a(l);
                return [...this.originalRootPromptMessagesJson, ...e];
              })(),
              u = Promise.all(this.turns.map(e => (i++, e.writeToBlobStore(o)))),
              d = Promise.all(this.todos.map(e => (i++, e.writeToBlobStore(o))));
            let p, h, m;
            this.summary && (i++, p = this.summary.writeToBlobStore(o)), this.summaryArchives.length > 0 && (h = Promise.all(this.summaryArchives.map(e => (i++, e.writeToBlobStore(o))))), this.plan && (i++, m = this.plan.writeToBlobStore(o));
            const f = Promise.all(Array.from(this.fileStates.entries()).map(async ([e, t]) => {
              let r = Promise.resolve(void 0);
              void 0 !== t.content && (i++, r = t.content.writeToBlobStore(o));
              let n = Promise.resolve(void 0);
              void 0 !== t.initialContent && (i++, n = t.initialContent.writeToBlobStore(o));
              const [s, a] = await Promise.all([r, n]);
              return [e, new X.rhc({
                content: s,
                initialContent: a
              })];
            }));
            for (const e of [c, u, d, p, h, m, f]) e?.catch(() => {});
            const g = {},
              y = {};
            let v;
            this.serializeSubagentStatesAsBlobRefs || (await this.ensureSubagentStatesLoaded(o));
            const w = new Map(Array.from(this.unloadedSubagentStateRefs ?? []).filter(([e]) => !this.subagentIdsPersistedBeforeRefLoad.has(e)));
            if (this.serializeSubagentStatesAsBlobRefs) {
              for (const [e, t] of w) y[e] = t;
              v = Promise.all(Array.from(this.subagentStates.entries()).filter(([e]) => !w.has(e)).map(async ([e, t]) => {
                this.inlineSubagentStateSummaries && (g[e] = new X.aK_({
                  ...t,
                  conversationState: void 0
                }));
                const r = tke.get(t);
                if (void 0 !== r) return lt(this.blobStore, r.blobId) || (await this.blobStore.setBlob(o, r.blobId, r.blobData)), void (y[e] = r.blobId);
                const n = this.serdes.subagentPersistedState.serialize(mH(t, this.privacyMode)),
                  s = await ut(n);
                i++, Pt(this.blobStore)?.({
                  blobId: s,
                  blobType: {
                    kind: "proto",
                    typeName: "agent.v1.SubagentPersistedState"
                  }
                }), await this.blobStore.setBlob(o, s, n), tke.set(t, {
                  blobId: s,
                  blobData: n
                }), y[e] = s;
              })).then(() => {});
            } else for (const [e, t] of this.subagentStates) g[e] = t;
            const b = {},
              _ = !0 === this.persistedStateHygiene.omitSubagentRunDetail;
            for (const [e, t] of this.subagentRunsByParentToolCallId) _ && (t.detail = void 0), b[e] = t;
            const S = {};
            for (const [e, t] of this.subagentThreads) S[e] = t;
            const x = {};
            for (const [e, t] of this.communicateUpdateStatesByParentToolCallId) x[e] = new X.RCW({
              ...Fxe(t)
            });
            const k = {};
            for (const [e, t] of this.plans) k[e] = {
              id: t.id,
              path: t.path
            };
            await v;
            const T = await c,
              E = oH(this.tokenDetails, Zt.UNSAFE_ALWAYS_ALLOWED),
              C = {
                rootPromptMessagesJson: T,
                turns: await u,
                todos: await d,
                tokenDetails: E,
                summary: await p,
                plan: await m,
                summaryArchives: await h,
                previousWorkspaceUris: this.previousWorkspaceUris?.map(e => e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)) ?? [],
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
                subagentRunsByParentToolCallId: b,
                subagentThreads: S,
                selfSummaryCount: this.selfSummaryCount,
                messageCountAtLastCompaction: this.messageCountAtLastCompaction,
                recentUserMessageIds: [...this.recentUserMessageIds],
                recentUserMessageIdsOlderTurnCount: this.olderAgentTurnCount,
                readPaths: Array.from(this.readPaths),
                completedAskQuestionToolCallIds: Array.from(this.completedAskQuestionToolCallIds),
                plans: k,
                goalState: this.goalState,
                communicateUpdateHistory: this.communicateUpdateHistory.map(e => new X.NH9({
                  step: e.step,
                  messageIndex: e.messageIndex
                })),
                communicateUpdateFinalSummary: this.communicateUpdateFinalSummary,
                communicateUpdateCompletedSubtitle: this.communicateUpdateCompletedSubtitle,
                communicateUpdateStatesByParentToolCallId: x
              },
              I = new X.Y9z(C);
            !0 === this.persistedStateHygiene.stripUnsupportedPromptContextUsageTrees && dxe(I);
            const A = vH(I, this.conversationStateStructure._privacyMode),
              P = performance.now() - s;
            return r.span.setAttribute("setBlobCount", i), r.span.setAttribute("serializeDurationMs", P), (i >= 50 || P >= 200) && wxe.debug(r.ctx, "Large conversation state serialize", {
              serializeDurationMs: P,
              setBlobCount: i,
              rootPromptMessageCount: I.rootPromptMessagesJson.length,
              turnCount: I.turns.length,
              todoCount: I.todos.length,
              fileStateCount: Object.keys(I.fileStatesV2).length,
              hasSummary: void 0 !== I.summary,
              summaryArchiveCount: I.summaryArchives.length
            }), this.conversationStateStructure = A, A;
          } catch (e) {
            t.error = e, t.hasError = !0;
          } finally {
            gxe(t);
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
          const t = O_e(this.mode, e.mode);
          return yxe(this, pxe, "m", hxe).call(this, t) ? X.xyI.AGENT : t;
        }
        resolveStepMode(e) {
          const t = (r = this.mode, n = e.mode, void 0 !== r && r !== X.xyI.UNSPECIFIED ? r : O_e(r, n));
          var r, n;
          return yxe(this, pxe, "m", hxe).call(this, t) ? X.xyI.AGENT : t;
        }
        setMode(e) {
          yxe(this, pxe, "m", hxe).call(this, e) || this.mode === e || (this.mode = e, this.conversationStateStructure.mode = e);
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
          const o = BigInt(Date.now()),
            s = this.subagentStates.get(t),
            i = s?.createdTimestampMs ?? o,
            a = n.modelId ?? s?.modelId,
            l = new X.aK_({
              ...n,
              createdTimestampMs: i,
              lastUsedTimestampMs: o,
              subagentType: r,
              modelId: a
            });
          this.subagentStates.set(t, l), void 0 !== this.unloadedSubagentStateRefs && this.subagentIdsPersistedBeforeRefLoad.add(t);
          const c = Qye(r);
          this.lastSubagentByType.set(c, t), this.lastUsedSubagentId = t;
        }
        recordSubagentRunCompletion(e) {
          const t = WSe(e);
          if (void 0 === t) return;
          const r = Oxe(e.subagentId) ?? Oxe(e.taskId),
            n = GSe({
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
            n = await ut(r);
          Pt(this.blobStore)?.({
            blobId: n,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ShellCommand"
            }
          }), await this.blobStore.setBlob(e, n, r);
          const o = Bz(new X.qKL({
              stdout: "",
              stderr: "",
              exitCode: 0
            }), this.privacyMode),
            s = this.serdes.shellOutput.serialize(o),
            i = await ut(s);
          Pt(this.blobStore)?.({
            blobId: i,
            blobType: {
              kind: "proto",
              typeName: "agent.v1.ShellOutput"
            }
          }), await this.blobStore.setBlob(e, i, s);
          const a = new X.sk_({
              shellCommand: new Uint8Array(n),
              shellOutput: new Uint8Array(i)
            }),
            l = new ake(this.blobStore, this.serdes, a);
          return this.turns.push(new Ft({
            deserialize: e => {
              const t = JSe.deserialize(e);
              if ("shellConversationTurn" !== t.turn.case) throw new Error("Expected shell turn");
              return new ake(this.blobStore, this.serdes, t.turn.value);
            },
            serialize: e => e.serialize()
          }, this.blobStore, l)), l;
        }
        async createAgentTurn(e, t, r, n, o, s) {
          const {
            turn: i
          } = await yxe(this, pxe, "m", mxe).call(this, e, t, r, n, o, s, !1);
          return i;
        }
        async createBackgroundTaskCompletionTurn(e, t, r, n, o, s) {
          return await yxe(this, pxe, "m", mxe).call(this, e, t, r, n, o, s, !0);
        }