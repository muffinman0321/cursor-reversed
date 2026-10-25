constructor(t, n, i, r, s) {
          this.instantiationService = t, this.composerDataHandle = n, this.conversationActionManager = i, this.generationUUID = r, this.hasReceivedFirstToken = !1, this.disposed = !1, this.toolCallIdToBubbleId = new Map(), this.toolCallIdIndex = void 0, this.toolCallIdIndexSource = void 0, this.unfinishedToolCallIds = new Set(), this.tracedPartialToolCallIds = new Set(), this.postTurnEndedWorkQueue = [], this.handledCanvasPaths = new Set(), this.canvasWrittenPaths = new Set(), this.textDeltaCoalescer = new NGh((a, c) => {
            this.isActiveForCurrentGeneration() && this.handleTextDelta(a.ctx, c, a.timing);
          }, {
            getOptions: () => this.getTextDeltaPacingOptions(),
            isActive: () => this.isTranscriptVisibleForPacing()
          }), this.partialToolCallCoalescer = new OGh(a => {
            this.isActiveForCurrentGeneration() && bh(() => {
              for (const {
                bubbleId: c,
                toolFormerData: l
              } of a.values()) this.upsertToolFormerBubbleData(c, l);
            });
          }), this.hooks = s ?? {}, this.responseComparisonGenerationId = r ?? n.data.latestChatGenerationUUID, this.responseComparisonGenerationId !== void 0 && d9_(this.composerDataHandle, this.responseComparisonGenerationId), this.asyncOperationRegistry = t.invokeFunction(a => a.get(l$e)), this.scmService = t.invokeFunction(a => a.get(H0)), this.composerDataService = t.invokeFunction(a => a.get(Qs));
          const o = {
            instantiationService: t,
            composerDataHandle: n,
            conversationActionManager: i,
            onEditToolCallCompleted: this.hooks.onEditToolCallCompleted,
            onTodoToolCallCompleted: this.hooks.onTodoToolCallCompleted
          };
          this.shellToolCallHandler = new $5h(o), this.editToolCallHandler = new W5h(o), this.todoToolCallHandler = new G5h(o), this.taskToolCallHandler = new lGh(o), this.createPlanToolCallHandler = new dGh(o), this.askQuestionToolCallHandler = new pGh(o), this.askQuestionQueryHandler = new gGh({
            instantiationService: t,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.switchModeQueryHandler = new vGh({
            instantiationService: t,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.mcpAuthQueryHandler = new wGh({
            instantiationService: t,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.connectScmQueryHandler = new AGh({
            instantiationService: t,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a),
            trackConnectScmDecision: a => this.trackConnectScmDecision(a),
            trackConnectScmOutcome: a => this.trackConnectScmOutcome(a)
          }), this.webSearchQueryHandler = new _Gh({
            instantiationService: t,
            composerDataHandle: n,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.webFetchQueryHandler = new bGh({
            instantiationService: t,
            composerDataHandle: n,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a),
            trackApprovalCardShown: a => this.trackApprovalCardShown(a)
          }), this.hostApprovalQueryHandler = new MGh({
            instantiationService: t,
            composerDataHandle: n
          }), this.createPlanQueryHandler = new hGh({
            instantiationService: t,
            composerDataHandle: n
          }), this.specialToolHandlers = new Map(), this.specialToolHandlers.set("editToolCall", this.editToolCallHandler), this.specialToolHandlers.set("updateTodosToolCall", this.todoToolCallHandler), this.specialToolHandlers.set("shellToolCall", this.shellToolCallHandler), this.specialToolHandlers.set("createPlanToolCall", this.createPlanToolCallHandler), this.specialToolHandlers.set("taskToolCall", this.taskToolCallHandler), this.specialToolHandlers.set("askQuestionToolCall", this.askQuestionToolCallHandler);
        }
        resolveConversationParentAgentId() {
          return this.conversationParentAgentId ??= this.hooks.resolveConversationParentAgentId?.()?.trim() || this.composerDataHandle.data.subagentInfo?.parentComposerId?.trim() || void 0, this.conversationParentAgentId;
        }
        refreshUsageStatusAfterSuccessfulForegroundTurn() {
          const t = this.instantiationService.invokeFunction(a => a.get(U0t)),
            n = this.composerDataHandle.data;
          if (n.unifiedMode === "background" || n.createdFromBackgroundAgent !== void 0 || n.createdFromLocalScheduledTask !== void 0 || n.subagentInfo !== void 0 || n.isBestOfNSubcomposer === !0) {
            t.refetch(!0);
            return;
          }
          const i = this.instantiationService.invokeFunction(a => ph(a.get(_n), "modelNudgesEnabled")),
            r = this.instantiationService.invokeFunction(a => a.get(Jy)),
            s = SL_(r.getEffectiveModelConfigForComposer(this.composerDataHandle), r),
            o = this.instantiationService.invokeFunction(a => a.get(Co).applicationUserPersistentStorage);
          if (s === void 0 || SKt(s.modelId, o)) {
            t.refetch(!0);
            return;
          }
          t.refetchForModelRecommendation(new GVi({
            currentModel: s,
            supportsThirdPartyUsageNudge: !0,
            modelNudgesEnabled: i
          })).then(a => {
            if (this.disposed || a === void 0) return;
            const c = this.instantiationService.invokeFunction(h => h.get(Qs)),
              l = this.instantiationService.invokeFunction(h => h.get(Co).applicationUserPersistentStorage),
              u = this.instantiationService.invokeFunction(h => ph(h.get(_n), "modelNudgesEnabled"));
            TL_({
              composerDataHandle: this.composerDataHandle,
              emptyStateDraftHandle: c.getHandleIfLoaded(sne),
              nudge: a,
              userSettings: l,
              aiSettingsService: this.instantiationService.invokeFunction(h => h.get(oP)),
              adminSettingsService: this.instantiationService.invokeFunction(h => h.get(kw)),
              analyticsService: this.instantiationService.invokeFunction(h => h.get(Yo)),
              modelConfigService: r,
              modelNudgesEnabled: u
            });
          }).catch(a => {
            try {
              this.instantiationService.invokeFunction(c => c.get(Gn)).error("[AgentResponseAdapter] failed to apply model recommendation", a);
            } catch {
              Vr(a);
            }
          });
        }
        getToolFormerIfPresent() {
          return this.composerDataHandle.data.capabilities.find(t => t.type === fs.TOOL_FORMER);
        }
        getToolFormer() {
          const t = this.getToolFormerIfPresent();
          if (!t) throw new Error("ToolFormer not found");
          return t;
        }
        trackTrajectoryStopped(t) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Yo)).trackEvent("composer.agent_trajectory_stopped", t);
          } catch {}
        }
        trackApprovalCardShown(t) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Yo)).trackEvent("smart_mode.approval_card_shown", t);
          } catch {}
        }
        trackConnectScmDecision(t) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Yo)).trackEvent("connect_scm.decision", t);
          } catch {}
        }
        trackConnectScmOutcome(t) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Yo)).trackEvent("connect_scm.outcome", t);
          } catch {}
        }
        notifyFirstTokenIfNeeded() {
          this.hasReceivedFirstToken || (this.hasReceivedFirstToken = !0, this.hooks.onFirstToken?.());
        }
        notifyBeforeUpdate() {
          this.hasReceivedFirstToken && this.hooks.onBeforeNextUpdate?.();
        }
        notifyAfterUpdate() {
          this.hooks.onAfterUpdate?.();
        }
        shouldTraceInteractionUpdate(t) {
          const n = t.message.case;
          return !(n === void 0 || aZm.HIGH_FREQUENCY_UPDATE_CASES.has(n) || n === "responseComparison" && t.message.value.event.case === "textDelta");
        }
        getMcpToolCallTelemetry(t) {
          if (t?.tool.case !== "mcpToolCall") return;
          const n = t.tool.value.args,
            i = n?.providerIdentifier,
            r = n?.toolName;
          if (!(!i || !r)) return {
            serverIdentifier: OI_(i),
            toolName: r
          };
        }
        createToolProcessingSpan(t, n, i, r) {
          const s = qv(t.withName(n));
          return s.span.setAttribute("agent.tool_call_id", i), s.span.setAttribute("tool.name", r), s;
        }
        isLiveRowKeysEnabled() {
          return this.liveRowKeysEnabled ??= vor(this.instantiationService), this.liveRowKeysEnabled;
        }
        resolveLiveTurn() {
          if (!this.isLiveRowKeysEnabled()) return;
          const t = this.composerDataService.getComposerData(this.composerDataHandle),
            n = t === void 0 ? void 0 : a9_(xl(t.fullConversationHeadersOnly), this.liveTurnUserMessageId);
          return n === void 0 ? void 0 : {
            ...n,
            hints: AWh().keying(this.composerDataHandle.composerId).hints
          };
        }
        isBubbleIdTaken(t) {
          const n = this.composerDataService.getComposerData(this.composerDataHandle);
          return n === void 0 || n.conversationMap[t] !== void 0 || xl(n.fullConversationHeadersOnly).some(i => i.bubbleId === t);
        }
        toolCallIdOfHeader(t, n) {
          return t[n.bubbleId]?.toolFormerData?.toolCallId ?? n.grouping?.toolCallId;
        }
        claimLiveStepBubbleId() {
          const t = this.resolveLiveTurn();
          return t === void 0 ? void 0 : r9_({
            ...t,
            isTaken: n => this.isBubbleIdTaken(n)
          });
        }
        claimLiveToolBubbleId(t) {
          const n = this.resolveLiveTurn(),
            i = this.composerDataService.getComposerData(this.composerDataHandle);
          if (n === void 0 || i === void 0) return;
          const r = xl(i.conversationMap),
            s = UGh({
              headers: xl(i.fullConversationHeadersOnly),
              announcedMessageId: this.liveTurnUserMessageId,
              turnKey: n.turnKey,
              toolCallId: t,
              toolCallIdOf: o => this.toolCallIdOfHeader(r, o)
            });
          return s9_({
            turnKey: n.turnKey,
            toolCallId: t,
            priorOccurrences: s,
            isTaken: o => this.isBubbleIdTaken(o)
          });
        }
        learnCompletedToolStepIndex(t) {
          const n = this.toolCallIdToBubbleId.get(t) ?? this.getToolFormerIfPresent()?.getBubbleIdByToolCallId(t),
            i = this.resolveLiveTurn(),
            r = this.composerDataService.getComposerData(this.composerDataHandle);
          if (n === void 0 || i === void 0 || r === void 0) return;
          const s = xl(r.conversationMap),
            o = o9_({
              headers: xl(r.fullConversationHeadersOnly),
              announcedMessageId: this.liveTurnUserMessageId,
              turnKey: i.turnKey,
              rowId: n,
              toolCallId: t,
              toolCallIdOf: a => this.toolCallIdOfHeader(s, a)
            });
          o !== void 0 && i9_({
            ...i,
            toolCallId: t,
            occurrence: o
          });
        }
        getExistingToolFormerBubbleId(t) {
          const n = this.toolCallIdToBubbleId.get(t);
          if (n !== void 0) return n;
          const r = this.composerDataService.getLoadedConversation(this.composerDataHandle);
          if (this.toolCallIdIndex === void 0 || this.toolCallIdIndexSource !== r) {
            const o = new Map();
            for (const a of r) {
              const c = xl(a),
                l = c.toolFormerData?.toolCallId;
              l !== void 0 && !o.has(l) && o.set(l, c.bubbleId);
            }
            this.toolCallIdIndex = o, this.toolCallIdIndexSource = r;
          }
          const s = this.toolCallIdIndex.get(t);
          return s !== void 0 && this.toolCallIdToBubbleId.set(t, s), s;
        }
        upsertToolFormerBubbleData(t, n) {
          this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, t, r => {
            r("toolFormerData", s => e9_({
              incoming: n,
              previous: s
            }));
          }), this.toolCallIdToBubbleId.set(n.toolCallId, t);
        }
        getOrCreateToolFormerBubbleId(t, n) {
          const i = this.getExistingToolFormerBubbleId(n.toolCallId);
          if (i !== void 0) return i;
          const r = this.composerDataService;
          if (r.getComposerData(this.composerDataHandle) === void 0) return;
          const s = Q5_(n),
            o = this.claimLiveToolBubbleId(n.toolCallId),
            a = o === void 0 ? s : {
              ...s,
              bubbleId: o
            },
            c = a.bubbleId;
          if (bh(() => {
            r.appendComposerBubbles(this.composerDataHandle, [a], bTe(t)), r.updateComposerDataSetStore(this.composerDataHandle, l => l("generatingBubbleIds", []));
          }), r.getComposerBubble(this.composerDataHandle, c) !== void 0) return this.instantiationService.invokeFunction(l => {
            l.get(mTt).signalBubbleCreated(this.composerDataHandle.composerId, n.toolCallId);
          }), this.toolCallIdToBubbleId.set(n.toolCallId, c), c;
        }
        markToolCallAsUnfinished(t) {
          this.unfinishedToolCallIds.add(t);
        }
        markToolCallAsFinished(t) {
          this.unfinishedToolCallIds.delete(t), this.tracedPartialToolCallIds.delete(t);
        }
        isArglessTaskPartialToolCall(t) {
          return t.tool.case === "taskToolCall" && t.tool.value.args === void 0;
        }
        addToolCallSizeBreadcrumbData(t, n) {
          switch (n.tool.case) {
            case "readToolCall":
              {
                const i = n.tool.value.result?.result;
                if (i?.case === "success") {
                  const r = i.value.output;
                  r?.case === "content" && (t.charsRead = r.value.length), i.value.fileSize !== void 0 && (t.fileSize = Number(i.value.fileSize)), t.totalLines = i.value.totalLines;
                }
                break;
              }
            case "editToolCall":
              {
                const i = n.tool.value.result?.result;
                i?.case === "success" && (i.value.beforeFullFileContent !== void 0 && (t.beforeChars = i.value.beforeFullFileContent.length), i.value.afterFullFileContent !== void 0 && (t.afterChars = i.value.afterFullFileContent.length));
                break;
              }
            case "shellToolCall":
              {
                const i = n.tool.value.result?.result;
                if (i?.case === "success" || i?.case === "failure") {
                  const r = i.value,
                    s = (r.interleavedOutput?.length ?? 0) || (r.stdout?.length ?? 0) + (r.stderr?.length ?? 0);
                  t.outputChars = s;
                }
                break;
              }
            default:
              break;
          }
        }
        cancelUnfinishedToolCalls() {
          if (this.unfinishedToolCallIds.size === 0) return;
          const t = this.getToolFormer();
          for (const n of Array.from(this.unfinishedToolCallIds)) {
            const i = this.getExistingToolFormerBubbleId(n);
            if (!i) {
              this.unfinishedToolCallIds.delete(n);
              continue;
            }
            const r = t.getBubbleData(i);
            if (!r) {
              this.unfinishedToolCallIds.delete(n);
              continue;
            }
            if (r.tool === ct.TASK_V2 && this.composerDataHandle.data.createdFromBackgroundAgent !== void 0 || (r.tool === ct.TASK_V2 || r.tool === ct.RUN_TERMINAL_COMMAND_V2) && r.additionalData?.backgrounded === !0) {
              this.unfinishedToolCallIds.delete(n);
              continue;
            }
            if (r.status === "loading") {
              const s = r.additionalData;
              let o;
              s && typeof s == "object" && "status" in s && (o = {
                ...s,
                status: "cancelled"
              }), t.setBubbleData(i, {
                status: "cancelled",
                ...(o ? {
                  additionalData: o
                } : {})
              });
            }
            this.stampCancelledToolTiming(i), this.unfinishedToolCallIds.delete(n);
          }
        }
        stampCancelledToolTiming(t) {
          const n = this.composerDataService.getComposerBubbleUntracked(this.composerDataHandle, t),
            i = R1h({
              startedAtMs: void 0,
              completedAtMs: void 0
            }, n ?? {}, Date.now());
          i.startedAtMs === void 0 || i.completedAtMs === void 0 || this.stampBubbleTiming(t, i);
        }
        isActiveForCurrentGeneration() {
          const t = Tsh(this.composerDataHandle);
          return t === void 0 ? !1 : this.generationUUID === void 0 || t.chatGenerationUUID === this.generationUUID;
        }
        flushPendingTextDeltas() {
          this.textDeltaCoalescer.flush();
        }
        dropUnpaintedDeltas() {
          this.textDeltaCoalescer.dropPending(), this.partialToolCallCoalescer.dropPending();
        }
        releaseUnfinishedToolCalls() {
          this.unfinishedToolCallIds.clear();
        }
        getLastInFlightBubble() {
          const t = this.composerDataService.getComposerData(this.composerDataHandle);
          if (!t) return;
          const n = t.fullConversationHeadersOnly,
            i = D_o(t.queueItems ?? []);
          for (let a = n.length - 1; a >= 0; a--) {
            const c = n[a];
            if (c.type !== kr.HUMAN) break;
            if (t.conversationMap[c.bubbleId]?.isOptimistic === !0) i.add(c.bubbleId);else if (!i.has(c.bubbleId)) break;
          }
          let r = n.length;
          for (; r > 0 && n[r - 1]?.type === kr.HUMAN;) r--;
          const s = r + gah({
              headers: n.slice(r).map(a => ({
                bubbleId: a.bubbleId,
                isHuman: !0
              })),
              unconfirmedSteerMessageIds: i
            }),
            o = n[s - 1];
          if (o !== void 0) return t.conversationMap[o.bubbleId];
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.isActiveForCurrentGeneration() ? this.textDeltaCoalescer.dispose() : this.textDeltaCoalescer.disposeWithoutFlush(), this.partialToolCallCoalescer.dispose(), this.cancelUnfinishedToolCalls(), this.thinkingWordStreamer?.flush(), Mk(this.askQuestionQueryHandler, this.thinkingWordStreamer, this.taskToolCallHandler, this.shellToolCallHandler, this.editToolCallHandler), this.thinkingWordStreamer = void 0, this.responseComparisonGenerationId !== void 0 && u9_(this.composerDataHandle, this.responseComparisonGenerationId));
        }
        handleResponseComparison(t) {
          const n = t.message,
            i = this.responseComparisonGenerationId;
          if (n.case !== "responseComparison" || i === void 0) return;
          const r = n.value.comparisonId;
          try {
            switch (n.value.event.case) {
              case "started":
                {
                  const s = n.value.event.value;
                  let o;
                  switch (s.displayOrder) {
                    case n2n.PARENT_FIRST:
                      o = "parent-first";
                      break;
                    case n2n.ALTERNATE_FIRST:
                      o = "alternate-first";
                      break;
                    case n2n.UNSPECIFIED:
                    default:
                      Mor(this.composerDataHandle, i, r);
                      return;
                  }
                  const a = s.parentResponse;
                  if (s.parentInvocationId.length === 0 || s.alternateInvocationId.length === 0) {
                    Mor(this.composerDataHandle, i, r);
                    return;
                  }
                  WGh(this.composerDataHandle, {
                    generationId: i,
                    comparisonId: r,
                    displayOrder: o,
                    parentInvocationId: s.parentInvocationId,
                    alternateInvocationId: s.alternateInvocationId,
                    parentResponse: a,
                    comparisonConfigId: s.comparisonConfigId,
                    alternateModelId: s.alternateModelId
                  });
                  break;
                }
              case "textDelta":
                GGh(this.composerDataHandle, i, r, n.value.event.value.text);
                break;
              case "completed":
                jGh(this.composerDataHandle, i, r);
                break;
              case "skipped":
              case void 0:
                Mor(this.composerDataHandle, i, r);
                break;
              default:
                {
                  const s = n.value.event;
                  break;
                }
            }
          } catch (s) {
            throw Mor(this.composerDataHandle, i, r), s;
          }
        }
        isAutoRoutingResultDisplayEnabled() {
          return this.instantiationService.invokeFunction(t => t.get(zr).getFeatureGateProperty("composer_auto_routing_result_display").nonReactive());
        }
        handleRoutedModel(t) {
          if (t.length === 0) return;
          this.pendingRoutedModelLabel = t;
          const n = this.composerDataService.getLastHumanBubble(this.composerDataHandle);
          n !== void 0 && n.routedModelLabel !== t && this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, n.bubbleId, i => {
            i("routedModelLabel", t);
          });
        }
        async handleToolCallDelta(t, n) {
          const i = n.message;
          if (i.case !== "toolCallDelta") return;
          this.notifyFirstTokenIfNeeded();
          const r = this.composerDataHandle.data.composerId,
            s = i.value.callId,
            o = i.value.toolCallDelta?.delta.case,
            a = i.value.toolCallDelta?.delta.value;
          if (o && a) {
            const c = o.replace(/Delta$/, ""),
              l = this.specialToolHandlers.get(c);
            l && (await UNe(this.asyncOperationRegistry, r, "process_tool_call_delta", () => l.handleToolCallDelta(t, a, s), {
              lastToolCallId: s,
              lastToolName: c
            }));
          }
        }
        async handlePartialToolCall(t, n) {
          var i = [];
          try {
            const o = n.message;
            if (o.case !== "partialToolCall") return;
            this.notifyFirstTokenIfNeeded();
            const a = o.value.toolCall;
            if (!a) return;
            const c = a.tool.case,
              l = o.value.callId;
            if (this.isArglessTaskPartialToolCall(a) || this.markToolCallAsUnfinished(l), !c) return;
            const u = !this.tracedPartialToolCallIds.has(l);
            u && this.tracedPartialToolCallIds.add(l);
            const h = zOo(i, u ? this.createToolProcessingSpan(t, "processPartialToolCall", l, c) : void 0),
              p = this.specialToolHandlers.get(c);
            if (p) {
              await p.handlePartialToolCall(a, l);
              return;
            }
            try {
              const g = await U5n(a, l, this.instantiationService, {
                  conversationParentAgentId: this.resolveConversationParentAgentId()
                }),
                f = this.getExistingToolFormerBubbleId(l);
              if (f !== void 0) {
                this.partialToolCallCoalescer.enqueue(l, {
                  bubbleId: f,
                  toolFormerData: g
                });
                return;
              }
              bh(() => {
                const v = this.getOrCreateToolFormerBubbleId(t, g);
                v !== void 0 && this.upsertToolFormerBubbleData(v, g);
              });
            } catch (g) {
              if (g instanceof Error && g.message.includes("Unsupported tool type")) {
                this.handleTextDelta(t, `[Tool: ${c}]
`);
                return;
              }
              throw g;
            }
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            KOo(i, r, s);
          }
        }
        async handleToolCallStarted(t, n) {
          const i = n.message;
          if (i.case !== "toolCallStarted") return;
          this.notifyFirstTokenIfNeeded();
          const r = this.composerDataHandle.data.composerId,
            s = i.value.toolCall;
          if (!s) return;
          const o = s.tool.case,
            a = i.value.callId;
          this.markToolCallAsUnfinished(a), o && (await UNe(this.asyncOperationRegistry, r, "process_tool_call_started", async () => {
            const c = this.specialToolHandlers.get(o);
            if (c) {
              await c.handleToolCallStarted(s, a);
              return;
            }
            try {
              const l = await U5n(s, a, this.instantiationService, {
                conversationParentAgentId: this.resolveConversationParentAgentId()
              });
              bh(() => {
                const u = this.getOrCreateToolFormerBubbleId(t, l);
                u !== void 0 && this.upsertToolFormerBubbleData(u, l);
              });
            } catch (l) {
              if (l instanceof Error && l.message.includes("Unsupported tool type")) this.handleTextDelta(t, `[Tool: ${o}]
`);else throw l;
            }
          }, {
            lastToolCallId: a,
            lastToolName: o
          }));
        }
        async handleToolCallCompleted(t, n) {
          const i = n.message;
          if (i.case !== "toolCallCompleted") return;
          const r = this.composerDataHandle.data.composerId,
            s = i.value.callId,
            o = i.value.toolCall;
          if (!o) return;
          const a = o.tool.case;
          if (this.markToolCallAsFinished(s), a === "deleteToolCall") {
            const c = o.tool.value,
              l = c.args?.path,
              u = c.result?.result?.case === "success";
            l && u && this.instantiationService.invokeFunction(h => {
              const p = h.get(Soe),
                v = h.get(Qs).getComposerData(this.composerDataHandle)?.modelConfig?.modelName;
              p.recordAiDeletedFile(l, {
                composerId: r,
                model: v
              }).catch(b => {
                console.error("[AgentResponseAdapter] Error recording AI deleted file:", b);
              });
            });
          }
          if (a === "editToolCall") {
            const c = o.tool.value,
              l = c.args?.path,
              u = c.result?.result?.case === "success";
            l && u && Vue(l) && this.canvasWrittenPaths.add(l);
          }
          if (a === "switchModeToolCall") {
            const c = o.tool.value,
              l = c.result?.result?.case === "success" ? c.result.result.value.toModeId : void 0;
            l && this.hooks.onSwitchModeToolCallCompleted?.({
              targetModeId: l
            });
          }
          await UNe(this.asyncOperationRegistry, r, "process_tool_call_completed", async () => {
            if (a) {
              const c = this.specialToolHandlers.get(a);
              if (c) {
                const l = this.getToolExecutionLocation(a);
                await UNe(this.asyncOperationRegistry, r, l, () => c.handleToolCallCompleted(o, s), {
                  lastToolCallId: s,
                  lastToolName: a
                });
                const u = this.getToolFormer(),
                  h = u.getBubbleIdByToolCallId(s);
                h && u.setBubbleData(h, {
                  toolCall: o
                });
                return;
              }
              try {
                const l = await U5n(o, s, this.instantiationService, {
                  conversationParentAgentId: this.resolveConversationParentAgentId()
                });
                bh(() => {
                  const u = this.getOrCreateToolFormerBubbleId(t, l);
                  u !== void 0 && this.upsertToolFormerBubbleData(u, l);
                });
              } catch (l) {
                if (l instanceof Error && l.message.includes("Unsupported tool type")) {
                  this.handleTextDelta(t, `[Tool: ${a}]
`);
                  return;
                }
                throw l;
              }
            }
          }, {
            lastToolCallId: s,
            lastToolName: a
          });
        }
        getToolExecutionLocation(t) {
          switch (t) {
            case "shellToolCall":
              return "tool_execution_shell";
            case "editToolCall":
              return "tool_execution_edit";
            case "taskToolCall":
              return "tool_execution_task";
            default:
              return "tool_execution_other";
          }
        }
        async maybeSurfaceCanvas() {
          const t = this.instantiationService.invokeFunction(c => c.get(Qs)),
            n = this.instantiationService.invokeFunction(c => c.get(Gn)),
            i = this.instantiationService.invokeFunction(c => c.get(Yh)),
            r = kJg({
              writtenPaths: this.canvasWrittenPaths,
              handledPaths: this.handledCanvasPaths
            });
          if (r.paths.length === 0) {
            this.canvasWrittenPaths.size > 0 && cye(i, "Canvas detection: all written paths already handled", {
              composerId: this.composerDataHandle.data.composerId,
              writtenPathCount: this.canvasWrittenPaths.size,
              handledPathCount: this.handledCanvasPaths.size
            });
            return;
          }
          const s = this.composerDataHandle.data.composerId;
          cye(i, "Canvas detected via tool write", {
            composerId: s
          });
          const o = new Set();
          for (const c of this.composerDataHandle.data.newlyCreatedFiles ?? []) o.add(c.uri.fsPath);
          const a = TJg({
            decision: r,
            headers: this.composerDataHandle.data.fullConversationHeadersOnly,
            existingActiveCanvas: jue(this.composerDataHandle.data.activeCanvas),
            newlyCreatedFilePaths: o,
            isHuman: c => c.type === kr.HUMAN,
            handledPaths: this.handledCanvasPaths,
            applyActiveCanvas: (c, l) => {
              t.updateComposerDataSetStore(this.composerDataHandle, u => {
                u("activeCanvas", c), l && u("canvasPillCollapsed", !1);
              });
            }
          });
          a.applied ? cye(i, "Canvas surfaced", {
            composerId: s,
            detectionSource: "tool_write"
          }) : n.error("[AgentResponseAdapter] Failed to surface canvas:", r.paths.join(", "), a.error);
        }
        stampBubbleTiming(t, n) {
          if (t === void 0) return;
          const i = this.composerDataService.getComposerBubbleUntracked(this.composerDataHandle, t);
          if (i === void 0) return;
          const r = Kqt(i, n);
          r !== i && this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, t, s => {
            s("createdAt", r.createdAt), s("startedAtMs", r.startedAtMs), s("completedAtMs", r.completedAtMs);
          });
        }
        stampToolCallTiming(t) {
          const n = t.message;
          if (n.case !== "toolCallStarted" && n.case !== "toolCallCompleted" && n.case !== "partialToolCall") return;
          const i = n.value.toolCall;
          if (i === void 0) return;
          const r = this.getExistingToolFormerBubbleId(n.value.callId),
            s = dit({
              kind: "tool",
              toolCall: i
            });
          if (n.case !== "toolCallCompleted") {
            this.stampBubbleTiming(r, s);
            return;
          }
          const o = r ? this.composerDataService.getComposerBubbleUntracked(this.composerDataHandle, r) : void 0;
          this.stampBubbleTiming(r, R1h(s, o ?? {}, Date.now()));
        }
        handleTextDelta(t, n, i) {
          if (n.length === 0 || (this.partialToolCallCoalescer.flush(), this.appendToMessageAboveToolRows(n, i))) return;
          this.cancelUnfinishedToolCalls();
          const r = this.composerDataService,
            s = r.getComposerData(this.composerDataHandle);
          if (!s) return;
          const o = this.getLastInFlightBubble(),
            a = o !== void 0 && s.generatingBubbleIds?.includes(o.bubbleId) === !0,
            c = j5_(o, a);
          let l = !c && o !== void 0 ? o : void 0;
          if (c) {
            const p = zGh(o),
              g = z5_(i),
              f = this.claimLiveStepBubbleId(),
              v = {
                ...g,
                ...(f === void 0 ? {} : {
                  bubbleId: f
                }),
                ...(p === void 0 ? {} : {
                  thinkingStyle: p
                })
              };
            bh(() => {
              r.appendComposerBubbles(this.composerDataHandle, [v], bTe(t)), r.updateComposerDataSetStore(this.composerDataHandle, b => b("generatingBubbleIds", [v.bubbleId]));
            }), l = v;
          }
          const u = l ?? r.getLastAiBubble(this.composerDataHandle);
          if (!u) return;
          const h = u.text + n;
          r.updateComposerBubbleSetStore(this.composerDataHandle, u.bubbleId, p => p("text", h)), this.lastTextMessage = V5_(u.bubbleId, i);
        }
        appendToMessageAboveToolRows(t, n) {
          const i = this.composerDataService.getComposerData(this.composerDataHandle),
            r = this.getLastInFlightBubble();
          if (i === void 0 || r === void 0) return !1;
          const s = i.fullConversationHeadersOnly,
            o = s.findLastIndex(l => l.bubbleId === r.bubbleId),
            a = q5_({
              message: this.lastTextMessage,
              startedAtMs: n?.startedAtMs,
              bubblesFromLast: (function* () {
                for (let l = o; l >= 0; l--) yield i.conversationMap[s[l].bubbleId];
              })()
            }),
            c = a === void 0 ? void 0 : i.conversationMap[a];
          return c === void 0 ? !1 : (this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, c.bubbleId, l => l("text", c.text + t)), !0);
        }
        appendThinkingText(t) {
          const n = this.currentThinkingBubbleId;
          if (!n) return;
          this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, n, r => r("thinking", s => X5_(s, t)));
        }