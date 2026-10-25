resumeChat(t, e) {
          const n = t.composerId;
          if (!this._composerDataService.getComposerData(t)) throw new Error("Cannot resume: chat not found");
          const r = this._composerDataService.getRootHandle(t);
          this.submitChatMaybeAbortCurrent(n, "", {
            ...(e ?? {}),
            isResume: !0,
            bubbleId: void 0,
            ignoreQueuing: !0
          });
        }
        async triggerManualSummarization(t, e) {
          const n = t.composerId,
            i = t.data;
          if ((i.fullConversationHeadersOnly?.length ?? 0) === 0 && (i.conversationState?.turns?.length ?? 0) === 0 && (i.conversationCheckpointLastUpdatedAt ?? 0) === 0) return;
          if (this.isLiveTurnBlockingSummarize(t)) {
            this._notificationService.notify({
              severity: ii.Info,
              message: "You cannot summarize while the agent is still working."
            });
            return;
          }
          this._analyticsService.trackEvent("composer.manual_summarization", {
            contextPercentageUsed: i.contextUsagePercentFloat ?? 0
          });
          const r = mG(i) ? i.createdFromBackgroundAgent?.bcId : void 0;
          if (r && r !== xPe) {
            try {
              await (await this._aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(new Eqe({
                bcId: r,
                followupId: xi(),
                synchronous: !0,
                followupConversationAction: new FI({
                  action: {
                    case: "summarizeAction",
                    value: new BTr({})
                  }
                }),
                followupSource: this._workbenchEnvironmentService.isGlass ? Ll.GLASS : Ll.EDITOR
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
            const u = this._composerDataService.getLastBubble(t);
            if (u?.capabilityType === lo.SUMMARIZATION) o = u.bubbleId, u.summarizationAborted && this._composerDataService.updateComposerBubbleSetStore(t, o, d => d("summarizationAborted", !1));else {
              const d = {
                ...Q_(),
                type: qr.AI,
                text: "",
                capabilityType: lo.SUMMARIZATION
              };
              o = d.bubbleId, await this._composerDataService.appendComposerBubbles(t, [d]), a = !0;
            }
          } catch (u) {
            throw s(), u;
          }
          const l = xi(),
            c = this._abortControllerFactory.create("composer", {
              composerId: n,
              requestId: l,
              context: "triggerManualSummarization"
            }, this.getAbortControllerSamplingRate());
          try {
            this._composerDataService.updateComposerDataSetStore(t, u => {
              u("status", "generating"), u("generatingBubbleIds", [o]), u("manualSummarization", {
                bubbleId: o,
                runId: l
              });
            }), s(), await this._composerAgentService.summarize(t, c);
          } catch (u) {
            const d = t.data.manualSummarization?.runId === l,
              h = this._composerDataService.getComposerBubble(t, o)?.summarizationAborted === !0,
              p = t.data.generatingBubbleIds?.includes(o) === !0,
              f = d && !h && p && !c.signal.aborted;
            throw d && !h && p && (!c.signal.aborted && a ? this._composerDataService.deleteComposerBubbles(t, [o]) : this.markSummarizationBubblesAborted(t, [o])), f && this.notifySummarizationFailure(u), this._logService.error("[composer] Error during NAL summarization:", u), u;
          } finally {
            s();
            const u = t.data.manualSummarization?.runId === l;
            u && this._composerDataService.updateComposerDataSetStore(t, h => h("manualSummarization", void 0)), u && (t.data.generatingBubbleIds?.includes(o) || t.data.status === "generating" && t.data.chatGenerationUUID === void 0 && (t.data.generatingBubbleIds ?? []).length === 0) && (this._composerDataService.updateComposerDataSetStore(t, h => {
              h("status", "completed"), h("generatingBubbleIds", []);
            }), this._composerDataService.getComposerCapability(t, lo.QUEUING)?.tryDispatchNextQueueItem());
          }
        }
        notifySummarizationFailure(t) {
          const e = t instanceof Tpe ? t.displayInfo : void 0,
            n = e?.title?.trim(),
            i = e?.detail?.trim(),
            r = n && i ? `${n}: ${i}` : n || i || "Failed to summarize conversation.";
          this._notificationService.error(r);
        }
        isLiveTurnBlockingSummarize(t) {
          if ((t.data.generatingBubbleIds ?? []).some(r => this._composerDataService.getComposerBubble(t, r)?.capabilityType !== lo.SUMMARIZATION)) return !0;
          if (!(t.data.manualSummarization !== void 0)) {
            if (t.data.status === "generating") return !0;
            const r = mG(t.data) ? t.data.createdFromBackgroundAgent?.bcId : void 0;
            if (r !== void 0 && this._cloudAgentRepositoryService?.getAgentHeader(r)?.status.value === "in_progress") return !0;
            const s = r === void 0 ? void 0 : this._backgroundComposerDataService.data.backgroundComposers.find(o => o.bcId === r);
            if (DA(s?.status)) return !0;
          }
          return qRf({
            composerDataHandle: t,
            composerDataService: this._composerDataService
          });
        }
        shouldSkipCapabilities(t, e) {
          return t === "*" || (t ?? []).includes(e);
        }
        logClientStreamAbort(t) {
          const e = {
            composerId: t.composerId,
            requestId: t.requestId,
            abortSource: t.source,
            ...(t.metadata ?? {})
          };
          this._structuredLogService.error("composer", "Client stream abort", new Error(t.source), e);
        }
        _abortLocalModeRunController(t, e) {
          if (!Rl.localMode) return;
          const n = this._localModeRunAbortControllers.get(t);
          n !== void 0 && (e.generationUUID !== void 0 && n.generationUUID !== e.generationUUID || (this._localModeRunAbortControllers.delete(t), n.abortController.signal.aborted || n.abortController.abort(e.reason)));
        }
        markSummarizationBubblesAborted(t, e) {
          const n = t.data.manualSummarization?.bubbleId;
          if (n !== void 0) for (const i of e ?? []) {
            if (i !== n) continue;
            this._composerDataService.getComposerBubble(t, i)?.capabilityType === lo.SUMMARIZATION && this._composerDataService.updateComposerBubbleSetStore(t, i, s => s("summarizationAborted", !0));
          }
        }
        handleAbortChat(t, e) {
          let n = e?.humanBubbleId;
          const i = e?.abortReason ?? "error",
            r = i === "user" && e?.humanBubbleId === void 0,
            s = t.composerId,
            o = t.data;
          if (!o) return;
          const a = o.chatGenerationUUID;
          if (a && this._remoteControlAbortGenerations.has(a)) {
            this.stopChat(t, "remote_control");
            return;
          }
          const l = this._composerDataService.getLastHumanBubbleId(t, {
            skipUnconfirmedSteers: !0
          });
          if (n || (n = l), !n) return;
          const c = o.chatGenerationUUID;
          if (c && this._skipHandleAbortChat.has(c) && i !== "user") return;
          c && r && this._skipHandleAbortChat.add(c);
          const u = this._composerDataService.getComposerBubble(t, n),
            d = this._composerDataService.getLoadedConversation(t),
            h = d.findIndex(M => M.bubbleId === n),
            p = this._composerDataService.getComposerBubbleIndex(t, n),
            f = p === 0;
          if (!u || n !== l || (this.stopChat(t, i), this._abortLocalModeRunController(s, {
            reason: "user_stopped_generation"
          }), i === "migration")) return;
          const g = d.slice(h + 1).filter(M => M.type === qr.AI).map(M => this._composerDataService.getComposerBubble(t, M.bubbleId)).filter(Ym),
            _ = g.some(M => M.capabilityType === lo.TOOL_FORMER && (M.toolFormerData?.tool === St.EDIT_FILE_V2 || M.toolFormerData?.tool === St.EDIT_FILE) && M.toolFormerData.status === "completed"),
            b = g.some(M => M.capabilityType === lo.TOOL_FORMER && M.toolFormerData?.tool === St.RUN_TERMINAL_COMMAND_V2 && M.toolFormerData.additionalData?.status === "success"),
            y = g.some(M => M.capabilityType === lo.TOOL_FORMER && M.toolFormerData?.tool === St.CREATE_PLAN && !!M.toolFormerData.params?.plan),
            S = o.subagentInfo?.parentComposerId !== void 0,
            k = o.subagentInfo?.subagentTypeName === tI,
            w = o.subagentInfo?.subagentTypeName === Oke,
            T = S && p > 0 && u.isSimulatedMsg !== !0,
            I = k || w || T,
            A = !WDf(u) || S && !I;
          if (_ || b || y) return;
          const P = g.every(M => M.type === qr.AI && !M.text?.trim() && !M.thinking?.text && M.capabilityType === void 0 && M.toolFormerData === void 0 && !M.serviceStatusUpdate && M.isPlaceholder !== !0 && (M.codeBlocks?.length ?? 0) === 0 && M.errorDetails === void 0);
          if (u.isSteer !== !0 && P) {
            const M = !qIn(o);
            if (!A && M) {
              this._composerDataService.deleteComposerBubbles(t, g.map(j => j.bubbleId)), this._composerDataService.updateComposerDataSetStore(t, j => {
                Am(() => {
                  j("editingBubbleId", n), j("conversationState", u.conversationState), j("_checkpointEpoch", (t.data._checkpointEpoch ?? 0) + 1);
                });
              }, {
                reason: "restore_or_rewind",
                hostOwned: "unknown"
              }), this._composerViewsService.focusPrevBubble(s);
              return;
            }
            if (this._composerDataService.deleteComposerBubbles(t, [n, ...g.map(j => j.bubbleId)]), A) {
              this._composerEventService.fireShouldForceText({
                composerId: s
              }), this._composerViewsService.focus(s, !0), this._composerDataService.updateComposerDataSetStore(t, j => j("conversationState", u.conversationState), {
                reason: "restore_or_rewind",
                hostOwned: "unknown"
              }), this._composerDataService.updateComposerDataSetStore(t, j => j("_checkpointEpoch", (t.data._checkpointEpoch ?? 0) + 1));
              return;
            }
            if (this._workbenchEnvironmentService.isGlass && f && !S) {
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
            const N = SS(u.context || Ly()),
              O = u.text,
              U = u.richText;
            this._composerDataService.updateComposerData(t, {
              text: O,
              richText: U,
              context: N
            }), this._composerEventService.fireShouldForceText({
              composerId: s
            }), this._composerViewsService.focus(s, !0), this._composerDataService.updateComposerDataSetStore(t, j => j("conversationState", u.conversationState), {
              reason: "restore_or_rewind",
              hostOwned: "unknown"
            }), this._composerDataService.updateComposerDataSetStore(t, j => j("_checkpointEpoch", (t.data._checkpointEpoch ?? 0) + 1));
          } else o.text.length === 0 && l === n && u.isSimulatedMsg !== !0 && !o.subagentInfo?.parentComposerId && (this._composerDataService.updateComposerDataSetStore(t, M => M("editingBubbleId", n)), this._composerViewsService.focusPrevBubble(s));
        }
        stopChat(t, e) {
          const n = t.data;
          if (n) {
            this.markSummarizationBubblesAborted(t, n.generatingBubbleIds), e === "user" && this._composerAgentService.pauseGoalForUserInterrupt(t.composerId), this._composerDataService.updateComposerDataSetStore(t, i => {
              i("chatGenerationUUID", void 0), i("status", "aborted"), i("abortReason", e), i("generatingBubbleIds", []);
            });
            try {
              this._composerDataService.setLoadingToolFormerToolsToCancelled(t);
            } catch (i) {
              this._structuredLogService.warn("composer", "stopChat: loading-tool cancellation failed during cleanup", {
                composerId: t.composerId,
                error: String(i)
              });
            }
            try {
              this._composerDataService.setPendingToolFormerToolsToCancelled(t);
            } catch (i) {
              this._structuredLogService.warn("composer", "stopChat: pending-tool cancellation failed during cleanup", {
                composerId: t.composerId,
                error: String(i)
              });
            }
            try {
              this._composerCodeBlockService.setGeneratingCodeBlocksToAborted(t);
            } catch (i) {
              this._structuredLogService.warn("composer", "stopChat: code-block abort failed during cleanup", {
                composerId: t.composerId,
                error: String(i)
              });
            }
          }
        }
        async _restorePromptToEmptyStateDraft({
          restoredText: t,
          restoredRichText: e,
          restoredContext: n,
          errorDetails: i,
          warnMessage: r,
          restoredMode: s
        }) {
          const o = this._composerDataService.getHandleIfLoaded(uh);
          if (o) {
            this._applyRestoredPromptToDraftHandle(o, {
              restoredText: t,
              restoredRichText: e,
              restoredContext: n,
              errorDetails: i,
              restoredMode: s
            });
            return;
          }
          const a = await this._composerDataService.getComposerHandleById(uh);
          if (!a) {
            this._structuredLogService.warn("composer", r, {
              draftId: uh
            });
            return;
          }
          this._applyRestoredPromptToDraftHandle(a, {
            restoredText: t,
            restoredRichText: e,
            restoredContext: n,
            errorDetails: i,
            restoredMode: s
          });
        }
        async _restoreSubmitErrorToEmptyStateDraft(t, e, n, i, r) {
          await this._restorePromptToEmptyStateDraft({
            restoredText: t,
            restoredRichText: e,
            restoredContext: i,
            errorDetails: n,
            warnMessage: "Failed to restore empty-state draft for local glass submit error",
            restoredMode: r
          });
        }
        _applyRestoredPromptToDraftHandle(t, {
          restoredText: e,
          restoredRichText: n,
          restoredContext: i,
          errorDetails: r,
          restoredMode: s
        }) {
          const o = e ?? "";
          t.setData("conversationMap", {}), t.setData("fullConversationHeadersOnly", []), t.setData("status", "none"), t.setData("generatingBubbleIds", []), t.setData("chatGenerationUUID", void 0), t.setData("text", o), t.setData("richText", n ?? o), t.setData("context", SS(i ?? Ly())), t.setData("submitErrorDetails", r), s !== void 0 && t.setData("unifiedMode", s);
        }
        async getModelDetails(t) {
          return await this._aiService.getModelDetails({
            composerId: t
          });
        }
        async renameComposerIfNeeded(t, e) {
          this.shouldRenameComposer(t) && (await this.renameComposer(t, e));
        }
        shouldRenameComposer(t, e) {
          const n = t.data;
          return n.isBestOfNSubcomposer ? !1 : e ? n.fullConversationHeadersOnly.find(r => r.type === qr.HUMAN)?.bubbleId === e : n.isProject && n.name ? X_l(n) : n.subagentInfo?.subagentTypeName === tI ? rSr(n.name) : !n.name;
        }
        _collectAgentDisplayNamesExcluding(t) {
          const e = [],
            n = this._agentRepositoryService?.agents.value;
          if (!n) return e;
          for (const i of n) {
            if (i.id === t) continue;
            const r = i.name?.value;
            typeof r == "string" && r.length > 0 && e.push(r);
          }
          return e;
        }
        isAutoGeneratedNameReplaceable(t) {
          return t.subagentInfo?.subagentTypeName === tI ? rSr(t.name) : X_l(t);
        }
        async applyAutoGeneratedNameIfEligible({
          composerId: t,
          name: e,
          projectIcon: n,
          slot: i,
          decision: r
        }) {
          const s = await this._composerDataService.getComposerHandleById(t);
          return s ? i.commitSystemDecision(r, o => {
            let a;
            return this._composerDataService.updateComposerDataSetStore(s, l => {
              !(o !== void 0 && s.data.name === o.name) && !this.isAutoGeneratedNameReplaceable(s.data) || (l("name", e), n && l("projectIcon", n), a = {
                name: e,
                projectIcon: n
              });
            }), a;
          }) : !1;
        }
        propagateAutoGeneratedNameToBestOfNChildren({
          rootHandle: t,
          name: e,
          projectIcon: n
        }) {
          const i = t ? this._composerDataService.getComposerData(t) : void 0,
            r = Array.isArray(i?.subComposerIds) ? i.subComposerIds : [];
          for (const s of r) {
            const o = this._composerDataService.getHandleIfLoaded(s);
            (o ? this._composerDataService.getComposerData(o) : void 0)?.isBestOfNSubcomposer !== !0 || !o || this._composerDataService.updateComposerDataSetStore(o, l => {
              l("name", e), n && l("projectIcon", n);
            });
          }
        }
        async renameComposer(t, e) {
          const n = t.composerId,
            i = this._composerDataService.getComposerData(t);
          if (!i) return;
          const r = this._composerDataService.getRootHandle(t),
            s = r?.composerId ?? n,
            a = (r ? this._composerDataService.getLoadedConversation(r) : []).find(y => y.type === qr.HUMAN);
          if (!a) return;
          const l = i.subagentInfo?.subagentTypeName === tI,
            c = vQa(a.richText)?.trim() || a.text.trim(),
            u = l ? eSd(iSd(a.richText) ?? a.text, this._collectAgentDisplayNamesExcluding(n)) : c.length > 0 ? kcs({
              prompt: a.text,
              richText: a.richText
            }) : void 0,
            d = new UQm(),
            h = d.beginSystemDecision();
          let p = !1;
          const f = async (y, S) => {
              const k = await this.applyAutoGeneratedNameIfEligible({
                composerId: s,
                name: y,
                projectIcon: S,
                slot: d,
                decision: h
              });
              return k && this.propagateAutoGeneratedNameToBestOfNChildren({
                rootHandle: r,
                name: y,
                projectIcon: S
              }), p || (p = !0, e?.onNamed?.()), k;
            },
            g = y => l ? J1d(y, this._collectAgentDisplayNamesExcluding(n)) : y,
            _ = !dL(this._privateInferenceEnablementService, "chat-auto-title");
          if (_ && u !== void 0 && !(await f(u))) return;
          const b = _ ? await this.generatePrivateInferenceChatTitle({
            composerId: s,
            message: c,
            isSideChat: l
          }) : await this.generateNameTabChatTitle({
            composer: i,
            rootHandle: r,
            rootComposerId: s,
            firstHumanMessage: a,
            isSideChat: l
          });
          b !== void 0 ? await f(g(b.name), b.projectIcon) : u !== void 0 && (await f(u));
        }
        async generateNameTabChatTitle({
          composer: t,
          rootHandle: e,
          rootComposerId: n,
          firstHumanMessage: i,
          isSideChat: r
        }) {
          try {
            const s = i.context?.selectedImages ?? [],
              o = (await Promise.all(s.map(u => FRi(u, () => {}, d => this._composerFileService.readFile({
                uri: d,
                composerData: t
              })).catch(() => {})))).filter(u => u !== void 0),
              a = e ? this._composerDataService.getComposerData(e) : void 0,
              l = !r && a?.isProject === !0,
              c = await this._aiService.nameTab({
                messages: [{
                  ...i,
                  images: o
                }],
                isProject: l,
                conversationId: n,
                isSideChat: r
              });
            return c.name ? {
              name: c.name,
              projectIcon: c.icon
            } : void 0;
          } catch (s) {
            this._composerLogService.error("Error renaming composer on first message", s);
            return;
          }
        }
        async generatePrivateInferenceChatTitle({
          composerId: t,
          message: e,
          isSideChat: n
        }) {
          try {
            const i = await this.getModelDetails(t),
              r = this._composerDataService.getHandleIfLoaded(t);
            if (!r) return;
            const s = Bvl({
                composerDataService: this._composerDataService,
                modelConfigService: this._modelConfigService,
                logService: this._logService
              }, i, r),
              o = await ji0(this._agentHostProviderService, {
                conversationId: t,
                modelId: s.modelId,
                modelParameters: s.parameters,
                message: e,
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
        _trackGlassComposerSubmitIfNeeded(t) {
          if (!this._workbenchEnvironmentService.isGlass) return;
          const {
            composerId: e,
            generationUUID: n,
            text: i,
            extra: r,
            unifiedMode: s,
            userFacingModelName: o,
            queueMessageBehavior: a,
            composerHandle: l,
            composerForOverride: c
          } = t;
          if (r?.isAutoResume || r?.isAutoFollowupFromStopHook || r?.simulatedMsgReason && r?.submitEventCtx === void 0 || !i.trim()) return;
          const u = r?.unifiedModeOverride ?? s,
            h = this._composerModesService.getMode(u)?.name ?? u,
            p = this._composerModesService.getModeThinkingLevel(u),
            f = c?.modelConfig?.modelName,
            g = f && f !== "" ? f : o ?? "unknown";
          let _ = 0;
          for (const A of this._composerDataService.selectedComposerIds) {
            if (A === e) continue;
            this._composerDataService.getComposerDataIfLoaded(A)?.status === "generating" && _++;
          }
          const y = c?.context?.cursorCommands?.map(A => A.filename) ?? [],
            S = c?.status === "generating",
            k = c?.subagentInfo?.subagentTypeName === tI,
            w = r?.submitEventCtx,
            T = !!r?.ignoreQueuing,
            I = zr0({
              composerId: e,
              modeName: h,
              modeId: u,
              thinkingLevel: p,
              entry: w?.entry ?? "keyboard",
              isGenerating: S,
              queueMessageBehavior: a,
              ignoreQueuing: T,
              composerType: "pane",
              model: g,
              concurrentRunning: _,
              promptLengthChars: i.length,
              typedPromptLengthChars: Azm(r?.richText),
              isWorktree: !!c?.gitWorktree,
              isSideChat: k,
              commandNames: y.length > 0 ? y : void 0,
              invocationID: n,
              submitSource: w?.source,
              activeWorkspaceId: this._getActiveWorkspaceId(),
              repoContext: $_l({
                workspaceMetadataService: this._workspaceMetadataService,
                workspaceContextService: this._workspaceContextService,
                analyticsService: this._analyticsService
              })
            });
          this._analyticsService.trackEvent("composer.submit", I), u === "chat" && this._analyticsService.trackEvent("ask_mode.submit", {
            composerId: e,
            invocationID: n,
            context: "submit",
            commandNames: y.length > 0 ? y : void 0,
            promptLength: i.length,
            model: g
          });
        }
        _trackGlassCustomModeSubmittedIfNeeded(t) {
          if (!this._workbenchEnvironmentService.isGlass) return;
          const {
            composerId: e,
            generationUUID: n,
            text: i,
            extra: r,
            composerHandle: s,
            activeCustomMode: o
          } = t;
          if (r?.isAutoResume || r?.isAutoFollowupFromStopHook || r?.simulatedMsgReason && r?.submitEventCtx === void 0 || !i.trim() || o == null) return;
          const {
            submitted: a,
            nextActiveCustomMode: l
          } = tXk({
            snapshot: o,
            current: s.data.activeCustomMode
          });
          l !== void 0 && s.setData("activeCustomMode", l);
          const c = r?.submitEventCtx;
          this._analyticsService.trackEvent("custom_mode.lifecycle", vCf({
            action: "submitted",
            activeCustomMode: a,
            composerId: e,
            conversationId: e,
            requestId: n,
            invocationID: n,
            entrypoint: "submit",
            submitEntry: c?.entry,
            submitSource: c?.source
          }));
        }
        _buildAgentRequestHeaders(t) {
          const e = {};
          e[qDf] = ws0(t);
          const n = hnl.getValue(this._contextKeyService) === !0,
            i = !this._workbenchEnvironmentService.isBuilt;
          return n && i && (e["x-cursor-simulate-slow-provider"] = "true"), e;
        }
        _createSubmitTraceScope(t) {
          const e = fA("agent.request");
          Dds(e, {
            requestId: t
          });
          const n = D3(e, "ComposerChatService.submitChatMaybeAbortCurrent");
          Dds(n, {
            requestId: t
          });
          const i = this._getSentryReplayId();
          return i && (e.setAttribute("sentry.replay.id", i), n.setAttribute("sentry.replay.id", i)), {
            rootSpanCtx: e,
            submitSpanCtx: n,
            [Symbol.dispose]: () => {
              n.end(), e.end();
            }
          };
        }
        markRemoteControlAbort(t) {
          const e = t.data?.chatGenerationUUID;
          e && this._remoteControlAbortGenerations.add(e);
        }
        async abortChatAndWaitForFinish(t, e, n, i, r) {
          const s = this._composerDataService.getComposerData(t);
          if (!s) return;
          const o = Es0(e, s.conversationActionManager, s.chatGenerationUUID);
          o && this._skipHandleAbortChat.add(o);
          try {
            var a = [];
            try {
              if (s.chatGenerationUUID && s.status !== "generating") {
                const g = "composer.has_generation_uuid_but_not_generating",
                  _ = {
                    status: s.status,
                    chatGenerationUUID: s.chatGenerationUUID
                  };
                i ? i.reportEvent(g, _) : i2(g, _);
              }
              if (!s.conversationActionManager) {
                this._abortLocalModeRunController(s.composerId, {
                  reason: "user_stopped_generation",
                  generationUUID: o
                });
                return;
              }
              const u = s.conversationActionManager,
                d = PF(a, new Pt()),
                h = r ?? this.createComposerStreamFinishPromise(t, s.composerId, g => !o || g === o, d),
                p = {
                  activeRequestId: o,
                  status: s.status
                };
              this.logClientStreamAbort({
                composerId: s.composerId,
                requestId: o,
                source: "abort_chat_and_wait_for_finish",
                metadata: p
              });
              let f;
              if (n?.backgroundForegroundToolsBeforeInterrupt === !0) {
                const g = await this._backgroundForegroundToolsForInterrupt(t, {
                  requestId: o,
                  composerId: s.composerId
                });
                f = this._storePendingInterruptedToolCallResolutions(s.composerId, g);
              }
              this._abortLocalModeRunController(s.composerId, {
                reason: "user_stopped_generation",
                generationUUID: o
              }), u.abort("user_stopped_generation", {
                interruptedPendingToolCallResolutions: f
              }), await h;
            } catch (u) {
              var l = u,
                c = !0;
            } finally {
              Sle(a, l, c);
            }
          } finally {
            o && (this._skipHandleAbortChat.delete(o), this._remoteControlAbortGenerations.delete(o));
          }
        }
        async createMockComposer(t) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          return this._mockComposerStreamController.createMock(t);
        }
        async pushMockEvent(t, e) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          this._mockComposerStreamController.pushEvent(t, e);
        }
        async completeMockComposer(t) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          this._mockComposerStreamController.completeMock(t);
        }
        async disposeMockComposer(t) {
          if (!this._mockComposerStreamController) throw new Error("Mock composer stream controller not available (enableSmokeTestDriver must be true)");
          this._mockComposerStreamController.disposeMock(t);
        }
        async abortMockComposer(t) {
          await this.disposeMockComposer(t);
        }