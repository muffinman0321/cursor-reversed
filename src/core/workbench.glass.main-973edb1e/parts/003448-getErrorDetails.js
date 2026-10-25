getErrorDetails() {
    if (this.isModal) return this.backgroundComposerDataService.data.errorDetails;
    const t = this.getComposerHandleIfLoaded();
    if (!t) return;
    const e = this.composerDataService.getLastAiBubbleId(t);
    if (!e) return;
    const n = this.composerDataService.getComposerBubble(t, e);
    if (n?.errorDetails) return n.errorDetails;
  }
  shouldOfferBackgroundRecoveryButtons() {
    const t = this.getComposerHandleIfLoaded(),
      e = t ? this.composerDataService.getComposerData(t) : void 0;
    return !!e?.createdFromBackgroundAgent?.bcId || !!e?.pendingBackgroundAgent || this.handoffInProgress();
  }
  abandonCloudAgentForRetry(t) {
    const e = t.data.createdFromBackgroundAgent?.bcId;
    this.composerDataService.updateComposerDataSetStore(t, n => {
      n("pendingBackgroundAgent", !0), n("createdFromBackgroundAgent", void 0);
    }), !(!e || e === xPe || this.composerDataService.scanAllComposersForBackgroundAgentId(e) !== void 0) && this.backgroundComposerService.deleteLocalCloudAgentData({
      bcId: e,
      composerId: t.data.composerId
    }).catch(n => {
      this.structuredLogService.warn("background_composer", "Failed to delete the retried cloud agent's local data", {
        bcId: e,
        error: sg(n)
      });
    });
  }
  resolvePlanExecutionContext(t) {
    const e = this.composerDataService.getComposerData(t);
    if (!e) return {};
    const n = o => {
        if (!o) return {};
        const a = e.conversationMap[o];
        if (a?.type !== qr.HUMAN || a.isPlanExecution !== !0) return {};
        if (a.planUri) try {
          return {
            planUri: st.parse(a.planUri),
            planExecutionBubbleId: o
          };
        } catch {}
        return {
          planExecutionBubbleId: o
        };
      },
      i = n(e.editingBubbleId);
    if (i.planExecutionBubbleId) return i;
    let r;
    for (let o = e.fullConversationHeadersOnly.length - 1; o >= 0; o -= 1) {
      const a = e.fullConversationHeadersOnly[o];
      if (e.conversationMap[a.bubbleId]?.type === qr.HUMAN) {
        r = a.bubbleId;
        break;
      }
    }
    const s = n(r);
    if (s.planExecutionBubbleId) return s;
    if (!r) {
      const o = this.composerPlanService.getMostRecentPlanBubbleId(t);
      if (o) {
        const a = this.composerPlanService.getPlanUriFromBubble(t, o);
        if (a) return {
          planUri: a
        };
      }
    }
    return {};
  }
  resolveLocalResubmitBubbleContext(t) {
    const e = this.composerDataService.getComposerData(t);
    if (!e) return {};
    const n = r => {
        if (!r) return;
        const s = e.conversationMap[r];
        if (s?.type === qr.HUMAN && !s.isPlanExecution) return s;
      },
      i = n(e.editingBubbleId);
    if (i && e.editingBubbleId) return {
      bubbleId: e.editingBubbleId,
      text: i.text,
      richText: i.richText
    };
    for (let r = e.fullConversationHeadersOnly.length - 1; r >= 0; r -= 1) {
      const s = e.fullConversationHeadersOnly[r]?.bubbleId,
        o = n(s);
      if (o && s) return {
        bubbleId: s,
        text: o.text,
        richText: o.richText
      };
    }
    return {};
  }
  async tryPullCloudBranchAndStateLocally(t) {
    const e = t.data.createdFromBackgroundAgent?.bcId;
    if (!e || e === xPe) return !1;
    const n = this.backgroundComposerDataService.data.backgroundComposers.find(i => i.bcId === e);
    if (!n?.branchName) return !1;
    try {
      return await this.backgroundComposerService.checkoutLocally(n, !0), !0;
    } catch (i) {
      return this.structuredLogService.warn("background_composer", "Failed to checkout cloud branch/state while continuing locally", {
        bcId: e,
        error: sg(i)
      }), !1;
    }
  }
  buildContinueLocallyButton() {
    const t = this.composerId;
    return {
      id: "continue-locally",
      label: "Continue Locally",
      variant: "secondary",
      callback: async () => {
        const e = await this.composerDataService.getComposerHandleById(t);
        if (!e) {
          this.notificationService.error("Unable to continue locally: composer not found.");
          return;
        }
        const {
            planUri: n,
            planExecutionBubbleId: i
          } = this.resolvePlanExecutionContext(e),
          {
            bubbleId: r,
            text: s,
            richText: o
          } = this.resolveLocalResubmitBubbleContext(e),
          a = await this.tryPullCloudBranchAndStateLocally(e);
        if (this.clearErrorDetails(), this.setHandoffError(void 0), this.composerDataService.updateComposerDataSetStore(e, l => {
          l("pendingBackgroundAgent", !1), FQa(e.data, l);
        }), a || (await this.composerChatService.stopBackgroundAgentAttachment({
          composerId: e.data.composerId,
          reason: "continue_locally"
        }), e.data.conversationActionManager && (e.data.conversationActionManager.dispose(), this.composerDataService.updateComposerDataSetStore(e, l => l("conversationActionManager", void 0)))), n) try {
          await this.composerPlanService.acceptPlan(e, n, i, "manual", {
            unifiedMode: "agent"
          });
        } catch (l) {
          const c = l instanceof Error ? l.message : "Unknown error";
          this.notificationService.error(`Failed to continue locally: ${c}`);
        } else if (r && s !== void 0) try {
          await this.composerChatService.submitChatMaybeAbortCurrent(e.data.composerId, s, {
            bubbleId: r,
            richText: o
          });
        } catch (l) {
          const c = l instanceof Error ? l.message : "Unknown error";
          this.notificationService.error(`Failed to resubmit locally: ${c}`);
        }
        this.composerViewsService.focus(e.data.composerId, !0);
      }
    };
  }
  buildRetryInCloudButton() {
    const t = this.composerId;
    return {
      id: "retry-in-cloud",
      label: "Retry cloud agent request",
      variant: "primary",
      callback: async () => {
        const e = await this.composerDataService.getComposerHandleById(t);
        if (!e) {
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
            }), this.composerDataService.updateComposerDataSetStore(e, a => {
              a("pendingBackgroundAgent", !1);
            });
          };
        this.clearErrorDetails(), this.setHandoffError(void 0), this.abandonCloudAgentForRetry(e);
        try {
          await this.initializeBackgroundComposerState();
          const s = this.gitState(),
            o = await this.ensureBranchPushedToRemote(s);
          if (!o) {
            r("Retry was cancelled before pushing the branch to remote.");
            return;
          }
          this.setGitStateInternal(o);
          const a = this.composerDataService.getLastHumanBubble(e);
          if (!a?.bubbleId) {
            this.composerDataService.updateComposerDataSetStore(e, c => {
              c("pendingBackgroundAgent", !1);
            }), this.notificationService.error("Unable to retry: no message found.");
            return;
          }
          const l = await this.handleBackgroundComposerSubmit(e, {
            fromFgInfo: {
              composerId: this.composerId,
              bubbleId: a.bubbleId
            }
          });
          this._handleSuccessfulSubmission(l, e, a.bubbleId, void 0);
        } catch (s) {
          const o = sg(s) ?? "Failed to retry in cloud. Please try again.";
          r(o, s instanceof Error ? s.stack : void 0), this.notificationService.error(o), this._composerLogService.error("[Background Composer] Retry in cloud failed:", s);
        }
      }
    };
  }
  withBackgroundRecoveryButtons(t) {
    if (!this.shouldOfferBackgroundRecoveryButtons() || t.skipRecoveryButtons) return t;
    const e = t.extraButtons ?? [],
      n = e.some(s => s.id === "retry-in-cloud"),
      i = e.some(s => s.id === "continue-locally");
    if (n && i) return t;
    const r = [...e];
    return n || r.push(this.buildRetryInCloudButton()), i || r.push(this.buildContinueLocallyButton()), {
      ...t,
      extraButtons: r
    };
  }
  setErrorDetails(t) {
    const e = this.withBackgroundRecoveryButtons(t);
    if (this.isModal) {
      this.backgroundComposerDataService.setData("errorDetails", e);
      return;
    }
    const n = this.getComposerHandleIfLoaded();
    if (!n) return;
    const i = this.composerDataService.getLastAiBubbleId(n);
    if (i) this.composerDataService.updateComposerBubbleSetStore(n, i, r => r("errorDetails", e));else {
      const r = {
        ...Q_(),
        type: qr.AI,
        text: "",
        errorDetails: e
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
    const t = this.getComposerHandleIfLoaded();
    if (!t) return;
    const e = this.composerDataService.getLastAiBubbleId(t);
    e && this.composerDataService.updateComposerBubbleSetStore(t, e, n => n("errorDetails", void 0));
  }
  updateErrorDetailsButtonState(t, e) {
    const n = this.getErrorDetails();
    if (!n) return;
    const i = n.extraButtons?.map(r => r.id === t ? {
      ...r,
      ...e
    } : r);
    this.setErrorDetails({
      ...n,
      extraButtons: i
    });
  }
  shouldRunOnBeforeSubmitChat() {
    const t = this.composerDataService.getComposerData(this.getComposerHandle());
    return t !== void 0 && mG(t) || !!t?.pendingBackgroundAgent;
  }
  async onBeforeSubmitChat({
    humanBubbleId: t,
    submitChatProps: e
  }) {
    const n = await this.composerDataService.getComposerHandleById(this.composerId);
    if (!n) throw new Error("No composer handle found");
    const i = e.extra?.steerIntent === !0;
    await this.composerChatService.abortChatAndWaitForFinish(n, void 0, {
      backgroundForegroundToolsBeforeInterrupt: !0
    });
    const r = mG(n.data) ? n.data.createdFromBackgroundAgent?.bcId : void 0;
    if (!r) {
      const o = this.gitState(),
        a = await this.ensureBranchPushedToRemote(o);
      if (!a) return this.composerChatService.handleAbortChat(n, {
        humanBubbleId: t
      }), !0;
      this.setGitStateInternal(a);
    }
    n.data.fullConversationHeadersOnly.length > 1 && this.composerDataService.updateComposerDataSetStore(this.getComposerHandle(), o => o("unifiedMode", "agent"));
    let s;
    if (r) {
      let o;
      try {
        const a = this.composerDataService.getComposerBubble(n, t);
        if (!a) throw new Error("No human message found for follow-up");
        const l = i ? await this.tryInjectContextIntoRunningComposer(r, a) : void 0;
        if (l === "steered") return this._handleSuccessfulSubmission({
          bcId: r
        }, n, t, r), !0;
        const c = l === "failed_after_attempt" && a.bubbleId ? a.bubbleId : void 0;
        o = this.backgroundComposerDataService.data.backgroundComposers.find(d => d.bcId === r)?.status;
        try {
          this.backgroundComposerDataService.setData("backgroundComposers", d => d.bcId === r, "status", Io.RUNNING);
        } catch (d) {
          this._composerLogService.error("[Background Composer] Failed to optimistically set status to RUNNING", d);
        }
        await (await this.aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(new Eqe({
          bcId: r,
          synchronous: !i,
          followupMessage: a,
          followupSource: Ll.EDITOR,
          followupId: c
        })), s = r;
      } catch (a) {
        if (o !== void 0) try {
          this.backgroundComposerDataService.setData("backgroundComposers", l => l.bcId === r, "status", o);
        } catch (l) {
          this._composerLogService.error("[Background Composer] Failed to revert status after follow-up error", l);
        }
        i && this.composerDataService.updateComposerBubble(n, t, {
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
      }, n, t, r), !0;
    } else {
      const o = await this.handleBackgroundComposerSubmit(n, {
        fromFgInfo: {
          composerId: this.composerId,
          bubbleId: t
        },
        onAfterGitValidation: mGc
      });
      return this._handleSuccessfulSubmission(o, n, t, void 0), !0;
    }
  }
  async tryInjectContextIntoRunningComposer(t, e) {
    if (!this.experimentService.checkFeatureGate("agent_context_injection", {
      disableExposureLog: !0
    })) return "not_attempted";
    const n = this.backgroundComposerDataService.data.backgroundComposers.find(r => r.bcId === t)?.status;
    if (n !== Io.RUNNING) return this.structuredLogService.info("background_composer", "Context injection not attempted: agent not RUNNING", {
      bcId: t,
      status: n !== void 0 ? Io[n] : "unknown"
    }), "not_attempted";
    if (!e.bubbleId) return "not_attempted";
    const i = new dCi({
      bcId: t,
      injectContextAction: new evn({
        injectionId: e.bubbleId
      }),
      followupMessage: e,
      source: Ll.EDITOR
    });
    try {
      const r = await this.aiService.backgroundComposerClient();
      let s;
      try {
        s = await r.injectBackgroundComposerContext(i);
      } catch (o) {
        this.structuredLogService.warn("background_composer", "Context injection transport failure; retrying once", {
          error: sg(o)
        }), s = await r.injectBackgroundComposerContext(i);
      }
      switch (this.structuredLogService.info("background_composer", "Context injection admission outcome", {
        bcId: t,
        outcome: Iqe[s.outcome]
      }), s.outcome) {
        case Iqe.QUEUED:
          return GRf({
            composerDataHandle: this.getComposerHandle(),
            composerDataService: this.composerDataService,
            steerBubbleId: e.bubbleId
          }), "steered";
        case Iqe.QUEUED_FOR_NEXT_TURN:
          return "steered";
        default:
          return "failed_after_attempt";
      }
    } catch (r) {
      return this.structuredLogService.warn("background_composer", "Context injection failed; falling back to interrupting follow-up", {
        error: sg(r)
      }), "failed_after_attempt";
    }
  }
  async submitConversationActionToBackgroundComposer(t) {
    const {
      composerHandle: e,
      humanBubbleId: n,
      conversationAction: i,
      planFollowupType: r,
      forceNewBackgroundComposer: s
    } = t;
    await this.composerChatService.abortChatAndWaitForFinish(e, void 0, {
      backgroundForegroundToolsBeforeInterrupt: !0
    }), e.setData("status", "generating");
    const o = s ? void 0 : e.data.createdFromBackgroundAgent?.bcId;
    if (!o || o === xPe) {
      const h = this.gitState();
      let p;
      try {
        p = await this.gitContextService.getCurrentBranch();
      } catch (S) {
        this.structuredLogService.warn("background_composer", "Failed to fetch current branch for plan execution", {
          error: sg(S)
        });
      }
      const g = this.backgroundComposerDataService.workspacePersistentData.cachedStickyRef !== !1 && p && (h.autoBranch ? p !== h.ref : p !== h.baseRef),
        _ = p ?? h.ref,
        b = g ? {
          ...h,
          ref: h.autoBranch ? _ : h.ref,
          continueRef: h.autoBranch ? _ : h.continueRef,
          baseRef: h.autoBranch ? h.baseRef : _
        } : h,
        y = await this.ensureBranchPushedToRemoteForPlan(b);
      if (!y) {
        this.composerDataService.updateComposerDataSetStore(e, S => {
          S("pendingBackgroundAgent", !1), S("status", "none");
        }), this.composerChatService.handleAbortChat(e, {
          humanBubbleId: n
        });
        return;
      }
      this.setGitStateInternal(y);
    }
    if (o && o !== xPe) {
      let h;
      try {
        h = this.backgroundComposerDataService.data.backgroundComposers.find(f => f.bcId === o)?.status;
        try {
          this.backgroundComposerDataService.setData("backgroundComposers", f => f.bcId === o, "status", Io.RUNNING);
        } catch (f) {
          this._composerLogService.error("[Background Composer] Failed to optimistically set status to RUNNING", f);
        }
        await (await this.aiService.backgroundComposerClient()).addAsyncFollowupBackgroundComposer(new Eqe({
          bcId: o,
          synchronous: !0,
          followupConversationAction: i,
          followupSource: Ll.EDITOR,
          planFollowupType: r
        })), this._handleSuccessfulSubmission({
          bcId: o
        }, e, n, o);
        return;
      } catch (p) {
        if (h !== void 0) try {
          this.backgroundComposerDataService.setData("backgroundComposers", _ => _.bcId === o, "status", h);
        } catch (_) {
          this._composerLogService.error("[Background Composer] Failed to revert status after follow-up error", _);
        }
        const f = p instanceof Error ? p.message : "Unknown error",
          g = p instanceof Error ? p.stack : void 0;
        this.setErrorDetails({
          title: "Failed to enqueue follow-up",
          message: f,
          stackTrace: g,
          extraButtons: []
        }), this._handleSuccessfulSubmission({
          bcId: o
        }, e, n, o);
        return;
      }
    }
    const l = `bc-${xi()}`;
    let c = [l];
    const u = !e.data.createdFromBackgroundAgent;
    u ? (e.setData("createdFromBackgroundAgent", {
      bcId: l,
      importedWithSummary: !1,
      shouldStreamMessages: !0,
      kickoffMessageId: n
    }), e.setData("createdAt", Date.now())) : c = void 0;
    const d = () => {
      const h = [],
        p = this.composerId;
      return h.push({
        id: "retry-in-cloud",
        label: "Retry cloud agent request",
        variant: "primary",
        callback: async () => {
          const f = await this.composerDataService.getComposerHandleById(p);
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
      }), h.push(this.buildContinueLocallyButton()), h;
    };
    try {
      const h = await this.handleBackgroundComposerSubmit(e, {
        fromFgInfo: {
          composerId: this.composerId,
          bubbleId: n
        },
        conversationActionOverride: i,
        preGeneratedBcIds: c
      });
      if (h === void 0) {
        u ? this.composerDataService.updateComposerDataSetStore(e, f => {
          f("createdFromBackgroundAgent", void 0), f("pendingBackgroundAgent", !1), f("status", "none");
        }) : this.composerDataService.updateComposerDataSetStore(e, f => {
          f("pendingBackgroundAgent", !1), f("status", "none");
        });
        const p = this.getErrorDetails();
        if (p) {
          const f = d(),
            g = new Set(f.map(b => b.id).filter(b => typeof b == "string")),
            _ = [...(p.extraButtons ?? []).filter(b => !b.id || !g.has(b.id)), ...f];
          this.setErrorDetails({
            ...p,
            extraButtons: _
          });
        } else {
          const f = d();
          this.setErrorDetails({
            title: "Failed to start Cloud Agent",
            message: "Cloud submission failed. Please try again.",
            extraButtons: f
          });
        }
      }
      this._handleSuccessfulSubmission(h, e, n, void 0);
    } catch (h) {
      const p = h instanceof Error ? h.message : "Unknown error",
        f = h instanceof Error ? h.stack : void 0;
      u ? this.composerDataService.updateComposerDataSetStore(e, _ => {
        _("createdFromBackgroundAgent", void 0), _("pendingBackgroundAgent", !1), _("status", "none");
      }) : this.composerDataService.updateComposerDataSetStore(e, _ => {
        _("pendingBackgroundAgent", !1), _("status", "none");
      });
      const g = d();
      this.setErrorDetails({
        title: "Failed to start Cloud Agent",
        message: p,
        stackTrace: f,
        extraButtons: g
      }), this._handleSuccessfulSubmission(void 0, e, n, void 0);
    }
  }
  _handleSuccessfulSubmission(t, e, n, i) {
    const r = t?.bcId;
    let s = [];
    if (t?.bcId && (!e.data.createdFromBackgroundAgent?.bcId || e.data.createdFromBackgroundAgent?.bcId === xPe)) {
      const a = Date.now();
      this.composerDataService.updateComposerDataSetStore(e, l => {
        l("createdFromBackgroundAgent", {
          ...e.data.createdFromBackgroundAgent,
          bcId: t.bcId
        }), l("createdAt", a), l("pendingBackgroundAgent", !1);
      });
    } else this.composerDataService.updateComposerDataSetStore(e, a => {
      a("pendingBackgroundAgent", !1);
    });
    if (t?.allBcIds && t.allBcIds.length > 1) {
      const a = this.composerDataService.getHandleIfLoaded(this.composerId),
        l = (a ? this.composerDataService.getComposerData(a)?.subComposerIds : void 0) ?? [];
      for (let c = 0; c < l.length; c++) {
        const u = l[c],
          d = this.composerDataService.getHandleIfLoaded(u),
          h = d ? this.composerDataService.getComposerData(d)?.createdFromBackgroundAgent : void 0,
          p = h?.bcId,
          f = t.allBcIds[c + 1];
        if (f !== p && d) {
          this.structuredLogService.warn("background_composer", "Sub-composer bcId mismatch", {
            subComposerBcId: p,
            bcId: f
          });
          const g = Date.now();
          this.composerDataService.updateComposerDataSetStore(d, _ => {
            _("createdFromBackgroundAgent", {
              ...h,
              bcId: f
            }), _("createdAt", g);
          });
        }
        s.push({
          composerId: u,
          bcId: f
        });
      }
    }
    if (this.getErrorDetails() && (this.composerDataService.updateComposerDataSetStore(e, a => a("editingBubbleId", n)), this.composerViewsService.focusPrevBubble(this.composerId)), !i && r !== void 0 && (this.composerChatService.startBackgroundAgentAttachment({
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
  async makeSubComposersBeforeCreation(t, e, n, i, r) {
    const o = this.composerDataService.getHandleIfLoaded(n) ?? (await this.composerDataService.getComposerHandleById(n)),
      a = [];
    try {
      for (let l = 1; l < e.length; l++) {
        const c = e[l],
          u = r[l - 1];
        try {
          const d = {
              modelName: c.modelName ?? "default",
              maxMode: c.maxMode ?? !1
            },
            h = xi(),
            p = mbe(this.instantiationService, h),
            f = zIn(o?.data.gitWorktree, wF(d, h, "background")),
            g = t ? {
              ...t,
              bubbleId: xi(),
              serverBubbleId: void 0,
              modelInfo: {
                modelName: d.modelName
              }
            } : void 0;
          f.name = i, f.createdFromBackgroundAgent = {
            bcId: u,
            shouldStreamMessages: !0,
            importedWithSummary: !1,
            kickoffMessageId: g?.bubbleId
          }, f.isSpec = !1, f.isBestOfNSubcomposer = !0, f.capabilities = p, f.subagentInfo = {
            subagentType: Qse.SPEC,
            parentComposerId: n,
            conversationLengthAtSpawn: g ? 1 : 0,
            additionalData: {
              originalPlan: ""
            }
          };
          const _ = await this.composerDataService.appendSubComposer(f);
          g && _ && this.composerDataService.appendComposerBubbles(_, [g]), a.push({
            composerId: f.composerId,
            bcId: u
          });
        } catch (d) {
          this.structuredLogService.error("background_composer", "Failed to create sub-composer", d, {
            modelDetails: c,
            bcId: u
          });
        }
      }
    } finally {}
    return a;
  }
  async doBackgroundAgentGitReadinessCheck() {
    await this.backgroundComposerService.maybeShowBackgroundComposerDisclaimer();
    const t = this.remote(),
      e = await this.backgroundComposerService.isRepoReadyForBackgroundComposer({
        selectedRemote: t
      });
    if (e !== !0) {
      if (typeof e == "object" && e.status === "error") return (await this.prettyDialogService.openDialog({
        title: "Cloud Agents require a Git repo",
        message: [{
          message: "To use Cloud Agents, please open a Git repository in the workspace."
        }],
        primaryButton: {
          id: "open-settings",
          label: "Open Settings"
        }
      })) === "open-settings" && (await this.backgroundComposerService.openBackgroundComposerSettings()), !1;
      switch (e) {
        case "git-not-initialized":
          return this.prettyDialogService.openDialog({
            dialogIcon: yt.cloudTwo,
            title: "Git Not Initialized",
            message: "The cloud agent requires a Git repository. Please initialize Git in this repository.",
            primaryButton: {
              id: "ok",
              label: "OK"
            }
          }), !1;
        case "git-no-remote":
          return this.prettyDialogService.openDialog({
            dialogIcon: yt.cloudTwo,
            title: "No Git Remote",
            message: "The cloud agent requires the Git repository to be hosted on GitHub/GitLab. Please add a remote to your Git repository and try again.",
            primaryButton: {
              id: "ok",
              label: "OK"
            }
          }), !1;
        case "workspace-not-git-root":
          return this.prettyDialogService.openDialog({
            dialogIcon: yt.cloudTwo,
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