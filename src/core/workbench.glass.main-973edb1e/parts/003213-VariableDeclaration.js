var Keb,
  Yeb,
  Xeb,
  Qeb,
  JLc,
  Zeb,
  eOc,
  Jeb = L({
    "project-harness-transcript.js"() {
      "use strict";

      E(), _i(), Gd(), Xn(), x8(), Ve(), Ug(), JWi(), qWs(), QLc(), zLc(), Keb = 1e3, Yeb = 3e4, Xeb = 3, Qeb = 50, JLc = 5, Zeb = "the conversation was closed", eOc = class extends at {
        constructor({
          agentId: t,
          loadAgent: e,
          log: n
        }) {
          super(), this.failures = 0, this.retryWait = this._register(new ei()), this.rowsByBubbleId = new Map(), this.updatedSeq = 0, this.lastRows = [], this.requestedBodyIds = new Set(), this.failedBodyIds = new Set(), this.missingBodyIds = [], this.bodiesInFlight = !1, this.bodyFailures = 0, this.bodyRetryWait = this._register(new ei()), this.turns = QWs, this.historyReactive = new aa(QWs.history), this.history = this.historyReactive, this.agentId = t, this.loadAgent = e, this.log = n, this.loadDeferred = pWs(), this.loadReactive = new aa(this.loadDeferred.promise), this.load = this.loadReactive, this.initialReplayDeferred = pWs(), this.initialReplay = this.initialReplayDeferred.promise, this.attempt();
        }
        dispose() {
          this.settleLoad({
            kind: "refused",
            message: Zeb
          }), this.reference?.dispose(), this.reference = void 0, super.dispose();
        }
        reopen() {
          this._store.isDisposed || this.settled?.kind !== "refused" || (this.settled = void 0, this.failures = 0, this.loadDeferred = pWs(), this.loadReactive.set(this.loadDeferred.promise), this.attempt());
        }
        settleLoad(t) {
          this.settled = t, this.loadDeferred.settle(t), this.initialReplayDeferred.settle();
        }
        async attempt() {
          let t;
          try {
            t = await this.loadAgent(this.agentId);
          } catch (e) {
            if (this._store.isDisposed) return;
            if (this.failures += 1, XeE(e, this.failures)) {
              this.log(`conversation ${this.agentId} cannot be opened: ${ZLc(e)}`), this.settleLoad({
                kind: "refused",
                message: e8n(e).message
              });
              return;
            }
            const n = Veb(this.failures);
            this.log(`conversation ${this.agentId} load failed (attempt ${this.failures}); retrying in ${n}ms: ${ZLc(e)}`), this.retryWait.value = $l(() => void this.attempt(), n);
            return;
          }
          if (this._store.isDisposed) {
            t.dispose();
            return;
          }
          this.reference = t, this.watchTurns(t), this.settleLoad({
            kind: "loaded",
            reference: t
          }), this.requestNextBodies();
        }
        rowsOf(t) {
          if (t === this.lastBubbles) return this.lastRows;
          const e = [],
            n = new Set();
          for (let i = 0; i < t.length; i += 1) {
            const {
              bubbleId: r,
              view: s,
              entryId: o = r
            } = t[i];
            if (s === void 0) continue;
            n.add(r);
            const a = i + 1,
              l = this.rowsByBubbleId.get(r);
            if (l !== void 0 && l.seq === a && l.entryId === o && bW(l.entry, s)) {
              e.push(l);
              continue;
            }
            this.updatedSeq += 1;
            const c = {
              seq: a,
              updatedSeq: this.updatedSeq,
              entryId: o,
              entry: s
            };
            this.rowsByBubbleId.set(r, c), e.push(c);
          }
          for (const i of [...this.rowsByBubbleId.keys()]) n.has(i) || this.rowsByBubbleId.delete(i);
          return this.lastBubbles = t, this.lastRows = e, e;
        }
        noteRetry() {
          this.latestSnapshot !== void 0 && this.setTurns(Leb(this.turns, this.latestSnapshot));
        }
        watchTurns(t) {
          const e = t.composerDataHandle,
            n = Mx(i => (jn(() => {
              const r = KLc(e.data);
              ws(() => {
                this.latestSnapshot = r, this.setTurns(Neb(this.turns, r));
              });
            }), i));
          this._register(On(n));
        }
        setTurns(t) {
          this.turns = t, this.historyReactive.value !== t.history && this.historyReactive.set(t.history);
        }
        requestBodies(t) {
          this.missingBodyIds = t, this.requestNextBodies();
        }
        requestNextBodies() {
          const t = this.reference;
          if (this.bodiesInFlight || t === void 0 || t.isDisposed) return;
          const e = this.missingBodyIds.filter(n => !this.requestedBodyIds.has(n)).slice(0, Qeb);
          if (e.length !== 0) {
            for (const n of e) this.requestedBodyIds.add(n);
            this.bodiesInFlight = !0, t.ensureConversationBodies(e).then(() => {
              this.bodyFailures = 0;
            }, n => {
              this.log(`${e.length} message bodies failed to load: ${ZLc(n)}`);
              for (const i of e) this.failedBodyIds.add(i);
              this.bodyFailures += 1, this.scheduleBodyRetry();
            }).finally(() => {
              this.bodiesInFlight = !1, this._store.isDisposed || this.requestNextBodies();
            });
          }
        }
        scheduleBodyRetry() {
          if (!(this.bodyRetryWait.value !== void 0 || this._store.isDisposed)) {
            if (this.bodyFailures >= JLc) {
              this.log(`giving up on ${this.failedBodyIds.size} message bodies after ${JLc} failed batches`), this.failedBodyIds.clear(), this.bodyFailures = 0;
              return;
            }
            this.bodyRetryWait.value = $l(() => {
              this.bodyRetryWait.clear();
              for (const t of this.failedBodyIds) this.requestedBodyIds.delete(t);
              this.failedBodyIds.clear(), this.requestNextBodies();
            }, Veb(this.bodyFailures));
          }
        }
      };
    }
  }),
  tOc,
  mGi,
  etb = L({
    "main-bot-cloud-service.js"() {
      "use strict";

      E(), Gd(), Hu(), Ve(), ul(), vT(), jc(), Cu(), xc(), dy(), zie(), qWs(), Jeb(), tOc = "[glass main-bot project]", mGi = class extends at {
        constructor(t, e, n, i, r) {
          super(), this.aiService = t, this.agentRepository = e, this.cloudAgentRepository = n, this.logService = i, this.notificationService = r, this.transcripts = new Map();
        }
        async retry(t) {
          try {
            await this.cloudAgentRepository.resumeCloudAgentFromTerminalError(t.header.id);
          } catch (e) {
            this.notificationService.notify({
              severity: ii.Error,
              message: `${ok} could not retry: ${e8n(e).message}`,
              id: lm.mainBotSendFailed
            });
          }
        }
        async ensure() {
          let t;
          try {
            t = await (await this.aiService.backgroundComposerClient()).ensureMainBot(new mKa());
          } catch (n) {
            if (n instanceof Ts && n.code === tr.Unimplemented) return;
            throw e8n(n);
          }
          if (t.implementation !== fVa.PROJECT_HARNESS) return;
          const e = t.bcId ?? "";
          if (e === "") throw new Error("EnsureMainBot named no conversation");
          return e;
        }
        openTranscript(t) {
          let e = this.transcripts.get(t);
          return e === void 0 && (e = new eOc({
            agentId: t,
            loadAgent: n => this.loadConversation(n),
            log: n => this.logService.debug(`${tOc} ${n}`)
          }), this._store.isDisposed ? e.dispose() : this.transcripts.set(t, e)), e;
        }
        loadConversation(t) {
          return this.agentRepository.loadAgent(t);
        }
        releaseTranscript(t) {
          const e = this.transcripts.get(t);
          e !== void 0 && (this.transcripts.delete(t), e.dispose());
        }
        forgetUser() {
          for (const t of [...this.transcripts.keys()]) this.releaseTranscript(t);
        }
        async markRead(t) {
          try {
            await this.agentRepository.markAgentRead(t);
          } catch (e) {
            this.logService.warn(`${tOc} mark read failed`, e);
          }
        }
        dispose() {
          this.forgetUser(), super.dispose();
        }
      }, mGi = Ae([F(0, Ql), F(1, oa), F(2, BC), F(3, Lc), F(4, el)], mGi);
    }
  });
function ttb({
  visible: t
}) {
  return {
    leadingPills: [],
    coversEditorPanel: !1,
    headerOnScreen: t,
    agentName: ok,
    transcriptDrawsRunFailure: !0
  };
}
function QeE({
  canSteer: t,
  newMessageBehavior: e,
  isProjectCoordinator: n,
  projectFollowupsSteer: i
}) {
  return t && (e === "steer" || n && i);
}
function ntb({
  hardBlocked: t,
  pendingQuestionnaire: e,
  nextSendSteers: n,
  replyPlaceholder: i
}) {
  return t ? Ojs : e ? rtb : i !== void 0 ? i : n ? itb : nOc;
}
var nOc,
  itb,
  rtb,
  iOc,
  rOc = L({
    "project-harness-composer-config.js"() {
      "use strict";

      E(), VHi(), zie(), nOc = `Message ${ok}`, itb = "Steer without interrupting", rtb = "Add more optional details...", iOc = {
        modelSelection: !1,
        modes: !1,
        mcp: !1,
        environment: !1,
        branch: !1,
        contextUsage: !1
      };
    }
  });
import { c as ZeE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as JeE, useState as JWs } from "./react-runtime/react/esm-index-production.js";
import { jsx as n8n, jsxs as etE } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ttE(t) {
  const e = ZeE(82),
    {
      agentReference: n,
      chrome: i,
      draft: r,
      followup: s,
      onCloudFileSelect: o,
      onDrop: a,
      onQueueEditCancel: l,
      onSkillSelected: c,
      nextSendSteers: u,
      reply: d,
      visible: h
    } = t,
    [p, f] = JWs(null),
    [g, _] = JWs(!1),
    b = JeE(!1),
    y = iPc(r2c(), i.hasActiveHardBlockLimitHitBubble),
    S = _7("glassShowChatStatusBar") ?? !1,
    {
      inputEditSession: k,
      plusMenuFilePickerMode: w
    } = s;
  let T;
  e[0] !== k ? (T = k === void 0 ? void 0 : g3n(k), e[0] = k, e[1] = T) : T = e[1];
  const I = T,
    A = d?.quote,
    [P, M] = JWs(""),
    [N, O] = JWs(A?.entryId);
  A?.entryId !== N && (O(A?.entryId), A !== void 0 && M(""));
  let U;
  e[2] !== d ? (U = () => {
    d?.cancel(), M(UWs);
  }, e[2] = d, e[3] = U) : U = e[3];
  const j = U,
    $ = ntb({
      hardBlocked: y,
      pendingQuestionnaire: i.pendingQuestionnaireState.pendingQuestionnaire !== null,
      nextSendSteers: u,
      ...(A === void 0 ? {} : {
        replyPlaceholder: mLc(A)
      })
    });
  let H;
  e[4] !== i.panelKeyboardBridgeState || e[5] !== h ? (H = h ? n8n(oPc, {
    state: i.panelKeyboardBridgeState
  }) : null, e[4] = i.panelKeyboardBridgeState, e[5] = h, e[6] = H) : H = e[6];
  let W;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (W = n8n("div", {
    className: sPc,
    "data-followup-header-slot": !0,
    ref: f
  }), e[7] = W) : W = e[7];
  const z = s.applySelectionSideEffects,
    K = I?.pillLabel,
    G = I?.pillTitle,
    Y = i.hasNestedComposerInput,
    Q = s.images,
    X = s.includeDocumentAttachments,
    ee = s.includeVideoAttachments,
    te = k !== void 0,
    ie = s.isMentionItemsLoading,
    re = s.mentionItems,
    se = w === "attachments" ? s.handleImageSelect : void 0,
    oe = w === "cloud-files" ? o : void 0;
  let le;
  e[8] !== r || e[9] !== s ? (le = Te => {
    s.handleEditorReady(Te), r.onEditorReady(s.promptInputRef);
  }, e[8] = r, e[9] = s, e[10] = le) : le = e[10];
  const ce = k !== void 0 ? l : A === void 0 ? void 0 : j;
  let ae;
  e[11] !== i.handleManagedTrayEscape || e[12] !== ce ? (ae = qhc({
    promptEscape: ce,
    trayEscape: i.handleManagedTrayEscape
  }), e[11] = i.handleManagedTrayEscape, e[12] = ce, e[13] = ae) : ae = e[13];
  const de = w === "image" ? s.handleImageSelect : void 0,
    ue = y ? void 0 : s.handleStop,
    pe = y ? stb : i.handleFollowupPromptSubmit;
  let me;
  e[14] !== i || e[15] !== r ? (me = Te => {
    i.handleFollowupEditorTextChange(Te), r.onTextChange(Te);
  }, e[14] = i, e[15] = r, e[16] = me) : me = e[16];
  let fe;
  e[17] !== j || e[18] !== A ? (fe = A === void 0 ? void 0 : {
    label: FWs,
    color: "blue",
    icon: "arrow-u-up-left",
    title: SWs(A),
    closeLabel: BWs,
    onClose: j
  }, e[17] = j, e[18] = A, e[19] = fe) : fe = e[19];
  let be;
  e[20] !== i.followupHeaderContent || e[21] !== p ? (be = i.followupHeaderContent ? n8n(uk.Header, {
    container: p,
    children: i.followupHeaderContent
  }) : null, e[20] = i.followupHeaderContent, e[21] = p, e[22] = be) : be = e[22];
  let ge;
  e[23] !== n || e[24] !== i.handlePromptArrowDown || e[25] !== i.handlePromptArrowUp || e[26] !== i.hasNestedComposerInput || e[27] !== s.applySelectionSideEffects || e[28] !== s.handleImageDrop || e[29] !== s.handleImageRemove || e[30] !== s.handleMentionQueryChange || e[31] !== s.handleSaveImageDrawing || e[32] !== s.handleVideoRemove || e[33] !== s.images || e[34] !== s.includeDocumentAttachments || e[35] !== s.includeVideoAttachments || e[36] !== s.isMentionItemsLoading || e[37] !== s.mentionItems || e[38] !== s.primarySubmitAction || e[39] !== s.promptInputRef || e[40] !== s.resolvePastChatFirstPrompt || e[41] !== s.skillsItems || e[42] !== s.slashCommands || e[43] !== s.videos || e[44] !== s.voiceState || e[45] !== y || e[46] !== a || e[47] !== l || e[48] !== c || e[49] !== $ || e[50] !== w || e[51] !== te || e[52] !== se || e[53] !== oe || e[54] !== le || e[55] !== ae || e[56] !== de || e[57] !== ue || e[58] !== pe || e[59] !== me || e[60] !== fe || e[61] !== be || e[62] !== K || e[63] !== G || e[64] !== h ? (ge = n8n(X7i, {
    agentDisplayName: ok,
    agentReference: n,
    applySelectionSideEffects: z,
    autoFocus: !1,
    capabilities: iOc,
    editPillLabel: K,
    editPillTitle: G,
    editorPanelFocusedRef: b,
    enableFocusOnType: h,
    focusTreatment: "highlight",
    hasNestedComposerInput: Y,
    images: Q,
    includeDocumentAttachments: X,
    includeVideoAttachments: ee,
    isEditing: te,
    isMentionItemsLoading: ie,
    isReadOnly: y,
    mentionItems: re,
    onAttachmentSelect: se,
    onCloudFileSelect: oe,
    onCompactModeChipLabelsHiddenChange: _,
    onDrop: a,
    onEditCancel: l,
    onEditorReady: le,
    onEscape: ae,
    onFurtherArrowDown: i.handlePromptArrowDown,
    onFurtherArrowUp: i.handlePromptArrowUp,
    onImageDrop: s.handleImageDrop,
    onImageRemove: s.handleImageRemove,
    onImageSelect: de,
    onMentionQueryChange: s.handleMentionQueryChange,
    onSaveImageDrawing: s.handleSaveImageDrawing,
    onSkillSelected: c,
    onStop: ue,
    onSubmit: pe,
    onTextChange: me,
    onVideoRemove: s.handleVideoRemove,
    placeholder: $,
    plusMenuFilePickerMode: w,
    primarySubmitAction: s.primarySubmitAction,
    promptInputRef: s.promptInputRef,
    promptInputStylexStyles: c7n,
    resolvePastChatFirstPrompt: s.resolvePastChatFirstPrompt,
    skillsItems: s.skillsItems,
    slashCommands: s.slashCommands,
    slashMenuPlacement: "top-start",
    statusReactive: n.header.status,
    targetPill: fe,
    variant: "compact",
    videos: s.videos,
    voiceState: s.voiceState,
    children: be
  }), e[23] = n, e[24] = i.handlePromptArrowDown, e[25] = i.handlePromptArrowUp, e[26] = i.hasNestedComposerInput, e[27] = s.applySelectionSideEffects, e[28] = s.handleImageDrop, e[29] = s.handleImageRemove, e[30] = s.handleMentionQueryChange, e[31] = s.handleSaveImageDrawing, e[32] = s.handleVideoRemove, e[33] = s.images, e[34] = s.includeDocumentAttachments, e[35] = s.includeVideoAttachments, e[36] = s.isMentionItemsLoading, e[37] = s.mentionItems, e[38] = s.primarySubmitAction, e[39] = s.promptInputRef, e[40] = s.resolvePastChatFirstPrompt, e[41] = s.skillsItems, e[42] = s.slashCommands, e[43] = s.videos, e[44] = s.voiceState, e[45] = y, e[46] = a, e[47] = l, e[48] = c, e[49] = $, e[50] = w, e[51] = te, e[52] = se, e[53] = oe, e[54] = le, e[55] = ae, e[56] = de, e[57] = ue, e[58] = pe, e[59] = me, e[60] = fe, e[61] = be, e[62] = K, e[63] = G, e[64] = h, e[65] = ge) : ge = e[65];
  let _e;
  e[66] !== n || e[67] !== S || e[68] !== i.branchMismatchMoveToCloudController || e[69] !== i.contextTrayExpanded || e[70] !== i.handleContextTrayToggle || e[71] !== i.handleUsageCardOpen || e[72] !== i.usageCardExpanded || e[73] !== g ? (_e = S ? n8n(uY_, {
    agentHeader: n.header,
    agentReference: n,
    backgroundComposerData: n.backgroundComposerData,
    branchMismatchMoveToCloudController: i.branchMismatchMoveToCloudController,
    capabilities: iOc,
    compact: g,
    composerDataHandle: n.composerDataHandle,
    contextTrayExpanded: i.contextTrayExpanded,
    hideWhenEmpty: !0,
    onContextTrayToggle: i.handleContextTrayToggle,
    onUsageCardOpen: i.handleUsageCardOpen,
    projectRootAgentId: n.header.id,
    usageCardExpanded: i.usageCardExpanded
  }) : null, e[66] = n, e[67] = S, e[68] = i.branchMismatchMoveToCloudController, e[69] = i.contextTrayExpanded, e[70] = i.handleContextTrayToggle, e[71] = i.handleUsageCardOpen, e[72] = i.usageCardExpanded, e[73] = g, e[74] = _e) : _e = e[74];
  let Ee;
  e[75] !== P ? (Ee = n8n("div", {
    className: "glass-10l6tqk glass-1i1rx1s glass-jm9jq1 glass-b3r6kr glass-zpqnlu glass-uxw1ft",
    "aria-live": "polite",
    "data-component": "main-bot-reply-announcement",
    role: "status",
    children: P
  }), e[75] = P, e[76] = Ee) : Ee = e[76];
  let ye;
  return e[77] !== ge || e[78] !== _e || e[79] !== Ee || e[80] !== H ? (ye = etE("div", {
    className: "glass-1n2onr6 glass-2lah0s",
    "data-component": "main-bot-cloud-composer",
    children: [H, W, ge, _e, Ee]
  }), e[77] = ge, e[78] = _e, e[79] = Ee, e[80] = H, e[81] = ye) : ye = e[81], ye;
}
var stb,
  ntE = L({
    "project-harness-prompt.react.js"() {
      "use strict";

      E(), Rt(), Bie(), VHi(), uee(), s2c(), Q7i(), K7e(), L3c(), aPc(), q7i(), zie(), fLc(), tGi(), rOc(), stb = () => {};
    }
  });
function otb(t) {
  return HV(t) === void 0;
}
function itE(t) {
  return t?.kind === "message" && t.fromAgent !== void 0;
}
function atb(t, e) {
  const n = e.find(r => r.entryId === t)?.entry;
  if (!itE(n)) return {
    messageId: t
  };
  const i = n.content.replace(/\s+/g, " ").trim();
  return i === "" ? {
    messageId: t
  } : {
    messageId: t,
    quoteForUnseenId: `[In reply to ${t}: "${i}"]`
  };
}
var sOc = L({
  "project-harness-reply.js"() {
    "use strict";

    E(), Bie();
  }
});
import { c as rtE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as stE } from "./react-runtime/react/esm-index-production.js";
function ltb(t) {
  const e = rtE(2),
    n = stE(void 0);
  let i;
  return e[0] !== t ? (i = {
    onEditorReady: r => {
      n.current = r, qJ_(t.current) || r.current?.seedContent(t.current);
    },
    onTextChange: r => {
      if (n.current === void 0) return;
      const s = n.current.current;
      t.current = {
        text: (s?.getTextWithoutMentions() ?? r).trimStart(),
        mentions: zJ_(s?.getMentions() ?? [])
      };
    }
  }, e[0] = t, e[1] = i) : i = e[1], i;
}
var ctb = L({
  "use-project-harness-draft.react.js"() {
    "use strict";

    E(), yLc();
  }
});
import { c as eGs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as otE, useImperativeHandle as atE, useState as ltE } from "./react-runtime/react/esm-index-production.js";
import { jsx as i8n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ctE(t) {
  const e = eGs(3),
    n = s6(t.agentReference, Oc.Composer);
  if (n === void 0) return null;
  let i;
  return e[0] !== n || e[1] !== t ? (i = i8n(htE, {
    ...t,
    agentWorkspace: n
  }), e[0] = n, e[1] = t, e[2] = i) : i = e[2], i;
}
function utE(t, e) {
  const n = eGs(4);
  let i, r;
  n[0] !== t || n[1] !== e ? (i = () => {
    e && t.current?.focus();
  }, r = [t, e], n[0] = t, n[1] = e, n[2] = i, n[3] = r) : (i = n[2], r = n[3]), otE(i, r);
}
function utb(t, e) {
  const n = eGs(9),
    i = Pme(dW),
    r = _l("project_followups_use_steering"),
    s = Gm(t.header.isProject) === !0,
    o = zl(t.composerDataHandle, dtE);
  let a;
  n[0] !== t.header.subagentParentId || n[1] !== o || n[2] !== s ? (a = s && !t.header.subagentParentId?.trim() && o, n[0] = t.header.subagentParentId, n[1] = o, n[2] = s, n[3] = a) : a = n[3];
  let l;
  return n[4] !== e || n[5] !== i || n[6] !== r || n[7] !== a ? (l = QeE({
    canSteer: e,
    newMessageBehavior: i,
    isProjectCoordinator: a,
    projectFollowupsSteer: r
  }), n[4] = e, n[5] = i, n[6] = r, n[7] = a, n[8] = l) : l = n[8], l;
}
function dtE(t) {
  return Ogl(t.data);
}
function htE(t) {
  const e = eGs(102),
    {
      agentReference: n,
      agentWorkspace: i,
      composerRef: r,
      draftRef: s,
      visible: o,
      ready: a,
      reply: l,
      onSent: c
    } = t,
    u = d4n(!0),
    d = FX(i, el);
  let h;
  e[0] !== n || e[1] !== i ? (h = {
    agentReference: n,
    chatWorkspace: i
  }, e[0] = n, e[1] = i, e[2] = h) : h = e[2];
  const p = t2c(h),
    {
      billingStatus: f
    } = p;
  let g;
  e[3] !== n || e[4] !== i ? (g = {
    agentReference: n,
    parentAgentId: void 0,
    trayWorkspace: i,
    dismissalStorageWorkspace: void 0,
    doneSectionEnabled: !1,
    followupAgentId: n.header.id,
    onSelectAgent: dtb,
    commandBridgeEnabled: !1,
    questionnaireTrayMounted: !0
  }, e[3] = n, e[4] = i, e[5] = g) : g = e[5];
  const _ = F2c(g),
    b = ltb(s);
  let y;
  e[6] !== n.composerDataHandle.data || e[7] !== f || e[8] !== c ? (y = () => {
    h6l(f), otb(n.composerDataHandle.data) && c();
  }, e[6] = n.composerDataHandle.data, e[7] = f, e[8] = c, e[9] = y) : y = e[9];
  const S = y,
    k = !a,
    w = l?.target;
  let T;
  e[10] !== n || e[11] !== i || e[12] !== S || e[13] !== k || e[14] !== w || e[15] !== o ? (T = {
    agentReference: n,
    workspace: i,
    agentWorkspace: i,
    gitActionWorkspace: i,
    disableComputeTargetMigration: !0,
    disableGitActionSlashCommands: !0,
    focusOnEditorReady: o,
    onDidSendFollowupUserMessage: S,
    projectRootAgentId: n.header.id,
    submissionDisabled: k,
    replyTo: w
  }, e[10] = n, e[11] = i, e[12] = S, e[13] = k, e[14] = w, e[15] = o, e[16] = T) : T = e[16];
  const I = GOs(T),
    {
      promptInputRef: A
    } = I;
  utE(A, o), UJ_(A, o);
  let P, M;
  e[17] !== A ? (P = () => ({
    focus: () => A.current?.focus()
  }), M = [A], e[17] = A, e[18] = P, e[19] = M) : (P = e[18], M = e[19]), atE(r, P, M);
  let N;
  e[20] !== n || e[21] !== I.handleQueueItemEdit ? (N = {
    agentReference: n,
    onQueueItemEditRequested: I.handleQueueItemEdit
  }, e[20] = n, e[21] = I.handleQueueItemEdit, e[22] = N) : N = e[22];
  const O = o2c(N),
    U = utb(n, O.canSteer),
    j = I.inputEditSession !== void 0;
  let $;
  e[23] !== I.handleCancelInputEdit || e[24] !== I.handleSkillSelected || e[25] !== A || e[26] !== j ? ($ = {
    promptInputRef: A,
    handleSkillSelected: I.handleSkillSelected,
    isEditingInput: j,
    cancelInputEdit: I.handleCancelInputEdit
  }, e[23] = I.handleCancelInputEdit, e[24] = I.handleSkillSelected, e[25] = A, e[26] = j, e[27] = $) : $ = e[27];
  const {
      promptSelection: H,
      handleQueueEditCancel: W
    } = tPc($),
    z = I.plusMenuFilePickerMode === "attachments";
  let K, G;
  e[28] !== d ? (K = be => XBn(d, be), G = be => JUs(d, be), e[28] = d, e[29] = K, e[30] = G) : (K = e[29], G = e[30]);
  let Y;
  e[31] !== n.header.id || e[32] !== i || e[33] !== I.handleImageDrop || e[34] !== I.includeDocumentAttachments || e[35] !== I.includeVideoAttachments || e[36] !== I.isCloudAgent || e[37] !== I.registerCloudDocumentFile || e[38] !== z || e[39] !== K || e[40] !== G ? (Y = {
    includeConversionImageAttachments: z,
    includeDocumentAttachments: I.includeDocumentAttachments,
    includeVideoAttachments: I.includeVideoAttachments,
    cloudAgentMode: I.isCloudAgent,
    onNonImageAttachmentRejected: K,
    onCloudFolderTruncated: G,
    fileTreeWorkspace: i,
    agentId: n.header.id,
    registerCloudDocumentFile: I.registerCloudDocumentFile,
    onCloudImageFilesSelected: I.handleImageDrop
  }, e[31] = n.header.id, e[32] = i, e[33] = I.handleImageDrop, e[34] = I.includeDocumentAttachments, e[35] = I.includeVideoAttachments, e[36] = I.isCloudAgent, e[37] = I.registerCloudDocumentFile, e[38] = z, e[39] = K, e[40] = G, e[41] = Y) : Y = e[41];
  const {
      handleFileDrop: Q,
      handleCloudFileSelect: X
    } = ejs(A, Y),
    [ee, te] = ltE(null);
  let ie;
  e[42] !== n ? (ie = g2c(n), e[42] = n, e[43] = ie) : ie = e[43];
  let re;
  e[44] !== n || e[45] !== i || e[46] !== ie ? (re = {
    contextUsageCanvasWorkspace: i,
    agentWorkspace: i,
    agentReference: n,
    selectedAgent: ie,
    selectedAgentId: n.header.id,
    followupAgentId: n.composerDataHandle.composerId,
    followupTargetAgentReference: n,
    isViewingSubagent: !1
  }, e[44] = n, e[45] = i, e[46] = ie, e[47] = re) : re = e[47];
  let se;
  e[48] !== I.applySkillSelectionSideEffects || e[49] !== I.clearImages || e[50] !== I.editingQueueItemId || e[51] !== I.handleMentionQueryChange || e[52] !== I.handleQueueItemSubmit || e[53] !== I.handleSubmit || e[54] !== I.images || e[55] !== I.isMentionItemsLoading || e[56] !== I.isPendingComputeTargetCloud || e[57] !== I.mentionItems || e[58] !== I.skillsItems || e[59] !== I.stopVoice || e[60] !== I.submitFollowupWithoutClearingPrompt || e[61] !== I.triggerSubmit || e[62] !== I.videos || e[63] !== A ? (se = {
    promptInputRef: A,
    mentionItems: I.mentionItems,
    isMentionItemsLoading: I.isMentionItemsLoading,
    handleMentionQueryChange: I.handleMentionQueryChange,
    skillsItems: I.skillsItems,
    isPendingComputeTargetCloud: I.isPendingComputeTargetCloud,
    applySkillSelectionSideEffects: I.applySkillSelectionSideEffects,
    images: I.images,
    handleSubmit: I.handleSubmit,
    handleQueueItemSubmit: I.handleQueueItemSubmit,
    editingQueueItemId: I.editingQueueItemId,
    triggerSubmit: I.triggerSubmit,
    submitWithoutClearingPrompt: I.submitFollowupWithoutClearingPrompt,
    clearImages: I.clearImages,
    stopVoice: I.stopVoice,
    videos: I.videos
  }, e[48] = I.applySkillSelectionSideEffects, e[49] = I.clearImages, e[50] = I.editingQueueItemId, e[51] = I.handleMentionQueryChange, e[52] = I.handleQueueItemSubmit, e[53] = I.handleSubmit, e[54] = I.images, e[55] = I.isMentionItemsLoading, e[56] = I.isPendingComputeTargetCloud, e[57] = I.mentionItems, e[58] = I.skillsItems, e[59] = I.stopVoice, e[60] = I.submitFollowupWithoutClearingPrompt, e[61] = I.triggerSubmit, e[62] = I.videos, e[63] = A, e[64] = se) : se = e[64];
  let oe;
  e[65] !== ee || e[66] !== W || e[67] !== H || e[68] !== O || e[69] !== re || e[70] !== se ? (oe = {
    target: re,
    followup: se,
    queueState: O,
    promptSelection: H,
    followupPostInstallPlugin: ee,
    setFollowupPostInstallPlugin: te,
    scrollToBottom: void 0,
    handleQueueEditCancel: W
  }, e[65] = ee, e[66] = W, e[67] = H, e[68] = O, e[69] = re, e[70] = se, e[71] = oe) : oe = e[71];
  const le = oe,
    ce = I.handleGoalEdit;
  let ae;
  e[72] !== o ? (ae = ttb({
    visible: o
  }), e[72] = o, e[73] = ae) : ae = e[73];
  let de;
  e[74] !== n || e[75] !== b || e[76] !== I || e[77] !== X || e[78] !== Q || e[79] !== W || e[80] !== U || e[81] !== H.handleSkillSelectedWithRecencyRefresh || e[82] !== l || e[83] !== o ? (de = be => i8n(ttE, {
    agentReference: n,
    chrome: be,
    draft: b,
    followup: I,
    onCloudFileSelect: X,
    onDrop: Q,
    onQueueEditCancel: W,
    onSkillSelected: H.handleSkillSelectedWithRecencyRefresh,
    nextSendSteers: U,
    reply: l,
    visible: o
  }), e[74] = n, e[75] = b, e[76] = I, e[77] = X, e[78] = Q, e[79] = W, e[80] = U, e[81] = H.handleSkillSelectedWithRecencyRefresh, e[82] = l, e[83] = o, e[84] = de) : de = e[84];
  let ue;
  e[85] !== i || e[86] !== I.handleGoalEdit || e[87] !== ae || e[88] !== de || e[89] !== o ? (ue = i8n(d3c, {
    editorPanelWorkspace: i,
    isActiveSurface: o,
    isProjectChat: !1,
    onGoalEditRequested: ce,
    projectPillsEnabled: !1,
    surface: ae,
    children: de
  }), e[85] = i, e[86] = I.handleGoalEdit, e[87] = ae, e[88] = de, e[89] = o, e[90] = ue) : ue = e[90];
  let pe;
  e[91] !== le || e[92] !== ue ? (pe = i8n(p2c, {
    value: le,
    children: ue
  }), e[91] = le, e[92] = ue, e[93] = pe) : pe = e[93];
  let me;
  e[94] !== i || e[95] !== u || e[96] !== _ || e[97] !== pe ? (me = i8n(y2c, {
    controller: _,
    previewComposerMaxWidthPx: u,
    trayWorkspace: i,
    children: pe
  }), e[94] = i, e[95] = u, e[96] = _, e[97] = pe, e[98] = me) : me = e[98];
  let fe;
  return e[99] !== p || e[100] !== me ? (fe = i8n(DHi, {
    value: p,
    children: me
  }), e[99] = p, e[100] = me, e[101] = fe) : fe = e[101], fe;
}
var dtb,
  htb = L({
    "project-harness-composer.react.js"() {
      "use strict";

      E(), ba(), O3n(), sRi(), zd(), qOs(), o6(), kDe(), pu(), Ltn(), tjs(), a2c(), kd(), Yn(), zf(), xc(), QBn(), h3c(), n7n(), AXe(), v2c(), n2c(), r7n(), B2c(), nPc(), pLc(), rOc(), ntE(), sOc(), ctb(), dtb = t => {};
    }
  });
import { c as r8n } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { Suspense as ptE, use as mtE, useEffect as ptb, useImperativeHandle as ftE, useRef as oOc, useState as gtE, useSyncExternalStore as vtE } from "./react-runtime/react/esm-index-production.js";
import { jsx as NDt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function _tE() {}
function btE(t) {
  return KLc(t.data);
}
function ytE(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.header === r.header && n.status === r.status && n.name === r.name;
  });
}
function mtb(t) {
  const e = r8n(16),
    n = kdt();
  let i;
  e[0] !== t ? (i = new Set(t.flatMap(StE)), e[0] = t, e[1] = i) : i = e[1];
  let r;
  e[2] !== i ? (r = [...i], e[2] = i, e[3] = r) : r = e[3];
  const s = QNn(r);
  let o;
  e[4] !== n || e[5] !== s ? (o = h => {
    const p = n === void 0 || s.length === 0 ? void 0 : NFv(n, s, vtb, h);
    return () => p?.dispose();
  }, e[4] = n, e[5] = s, e[6] = o) : o = e[6];
  const a = o;
  let l;
  e[7] !== n || e[8] !== s ? (l = () => s.map(h => {
    const p = n?.getAgentHeader(h);
    return {
      header: p,
      status: p?.status.value,
      name: p?.name.value
    };
  }), e[7] = n, e[8] = s, e[9] = l) : l = e[9];
  const u = VO(a, l, ytE);
  let d;
  if (e[10] !== t || e[11] !== u || e[12] !== s) {
    let h;
    e[14] !== u ? (h = (f, g) => [f, u[g]?.header], e[14] = u, e[15] = h) : h = e[15];
    const p = new Map(s.map(h));
    d = Web(t, f => p.get(f)), e[10] = t, e[11] = u, e[12] = s, e[13] = d;
  } else d = e[13];
  return d;
}
function StE(t) {
  return t.atWork ? [t.peer.id] : [];
}
function ktE() {
  const t = r8n(4),
    e = Qe($C);
  let n;
  t[0] !== e ? (n = s => {
    const o = new Pt();
    return o.add(e.onDidChangeFocus(s)), o.add(si(Ut.document, "visibilitychange", s)), () => o.dispose();
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== e.hasFocus ? (r = () => e.hasFocus && Ut.document.visibilityState === "visible", t[2] = e.hasFocus, t[3] = r) : r = t[3], vtE(i, r);
}
function wtE(t) {
  const e = t.backgroundComposerData;
  return e?.workflowStatus === Oh.WAITING_FOR_BACKGROUND_WORK ? "parked" : XOs(e) === !0 ? "active" : "settled";
}
function CtE(t) {
  const e = r8n(2);
  let n;
  return e[0] !== t ? (n = NDt(ptE, {
    fallback: NDt(ftb, {
      ...t
    }),
    children: NDt(TtE, {
      ...t
    })
  }), e[0] = t, e[1] = n) : n = e[1], n;
}
function TtE(t) {
  const e = r8n(11),
    {
      transcript: n
    } = t,
    i = mtE(zu(n.load));
  if (i.kind === "refused") {
    let s;
    e[0] !== n ? (s = () => n.reopen(), e[0] = n, e[1] = s) : s = e[1];
    let o;
    e[2] !== i.message || e[3] !== s ? (o = {
      kind: "refused",
      message: i.message,
      reopen: s
    }, e[2] = i.message, e[3] = s, e[4] = o) : o = e[4];
    let a;
    return e[5] !== t || e[6] !== o ? (a = NDt(ftb, {
      ...t,
      status: o
    }), e[5] = t, e[6] = o, e[7] = a) : a = e[7], a;
  }
  let r;
  return e[8] !== i.reference || e[9] !== t ? (r = NDt(EtE, {
    ...t,
    agentReference: i.reference
  }), e[8] = i.reference, e[9] = t, e[10] = r) : r = e[10], r;
}
function ftb(t) {
  const e = r8n(7),
    {
      conversations: n,
      transcript: i,
      status: r
    } = t,
    s = oOc(null);
  let o;
  e[0] !== r || e[1] !== i ? (o = r === void 0 ? void 0 : {
    initialReplay: i.initialReplay,
    status: r
  }, e[0] = r, e[1] = i, e[2] = o) : o = e[2];
  const a = o;
  let l;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = jWs(J7n), e[3] = l) : l = e[3];
  let c;
  return e[4] !== n || e[5] !== a ? (c = NDt(dLc, {
    composer: null,
    conversations: n,
    navigationRef: s,
    onFocusIn: _tE,
    projection: l,
    transcript: a
  }), e[4] = n, e[5] = a, e[6] = c) : c = e[6], c;
}
function EtE(t) {
  const e = r8n(45),
    {
      conversations: n,
      transcript: i,
      agentReference: r,
      confirmedAgentId: s,
      ready: o,
      transcriptRef: a,
      draftRef: l,
      visible: c
    } = t,
    u = O2(r.composerDataHandle, btE),
    d = zl(r, wtE),
    h = d !== "parked" && (u.generating || d === "active");
  let p;
  e[0] !== u.bubbles || e[1] !== i ? (p = i.rowsOf(u.bubbles), e[0] = u.bubbles, e[1] = i, e[2] = p) : p = e[2];
  const f = p,
    {
      missingBodyIds: g
    } = u;
  let _, b;
  e[3] !== g || e[4] !== i ? (_ = () => {
    i.requestBodies(g);
  }, b = [i, g], e[3] = g, e[4] = i, e[5] = _, e[6] = b) : (_ = e[5], b = e[6]), ptb(_, b);
  let y, S;
  e[7] !== f ? (y = () => ({
    latestRequestId: () => wNc(f)
  }), S = [f], e[7] = f, e[8] = y, e[9] = S) : (y = e[8], S = e[9]), ftE(a, y, S);
  const k = zu(i.history);
  let w;
  e[10] !== r || e[11] !== n || e[12] !== i ? (w = () => {
    i.noteRetry(), n.projectHarness.retry(r);
  }, e[10] = r, e[11] = n, e[12] = i, e[13] = w) : w = e[13];
  const I = Geb(u, f, h, k, w),
    A = mtb(u.dispatches),
    P = FLc(f, A),
    M = jWs(I, I.sends, P),
    N = oOc(null),
    O = oOc(null),
    [U, j] = gtE(void 0),
    $ = U === void 0 ? void 0 : {
      quote: M.quoteOf(U),
      target: atb(U, f),
      cancel: () => j(void 0)
    },
    H = zu(r.header.hasUnreadMessages),
    W = ktE();
  let z, K;
  e[14] !== W || e[15] !== s || e[16] !== n || e[17] !== H || e[18] !== c ? (z = () => {
    !H || !W || xWs(c, s, oe => {
      n.projectHarness.markRead(oe);
    });
  }, K = [c, H, W, s, n], e[14] = W, e[15] = s, e[16] = n, e[17] = H, e[18] = c, e[19] = z, e[20] = K) : (z = e[19], K = e[20]), ptb(z, K);
  let G;
  e[21] !== s || e[22] !== n || e[23] !== c ? (G = () => {
    xWs(c, s, oe => {
      n.projectHarness.markRead(oe);
    });
  }, e[21] = s, e[22] = n, e[23] = c, e[24] = G) : G = e[24];
  const Y = G;
  let Q;
  e[25] !== j ? (Q = oe => {
    j(oe), O.current?.focus();
  }, e[25] = j, e[26] = Q) : Q = e[26];
  const X = Q;
  let ee;
  e[27] !== j ? (ee = () => {
    j(void 0), N.current?.scrollToBottom("instant");
  }, e[27] = j, e[28] = ee) : ee = e[28];
  const te = ee;
  let ie;
  e[29] !== r || e[30] !== l || e[31] !== te || e[32] !== o || e[33] !== $ || e[34] !== c ? (ie = NDt(ctE, {
    agentReference: r,
    composerRef: O,
    draftRef: l,
    onSent: te,
    ready: o,
    reply: $,
    visible: c
  }), e[29] = r, e[30] = l, e[31] = te, e[32] = o, e[33] = $, e[34] = c, e[35] = ie) : ie = e[35];
  let re;
  e[36] !== i.initialReplay ? (re = {
    initialReplay: i.initialReplay,
    status: gtb
  }, e[36] = i.initialReplay, e[37] = re) : re = e[37];
  let se;
  return e[38] !== n || e[39] !== Y || e[40] !== X || e[41] !== M || e[42] !== ie || e[43] !== re ? (se = NDt(dLc, {
    composer: ie,
    conversations: n,
    navigationRef: N,
    onFocusIn: Y,
    onReply: X,
    projection: M,
    transcript: re
  }), e[38] = n, e[39] = Y, e[40] = X, e[41] = M, e[42] = ie, e[43] = re, e[44] = se) : se = e[44], se;
}
var gtb,
  vtb,
  _tb = L({
    "project-harness-conversation.react.js"() {
      "use strict";

      E(), Hu(), qn(), Ns(), Ve(), YG(), CL(), AYe(), kd(), zf(), Yn(), FOi(), ux(), nBi(), QNc(), irn(), BJ_(), TLc(), hrn(), $Lc(), QLc(), htb(), sOc(), gtb = {
        kind: "live"
      }, vtb = ["status", "name"];
    }
  });
import { c as ItE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as fGi, jsxs as xtE } from "./react-runtime/react/esm-jsx-runtime-production.js";