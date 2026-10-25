var z4,
  JI,
  _ds,
  AF = L({
    "composerPlanService.js"() {
      "use strict";

      E(), kt(), Un(), Lu(), Hu(), ju(), og(), Su(), Hl(), iS(), g1(), C2(), Vg(), Sn(), $o(), BT(), bs(), ta(), qf(), FB(), Ja(), qt(), Ve(), Da(), xV(), Zpe(), ME(), Ss(), qn(), er(), wu(), Nd(), U4(), ao(), eTe(), flt(), sMe(), vds(), BB(), ZI(), t7(), ZPe(), sh(), wr(), D1(), cI(), z4 = o2n, JI = (t => (t.NONE = "none", t.ACTIVE = "active", t.COMPLETE = "complete", t))(JI || {}), _ds = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
          super(), this._composerDataService = t, this._composerEventService = e, this._composerService = n, this._composerViewsService = i, this._editorService = r, this._experimentService = s, this._instantiationService = o, this._modelConfigService = a, this._reactiveStorageService = l, this._composerContextService = c, this._analyticsService = u, this._composerModesService = d, this._storageService = h, this._editorGroupsService = p, this._inlineDiffService = f, this._composerCodeBlockService = g, this._reviewChangesService = _, this._composerChatService = b, this._planStorageService = y, this._filesConfigurationService = S, this._composerUtilsService = k, this._pathService = w, this._environmentService = T, this._workspaceContextService = I, this._composerLogService = A, this.suggestedPlans = [], this._pendingScrollToTodos = new Set(), this._activeBuildComposersByPlanId = new Map(), this._planScanMemo = new Map(), this._onNewPlanSuggested = this._register(new Ze()), this.onNewPlanSuggested = this._onNewPlanSuggested.event, this._onDidPlanUpdate = this._register(new Ze()), this.onDidPlanUpdate = this._onDidPlanUpdate.event, this._onDidPlanStreamingStateChange = this._register(new Ze()), this.onDidPlanStreamingStateChange = this._onDidPlanStreamingStateChange.event, this._activePlanModelRefs = new Map(), this._register(this.onDidPlanUpdate(() => this._planScanMemo.clear())), this._register(this._planStorageService.onDidChangePlan(({
            planId: M,
            uri: N
          }) => {
            this._onDidPlanUpdate.fire({
              planId: M,
              uri: N
            });
          })), this._register(this._composerEventService.onDidComposerStopGenerating(({
            composerId: M,
            hadActiveGeneration: N
          }) => {
            this._discardPlanModelsForComposer(M), N && this.notifyBuilderStopped(M);
          }));
          const P = this._environmentService.isGlass ? sn.filter(this._composerEventService.onDidFinishStreamChatForWorkspace, M => M.workspaceIdentifier.id === this._workspaceContextService.getWorkspace().id) : this._composerEventService.onDidFinishStreamChat;
          this._register(P(({
            composerId: M
          }) => {
            this.notifyBuilderStopped(M);
          })), this._register(this._composerEventService.onDidContextChange(({
            composerId: M
          }) => {
            this._checkAndRegisterPlanReferences(M);
          }));
        }
        notifyPlanIdentityAttached(t, e) {
          this._onDidPlanUpdate.fire({
            planId: t,
            uri: e
          });
        }
        notifyPlanToolAttached(t) {
          this._planScanMemo.delete(t);
        }
        async _checkAndRegisterPlanReferences(t) {
          const e = this._composerDataService.getComposerDataIfLoaded(t);
          if (!e) return;
          let n;
          try {
            const r = await this._pathService.userHome();
            n = fbe(r);
          } catch {}
          const i = e.context;
          if (i) {
            for (const r of [i.fileSelections, i.selections]) if (r) for (const s of r) {
              const o = s.uri;
              if (!o) continue;
              const a = st.revive(o);
              if (a && hX(a, n)) try {
                await this.registerComposerReference(a, t);
              } catch (l) {
                this._composerLogService.warn("[ComposerPlanService] Failed to register plan reference:", l);
              }
            }
          }
        }
        markPlanBuildActive({
          planId: t,
          composerId: e,
          uri: n
        }) {
          const i = t,
            r = e,
            s = this._activeBuildComposersByPlanId.get(i);
          s ? s.add(r) : this._activeBuildComposersByPlanId.set(i, new Set([r])), this._onDidPlanUpdate.fire({
            planId: t,
            uri: n
          });
        }
        clearPlanBuildActive({
          planId: t,
          composerId: e
        }) {
          const n = t,
            i = this._activeBuildComposersByPlanId.get(n);
          i && (i.delete(e), i.size === 0 && this._activeBuildComposersByPlanId.delete(n));
        }
        clearActiveBuildsForComposer(t) {
          const e = t;
          for (const [n, i] of this._activeBuildComposersByPlanId) i.delete(e), i.size === 0 && this._activeBuildComposersByPlanId.delete(n);
        }
        async notifyBuilderStopped(t) {
          const e = await this._planStorageService.getPlanEntriesBuiltBy(t);
          this.clearActiveBuildsForComposer(t);
          for (const {
            planId: n,
            uri: i
          } of e) this._onDidPlanUpdate.fire({
            planId: n,
            uri: i
          });
        }
        async firePlanUpdateForUri(t) {
          const e = await this._planStorageService.getRegistryEntry(t);
          e && this._onDidPlanUpdate.fire({
            planId: e.id,
            uri: e.uri
          });
        }
        setupAutoOpenReviewPaneAfterFirstEdit(t, e, n) {
          if (n === "auto" || !this._experimentService.checkFeatureGate("auto_open_review_during_plan_build", {
            disableExposureLog: !1
          })) return;
          const r = this._composerDataService.getHandleIfLoaded(t);
          if (!r) return;
          const s = this._composerCodeBlockService.getAllInlineDiffs(r).length;
          let o = !1;
          const a = async c => {
              if (!(o || c <= s) && this._composerService.shouldShowAcceptRejectAll(t)) {
                o = !0;
                try {
                  for (const u of this._editorGroupsService.groups) for (const d of u.editors) {
                    const h = d.resource;
                    h && h.toString() === e.toString() && (await this._editorService.closeEditor({
                      editor: d,
                      groupId: u.id
                    }));
                  }
                  this._analyticsService.trackEvent("review_changes.opened", {
                    entrypoint: "plan_execution_auto",
                    composer_id: t
                  }), await this._reviewChangesService.openOrUpdateReviewChangesEditor(t, void 0);
                } catch (u) {
                  this._composerLogService.warn("[ComposerPlanService] Failed to auto-open review pane:", u);
                }
              }
            },
            l = this._inlineDiffService.inlineDiffs.event(() => {
              if (o) return;
              const c = this._composerDataService.getHandleIfLoaded(t);
              if (!c) return;
              const u = c.data.composerId,
                p = this._inlineDiffService.inlineDiffs.nonReactive().filter(f => f.composerMetadata?.composerId === u).length;
              (async () => (await a(p), o && l.dispose()))();
            });
        }
        getPlanExecutionConfigForExecution(t) {
          if (Lh(this._storageService, "planExecUseChatModel")) {
            const o = t?.data?.modelConfig ?? this._modelConfigService.getModelConfig("composer");
            return {
              modelName: o.modelName && o.modelName !== "" ? o.modelName : "default",
              maxMode: o.maxMode,
              selectedModels: o.selectedModels
            };
          }
          const n = this._modelConfigService.getModelConfig("plan-execution"),
            r = n.selectedModels && n.selectedModels.length > 0 || n.modelName && n.modelName !== "" && n.modelName !== "default" ? n : t?.data?.modelConfig ?? this._modelConfigService.getModelConfig("composer");
          return {
            modelName: r.modelName && r.modelName !== "" ? r.modelName : "default",
            maxMode: !!r.maxMode,
            selectedModels: r.selectedModels
          };
        }
        getPlanUriFromBubble(t, e) {
          const i = this.getPlanBubbleData(t, e)?.additionalData;
          if (i?.planUri) return Gae(i.planUri);
        }
        getPlanBubbleData(t, e) {
          const n = this._composerDataService.getToolFormer(t);
          if (!n) return;
          const i = n.getBubbleData(e);
          if (i?.tool === St.CREATE_PLAN) return i;
        }
        getMostRecentPlanBubbleId(t) {
          const e = t.data,
            n = Jc(e.fullConversationHeadersOnly),
            i = n.length,
            r = (a, l) => {
              for (let c = a; c >= l; c -= 1) {
                const u = n[c]?.bubbleId;
                if (!u) continue;
                if (this.getPlanBubbleData(t, u)) return u;
              }
            },
            s = this._planScanMemo.get(e.composerId);
          let o;
          return s !== void 0 && s.scannedLen <= i && (s.scannedLen === 0 || n[s.scannedLen - 1]?.bubbleId === s.tailBubbleId) ? o = r(i - 1, s.scannedLen) ?? s.planBubbleId : o = r(i - 1, 0), this._planScanMemo.set(e.composerId, {
            scannedLen: i,
            tailBubbleId: n[i - 1]?.bubbleId,
            planBubbleId: o
          }), o;
        }
        hasPendingPlan(t) {
          const e = this.getMostRecentPlanBubbleId(t);
          if (!e) return !1;
          const n = this._composerDataService.getComposerData(t);
          if (n) {
            let o = !1;
            for (const a of Jc(n.fullConversationHeadersOnly)) {
              if (a.bubbleId === e) {
                o = !0;
                continue;
              }
              if (o && a.type === qr.HUMAN) return !1;
            }
          }
          const s = this.getPlanBubbleData(t, e)?.additionalData?.planUri;
          if (!s) return !1;
          try {
            const o = Gae(s),
              a = this._planStorageService.getRegistryEntrySync(o);
            return a ? Object.keys(a.builtBy).length === 0 : !1;
          } catch {
            return !1;
          }
        }
        async acceptPlan(t, e, n, i, r) {
          const s = t.data.composerId,
            o = t.data,
            {
              unifiedMode: a,
              skipSubmission: l
            } = r ?? {},
            c = ZCe(a === "background" ? "agent" : a),
            u = o.currentBubbleId;
          u && (await this._composerUtilsService.removeMessagesAfterBubble(t, u), this._composerDataService.updateComposerData(t, {
            currentBubbleId: void 0,
            editingBubbleId: void 0
          }));
          const d = await this._loadPlanExecutionData(e);
          if (!d) return;
          const {
              fullPlanContent: h,
              nonCompletedTodos: p,
              planContent: f,
              planName: g,
              planTodos: _
            } = d,
            b = o.modelConfig?.modelName,
            y = this.getPlanExecutionConfigForExecution(t),
            S = a === "background",
            k = S ? "cloud" : "local",
            w = (() => {
              if (!n) return;
              const W = this._composerDataService.getComposerBubble(t, n);
              if (!(!W || W.type !== qr.HUMAN)) return W.isPlanExecution === !0 ? n : void 0;
            })(),
            T = this._composerDataService.getToolFormer(t)?.pendingDecisions().pendingDecisions ?? {},
            I = Object.values(T).some(W => W.blocking && W.clientSideTool === St.ASK_QUESTION);
          this._analyticsService.trackEvent("composer.plan_mode.plan_accepted", {
            composer_id: s,
            model: b,
            plan_execution_model: y.modelName,
            plan_execution_max_mode: y.maxMode,
            execution_target: k,
            todos_selected: _.length,
            source: i ?? "manual",
            invocationID: o.latestChatGenerationUUID
          });
          const A = a === "multitask" ? "multitask" : "agent",
            P = Zot(f, g),
            M = this._buildPlanExecutionPrompt(P, S);
          o.editingBubbleId && this._composerDataService.updateComposerDataSetStore(t, W => W("editingBubbleId", void 0));
          const N = Lh(this._storageService, "planExecUseChatModel"),
            O = !N,
            U = this.getPlanExecutionConfigForExecution(t);
          if (O && (A === "agent" || A === "multitask") && (this._composerDataService.updateComposerData(t, {
            unifiedMode: A
          }), this._modelConfigService.setModelConfigForComposer(t, U)), S) {
            const W = this._modelConfigService.getModelConfig("plan-execution"),
              z = N ? t.data?.modelConfig ?? this._modelConfigService.getModelConfig("composer") : W;
            this._modelConfigService.setModelConfig("background-composer", {
              modelName: z.modelName && z.modelName !== "" ? z.modelName : "default",
              maxMode: !!z.maxMode,
              selectedModels: z.selectedModels
            });
          }
          this._composerDataService.updateComposerData(t, {
            unifiedMode: A,
            pendingBackgroundAgent: S
          });
          let j;
          const $ = () => {
            j && (this.clearPlanBuildActive({
              planId: j,
              composerId: s
            }), j = void 0, this._planStorageService.unregisterBuild(e, s).catch(W => {
              this._composerLogService.warn("[ComposerPlanService] Failed to unregister build:", W);
            }).finally(() => {
              this.firePlanUpdateForUri(e);
            }));
          };
          try {
            const W = await this._planStorageService.getRegistryEntry(e),
              z = p.map(K => K.id);
            W && (j = W.id, this.markPlanBuildActive({
              planId: W.id,
              composerId: s,
              uri: e
            })), await this._planStorageService.registerBuild(e, s, z);
          } catch (W) {
            $(), this._composerLogService.warn("[ComposerPlanService] Failed to register build:", W);
          }
          this._composerDataService.updateComposerData(t, {
            todos: p
          });
          const H = C0(f).length;
          if (this._composerContextService.addContext({
            composerHandle: t,
            contextType: "selections",
            value: {
              uri: e,
              text: f,
              rawText: f,
              range: {
                selectionStartLineNumber: 1,
                selectionStartColumn: 1,
                positionLineNumber: H,
                positionColumn: 1
              },
              addedWithoutMention: !0
            },
            shouldShowPreview: !1
          }), S) try {
            await this._composerChatService.appendQueuedHumanMessage(t, M, {
              richText: M
            }), this._composerViewsService.triggerScrollToBottom(t);
            const W = this._composerDataService.getLastHumanBubble(t);
            if (!W) {
              $(), this._composerLogService.warn("[ComposerPlanService] Missing plan execution bubble for cloud submit"), this._composerDataService.updateComposerData(t, {
                pendingBackgroundAgent: !1
              });
              return;
            }
            const z = W.bubbleId;
            this._composerDataService.updateComposerBubble(t, z, {
              isPlanExecution: !0,
              planUri: e.toString(),
              planTitle: P
            });
            const K = new FI({
                action: {
                  case: "executePlanAction",
                  value: new GBt({
                    planFileUri: e.toString(),
                    planFileContent: h,
                    executionMode: c
                  })
                }
              }),
              G = this._composerDataService.getComposerCapability(t, lo.BACKGROUND_COMPOSER);
            if (!G) {
              $(), this._composerLogService.warn("[ComposerPlanService] Background composer capability unavailable for cloud plan execution"), this._composerDataService.updateComposerData(t, {
                pendingBackgroundAgent: !1
              });
              return;
            }
            await G.submitConversationActionToBackgroundComposer({
              composerHandle: t,
              humanBubbleId: z,
              conversationAction: K,
              planFollowupType: gVa.EXECUTE
            }), await this.firePlanUpdateForUri(e), this._composerViewsService.focus(t.data.composerId, !0), this.setupAutoOpenReviewPaneAfterFirstEdit(s, e, i);
            return;
          } catch (W) {
            $(), this._composerLogService.error("[ComposerPlanService] Cloud plan execution failed:", W), this._composerDataService.updateComposerData(t, {
              pendingBackgroundAgent: !1
            });
            return;
          }
          if (l) {
            await this.firePlanUpdateForUri(e), this._composerViewsService.focus(t.data.composerId, !0), this.setupAutoOpenReviewPaneAfterFirstEdit(s, e, i);
            return;
          }
          try {
            if (o.isNAL && o.conversationActionManager && !I) {
              const K = new FI({
                action: {
                  case: "executePlanAction",
                  value: new GBt({
                    planFileUri: e.toString(),
                    planFileContent: h,
                    executionMode: c,
                    kickoffMessageId: w
                  })
                }
              });
              await o.conversationActionManager.submitConversationAction(K), await this.firePlanUpdateForUri(e), this._composerViewsService.triggerScrollToBottom(t), this._composerViewsService.focus(t.data.composerId, !0), this.setupAutoOpenReviewPaneAfterFirstEdit(s, e, i);
              return;
            }
            const W = this.getPlanExecutionConfigForExecution(t);
            w && this._composerDataService.updateComposerBubble(t, w, {
              isPlanExecution: !0,
              planUri: e.toString(),
              planTitle: P
            });
            const z = new FI({
              action: {
                case: "executePlanAction",
                value: new GBt({
                  planFileUri: e.toString(),
                  planFileContent: h,
                  executionMode: c,
                  kickoffMessageId: w
                })
              }
            });
            await this._composerChatService.submitChatMaybeAbortCurrent(t.data.composerId, M, {
              isPlanExecution: !0,
              modelOverride: W.modelName?.split(",")[0],
              planUri: e.toString(),
              planTitle: P,
              bubbleId: w,
              skipClearInput: !0,
              conversationActionOverride: z
            }), await this.firePlanUpdateForUri(e), this._composerViewsService.focus(t.data.composerId, !0), this.setupAutoOpenReviewPaneAfterFirstEdit(s, e, i);
          } catch (W) {
            throw $(), W;
          }
        }
        async acceptPlanByUri(t, e) {
          const n = await this._planStorageService.getRegistryEntry(t);
          if (!n) {
            this._composerLogService.warn("[ComposerPlanService] No registry entry found for plan URI:", t.toString());
            return;
          }
          let i = n.createdBy;
          if (!i) {
            this._composerLogService.warn("[ComposerPlanService] No createdBy composer ID in registry entry");
            return;
          }
          let r = this._composerDataService.getHandleIfLoaded(i);
          if (!r) {
            const o = await this._composerService.createComposer({
              partialState: {
                unifiedMode: "agent"
              }
            });
            if (!o) {
              this._composerLogService.error("[ComposerPlanService] Failed to create new composer for plan execution");
              return;
            }
            if (i = o.composerId, r = this._composerDataService.getHandleIfLoaded(i), !r) {
              this._composerLogService.error("[ComposerPlanService] Failed to get handle for newly created composer");
              return;
            }
          }
          const s = this.getMostRecentPlanBubbleId(r);
          await this._composerViewsService.showAndFocus(i, {
            focusMainInputBox: !0
          }), await this.acceptPlan(r, t, s, "manual", e);
        }
        async acceptPlanById(t, e) {
          const n = await this.getRegistryEntryById(t);
          n && (await this.acceptPlanByUri(n.uri, e));
        }
        async prepareCloudPlanBuildTransfer(t, e, n) {
          const i = t.data,
            r = await this._planStorageService.getRegistryEntry(e);
          if (!r) return;
          const s = await this._loadPlanExecutionData(e);
          if (!s) return;
          const {
              fullPlanContent: o,
              nonCompletedTodos: a,
              planContent: l,
              planName: c
            } = s,
            u = Zot(l, c),
            d = this._buildPlanExecutionPrompt(u, !0),
            h = this._getCloudPlanExecutionModelConfig(t),
            p = this.getPlanExecutionConfigForExecution(t);
          return this._analyticsService.trackEvent("composer.plan_mode.plan_accepted", {
            composer_id: i.composerId,
            model: i.modelConfig?.modelName,
            plan_execution_model: p.modelName,
            plan_execution_max_mode: p.maxMode,
            execution_target: "cloud",
            todos_selected: s.planTodos.length,
            source: n ?? "manual",
            invocationID: i.latestChatGenerationUUID
          }), {
            conversationAction: new FI({
              action: {
                case: "executePlanAction",
                value: new GBt({
                  planId: r.id,
                  planFilePath: iR(e, !0, e.scheme !== "file"),
                  planFileUri: e.toString(),
                  planFileContent: o,
                  executionMode: a2.AGENT
                })
              }
            }),
            modelConfig: h,
            planTitle: u
          };
        }
        async _loadPlanExecutionData(t) {
          try {
            const e = await this._planStorageService.loadPlanByUri(t),
              n = e.metadata.todos ?? [];
            return {
              fullPlanContent: jze(e.metadata) + `

` + e.body,
              nonCompletedTodos: n.filter(i => i.status !== "completed" && i.status !== "cancelled"),
              planContent: e.body,
              planName: e.metadata.name,
              planTodos: n
            };
          } catch (e) {
            this._composerLogService.warn("[ComposerPlanService] Failed to load plan content from file:", e);
            return;
          }
        }
        _buildPlanExecutionPrompt(t, e) {
          return (e ? t + `

` : "") + `Implement the plan as specified, it is attached for your reference. Do NOT edit the plan file itself.

To-do's from the plan have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the to-dos.`;
        }
        _getCloudPlanExecutionModelConfig(t) {
          const e = Lh(this._storageService, "planExecUseChatModel"),
            n = this._modelConfigService.getModelConfig("plan-execution");
          return e ? t.data?.modelConfig ?? this._modelConfigService.getModelConfig("composer") : n;
        }
        isSpecModeEnabled() {
          return !1;
        }
        async openPlanInEditor(t, e) {
          try {
            const n = e?.composerId,
              i = n ? this._composerDataService.selectedComposerId === n : !1,
              r = e?.stealFocus ?? !1;
            e?.scrollToTodos && i && this._pendingScrollToTodos.add(t.toString()), await this._editorService.openEditor({
              resource: t,
              options: {
                pinned: i,
                preserveFocus: !r
              }
            }), e?.scrollToTodos && i && setTimeout(() => {
              const s = new CustomEvent("markdownPlanEditor:scrollToTodos", {
                detail: {
                  uri: t.toString()
                }
              });
              al().dispatchEvent(s);
            }, 100);
          } catch (n) {
            this._composerLogService.error("Failed to open plan in editor:", n);
          }
        }
        consumePendingScrollToTodos(t) {
          const e = t.toString();
          return this._pendingScrollToTodos.has(e) ? (this._pendingScrollToTodos.delete(e), !0) : !1;
        }
        getPlanTitle(t) {
          if (!t) return "Plan";
          let e = t.split(`
`)[0]?.trim();
          return e ? (e = e.replace(/^#+\s*/, ""), e = e.replace(/\*\*([^*]+)\*\*/g, "$1"), e = e.replace(/\*([^*]+)\*/g, "$1"), e = e.replace(/__([^_]+)__/g, "$1"), e = e.replace(/_([^_]+)_/g, "$1"), e = e.replace(/`([^`]+)`/g, "$1"), e = e.replace(/~~([^~]+)~~/g, "$1"), e = e.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"), e = e.replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1"), e.trim() || "Plan") : "Plan";
        }
        async createSubComposerFromPlan(t, e) {
          try {
            const n = await this._composerDataService.getComposerHandleById(t);
            if (!n) {
              this._composerLogService.error("[composer] Parent composer not found:", t);
              return;
            }
            const i = xi(),
              r = zIn(n.data.gitWorktree, wF(this._modelConfigService.getModelConfig("composer"), i));
            r.plan = void 0;
            const s = mbe(this._instantiationService, i),
              o = n.data,
              l = {
                originalPlan: o.plan?.content || ""
              };
            if (r.subagentInfo = {
              subagentType: Qse.SPEC,
              parentComposerId: t,
              conversationLengthAtSpawn: 0,
              additionalData: l
            }, r.capabilities = s, r.unifiedMode = e.unifiedMode ?? o.unifiedMode, o.context && (r.context = SS(o.context)), await this._composerDataService.appendSubComposer(r), this._composerDataService.updateComposerDataSetStore(n, c => {
              c("subComposerIds", u => [...u, i]), e.stepId && c("plan", u => {
                if (!u || !u.steps) return u;
                const d = u.steps.map(h => h.id === e.stepId ? {
                  ...h,
                  subComposerId: i
                } : h);
                return {
                  ...u,
                  steps: d
                };
              });
            }), e.stepId && !e.query) {
              const u = n.data.plan?.steps?.find(d => d.id === e.stepId);
              u && (e.query = u.instructions);
            }
            if (e.query === void 0) throw new Error("No query provided");
            return await this._composerChatService.submitChatMaybeAbortCurrent(i, e.query), i;
          } catch (n) {
            this._composerLogService.error("[composer] Failed to create composer from plan:", n);
            return;
          }
        }
        getSuggestedPlans() {
          return [...this.suggestedPlans];
        }
        addSuggestedPlan(t) {
          this.suggestedPlans = this.suggestedPlans.filter(e => e.content !== t.content), this.suggestedPlans = [t, ...this.suggestedPlans], this.suggestedPlans = this.suggestedPlans.slice(0, 3), this._onNewPlanSuggested.fire();
        }
        async createPlanFile(t, e, n, i, r, s, o) {
          return (await this._planStorageService.createPlanForComposer({
            composerId: t,
            name: e,
            overview: n,
            todos: i,
            body: r,
            isProject: s,
            phases: o
          })).fileUri;
        }
        async updatePlanByUri(t, e, n, i, r, s, o, a) {
          const l = {
            overview: n,
            todos: i,
            body: r
          };
          e !== void 0 && (l.name = e), o !== void 0 && (l.isProject = o), a !== void 0 && (l.phases = a), await this._planStorageService.updatePlanFull(t, l, s);
        }
        async movePlanToWorkspace(t, e) {
          if (this.isPlanBeingStreamed(t)) return t;
          let n = !1,
            i;
          const r = [];
          for (const o of this._editorGroupsService.groups) for (const a of o.editors) {
            const l = a.resource;
            l && l.fsPath === t.fsPath && (n = !0, i = {
              pinned: o.isPinned(a),
              preserveFocus: !1
            }, r.push({
              editor: a,
              groupId: o.id
            }));
          }
          for (const o of r) await this._editorService.closeEditor(o);
          const s = await this._planStorageService.movePlanToWorkspace(t, e);
          return n && (await this._editorService.openEditor({
            resource: s,
            options: {
              pinned: i?.pinned ?? !0,
              preserveFocus: i?.preserveFocus ?? !1
            }
          })), s;
        }
        async updatePlanFileContent(t, e, n) {
          await this._planStorageService.updatePlanContent(t, e, n);
        }
        async getPlanByUri(t) {
          const e = await this._planStorageService.loadPlanByUri(t);
          return {
            name: e.metadata.name,
            overview: e.metadata.overview,
            todos: e.metadata.todos,
            body: e.body
          };
        }
        async getPlanById(t) {
          const e = await this._planStorageService.loadPlanById(t);
          if (e) return {
            name: e.metadata.name,
            overview: e.metadata.overview,
            todos: e.metadata.todos,
            body: e.body
          };
        }
        async registerComposerReference(t, e) {
          let n = await this._planStorageService.getRegistryEntry(t);
          if (!n) {
            n = await this._planStorageService.registerExistingPlan(t, e);
            return;
          }
          n.referencedBy.includes(e) || (n.referencedBy.push(e), await this._planStorageService.updatePlanMetadata(t, {}, e));
        }
        async importPlanFileForComposer(t, e, n) {
          return (await this._planStorageService.importPlanFileForComposer(t, e, n)).uri;
        }
        async getRegistryEntry(t) {
          return this._planStorageService.getRegistryEntry(t);
        }
        async getRegistryEntryById(t) {
          return this._planStorageService.getRegistryEntry(t);
        }
        async getExistingPlanUri(t) {
          return (await this._planStorageService.getPlanForComposer(t))?.uri;
        }
        async getLatestPlanEntryForComposer(t) {
          return this._planStorageService.getPlanForComposer(t);
        }
        async getPlanEntriesForComposer(t) {
          return this._planStorageService.getPlanEntriesReferencedByComposer(t);
        }
        async getOrCreatePlanFile(t, e, n, i, r, s, o) {
          const a = await this._planStorageService.getPlanForComposer(t);
          if (a) {
            const c = {
              overview: n,
              todos: i,
              body: r,
              isProject: s,
              phases: o
            };
            return e !== void 0 && (c.name = e), await this._planStorageService.updatePlanFull(a.id, c, t), (await this._planStorageService.getPlanForComposer(t))?.uri ?? a.uri;
          }
          const l = e ?? Zot(r);
          return this.createPlanFile(t, l, n, i, r, s, o);
        }
        async syncTodoUpdatesToFile(t, e, n) {
          if (e.size === 0) return;
          const i = n ?? (await this.getExistingPlanUri(t));
          if (i) try {
            const s = (await this._planStorageService.loadPlanByUri(i)).metadata.todos ?? [];
            if (s.length === 0) return;
            let o = !1;
            const a = s.map(l => {
              const c = e.get(l.id);
              return c !== void 0 && c !== l.status ? (o = !0, {
                ...l,
                status: c
              }) : l;
            });
            if (!o) return;
            await this._planStorageService.updatePlanMetadata(i, {
              todos: a
            }, t);
          } catch (r) {
            this._composerLogService.error("[ComposerPlanService] Failed to sync todo updates to file:", r);
          }
        }
        async dereferencePlansCreatedByDeletedBubbles(t, e) {
          await this._planStorageService.dereferencePlansCreatedByComposer(t, e);
        }
        async getPlanDerivedStatus(t) {
          const e = await this._planStorageService.getRegistryEntry(t);
          if (!e) return vle.PENDING;
          const i = (await this._planStorageService.loadPlanByUri(t)).metadata.todos ?? [];
          return this._planStorageService.getPlanStatus(e, i);
        }
        async getPlanDerivedStatusById(t) {
          const e = await this.getRegistryEntryById(t);
          return e ? this.getPlanDerivedStatus(e.uri) : vle.PENDING;
        }
        async getPlanBuildStatus(t) {
          const e = await this._planStorageService.getRegistryEntry(t);
          if (!e) return "none";
          const i = (await this._planStorageService.loadPlanByUri(t)).metadata.todos ?? [],
            r = this._planStorageService.getPlanStatus(e, i);
          if (r === vle.PENDING) return "none";
          const s = Object.keys(e.builtBy),
            o = e.id;
          let a = this._activeBuildComposersByPlanId.get(o);
          if (a) {
            for (const g of Array.from(a)) {
              const _ = this._composerDataService.getComposerDataIfLoaded(g);
              _ && _.status !== "generating" && a.delete(g);
            }
            a.size === 0 && (this._activeBuildComposersByPlanId.delete(o), a = void 0);
          }
          const l = a !== void 0 && a.size > 0,
            c = s.some(g => {
              try {
                return this._composerDataService.getComposerDataIfLoaded(g)?.status === "generating";
              } catch {
                return this._composerLogService.warn("[composerPlanService] composer data unavailable for registered builder"), !1;
              }
            }),
            u = s.map(g => {
              const _ = e.builtBy[g] ?? [],
                b = this._composerDataService.getComposerDataIfLoaded(g),
                y = b?.todos ?? [],
                S = new Map(y.map(T => [T.id, T.status])),
                k = _.map(T => S.get(T)),
                w = _.length > 0 && k.every(T => T === "completed" || T === "cancelled");
              return {
                composerId: g,
                composerStatus: b?.status,
                assignedTodoIds: _,
                composerTodoIds: y.map(T => T.id),
                assignedStatuses: k,
                allAssignedDone: w
              };
            }),
            d = new Set(s.flatMap(g => e.builtBy[g] ?? [])),
            h = i.some(g => (g.status === "pending" || g.status === "in_progress") && !d.has(g.id)),
            p = u.length > 0 && !h && u.every(g => g.allAssignedDone);
          let f;
          return r === vle.IN_PROGRESS ? l || c ? f = "active" : p ? f = "complete" : f = "none" : i.length === 0 ? f = l || c ? "active" : "none" : f = "complete", f;
        }
        async getPlanBuildStatusById(t) {
          const e = await this.getRegistryEntryById(t);
          return e ? this.getPlanBuildStatus(e.uri) : "none";
        }
        isPlanPendingByUri(t) {
          const e = this._planStorageService.getRegistryEntrySync(t);
          return e ? Object.keys(e.builtBy).length === 0 : !1;
        }
        async resolveCurrentUri(t) {
          return this._planStorageService.resolveCurrentUri(t);
        }
        async buildSelectedTodosInNewAgent(t, e) {
          if (e.length === 0) {
            this._composerLogService.warn("[ComposerPlanService] No todos selected for building");
            return;
          }
          let n;
          const i = () => {
            n && (this.clearPlanBuildActive(n), n = void 0, this.firePlanUpdateForUri(t));
          };
          try {
            const r = await this._planStorageService.getRegistryEntry(t);
            let s;
            r?.createdBy && (s = this._composerDataService.getHandleIfLoaded(r.createdBy));
            const o = this.getPlanExecutionConfigForExecution(s),
              a = await this._composerService.createComposer({
                unifiedMode: "agent",
                openInNewTab: !0
              });
            if (!a?.composerId) {
              this._composerLogService.error("[ComposerPlanService] Failed to create new composer");
              return;
            }
            const l = a.composerId,
              c = this._composerDataService.getHandleIfLoaded(l);
            if (!c) {
              this._composerLogService.error("[ComposerPlanService] Failed to get composer handle");
              return;
            }
            this._modelConfigService.setModelConfigForComposer(c, o, "plan-execution"), this._composerDataService.updateComposerData(c, {
              todos: e
            });
            let u, d;
            try {
              const y = await this._planStorageService.loadPlanByUri(t);
              d = y.metadata.name, u = y.body;
            } catch (y) {
              this._composerLogService.warn("[ComposerPlanService] Failed to load plan content:", y), u = "";
            }
            const p = u.split(`
`).length;
            this._composerContextService.addContext({
              composerHandle: c,
              contextType: "selections",
              value: {
                uri: t,
                text: u,
                rawText: u,
                range: {
                  selectionStartLineNumber: 1,
                  selectionStartColumn: 1,
                  positionLineNumber: p,
                  positionColumn: 1
                }
              },
              shouldShowPreview: !1
            }), await this.registerComposerReference(t, l);
            const f = e.map(y => y.id).join(", "),
              g = e.map((y, S) => `${S + 1}. [${y.id}] ${y.content}`).join(`
`),
              _ = Zot(u, d),
              b = `Implement the following to-dos from the plan (the plan is attached for your reference). Do NOT edit the plan file itself.

You have been assigned the following ${e.length} to-do(s) with IDs: ${f}

${g}

These to-dos have already been created. Do not create them again. Mark them as in_progress as you work, starting with the first one. Don't stop until you have completed all the assigned to-dos.`;
            try {
              const y = await this._planStorageService.getRegistryEntry(t);
              y && (n = {
                planId: y.id,
                composerId: l
              }, this.markPlanBuildActive({
                ...n,
                uri: t
              }));
              const S = e.map(k => k.id);
              await this._planStorageService.registerBuild(t, l, S);
            } catch (y) {
              i(), this._composerLogService.warn("[ComposerPlanService] Failed to register build:", y);
            }
            return await this._composerChatService.submitChatMaybeAbortCurrent(l, b, {
              isPlanExecution: !0,
              modelOverride: o.modelName?.split(",")[0],
              planUri: t.toString(),
              planTitle: _
            }), this._composerViewsService.focus(l, !0), l;
          } catch (r) {
            i(), this._composerLogService.error("[ComposerPlanService] Error building selected todos in new agent:", r);
            return;
          }
        }
        _releasePlanModelRefs(t) {
          const e = [],
            n = [];
          for (const i of t) {
            const r = this._activePlanModelRefs.get(i);
            r && (this._activePlanModelRefs.delete(i), e.push(r.ref, r.autoSaveDisabled), n.push(r.uri));
          }
          return x1(...e), n;
        }
        _discardPlanModelByKey(t) {
          return this._releasePlanModelRefs([t]).length > 0;
        }
        _isComposerGenerationOver(t) {
          const e = this._composerDataService.getComposerDataIfLoaded(t);
          return e !== void 0 && e.chatGenerationUUID === void 0;
        }
        _discardPlanModelsForComposer(t) {
          const e = [];
          for (const [n, i] of this._activePlanModelRefs) i.composerId === t && e.push(n);
          if (e.length !== 0) for (const n of this._releasePlanModelRefs(e)) this._onDidPlanStreamingStateChange.fire(n);
        }
        async updatePlanByUriDirty(t, e, n, i, r, s, o, a) {
          const l = {
            overview: n,
            todos: i,
            body: r
          };
          e !== void 0 && (l.name = e), o !== void 0 && (l.isProject = o), a !== void 0 && (l.phases = a);
          const c = t.toString(),
            u = this._activePlanModelRefs.get(c),
            d = u?.autoSaveDisabled ?? this._filesConfigurationService.disableAutoSave(t);
          let h;
          try {
            h = await this._planStorageService.updatePlanModelDirty(t, l, s);
          } catch (_) {
            throw u || d.dispose(), _;
          }
          const p = this._activePlanModelRefs.get(c),
            f = this._isComposerGenerationOver(s);
          if (f || p !== u) {
            x1(h, u ? void 0 : d), f && this.discardPlanModel(t);
            return;
          }
          const g = !u;
          this._activePlanModelRefs.set(c, {
            uri: t,
            composerId: s,
            ref: h,
            autoSaveDisabled: d
          }), u?.ref.dispose(), g && this._onDidPlanStreamingStateChange.fire(t);
        }
        async savePlanModel(t) {
          const e = t.toString(),
            n = this._activePlanModelRefs.get(e);
          n && (await this._planStorageService.savePlanModel(t), this._activePlanModelRefs.get(e) === n && this._discardPlanModelByKey(e) && this._onDidPlanStreamingStateChange.fire(t));
        }
        async savePlanById(t) {
          const e = await this.getRegistryEntryById(t);
          e && (await this.savePlanModel(e.uri));
        }
        discardPlanModel(t) {
          this._discardPlanModelByKey(t.toString()) && this._onDidPlanStreamingStateChange.fire(t);
        }
        isPlanBeingStreamed(t) {
          const e = t.toString();
          return this._activePlanModelRefs.has(e);
        }
        dispose() {
          try {
            this._releasePlanModelRefs([...this._activePlanModelRefs.keys()]);
          } finally {
            super.dispose();
          }
        }
      }, _ds = Ae([F(0, no), F(1, Xb), F(2, ep), F(3, Uy), F(4, mr), F(5, Pr), F(6, _n), F(7, Om), F(8, ia), F(9, gle), F(10, Zr), F(11, hk), F(12, yi), F(13, wa), F(14, RO), F(15, Gbe), F(16, rMe), F(17, L0), F(18, qKt), F(19, gT), F(20, FM), F(21, yd), F(22, cs), F(23, kr), F(24, ES)], _ds), Cn(z4, _ds, 1);
    }
  });