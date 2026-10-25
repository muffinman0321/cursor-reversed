var E2i,
  TX,
  Tle,
  Rie,
  DJ,
  EYt,
  tPn,
  I2i,
  nPn,
  iPn,
  IYt,
  Pie = L({
    "toolCallHumanReviewService.js"() {
      "use strict";

      E(), _i(), zo(), Lu(), Ve(), Sn(), ta(), Un(), kt(), Ss(), IM(), TYt(), g1(), Vg(), Hl(), AF(), C2(), LC(), BB(), Dqe(), cI(), E2i = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this.composerDataService = t, this.composerService = e, this.analyticsService = n, this._instantiationService = i, this.composerViewsService = r, this._composerLogService = s, this._reviewModelCache = new Map();
        }
        getReviewModelForLastBubbleUnderReview(t) {
          if (!CX(t, this.composerDataService)) return;
          let n;
          try {
            n = this.getLastBubbleWithReviewStatusFromLast2Bubbles(t);
          } catch {
            return;
          }
          return this.getReviewModelForBubbleWithReview(t, n);
        }
        getReviewModelForLastBubbleUnderReviewUntracked(t) {
          return ws(() => this.getReviewModelForLastBubbleUnderReview(t));
        }
        getReviewModelForBubbleWithReview(t, e) {
          if (e === void 0) return;
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e.bubbleId);
          if (i !== void 0) return i;
          if (e.bubbleTool === St.EDIT_FILE || e.bubbleTool === St.EDIT_FILE_V2) {
            if (!this.isToolformerCurrentlyWaitingForEditReview(t)) return;
            const r = new tPn(n, e.bubbleId, this.composerService);
            return this._reviewModelCache.set(e.bubbleId, r), r;
          }
          if (e.bubbleTool === St.RUN_TERMINAL_COMMAND_V2) {
            if (!this.isToolformerCurrentlyWaitingForTerminalReview(t)) return;
            const r = new I2i(n, e.bubbleId, this.composerService, this.analyticsService);
            return this._reviewModelCache.set(e.bubbleId, r), r;
          }
          if (e.bubbleTool === St.MCP || e.bubbleTool === St.READ_MCP_RESOURCE) {
            if (!this.isToolformerCurrentlyWaitingForMCPReview(t)) return;
            const r = new nPn(n, e.bubbleId);
            return this._reviewModelCache.set(e.bubbleId, r), r;
          }
          if (e.bubbleTool === St.WEB_FETCH) {
            if (!this.isToolformerCurrentlyWaitingForWebFetchReview(t)) return;
            const r = new iPn(n, e.bubbleId);
            return this._reviewModelCache.set(e.bubbleId, r), r;
          }
          if (e.bubbleTool === St.CREATE_PLAN) {
            const r = this._instantiationService.invokeFunction(l => l.get(z4)),
              o = n.getBubbleData(e.bubbleId)?.additionalData?.planUri;
            if (o) try {
              const l = Gae(o);
              if (!r.isPlanPendingByUri(l)) return;
            } catch {
              return;
            }
            const a = new IYt(n, e.bubbleId, this.composerDataService, t, r, this.composerViewsService, this._composerLogService);
            return this._reviewModelCache.set(e.bubbleId, a), a;
          }
        }
        getReviewModelForBubble(t, e) {
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e);
          if (i !== void 0) return i;
          const r = n.getBubbleData(e);
          if (r) {
            if (r.tool === St.EDIT_FILE || r.tool === St.EDIT_FILE_V2) {
              const s = new tPn(n, e, this.composerService);
              return this._reviewModelCache.set(e, s), s;
            }
            if (r.tool === St.RUN_TERMINAL_COMMAND_V2) {
              const s = new I2i(n, e, this.composerService, this.analyticsService);
              return this._reviewModelCache.set(e, s), s;
            }
            if (r.tool === St.MCP || r.tool === St.CALL_MCP_TOOL || r.tool === St.READ_MCP_RESOURCE) {
              const s = new nPn(n, e);
              return this._reviewModelCache.set(e, s), s;
            }
            if (r.tool === St.WEB_FETCH) {
              const s = new iPn(n, e);
              return this._reviewModelCache.set(e, s), s;
            }
            if (r.tool === St.CREATE_PLAN) {
              const s = this._instantiationService.invokeFunction(a => a.get(z4)),
                o = new IYt(n, e, this.composerDataService, t, s, this.composerViewsService, this._composerLogService);
              return this._reviewModelCache.set(e, o), o;
            }
          }
        }
        getEditReviewModelForBubble(t, e) {
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e);
          if (i !== void 0) return i;
          const r = n.getBubbleData(e);
          if (r && (r.tool === St.EDIT_FILE || r.tool === St.EDIT_FILE_V2)) {
            const s = new tPn(n, e, this.composerService);
            return this._reviewModelCache.set(e, s), s;
          }
        }
        getTerminalReviewModelForBubble(t, e) {
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e);
          if (i !== void 0) return i;
          const r = n.getBubbleData(e);
          if (r && r.tool === St.RUN_TERMINAL_COMMAND_V2) {
            const s = new I2i(n, e, this.composerService, this.analyticsService);
            return this._reviewModelCache.set(e, s), s;
          }
        }
        getMCPReviewModelForBubble(t, e) {
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e);
          if (i !== void 0 && i instanceof nPn) return i;
          const r = n.getBubbleData(e);
          if (r && (r.tool === St.MCP || r.tool === St.CALL_MCP_TOOL || r.tool === St.READ_MCP_RESOURCE)) {
            const s = new nPn(n, e);
            return this._reviewModelCache.set(e, s), s;
          }
        }
        getPlanReviewModelForBubble(t, e) {
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e);
          if (i !== void 0 && i instanceof IYt) return i;
          const r = n.getBubbleData(e);
          if (r && r.tool === St.CREATE_PLAN) {
            const s = this._instantiationService.invokeFunction(a => a.get(z4)),
              o = new IYt(n, e, this.composerDataService, t, s, this.composerViewsService, this._composerLogService);
            return this._reviewModelCache.set(e, o), o;
          }
        }
        getWebFetchReviewModelForBubble(t, e) {
          const n = CX(t, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(e);
          if (i !== void 0 && i instanceof iPn) return i;
          const r = n.getBubbleData(e);
          if (r && r.tool === St.WEB_FETCH) {
            const s = new iPn(n, e);
            return this._reviewModelCache.set(e, s), s;
          }
        }
        cleanUpReviewModels(t) {
          const e = this.composerDataService.getLoadedConversationById(t);
          for (const n of e) {
            const i = this._reviewModelCache.get(n.bubbleId);
            i && !(i instanceof IYt) && i.reset();
          }
          this._reviewModelCache.clear();
        }
        isToolformerCurrentlyWaitingForReview(t) {
          return this.isToolformerCurrentlyWaitingForEditReview(t);
        }
        isToolformerCurrentlyWaitingForEditReview(t) {
          const e = CX(t, this.composerDataService);
          return e ? e.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = e.getBubbleData(i);
            return r && (r.tool === St.EDIT_FILE || r.tool === St.EDIT_FILE_V2) && r?.additionalData?.reviewData?.status === fv.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForTerminalReview(t) {
          const e = CX(t, this.composerDataService);
          return e ? e.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = ws(() => e.getBubbleData(i));
            return r && r.tool === St.RUN_TERMINAL_COMMAND_V2 && r?.additionalData?.reviewData?.status === fv.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForMCPReview(t) {
          const e = CX(t, this.composerDataService);
          return e ? e.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = ws(() => e.getBubbleData(i));
            return r && (r.tool === St.MCP || r.tool === St.CALL_MCP_TOOL || r.tool === St.READ_MCP_RESOURCE) && r?.additionalData?.reviewData?.status === fv.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForPlanReview(t) {
          const e = CX(t, this.composerDataService);
          return e ? e.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = ws(() => e.getBubbleData(i));
            return r && r.tool === St.CREATE_PLAN && r?.additionalData?.reviewData?.status === fv.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForWebFetchReview(t) {
          const e = CX(t, this.composerDataService);
          return e ? e.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = ws(() => e.getBubbleData(i));
            return r && r.tool === St.WEB_FETCH && r?.additionalData?.reviewData?.status === fv.REQUESTED;
          }) : !1;
        }
        getLastBubbleWithReviewStatusFromLast2Bubbles(t) {
          const e = this.composerDataService.getComposerData(t),
            n = CX(t, this.composerDataService);
          if (e?.fullConversationHeadersOnly.length === 0) return;
          const i = ws(() => e?.fullConversationHeadersOnly.slice(-2).map(s => s.bubbleId));
          if (e === void 0 || n === void 0 || i === void 0) return;
          const r = s => {
            if (s.capabilityType !== n.type) return !1;
            const o = s.toolFormerData;
            if (!o || o.tool !== St.EDIT_FILE && o.tool !== St.EDIT_FILE_V2 && o.tool !== St.RUN_TERMINAL_COMMAND_V2 && o.tool !== St.MCP && o.tool !== St.CALL_MCP_TOOL && o.tool !== St.READ_MCP_RESOURCE && o.tool !== St.CREATE_PLAN && o.tool !== St.WEB_FETCH) return !1;
            const a = s?.toolFormerData?.additionalData?.reviewData;
            return !(!a || a.status !== fv.REQUESTED);
          };
          for (const s of i.slice().reverse()) {
            const o = e.conversationMap[s];
            if (o !== void 0 && r(o)) return {
              bubbleId: o.bubbleId,
              bubbleTool: o.toolFormerData.tool
            };
          }
        }
      }, E2i = Ae([F(0, no), F(1, ep), F(2, Zr), F(3, _n), F(4, Uy), F(5, ES)], E2i), TX = Qn("toolCallHumanReviewService"), Cn(TX, E2i, 1), Tle = (t => (t.ACCEPT = "accept", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t.SKIP = "skip", t.NONE = "none", t.ACCEPT_AND_ALLOW_FOLDER = "acceptAndAllowFolder", t))(Tle || {}), Rie = (t => (t.RUN = "run", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t.ALLOWLIST_COMMANDS = "allowlistCommands", t.SKIP = "skip", t.NONE = "none", t))(Rie || {}), DJ = (t => (t.RUN = "run", t.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", t.ALLOWLIST_TOOL = "allowlistTool", t.SKIP = "skip", t.NONE = "none", t))(DJ || {}), EYt = class {
        getIsShowingInput() {
          const t = this.getHumanReviewData();
          return t ? t.isShowingInput : !1;
        }
        setIsShowingInput(t) {
          this.updateReviewData({
            isShowingInput: t
          });
        }
        submitFeedbackText(t, e) {
          this.updateReviewData({
            status: fv.DONE,
            finalFeedbackText: t,
            finalFeedbackBubbleId: e
          });
        }
        closeInputBox() {
          this.updateReviewData({
            isShowingInput: !1
          });
        }
        getHighlightedOption() {
          const t = this.getHumanReviewData();
          if (t) return t.highlightedOption;
        }
        setHighlightedOption(t) {
          this.updateReviewData({
            highlightedOption: t
          });
        }
        selectHighlightedOption() {
          const t = this.getHighlightedOption();
          t !== void 0 && this.setSelectedOption(t);
        }
        setStatus(t) {
          this.updateReviewData({
            status: t
          });
        }
        getOrCreateInputBoxBubble(t) {
          const e = this.getHumanReviewData();
          if (!e) return;
          if (e.inputBoxBubbleId) return e.inputBoxBubbleId;
          const n = xi(),
            i = {
              ...Q_(),
              text: "",
              bubbleId: n,
              context: Ly(),
              isReviewEditsFollowup: !0
            };
          return t.setData("conversationMap", n, i), this.updateReviewData({
            inputBoxBubbleId: n
          }), n;
        }
        highlightOptionAbove() {
          const t = this.getHighlightedOption();
          if (t === void 0) return !1;
          const e = this.getCurrentlyDisplayedOptions(),
            n = e.indexOf(t),
            i = n === 0 ? e.length - 1 : n - 1;
          return this.setHighlightedOption(e[i]), !0;
        }
        highlightOptionBelow() {
          const t = this.getHighlightedOption();
          if (t === void 0) return !1;
          const e = this.getCurrentlyDisplayedOptions(),
            n = e.indexOf(t),
            i = n === e.length - 1 ? 0 : n + 1;
          return this.setHighlightedOption(e[i]), !0;
        }
        reset() {
          this.updateReviewData(this.getDefaultReviewData());
        }
        getKeyboardShortcut(t, e) {
          return e ? "\u23CE" : "";
        }
        handleComposerShortcut(t, e) {
          return !1;
        }
      }, tPn = class extends EYt {
        constructor(t, e, n) {
          super(), this.toolFormer = t, this.editFileBubbleId = e, this.composerService = n, this.bubbleId = e;
        }
        getHumanReviewData() {
          const t = this.toolFormer.getBubbleData(this.editFileBubbleId);
          if (!(!t || t.tool !== St.EDIT_FILE && t.tool !== St.EDIT_FILE_V2)) return t.additionalData?.reviewData;
        }
        updateReviewData(t) {
          const e = this.toolFormer.getBubbleData(this.editFileBubbleId);
          if (!e || e.tool !== St.EDIT_FILE && e.tool !== St.EDIT_FILE_V2) return;
          const n = e.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.editFileBubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...t
              }
            }
          });
        }
        setSelectedOption(t) {
          this.updateReviewData({
            selectedOption: t
          }), (t === OB.ACCEPT || t === OB.ACCEPT_AND_ALLOW_FOLDER || t === OB.SWITCH_TO_DEFAULT_AGENT_MODE || t === OB.SKIP) && this.setStatus(fv.DONE), t === OB.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setStatus(fv.DONE), this.setIsShowingInput(!0), this.composerService.cancelCurrentStep(this.toolFormer.composerId, {
            focusBottomInput: !0
          }));
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === fv.REQUESTED && this.setSelectedOption(OB.ACCEPT);
        }
        getSelectedOption() {
          const t = this.getHumanReviewData();
          return t ? t.selectedOption : OB.ACCEPT;
        }
        toggleRejectInputBox() {
          this.getIsShowingInput() ? this.closeInputBox() : this.setSelectedOption(OB.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY);
        }
        getCurrentlyDisplayedOptions() {
          return [OB.ACCEPT, OB.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY, OB.SWITCH_TO_DEFAULT_AGENT_MODE];
        }
        getDefaultReviewData() {
          return {
            status: fv.NONE,
            selectedOption: OB.ACCEPT,
            isShowingInput: !1,
            highlightedOption: void 0,
            firstTimeReviewMode: !1
          };
        }
        getIsFirstTimeReviewMode() {
          const t = this.getHumanReviewData();
          return t ? t.firstTimeReviewMode : !1;
        }
        setIsFirstTimeReviewMode(t) {
          this.updateReviewData({
            firstTimeReviewMode: t
          });
        }
        getHeaderText() {
          return "Keep this edit?";
        }
        getKind() {
          return hPe.EDIT;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, I2i = class extends EYt {
        constructor(t, e, n, i) {
          super(), this.toolFormer = t, this.terminalToolBubbleId = e, this.composerService = n, this.analyticsService = i, this.bubbleId = e;
        }
        getHumanReviewData() {
          const t = this.toolFormer.getBubbleData(this.terminalToolBubbleId);
          if (!(!t || t.tool !== St.RUN_TERMINAL_COMMAND_V2)) return t.additionalData?.reviewData;
        }
        updateReviewData(t) {
          const e = this.toolFormer.getBubbleData(this.terminalToolBubbleId);
          if (!e || e.tool !== St.RUN_TERMINAL_COMMAND_V2) return;
          const n = e.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.terminalToolBubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...t
              }
            }
          });
        }
        setAllowlistCandidates(t) {
          const {
              candidates: e,
              suggestedEntries: n
            } = t,
            i = oQa(e),
            {
              defaultSelectedOptionIds: r,
              hasClassifierSuggestions: s
            } = ewk(e, n);
          this.updateReviewData({
            candidatesForAllowlist: e,
            allowlistOptions: i.options,
            defaultAllowlistOptionIds: r,
            selectedAllowlistOptionIds: r,
            appliedAllowlistOptionIds: void 0,
            hasClassifierSuggestions: s
          });
        }
        getAllowlistOptions() {
          return this.getHumanReviewData()?.allowlistOptions ?? [];
        }
        getDefaultAllowlistOptionIds() {
          return this.getHumanReviewData()?.defaultAllowlistOptionIds ?? [];
        }
        getSelectedAllowlistOptionIds() {
          return this.getHumanReviewData()?.selectedAllowlistOptionIds ?? this.getDefaultAllowlistOptionIds();
        }
        setSelectedAllowlistOptionIds(t) {
          this.updateReviewData({
            selectedAllowlistOptionIds: [...new Set(t)]
          });
        }
        setAppliedAllowlistOptionIds(t) {
          this.updateReviewData({
            appliedAllowlistOptionIds: t ? [...new Set(t)] : void 0
          });
        }
        setSelectedOption(t) {
          const n = this.getHumanReviewData()?.approvalType,
            i = n && n !== _zt.NONE ? n : _zt.USER;
          this.updateReviewData({
            selectedOption: t,
            approvalType: i
          }), (t === EA.RUN || t === EA.ALLOWLIST_COMMANDS || t === EA.SKIP) && this.setStatus(fv.DONE), t === EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setStatus(fv.DONE), this.setIsShowingInput(!1), this.composerService.cancelCurrentStep(this.toolFormer.composerId, {
            focusBottomInput: !0
          }), this.analyticsService.trackEvent("composer.cancel_chat", {
            composerId: this.toolFormer.composerId,
            source: "composer_cancel_button"
          }));
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === fv.REQUESTED && this.setSelectedOption(EA.RUN);
        }
        getSelectedOption() {
          const t = this.getHumanReviewData();
          return t ? t.selectedOption : EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY;
        }
        toggleRejectInputBox() {
          this.setSelectedOption(EA.SKIP);
        }
        getCurrentlyDisplayedOptions() {
          const t = this.getHumanReviewData();
          return (t?.allowlistOptions?.length ?? 0) > 0 || (t?.candidatesForAllowlist?.length ?? 0) > 0 ? [EA.RUN, EA.SKIP, EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY, EA.ALLOWLIST_COMMANDS] : [EA.RUN, EA.SKIP, EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY];
        }
        getDefaultReviewData() {
          return {
            status: fv.NONE,
            selectedOption: EA.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
            isShowingInput: !1,
            highlightedOption: void 0,
            candidatesForAllowlist: [],
            allowlistOptions: [],
            defaultAllowlistOptionIds: [],
            selectedAllowlistOptionIds: []
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        getHeaderText() {
          const t = this.getHumanReviewData();
          if (t?.isRetry === !0) return "Rerun command?";
          const e = t?.allowlistOptions?.length ? t.allowlistOptions : oQa(t?.candidatesForAllowlist ?? []).options,
            n = [...new Set(e.map(i => i.commandName))];
          return n.length === 1 ? `Run ${n[0]} command?` : n.length > 1 ? `Run ${n.length} commands?` : "Run command?";
        }
        getKind() {
          return hPe.TERMINAL;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, nPn = class extends EYt {
        constructor(t, e) {
          super(), this.toolFormer = t, this.bubbleId = e;
        }
        getHumanReviewData() {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if (!(!t || t.tool !== St.MCP && t.tool !== St.CALL_MCP_TOOL && t.tool !== St.READ_MCP_RESOURCE)) return t.additionalData?.reviewData;
        }
        updateReviewData(t) {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if (!e || e.tool !== St.MCP && e.tool !== St.CALL_MCP_TOOL && e.tool !== St.READ_MCP_RESOURCE) return;
          const n = e.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.bubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...t
              }
            }
          });
        }
        setSelectedOption(t) {
          this.updateReviewData({
            selectedOption: t
          }), (t === xO.RUN || t === xO.ALLOWLIST_TOOL || t === xO.SKIP) && this.setStatus(fv.DONE), t === xO.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setStatus(fv.DONE), this.setIsShowingInput(!1));
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === fv.REQUESTED && this.setSelectedOption(xO.RUN);
        }
        getSelectedOption() {
          return this.getHumanReviewData()?.selectedOption ?? xO.RUN;
        }
        getCurrentlyDisplayedOptions() {
          const t = [xO.RUN, xO.SKIP, xO.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY],
            n = (this.getHumanReviewData()?.candidatesForAllowlist?.length ?? 0) > 0,
            i = this.toolFormer.getBubbleData(this.bubbleId);
          if (n && (i?.tool === St.MCP || i?.tool === St.CALL_MCP_TOOL) && i.params) {
            let r;
            i.tool === St.MCP ? r = i.params.tools?.[0]?.name : r = i.params.toolName, r && t.push(xO.ALLOWLIST_TOOL);
          }
          return t;
        }
        getDefaultReviewData() {
          return {
            status: fv.NONE,
            selectedOption: xO.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
            isShowingInput: !1,
            highlightedOption: void 0
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        toggleRejectInputBox() {
          this.getIsShowingInput() ? this.closeInputBox() : this.setSelectedOption(xO.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY);
        }
        getHeaderText() {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if ((t?.tool === St.MCP || t?.tool === St.CALL_MCP_TOOL || t?.tool === St.READ_MCP_RESOURCE) && t.params) {
            let e, n;
            if (t.tool === St.MCP ? (e = t.params.tools?.[0]?.name, n = t.params.tools?.[0]?.serverName) : t.tool === St.CALL_MCP_TOOL ? (e = t.params.toolName, n = t.params.server) : (e = "FetchMcpResource", n = t.params.server), e) {
              const i = n ? ` on ${n}` : "";
              return `Run ${e}${i}?`;
            }
          }
          return "Run MCP tool?";
        }
        getKind() {
          return hPe.MCP;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, iPn = class extends EYt {
        constructor(t, e) {
          super(), this.toolFormer = t, this.bubbleId = e;
        }
        getHumanReviewData() {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if (!(!t || t.tool !== St.WEB_FETCH)) return t.additionalData?.reviewData;
        }
        updateReviewData(t) {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if (!e || e.tool !== St.WEB_FETCH) return;
          const n = e.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.bubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...t
              }
            }
          });
        }
        setSelectedOption(t) {
          this.updateReviewData({
            selectedOption: t
          }), (t === dJ.RUN || t === dJ.ALLOWLIST_DOMAIN || t === dJ.SKIP) && this.setStatus(fv.DONE);
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === fv.REQUESTED && this.setSelectedOption(dJ.RUN);
        }
        getSelectedOption() {
          return this.getHumanReviewData()?.selectedOption ?? dJ.RUN;
        }
        getCurrentlyDisplayedOptions() {
          return [dJ.RUN, dJ.SKIP, dJ.ALLOWLIST_DOMAIN];
        }
        getDefaultReviewData() {
          return {
            status: fv.NONE,
            selectedOption: dJ.RUN,
            isShowingInput: !1,
            highlightedOption: void 0
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        toggleRejectInputBox() {
          this.setSelectedOption(dJ.SKIP);
        }
        getHeaderText() {
          return "Fetch URL?";
        }
        getKind() {
          return hPe.WEB_FETCH;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, IYt = class extends EYt {
        constructor(t, e, n, i, r, s, o) {
          super(), this.toolFormer = t, this.bubbleId = e, this.composerDataService = n, this.composerPlanService = r, this.composerViewsService = s, this._composerLogService = o, this.composerId = i.data.composerId;
        }
        getFreshHandle() {
          return this.composerDataService.getHandleIfLoaded(this.composerId);
        }
        getHumanReviewData() {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if (!(!t || t.tool !== St.CREATE_PLAN)) return t.additionalData?.reviewData;
        }
        updateReviewData(t) {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if (!e || e.tool !== St.CREATE_PLAN) return;
          const n = e.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.bubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...t
              }
            }
          });
        }
        setSelectedOption(t, e) {
          this.updateReviewData({
            selectedOption: t
          });
          const n = this.getFreshHandle();
          if (t === aie.APPROVE) {
            if (!n) {
              this._composerLogService.warn("[PlanReviewModel] Cannot approve plan: composer handle not available for", this.composerId);
              return;
            }
            const r = this.toolFormer.getBubbleData(this.bubbleId)?.additionalData?.planUri;
            if (!r) {
              this._composerLogService.warn("[PlanReviewModel] No plan URI in bubble data for", this.bubbleId);
              return;
            }
            const s = st.parse(r);
            this.setStatus(fv.DONE), this.composerPlanService.acceptPlan(n, s, this.bubbleId, "manual", {
              unifiedMode: e
            });
          }
          if (t === aie.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setIsShowingInput(!0), this.composerViewsService.focus(this.composerId, !0)), t === aie.EDIT) {
            this.setStatus(fv.DONE);
            const i = this.toolFormer.getBubbleData(this.bubbleId);
            if (i?.tool === St.CREATE_PLAN) {
              const r = i.additionalData?.planUri;
              if (r) {
                const s = Gae(r);
                this.composerPlanService.openPlanInEditor(s, {
                  stealFocus: !0,
                  composerId: this.composerId
                });
              }
            }
          }
        }
        completeWithRunAction() {
          const t = this.getHumanReviewData();
          t?.status === fv.REQUESTED && this.setSelectedOption(aie.APPROVE, t.preferredUnifiedMode);
        }
        getSelectedOption() {
          return this.getHumanReviewData()?.selectedOption ?? aie.NONE;
        }
        getCurrentlyDisplayedOptions() {
          return [aie.APPROVE, aie.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY, aie.EDIT];
        }
        getDefaultReviewData() {
          return {
            status: fv.NONE,
            selectedOption: aie.NONE,
            isShowingInput: !1,
            highlightedOption: void 0
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        toggleRejectInputBox() {
          this.getIsShowingInput() && (this.closeInputBox(), this.setSelectedOption(aie.NONE));
        }
        getHeaderText() {
          return "Approve this plan?";
        }
        getKind() {
          return hPe.PLAN;
        }
        isExecutionBlocking() {
          return !1;
        }
        getKeyboardShortcut(t, e) {
          switch (t) {
            case aie.APPROVE:
              return gbe("\u23CE");
            case aie.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY:
              return "Esc";
            default:
              return e ? gbe("\u23CE") : "";
          }
        }
      };
    }
  }),
  aTe,
  fFf,
  mMe = L({
    "jsonEditing.js"() {
      "use strict";

      E(), kt(), aTe = Qn("jsonEditingService"), fFf = class extends Error {
        constructor(t, e) {
          super(t), this.code = e;
        }
      };
    }
  });
function I1l(t) {
  return t.path.replace(/\\/g, "/").endsWith(bFf);
}
function lc0(t, e, n) {
  const i = [t];
  if (!n.isEqual(t, e)) {
    if (!n.isEqualOrParent(e, t)) return [n.joinPath(e, ".cursor", "permissions.json")];
    const o = n.relativePath(t, e);
    if (o !== void 0 && o.length > 0) {
      let a = t;
      for (const l of o.split("/").filter(Boolean)) a = n.joinPath(a, l), i.push(a);
    }
  }
  const r = new Set(),
    s = [];
  for (const o of i) {
    const a = n.joinPath(o, ".cursor", "permissions.json"),
      l = n.getComparisonKey(a);
    r.has(l) || (r.add(l), s.push(a));
  }
  return s;
}
function cc0(t, e) {
  const n = [];
  for (const i of t) {
    const r = lc0(i.projectRootUri, i.workspaceFolderUri, e);
    r.length > 0 && n.push(r);
  }
  return n;
}
function uc0(t) {
  for (const e of t.rawAdded) if (I1l(e)) return !0;
  for (const e of t.rawUpdated) if (I1l(e)) return !0;
  for (const e of t.rawDeleted) if (I1l(e)) return !0;
  return !1;
}
function gFf(t) {
  if (Array.isArray(t)) return t.filter(e => typeof e == "string");
}
function vFf(t) {
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const e = t;
  return {
    allowInstructions: gFf(e.allow_instructions),
    blockInstructions: gFf(e.block_instructions)
  };
}
function dc0(t) {
  let e;
  try {
    e = sIt(t);
  } catch {
    return;
  }
  if (e === null || typeof e != "object" || Array.isArray(e)) return;
  const n = e,
    i = n.autoReview ?? n.autoRun;
  return {
    autoRun: vFf(i)
  };
}
function hc0(t, e) {
  return {
    allowInstructions: e.autoRun?.allowInstructions !== void 0 ? e.autoRun.allowInstructions : t.allowInstructions,
    blockInstructions: e.autoRun?.blockInstructions !== void 0 ? e.autoRun.blockInstructions : t.blockInstructions
  };
}
function _Ff(t, e) {
  const n = new Set(t);
  for (const i of e) n.has(i) || (n.add(i), t.push(i));
}
function pc0(t) {
  return t.reduce((e, n) => hc0(e, n), {
    allowInstructions: [],
    blockInstructions: []
  });
}
function mc0(t) {
  const e = {
    allowInstructions: [],
    blockInstructions: []
  };
  for (const n of t) {
    const i = pc0(n);
    _Ff(e.allowInstructions, i.allowInstructions), _Ff(e.blockInstructions, i.blockInstructions);
  }
  return e;
}
var bFf,
  fc0 = L({
    "projectPermissionsFileUtils.js"() {
      "use strict";

      E(), gYt(), bFf = "/.cursor/permissions.json";
    }
  });
function yFf(t) {
  return t.split(/[/\\]/).filter(e => e !== "" && e !== ".");
}
function gc0(t) {
  const e = t.trim();
  return e.startsWith("\\\\") || e.startsWith("//");
}
function vc0(t) {
  return t.scheme === Mt.file && t.authority.length > 0;
}
function _c0(t) {
  const e = t.trim();
  return wFf.test(e) && !A1l.test(e);
}
function bc0(t) {
  const e = t.trim();
  return A1l.test(e) && !R1l.test(e);
}
function yc0(t) {
  return t.split(/[/\\]/).some(e => e === "..");
}
function Sc0(t) {
  return kFf.test(t);
}
function kc0(t) {
  return t.startsWith("\\") && !t.startsWith("\\\\");
}
function wc0(t) {
  return t.startsWith("~/") || t.startsWith("~\\");
}
function x1l(t) {
  return t.scheme === Mt.file;
}
function SFf(t, e) {
  const n = st.file(e).path;
  return t.with({
    path: n
  });
}
function Cc0(t, e, n) {
  const i = e.trim();
  if (i === "" || i === "~" || gc0(i) || _c0(i) || bc0(i) || yc0(i)) return;
  if (R1l.test(i)) {
    const s = st.parse(i);
    return s.scheme !== Mt.file || vc0(s) ? void 0 : x1l(t) ? s : t.with({
      path: s.path
    });
  }
  if (Sc0(i) || La && kc0(i)) return x1l(t) ? st.file(i) : SFf(t, i);
  if (wc0(i)) {
    const s = yFf(i.slice(2));
    return s.length === 0 ? void 0 : n.joinPath(t, ...s);
  }
  if (i.startsWith("/")) return t.with({
    path: i
  });
  const r = yFf(i);
  if (r.length !== 0) return n.joinPath(t, ...r);
}
var A1l,
  R1l,
  kFf,
  wFf,
  Tc0 = L({
    "permissionsFilePathUtils.js"() {
      "use strict";

      E(), Yi(), Ri(), Sn(), A1l = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, R1l = /^file:\/\//i, kFf = /^[a-zA-Z]:[/\\]/, wFf = /^file:/i;
    }
  });
function Ec0(t) {
  if (Array.isArray(t)) return t.filter(e => typeof e == "string");
}
function Ic0(t) {
  if (t === "system" || t === "workspace") return t;
}
function xc0(t) {
  let e;
  try {
    e = sIt(t);
  } catch {
    return;
  }
  if (e === null || typeof e != "object" || Array.isArray(e)) return;
  const n = e;
  return {
    readBoundary: Ic0(n.readBoundary),
    additionalReadPaths: Ec0(n.additionalReadPaths)
  };
}
var Ac0 = L({
  "sandboxReadAccessFile.js"() {
    "use strict";

    E(), gYt();
  }
});
function Rc0(t) {
  return t === "allowlist" || t === "unrestricted" || t === "manual" ? t : void 0;
}
function Pc0(t) {
  const e = t.autoReview ?? t.autoRun;
  return {
    mcpAllowlist: Array.isArray(t.mcpAllowlist) ? t.mcpAllowlist.filter(n => typeof n == "string") : void 0,
    terminalAllowlist: Array.isArray(t.terminalAllowlist) ? t.terminalAllowlist.filter(n => typeof n == "string") : void 0,
    approvalMode: Rc0(t.approvalMode),
    autoRun: vFf(e)
  };
}