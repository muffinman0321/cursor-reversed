function Qfw(t) {
  const {
      vsContext: e,
      messageContext: n,
      standaloneComposerState: i,
      agentReference: r
    } = t,
    s = n.composerDataHandle,
    o = e.workbenchEnvironmentService.isGlass === !0,
    a = e.instantiationService.invokeFunction(M => M.get(oc)),
    l = e.instantiationService.invokeFunction(M => M.get(SR)),
    c = e.instantiationService.invokeFunction(M => M.get(TV)),
    u = e.instantiationService.invokeFunction(M => M.get(yd)),
    d = e.instantiationService.invokeFunction(M => M.get(qCe)),
    h = Fhw(e, a),
    [p, f] = Yt(0),
    g = () => {
      f(M => M + 1);
    },
    b = e.environmentService.isGlass ? sn.filter(e.composerEventService.onDidFinishStreamChatForWorkspace, M => M.workspaceIdentifier.id === e.workspaceContextService.getWorkspace().id) : e.composerEventService.onDidFinishStreamChat,
    y = [e.composerEventService.onDidRegisterNewCodeBlock(g), e.composerEventService.onDidDeleteFileToolCall(g), e.composerEventService.onDidFinishAiEditToolCall(g), b(g)];
  Zn(() => {
    for (const M of y) M.dispose();
  });
  const S = y$e(),
    k = e.instantiationService.invokeFunction(M => M.get(oa)),
    w = new Map(),
    T = M => {
      let N = w.get(M);
      return N === void 0 && (N = S$e(S, () => Yfw(k, M)) ?? (() => {}), w.set(M, N)), N();
    },
    I = Xfw(k, () => r()?.header.id ?? t.resolvedBcId()),
    A = {
      composerDataHandle: s,
      messageContext: n,
      isStandalone: i.isStandalone,
      cloudAgentResubmitGateEnabled: i.cloudAgentResubmitGateEnabled,
      agentReference: r,
      isGlass: o,
      resolvedBcId: t.resolvedBcId,
      firstWithReviewRequestBubbleId: () => {},
      lastWithReviewRequestBubbleId: () => {},
      senderAttributionEnabled: t.senderAttributionEnabled,
      projectFilledBubbleEnabled: t.projectFilledBubbleEnabled,
      agentSender: T,
      parentAgentId: I,
      checkpointRevision: p,
      checkpointReadServices: {
        composerDataService: e.composerDataService,
        composerCodeBlockService: e.composerCodeBlockService
      },
      isExecutionBlockedByReview: () => !1,
      getBubbleIndex: M => e.composerDataService.getComposerBubbleIndex(s(), M),
      getBubble: M => e.composerDataService.getComposerBubble(s(), M),
      isLastHumanBubble: M => {
        const N = n.currentComposer().fullConversationHeadersOnly;
        for (let O = N.length - 1; O >= 0; O--) if (N[O].type === qr.HUMAN) return N[O].bubbleId === M;
        return !1;
      },
      cancelStepKeybindingLabel: () => e.keybindingService.lookupKeybinding(pot)?.getLabel() ?? void 0
    };
  return {
    inputs: A,
    actions: {
      startEditing: (M, N) => {
        N && e.composerModesService.setComposerUnifiedMode(s(), "plan"), n.updateCurrentComposer({
          editingBubbleId: M,
          lastFocusedBubbleId: M
        });
      },
      cancelEditing: M => {
        const N = ws(() => i.isStandalone());
        n.updateCurrentComposer({
          editingBubbleId: void 0,
          lastFocusedBubbleId: void 0,
          selectedBubbleId: N ? void 0 : M
        }), N || sxn({
          composerId: s().data.composerId,
          bubbleId: M
        });
      },
      selectPromptEditMode: M => {
        e.composerModesService.setComposerUnifiedMode(s(), M ?? "agent");
      },
      submitEditedMessage: (M, N) => {
        const O = e.composerDataService.getComposerBubble(s(), M);
        O !== void 0 && Vfw({
          payload: N,
          handle: s(),
          bubbleId: M,
          message: O,
          isCloudAgent: ws(r)?.header?.source === "cloud",
          cloudResubmitGateEnabled: ws(i.cloudAgentResubmitGateEnabled),
          currentBubbleId: ws(() => n.currentComposer().currentBubbleId),
          agentReference: ws(r),
          updateCurrentComposer: U => n.updateCurrentComposer(U),
          vsContext: e
        });
      },
      selectBubble: M => {
        n.updateCurrentComposer({
          selectedBubbleId: M
        }), sxn({
          composerId: s().data.composerId,
          bubbleId: M
        });
      },
      revertToCheckpoint: async M => {
        const N = ws(r);
        if (N) {
          await N.restoreToCheckpoint(M);
          return;
        }
        await e.composerCheckpointService.checkoutToCheckpoint(s(), M);
      },
      checkoutToLatest: () => e.composerCheckpointService.checkoutToLatest(s()),
      stopGenerating: () => {
        const M = e.composerDataService.getPendingUserDecisionGroup(s());
        for (const N of M) N.reject();
        e.composerService.cancelChat(s().data.composerId);
      },
      loadPlanExecutionTitle: async M => {
        const N = st.parse(M),
          O = await e.composerPlanService.getPlanByUri(N),
          U = O.name?.trim();
        if (U) return U;
        const j = O.body?.trim();
        return j ? e.composerPlanService.getPlanTitle(j) : void 0;
      },
      revertPlanExecution: async (M, N) => {
        let O;
        if (N) try {
          O = st.parse(N);
        } catch {
          O = void 0;
        }
        await Wfw({
          bubbleId: M,
          composerDataHandle: s(),
          planUri: O,
          vsContext: e
        });
      },
      redoPlanExecution: () => Gfw({
        composerDataHandle: s(),
        vsContext: e
      }),
      onPlaceholderDisplayed: M => {
        ws(() => n.currentComposer().onPlaceholderDisplayed)?.(M).catch(() => {});
      },
      openHumanMessageLink: (M, N) => {
        vgl(h, N, M);
      },
      openSubscriptionEventUrl: M => {
        wie(a, M, {
          openExternal: !0
        });
      },
      openSlackUserMention: M => {
        dew(M, N => e.hostService.cursorHasExternalProtocolHandler(N)).then(N => wie(a, N, {
          openExternal: !0
        }));
      },
      onMentionChipAction: (M, N) => {
        yVl(M, void 0, h, N);
      },
      onCommandChipClick: M => {
        const N = fdv(ws(r), {
          commandService: e.commandService,
          cursorRulesService: l,
          cursorCommandsService: c,
          openerService: a,
          environmentService: e.workbenchEnvironmentService,
          workspaceContextService: e.workspaceContextService,
          pathService: u,
          composerFileService: e.composerFileService
        });
        N && _gl(M, N);
      },
      isCommandChipClickable: M => ZAf(M, c),
      mentionChipResolve: M => {
        const N = wVl(M, d);
        return {
          ...Atw(M, N),
          statusDot: void 0
        };
      },
      buildGlassPromptMenuSections: (M, N, O) => {
        const U = ws(() => n.currentComposer()),
          j = e.composerDataService.getComposerBubble(s(), M),
          $ = ahv({
            composer: U,
            bubbleId: M,
            isLastHumanMessage: ws(() => A.isLastHumanBubble(M))
          });
        return jmw({
          clipboardService: e.clipboardService,
          notificationService: e.notificationService,
          promptText: j?.text ?? "",
          promptRichText: j?.richText,
          requestId: $,
          selectedText: N,
          addToChat: TYg({
            selectedText: N,
            chatSelectionAddToChatService: O,
            keybindingService: e.keybindingService,
            targetWindow: e.window
          })
        });
      },
      reportAutoRoutingResultFeedback: (M, N, O) => {
        const U = ws(() => n.currentComposer()),
          j = e.instantiationService.invokeFunction($ => $.get(Ql));
        kew(j, {
          requestId: ahv({
            composer: U,
            bubbleId: M,
            isLastHumanMessage: ws(() => A.isLastHumanBubble(M))
          }),
          displayedModelLabel: N,
          rating: O,
          source: o ? "glass" : "ide"
        });
      },
      openImageViewer: (M, N) => {
        Fmw({
          images: M,
          initialIndex: N,
          instantiationService: e.instantiationService,
          portalElement: e.portalElement
        });
      },
      openVideo: M => {
        const N = SPn(M.path, M.loadedAt);
        LQt({
          videoUrl: N,
          title: M.name,
          onVideoContextMenu: O => tKg({
            contextMenuService: e.contextMenuService,
            event: O,
            sections: LEs({
              kind: "video",
              src: N
            }, {
              instantiationService: e.instantiationService,
              artifactAgentId: void 0,
              agentReference: ws(r)
            }),
            portalElement: e.portalElement
          }),
          instantiationService: e.instantiationService,
          portalElement: e.portalElement
        });
      }
    },
    editServices: {
      workbench: {
        workspaceIdentifier: e.workspaceContextService.getWorkspace(),
        displayName: "Edit",
        instantiationService: e.instantiationService
      },
      modelConfigService: e.modelConfigService,
      reactiveStorageService: e.reactiveStorageService,
      commandService: e.commandService
    }
  };
}
var Zfw = L({
  "createComposerHumanRowRuntime.js"() {
    "use strict";

    E(), _i(), ju(), Sn(), qt(), kc(), ul(), WPe(), xw(), kie(), sh(), LJ(), bUl(), OQt(), PVl(), $mw(), BEt(), SVl(), nAs(), Hjl(), LC(), FEt(), Bg(), jc(), bZg(), zZg(), wut(), tIs(), qfw(), Kfw();
  }
});
function Jfw(t) {
  const e = Qr(t.scrollElement),
    n = t.scrollElement.querySelector(Qpv) ?? t.scrollElement,
    i = fFi(e.getComputedStyle(n), "normal"),
    r = fFi(e.getComputedStyle(t.scrollElement.querySelector("h1") ?? n), "normal"),
    s = fFi(e.getComputedStyle(t.scrollElement.querySelector("h2") ?? n), "normal"),
    o = fFi(e.getComputedStyle(t.scrollElement.querySelector("pre, code") ?? n), "pre-wrap"),
    a = t.scrollElement.querySelector("li") ?? n,
    l = fFi(e.getComputedStyle(a, "::marker"), "normal"),
    c = JSON.stringify([t.identityKey, i, r, s, o, l]);
  return Jws({
    contentWidthPx: egw(t.contentWidthPx, "Composer geometry content width"),
    typography: {
      epoch: k8g(c),
      body: i,
      heading1: r,
      heading2: s,
      code: o,
      marker: l
    },
    zoomFactor: E8(e),
    dprBucket: Math.round(e.devicePixelRatio * 100) / 100,
    schemaVersion: Xpv
  });
}
function fFi(t, e) {
  const n = Number.parseFloat(t.fontSize) || 14,
    i = Number.parseFloat(t.lineHeight) || n * 1.2,
    r = t.letterSpacing === "normal" ? 0 : Number.parseFloat(t.letterSpacing) || 0;
  return {
    font: t.font.trim().length > 0 ? t.font : `${t.fontWeight || "400"} ${n}px ${t.fontFamily || "sans-serif"}`,
    lineHeightPx: i,
    letterSpacingPx: r,
    whiteSpace: t.whiteSpace === "pre-wrap" ? "pre-wrap" : e,
    wordBreak: t.wordBreak === "keep-all" ? "keep-all" : "normal",
    overflowWrap: t.overflowWrap === "break-word" ? "break-word" : "normal",
    fontKerning: "none",
    fontVariantLigatures: "none"
  };
}
function egw(t, e) {
  if (!Number.isFinite(t) || t < 0) throw new RangeError(`${e} must be finite and non-negative, got ${t}`);
  return t;
}
var Xpv,
  Qpv,
  tgw = L({
    "composerGeometryEpoch.js"() {
      "use strict";

      E(), eOi(), R_(), qn(), Xpv = 1, Qpv = ".aislash-editor-input-readonly, .markdown-root, [data-message-kind]";
    }
  });
function ngw(t) {
  const e = new Pt(),
    n = new Set();
  let i = 0,
    r = !1,
    s;
  const o = () => {
    if (!r) {
      i += 1;
      for (const c of n) c();
    }
  };
  e.add(t.themeService.onDidColorThemeChange(o)), e.add(t.configurationService.onDidChangeConfiguration(o));
  const a = Dse(t.targetWindow);
  e.add(GAe(c => {
    c === a && o();
  })), t.targetWindow.addEventListener("resize", o);
  const l = t.targetWindow.document.fonts;
  return l?.addEventListener("loadingdone", o), {
    subscribe: c => r ? () => {} : (n.add(c), () => {
      n.delete(c);
    }),
    getRevision: () => i,
    capture: (c, u) => {
      if (s !== void 0 && s.revision === i && s.contentWidthPx === u) return s.epoch;
      const d = Jfw({
        scrollElement: c,
        contentWidthPx: u,
        identityKey: t.identityKey
      });
      return s = {
        revision: i,
        contentWidthPx: u,
        epoch: d
      }, d;
    },
    invalidate: o,
    dispose: () => {
      r || (r = !0, t.targetWindow.removeEventListener("resize", o), l?.removeEventListener("loadingdone", o), n.clear(), e.dispose());
    }
  };
}
var igw = L({
  "composerGeometryEpochController.js"() {
    "use strict";

    E(), R_(), Ns(), Ve(), tgw();
  }
});
function Zpv(t) {
  let e = 0;
  for (let n = t.length - 1; n >= 0; n -= 1) {
    const i = t[n];
    if (i !== void 0 && v_i(i) && !A_e(i)) {
      e = n + 1;
      break;
    }
  }
  return e = Math.max(e, t.length - tmv), t.slice(e);
}
function rgw(t) {
  const e = new Set();
  for (const n of Zpv(t)) if (!(n.kind === "workGroup" && n.presentation !== "project")) for (const i of n.sourceIds) e.add(i);
  return [...e];
}
function sgw(t) {
  const e = new Set(t.activeToolBubbleIds);
  for (const n of t.generatingBubbleIds) e.add(n);
  return rgw(t.rows).filter(n => e.has(n));
}
function ogw(t) {
  const e = Zpv(t.rows),
    n = VTs(t.activeTailBubbleIds.map(d => t.getBubbleSnapshot(d))),
    i = lgw(e, n),
    r = uvp(i, t.previousApprovalEntryId),
    s = hvp(i),
    o = r ? [...s, r.row] : s,
    a = sRa(o),
    l = rRa({
      isConversationGenerating: t.isConversationGenerating,
      planningSnapshot: t.planningSnapshot ?? V_i,
      rows: o
    }),
    c = t.showsCloudOptimisticPlanningRow === !0 && l?.priority === "planning" || Uvp({
      status: l,
      isCloudAgent: t.isCloudAgent,
      hasStreamedAgentContent: t.hasStreamedAgentContent,
      hasActiveWorktreeSetup: t.hasActiveWorktreeSetup,
      hasTrailingSubmittedSteer: a
    }) ? void 0 : l,
    u = c === void 0 ? void 0 : Pz0({
      rows: o,
      status: c,
      isActivityGroupExpanded: t.isActivityGroupExpanded
    });
  return {
    approval: r,
    tailStatus: c,
    tailStatusHostRowId: u?.kind === "planningInGroup" || u?.kind === "statusInProjectGroup" || u?.kind === "statusInTurnActions" ? u.rowId : void 0
  };
}
function agw(t, e) {
  return Jpv(t.approval, e.approval) && iRa(t.tailStatus, e.tailStatus) && t.tailStatusHostRowId === e.tailStatusHostRowId;
}
function lgw(t, e) {
  return t.map(n => s6i(n, e));
}
function Jpv(t, e) {
  return t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.row.entry.id === e.row.entry.id && t.queuedBehind === e.queuedBehind && emv([...t.row.sourceIds], [...e.row.sourceIds]);
}
function emv(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
var tmv,
  nmv,
  imv,
  cgw = L({
    "composerTranscriptTailState.js"() {
      "use strict";

      E(), Rt(), ju(), Ve(), KTs(), o6i(), tmv = 64, nmv = {
        approval: void 0,
        tailStatus: void 0,
        tailStatusHostRowId: void 0
      }, imv = class extends at {
        constructor(t, e) {
          super(), this.transcriptSource = t, this.onStateInvalidated = e, this.state = nmv, this.hasStreamedAgentContent = !1, this.approvalContentInvalidated = !1, this.subscription = this._register(new ei()), this.subscriptionBubbleIds = [], this.handleBubbleChange = () => {
            const n = this.inputs;
            if (n === void 0) return;
            const i = this.transcriptSource.getHeadersSnapshot(),
              r = {
                ...n,
                headers: i.headers,
                generatingBubbleIds: i.generatingBubbleIds,
                isConversationGenerating: i.isGenerating
              },
              s = this.collectActiveTailBubbleIds(r),
              o = this.derive(r, s);
            this.renewSubscription(s), this.approvalContentInvalidated = o.approval !== void 0, (this.approvalContentInvalidated || !agw(this.state, o)) && this.onStateInvalidated();
          };
        }
        update(t) {
          this.hasStreamedAgentContent || (this.hasStreamedAgentContent = t.headers.some(a => a.type === qr.AI && (a.grouping?.hasText === !0 || a.grouping?.hasThinking === !0)));
          const e = this.state;
          this.inputs = t;
          const n = this.collectActiveTailBubbleIds(t);
          this.state = this.derive(t, n), this.renewSubscription(n);
          const i = new Set();
          (this.approvalContentInvalidated || !Jpv(e.approval, this.state.approval)) && i.add($_i), this.approvalContentInvalidated = !1;
          const r = !iRa(e.tailStatus, this.state.tailStatus);
          r && i.add(z_i);
          const s = e.tailStatusHostRowId,
            o = this.state.tailStatusHostRowId;
          if (s !== o || r) for (const a of [s, o]) a !== void 0 && i.add(a);
          return {
            state: this.state,
            changedRowIds: i
          };
        }
        getState() {
          return this.state;
        }
        derive(t, e) {
          return ogw({
            rows: t.rows,
            activeTailBubbleIds: e,
            getBubbleSnapshot: n => this.transcriptSource.getBubbleSnapshot(n),
            isConversationGenerating: t.isConversationGenerating,
            previousApprovalEntryId: this.state.approval?.row.entry.id,
            isCloudAgent: t.isCloudAgent,
            hasStreamedAgentContent: this.hasStreamedAgentContent,
            hasActiveWorktreeSetup: t.hasActiveWorktreeSetup,
            isActivityGroupExpanded: t.isActivityGroupExpanded,
            planningSnapshot: t.planningSnapshot,
            showsCloudOptimisticPlanningRow: t.showsCloudOptimisticPlanningRow
          });
        }
        collectActiveTailBubbleIds(t) {
          return sgw({
            rows: t.rows,
            activeToolBubbleIds: this.transcriptSource.getActiveToolBubbleIds(),
            generatingBubbleIds: t.generatingBubbleIds
          });
        }
        renewSubscription(t) {
          const e = [...t].sort();
          emv(this.subscriptionBubbleIds, e) || (this.subscriptionBubbleIds = e, this.subscription.value = e.length === 0 ? void 0 : this.transcriptSource.subscribeBubbles(e, this.handleBubbleChange));
        }
      };
    }
  });
function ugw(t, e) {
  const n = t?.content.kind === "transcript" ? t.content.row : void 0;
  return n?.kind === "workGroup" && e.kind === "workGroup" && (n.state.kind !== e.state.kind || n.runningTaskCount !== e.runningTaskCount || n.runningTaskStatus !== e.runningTaskStatus || n.progressStatus !== e.progressStatus || n.projectInitialization !== e.projectInitialization || n.state.durationMs !== e.state.durationMs);
}
function dgw(t, e) {
  const {
    conversationDensity: n,
    showWorkInProgressHeader: i,
    includeEndOfTurnSummary: r,
    showRoutedModelInWorkHeader: s,
    hideHumanMessages: o,
    useProjectWorkGrouping: a,
    useProjectTranscriptPresentation: l,
    floatSteers: c,
    filledHumanBubbles: u,
    ...d
  } = t;
  return n === e.conversationDensity && i === e.showWorkInProgressHeader && r === e.includeEndOfTurnSummary && s === e.showRoutedModelInWorkHeader && o === e.hideHumanMessages && a === e.useProjectWorkGrouping && l === e.useProjectTranscriptPresentation && c === e.floatSteers && u === e.filledHumanBubbles;
}
function hgw(t) {
  const {
    currentBubbleIds: e,
    editingBubbleIds: n,
    selectedBubbleIds: i,
    findBubbleIds: r,
    ...s
  } = t;
  return {
    currentBubbleIds: [...new Set(e)].sort(),
    editingBubbleIds: [...new Set(n)].sort(),
    selectedBubbleIds: [...new Set(i)].sort(),
    findBubbleIds: [...new Set(r)].sort()
  };
}
function pgw(t, e) {
  const {
    currentBubbleIds: n,
    editingBubbleIds: i,
    selectedBubbleIds: r,
    findBubbleIds: s,
    ...o
  } = t;
  return UKe(n, e.currentBubbleIds) && UKe(i, e.editingBubbleIds) && UKe(r, e.selectedBubbleIds) && UKe(s, e.findBubbleIds);
}
function mgw(t, e) {
  const {
    rowId: n,
    sourceRevision: i,
    epochId: r,
    heightPx: s,
    ...o
  } = t;
  return n === e.rowId && i === e.sourceRevision && r === e.epochId && s === e.heightPx;
}
function fgw(t, e) {
  return t !== void 0 && Jh(t.content, e.content);
}
function ggw(t, e) {
  return !(t.pairIndex !== e.pairIndex || t.estimatedHeightPx !== e.estimatedHeightPx || t.stickyEligible !== e.stickyEligible || t.collapseStableKey !== e.collapseStableKey || t.content.kind !== e.content.kind || !UKe(t.bubbleIds, e.bubbleIds) || !UKe(t.requiredBubbleIds, e.requiredBubbleIds) || e.content.kind === "fixed-geometry" && t.content.kind === "fixed-geometry" && t.content.heightPx !== e.content.heightPx || e.content.kind === "transcript" && t.content.kind === "transcript" && t.content.surfacedApprovalQueuedBehind !== e.content.surfacedApprovalQueuedBehind);
}
function vgw(t) {
  const e = new Map();
  for (const n of t) if (!(n.content.kind !== "transcript" || n.content.row.kind !== "workGroup")) for (const i of n.content.row.sourceIds) {
    const r = e.get(i);
    r === void 0 ? e.set(i, [n.rowId]) : r.push(n.rowId);
  }
  return e;
}
function _gw(t, e) {
  return _Ke.planeDescriptorRowsVisited += t.length, t.length === e.length && t.every((n, i) => n.rowId === e[i]?.rowId && n.estimatedHeightPx === e[i]?.estimatedHeightPx);
}
function UKe(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function orR(t) {}
function bgw(t, e) {
  const n = new Set();
  let i;
  for (const r of t) {
    const s = e.get(r);
    s !== void 0 && (n.add(s.runId), s.status !== void 0 && (i = s.status));
  }
  return n.size === 0 ? {
    runningTaskCount: void 0,
    runningTaskStatus: void 0
  } : {
    runningTaskCount: n.size,
    runningTaskStatus: i
  };
}