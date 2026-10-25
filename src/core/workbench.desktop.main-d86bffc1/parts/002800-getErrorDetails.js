getErrorDetails() {
    if (this.isModal) return this.backgroundComposerDataService.data.errorDetails;
    const e = this.getComposerHandleIfLoaded();
    if (!e) return;
    const t = this.composerDataService.getLastAiBubbleId(e);
    if (!t) return;
    const n = this.composerDataService.getComposerBubble(e, t);
    if (n?.errorDetails) return n.errorDetails;
  }
  shouldOfferBackgroundRecoveryButtons() {
    const e = this.getComposerHandleIfLoaded(),
      t = e ? this.composerDataService.getComposerData(e) : void 0;
    return !!t?.createdFromBackgroundAgent?.bcId || !!t?.pendingBackgroundAgent || this.handoffInProgress();
  }
  abandonCloudAgentForRetry(e) {
    const t = e.data.createdFromBackgroundAgent?.bcId;
    this.composerDataService.updateComposerDataSetStore(e, n => {
      n("pendingBackgroundAgent", !0), n("createdFromBackgroundAgent", void 0);
    }), !(!t || t === Hbe || this.composerDataService.scanAllComposersForBackgroundAgentId(t) !== void 0) && this.backgroundComposerService.deleteLocalCloudAgentData({
      bcId: t,
      composerId: e.data.composerId
    }).catch(n => {
      this.structuredLogService.warn("background_composer", "Failed to delete the retried cloud agent's local data", {
        bcId: t,
        error: Wm(n)
      });
    });
  }
  resolvePlanExecutionContext(e) {
    const t = this.composerDataService.getComposerData(e);
    if (!t) return {};
    const n = o => {
        if (!o) return {};
        const a = t.conversationMap[o];
        if (a?.type !== kr.HUMAN || a.isPlanExecution !== !0) return {};
        if (a.planUri) try {
          return {
            planUri: Ae.parse(a.planUri),
            planExecutionBubbleId: o
          };
        } catch {}
        return {
          planExecutionBubbleId: o
        };
      },
      i = n(t.editingBubbleId);
    if (i.planExecutionBubbleId) return i;
    let r;
    for (let o = t.fullConversationHeadersOnly.length - 1; o >= 0; o -= 1) {
      const a = t.fullConversationHeadersOnly[o];
      if (t.conversationMap[a.bubbleId]?.type === kr.HUMAN) {
        r = a.bubbleId;
        break;
      }
    }
    const s = n(r);
    if (s.planExecutionBubbleId) return s;
    if (!r) {
      const o = this.composerPlanService.getMostRecentPlanBubbleId(e);
      if (o) {
        const a = this.composerPlanService.getPlanUriFromBubble(e, o);
        if (a) return {
          planUri: a
        };
      }
    }
    return {};
  }
  resolveLocalResubmitBubbleContext(e) {
    const t = this.composerDataService.getComposerData(e);
    if (!t) return {};
    const n = r => {
        if (!r) return;
        const s = t.conversationMap[r];
        if (s?.type === kr.HUMAN && !s.isPlanExecution) return s;
      },
      i = n(t.editingBubbleId);
    if (i && t.editingBubbleId) return {
      bubbleId: t.editingBubbleId,
      text: i.text,
      richText: i.richText
    };
    for (let r = t.fullConversationHeadersOnly.length - 1; r >= 0; r -= 1) {
      const s = t.fullConversationHeadersOnly[r]?.bubbleId,
        o = n(s);
      if (o && s) return {
        bubbleId: s,
        text: o.text,
        richText: o.richText
      };
    }
    return {};
  }
  async tryPullCloudBranchAndStateLocally(e) {
    const t = e.data.createdFromBackgroundAgent?.bcId;
    if (!t || t === Hbe) return !1;
    const n = this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === t);
    if (!n?.branchName) return !1;
    try {
      return await this.backgroundComposerService.checkoutLocally(n, !0), !0;
    } catch (i) {
      return this.structuredLogService.warn("background_composer", "Failed to checkout cloud branch/state while continuing locally", {
        bcId: t,
        error: Wm(i)
      }), !1;
    }
  }
  buildContinueLocallyButton() {
    const e = this.composerId;
    return {
      id: "continue-locally",
      label: "Continue Locally",
      variant: "secondary",
      callback: async () => {
        const t = await this.composerDataService.getComposerHandleById(e);
        if (!t) {
          this.notificationService.error("Unable to continue locally: composer not found.");
          return;
        }
        const {
            planUri: n,
            planExecutionBubbleId: i
          } = this.resolvePlanExecutionContext(t),
          {
            bubbleId: r,
            text: s,
            richText: o
          } = this.resolveLocalResubmitBubbleContext(t),
          a = await this.tryPullCloudBranchAndStateLocally(t);
        if (this.clearErrorDetails(), this.setHandoffError(void 0), this.composerDataService.updateComposerDataSetStore(t, c => {
          c("pendingBackgroundAgent", !1), Amo(t.data, c);
        }), a || (await this.composerChatService.stopBackgroundAgentAttachment({
          composerId: t.data.composerId,
          reason: "continue_locally"
        }), t.data.conversationActionManager && (t.data.conversationActionManager.dispose(), this.composerDataService.updateComposerDataSetStore(t, c => c("conversationActionManager", void 0)))), n) try {
          await this.composerPlanService.acceptPlan(t, n, i, "manual", {
            unifiedMode: "agent"
          });
        } catch (c) {
          const l = c instanceof Error ? c.message : "Unknown error";
          this.notificationService.error(`Failed to continue locally: ${l}`);
        } else if (r && s !== void 0) try {
          await this.composerChatService.submitChatMaybeAbortCurrent(t.data.composerId, s, {
            bubbleId: r,
            richText: o
          });
        } catch (c) {
          const l = c instanceof Error ? c.message : "Unknown error";
          this.notificationService.error(`Failed to resubmit locally: ${l}`);
        }
        this.composerViewsService.focus(t.data.composerId, !0);
      }
    };
  }
  buildRetryInCloudButton() {
    const e = this.composerId;
    return {
      id: "retry-in-cloud",
      label: "Retry cloud agent request",
      variant: "primary",
      callback: async () => {
        const t = await this.composerDataService.getComposerHandleById(e);
        if (!t) {
          this.notificationService.error("Unable to retry: composer not found.");
          return;
        }
        const n = this.getErrorDetails(),
          i = [this.buildRetryInCloudButton(), this.buildContinueLocallyButton()],
          r = (s, o) => {
            this.setErrorDetails(n ? {
              ...n,
              extraButtons: i
            } : {
              title: "Failed to retry Cloud Agent",
              message: s,
              stackTrace: o,
              extraButtons: i
            }), this.composerDataService.updateComposerDataSetStore(t, a => {
              a("pendingBackgroundAgent", !1);
            });
          };
        this.clearErrorDetails(), this.setHandoffError(void 0), this.abandonCloudAgentForRetry(t);
        try {
          await this.initializeBackgroundComposerState();
          const s = this.gitState(),
            o = await this.ensureBranchPushedToRemote(s);
          if (!o) {
            r("Retry was cancelled before pushing the branch to remote.");
            return;
          }
          this.setGitStateInternal(o);
          const a = this.composerDataService.getLastHumanBubble(t);
          if (!a?.bubbleId) {
            this.composerDataService.updateComposerDataSetStore(t, l => {
              l("pendingBackgroundAgent", !1);
            }), this.notificationService.error("Unable to retry: no message found.");
            return;
          }
          const c = await this.handleBackgroundComposerSubmit(t, {
            fromFgInfo: {
              composerId: this.composerId,
              bubbleId: a.bubbleId
            }
          });
          this._handleSuccessfulSubmission(c, t, a.bubbleId, void 0);
        } catch (s) {
          const o = Wm(s) ?? "Failed to retry in cloud. Please try again.";
          r(o, s instanceof Error ? s.stack : void 0), this.notificationService.error(o), this._composerLogService.error("[Background Composer] Retry in cloud failed:", s);
        }
      }
    };
  }
  withBackgroundRecoveryButtons(e) {
    if (!this.shouldOfferBackgroundRecoveryButtons() || e.skipRecoveryButtons) return e;
    const t = e.extraButtons ?? [],
      n = t.some(s => s.id === "retry-in-cloud"),
      i = t.some(s => s.id === "continue-locally");
    if (n && i) return e;
    const r = [...t];
    return n || r.push(this.buildRetryInCloudButton()), i || r.push(this.buildContinueLocallyButton()), {
      ...e,
      extraButtons: r
    };
  }
  setErrorDetails(e) {
    const t = this.withBackgroundRecoveryButtons(e);
    if (this.isModal) {
      this.backgroundComposerDataService.setData("errorDetails", t);
      return;
    }
    const n = this.getComposerHandleIfLoaded();
    if (!n) return;
    const i = this.composerDataService.getLastAiBubbleId(n);
    if (i) this.composerDataService.updateComposerBubbleSetStore(n, i, r => r("errorDetails", t));else {
      const r = {
        ...Ef(),
        type: kr.AI,
        text: "",
        errorDetails: t
      };
      this.composerDataService.appendComposerBubbles(n, [r]).then(() => this.composerMessageStorageService.storeMessage(this.composerId, r)).catch(s => {
        this.structuredLogService.error("background_composer", "Failed to persist error bubble", s, {
          bcId: this.composerId,
          composerId: this.composerId
        });
      }), this.composerViewsService.triggerScrollToBottom(n);
    }
  }
  clearErrorDetails() {
    if (this.isModal) {
      this.backgroundComposerDataService.setData("errorDetails", void 0);
      return;
    }
    const e = this.getComposerHandleIfLoaded();
    if (!e) return;
    const t = this.composerDataService.getLastAiBubbleId(e);
    t && this.composerDataService.updateComposerBubbleSetStore(e, t, n => n("errorDetails", void 0));
  }
  updateErrorDetailsButtonState(e, t) {
    const n = this.getErrorDetails();
    if (!n) return;
    const i = n.extraButtons?.map(r => r.id === e ? {
      ...r,
      ...t
    } : r);
    this.setErrorDetails({
      ...n,
      extraButtons: i
    });
  }
  shouldRunOnBeforeSubmitChat() {
    const e = this.composerDataService.getComposerData(this.getComposerHandle());
    return e !== void 0 && WG(e) || !!e?.pendingBackgroundAgent;
  }
  async onBeforeSubmitChat({
    humanBubbleId: e,
    submitChatProps: t
  }) {
    const n = await this.composerDataService.getComposerHandleById(this.composerId);
    if (!n) throw new Error("No composer handle found");
    const i = t.extra?.steerIntent === !0;
    await this.composerChatService.abortChatAndWaitForFinish(n, void 0, {
      backgroundForegroundToolsBeforeInterrupt: !0
    });
    const r = WG(n.data) ? n.data.createdFromBackgroundAgent?.bcId : void 0;
    if (!r) {
      const o = this.gitState(),
        a = await this.ensureBranchPushedToRemote(o);
      if (!a) return this.composerChatService.handleAbortChat(n, {
        humanBubbleId: e
      }), !0;
      this.setGitStateInternal(a);
    }
    n.data.fullConversationHeadersOnly.length > 1 && this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), o => o("unifiedMode", "agent"));
    let s;
    if (r) {
      let o;
      try {
        const a = this.composerDataService.getComposerBubble(n, e);
        if (!a) throw new Error("No human message found for follow-up");
        const c = i ? await this.tryInjectContextIntoRunningComposer(r, a) : void 0;
        if (c === "steered") return this._handleSuccessfulSubmission({
          bcId: r
        }, n, e, r), !0;
        const l = c === "failed_after_attempt" && a.bubbleId ? a.bubbleId : void 0;
        o = this.backgroundComposerDataService.data.backgroundComposers.find(h => h.bcId === r)?.status;
        try {
          this.backgroundComposerDataService.setData("backgroundComposers", h => h.bcId === r, "status", yo.RUNNING);
        } catch (h) {
          this._composerLogService.error("[Background Composer] Failed to optimistically set status to RUNNING", h);
        }
        await (await this.aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(new NLe({
          bcId: r,
          synchronous: !i,
          followupMessage: a,
          followupSource: Rc.EDITOR,
          followupId: l
        })), s = r;
      } catch (a) {
        if (o !== void 0) try {
          this.backgroundComposerDataService.setData("backgroundComposers", c => c.bcId === r, "status", o);
        } catch (c) {
          this._composerLogService.error("[Background Composer] Failed to revert status after follow-up error", c);
        }
        i && this.composerDataService.updateComposerBubble(n, e, {
          isOptimistic: !1
        }), this.setErrorDetails({
          title: "Failed to enqueue follow-up",
          message: a?.message ?? "Unknown error",
          stackTrace: a?.stack,
          extraButtons: []
        }), s = r;
      }
      return this._handleSuccessfulSubmission({
        bcId: s
      }, n, e, r), !0;
    } else {
      const o = await this.handleBackgroundComposerSubmit(n, {
        fromFgInfo: {
          composerId: this.composerId,
          bubbleId: e
        },
        onAfterGitValidation: eva
      });
      return this._handleSuccessfulSubmission(o, n, e, void 0), !0;
    }
  }
  async tryInjectContextIntoRunningComposer(e, t) {
    if (!this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !0
    })) return "not_attempted";
    const n = this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === e)?.status;
    if (n !== yo.RUNNING) return this.structuredLogService.info("background_composer", "Context injection not attempted: agent not RUNNING", {
      bcId: e,
      status: n !== void 0 ? yo[n] : "unknown"
    }), "not_attempted";
    if (!t.bubbleId) return "not_attempted";
    const i = new VOn({
      bcId: e,
      injectContextAction: new PGt({
        injectionId: t.bubbleId
      }),
      followupMessage: t,
      source: Rc.EDITOR
    });
    try {
      const r = await this.aiService.backgroundComposerClient();
      let s;
      try {
        s = await r.injectBackgroundComposerContext(i);
      } catch (o) {
        this.structuredLogService.warn("background_composer", "Context injection transport failure; retrying once", {
          error: Wm(o)
        }), s = await r.injectBackgroundComposerContext(i);
      }
      switch (this.structuredLogService.info("background_composer", "Context injection admission outcome", {
        bcId: e,
        outcome: OLe[s.outcome]
      }), s.outcome) {
        case OLe.QUEUED:
          return oOh({
            composerDataHandle: this.getComposerHandle(),
            composerDataService: this.composerDataService,
            steerBubbleId: t.bubbleId
          }), "steered";
        case OLe.QUEUED_FOR_NEXT_TURN:
          return "steered";
        default:
          return "failed_after_attempt";
      }
    } catch (r) {
      return this.structuredLogService.warn("background_composer", "Context injection failed; falling back to interrupting follow-up", {
        error: Wm(r)
      }), "failed_after_attempt";
    }
  }
  async submitConversationActionToBackgroundComposer(e) {
    const {
      composerHandle: t,
      humanBubbleId: n,
      conversationAction: i,
      planFollowupType: r,
      forceNewBackgroundComposer: s
    } = e;
    await this.composerChatService.abortChatAndWaitForFinish(t, void 0, {
      backgroundForegroundToolsBeforeInterrupt: !0
    }), t.setData("status", "generating");
    const o = s ? void 0 : t.data.createdFromBackgroundAgent?.bcId;
    if (!o || o === Hbe) {
      const p = this.gitState();
      let g;
      try {
        g = await this.gitContextService.getCurrentBranch();
      } catch (E) {
        this.structuredLogService.warn("background_composer", "Failed to fetch current branch for plan execution", {
          error: Wm(E)
        });
      }
      const v = this.backgroundComposerDataService.workspacePersistentData.cachedStickyRef !== !1 && g && (p.autoBranch ? g !== p.ref : g !== p.baseRef),
        b = g ?? p.ref,
        y = v ? {
          ...p,
          ref: p.autoBranch ? b : p.ref,
          continueRef: p.autoBranch ? b : p.continueRef,
          baseRef: p.autoBranch ? p.baseRef : b
        } : p,
        w = await this.ensureBranchPushedToRemoteForPlan(y);
      if (!w) {
        this.composerDataService.updateComposerDataSetStore(t, E => {
          E("pendingBackgroundAgent", !1), E("status", "none");
        }), this.composerChatService.handleAbortChat(t, {
          humanBubbleId: n
        });
        return;
      }
      this.setGitStateInternal(w);
    }
    if (o && o !== Hbe) {
      let p;
      try {
        p = this.backgroundComposerDataService.data.backgroundComposers.find(f => f.bcId === o)?.status;
        try {
          this.backgroundComposerDataService.setData("backgroundComposers", f => f.bcId === o, "status", yo.RUNNING);
        } catch (f) {
          this._composerLogService.error("[Background Composer] Failed to optimistically set status to RUNNING", f);
        }
        await (await this.aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(new NLe({
          bcId: o,
          synchronous: !0,
          followupConversationAction: i,
          followupSource: Rc.EDITOR,
          planFollowupType: r
        })), this._handleSuccessfulSubmission({
          bcId: o
        }, t, n, o);
        return;
      } catch (g) {
        if (p !== void 0) try {
          this.backgroundComposerDataService.setData("backgroundComposers", b => b.bcId === o, "status", p);
        } catch (b) {
          this._composerLogService.error("[Background Composer] Failed to revert status after follow-up error", b);
        }
        const f = g instanceof Error ? g.message : "Unknown error",
          v = g instanceof Error ? g.stack : void 0;
        this.setErrorDetails({
          title: "Failed to enqueue follow-up",
          message: f,
          stackTrace: v,
          extraButtons: []
        }), this._handleSuccessfulSubmission({
          bcId: o
        }, t, n, o);
        return;
      }
    }
    const c = `bc-${zn()}`;
    let l = [c];
    const u = !t.data.createdFromBackgroundAgent;
    u ? (t.setData("createdFromBackgroundAgent", {
      bcId: c,
      importedWithSummary: !1,
      shouldStreamMessages: !0,
      kickoffMessageId: n
    }), t.setData("createdAt", Date.now())) : l = void 0;
    const h = () => {
      const p = [],
        g = this.composerId;
      return p.push({
        id: "retry-in-cloud",
        label: "Retry cloud agent request",
        variant: "primary",
        callback: async () => {
          const f = await this.composerDataService.getComposerHandleById(g);
          if (!f) {
            this.notificationService.error("Unable to retry: composer not found.");
            return;
          }
          this.clearErrorDetails(), this.setHandoffError(void 0), this.abandonCloudAgentForRetry(f), await this.submitConversationActionToBackgroundComposer({
            composerHandle: f,
            humanBubbleId: n,
            conversationAction: i,
            planFollowupType: r,
            forceNewBackgroundComposer: !0
          });
        }
      }), p.push(this.buildContinueLocallyButton()), p;
    };
    try {
      const p = await this.handleBackgroundComposerSubmit(t, {
        fromFgInfo: {
          composerId: this.composerId,
          bubbleId: n
        },
        conversationActionOverride: i,
        preGeneratedBcIds: l
      });
      if (p === void 0) {
        u ? this.composerDataService.updateComposerDataSetStore(t, f => {
          f("createdFromBackgroundAgent", void 0), f("pendingBackgroundAgent", !1), f("status", "none");
        }) : this.composerDataService.updateComposerDataSetStore(t, f => {
          f("pendingBackgroundAgent", !1), f("status", "none");
        });
        const g = this.getErrorDetails();
        if (g) {
          const f = h(),
            v = new Set(f.map(y => y.id).filter(y => typeof y == "string")),
            b = [...(g.extraButtons ?? []).filter(y => !y.id || !v.has(y.id)), ...f];
          this.setErrorDetails({
            ...g,
            extraButtons: b
          });
        } else {
          const f = h();
          this.setErrorDetails({
            title: "Failed to start Cloud Agent",
            message: "Cloud submission failed. Please try again.",
            extraButtons: f
          });
        }
      }
      this._handleSuccessfulSubmission(p, t, n, void 0);
    } catch (p) {
      const g = p instanceof Error ? p.message : "Unknown error",
        f = p instanceof Error ? p.stack : void 0;
      u ? this.composerDataService.updateComposerDataSetStore(t, b => {
        b("createdFromBackgroundAgent", void 0), b("pendingBackgroundAgent", !1), b("status", "none");
      }) : this.composerDataService.updateComposerDataSetStore(t, b => {
        b("pendingBackgroundAgent", !1), b("status", "none");
      });
      const v = h();
      this.setErrorDetails({
        title: "Failed to start Cloud Agent",
        message: g,
        stackTrace: f,
        extraButtons: v
      }), this._handleSuccessfulSubmission(void 0, t, n, void 0);
    }
  }
  _handleSuccessfulSubmission(e, t, n, i) {
    const r = e?.bcId;
    let s = [];
    if (e?.bcId && (!t.data.createdFromBackgroundAgent?.bcId || t.data.createdFromBackgroundAgent?.bcId === Hbe)) {
      const a = Date.now();
      this.composerDataService.updateComposerDataSetStore(t, c => {
        c("createdFromBackgroundAgent", {
          ...t.data.createdFromBackgroundAgent,
          bcId: e.bcId
        }), c("createdAt", a), c("pendingBackgroundAgent", !1);
      });
    } else this.composerDataService.updateComposerDataSetStore(t, a => {
      a("pendingBackgroundAgent", !1);
    });
    if (e?.allBcIds && e.allBcIds.length > 1) {
      const a = this.composerDataService.getHandleIfLoaded(this.composerId),
        c = (a ? this.composerDataService.getComposerData(a)?.subComposerIds : void 0) ?? [];
      for (let l = 0; l < c.length; l++) {
        const u = c[l],
          h = this.composerDataService.getHandleIfLoaded(u),
          p = h ? this.composerDataService.getComposerData(h)?.createdFromBackgroundAgent : void 0,
          g = p?.bcId,
          f = e.allBcIds[l + 1];
        if (f !== g && h) {
          this.structuredLogService.warn("background_composer", "Sub-composer bcId mismatch", {
            subComposerBcId: g,
            bcId: f
          });
          const v = Date.now();
          this.composerDataService.updateComposerDataSetStore(h, b => {
            b("createdFromBackgroundAgent", {
              ...p,
              bcId: f
            }), b("createdAt", v);
          });
        }
        s.push({
          composerId: u,
          bcId: f
        });
      }
    }
    if (this.getErrorDetails() && (this.composerDataService.updateComposerDataSetStore(t, a => a("editingBubbleId", n)), this.composerViewsService.focusPrevBubble(this.composerId)), !i && r !== void 0 && (this.composerChatService.startBackgroundAgentAttachment({
      bcId: r,
      composerId: this.composerId,
      shouldSetRunningStatus: !0
    }), s.length > 0)) for (const a of s) this.composerChatService.startBackgroundAgentAttachment({
      bcId: a.bcId,
      composerId: a.composerId,
      shouldSetRunningStatus: !0
    });
    return !0;
  }
  async makeSubComposersBeforeCreation(e, t, n, i, r) {
    const o = this.composerDataService.getHandleIfLoaded(n) ?? (await this.composerDataService.getComposerHandleById(n)),
      a = [];
    try {
      for (let c = 1; c < t.length; c++) {
        const l = t[c],
          u = r[c - 1];
        try {
          const h = {
              modelName: l.modelName ?? "default",
              maxMode: l.maxMode ?? !1
            },
            p = zn(),
            g = kTe(this.instantiationService, p),
            f = jjt(o?.data.gitWorktree, Q5(h, p, "background")),
            v = e ? {
              ...e,
              bubbleId: zn(),
              serverBubbleId: void 0,
              modelInfo: {
                modelName: h.modelName
              }
            } : void 0;
          f.name = i, f.createdFromBackgroundAgent = {
            bcId: u,
            shouldStreamMessages: !0,
            importedWithSummary: !1,
            kickoffMessageId: v?.bubbleId
          }, f.isSpec = !1, f.isBestOfNSubcomposer = !0, f.capabilities = g, f.subagentInfo = {
            subagentType: _he.SPEC,
            parentComposerId: n,
            conversationLengthAtSpawn: v ? 1 : 0,
            additionalData: {
              originalPlan: ""
            }
          };
          const b = await this.composerDataService.appendSubComposer(f);
          v && b && this.composerDataService.appendComposerBubbles(b, [v]), a.push({
            composerId: f.composerId,
            bcId: u
          });
        } catch (h) {
          this.structuredLogService.error("background_composer", "Failed to create sub-composer", h, {
            modelDetails: l,
            bcId: u
          });
        }
      }
    } finally {}
    return a;
  }
  async doBackgroundAgentGitReadinessCheck() {
    await this.backgroundComposerService.maybeShowBackgroundComposerDisclaimer();
    const e = this.remote(),
      t = await this.backgroundComposerService.isRepoReadyForBackgroundComposer({
        selectedRemote: e
      });
    if (t !== !0) {
      if (typeof t == "object" && t.status === "error") return (await this.prettyDialogService.openDialog({
        title: "Cloud Agents require a Git repo",
        message: [{
          message: "To use Cloud Agents, please open a Git repository in the workspace."
        }],
        primaryButton: {
          id: "open-settings",
          label: "Open Settings"
        }
      })) === "open-settings" && (await this.backgroundComposerService.openBackgroundComposerSettings()), !1;
      switch (t) {
        case "git-not-initialized":
          return this.prettyDialogService.openDialog({
            dialogIcon: Oe.cloudTwo,
            title: "Git Not Initialized",
            message: "The cloud agent requires a Git repository. Please initialize Git in this repository.",
            primaryButton: {
              id: "ok",
              label: "OK"
            }
          }), !1;
        case "git-no-remote":
          return this.prettyDialogService.openDialog({
            dialogIcon: Oe.cloudTwo,
            title: "No Git Remote",
            message: "The cloud agent requires the Git repository to be hosted on GitHub/GitLab. Please add a remote to your Git repository and try again.",
            primaryButton: {
              id: "ok",
              label: "OK"
            }
          }), !1;
        case "workspace-not-git-root":
          return this.prettyDialogService.openDialog({
            dialogIcon: Oe.cloudTwo,
            title: "Workspace Not at Git Root",
            message: "The cloud agent requires the workspace to be opened at the Git repository root. Please open the root folder of your Git repository instead of a subfolder.",
            primaryButton: {
              id: "ok",
              label: "OK"
            }
          }), !1;
        default:
          throw new Error("Unknown error");
      }
    }
    return !0;
  }
  dispose() {
    this.disposables.dispose(), super.dispose();
  }