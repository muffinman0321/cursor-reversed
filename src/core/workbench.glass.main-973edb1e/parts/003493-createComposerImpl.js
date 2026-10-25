async createComposerImpl(t) {
      const e = this.agentRemoteWorkspacePolicyService.decision;
      if (!e.allowed) {
        this._notificationService.error(e.message);
        return;
      }
      const n = this.composerDataService.selectedComposerId;
      t = t ?? {};
      const i = () => Lh(this.storageService, "modelNudgesEnabled");
      if (!(t.partialState?.subagentInfo?.subagentTypeName === tI)) {
        const A = this.reactiveStorageService.applicationUserPersistentStorage.aiSettings,
          P = A.modelsWithNoDefaultSwitch ?? [],
          M = this.modelConfigService.getStoredModelConfig("composer"),
          N = m0v(M, {
            modelNudgesEnabled: i(),
            modelDefaultSwitchOnNewChat: A.modelDefaultSwitchOnNewChat === !0,
            modelsWithNoDefaultSwitch: P
          });
        N !== void 0 && (this.structuredLogService.info("composer", "Model reset to default on new chat", {
          subkey: "composer_new_chat_default_switch_applied",
          previousModel: N.previousModel,
          modelToCheck: N.modelToCheck,
          modelsWithNoDefaultSwitchCount: String(P.length),
          maxMode: String(M.maxMode),
          reason: "model_default_switch_on_new_chat"
        }), this.modelConfigService.setModelConfig("composer", EZl));
      }
      const s = t.partialState,
        o = !t.skipShowAndFocus && !t.skipSelect && !s?.fullConversationHeadersOnly?.length && !s?.createdFromBackgroundAgent && !s?.isEphemeral && !s?.text && !s?.modelConfig && !s?.conversationState;
      let a, l;
      {
        const A = Lh(this.storageService, "newChatAutoSwitchApplied"),
          P = XIw({
            saved: this.modelConfigService.getStoredModelConfig("composer").modelName,
            newChat: this.modelConfigService.getModelConfig("composer").modelName
          }, this.usageDataService.autoBucketModels()),
          M = this.usageDataService.planUsage(),
          N = M !== null && (M.autoPercentUsed === void 0 || M.autoPercentUsed < 100);
        if (i() && o && !A && P !== void 0 && N) {
          const O = tp(this.storageService, "newChatAutoSwitchApplied");
          O.set(!0, void 0, void 0), O.dispose();
          const U = this.experimentService.getExperimentParam("new_chat_auto_switch", "group", {
            disableExposureLog: !1
          });
          (U === "popup" || U === "inline_banner") && (l = P, a = U, U === "inline_banner" && this.modelConfigService.setModelConfig("composer", {
            modelName: "default"
          })), this.analyticsService.trackEvent("new_chat_auto_switch", {
            group: U,
            previousModel: P
          });
        }
      }
      const u = this.terminalService.getActiveInstance()?.hasFocus ?? !1;
      u && this.analyticsService.trackEvent("terminal.addToComposer", {
        mode: "composer"
      });
      const d = t.partialState ?? {},
        h = d.pendingCreateWorktree !== void 0 || d.userPinnedWorktree !== void 0 || d.gitWorktree !== void 0;
      t.partialState = {
        unifiedMode: t.unifiedMode ?? this.composerModesService.getComposerUnifiedMode(n),
        ...d,
        ...(h ? {} : {
          pendingCreateWorktree: !1,
          userPinnedWorktree: !1,
          gitWorktree: void 0
        })
      };
      const p = t?.partialState?.composerId ?? xi(),
        f = this.getModelConfigForNewComposer(t?.partialState?.modelConfig, n),
        g = n ? this.composerDataService.getHandleIfLoaded(n) : void 0,
        _ = g ? this.composerDataService.getComposerData(g) : void 0,
        b = _?.browserConnection !== void 0 && t?.partialState?.browserChipManuallyEnabled === void 0,
        y = mbe(this.instantiationService, p),
        S = {
          ...wF(f, p),
          workspaceIdentifier: _w(this.workspaceContextService.getWorkspace()),
          ...zZa(t?.partialState ?? {}),
          modelConfig: $ae(f),
          capabilities: y,
          isNAL: !0,
          ...(b ? {
            browserConnection: _.browserConnection
          } : {})
        },
        k = !!S.createdFromBackgroundAgent?.bcId;
      this.cursorHooksService.initializeSessionTracking(p, k), this.cursorHooksService.hasHookForStep(qd.sessionStart) && (async () => {
        try {
          const A = this.modelConfigService.getHookModelString(f) || "unknown",
            P = this.modelConfigService.getHookModelFields(f),
            M = await this.cursorHooksService.executeHookForStep(qd.sessionStart, {
              conversation_id: p,
              generation_id: "",
              model: A,
              ...P,
              is_background_agent: k,
              composer_mode: S.unifiedMode
            });
          if (M?.env && Object.keys(M.env).length > 0 && this.cursorHooksService.setSessionEnvironment(p, M.env), M?.additional_context) {
            const N = this.composerDataService.getHandleIfLoaded(p);
            N && this.updateComposer(N, {
              hooksAdditionalContext: M.additional_context
            });
          }
        } catch (A) {
          this._composerLogService.error("[composer] Error executing sessionStart hook:", A);
        }
      })();
      let w;
      try {
        w = await this.composerDataService.appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(S);
      } catch (A) {
        throw this._composerLogService.error("[composer] Failed to create composer - appendComposer threw exception:", A), this.cursorHooksService.cleanupSessionTracking(p), A;
      }
      if (!w) {
        this._composerLogService.error("[composer] Failed to create composer - appendComposer returned undefined"), this.cursorHooksService.cleanupSessionTracking(p);
        return;
      }
      a === "inline_banner" && l ? this.updateComposer(w, {
        pendingAutoSwitchBanner: {
          previousModel: l
        }
      }) : a === "popup" && l && this.updateComposer(w, {
        pendingAutoSwitchPopup: {
          previousModel: l
        }
      });
      const T = o ? this.modelConfigService.getModelConfig("composer") : void 0;
      if (o && T && !rYt(T.modelName, this.reactiveStorageService.applicationUserPersistentStorage)) {
        const A = T,
          P = A.modelName;
        (async () => {
          try {
            let M, N, O, U, j, $, H, W, z;
            const G = (A.selectedModels ?? [])[0],
              Y = G?.modelId ?? P,
              Q = this.modelConfigService.resolveModelParametersForSubmission(Y, G?.parameters, A.maxMode),
              X = new mD({
                modelId: Y,
                maxMode: A.maxMode,
                parameters: Q.map(ge => new F3({
                  id: ge.id,
                  value: ge.value
                }))
              }),
              te = (await this.agentClientService.getNewChatNudgeParameterizedModelPicker(Yp(), X, {
                modelNudgesEnabled: i()
              })).nudge;
            if (!te || !te.nudgeId || !te.targetModel || !te.variant.case) return;
            M = te.nudgeId, N = te.targetModel.modelId, O = te.experimentName, U = te.variant.case, te.variant.case === "bump" ? (H = te.variant.value.bannerMessage, W = te.variant.value.bannerDescription) : te.variant.case === "ask" && (j = te.variant.value.popupMessage, $ = te.variant.value.acceptLabel);
            const ie = te.targetModel.modelId,
              re = this.modelConfigService.getModelParameterPreferences(ie),
              se = te.targetModel.parameters,
              oe = new Set(se.map(ge => ge.id)),
              le = [...(re?.parameters ?? []).filter(ge => !oe.has(ge.id)), ...se.map(ge => ({
                id: ge.id,
                value: ge.value
              }))],
              ce = this.modelConfigService.resolveModelParametersForSubmission(ie, le, A.maxMode);
            if (z = {
              modelId: ie,
              parameters: ce
            }, !M || !N || !U) return;
            if (!yhs({
              modelNudgesEnabled: i(),
              experimentName: O
            })) {
              this.analyticsService.trackEvent("model_nudge.skipped", {
                nudgeId: M,
                skipReason: "user_opt_out"
              });
              return;
            }
            const ae = this.modelConfigService.getAvailableDefaultModels(),
              de = Shs({
                experimentName: O,
                isAutomaticNudge: U !== "ask",
                isTargetBlocked: this.adminSettingsService.isModelBlocked(N),
                isTargetDisabled: this.aiSettingsService.isModelDisabled(N),
                isTargetInCatalog: ae.some(ge => ge.name === N)
              });
            if (de) {
              this.analyticsService.trackEvent("model_nudge.skipped", {
                nudgeId: M,
                skipReason: de
              });
              return;
            }
            const ue = this.composerDataService.getComposerData(w),
              pe = ue?.modelConfig?.modelName ?? P,
              me = ue?.modelConfig?.selectedModels?.[0];
            if (z ? me?.modelId === z.modelId && _lt(me?.parameters ?? [], z.parameters) : pe === N) {
              this.analyticsService.trackEvent("model_nudge.skipped", {
                nudgeId: M,
                skipReason: "already_on_target"
              });
              return;
            }
            this.analyticsService.trackEvent("model_nudge.received", {
              nudgeId: M,
              experimentName: O ?? "",
              uiVariant: U,
              targetModel: N
            });
            const be = () => {
              this.aiSettingsService.enableModel(N), z ? (this.modelConfigService.setModelConfigForComposer(w, {
                selectedModels: [{
                  modelId: z.modelId,
                  parameters: z.parameters
                }]
              }, "composer"), this.modelConfigService.setModelConfig("composer", {
                selectedModels: [{
                  modelId: z.modelId,
                  parameters: z.parameters
                }]
              })) : (this.modelConfigService.setModelConfig("composer", {
                modelName: N
              }), this.modelConfigService.setModelConfigForComposer(w, {
                modelName: N
              }, "composer"));
            };
            switch (U) {
              case "bump":
                {
                  be(), this.updateComposer(w, {
                    pendingModelNudge: {
                      nudgeId: M,
                      targetModel: N,
                      experimentName: O ?? "",
                      uiVariant: "auto_switch_banner",
                      bannerMessage: H,
                      bannerDescription: W,
                      previousModel: pe,
                      targetSelectedModel: z
                    }
                  }), this.analyticsService.trackEvent("model_nudge.applied", {
                    nudgeId: M,
                    previousModel: pe,
                    targetModel: N,
                    trigger: "auto"
                  });
                  break;
                }
              case "silentSwitch":
                {
                  be(), this.analyticsService.trackEvent("model_nudge.applied", {
                    nudgeId: M,
                    previousModel: pe,
                    targetModel: N,
                    trigger: "silent"
                  });
                  break;
                }
              case "ask":
                {
                  this.updateComposer(w, {
                    pendingModelNudge: {
                      nudgeId: M,
                      targetModel: N,
                      experimentName: O ?? "",
                      uiVariant: "popup",
                      popupMessage: j,
                      acceptLabel: $,
                      previousModel: pe,
                      targetSelectedModel: z
                    }
                  });
                  break;
                }
            }
          } catch (M) {
            this.analyticsService.trackEvent("model_nudge.rpc_failed", {
              error: M instanceof Error ? M.message : String(M)
            });
          }
        })();
      }
      if (!t?.openInNewTab && n && !t?.skipSelect && this.composerViewsService.swapComposerView(n, p), !t?.skipSelect && !t?.targetGroup && (t?.openInNewTab && !this.composerDataService.selectedComposerIds.includes(p) ? this.composerDataService.setAllComposersData("selectedComposerIds", A => [...A.filter(P => P !== p), p]) : t?.openInNewTab || this.composerDataService.setAllComposersData("selectedComposerIds", A => [...A.filter(M => M !== n && M !== p), p]), this.composerDataService.setLastFocusedComposerId(p)), await this.resetComposer(p, t?.partialState), t?.insertSelection && (u ? await this.insertSelectionIntoComposer(p, {
        origin: "terminal"
      }) : await this.insertSelectionIntoComposer(p, {
        origin: "editor"
      })), t?.skipSelect || (await this.composerViewsService.showAndFocus(p, t)), _ && Fts(_)) {
        const A = Bts(_),
          P = this.composerDataService.getHandleIfLoaded(n);
        P && this.updateComposer(P, {
          subtitle: A,
          isDraft: !0
        }), this.composerDataService.setAllComposersData("allComposers", M => M.composerId === n, {
          subtitle: A,
          isDraft: !0
        });
      }
      return {
        composerId: p,
        weakHandle: w
      };
    }
    async deleteComposer(t, e) {
      if (!this.composerDataService.selectedComposerIds.includes(t)) {
        this.fireSessionEndHook(t, "user_close"), this.composerDataService.getHandleIfLoaded(t) && this.cleanUpComposer(t), await this.composerDataService.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t, e);
        return;
      }
      try {
        await this.closeComposer(t, {
          openPrevComposerIfLast: !0
        }), this.composerDataService.getHandleIfLoaded(t) && this.cleanUpComposer(t), await this.composerDataService.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(t, e);
      } catch (n) {
        this._composerLogService.error(`[composer] Error deleting composer ${t}:`, n);
      }
    }
    async getTerminalText(t) {
      return await yEs(this.terminalService, {
        maxLines: t
      });
    }
    async getTerminalTextExplicitOnly(t) {
      return await yEs(this.terminalService, {
        onlyExplicit: !0,
        maxLines: t
      });
    }
    async readFileContents(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(e),
        i = n ? this.getComposer(n) : void 0;
      try {
        return (await this.composerFileService.readFile({
          uri: t,
          composerData: i
        })).value.toString();
      } catch (r) {
        return this._composerLogService.error("Error reading file:", r), "";
      }
    }
    maybeRunOnComposerSettled(t, e) {
      return this.isComposerSettled(t, e) ? (this.onComposerSettled(t, e), !0) : !1;
    }
    isComposerSettled(t, e) {
      var n = [];
      try {
        const s = HRb(n, s9t({
            parentSpanContext: e,
            name: "ComposerService.isComposerSettled"
          })),
          o = this.composerDataService.getHandleIfLoaded(t);
        if (!o) return !0;
        const a = o.data;
        if (!a) return !0;
        const l = (this.composerDataService.getLastAiBubble(o)?.codeBlocks ?? []).filter(h => !h.unregistered).map(h => this.composerCodeBlockService.getComposerCodeBlock(o, h.uri, h.codeblockId)).filter(Ym),
          c = l.some(h => h.status === "applying"),
          u = l.some(h => h.status === "cancelled"),
          d = a.status === "generating";
        return !c && !d && !u;
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        WRb(n, i, r);
      }
    }
    async onComposerSettled(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      if (!n) return;
      let i = this.getComposer(n);
      if (!i || i.status === "aborted") return;
      const r = this.composerDataService.getLastHumanBubbleId(n),
        s = r ? this.composerDataService.getComposerBubble(n, r) : void 0,
        o = this.composerDataService.getLastBubbleId(n),
        a = this.composerDataService.getLastBubble(n);
      if (!r || !s) {
        this._composerLogService.error("[composer] on settled was run without a previous human bubble");
        return;
      }
      if (!o || !a || a.type !== qr.AI) {
        this._composerLogService.error("[composer] on settled was run without a previous ai bubble");
        return;
      }
      const l = Date.now();
      this.composerDataService.updateComposerDataSetStore(n, u => {
        u("conversationMap", o, "timingInfo", d => {
          if (d) return {
            ...d,
            clientSettleTime: l
          };
        });
      });
      const c = {
        composerId: t,
        humanBubbleId: r,
        aiBubbleId: o,
        startTime: a.timingInfo?.clientStartTime,
        parentSpanCtx: Lde
      };
      try {
        this.isComposerSettled(t, e) && this.onComposerDone(t, c);
      } catch (u) {
        this._composerLogService.error("[composer] error running capabilities for composer-settled", u);
      }
    }
    async onComposerDone(t, e) {
      const n = this.composerDataService.getHandleIfLoaded(t);
      n && (await this.composerUtilsService.runCapabilitiesForProcess(n, "composer-done", e));
      const i = this.workspaceContextService.getWorkspace()?.id;
      (await this.hostService.cursorGetWindows(i)).length > 1 && (await this.composerDataService.manuallyPersistComposer(t));
    }
    dispose() {
      super.dispose();
    }
    showComposerHistory(t) {
      if (this.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar", Ut)) return;
      this.updateComposer(t, {
        shouldShowHistory: !0,
        shouldShowHistoryEditor: !1
      });
    }
    hideComposerHistory(t) {
      this.updateComposer(t, {
        shouldShowHistory: !1,
        shouldShowHistoryEditor: !1
      });
    }
    showComposerHistoryEditor(t) {
      if (this.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar", Ut)) return;
      this.updateComposer(t, {
        shouldShowHistoryEditor: !0,
        shouldShowHistory: !1
      });
    }
    async insertIntoChat(t, e) {
      this.updateComposer(t, {
        text: e.message,
        richText: e.message
      }), this.composerViewsService.getInputDelegate(t.composerId).focus(), await this.composerChatService.submitChatMaybeAbortCurrent(t.composerId, e.message, {
        bubbleId: e.bubbleId
      });
    }
    handleAiEditToolCallFinished(t) {
      this.composerEventService.fireDidFinishAiEditToolCall(t);
    }
    getDebugInfo() {
      return {
        data: {
          isTurningCachedCodeBlocksToDiffs: this._isTurningCachedCodeBlocksToDiffs,
          settings: this.applicationComposerSettings
        },
        selectedComposerId: this.composerDataService.selectedComposerId,
        allComposersData: this.composerDataService.allComposersData
      };
    }
    getActiveAgentContext() {
      return this._resolveActiveAgentComposerForWindow();
    }
    _resolveActiveAgentComposerForWindow() {
      if (!this._environmentService.isGlass) return;
      const t = this._glassActiveAgentService.getActiveAgentId()?.trim();
      if (!t) return;
      let e = t;
      if (!this.composerDataService.getHandleIfLoaded(e)) {
        const i = this.composerDataService.scanAllComposersForBackgroundAgentId(t);
        i && (e = i);
      }
      const n = this.composerDataService.getHandleIfLoaded(e);
      return {
        activeAgentId: t,
        composerId: e,
        handle: n
      };
    }
    _resolveComposerIdForDevConsoleLog() {
      const t = this._resolveActiveAgentComposerForWindow();
      return t ? t.composerId : this.composerDataService.selectedComposerId;
    }
    async renameComposer(t, e, n) {
      try {
        const i = await this.composerDataService.getComposerHandleById(t);
        if (i) {
          this.composerDataService.updateComposerDataSetStore(i, o => o("name", e));
          const r = this.composerDataService.getComposerData(i),
            s = Array.isArray(r?.subComposerIds) ? r.subComposerIds : [];
          for (const o of s) {
            const a = this.composerDataService.getHandleIfLoaded(o);
            (a ? this.composerDataService.getComposerData(a) : void 0)?.isBestOfNSubcomposer === !0 && (await this.composerDataService.updateComposerDataAsync(o, c => c("name", e)));
          }
        } else throw new Error("[composer] No composer data handle found for rename operation");
      } catch (i) {
        if (this._composerLogService.error("[composer] Error during rename operation:", i), n?.throwOnFailure) throw i;
      }
    }
    async shareConversation(t, e, n) {
      if (!QFe()) throw new Error("Share feature is not available in local mode.");
      if (!dL(this.privateInferenceEnablementService, "share-conversation")) throw new ECe("share-conversation");
      const r = t.data;
      let s;
      if (r.fullConversationHeadersOnly.length > 0) try {
        const c = r.fullConversationHeadersOnly[0].bubbleId;
        s = await this.composerDataService.getConversationFromBubble(t, c);
      } catch (c) {
        this._composerLogService.error("[composer] Failed to load full conversation for sharing, falling back to loaded conversation", c);
      }
      if ((!s || s.length === 0) && (s = this.composerDataService.getLoadedConversation(t)), !s || s.length === 0) throw new Error("No content to share");
      s = await this.oalToolPopulationService.populateToolResultsForShare(s, t), s = YIw(s);
      const o = await this.cursorAuthenticationService.dashboardClient(),
        a = this.experimentService.checkFeatureGate("share_transcripts_include_plan", {
          disableExposureLog: !1
        }) ? await this.getLatestPlanForShare(t.data.composerId) : void 0,
        l = await o.shareConversation(new uza({
          conversationId: t.data.composerId,
          title: e,
          visibility: n,
          messages: s,
          latestPlan: a
        }));
      return {
        shareId: l.shareId,
        shareUrl: l.shareUrl,
        redactions: l.redactions || 0
      };
    }
    async deleteSharedConversation(t) {
      if (!QFe()) throw new Error("Share feature is not available in local mode.");
      const e = await this.cursorAuthenticationService.dashboardClient();
      try {
        await e.deleteSharedConversation(new pza({
          shareId: t
        }));
      } catch (n) {
        if (VIw(n)) return;
        throw n;
      }
    }
    async listOwnSharedConversationsForComposer(t) {
      if (!QFe()) return [];
      const e = await this.cursorAuthenticationService.getScopedDashboardProfile();
      if (e.numericId === void 0) return [];
      const i = await (await this.cursorAuthenticationService.dashboardClient()).listSharedConversations(new hza({
          creatorId: e.numericId,
          conversationId: t
        })),
        r = this.cursorCredsService.getWebsiteUrl();
      return i.shares.flatMap(s => s.id.length === 0 || s.conversationId !== t ? [] : [{
        shareId: s.id,
        shareUrl: u0v({
          shareId: s.id,
          visibility: s.visibility,
          websiteUrl: r
        }),
        visibility: s.visibility
      }]);
    }
    async updateSharedConversationVisibility(t, e) {
      if (!QFe()) throw new Error("Share feature is not available in local mode.");
      return await (await this.cursorAuthenticationService.dashboardClient()).updateSharedConversationVisibility(new mza({
        shareId: t,
        visibility: e
      })), {
        shareUrl: u0v({
          shareId: t,
          visibility: e,
          websiteUrl: this.cursorCredsService.getWebsiteUrl()
        })
      };
    }
    async deleteOwnSharedConversationsForComposer(t, e) {
      let n;
      try {
        n = await this.listOwnSharedConversationsForComposer(t);
      } catch (r) {
        throw this.logService.warn("[ComposerService] Failed to list shared conversations before unshare", r), r;
      }
      const i = new Set(n.map(r => r.shareId));
      e !== void 0 && e.length > 0 && i.add(e);
      for (const r of i) await this.deleteSharedConversation(r);
    }
    async forkSharedConversation(t, e) {
      if (!QFe()) {
        this._notificationService.error("Shared conversations are not available in local mode.");
        return;
      }
      let n,
        i = !1;
      try {
        const s = await (await this.cursorAuthenticationService.dashboardClient()).getSharedConversation(new dza({
          shareId: t
        }));
        if (!s.messages || s.messages.length === 0) {
          this._notificationService.error("Cannot fork: shared chat has no messages");
          return;
        }
        n = xi();
        const o = this.modelConfigService.getModelConfig("composer"),
          a = {
            ...wF(o, n),
            name: `${s.metadata?.title || "Untitled Chat"} (Forked)`,
            subtitle: s.metadata?.creator?.firstName ? `Forked from shared chat by ${s.metadata.creator.firstName}` : "Forked from shared chat",
            createdAt: Date.now(),
            workspaceIdentifier: _w(this.workspaceContextService.getWorkspace())
          },
          l = s.messages.map(u => {
            const d = u.bubbleId || xi();
            return {
              ...Q_(),
              type: u.type,
              text: u.text,
              bubbleId: d,
              serverBubbleId: u.serverBubbleId,
              thinking: u.thinking,
              thinkingDurationMs: u.thinkingDurationMs,
              toolResults: u.toolResults,
              images: []
            };
          });
        await this.composerDataService.appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(a), i = !0;
        const c = await this.composerDataService.getComposerHandleById(n);
        if (!c) throw new Error("Failed to create composer handle");
        if (await this.composerDataService.appendComposerBubbles(c, l), s.latestPlan?.content) try {
          await this.importSharedConversationPlan(n, s.latestPlan);
        } catch (u) {
          this.logService.warn("[composer] Failed to import shared conversation plan:", u), this._notificationService.warn("Chat forked, but the attached plan could not be imported.");
        }
        return await this.openComposer(n, e), this.analyticsService.trackEvent("shared_chat.forked", {
          shareId: t,
          composerId: n,
          messageCount: s.messages.length,
          sourceVersion: 1
        }), this._notificationService.info("Chat forked successfully - you can now continue the conversation"), n;
      } catch (r) {
        if (this._composerLogService.error("[composer] Failed to fork shared chat:", r), this._notificationService.error(`Failed to fork chat: ${r instanceof Error ? r.message : "Unknown error"}`), i && n) try {
          await this.composerDataService.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(n, !0);
        } catch (s) {
          this._composerLogService.error("[composer] Failed to clean up orphaned composer:", s);
        }
        return;
      }
    }
    getPlanStorageService() {
      return this.instantiationService.invokeFunction(t => t.get(qKt));
    }
    async getLatestPlanForShare(t) {
      const e = this.getPlanStorageService(),
        n = await e.getPlanForComposer(t);
      if (!n) return;
      const i = await e.loadPlanById(n.id);
      if (!i) return;
      const r = i.metadata.name || n.name || Zot(i.body);
      return {
        planId: n.id,
        title: r,
        content: jze({
          name: r,
          overview: i.metadata.overview ?? "",
          todos: i.metadata.todos ?? [],
          isProject: i.metadata.isProject,
          phases: i.metadata.phases
        }) + `

` + i.body
      };
    }
    async importSharedConversationPlan(t, e) {
      if (e.title.trim().length === 0 || e.content.trim().length === 0) return;
      const n = Uze(e.content);
      await this.getPlanStorageService().createPlanForComposer({
        composerId: t,
        name: n?.frontmatter.name || e.title,
        overview: n?.frontmatter.overview ?? "",
        todos: n?.frontmatter.todos ?? [],
        body: n?.body ?? dPf(e.content),
        isProject: n?.frontmatter.isProject,
        phases: n?.frontmatter.phases
      });
    }
    async getFilesCommittedSince(t, e, n) {
      try {
        const i = await this.gitContextService.getFilesChangedSinceCommit(t, e, n);
        if (!i) {
          this._composerLogService.warn("[composer] Could not find old HEAD SHA in current history");
          return;
        }
        const r = new Set();
        for (const s of i.files) {
          const o = s.replace(/\\/g, "/");
          r.add(o);
        }
        return r;
      } catch (i) {
        this._composerLogService.error("[composer] Error getting committed files:", i);
        return;
      }
    }
    async updateAndPersistLastSeenHeadDetails(t, e, n) {
      this.lastSeenHeadShaByRoot.set(t, e), n !== void 0 && this.lastSeenHeadTimestampByRoot.set(t, n), await Promise.all([this.storageService.cursorDiskKVSet(this.LAST_SEEN_HEAD_SHA_STORAGE_KEY, JSON.stringify(Object.fromEntries(this.lastSeenHeadShaByRoot))), this.storageService.cursorDiskKVSet(this.LAST_SEEN_HEAD_TIMESTAMP_STORAGE_KEY, JSON.stringify(Object.fromEntries(this.lastSeenHeadTimestampByRoot)))]);
    }
    queueGitAutoAcceptForRoot(t) {
      const e = this.gitAutoAcceptQueueByRoot.get(t);
      let n;
      return n = (e ?? Promise.resolve()).catch(() => {}).then(() => this.processGitAutoAcceptForRoot(t)).finally(() => {
        this.gitAutoAcceptQueueByRoot.get(t) === n && this.gitAutoAcceptQueueByRoot.delete(t);
      }), this.gitAutoAcceptQueueByRoot.set(t, n), n;
    }
    async initializeGitAutoAccept() {
      if (!this.gitContextService) return;
      const t = e => {
        this.queueGitAutoAcceptForRoot(e);
      };
      this._register(this.gitContextService.onDidRunGitStatus(t)), this._register(this.gitContextService.onDidGitHeadChange(t));
    }
    async processGitAutoAcceptForRoot(t) {
      await this.headTrackingStateLoaded;
      const e = this.diffChangeSourceRegistry.getDescriptors(),
        n = new Set();
      for (const i of e) i.metadata?.composerId && n.add(i.metadata.composerId);
      if (n.size !== 0) try {
        const i = await this.gitContextService.getLastCommits(1, 0, t);
        if (!i || i.length === 0 || !i[0]) return;
        const r = i[0].sha,
          s = i[0].date ? Date.parse(i[0].date) : NaN,
          o = Number.isNaN(s) ? void 0 : s;
        if (!r) return;
        const a = this.lastSeenHeadShaByRoot.get(t),
          l = this.lastSeenHeadTimestampByRoot.get(t);
        if (r === a) return;
        const [c, u, d] = await Promise.all([this.gitContextService.getGitDiff(t), this.gitContextService.getUntrackedFiles(t), this.gitContextService.getSubmodules?.(t)]),
          h = new Set();
        if (c && c.length > 0) for (const y of c) {
          const S = (y.to || y.from || "").replace(/\\/g, "/");
          S && h.add(S);
        }
        if (u && u.length > 0) for (const y of u) {
          const S = y.replace(/\\/g, "/");
          h.add(S);
        }
        const p = Array.isArray(d) && d.length > 0 ? d.map(y => y.relativePath.replace(/\\/g, "/")) : [];
        let f;
        a && (f = await this.getFilesCommittedSince(a, l, t), f === void 0 && (this._composerLogService.warn("[composer] Could not determine files committed since last seen HEAD, clearing git tracking state"), this.lastSeenHeadShaByRoot.delete(t), this.lastSeenHeadTimestampByRoot.delete(t)));
        const g = this.lastSeenHeadShaByRoot.has(t);
        let _;
        const b = async () => (_ === void 0 && (_ = await this.gitContextService.getCurrentBranch({
          cwd: t
        }).catch(() => {}), (!_ || _ === "HEAD") && (_ = void 0)), _);
        for (const y of n) try {
          await this.processComposerForGitAutoAccept(y, h, p, f, g, b, t);
        } catch (S) {
          this._composerLogService.error(`[composer] Error processing composer ${y} for git auto-accept:`, S);
        }
        await this.updateAndPersistLastSeenHeadDetails(t, r, o);
      } catch (i) {
        this._composerLogService.error("[composer] Error checking git status for auto-accepting diffs:", i);
      }
    }
    async processComposerForGitAutoAccept(t, e, n, i, r, s, o) {
      const a = await this.composerDataService.getComposerHandleById(t);
      if (!a) return;
      const l = a.data;
      if (!!l.gitWorktree?.worktreePath) return;
      const u = l.isNAL === !0;
      let d;
      if (u) {
        const b = l.conversationState.fileStatesV2;
        if (Object.keys(b).length === 0) return;
        d = Object.keys(b).map(y => ({
          uri: A6(st.file(y), this._environmentService.remoteAuthority, this.pathService.defaultUriScheme),
          allCodeblocksCommitted: !1,
          fileStateKey: y
        }));
      } else {
        if (Object.keys(l.codeBlockData).length === 0) return;
        d = Object.keys(l.codeBlockData).map(b => {
          const y = st.parse(b),
            S = l.codeBlockData[b],
            k = Object.values(S).every(w => w.committedToBranch !== void 0);
          return {
            uri: y,
            allCodeblocksCommitted: k
          };
        });
      }
      const h = new Set(e),
        p = A6(st.file(o), this._environmentService.remoteAuthority, this.pathService.defaultUriScheme);
      if (n.length > 0) try {
        for (const {
          uri: b
        } of d) {
          const y = Iu.relativePath(p, b) ?? this.workspaceContextService.asRelativePath(b).replace(/\\/g, "/");
          n.some(k => y === k || y.startsWith(k + "/")) && h.add(y);
        }
      } catch {}
      let f = !0;
      for (const {
        uri: b,
        allCodeblocksCommitted: y
      } of d) {
        const k = this.diffChangeSourceRegistry.getDescriptorsForUri(b).find(w => w.metadata?.composerId === a.data.composerId) !== void 0;
        if (!y || k) {
          f = !1;
          break;
        }
      }
      if (f) return;
      let g = !1,
        _;
      for (const {
        uri: b,
        allCodeblocksCommitted: y,
        fileStateKey: S
      } of d) {
        const k = Iu.relativePath(p, b) ?? this.workspaceContextService.asRelativePath(b).replace(/\\/g, "/"),
          w = this.diffChangeSourceRegistry.getDescriptorsForUri(b).find(A => A.metadata?.composerId === a.data.composerId),
          T = w !== void 0;
        if (y && !T) continue;
        if (!h.has(k)) {
          let A = !1;
          if (r ? i && i.has(k) && (A = !0) : A = !0, A) try {
            if (T && w && this.acceptDiff(w.metadata?.composerId ?? t, b, "composer_commit"), u && S !== void 0) {
              const P = a.data.conversationState.fileStatesV2;
              Object.prototype.hasOwnProperty.call(P, S) && (_ || (_ = new Set()), _.add(S), g = !0);
            }
            if (!u && !y) {
              const P = await s();
              if (P) {
                const M = b.toString(),
                  N = l.codeBlockData[M];
                if (N) for (const O of Object.keys(N)) N[O].committedToBranch === void 0 && (g = !0, this.composerDataService.updateComposerDataSetStore(a, j => j("codeBlockData", M, O, "committedToBranch", P)));
              }
            }
          } catch (P) {
            this._composerLogService.error(`[composer] Error accepting diff for ${b.toString()}:`, P);
          }
        }
      }
      if (_ && _.size > 0) {
        const b = a.data.conversationState,
          S = {
            ...b.fileStatesV2
          };
        for (const w of _) delete S[w];
        const k = new mg({
          ...b,
          fileStatesV2: S
        });
        this.composerDataService.updateComposerDataSetStore(a, w => w("conversationState", k), {
          reason: "git_auto_accept",
          hostOwned: "unknown"
        });
      }
      if (g) {
        const b = await s();
        if (b) {
          const y = a.data.workspaceIdentifier,
            S = y && Kl(y) ? this.scmService.getRepository(y.uri)?.provider.rootUri?.fsPath : void 0,
            k = S ? Hae(S, b, Date.now(), a.data.trackedGitRepos) : void 0;
          this.updateComposer(a, {
            trackedGitRepos: k ?? a.data.trackedGitRepos
          });
        }
      }
    }