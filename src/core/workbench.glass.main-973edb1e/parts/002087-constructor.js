constructor(e, n, i, r, s) {
          this.instantiationService = e, this.composerDataHandle = n, this.conversationActionManager = i, this.generationUUID = r, this.hasReceivedFirstToken = !1, this.disposed = !1, this.toolCallIdToBubbleId = new Map(), this.toolCallIdIndex = void 0, this.toolCallIdIndexSource = void 0, this.unfinishedToolCallIds = new Set(), this.tracedPartialToolCallIds = new Set(), this.postTurnEndedWorkQueue = [], this.handledCanvasPaths = new Set(), this.canvasWrittenPaths = new Set(), this.textDeltaCoalescer = new c7f((a, l) => {
            this.isActiveForCurrentGeneration() && this.handleTextDelta(a.ctx, l, a.timing);
          }, {
            getOptions: () => this.getTextDeltaPacingOptions(),
            isActive: () => this.isTranscriptVisibleForPacing()
          }), this.partialToolCallCoalescer = new u7f(a => {
            this.isActiveForCurrentGeneration() && Am(() => {
              for (const {
                bubbleId: l,
                toolFormerData: c
              } of a.values()) this.upsertToolFormerBubbleData(l, c);
            });
          }), this.hooks = s ?? {}, this.responseComparisonGenerationId = r ?? n.data.latestChatGenerationUUID, this.responseComparisonGenerationId !== void 0 && fp0(this.composerDataHandle, this.responseComparisonGenerationId), this.asyncOperationRegistry = e.invokeFunction(a => a.get(clt)), this.scmService = e.invokeFunction(a => a.get(OC)), this.composerDataService = e.invokeFunction(a => a.get(no));
          const o = {
            instantiationService: e,
            composerDataHandle: n,
            conversationActionManager: i,
            onEditToolCallCompleted: this.hooks.onEditToolCallCompleted,
            onTodoToolCallCompleted: this.hooks.onTodoToolCallCompleted
          };
          this.shellToolCallHandler = new f3f(o), this.editToolCallHandler = new v3f(o), this.todoToolCallHandler = new _3f(o), this.taskToolCallHandler = new FBf(o), this.createPlanToolCallHandler = new UBf(o), this.askQuestionToolCallHandler = new $Bf(o), this.askQuestionQueryHandler = new WBf({
            instantiationService: e,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.switchModeQueryHandler = new qBf({
            instantiationService: e,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.mcpAuthQueryHandler = new QBf({
            instantiationService: e,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.connectScmQueryHandler = new i7f({
            instantiationService: e,
            composerDataHandle: n,
            conversationActionManager: i,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a),
            trackConnectScmDecision: a => this.trackConnectScmDecision(a),
            trackConnectScmOutcome: a => this.trackConnectScmOutcome(a)
          }), this.webSearchQueryHandler = new zBf({
            instantiationService: e,
            composerDataHandle: n,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a)
          }), this.webFetchQueryHandler = new VBf({
            instantiationService: e,
            composerDataHandle: n,
            generationUUID: r,
            trackTrajectoryStopped: a => this.trackTrajectoryStopped(a),
            trackApprovalCardShown: a => this.trackApprovalCardShown(a)
          }), this.hostApprovalQueryHandler = new s7f({
            instantiationService: e,
            composerDataHandle: n
          }), this.createPlanQueryHandler = new jBf({
            instantiationService: e,
            composerDataHandle: n
          }), this.specialToolHandlers = new Map(), this.specialToolHandlers.set("editToolCall", this.editToolCallHandler), this.specialToolHandlers.set("updateTodosToolCall", this.todoToolCallHandler), this.specialToolHandlers.set("shellToolCall", this.shellToolCallHandler), this.specialToolHandlers.set("createPlanToolCall", this.createPlanToolCallHandler), this.specialToolHandlers.set("taskToolCall", this.taskToolCallHandler), this.specialToolHandlers.set("askQuestionToolCall", this.askQuestionToolCallHandler);
        }
        resolveConversationParentAgentId() {
          return this.conversationParentAgentId ??= this.hooks.resolveConversationParentAgentId?.()?.trim() || this.composerDataHandle.data.subagentInfo?.parentComposerId?.trim() || void 0, this.conversationParentAgentId;
        }
        refreshUsageStatusAfterSuccessfulForegroundTurn() {
          const e = this.instantiationService.invokeFunction(a => a.get(v$)),
            n = this.composerDataHandle.data;
          if (n.unifiedMode === "background" || n.createdFromBackgroundAgent !== void 0 || n.createdFromLocalScheduledTask !== void 0 || n.subagentInfo !== void 0 || n.isBestOfNSubcomposer === !0) {
            e.refetch(!0);
            return;
          }
          const i = this.instantiationService.invokeFunction(a => Lh(a.get(yi), "modelNudgesEnabled")),
            r = this.instantiationService.invokeFunction(a => a.get(Om)),
            s = Bs0(r.getEffectiveModelConfigForComposer(this.composerDataHandle), r),
            o = this.instantiationService.invokeFunction(a => a.get(ia).applicationUserPersistentStorage);
          if (s === void 0 || rYt(s.modelId, o)) {
            e.refetch(!0);
            return;
          }
          e.refetchForModelRecommendation(new qZr({
            currentModel: s,
            supportsThirdPartyUsageNudge: !0,
            modelNudgesEnabled: i
          })).then(a => {
            if (this.disposed || a === void 0) return;
            const l = this.instantiationService.invokeFunction(d => d.get(no)),
              c = this.instantiationService.invokeFunction(d => d.get(ia).applicationUserPersistentStorage),
              u = this.instantiationService.invokeFunction(d => Lh(d.get(yi), "modelNudgesEnabled"));
            Hs0({
              composerDataHandle: this.composerDataHandle,
              emptyStateDraftHandle: l.getHandleIfLoaded(uh),
              nudge: a,
              userSettings: c,
              aiSettingsService: this.instantiationService.invokeFunction(d => d.get(LE)),
              adminSettingsService: this.instantiationService.invokeFunction(d => d.get(fb)),
              analyticsService: this.instantiationService.invokeFunction(d => d.get(Zr)),
              modelConfigService: r,
              modelNudgesEnabled: u
            });
          }).catch(a => {
            try {
              this.instantiationService.invokeFunction(l => l.get(Ni)).error("[AgentResponseAdapter] failed to apply model recommendation", a);
            } catch {
              Sr(a);
            }
          });
        }
        getToolFormerIfPresent() {
          return this.composerDataHandle.data.capabilities.find(e => e.type === lo.TOOL_FORMER);
        }
        getToolFormer() {
          const e = this.getToolFormerIfPresent();
          if (!e) throw new Error("ToolFormer not found");
          return e;
        }
        trackTrajectoryStopped(e) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Zr)).trackEvent("composer.agent_trajectory_stopped", e);
          } catch {}
        }
        trackApprovalCardShown(e) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Zr)).trackEvent("smart_mode.approval_card_shown", e);
          } catch {}
        }
        trackConnectScmDecision(e) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Zr)).trackEvent("connect_scm.decision", e);
          } catch {}
        }
        trackConnectScmOutcome(e) {
          try {
            this.instantiationService.invokeFunction(i => i.get(Zr)).trackEvent("connect_scm.outcome", e);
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
        shouldTraceInteractionUpdate(e) {
          const n = e.message.case;
          return !(n === void 0 || Ody.HIGH_FREQUENCY_UPDATE_CASES.has(n) || n === "responseComparison" && e.message.value.event.case === "textDelta");
        }
        getMcpToolCallTelemetry(e) {
          if (e?.tool.case !== "mcpToolCall") return;
          const n = e.tool.value.args,
            i = n?.providerIdentifier,
            r = n?.toolName;
          if (!(!i || !r)) return {
            serverIdentifier: dJk(i),
            toolName: r
          };
        }
        createToolProcessingSpan(e, n, i, r) {
          const s = Oy(e.withName(n));
          return s.span.setAttribute("agent.tool_call_id", i), s.span.setAttribute("tool.name", r), s;
        }
        isLiveRowKeysEnabled() {
          return this.liveRowKeysEnabled ??= yms(this.instantiationService), this.liveRowKeysEnabled;
        }
        resolveLiveTurn() {
          if (!this.isLiveRowKeysEnabled()) return;
          const e = this.composerDataService.getComposerData(this.composerDataHandle),
            n = e === void 0 ? void 0 : dp0(Jc(e.fullConversationHeadersOnly), this.liveTurnUserMessageId);
          return n === void 0 ? void 0 : {
            ...n,
            hints: sBf().keying(this.composerDataHandle.composerId).hints
          };
        }
        isBubbleIdTaken(e) {
          const n = this.composerDataService.getComposerData(this.composerDataHandle);
          return n === void 0 || n.conversationMap[e] !== void 0 || Jc(n.fullConversationHeadersOnly).some(i => i.bubbleId === e);
        }
        toolCallIdOfHeader(e, n) {
          return e[n.bubbleId]?.toolFormerData?.toolCallId ?? n.grouping?.toolCallId;
        }
        claimLiveStepBubbleId() {
          const e = this.resolveLiveTurn();
          return e === void 0 ? void 0 : lp0({
            ...e,
            isTaken: n => this.isBubbleIdTaken(n)
          });
        }
        claimLiveToolBubbleId(e) {
          const n = this.resolveLiveTurn(),
            i = this.composerDataService.getComposerData(this.composerDataHandle);
          if (n === void 0 || i === void 0) return;
          const r = Jc(i.conversationMap),
            s = p7f({
              headers: Jc(i.fullConversationHeadersOnly),
              announcedMessageId: this.liveTurnUserMessageId,
              turnKey: n.turnKey,
              toolCallId: e,
              toolCallIdOf: o => this.toolCallIdOfHeader(r, o)
            });
          return cp0({
            turnKey: n.turnKey,
            toolCallId: e,
            priorOccurrences: s,
            isTaken: o => this.isBubbleIdTaken(o)
          });
        }
        learnCompletedToolStepIndex(e) {
          const n = this.toolCallIdToBubbleId.get(e) ?? this.getToolFormerIfPresent()?.getBubbleIdByToolCallId(e),
            i = this.resolveLiveTurn(),
            r = this.composerDataService.getComposerData(this.composerDataHandle);
          if (n === void 0 || i === void 0 || r === void 0) return;
          const s = Jc(r.conversationMap),
            o = up0({
              headers: Jc(r.fullConversationHeadersOnly),
              announcedMessageId: this.liveTurnUserMessageId,
              turnKey: i.turnKey,
              rowId: n,
              toolCallId: e,
              toolCallIdOf: a => this.toolCallIdOfHeader(s, a)
            });
          o !== void 0 && ap0({
            ...i,
            toolCallId: e,
            occurrence: o
          });
        }
        getExistingToolFormerBubbleId(e) {
          const n = this.toolCallIdToBubbleId.get(e);
          if (n !== void 0) return n;
          const r = this.composerDataService.getLoadedConversation(this.composerDataHandle);
          if (this.toolCallIdIndex === void 0 || this.toolCallIdIndexSource !== r) {
            const o = new Map();
            for (const a of r) {
              const l = Jc(a),
                c = l.toolFormerData?.toolCallId;
              c !== void 0 && !o.has(c) && o.set(c, l.bubbleId);
            }
            this.toolCallIdIndex = o, this.toolCallIdIndexSource = r;
          }
          const s = this.toolCallIdIndex.get(e);
          return s !== void 0 && this.toolCallIdToBubbleId.set(e, s), s;
        }
        upsertToolFormerBubbleData(e, n) {
          this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, e, r => {
            r("toolFormerData", s => rp0({
              incoming: n,
              previous: s
            }));
          }), this.toolCallIdToBubbleId.set(n.toolCallId, e);
        }
        getOrCreateToolFormerBubbleId(e, n) {
          const i = this.getExistingToolFormerBubbleId(n.toolCallId);
          if (i !== void 0) return i;
          const r = this.composerDataService;
          if (r.getComposerData(this.composerDataHandle) === void 0) return;
          const s = np0(n),
            o = this.claimLiveToolBubbleId(n.toolCallId),
            a = o === void 0 ? s : {
              ...s,
              bubbleId: o
            },
            l = a.bubbleId;
          if (Am(() => {
            r.appendComposerBubbles(this.composerDataHandle, [a], BFe(e)), r.updateComposerDataSetStore(this.composerDataHandle, c => c("generatingBubbleIds", []));
          }), r.getComposerBubble(this.composerDataHandle, l) !== void 0) return this.instantiationService.invokeFunction(c => {
            c.get(cYt).signalBubbleCreated(this.composerDataHandle.composerId, n.toolCallId);
          }), this.toolCallIdToBubbleId.set(n.toolCallId, l), l;
        }
        markToolCallAsUnfinished(e) {
          this.unfinishedToolCallIds.add(e);
        }
        markToolCallAsFinished(e) {
          this.unfinishedToolCallIds.delete(e), this.tracedPartialToolCallIds.delete(e);
        }
        isArglessTaskPartialToolCall(e) {
          return e.tool.case === "taskToolCall" && e.tool.value.args === void 0;
        }
        addToolCallSizeBreadcrumbData(e, n) {
          switch (n.tool.case) {
            case "readToolCall":
              {
                const i = n.tool.value.result?.result;
                if (i?.case === "success") {
                  const r = i.value.output;
                  r?.case === "content" && (e.charsRead = r.value.length), i.value.fileSize !== void 0 && (e.fileSize = Number(i.value.fileSize)), e.totalLines = i.value.totalLines;
                }
                break;
              }
            case "editToolCall":
              {
                const i = n.tool.value.result?.result;
                i?.case === "success" && (i.value.beforeFullFileContent !== void 0 && (e.beforeChars = i.value.beforeFullFileContent.length), i.value.afterFullFileContent !== void 0 && (e.afterChars = i.value.afterFullFileContent.length));
                break;
              }
            case "shellToolCall":
              {
                const i = n.tool.value.result?.result;
                if (i?.case === "success" || i?.case === "failure") {
                  const r = i.value,
                    s = (r.interleavedOutput?.length ?? 0) || (r.stdout?.length ?? 0) + (r.stderr?.length ?? 0);
                  e.outputChars = s;
                }
                break;
              }
            default:
              break;
          }
        }
        cancelUnfinishedToolCalls() {
          if (this.unfinishedToolCallIds.size === 0) return;
          const e = this.getToolFormer();
          for (const n of Array.from(this.unfinishedToolCallIds)) {
            const i = this.getExistingToolFormerBubbleId(n);
            if (!i) {
              this.unfinishedToolCallIds.delete(n);
              continue;
            }
            const r = e.getBubbleData(i);
            if (!r) {
              this.unfinishedToolCallIds.delete(n);
              continue;
            }
            if (r.tool === St.TASK_V2 && this.composerDataHandle.data.createdFromBackgroundAgent !== void 0 || (r.tool === St.TASK_V2 || r.tool === St.RUN_TERMINAL_COMMAND_V2) && r.additionalData?.backgrounded === !0) {
              this.unfinishedToolCallIds.delete(n);
              continue;
            }
            if (r.status === "loading") {
              const s = r.additionalData;
              let o;
              s && typeof s == "object" && "status" in s && (o = {
                ...s,
                status: "cancelled"
              }), e.setBubbleData(i, {
                status: "cancelled",
                ...(o ? {
                  additionalData: o
                } : {})
              });
            }
            this.stampCancelledToolTiming(i), this.unfinishedToolCallIds.delete(n);
          }
        }
        stampCancelledToolTiming(e) {
          const n = this.composerDataService.getComposerBubbleUntracked(this.composerDataHandle, e),
            i = Ryf({
              startedAtMs: void 0,
              completedAtMs: void 0
            }, n ?? {}, Date.now());
          i.startedAtMs === void 0 || i.completedAtMs === void 0 || this.stampBubbleTiming(e, i);
        }
        isActiveForCurrentGeneration() {
          const e = UB(this.composerDataHandle);
          return e === void 0 ? !1 : this.generationUUID === void 0 || e.chatGenerationUUID === this.generationUUID;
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
          const e = this.composerDataService.getComposerData(this.composerDataHandle);
          if (!e) return;
          const n = e.fullConversationHeadersOnly,
            i = hel(e.queueItems ?? []);
          for (let a = n.length - 1; a >= 0; a--) {
            const l = n[a];
            if (l.type !== qr.HUMAN) break;
            if (e.conversationMap[l.bubbleId]?.isOptimistic === !0) i.add(l.bubbleId);else if (!i.has(l.bubbleId)) break;
          }
          let r = n.length;
          for (; r > 0 && n[r - 1]?.type === qr.HUMAN;) r--;
          const s = r + _ef({
              headers: n.slice(r).map(a => ({
                bubbleId: a.bubbleId,
                isHuman: !0
              })),
              unconfirmedSteerMessageIds: i
            }),
            o = n[s - 1];
          if (o !== void 0) return e.conversationMap[o.bubbleId];
        }
        dispose() {
          this.disposed || (this.disposed = !0, this.isActiveForCurrentGeneration() ? this.textDeltaCoalescer.dispose() : this.textDeltaCoalescer.disposeWithoutFlush(), this.partialToolCallCoalescer.dispose(), this.cancelUnfinishedToolCalls(), this.thinkingWordStreamer?.flush(), x1(this.askQuestionQueryHandler, this.thinkingWordStreamer, this.taskToolCallHandler, this.shellToolCallHandler, this.editToolCallHandler), this.thinkingWordStreamer = void 0, this.responseComparisonGenerationId !== void 0 && mp0(this.composerDataHandle, this.responseComparisonGenerationId));
        }
        handleResponseComparison(e) {
          const n = e.message,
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
                    case Qsi.PARENT_FIRST:
                      o = "parent-first";
                      break;
                    case Qsi.ALTERNATE_FIRST:
                      o = "alternate-first";
                      break;
                    case Qsi.UNSPECIFIED:
                    default:
                      Rms(this.composerDataHandle, i, r);
                      return;
                  }
                  const a = s.parentResponse;
                  if (s.parentInvocationId.length === 0 || s.alternateInvocationId.length === 0) {
                    Rms(this.composerDataHandle, i, r);
                    return;
                  }
                  g7f(this.composerDataHandle, {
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
                v7f(this.composerDataHandle, i, r, n.value.event.value.text);
                break;
              case "completed":
                _7f(this.composerDataHandle, i, r);
                break;
              case "skipped":
              case void 0:
                Rms(this.composerDataHandle, i, r);
                break;
              default:
                {
                  const s = n.value.event;
                  break;
                }
            }
          } catch (s) {
            throw Rms(this.composerDataHandle, i, r), s;
          }
        }
        isAutoRoutingResultDisplayEnabled() {
          return this.instantiationService.invokeFunction(e => e.get(Pr).getFeatureGateProperty("composer_auto_routing_result_display").nonReactive());
        }
        handleRoutedModel(e) {
          if (e.length === 0) return;
          this.pendingRoutedModelLabel = e;
          const n = this.composerDataService.getLastHumanBubble(this.composerDataHandle);
          n !== void 0 && n.routedModelLabel !== e && this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, n.bubbleId, i => {
            i("routedModelLabel", e);
          });
        }
        async handleToolCallDelta(e, n) {
          const i = n.message;
          if (i.case !== "toolCallDelta") return;
          this.notifyFirstTokenIfNeeded();
          const r = this.composerDataHandle.data.composerId,
            s = i.value.callId,
            o = i.value.toolCallDelta?.delta.case,
            a = i.value.toolCallDelta?.delta.value;
          if (o && a) {
            const l = o.replace(/Delta$/, ""),
              c = this.specialToolHandlers.get(l);
            c && (await Lze(this.asyncOperationRegistry, r, "process_tool_call_delta", () => c.handleToolCallDelta(e, a, s), {
              lastToolCallId: s,
              lastToolName: l
            }));
          }
        }
        async handlePartialToolCall(e, n) {
          var i = [];
          try {
            const o = n.message;
            if (o.case !== "partialToolCall") return;
            this.notifyFirstTokenIfNeeded();
            const a = o.value.toolCall;
            if (!a) return;
            const l = a.tool.case,
              c = o.value.callId;
            if (this.isArglessTaskPartialToolCall(a) || this.markToolCallAsUnfinished(c), !l) return;
            const u = !this.tracedPartialToolCallIds.has(c);
            u && this.tracedPartialToolCallIds.add(c);
            const d = rkl(i, u ? this.createToolProcessingSpan(e, "processPartialToolCall", c, l) : void 0),
              h = this.specialToolHandlers.get(l);
            if (h) {
              await h.handlePartialToolCall(a, c);
              return;
            }
            try {
              const p = await gxi(a, c, this.instantiationService, {
                  conversationParentAgentId: this.resolveConversationParentAgentId()
                }),
                f = this.getExistingToolFormerBubbleId(c);
              if (f !== void 0) {
                this.partialToolCallCoalescer.enqueue(c, {
                  bubbleId: f,
                  toolFormerData: p
                });
                return;
              }
              Am(() => {
                const g = this.getOrCreateToolFormerBubbleId(e, p);
                g !== void 0 && this.upsertToolFormerBubbleData(g, p);
              });
            } catch (p) {
              if (p instanceof Error && p.message.includes("Unsupported tool type")) {
                this.handleTextDelta(e, `[Tool: ${l}]
`);
                return;
              }
              throw p;
            }
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            skl(i, r, s);
          }
        }
        async handleToolCallStarted(e, n) {
          const i = n.message;
          if (i.case !== "toolCallStarted") return;
          this.notifyFirstTokenIfNeeded();
          const r = this.composerDataHandle.data.composerId,
            s = i.value.toolCall;
          if (!s) return;
          const o = s.tool.case,
            a = i.value.callId;
          this.markToolCallAsUnfinished(a), o && (await Lze(this.asyncOperationRegistry, r, "process_tool_call_started", async () => {
            const l = this.specialToolHandlers.get(o);
            if (l) {
              await l.handleToolCallStarted(s, a);
              return;
            }
            try {
              const c = await gxi(s, a, this.instantiationService, {
                conversationParentAgentId: this.resolveConversationParentAgentId()
              });
              Am(() => {
                const u = this.getOrCreateToolFormerBubbleId(e, c);
                u !== void 0 && this.upsertToolFormerBubbleData(u, c);
              });
            } catch (c) {
              if (c instanceof Error && c.message.includes("Unsupported tool type")) this.handleTextDelta(e, `[Tool: ${o}]
`);else throw c;
            }
          }, {
            lastToolCallId: a,
            lastToolName: o
          }));
        }
        async handleToolCallCompleted(e, n) {
          const i = n.message;
          if (i.case !== "toolCallCompleted") return;
          const r = this.composerDataHandle.data.composerId,
            s = i.value.callId,
            o = i.value.toolCall;
          if (!o) return;
          const a = o.tool.case;
          if (this.markToolCallAsFinished(s), a === "deleteToolCall") {
            const l = o.tool.value,
              c = l.args?.path,
              u = l.result?.result?.case === "success";
            c && u && this.instantiationService.invokeFunction(d => {
              const h = d.get(sbe),
                g = d.get(no).getComposerData(this.composerDataHandle)?.modelConfig?.modelName;
              h.recordAiDeletedFile(c, {
                composerId: r,
                model: g
              }).catch(_ => {
                console.error("[AgentResponseAdapter] Error recording AI deleted file:", _);
              });
            });
          }
          if (a === "editToolCall") {
            const l = o.tool.value,
              c = l.args?.path,
              u = l.result?.result?.case === "success";
            c && u && M0e(c) && this.canvasWrittenPaths.add(c);
          }
          if (a === "switchModeToolCall") {
            const l = o.tool.value,
              c = l.result?.result?.case === "success" ? l.result.result.value.toModeId : void 0;
            c && this.hooks.onSwitchModeToolCallCompleted?.({
              targetModeId: c
            });
          }
          await Lze(this.asyncOperationRegistry, r, "process_tool_call_completed", async () => {
            if (a) {
              const l = this.specialToolHandlers.get(a);
              if (l) {
                const c = this.getToolExecutionLocation(a);
                await Lze(this.asyncOperationRegistry, r, c, () => l.handleToolCallCompleted(o, s), {
                  lastToolCallId: s,
                  lastToolName: a
                });
                const u = this.getToolFormer(),
                  d = u.getBubbleIdByToolCallId(s);
                d && u.setBubbleData(d, {
                  toolCall: o
                });
                return;
              }
              try {
                const c = await gxi(o, s, this.instantiationService, {
                  conversationParentAgentId: this.resolveConversationParentAgentId()
                });
                Am(() => {
                  const u = this.getOrCreateToolFormerBubbleId(e, c);
                  u !== void 0 && this.upsertToolFormerBubbleData(u, c);
                });
              } catch (c) {
                if (c instanceof Error && c.message.includes("Unsupported tool type")) {
                  this.handleTextDelta(e, `[Tool: ${a}]
`);
                  return;
                }
                throw c;
              }
            }
          }, {
            lastToolCallId: s,
            lastToolName: a
          });
        }
        getToolExecutionLocation(e) {
          switch (e) {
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
          const e = this.instantiationService.invokeFunction(l => l.get(no)),
            n = this.instantiationService.invokeFunction(l => l.get(Ni)),
            i = this.instantiationService.invokeFunction(l => l.get(qh)),
            r = Cb1({
              writtenPaths: this.canvasWrittenPaths,
              handledPaths: this.handledCanvasPaths
            });
          if (r.paths.length === 0) {
            this.canvasWrittenPaths.size > 0 && tMe(i, "Canvas detection: all written paths already handled", {
              composerId: this.composerDataHandle.data.composerId,
              writtenPathCount: this.canvasWrittenPaths.size,
              handledPathCount: this.handledCanvasPaths.size
            });
            return;
          }
          const s = this.composerDataHandle.data.composerId;
          tMe(i, "Canvas detected via tool write", {
            composerId: s
          });
          const o = new Set();
          for (const l of this.composerDataHandle.data.newlyCreatedFiles ?? []) o.add(l.uri.fsPath);
          const a = Ib1({
            decision: r,
            headers: this.composerDataHandle.data.fullConversationHeadersOnly,
            existingActiveCanvas: vhe(this.composerDataHandle.data.activeCanvas),
            newlyCreatedFilePaths: o,
            isHuman: l => l.type === qr.HUMAN,
            handledPaths: this.handledCanvasPaths,
            applyActiveCanvas: (l, c) => {
              e.updateComposerDataSetStore(this.composerDataHandle, u => {
                u("activeCanvas", l), c && u("canvasPillCollapsed", !1);
              });
            }
          });
          a.applied ? tMe(i, "Canvas surfaced", {
            composerId: s,
            detectionSource: "tool_write"
          }) : n.error("[AgentResponseAdapter] Failed to surface canvas:", r.paths.join(", "), a.error);
        }
        stampBubbleTiming(e, n) {
          if (e === void 0) return;
          const i = this.composerDataService.getComposerBubbleUntracked(this.composerDataHandle, e);
          if (i === void 0) return;
          const r = XAn(i, n);
          r !== i && this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, e, s => {
            s("createdAt", r.createdAt), s("startedAtMs", r.startedAtMs), s("completedAtMs", r.completedAtMs);
          });
        }
        stampToolCallTiming(e) {
          const n = e.message;
          if (n.case !== "toolCallStarted" && n.case !== "toolCallCompleted" && n.case !== "partialToolCall") return;
          const i = n.value.toolCall;
          if (i === void 0) return;
          const r = this.getExistingToolFormerBubbleId(n.value.callId),
            s = fEt({
              kind: "tool",
              toolCall: i
            });
          if (n.case !== "toolCallCompleted") {
            this.stampBubbleTiming(r, s);
            return;
          }
          const o = r ? this.composerDataService.getComposerBubbleUntracked(this.composerDataHandle, r) : void 0;
          this.stampBubbleTiming(r, Ryf(s, o ?? {}, Date.now()));
        }
        handleTextDelta(e, n, i) {
          if (n.length === 0 || (this.partialToolCallCoalescer.flush(), this.appendToMessageAboveToolRows(n, i))) return;
          this.cancelUnfinishedToolCalls();
          const r = this.composerDataService,
            s = r.getComposerData(this.composerDataHandle);
          if (!s) return;
          const o = this.getLastInFlightBubble(),
            a = o !== void 0 && s.generatingBubbleIds?.includes(o.bubbleId) === !0,
            l = Kh0(o, a);
          let c = !l && o !== void 0 ? o : void 0;
          if (l) {
            const h = S7f(o),
              p = Qh0(i),
              f = this.claimLiveStepBubbleId(),
              g = {
                ...p,
                ...(f === void 0 ? {} : {
                  bubbleId: f
                }),
                ...(h === void 0 ? {} : {
                  thinkingStyle: h
                })
              };
            Am(() => {
              r.appendComposerBubbles(this.composerDataHandle, [g], BFe(e)), r.updateComposerDataSetStore(this.composerDataHandle, _ => _("generatingBubbleIds", [g.bubbleId]));
            }), c = g;
          }
          const u = c ?? r.getLastAiBubble(this.composerDataHandle);
          if (!u) return;
          const d = u.text + n;
          r.updateComposerBubbleSetStore(this.composerDataHandle, u.bubbleId, h => h("text", d)), this.lastTextMessage = Yh0(u.bubbleId, i);
        }
        appendToMessageAboveToolRows(e, n) {
          const i = this.composerDataService.getComposerData(this.composerDataHandle),
            r = this.getLastInFlightBubble();
          if (i === void 0 || r === void 0) return !1;
          const s = i.fullConversationHeadersOnly,
            o = s.findLastIndex(c => c.bubbleId === r.bubbleId),
            a = Xh0({
              message: this.lastTextMessage,
              startedAtMs: n?.startedAtMs,
              bubblesFromLast: (function* () {
                for (let c = o; c >= 0; c--) yield i.conversationMap[s[c].bubbleId];
              })()
            }),
            l = a === void 0 ? void 0 : i.conversationMap[a];
          return l === void 0 ? !1 : (this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, l.bubbleId, c => c("text", l.text + e)), !0);
        }
        appendThinkingText(e) {
          const n = this.currentThinkingBubbleId;
          if (!n) return;
          this.composerDataService.updateComposerBubbleSetStore(this.composerDataHandle, n, r => r("thinking", s => ep0(s, e)));
        }