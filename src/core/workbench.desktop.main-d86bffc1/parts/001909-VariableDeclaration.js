var A4n,
  yz,
  zZ,
  Sz,
  nj,
  PTt,
  XKt,
  R4n,
  ZKt,
  QKt,
  LTt,
  one = W({
    "toolCallHumanReviewService.js"() {
      "use strict";

      I(), ti(), Il(), uu(), we(), Qt(), eo(), Mn(), nt(), ea(), lL(), x4n(), Ty(), If(), rl(), ZG(), WI(), CC(), wF(), n7e(), c0(), A4n = class extends Ee {
        constructor(e, t, n, i, r, s) {
          super(), this.composerDataService = e, this.composerService = t, this.analyticsService = n, this._instantiationService = i, this.composerViewsService = r, this._composerLogService = s, this._reviewModelCache = new Map();
        }
        getReviewModelForLastBubbleUnderReview(e) {
          if (!vH(e, this.composerDataService)) return;
          let n;
          try {
            n = this.getLastBubbleWithReviewStatusFromLast2Bubbles(e);
          } catch {
            return;
          }
          return this.getReviewModelForBubbleWithReview(e, n);
        }
        getReviewModelForLastBubbleUnderReviewUntracked(e) {
          return yr(() => this.getReviewModelForLastBubbleUnderReview(e));
        }
        getReviewModelForBubbleWithReview(e, t) {
          if (t === void 0) return;
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t.bubbleId);
          if (i !== void 0) return i;
          if (t.bubbleTool === ct.EDIT_FILE || t.bubbleTool === ct.EDIT_FILE_V2) {
            if (!this.isToolformerCurrentlyWaitingForEditReview(e)) return;
            const r = new XKt(n, t.bubbleId, this.composerService);
            return this._reviewModelCache.set(t.bubbleId, r), r;
          }
          if (t.bubbleTool === ct.RUN_TERMINAL_COMMAND_V2) {
            if (!this.isToolformerCurrentlyWaitingForTerminalReview(e)) return;
            const r = new R4n(n, t.bubbleId, this.composerService, this.analyticsService);
            return this._reviewModelCache.set(t.bubbleId, r), r;
          }
          if (t.bubbleTool === ct.MCP || t.bubbleTool === ct.READ_MCP_RESOURCE) {
            if (!this.isToolformerCurrentlyWaitingForMCPReview(e)) return;
            const r = new ZKt(n, t.bubbleId);
            return this._reviewModelCache.set(t.bubbleId, r), r;
          }
          if (t.bubbleTool === ct.WEB_FETCH) {
            if (!this.isToolformerCurrentlyWaitingForWebFetchReview(e)) return;
            const r = new QKt(n, t.bubbleId);
            return this._reviewModelCache.set(t.bubbleId, r), r;
          }
          if (t.bubbleTool === ct.CREATE_PLAN) {
            const r = this._instantiationService.invokeFunction(c => c.get(gz)),
              o = n.getBubbleData(t.bubbleId)?.additionalData?.planUri;
            if (o) try {
              const c = gZ(o);
              if (!r.isPlanPendingByUri(c)) return;
            } catch {
              return;
            }
            const a = new LTt(n, t.bubbleId, this.composerDataService, e, r, this.composerViewsService, this._composerLogService);
            return this._reviewModelCache.set(t.bubbleId, a), a;
          }
        }
        getReviewModelForBubble(e, t) {
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t);
          if (i !== void 0) return i;
          const r = n.getBubbleData(t);
          if (r) {
            if (r.tool === ct.EDIT_FILE || r.tool === ct.EDIT_FILE_V2) {
              const s = new XKt(n, t, this.composerService);
              return this._reviewModelCache.set(t, s), s;
            }
            if (r.tool === ct.RUN_TERMINAL_COMMAND_V2) {
              const s = new R4n(n, t, this.composerService, this.analyticsService);
              return this._reviewModelCache.set(t, s), s;
            }
            if (r.tool === ct.MCP || r.tool === ct.CALL_MCP_TOOL || r.tool === ct.READ_MCP_RESOURCE) {
              const s = new ZKt(n, t);
              return this._reviewModelCache.set(t, s), s;
            }
            if (r.tool === ct.WEB_FETCH) {
              const s = new QKt(n, t);
              return this._reviewModelCache.set(t, s), s;
            }
            if (r.tool === ct.CREATE_PLAN) {
              const s = this._instantiationService.invokeFunction(a => a.get(gz)),
                o = new LTt(n, t, this.composerDataService, e, s, this.composerViewsService, this._composerLogService);
              return this._reviewModelCache.set(t, o), o;
            }
          }
        }
        getEditReviewModelForBubble(e, t) {
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t);
          if (i !== void 0) return i;
          const r = n.getBubbleData(t);
          if (r && (r.tool === ct.EDIT_FILE || r.tool === ct.EDIT_FILE_V2)) {
            const s = new XKt(n, t, this.composerService);
            return this._reviewModelCache.set(t, s), s;
          }
        }
        getTerminalReviewModelForBubble(e, t) {
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t);
          if (i !== void 0) return i;
          const r = n.getBubbleData(t);
          if (r && r.tool === ct.RUN_TERMINAL_COMMAND_V2) {
            const s = new R4n(n, t, this.composerService, this.analyticsService);
            return this._reviewModelCache.set(t, s), s;
          }
        }
        getMCPReviewModelForBubble(e, t) {
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t);
          if (i !== void 0 && i instanceof ZKt) return i;
          const r = n.getBubbleData(t);
          if (r && (r.tool === ct.MCP || r.tool === ct.CALL_MCP_TOOL || r.tool === ct.READ_MCP_RESOURCE)) {
            const s = new ZKt(n, t);
            return this._reviewModelCache.set(t, s), s;
          }
        }
        getPlanReviewModelForBubble(e, t) {
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t);
          if (i !== void 0 && i instanceof LTt) return i;
          const r = n.getBubbleData(t);
          if (r && r.tool === ct.CREATE_PLAN) {
            const s = this._instantiationService.invokeFunction(a => a.get(gz)),
              o = new LTt(n, t, this.composerDataService, e, s, this.composerViewsService, this._composerLogService);
            return this._reviewModelCache.set(t, o), o;
          }
        }
        getWebFetchReviewModelForBubble(e, t) {
          const n = vH(e, this.composerDataService);
          if (!n) return;
          const i = this._reviewModelCache.get(t);
          if (i !== void 0 && i instanceof QKt) return i;
          const r = n.getBubbleData(t);
          if (r && r.tool === ct.WEB_FETCH) {
            const s = new QKt(n, t);
            return this._reviewModelCache.set(t, s), s;
          }
        }
        cleanUpReviewModels(e) {
          const t = this.composerDataService.getLoadedConversationById(e);
          for (const n of t) {
            const i = this._reviewModelCache.get(n.bubbleId);
            i && !(i instanceof LTt) && i.reset();
          }
          this._reviewModelCache.clear();
        }
        isToolformerCurrentlyWaitingForReview(e) {
          return this.isToolformerCurrentlyWaitingForEditReview(e);
        }
        isToolformerCurrentlyWaitingForEditReview(e) {
          const t = vH(e, this.composerDataService);
          return t ? t.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = t.getBubbleData(i);
            return r && (r.tool === ct.EDIT_FILE || r.tool === ct.EDIT_FILE_V2) && r?.additionalData?.reviewData?.status === pg.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForTerminalReview(e) {
          const t = vH(e, this.composerDataService);
          return t ? t.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = yr(() => t.getBubbleData(i));
            return r && r.tool === ct.RUN_TERMINAL_COMMAND_V2 && r?.additionalData?.reviewData?.status === pg.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForMCPReview(e) {
          const t = vH(e, this.composerDataService);
          return t ? t.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = yr(() => t.getBubbleData(i));
            return r && (r.tool === ct.MCP || r.tool === ct.CALL_MCP_TOOL || r.tool === ct.READ_MCP_RESOURCE) && r?.additionalData?.reviewData?.status === pg.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForPlanReview(e) {
          const t = vH(e, this.composerDataService);
          return t ? t.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = yr(() => t.getBubbleData(i));
            return r && r.tool === ct.CREATE_PLAN && r?.additionalData?.reviewData?.status === pg.REQUESTED;
          }) : !1;
        }
        isToolformerCurrentlyWaitingForWebFetchReview(e) {
          const t = vH(e, this.composerDataService);
          return t ? t.pendingDecisions().userInteractionBubbleIds.some(i => {
            const r = yr(() => t.getBubbleData(i));
            return r && r.tool === ct.WEB_FETCH && r?.additionalData?.reviewData?.status === pg.REQUESTED;
          }) : !1;
        }
        getLastBubbleWithReviewStatusFromLast2Bubbles(e) {
          const t = this.composerDataService.getComposerData(e),
            n = vH(e, this.composerDataService);
          if (t?.fullConversationHeadersOnly.length === 0) return;
          const i = yr(() => t?.fullConversationHeadersOnly.slice(-2).map(s => s.bubbleId));
          if (t === void 0 || n === void 0 || i === void 0) return;
          const r = s => {
            if (s.capabilityType !== n.type) return !1;
            const o = s.toolFormerData;
            if (!o || o.tool !== ct.EDIT_FILE && o.tool !== ct.EDIT_FILE_V2 && o.tool !== ct.RUN_TERMINAL_COMMAND_V2 && o.tool !== ct.MCP && o.tool !== ct.CALL_MCP_TOOL && o.tool !== ct.READ_MCP_RESOURCE && o.tool !== ct.CREATE_PLAN && o.tool !== ct.WEB_FETCH) return !1;
            const a = s?.toolFormerData?.additionalData?.reviewData;
            return !(!a || a.status !== pg.REQUESTED);
          };
          for (const s of i.slice().reverse()) {
            const o = t.conversationMap[s];
            if (o !== void 0 && r(o)) return {
              bubbleId: o.bubbleId,
              bubbleTool: o.toolFormerData.tool
            };
          }
        }
      }, A4n = re([C(0, Qs), C(1, Hh), C(2, Yo), C(3, wt), C(4, v_), C(5, gb)], A4n), yz = vn("toolCallHumanReviewService"), un(yz, A4n, 1), zZ = (e => (e.ACCEPT = "accept", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e.SKIP = "skip", e.NONE = "none", e.ACCEPT_AND_ALLOW_FOLDER = "acceptAndAllowFolder", e))(zZ || {}), Sz = (e => (e.RUN = "run", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e.ALLOWLIST_COMMANDS = "allowlistCommands", e.SKIP = "skip", e.NONE = "none", e))(Sz || {}), nj = (e => (e.RUN = "run", e.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY = "rejectAndTellWhatToDoDifferently", e.ALLOWLIST_TOOL = "allowlistTool", e.SKIP = "skip", e.NONE = "none", e))(nj || {}), PTt = class {
        getIsShowingInput() {
          const e = this.getHumanReviewData();
          return e ? e.isShowingInput : !1;
        }
        setIsShowingInput(e) {
          this.updateReviewData({
            isShowingInput: e
          });
        }
        submitFeedbackText(e, t) {
          this.updateReviewData({
            status: pg.DONE,
            finalFeedbackText: e,
            finalFeedbackBubbleId: t
          });
        }
        closeInputBox() {
          this.updateReviewData({
            isShowingInput: !1
          });
        }
        getHighlightedOption() {
          const e = this.getHumanReviewData();
          if (e) return e.highlightedOption;
        }
        setHighlightedOption(e) {
          this.updateReviewData({
            highlightedOption: e
          });
        }
        selectHighlightedOption() {
          const e = this.getHighlightedOption();
          e !== void 0 && this.setSelectedOption(e);
        }
        setStatus(e) {
          this.updateReviewData({
            status: e
          });
        }
        getOrCreateInputBoxBubble(e) {
          const t = this.getHumanReviewData();
          if (!t) return;
          if (t.inputBoxBubbleId) return t.inputBoxBubbleId;
          const n = zn(),
            i = {
              ...Ef(),
              text: "",
              bubbleId: n,
              context: zS(),
              isReviewEditsFollowup: !0
            };
          return e.setData("conversationMap", n, i), this.updateReviewData({
            inputBoxBubbleId: n
          }), n;
        }
        highlightOptionAbove() {
          const e = this.getHighlightedOption();
          if (e === void 0) return !1;
          const t = this.getCurrentlyDisplayedOptions(),
            n = t.indexOf(e),
            i = n === 0 ? t.length - 1 : n - 1;
          return this.setHighlightedOption(t[i]), !0;
        }
        highlightOptionBelow() {
          const e = this.getHighlightedOption();
          if (e === void 0) return !1;
          const t = this.getCurrentlyDisplayedOptions(),
            n = t.indexOf(e),
            i = n === t.length - 1 ? 0 : n + 1;
          return this.setHighlightedOption(t[i]), !0;
        }
        reset() {
          this.updateReviewData(this.getDefaultReviewData());
        }
        getKeyboardShortcut(e, t) {
          return t ? "\u23CE" : "";
        }
        handleComposerShortcut(e, t) {
          return !1;
        }
      }, XKt = class extends PTt {
        constructor(e, t, n) {
          super(), this.toolFormer = e, this.editFileBubbleId = t, this.composerService = n, this.bubbleId = t;
        }
        getHumanReviewData() {
          const e = this.toolFormer.getBubbleData(this.editFileBubbleId);
          if (!(!e || e.tool !== ct.EDIT_FILE && e.tool !== ct.EDIT_FILE_V2)) return e.additionalData?.reviewData;
        }
        updateReviewData(e) {
          const t = this.toolFormer.getBubbleData(this.editFileBubbleId);
          if (!t || t.tool !== ct.EDIT_FILE && t.tool !== ct.EDIT_FILE_V2) return;
          const n = t.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.editFileBubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...e
              }
            }
          });
        }
        setSelectedOption(e) {
          this.updateReviewData({
            selectedOption: e
          }), (e === kF.ACCEPT || e === kF.ACCEPT_AND_ALLOW_FOLDER || e === kF.SWITCH_TO_DEFAULT_AGENT_MODE || e === kF.SKIP) && this.setStatus(pg.DONE), e === kF.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setStatus(pg.DONE), this.setIsShowingInput(!0), this.composerService.cancelCurrentStep(this.toolFormer.composerId, {
            focusBottomInput: !0
          }));
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === pg.REQUESTED && this.setSelectedOption(kF.ACCEPT);
        }
        getSelectedOption() {
          const e = this.getHumanReviewData();
          return e ? e.selectedOption : kF.ACCEPT;
        }
        toggleRejectInputBox() {
          this.getIsShowingInput() ? this.closeInputBox() : this.setSelectedOption(kF.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY);
        }
        getCurrentlyDisplayedOptions() {
          return [kF.ACCEPT, kF.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY, kF.SWITCH_TO_DEFAULT_AGENT_MODE];
        }
        getDefaultReviewData() {
          return {
            status: pg.NONE,
            selectedOption: kF.ACCEPT,
            isShowingInput: !1,
            highlightedOption: void 0,
            firstTimeReviewMode: !1
          };
        }
        getIsFirstTimeReviewMode() {
          const e = this.getHumanReviewData();
          return e ? e.firstTimeReviewMode : !1;
        }
        setIsFirstTimeReviewMode(e) {
          this.updateReviewData({
            firstTimeReviewMode: e
          });
        }
        getHeaderText() {
          return "Keep this edit?";
        }
        getKind() {
          return Sbe.EDIT;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, R4n = class extends PTt {
        constructor(e, t, n, i) {
          super(), this.toolFormer = e, this.terminalToolBubbleId = t, this.composerService = n, this.analyticsService = i, this.bubbleId = t;
        }
        getHumanReviewData() {
          const e = this.toolFormer.getBubbleData(this.terminalToolBubbleId);
          if (!(!e || e.tool !== ct.RUN_TERMINAL_COMMAND_V2)) return e.additionalData?.reviewData;
        }
        updateReviewData(e) {
          const t = this.toolFormer.getBubbleData(this.terminalToolBubbleId);
          if (!t || t.tool !== ct.RUN_TERMINAL_COMMAND_V2) return;
          const n = t.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.terminalToolBubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...e
              }
            }
          });
        }
        setAllowlistCandidates(e) {
          const {
              candidates: t,
              suggestedEntries: n
            } = e,
            i = imo(t),
            {
              defaultSelectedOptionIds: r,
              hasClassifierSuggestions: s
            } = YVv(t, n);
          this.updateReviewData({
            candidatesForAllowlist: t,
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
        setSelectedAllowlistOptionIds(e) {
          this.updateReviewData({
            selectedAllowlistOptionIds: [...new Set(e)]
          });
        }
        setAppliedAllowlistOptionIds(e) {
          this.updateReviewData({
            appliedAllowlistOptionIds: e ? [...new Set(e)] : void 0
          });
        }
        setSelectedOption(e) {
          const n = this.getHumanReviewData()?.approvalType,
            i = n && n !== OCt.NONE ? n : OCt.USER;
          this.updateReviewData({
            selectedOption: e,
            approvalType: i
          }), (e === cT.RUN || e === cT.ALLOWLIST_COMMANDS || e === cT.SKIP) && this.setStatus(pg.DONE), e === cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setStatus(pg.DONE), this.setIsShowingInput(!1), this.composerService.cancelCurrentStep(this.toolFormer.composerId, {
            focusBottomInput: !0
          }), this.analyticsService.trackEvent("composer.cancel_chat", {
            composerId: this.toolFormer.composerId,
            source: "composer_cancel_button"
          }));
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === pg.REQUESTED && this.setSelectedOption(cT.RUN);
        }
        getSelectedOption() {
          const e = this.getHumanReviewData();
          return e ? e.selectedOption : cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY;
        }
        toggleRejectInputBox() {
          this.setSelectedOption(cT.SKIP);
        }
        getCurrentlyDisplayedOptions() {
          const e = this.getHumanReviewData();
          return (e?.allowlistOptions?.length ?? 0) > 0 || (e?.candidatesForAllowlist?.length ?? 0) > 0 ? [cT.RUN, cT.SKIP, cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY, cT.ALLOWLIST_COMMANDS] : [cT.RUN, cT.SKIP, cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY];
        }
        getDefaultReviewData() {
          return {
            status: pg.NONE,
            selectedOption: cT.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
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
          const e = this.getHumanReviewData();
          if (e?.isRetry === !0) return "Rerun command?";
          const t = e?.allowlistOptions?.length ? e.allowlistOptions : imo(e?.candidatesForAllowlist ?? []).options,
            n = [...new Set(t.map(i => i.commandName))];
          return n.length === 1 ? `Run ${n[0]} command?` : n.length > 1 ? `Run ${n.length} commands?` : "Run command?";
        }
        getKind() {
          return Sbe.TERMINAL;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, ZKt = class extends PTt {
        constructor(e, t) {
          super(), this.toolFormer = e, this.bubbleId = t;
        }
        getHumanReviewData() {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if (!(!e || e.tool !== ct.MCP && e.tool !== ct.CALL_MCP_TOOL && e.tool !== ct.READ_MCP_RESOURCE)) return e.additionalData?.reviewData;
        }
        updateReviewData(e) {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if (!t || t.tool !== ct.MCP && t.tool !== ct.CALL_MCP_TOOL && t.tool !== ct.READ_MCP_RESOURCE) return;
          const n = t.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.bubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...e
              }
            }
          });
        }
        setSelectedOption(e) {
          this.updateReviewData({
            selectedOption: e
          }), (e === KD.RUN || e === KD.ALLOWLIST_TOOL || e === KD.SKIP) && this.setStatus(pg.DONE), e === KD.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setStatus(pg.DONE), this.setIsShowingInput(!1));
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === pg.REQUESTED && this.setSelectedOption(KD.RUN);
        }
        getSelectedOption() {
          return this.getHumanReviewData()?.selectedOption ?? KD.RUN;
        }
        getCurrentlyDisplayedOptions() {
          const e = [KD.RUN, KD.SKIP, KD.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY],
            n = (this.getHumanReviewData()?.candidatesForAllowlist?.length ?? 0) > 0,
            i = this.toolFormer.getBubbleData(this.bubbleId);
          if (n && (i?.tool === ct.MCP || i?.tool === ct.CALL_MCP_TOOL) && i.params) {
            let r;
            i.tool === ct.MCP ? r = i.params.tools?.[0]?.name : r = i.params.toolName, r && e.push(KD.ALLOWLIST_TOOL);
          }
          return e;
        }
        getDefaultReviewData() {
          return {
            status: pg.NONE,
            selectedOption: KD.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY,
            isShowingInput: !1,
            highlightedOption: void 0
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        toggleRejectInputBox() {
          this.getIsShowingInput() ? this.closeInputBox() : this.setSelectedOption(KD.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY);
        }
        getHeaderText() {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if ((e?.tool === ct.MCP || e?.tool === ct.CALL_MCP_TOOL || e?.tool === ct.READ_MCP_RESOURCE) && e.params) {
            let t, n;
            if (e.tool === ct.MCP ? (t = e.params.tools?.[0]?.name, n = e.params.tools?.[0]?.serverName) : e.tool === ct.CALL_MCP_TOOL ? (t = e.params.toolName, n = e.params.server) : (t = "FetchMcpResource", n = e.params.server), t) {
              const i = n ? ` on ${n}` : "";
              return `Run ${t}${i}?`;
            }
          }
          return "Run MCP tool?";
        }
        getKind() {
          return Sbe.MCP;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, QKt = class extends PTt {
        constructor(e, t) {
          super(), this.toolFormer = e, this.bubbleId = t;
        }
        getHumanReviewData() {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if (!(!e || e.tool !== ct.WEB_FETCH)) return e.additionalData?.reviewData;
        }
        updateReviewData(e) {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if (!t || t.tool !== ct.WEB_FETCH) return;
          const n = t.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.bubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...e
              }
            }
          });
        }
        setSelectedOption(e) {
          this.updateReviewData({
            selectedOption: e
          }), (e === FG.RUN || e === FG.ALLOWLIST_DOMAIN || e === FG.SKIP) && this.setStatus(pg.DONE);
        }
        completeWithRunAction() {
          this.getHumanReviewData()?.status === pg.REQUESTED && this.setSelectedOption(FG.RUN);
        }
        getSelectedOption() {
          return this.getHumanReviewData()?.selectedOption ?? FG.RUN;
        }
        getCurrentlyDisplayedOptions() {
          return [FG.RUN, FG.SKIP, FG.ALLOWLIST_DOMAIN];
        }
        getDefaultReviewData() {
          return {
            status: pg.NONE,
            selectedOption: FG.RUN,
            isShowingInput: !1,
            highlightedOption: void 0
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        toggleRejectInputBox() {
          this.setSelectedOption(FG.SKIP);
        }
        getHeaderText() {
          return "Fetch URL?";
        }
        getKind() {
          return Sbe.WEB_FETCH;
        }
        isExecutionBlocking() {
          return !0;
        }
      }, LTt = class extends PTt {
        constructor(e, t, n, i, r, s, o) {
          super(), this.toolFormer = e, this.bubbleId = t, this.composerDataService = n, this.composerPlanService = r, this.composerViewsService = s, this._composerLogService = o, this.composerId = i.data.composerId;
        }
        getFreshHandle() {
          return this.composerDataService.getHandleIfLoaded(this.composerId);
        }
        getHumanReviewData() {
          const e = this.toolFormer.getBubbleData(this.bubbleId);
          if (!(!e || e.tool !== ct.CREATE_PLAN)) return e.additionalData?.reviewData;
        }
        updateReviewData(e) {
          const t = this.toolFormer.getBubbleData(this.bubbleId);
          if (!t || t.tool !== ct.CREATE_PLAN) return;
          const n = t.additionalData?.reviewData;
          this.toolFormer.setBubbleData(this.bubbleId, {
            additionalData: {
              reviewData: {
                ...this.getDefaultReviewData(),
                ...n,
                ...e
              }
            }
          });
        }
        setSelectedOption(e, t) {
          this.updateReviewData({
            selectedOption: e
          });
          const n = this.getFreshHandle();
          if (e === Wq.APPROVE) {
            if (!n) {
              this._composerLogService.warn("[PlanReviewModel] Cannot approve plan: composer handle not available for", this.composerId);
              return;
            }
            const r = this.toolFormer.getBubbleData(this.bubbleId)?.additionalData?.planUri;
            if (!r) {
              this._composerLogService.warn("[PlanReviewModel] No plan URI in bubble data for", this.bubbleId);
              return;
            }
            const s = Ae.parse(r);
            this.setStatus(pg.DONE), this.composerPlanService.acceptPlan(n, s, this.bubbleId, "manual", {
              unifiedMode: t
            });
          }
          if (e === Wq.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY && (this.setIsShowingInput(!0), this.composerViewsService.focus(this.composerId, !0)), e === Wq.EDIT) {
            this.setStatus(pg.DONE);
            const i = this.toolFormer.getBubbleData(this.bubbleId);
            if (i?.tool === ct.CREATE_PLAN) {
              const r = i.additionalData?.planUri;
              if (r) {
                const s = gZ(r);
                this.composerPlanService.openPlanInEditor(s, {
                  stealFocus: !0,
                  composerId: this.composerId
                });
              }
            }
          }
        }
        completeWithRunAction() {
          const e = this.getHumanReviewData();
          e?.status === pg.REQUESTED && this.setSelectedOption(Wq.APPROVE, e.preferredUnifiedMode);
        }
        getSelectedOption() {
          return this.getHumanReviewData()?.selectedOption ?? Wq.NONE;
        }
        getCurrentlyDisplayedOptions() {
          return [Wq.APPROVE, Wq.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY, Wq.EDIT];
        }
        getDefaultReviewData() {
          return {
            status: pg.NONE,
            selectedOption: Wq.NONE,
            isShowingInput: !1,
            highlightedOption: void 0
          };
        }
        getIsFirstTimeReviewMode() {
          return !1;
        }
        setIsFirstTimeReviewMode() {}
        toggleRejectInputBox() {
          this.getIsShowingInput() && (this.closeInputBox(), this.setSelectedOption(Wq.NONE));
        }
        getHeaderText() {
          return "Approve this plan?";
        }
        getKind() {
          return Sbe.PLAN;
        }
        isExecutionBlocking() {
          return !1;
        }
        getKeyboardShortcut(e, t) {
          switch (e) {
            case Wq.APPROVE:
              return Noe("\u23CE");
            case Wq.REJECT_AND_TELL_WHAT_TO_DO_DIFFERENTLY:
              return "Esc";
            default:
              return t ? Noe("\u23CE") : "";
          }
        }
      };
    }
  }),
  KZ,
  H7h,
  mpe = W({
    "jsonEditing.js"() {
      "use strict";

      I(), nt(), KZ = vn("jsonEditingService"), H7h = class extends Error {
        constructor(e, t) {
          super(e), this.code = t;
        }
      };
    }
  });
function f2o(e) {
  return e.path.replace(/\\/g, "/").endsWith(V7h);
}
function eF_(e, t, n) {
  const i = [e];
  if (!n.isEqual(e, t)) {
    if (!n.isEqualOrParent(t, e)) return [n.joinPath(t, ".cursor", "permissions.json")];
    const o = n.relativePath(e, t);
    if (o !== void 0 && o.length > 0) {
      let a = e;
      for (const c of o.split("/").filter(Boolean)) a = n.joinPath(a, c), i.push(a);
    }
  }
  const r = new Set(),
    s = [];
  for (const o of i) {
    const a = n.joinPath(o, ".cursor", "permissions.json"),
      c = n.getComparisonKey(a);
    r.has(c) || (r.add(c), s.push(a));
  }
  return s;
}
function tF_(e, t) {
  const n = [];
  for (const i of e) {
    const r = eF_(i.projectRootUri, i.workspaceFolderUri, t);
    r.length > 0 && n.push(r);
  }
  return n;
}
function nF_(e) {
  for (const t of e.rawAdded) if (f2o(t)) return !0;
  for (const t of e.rawUpdated) if (f2o(t)) return !0;
  for (const t of e.rawDeleted) if (f2o(t)) return !0;
  return !1;
}
function W7h(e) {
  if (Array.isArray(e)) return e.filter(t => typeof t == "string");
}
function G7h(e) {
  if (e === null || typeof e != "object" || Array.isArray(e)) return;
  const t = e;
  return {
    allowInstructions: W7h(t.allow_instructions),
    blockInstructions: W7h(t.block_instructions)
  };
}
function iF_(e) {
  let t;
  try {
    t = Qit(e);
  } catch {
    return;
  }
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const n = t,
    i = n.autoReview ?? n.autoRun;
  return {
    autoRun: G7h(i)
  };
}
function rF_(e, t) {
  return {
    allowInstructions: t.autoRun?.allowInstructions !== void 0 ? t.autoRun.allowInstructions : e.allowInstructions,
    blockInstructions: t.autoRun?.blockInstructions !== void 0 ? t.autoRun.blockInstructions : e.blockInstructions
  };
}
function j7h(e, t) {
  const n = new Set(e);
  for (const i of t) n.has(i) || (n.add(i), e.push(i));
}
function sF_(e) {
  return e.reduce((t, n) => rF_(t, n), {
    allowInstructions: [],
    blockInstructions: []
  });
}
function oF_(e) {
  const t = {
    allowInstructions: [],
    blockInstructions: []
  };
  for (const n of e) {
    const i = sF_(n);
    j7h(t.allowInstructions, i.allowInstructions), j7h(t.blockInstructions, i.blockInstructions);
  }
  return t;
}
var V7h,
  aF_ = W({
    "projectPermissionsFileUtils.js"() {
      "use strict";

      I(), STt(), V7h = "/.cursor/permissions.json";
    }
  });
function q7h(e) {
  return e.split(/[/\\]/).filter(t => t !== "" && t !== ".");
}
function cF_(e) {
  const t = e.trim();
  return t.startsWith("\\\\") || t.startsWith("//");
}
function lF_(e) {
  return e.scheme === ft.file && e.authority.length > 0;
}
function uF_(e) {
  const t = e.trim();
  return Y7h.test(t) && !_2o.test(t);
}
function dF_(e) {
  const t = e.trim();
  return _2o.test(t) && !b2o.test(t);
}
function hF_(e) {
  return e.split(/[/\\]/).some(t => t === "..");
}
function pF_(e) {
  return K7h.test(e);
}
function mF_(e) {
  return e.startsWith("\\") && !e.startsWith("\\\\");
}
function gF_(e) {
  return e.startsWith("~/") || e.startsWith("~\\");
}
function v2o(e) {
  return e.scheme === ft.file;
}
function z7h(e, t) {
  const n = Ae.file(t).path;
  return e.with({
    path: n
  });
}
function fF_(e, t, n) {
  const i = t.trim();
  if (i === "" || i === "~" || cF_(i) || uF_(i) || dF_(i) || hF_(i)) return;
  if (b2o.test(i)) {
    const s = Ae.parse(i);
    return s.scheme !== ft.file || lF_(s) ? void 0 : v2o(e) ? s : e.with({
      path: s.path
    });
  }
  if (pF_(i) || Ho && mF_(i)) return v2o(e) ? Ae.file(i) : z7h(e, i);
  if (gF_(i)) {
    const s = q7h(i.slice(2));
    return s.length === 0 ? void 0 : n.joinPath(e, ...s);
  }
  if (i.startsWith("/")) return e.with({
    path: i
  });
  const r = q7h(i);
  if (r.length !== 0) return n.joinPath(e, ...r);
}
var _2o,
  b2o,
  K7h,
  Y7h,
  vF_ = W({
    "permissionsFilePathUtils.js"() {
      "use strict";

      I(), hi(), qn(), Qt(), _2o = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//, b2o = /^file:\/\//i, K7h = /^[a-zA-Z]:[/\\]/, Y7h = /^file:/i;
    }
  });
function _F_(e) {
  if (Array.isArray(e)) return e.filter(t => typeof t == "string");
}
function bF_(e) {
  if (e === "system" || e === "workspace") return e;
}
function yF_(e) {
  let t;
  try {
    t = Qit(e);
  } catch {
    return;
  }
  if (t === null || typeof t != "object" || Array.isArray(t)) return;
  const n = t;
  return {
    readBoundary: bF_(n.readBoundary),
    additionalReadPaths: _F_(n.additionalReadPaths)
  };
}
var SF_ = W({
  "sandboxReadAccessFile.js"() {
    "use strict";

    I(), STt();
  }
});
function kF_(e) {
  return e === "allowlist" || e === "unrestricted" || e === "manual" ? e : void 0;
}
function wF_(e) {
  const t = e.autoReview ?? e.autoRun;
  return {
    mcpAllowlist: Array.isArray(e.mcpAllowlist) ? e.mcpAllowlist.filter(n => typeof n == "string") : void 0,
    terminalAllowlist: Array.isArray(e.terminalAllowlist) ? e.terminalAllowlist.filter(n => typeof n == "string") : void 0,
    approvalMode: kF_(e.approvalMode),
    autoRun: G7h(t)
  };
}