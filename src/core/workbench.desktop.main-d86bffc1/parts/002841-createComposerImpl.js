async createComposerImpl(e) {
      const t = this.agentRemoteWorkspacePolicyService.decision;
      if (!t.allowed) {
        this._notificationService.error(t.message);
        return;
      }
      const n = this.composerDataService.selectedComposerId;
      e = e ?? {};
      const i = () => ph(this.storageService, "modelNudgesEnabled");
      if (!(e.partialState?.subagentInfo?.subagentTypeName === gN)) {
        const L = this.reactiveStorageService.applicationUserPersistentStorage.aiSettings,
          O = L.modelsWithNoDefaultSwitch ?? [],
          F = this.modelConfigService.getStoredModelConfig("composer"),
          H = eHS(F, {
            modelNudgesEnabled: i(),
            modelDefaultSwitchOnNewChat: L.modelDefaultSwitchOnNewChat === !0,
            modelsWithNoDefaultSwitch: O
          });
        H !== void 0 && (this.structuredLogService.info("composer", "Model reset to default on new chat", {
          subkey: "composer_new_chat_default_switch_applied",
          previousModel: H.previousModel,
          modelToCheck: H.modelToCheck,
          modelsWithNoDefaultSwitchCount: String(O.length),
          maxMode: String(F.maxMode),
          reason: "model_default_switch_on_new_chat"
        }), this.modelConfigService.setModelConfig("composer", J$S));
      }
      const s = e.partialState,
        o = !e.skipShowAndFocus && !e.skipSelect && !s?.fullConversationHeadersOnly?.length && !s?.createdFromBackgroundAgent && !s?.isEphemeral && !s?.text && !s?.modelConfig && !s?.conversationState;
      let a, c;
      {
        const L = ph(this.storageService, "newChatAutoSwitchApplied"),
          O = tHS({
            saved: this.modelConfigService.getStoredModelConfig("composer").modelName,
            newChat: this.modelConfigService.getModelConfig("composer").modelName
          }, this.usageDataService.autoBucketModels()),
          F = this.usageDataService.planUsage(),
          H = F !== null && (F.autoPercentUsed === void 0 || F.autoPercentUsed < 100);
        if (i() && o && !L && O !== void 0 && H) {
          const B = Rh(this.storageService, "newChatAutoSwitchApplied");
          B.set(!0, void 0, void 0), B.dispose();
          const G = this.experimentService.getExperimentParam("new_chat_auto_switch", "group", {
            disableExposureLog: !1
          });
          (G === "popup" || G === "inline_banner") && (c = O, a = G, G === "inline_banner" && this.modelConfigService.setModelConfig("composer", {
            modelName: "default"
          })), this.analyticsService.trackEvent("new_chat_auto_switch", {
            group: G,
            previousModel: O
          });
        }
      }
      const u = this.terminalService.getActiveInstance()?.hasFocus ?? !1;
      u && this.analyticsService.trackEvent("terminal.addToComposer", {
        mode: "composer"
      });
      const h = e.partialState ?? {},
        p = h.pendingCreateWorktree !== void 0 || h.userPinnedWorktree !== void 0 || h.gitWorktree !== void 0;
      e.partialState = {
        unifiedMode: e.unifiedMode ?? this.composerModesService.getComposerUnifiedMode(n),
        ...h,
        ...(p ? {} : {
          pendingCreateWorktree: !1,
          userPinnedWorktree: !1,
          gitWorktree: void 0
        })
      };
      const g = e?.partialState?.composerId ?? zn(),
        f = this.getModelConfigForNewComposer(e?.partialState?.modelConfig, n),
        v = n ? this.composerDataService.getHandleIfLoaded(n) : void 0,
        b = v ? this.composerDataService.getComposerData(v) : void 0,
        y = b?.browserConnection !== void 0 && e?.partialState?.browserChipManuallyEnabled === void 0,
        w = kTe(this.instantiationService, g),
        E = {
          ...Q5(f, g),
          workspaceIdentifier: fS(this.workspaceContextService.getWorkspace()),
          ...Hgo(e?.partialState ?? {}),
          modelConfig: LCt(f),
          capabilities: w,
          isNAL: !0,
          ...(y ? {
            browserConnection: b.browserConnection
          } : {})
        },
        x = !!E.createdFromBackgroundAgent?.bcId;
      this.cursorHooksService.initializeSessionTracking(g, x), this.cursorHooksService.hasHookForStep(Au.sessionStart) && (async () => {
        try {
          const L = this.modelConfigService.getHookModelString(f) || "unknown",
            O = this.modelConfigService.getHookModelFields(f),
            F = await this.cursorHooksService.executeHookForStep(Au.sessionStart, {
              conversation_id: g,
              generation_id: "",
              model: L,
              ...O,
              is_background_agent: x,
              composer_mode: E.unifiedMode
            });
          if (F?.env && Object.keys(F.env).length > 0 && this.cursorHooksService.setSessionEnvironment(g, F.env), F?.additional_context) {
            const H = this.composerDataService.getHandleIfLoaded(g);
            H && this.updateComposer(H, {
              hooksAdditionalContext: F.additional_context
            });
          }
        } catch (L) {
          this._composerLogService.error("[composer] Error executing sessionStart hook:", L);
        }
      })();
      let A;
      try {
        A = await this.composerDataService.appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(E);
      } catch (L) {
        throw this._composerLogService.error("[composer] Failed to create composer - appendComposer threw exception:", L), this.cursorHooksService.cleanupSessionTracking(g), L;
      }
      if (!A) {
        this._composerLogService.error("[composer] Failed to create composer - appendComposer returned undefined"), this.cursorHooksService.cleanupSessionTracking(g);
        return;
      }
      a === "inline_banner" && c ? this.updateComposer(A, {
        pendingAutoSwitchBanner: {
          previousModel: c
        }
      }) : a === "popup" && c && this.updateComposer(A, {
        pendingAutoSwitchPopup: {
          previousModel: c
        }
      });
      const M = o ? this.modelConfigService.getModelConfig("composer") : void 0;
      if (o && M && !SKt(M.modelName, this.reactiveStorageService.applicationUserPersistentStorage)) {
        const L = M,
          O = L.modelName;
        (async () => {
          try {
            let F, H, B, G, j, q, z, Y, Z;
            const K = (L.selectedModels ?? [])[0],
              Q = K?.modelId ?? O,
              te = this.modelConfigService.resolveModelParametersForSubmission(Q, K?.parameters, L.maxMode),
              ee = new LM({
                modelId: Q,
                maxMode: L.maxMode,
                parameters: te.map(qe => new NM({
                  id: qe.id,
                  value: qe.value
                }))
              }),
              oe = (await this.agentClientService.getNewChatNudgeParameterizedModelPicker(Vh(), ee, {
                modelNudgesEnabled: i()
              })).nudge;
            if (!oe || !oe.nudgeId || !oe.targetModel || !oe.variant.case) return;
            F = oe.nudgeId, H = oe.targetModel.modelId, B = oe.experimentName, G = oe.variant.case, oe.variant.case === "bump" ? (z = oe.variant.value.bannerMessage, Y = oe.variant.value.bannerDescription) : oe.variant.case === "ask" && (j = oe.variant.value.popupMessage, q = oe.variant.value.acceptLabel);
            const ce = oe.targetModel.modelId,
              le = this.modelConfigService.getModelParameterPreferences(ce),
              ue = oe.targetModel.parameters,
              de = new Set(ue.map(qe => qe.id)),
              pe = [...(le?.parameters ?? []).filter(qe => !de.has(qe.id)), ...ue.map(qe => ({
                id: qe.id,
                value: qe.value
              }))],
              fe = this.modelConfigService.resolveModelParametersForSubmission(ce, pe, L.maxMode);
            if (Z = {
              modelId: ce,
              parameters: fe
            }, !F || !H || !G) return;
            if (!zPo({
              modelNudgesEnabled: i(),
              experimentName: B
            })) {
              this.analyticsService.trackEvent("model_nudge.skipped", {
                nudgeId: F,
                skipReason: "user_opt_out"
              });
              return;
            }
            const me = this.modelConfigService.getAvailableDefaultModels(),
              Ce = KPo({
                experimentName: B,
                isAutomaticNudge: G !== "ask",
                isTargetBlocked: this.adminSettingsService.isModelBlocked(H),
                isTargetDisabled: this.aiSettingsService.isModelDisabled(H),
                isTargetInCatalog: me.some(qe => qe.name === H)
              });
            if (Ce) {
              this.analyticsService.trackEvent("model_nudge.skipped", {
                nudgeId: F,
                skipReason: Ce
              });
              return;
            }
            const ye = this.composerDataService.getComposerData(A),
              ke = ye?.modelConfig?.modelName ?? O,
              Re = ye?.modelConfig?.selectedModels?.[0];
            if (Z ? Re?.modelId === Z.modelId && Hit(Re?.parameters ?? [], Z.parameters) : ke === H) {
              this.analyticsService.trackEvent("model_nudge.skipped", {
                nudgeId: F,
                skipReason: "already_on_target"
              });
              return;
            }
            this.analyticsService.trackEvent("model_nudge.received", {
              nudgeId: F,
              experimentName: B ?? "",
              uiVariant: G,
              targetModel: H
            });
            const Ke = () => {
              this.aiSettingsService.enableModel(H), Z ? (this.modelConfigService.setModelConfigForComposer(A, {
                selectedModels: [{
                  modelId: Z.modelId,
                  parameters: Z.parameters
                }]
              }, "composer"), this.modelConfigService.setModelConfig("composer", {
                selectedModels: [{
                  modelId: Z.modelId,
                  parameters: Z.parameters
                }]
              })) : (this.modelConfigService.setModelConfig("composer", {
                modelName: H
              }), this.modelConfigService.setModelConfigForComposer(A, {
                modelName: H
              }, "composer"));
            };
            switch (G) {
              case "bump":
                {
                  Ke(), this.updateComposer(A, {
                    pendingModelNudge: {
                      nudgeId: F,
                      targetModel: H,
                      experimentName: B ?? "",
                      uiVariant: "auto_switch_banner",
                      bannerMessage: z,
                      bannerDescription: Y,
                      previousModel: ke,
                      targetSelectedModel: Z
                    }
                  }), this.analyticsService.trackEvent("model_nudge.applied", {
                    nudgeId: F,
                    previousModel: ke,
                    targetModel: H,
                    trigger: "auto"
                  });
                  break;
                }
              case "silentSwitch":
                {
                  Ke(), this.analyticsService.trackEvent("model_nudge.applied", {
                    nudgeId: F,
                    previousModel: ke,
                    targetModel: H,
                    trigger: "silent"
                  });
                  break;
                }
              case "ask":
                {
                  this.updateComposer(A, {
                    pendingModelNudge: {
                      nudgeId: F,
                      targetModel: H,
                      experimentName: B ?? "",
                      uiVariant: "popup",
                      popupMessage: j,
                      acceptLabel: q,
                      previousModel: ke,
                      targetSelectedModel: Z
                    }
                  });
                  break;
                }
            }
          } catch (F) {
            this.analyticsService.trackEvent("model_nudge.rpc_failed", {
              error: F instanceof Error ? F.message : String(F)
            });
          }
        })();
      }
      if (!e?.openInNewTab && n && !e?.skipSelect && this.composerViewsService.swapComposerView(n, g), !e?.skipSelect && !e?.targetGroup && (e?.openInNewTab && !this.composerDataService.selectedComposerIds.includes(g) ? this.composerDataService.setAllComposersData("selectedComposerIds", L => [...L.filter(O => O !== g), g]) : e?.openInNewTab || this.composerDataService.setAllComposersData("selectedComposerIds", L => [...L.filter(F => F !== n && F !== g), g]), this.composerDataService.setLastFocusedComposerId(g)), await this.resetComposer(g, e?.partialState), e?.insertSelection && (u ? await this.insertSelectionIntoComposer(g, {
        origin: "terminal"
      }) : await this.insertSelectionIntoComposer(g, {
        origin: "editor"
      })), e?.skipSelect || (await this.composerViewsService.showAndFocus(g, e)), b && tKi(b)) {
        const L = nKi(b),
          O = this.composerDataService.getHandleIfLoaded(n);
        O && this.updateComposer(O, {
          subtitle: L,
          isDraft: !0
        }), this.composerDataService.setAllComposersData("allComposers", F => F.composerId === n, {
          subtitle: L,
          isDraft: !0
        });
      }
      return {
        composerId: g,
        weakHandle: A
      };
    }
    async deleteComposer(e, t) {
      if (!this.composerDataService.selectedComposerIds.includes(e)) {
        this.fireSessionEndHook(e, "user_close"), this.composerDataService.getHandleIfLoaded(e) && this.cleanUpComposer(e), await this.composerDataService.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e, t);
        return;
      }
      try {
        await this.closeComposer(e, {
          openPrevComposerIfLast: !0
        }), this.composerDataService.getHandleIfLoaded(e) && this.cleanUpComposer(e), await this.composerDataService.deleteComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(e, t);
      } catch (n) {
        this._composerLogService.error(`[composer] Error deleting composer ${e}:`, n);
      }
    }
    async getTerminalText(e) {
      return await Y$o(this.terminalService, {
        maxLines: e
      });
    }
    async getTerminalTextExplicitOnly(e) {
      return await Y$o(this.terminalService, {
        onlyExplicit: !0,
        maxLines: e
      });
    }
    async readFileContents(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(t),
        i = n ? this.getComposer(n) : void 0;
      try {
        return (await this.composerFileService.readFile({
          uri: e,
          composerData: i
        })).value.toString();
      } catch (r) {
        return this._composerLogService.error("Error reading file:", r), "";
      }
    }
    maybeRunOnComposerSettled(e, t) {
      return this.isComposerSettled(e, t) ? (this.onComposerSettled(e, t), !0) : !1;
    }
    isComposerSettled(e, t) {
      var n = [];
      try {
        const s = okm(n, zFt({
            parentSpanContext: t,
            name: "ComposerService.isComposerSettled"
          })),
          o = this.composerDataService.getHandleIfLoaded(e);
        if (!o) return !0;
        const a = o.data;
        if (!a) return !0;
        const c = (this.composerDataService.getLastAiBubble(o)?.codeBlocks ?? []).filter(p => !p.unregistered).map(p => this.composerCodeBlockService.getComposerCodeBlock(o, p.uri, p.codeblockId)).filter(Pl),
          l = c.some(p => p.status === "applying"),
          u = c.some(p => p.status === "cancelled"),
          h = a.status === "generating";
        return !l && !h && !u;
      } catch (s) {
        var i = s,
          r = !0;
      } finally {
        akm(n, i, r);
      }
    }
    async onComposerSettled(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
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
      if (!o || !a || a.type !== kr.AI) {
        this._composerLogService.error("[composer] on settled was run without a previous ai bubble");
        return;
      }
      const c = Date.now();
      this.composerDataService.updateComposerDataSetStore(n, u => {
        u("conversationMap", o, "timingInfo", h => {
          if (h) return {
            ...h,
            clientSettleTime: c
          };
        });
      });
      const l = {
        composerId: e,
        humanBubbleId: r,
        aiBubbleId: o,
        startTime: a.timingInfo?.clientStartTime,
        parentSpanCtx: oee
      };
      try {
        this.isComposerSettled(e, t) && this.onComposerDone(e, l);
      } catch (u) {
        this._composerLogService.error("[composer] error running capabilities for composer-settled", u);
      }
    }
    async onComposerDone(e, t) {
      const n = this.composerDataService.getHandleIfLoaded(e);
      n && (await this.composerUtilsService.runCapabilitiesForProcess(n, "composer-done", t));
      const i = this.workspaceContextService.getWorkspace()?.id;
      (await this.hostService.cursorGetWindows(i)).length > 1 && (await this.composerDataService.manuallyPersistComposer(e));
    }
    dispose() {
      super.dispose();
    }
    showComposerHistory(e) {
      if (this.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar", rn)) return;
      this.updateComposer(e, {
        shouldShowHistory: !0,
        shouldShowHistoryEditor: !1
      });
    }
    hideComposerHistory(e) {
      this.updateComposer(e, {
        shouldShowHistory: !1,
        shouldShowHistoryEditor: !1
      });
    }
    showComposerHistoryEditor(e) {
      if (this.workbenchLayoutService.isVisible("workbench.parts.unifiedsidebar", rn)) return;
      this.updateComposer(e, {
        shouldShowHistoryEditor: !0,
        shouldShowHistory: !1
      });
    }
    async insertIntoChat(e, t) {
      this.updateComposer(e, {
        text: t.message,
        richText: t.message
      }), this.composerViewsService.getInputDelegate(e.composerId).focus(), await this.composerChatService.submitChatMaybeAbortCurrent(e.composerId, t.message, {
        bubbleId: t.bubbleId
      });
    }
    handleAiEditToolCallFinished(e) {
      this.composerEventService.fireDidFinishAiEditToolCall(e);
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
      const e = this._glassActiveAgentService.getActiveAgentId()?.trim();
      if (!e) return;
      let t = e;
      if (!this.composerDataService.getHandleIfLoaded(t)) {
        const i = this.composerDataService.scanAllComposersForBackgroundAgentId(e);
        i && (t = i);
      }
      const n = this.composerDataService.getHandleIfLoaded(t);
      return {
        activeAgentId: e,
        composerId: t,
        handle: n
      };
    }
    _resolveComposerIdForDevConsoleLog() {
      const e = this._resolveActiveAgentComposerForWindow();
      return e ? e.composerId : this.composerDataService.selectedComposerId;
    }
    async renameComposer(e, t, n) {
      try {
        const i = await this.composerDataService.getComposerHandleById(e);
        if (i) {
          this.composerDataService.updateComposerDataSetStore(i, o => o("name", t));
          const r = this.composerDataService.getComposerData(i),
            s = Array.isArray(r?.subComposerIds) ? r.subComposerIds : [];
          for (const o of s) {
            const a = this.composerDataService.getHandleIfLoaded(o);
            (a ? this.composerDataService.getComposerData(a) : void 0)?.isBestOfNSubcomposer === !0 && (await this.composerDataService.updateComposerDataAsync(o, l => l("name", t)));
          }
        } else throw new Error("[composer] No composer data handle found for rename operation");
      } catch (i) {
        if (this._composerLogService.error("[composer] Error during rename operation:", i), n?.throwOnFailure) throw i;
      }
    }
    async shareConversation(e, t, n) {
      if (!Jst()) throw new Error("Share feature is not available in local mode.");
      if (!XD(this.privateInferenceEnablementService, "share-conversation")) throw new $he("share-conversation");
      const r = e.data;
      let s;
      if (r.fullConversationHeadersOnly.length > 0) try {
        const l = r.fullConversationHeadersOnly[0].bubbleId;
        s = await this.composerDataService.getConversationFromBubble(e, l);
      } catch (l) {
        this._composerLogService.error("[composer] Failed to load full conversation for sharing, falling back to loaded conversation", l);
      }
      if ((!s || s.length === 0) && (s = this.composerDataService.getLoadedConversation(e)), !s || s.length === 0) throw new Error("No content to share");
      s = await this.oalToolPopulationService.populateToolResultsForShare(s, e), s = wNS(s);
      const o = await this.cursorAuthenticationService.dashboardClient(),
        a = this.experimentService.checkFeatureGate("share_transcripts_include_plan", {
          disableExposureLog: !1
        }) ? await this.getLatestPlanForShare(e.data.composerId) : void 0,
        c = await o.shareConversation(new luo({
          conversationId: e.data.composerId,
          title: t,
          visibility: n,
          messages: s,
          latestPlan: a
        }));
      return {
        shareId: c.shareId,
        shareUrl: c.shareUrl,
        redactions: c.redactions || 0
      };
    }
    async deleteSharedConversation(e) {
      if (!Jst()) throw new Error("Share feature is not available in local mode.");
      const t = await this.cursorAuthenticationService.dashboardClient();
      try {
        await t.deleteSharedConversation(new huo({
          shareId: e
        }));
      } catch (n) {
        if (yNS(n)) return;
        throw n;
      }
    }
    async listOwnSharedConversationsForComposer(e) {
      if (!Jst()) return [];
      const t = await this.cursorAuthenticationService.getScopedDashboardProfile();
      if (t.numericId === void 0) return [];
      const i = await (await this.cursorAuthenticationService.dashboardClient()).listSharedConversations(new duo({
          creatorId: t.numericId,
          conversationId: e
        })),
        r = this.cursorCredsService.getWebsiteUrl();
      return i.shares.flatMap(s => s.id.length === 0 || s.conversationId !== e ? [] : [{
        shareId: s.id,
        shareUrl: Vmm({
          shareId: s.id,
          visibility: s.visibility,
          websiteUrl: r
        }),
        visibility: s.visibility
      }]);
    }
    async updateSharedConversationVisibility(e, t) {
      if (!Jst()) throw new Error("Share feature is not available in local mode.");
      return await (await this.cursorAuthenticationService.dashboardClient()).updateSharedConversationVisibility(new puo({
        shareId: e,
        visibility: t
      })), {
        shareUrl: Vmm({
          shareId: e,
          visibility: t,
          websiteUrl: this.cursorCredsService.getWebsiteUrl()
        })
      };
    }
    async deleteOwnSharedConversationsForComposer(e, t) {
      let n;
      try {
        n = await this.listOwnSharedConversationsForComposer(e);
      } catch (r) {
        throw this.logService.warn("[ComposerService] Failed to list shared conversations before unshare", r), r;
      }
      const i = new Set(n.map(r => r.shareId));
      t !== void 0 && t.length > 0 && i.add(t);
      for (const r of i) await this.deleteSharedConversation(r);
    }
    async forkSharedConversation(e, t) {
      if (!Jst()) {
        this._notificationService.error("Shared conversations are not available in local mode.");
        return;
      }
      let n,
        i = !1;
      try {
        const s = await (await this.cursorAuthenticationService.dashboardClient()).getSharedConversation(new uuo({
          shareId: e
        }));
        if (!s.messages || s.messages.length === 0) {
          this._notificationService.error("Cannot fork: shared chat has no messages");
          return;
        }
        n = zn();
        const o = this.modelConfigService.getModelConfig("composer"),
          a = {
            ...Q5(o, n),
            name: `${s.metadata?.title || "Untitled Chat"} (Forked)`,
            subtitle: s.metadata?.creator?.firstName ? `Forked from shared chat by ${s.metadata.creator.firstName}` : "Forked from shared chat",
            createdAt: Date.now(),
            workspaceIdentifier: fS(this.workspaceContextService.getWorkspace())
          },
          c = s.messages.map(u => {
            const h = u.bubbleId || zn();
            return {
              ...Ef(),
              type: u.type,
              text: u.text,
              bubbleId: h,
              serverBubbleId: u.serverBubbleId,
              thinking: u.thinking,
              thinkingDurationMs: u.thinkingDurationMs,
              toolResults: u.toolResults,
              images: []
            };
          });
        await this.composerDataService.appendComposer_DO_NOT_CALL_UNLESS_YOU_KNOW_WHAT_YOURE_DOING(a), i = !0;
        const l = await this.composerDataService.getComposerHandleById(n);
        if (!l) throw new Error("Failed to create composer handle");
        if (await this.composerDataService.appendComposerBubbles(l, c), s.latestPlan?.content) try {
          await this.importSharedConversationPlan(n, s.latestPlan);
        } catch (u) {
          this.logService.warn("[composer] Failed to import shared conversation plan:", u), this._notificationService.warn("Chat forked, but the attached plan could not be imported.");
        }
        return await this.openComposer(n, t), this.analyticsService.trackEvent("shared_chat.forked", {
          shareId: e,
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
      return this.instantiationService.invokeFunction(e => e.get(sKt));
    }
    async getLatestPlanForShare(e) {
      const t = this.getPlanStorageService(),
        n = await t.getPlanForComposer(e);
      if (!n) return;
      const i = await t.loadPlanById(n.id);
      if (!i) return;
      const r = i.metadata.name || n.name || J8e(i.body);
      return {
        planId: n.id,
        title: r,
        content: g$e({
          name: r,
          overview: i.metadata.overview ?? "",
          todos: i.metadata.todos ?? [],
          isProject: i.metadata.isProject,
          phases: i.metadata.phases
        }) + `

` + i.body
      };
    }
    async importSharedConversationPlan(e, t) {
      if (t.title.trim().length === 0 || t.content.trim().length === 0) return;
      const n = m$e(t.content);
      await this.getPlanStorageService().createPlanForComposer({
        composerId: e,
        name: n?.frontmatter.name || t.title,
        overview: n?.frontmatter.overview ?? "",
        todos: n?.frontmatter.todos ?? [],
        body: n?.body ?? DFh(t.content),
        isProject: n?.frontmatter.isProject,
        phases: n?.frontmatter.phases
      });
    }
    async getFilesCommittedSince(e, t, n) {
      try {
        const i = await this.gitContextService.getFilesChangedSinceCommit(e, t, n);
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
    async updateAndPersistLastSeenHeadDetails(e, t, n) {
      this.lastSeenHeadShaByRoot.set(e, t), n !== void 0 && this.lastSeenHeadTimestampByRoot.set(e, n), await Promise.all([this.storageService.cursorDiskKVSet(this.LAST_SEEN_HEAD_SHA_STORAGE_KEY, JSON.stringify(Object.fromEntries(this.lastSeenHeadShaByRoot))), this.storageService.cursorDiskKVSet(this.LAST_SEEN_HEAD_TIMESTAMP_STORAGE_KEY, JSON.stringify(Object.fromEntries(this.lastSeenHeadTimestampByRoot)))]);
    }
    queueGitAutoAcceptForRoot(e) {
      const t = this.gitAutoAcceptQueueByRoot.get(e);
      let n;
      return n = (t ?? Promise.resolve()).catch(() => {}).then(() => this.processGitAutoAcceptForRoot(e)).finally(() => {
        this.gitAutoAcceptQueueByRoot.get(e) === n && this.gitAutoAcceptQueueByRoot.delete(e);
      }), this.gitAutoAcceptQueueByRoot.set(e, n), n;
    }
    async initializeGitAutoAccept() {
      if (!this.gitContextService) return;
      const e = t => {
        this.queueGitAutoAcceptForRoot(t);
      };
      this._register(this.gitContextService.onDidRunGitStatus(e)), this._register(this.gitContextService.onDidGitHeadChange(e));
    }
    async processGitAutoAcceptForRoot(e) {
      await this.headTrackingStateLoaded;
      const t = this.diffChangeSourceRegistry.getDescriptors(),
        n = new Set();
      for (const i of t) i.metadata?.composerId && n.add(i.metadata.composerId);
      if (n.size !== 0) try {
        const i = await this.gitContextService.getLastCommits(1, 0, e);
        if (!i || i.length === 0 || !i[0]) return;
        const r = i[0].sha,
          s = i[0].date ? Date.parse(i[0].date) : NaN,
          o = Number.isNaN(s) ? void 0 : s;
        if (!r) return;
        const a = this.lastSeenHeadShaByRoot.get(e),
          c = this.lastSeenHeadTimestampByRoot.get(e);
        if (r === a) return;
        const [l, u, h] = await Promise.all([this.gitContextService.getGitDiff(e), this.gitContextService.getUntrackedFiles(e), this.gitContextService.getSubmodules?.(e)]),
          p = new Set();
        if (l && l.length > 0) for (const w of l) {
          const E = (w.to || w.from || "").replace(/\\/g, "/");
          E && p.add(E);
        }
        if (u && u.length > 0) for (const w of u) {
          const E = w.replace(/\\/g, "/");
          p.add(E);
        }
        const g = Array.isArray(h) && h.length > 0 ? h.map(w => w.relativePath.replace(/\\/g, "/")) : [];
        let f;
        a && (f = await this.getFilesCommittedSince(a, c, e), f === void 0 && (this._composerLogService.warn("[composer] Could not determine files committed since last seen HEAD, clearing git tracking state"), this.lastSeenHeadShaByRoot.delete(e), this.lastSeenHeadTimestampByRoot.delete(e)));
        const v = this.lastSeenHeadShaByRoot.has(e);
        let b;
        const y = async () => (b === void 0 && (b = await this.gitContextService.getCurrentBranch({
          cwd: e
        }).catch(() => {}), (!b || b === "HEAD") && (b = void 0)), b);
        for (const w of n) try {
          await this.processComposerForGitAutoAccept(w, p, g, f, v, y, e);
        } catch (E) {
          this._composerLogService.error(`[composer] Error processing composer ${w} for git auto-accept:`, E);
        }
        await this.updateAndPersistLastSeenHeadDetails(e, r, o);
      } catch (i) {
        this._composerLogService.error("[composer] Error checking git status for auto-accepting diffs:", i);
      }
    }
    async processComposerForGitAutoAccept(e, t, n, i, r, s, o) {
      const a = await this.composerDataService.getComposerHandleById(e);
      if (!a) return;
      const c = a.data;
      if (!!c.gitWorktree?.worktreePath) return;
      const u = c.isNAL === !0;
      let h;
      if (u) {
        const y = c.conversationState.fileStatesV2;
        if (Object.keys(y).length === 0) return;
        h = Object.keys(y).map(w => ({
          uri: rN(Ae.file(w), this._environmentService.remoteAuthority, this.pathService.defaultUriScheme),
          allCodeblocksCommitted: !1,
          fileStateKey: w
        }));
      } else {
        if (Object.keys(c.codeBlockData).length === 0) return;
        h = Object.keys(c.codeBlockData).map(y => {
          const w = Ae.parse(y),
            E = c.codeBlockData[y],
            x = Object.values(E).every(A => A.committedToBranch !== void 0);
          return {
            uri: w,
            allCodeblocksCommitted: x
          };
        });
      }
      const p = new Set(t),
        g = rN(Ae.file(o), this._environmentService.remoteAuthority, this.pathService.defaultUriScheme);
      if (n.length > 0) try {
        for (const {
          uri: y
        } of h) {
          const w = Sl.relativePath(g, y) ?? this.workspaceContextService.asRelativePath(y).replace(/\\/g, "/");
          n.some(x => w === x || w.startsWith(x + "/")) && p.add(w);
        }
      } catch {}
      let f = !0;
      for (const {
        uri: y,
        allCodeblocksCommitted: w
      } of h) {
        const x = this.diffChangeSourceRegistry.getDescriptorsForUri(y).find(A => A.metadata?.composerId === a.data.composerId) !== void 0;
        if (!w || x) {
          f = !1;
          break;
        }
      }
      if (f) return;
      let v = !1,
        b;
      for (const {
        uri: y,
        allCodeblocksCommitted: w,
        fileStateKey: E
      } of h) {
        const x = Sl.relativePath(g, y) ?? this.workspaceContextService.asRelativePath(y).replace(/\\/g, "/"),
          A = this.diffChangeSourceRegistry.getDescriptorsForUri(y).find(L => L.metadata?.composerId === a.data.composerId),
          M = A !== void 0;
        if (w && !M) continue;
        if (!p.has(x)) {
          let L = !1;
          if (r ? i && i.has(x) && (L = !0) : L = !0, L) try {
            if (M && A && this.acceptDiff(A.metadata?.composerId ?? e, y, "composer_commit"), u && E !== void 0) {
              const O = a.data.conversationState.fileStatesV2;
              Object.prototype.hasOwnProperty.call(O, E) && (b || (b = new Set()), b.add(E), v = !0);
            }
            if (!u && !w) {
              const O = await s();
              if (O) {
                const F = y.toString(),
                  H = c.codeBlockData[F];
                if (H) for (const B of Object.keys(H)) H[B].committedToBranch === void 0 && (v = !0, this.composerDataService.updateComposerDataSetStore(a, j => j("codeBlockData", F, B, "committedToBranch", O)));
              }
            }
          } catch (O) {
            this._composerLogService.error(`[composer] Error accepting diff for ${y.toString()}:`, O);
          }
        }
      }
      if (b && b.size > 0) {
        const y = a.data.conversationState,
          E = {
            ...y.fileStatesV2
          };
        for (const A of b) delete E[A];
        const x = new ig({
          ...y,
          fileStatesV2: E
        });
        this.composerDataService.updateComposerDataSetStore(a, A => A("conversationState", x), {
          reason: "git_auto_accept",
          hostOwned: "unknown"
        });
      }
      if (v) {
        const y = await s();
        if (y) {
          const w = a.data.workspaceIdentifier,
            E = w && hp(w) ? this.scmService.getRepository(w.uri)?.provider.rootUri?.fsPath : void 0,
            x = E ? Ytt(E, y, Date.now(), a.data.trackedGitRepos) : void 0;
          this.updateComposer(a, {
            trackedGitRepos: x ?? a.data.trackedGitRepos
          });
        }
      }
    }