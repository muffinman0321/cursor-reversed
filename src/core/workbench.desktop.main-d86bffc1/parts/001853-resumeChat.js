resumeChat(e, t) {
          const n = e.composerId;
          if (!this._composerDataService.getComposerData(e)) throw new Error("Cannot resume: chat not found");
          const r = this._composerDataService.getRootHandle(e);
          this.submitChatMaybeAbortCurrent(n, "", {
            ...(t ?? {}),
            isResume: !0,
            bubbleId: void 0,
            ignoreQueuing: !0
          });
        }
        async triggerManualSummarization(e, t) {
          const n = e.composerId,
            i = e.data;
          if ((i.fullConversationHeadersOnly?.length ?? 0) === 0 && (i.conversationState?.turns?.length ?? 0) === 0 && (i.conversationCheckpointLastUpdatedAt ?? 0) === 0) return;
          if (this.isLiveTurnBlockingSummarize(e)) {
            this._notificationService.notify({
              severity: _i.Info,
              message: "You cannot summarize while the agent is still working."
            });
            return;
          }
          this._analyticsService.trackEvent("composer.manual_summarization", {
            contextPercentageUsed: i.contextUsagePercentFloat ?? 0
          });
          const r = WG(i) ? i.createdFromBackgroundAgent?.bcId : void 0;
          if (r && r !== Hbe) {
            try {
              await (await this._aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(new NLe({
                bcId: r,
                followupId: zn(),
                synchronous: !0,
                followupConversationAction: new T1({
                  action: {
                    case: "summarizeAction",
                    value: new OGi({})
                  }
                }),
                followupSource: this._workbenchEnvironmentService.isGlass ? Rc.GLASS : Rc.EDITOR
              }));
            } catch (u) {
              throw this._logService.error("[composer] Error enqueueing cloud summarization:", u), this._notificationService.error("Failed to summarize conversation."), u;
            }
            return;
          }
          const s = await this.acquirePreGenerationSubmission(n);
          let o,
            a = !1;
          try {
            const u = this._composerDataService.getLastBubble(e);
            if (u?.capabilityType === fs.SUMMARIZATION) o = u.bubbleId, u.summarizationAborted && this._composerDataService.updateComposerBubbleSetStore(e, o, h => h("summarizationAborted", !1));else {
              const h = {
                ...Ef(),
                type: kr.AI,
                text: "",
                capabilityType: fs.SUMMARIZATION
              };
              o = h.bubbleId, await this._composerDataService.appendComposerBubbles(e, [h]), a = !0;
            }
          } catch (u) {
            throw s(), u;
          }
          const c = zn(),
            l = this._abortControllerFactory.create("composer", {
              composerId: n,
              requestId: c,
              context: "triggerManualSummarization"
            }, this.getAbortControllerSamplingRate());
          try {
            this._composerDataService.updateComposerDataSetStore(e, u => {
              u("status", "generating"), u("generatingBubbleIds", [o]), u("manualSummarization", {
                bubbleId: o,
                runId: c
              });
            }), s(), await this._composerAgentService.summarize(e, l);
          } catch (u) {
            const h = e.data.manualSummarization?.runId === c,
              p = this._composerDataService.getComposerBubble(e, o)?.summarizationAborted === !0,
              g = e.data.generatingBubbleIds?.includes(o) === !0,
              f = h && !p && g && !l.signal.aborted;
            throw h && !p && g && (!l.signal.aborted && a ? this._composerDataService.deleteComposerBubbles(e, [o]) : this.markSummarizationBubblesAborted(e, [o])), f && this.notifySummarizationFailure(u), this._logService.error("[composer] Error during NAL summarization:", u), u;
          } finally {
            s();
            const u = e.data.manualSummarization?.runId === c;
            u && this._composerDataService.updateComposerDataSetStore(e, p => p("manualSummarization", void 0)), u && (e.data.generatingBubbleIds?.includes(o) || e.data.status === "generating" && e.data.chatGenerationUUID === void 0 && (e.data.generatingBubbleIds ?? []).length === 0) && (this._composerDataService.updateComposerDataSetStore(e, p => {
              p("status", "completed"), p("generatingBubbleIds", []);
            }), this._composerDataService.getComposerCapability(e, fs.QUEUING)?.tryDispatchNextQueueItem());
          }
        }
        notifySummarizationFailure(e) {
          const t = e instanceof Foe ? e.displayInfo : void 0,
            n = t?.title?.trim(),
            i = t?.detail?.trim(),
            r = n && i ? `${n}: ${i}` : n || i || "Failed to summarize conversation.";
          this._notificationService.error(r);
        }
        isLiveTurnBlockingSummarize(e) {
          if ((e.data.generatingBubbleIds ?? []).some(r => this._composerDataService.getComposerBubble(e, r)?.capabilityType !== fs.SUMMARIZATION)) return !0;
          if (!(e.data.manualSummarization !== void 0)) {
            if (e.data.status === "generating") return !0;
            const r = WG(e.data) ? e.data.createdFromBackgroundAgent?.bcId : void 0;
            if (r !== void 0 && this._cloudAgentRepositoryService?.getAgentHeader(r)?.status.value === "in_progress") return !0;
            const s = r === void 0 ? void 0 : this._backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === r);
            if (mT(s?.status)) return !0;
          }
          return aOh({
            composerDataHandle: e,
            composerDataService: this._composerDataService
          });
        }
        shouldSkipCapabilities(e, t) {
          return e === "*" || (e ?? []).includes(t);
        }
        logClientStreamAbort(e) {
          const t = {
            composerId: e.composerId,
            requestId: e.requestId,
            abortSource: e.source,
            ...(e.metadata ?? {})
          };
          this._structuredLogService.error("composer", "Client stream abort", new Error(e.source), t);
        }
        _abortLocalModeRunController(e, t) {
          if (!Dc.localMode) return;
          const n = this._localModeRunAbortControllers.get(e);
          n !== void 0 && (t.generationUUID !== void 0 && n.generationUUID !== t.generationUUID || (this._localModeRunAbortControllers.delete(e), n.abortController.signal.aborted || n.abortController.abort(t.reason)));
        }
        markSummarizationBubblesAborted(e, t) {
          const n = e.data.manualSummarization?.bubbleId;
          if (n !== void 0) for (const i of t ?? []) {
            if (i !== n) continue;
            this._composerDataService.getComposerBubble(e, i)?.capabilityType === fs.SUMMARIZATION && this._composerDataService.updateComposerBubbleSetStore(e, i, s => s("summarizationAborted", !0));
          }
        }
        handleAbortChat(e, t) {
          let n = t?.humanBubbleId;
          const i = t?.abortReason ?? "error",
            r = i === "user" && t?.humanBubbleId === void 0,
            s = e.composerId,
            o = e.data;
          if (!o) return;
          const a = o.chatGenerationUUID;
          if (a && this._remoteControlAbortGenerations.has(a)) {
            this.stopChat(e, "remote_control");
            return;
          }
          const c = this._composerDataService.getLastHumanBubbleId(e, {
            skipUnconfirmedSteers: !0
          });
          if (n || (n = c), !n) return;
          const l = o.chatGenerationUUID;
          if (l && this._skipHandleAbortChat.has(l) && i !== "user") return;
          l && r && this._skipHandleAbortChat.add(l);
          const u = this._composerDataService.getComposerBubble(e, n),
            h = this._composerDataService.getLoadedConversation(e),
            p = h.findIndex(F => F.bubbleId === n),
            g = this._composerDataService.getComposerBubbleIndex(e, n),
            f = g === 0;
          if (!u || n !== c || (this.stopChat(e, i), this._abortLocalModeRunController(s, {
            reason: "user_stopped_generation"
          }), i === "migration")) return;
          const v = h.slice(p + 1).filter(F => F.type === kr.AI).map(F => this._composerDataService.getComposerBubble(e, F.bubbleId)).filter(Pl),
            b = v.some(F => F.capabilityType === fs.TOOL_FORMER && (F.toolFormerData?.tool === ct.EDIT_FILE_V2 || F.toolFormerData?.tool === ct.EDIT_FILE) && F.toolFormerData.status === "completed"),
            y = v.some(F => F.capabilityType === fs.TOOL_FORMER && F.toolFormerData?.tool === ct.RUN_TERMINAL_COMMAND_V2 && F.toolFormerData.additionalData?.status === "success"),
            w = v.some(F => F.capabilityType === fs.TOOL_FORMER && F.toolFormerData?.tool === ct.CREATE_PLAN && !!F.toolFormerData.params?.plan),
            E = o.subagentInfo?.parentComposerId !== void 0,
            x = o.subagentInfo?.subagentTypeName === gN,
            A = o.subagentInfo?.subagentTypeName === XXe,
            M = E && g > 0 && u.isSimulatedMsg !== !0,
            D = x || A || M,
            L = !f5h(u) || E && !D;
          if (b || y || w) return;
          const O = v.every(F => F.type === kr.AI && !F.text?.trim() && !F.thinking?.text && F.capabilityType === void 0 && F.toolFormerData === void 0 && !F.serviceStatusUpdate && F.isPlaceholder !== !0 && (F.codeBlocks?.length ?? 0) === 0 && F.errorDetails === void 0);
          if (u.isSteer !== !0 && O) {
            const F = !Gjt(o);
            if (!L && F) {
              this._composerDataService.deleteComposerBubbles(e, v.map(j => j.bubbleId)), this._composerDataService.updateComposerDataSetStore(e, j => {
                bh(() => {
                  j("editingBubbleId", n), j("conversationState", u.conversationState), j("_checkpointEpoch", (e.data._checkpointEpoch ?? 0) + 1);
                });
              }, {
                reason: "restore_or_rewind",
                hostOwned: "unknown"
              }), this._composerViewsService.focusPrevBubble(s);
              return;
            }
            if (this._composerDataService.deleteComposerBubbles(e, [n, ...v.map(j => j.bubbleId)]), L) {
              this._composerEventService.fireShouldForceText({
                composerId: s
              }), this._composerViewsService.focus(s, !0), this._composerDataService.updateComposerDataSetStore(e, j => j("conversationState", u.conversationState), {
                reason: "restore_or_rewind",
                hostOwned: "unknown"
              }), this._composerDataService.updateComposerDataSetStore(e, j => j("_checkpointEpoch", (e.data._checkpointEpoch ?? 0) + 1));
              return;
            }
            if (this._workbenchEnvironmentService.isGlass && f && !E) {
              this._commandService.executeCommand("glass.abortAgentAndRestoreQuery", {
                agentId: s,
                query: u.text,
                richText: u.richText,
                mode: o.unifiedMode,
                restoreToSection: !0,
                context: u.context
              });
              return;
            }
            const H = PI(u.context || zS()),
              B = u.text,
              G = u.richText;
            this._composerDataService.updateComposerData(e, {
              text: B,
              richText: G,
              context: H
            }), this._composerEventService.fireShouldForceText({
              composerId: s
            }), this._composerViewsService.focus(s, !0), this._composerDataService.updateComposerDataSetStore(e, j => j("conversationState", u.conversationState), {
              reason: "restore_or_rewind",
              hostOwned: "unknown"
            }), this._composerDataService.updateComposerDataSetStore(e, j => j("_checkpointEpoch", (e.data._checkpointEpoch ?? 0) + 1));
          } else o.text.length === 0 && c === n && u.isSimulatedMsg !== !0 && !o.subagentInfo?.parentComposerId && (this._composerDataService.updateComposerDataSetStore(e, F => F("editingBubbleId", n)), this._composerViewsService.focusPrevBubble(s));
        }
        stopChat(e, t) {
          const n = e.data;
          if (n) {
            this.markSummarizationBubblesAborted(e, n.generatingBubbleIds), t === "user" && this._composerAgentService.pauseGoalForUserInterrupt(e.composerId), this._composerDataService.updateComposerDataSetStore(e, i => {
              i("chatGenerationUUID", void 0), i("status", "aborted"), i("abortReason", t), i("generatingBubbleIds", []);
            });
            try {
              this._composerDataService.setLoadingToolFormerToolsToCancelled(e);
            } catch (i) {
              this._structuredLogService.warn("composer", "stopChat: loading-tool cancellation failed during cleanup", {
                composerId: e.composerId,
                error: String(i)
              });
            }
            try {
              this._composerDataService.setPendingToolFormerToolsToCancelled(e);
            } catch (i) {
              this._structuredLogService.warn("composer", "stopChat: pending-tool cancellation failed during cleanup", {
                composerId: e.composerId,
                error: String(i)
              });
            }
            try {
              this._composerCodeBlockService.setGeneratingCodeBlocksToAborted(e);
            } catch (i) {
              this._structuredLogService.warn("composer", "stopChat: code-block abort failed during cleanup", {
                composerId: e.composerId,
                error: String(i)
              });
            }
          }
        }
        async _restorePromptToEmptyStateDraft({
          restoredText: e,
          restoredRichText: t,
          restoredContext: n,
          errorDetails: i,
          warnMessage: r,
          restoredMode: s
        }) {
          const o = this._composerDataService.getHandleIfLoaded(sne);
          if (o) {
            this._applyRestoredPromptToDraftHandle(o, {
              restoredText: e,
              restoredRichText: t,
              restoredContext: n,
              errorDetails: i,
              restoredMode: s
            });
            return;
          }
          const a = await this._composerDataService.getComposerHandleById(sne);
          if (!a) {
            this._structuredLogService.warn("composer", r, {
              draftId: sne
            });
            return;
          }
          this._applyRestoredPromptToDraftHandle(a, {
            restoredText: e,
            restoredRichText: t,
            restoredContext: n,
            errorDetails: i,
            restoredMode: s
          });
        }
        async _restoreSubmitErrorToEmptyStateDraft(e, t, n, i, r) {
          await this._restorePromptToEmptyStateDraft({
            restoredText: e,
            restoredRichText: t,
            restoredContext: i,
            errorDetails: n,
            warnMessage: "Failed to restore empty-state draft for local glass submit error",
            restoredMode: r
          });
        }
        _applyRestoredPromptToDraftHandle(e, {
          restoredText: t,
          restoredRichText: n,
          restoredContext: i,
          errorDetails: r,
          restoredMode: s
        }) {
          const o = t ?? "";
          e.setData("conversationMap", {}), e.setData("fullConversationHeadersOnly", []), e.setData("status", "none"), e.setData("generatingBubbleIds", []), e.setData("chatGenerationUUID", void 0), e.setData("text", o), e.setData("richText", n ?? o), e.setData("context", PI(i ?? zS())), e.setData("submitErrorDetails", r), s !== void 0 && e.setData("unifiedMode", s);
        }
        async getModelDetails(e) {
          return await this._aiService.getModelDetails({
            composerId: e
          });
        }
        async renameComposerIfNeeded(e, t) {
          this.shouldRenameComposer(e) && (await this.renameComposer(e, t));
        }
        shouldRenameComposer(e, t) {
          const n = e.data;
          return n.isBestOfNSubcomposer ? !1 : t ? n.fullConversationHeadersOnly.find(r => r.type === kr.HUMAN)?.bubbleId === t : n.isProject && n.name ? BPo(n) : n.subagentInfo?.subagentTypeName === gN ? wgs(n.name) : !n.name;
        }
        _collectAgentDisplayNamesExcluding(e) {
          const t = [],
            n = this._agentRepositoryService?.agents.value;
          if (!n) return t;
          for (const i of n) {
            if (i.id === e) continue;
            const r = i.name?.value;
            typeof r == "string" && r.length > 0 && t.push(r);
          }
          return t;
        }
        isAutoGeneratedNameReplaceable(e) {
          return e.subagentInfo?.subagentTypeName === gN ? wgs(e.name) : BPo(e);
        }
        async applyAutoGeneratedNameIfEligible({
          composerId: e,
          name: t,
          projectIcon: n,
          slot: i,
          decision: r
        }) {
          const s = await this._composerDataService.getComposerHandleById(e);
          return s ? i.commitSystemDecision(r, o => {
            let a;
            return this._composerDataService.updateComposerDataSetStore(s, c => {
              !(o !== void 0 && s.data.name === o.name) && !this.isAutoGeneratedNameReplaceable(s.data) || (c("name", t), n && c("projectIcon", n), a = {
                name: t,
                projectIcon: n
              });
            }), a;
          }) : !1;
        }
        propagateAutoGeneratedNameToBestOfNChildren({
          rootHandle: e,
          name: t,
          projectIcon: n
        }) {
          const i = e ? this._composerDataService.getComposerData(e) : void 0,
            r = Array.isArray(i?.subComposerIds) ? i.subComposerIds : [];
          for (const s of r) {
            const o = this._composerDataService.getHandleIfLoaded(s);
            (o ? this._composerDataService.getComposerData(o) : void 0)?.isBestOfNSubcomposer !== !0 || !o || this._composerDataService.updateComposerDataSetStore(o, c => {
              c("name", t), n && c("projectIcon", n);
            });
          }
        }
        async renameComposer(e, t) {
          const n = e.composerId,
            i = this._composerDataService.getComposerData(e);
          if (!i) return;
          const r = this._composerDataService.getRootHandle(e),
            s = r?.composerId ?? n,
            a = (r ? this._composerDataService.getLoadedConversation(r) : []).find(w => w.type === kr.HUMAN);
          if (!a) return;
          const c = i.subagentInfo?.subagentTypeName === gN,
            l = WYd(a.richText)?.trim() || a.text.trim(),
            u = c ? iJg(rJg(a.richText) ?? a.text, this._collectAgentDisplayNamesExcluding(n)) : l.length > 0 ? $Ah({
              prompt: a.text,
              richText: a.richText
            }) : void 0,
            h = new sth(),
            p = h.beginSystemDecision();
          let g = !1;
          const f = async (w, E) => {
              const x = await this.applyAutoGeneratedNameIfEligible({
                composerId: s,
                name: w,
                projectIcon: E,
                slot: h,
                decision: p
              });
              return x && this.propagateAutoGeneratedNameToBestOfNChildren({
                rootHandle: r,
                name: w,
                projectIcon: E
              }), g || (g = !0, t?.onNamed?.()), x;
            },
            v = w => c ? bul(w, this._collectAgentDisplayNamesExcluding(n)) : w,
            b = !XD(this._privateInferenceEnablementService, "chat-auto-title");
          if (b && u !== void 0 && !(await f(u))) return;
          const y = b ? await this.generatePrivateInferenceChatTitle({
            composerId: s,
            message: l,
            isSideChat: c
          }) : await this.generateNameTabChatTitle({
            composer: i,
            rootHandle: r,
            rootComposerId: s,
            firstHumanMessage: a,
            isSideChat: c
          });
          y !== void 0 ? await f(v(y.name), y.projectIcon) : u !== void 0 && (await f(u));
        }
        async generateNameTabChatTitle({
          composer: e,
          rootHandle: t,
          rootComposerId: n,
          firstHumanMessage: i,
          isSideChat: r
        }) {
          try {
            const s = i.context?.selectedImages ?? [],
              o = (await Promise.all(s.map(u => z6n(u, () => {}, h => this._composerFileService.readFile({
                uri: h,
                composerData: e
              })).catch(() => {})))).filter(u => u !== void 0),
              a = t ? this._composerDataService.getComposerData(t) : void 0,
              c = !r && a?.isProject === !0,
              l = await this._aiService.nameTab({
                messages: [{
                  ...i,
                  images: o
                }],
                isProject: c,
                conversationId: n,
                isSideChat: r
              });
            return l.name ? {
              name: l.name,
              projectIcon: l.icon
            } : void 0;
          } catch (s) {
            this._composerLogService.error("Error renaming composer on first message", s);
            return;
          }
        }
        async generatePrivateInferenceChatTitle({
          composerId: e,
          message: t,
          isSideChat: n
        }) {
          try {
            const i = await this.getModelDetails(e),
              r = this._composerDataService.getHandleIfLoaded(e);
            if (!r) return;
            const s = LDo({
                composerDataService: this._composerDataService,
                modelConfigService: this._modelConfigService,
                logService: this._logService
              }, i, r),
              o = await kD_(this._agentHostProviderService, {
                conversationId: e,
                modelId: s.modelId,
                modelParameters: s.parameters,
                message: t,
                isSideChat: n
              });
            return o === void 0 ? void 0 : {
              name: o
            };
          } catch (i) {
            this._composerLogService.error("Error naming composer on the private inference gateway", i);
            return;
          }
        }
        _trackGlassComposerSubmitIfNeeded(e) {
          if (!this._workbenchEnvironmentService.isGlass) return;
          const {
            composerId: t,
            generationUUID: n,
            text: i,
            extra: r,
            unifiedMode: s,
            userFacingModelName: o,
            queueMessageBehavior: a,
            composerHandle: c,
            composerForOverride: l
          } = e;
          if (r?.isAutoResume || r?.isAutoFollowupFromStopHook || r?.simulatedMsgReason && r?.submitEventCtx === void 0 || !i.trim()) return;
          const u = r?.unifiedModeOverride ?? s,
            p = this._composerModesService.getMode(u)?.name ?? u,
            g = this._composerModesService.getModeThinkingLevel(u),
            f = l?.modelConfig?.modelName,
            v = f && f !== "" ? f : o ?? "unknown";
          let b = 0;
          for (const L of this._composerDataService.selectedComposerIds) {
            if (L === t) continue;
            this._composerDataService.getComposerDataIfLoaded(L)?.status === "generating" && b++;
          }
          const w = l?.context?.cursorCommands?.map(L => L.filename) ?? [],
            E = l?.status === "generating",
            x = l?.subagentInfo?.subagentTypeName === gN,
            A = r?.submitEventCtx,
            M = !!r?.ignoreQueuing,
            D = EP_({
              composerId: t,
              modeName: p,
              modeId: u,
              thinkingLevel: g,
              entry: A?.entry ?? "keyboard",
              isGenerating: E,
              queueMessageBehavior: a,
              ignoreQueuing: M,
              composerType: "pane",
              model: v,
              concurrentRunning: b,
              promptLengthChars: i.length,
              typedPromptLengthChars: XYd(r?.richText),
              isWorktree: !!l?.gitWorktree,
              isSideChat: x,
              commandNames: w.length > 0 ? w : void 0,
              invocationID: n,
              submitSource: A?.source,
              activeWorkspaceId: this._getActiveWorkspaceId(),
              repoContext: APo({
                workspaceMetadataService: this._workspaceMetadataService,
                workspaceContextService: this._workspaceContextService,
                analyticsService: this._analyticsService
              })
            });
          this._analyticsService.trackEvent("composer.submit", D), u === "chat" && this._analyticsService.trackEvent("ask_mode.submit", {
            composerId: t,
            invocationID: n,
            context: "submit",
            commandNames: w.length > 0 ? w : void 0,
            promptLength: i.length,
            model: v
          });
        }
        _trackGlassCustomModeSubmittedIfNeeded(e) {
          if (!this._workbenchEnvironmentService.isGlass) return;
          const {
            composerId: t,
            generationUUID: n,
            text: i,
            extra: r,
            composerHandle: s,
            activeCustomMode: o
          } = e;
          if (r?.isAutoResume || r?.isAutoFollowupFromStopHook || r?.simulatedMsgReason && r?.submitEventCtx === void 0 || !i.trim() || o == null) return;
          const {
            submitted: a,
            nextActiveCustomMode: c
          } = M1_({
            snapshot: o,
            current: s.data.activeCustomMode
          });
          c !== void 0 && s.setData("activeCustomMode", c);
          const l = r?.submitEventCtx;
          this._analyticsService.trackEvent("custom_mode.lifecycle", O1_({
            action: "submitted",
            activeCustomMode: a,
            composerId: t,
            conversationId: t,
            requestId: n,
            invocationID: n,
            entrypoint: "submit",
            submitEntry: l?.entry,
            submitSource: l?.source
          }));
        }
        _buildAgentRequestHeaders(e) {
          const t = {};
          t[_5h] = iL_(e);
          const n = Tyo.getValue(this._contextKeyService) === !0,
            i = !this._workbenchEnvironmentService.isBuilt;
          return n && i && (t["x-cursor-simulate-slow-provider"] = "true"), t;
        }
        _createSubmitTraceScope(e) {
          const t = GT("agent.request");
          $ir(t, {
            requestId: e
          });
          const n = bD(t, "ComposerChatService.submitChatMaybeAbortCurrent");
          $ir(n, {
            requestId: e
          });
          const i = this._getSentryReplayId();
          return i && (t.setAttribute("sentry.replay.id", i), n.setAttribute("sentry.replay.id", i)), {
            rootSpanCtx: t,
            submitSpanCtx: n,
            [Symbol.dispose]: () => {
              n.end(), t.end();
            }
          };
        }
        markRemoteControlAbort(e) {
          const t = e.data?.chatGenerationUUID;
          t && this._remoteControlAbortGenerations.add(t);
        }
        async abortChatAndWaitForFinish(e, t, n, i, r) {
          const s = this._composerDataService.getComposerData(e);
          if (!s) return;
          const o = oL_(t, s.conversationActionManager, s.chatGenerationUUID);
          o && this._skipHandleAbortChat.add(o);
          try {
            var a = [];
            try {
              if (s.chatGenerationUUID && s.status !== "generating") {
                const v = "composer.has_generation_uuid_but_not_generating",
                  b = {
                    status: s.status,
                    chatGenerationUUID: s.chatGenerationUUID
                  };
                i ? i.reportEvent(v, b) : xE(v, b);
              }
              if (!s.conversationActionManager) {
                this._abortLocalModeRunController(s.composerId, {
                  reason: "user_stopped_generation",
                  generationUUID: o
                });
                return;
              }
              const u = s.conversationActionManager,
                h = NN(a, new We()),
                p = r ?? this.createComposerStreamFinishPromise(e, s.composerId, v => !o || v === o, h),
                g = {
                  activeRequestId: o,
                  status: s.status
                };
              this.logClientStreamAbort({
                composerId: s.composerId,
                requestId: o,
                source: "abort_chat_and_wait_for_finish",
                metadata: g
              });
              let f;
              if (n?.backgroundForegroundToolsBeforeInterrupt === !0) {
                const v = await this._backgroundForegroundToolsForInterrupt(e, {
                  requestId: o,
                  composerId: s.composerId
                });
                f = this._storePendingInterruptedToolCallResolutions(s.composerId, v);
              }
              this._abortLocalModeRunController(s.composerId, {
                reason: "user_stopped_generation",
                generationUUID: o
              }), u.abort("user_stopped_generation", {
                interruptedPendingToolCallResolutions: f
              }), await p;
            } catch (u) {
              var c = u,
                l = !0;
            } finally {
              GZ(a, c, l);
            }
          } finally {
            o && (this._skipHandleAbortChat.delete(o), this._remoteControlAbortGenerations.delete(o));
          }
        }
        async createMockComposer(e) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          return this._mockComposerStreamController.createMock(e);
        }
        async pushMockEvent(e, t) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          this._mockComposerStreamController.pushEvent(e, t);
        }
        async completeMockComposer(e) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          this._mockComposerStreamController.completeMock(e);
        }
        async disposeMockComposer(e) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          this._mockComposerStreamController.disposeMock(e);
        }
        async abortMockComposer(e) {
          await this.disposeMockComposer(e);
        }