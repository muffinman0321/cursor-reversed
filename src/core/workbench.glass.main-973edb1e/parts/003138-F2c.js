function F2c({
  trayWorkspace: t,
  agentReference: e,
  parentAgentId: n,
  dismissalStorageWorkspace: i,
  doneSectionEnabled: r,
  projectRecentsEnabled: s = !1,
  followupAgentId: o,
  isViewingSubagent: a = !1,
  onSelectAgent: l,
  onExpandPreviewToChat: c,
  openSubagentsInChatDirectly: u = !1,
  directOpenPanesRootAgentId: d,
  allowExpandWithoutRows: h = !1,
  questionnaireTrayMounted: p = !1,
  commandBridgeEnabled: f = !0,
  onDidOpenPreview: g,
  onDidClosePreview: _,
  onPreviewBackFromRoot: b
}) {
  const y = Qe(oa),
    S = Qe(no),
    k = n === void 0 ? void 0 : y.getAgentHeader(n),
    w = QxT({
      doneSectionEnabled: r,
      parentAgentHeader: k,
      projectRecentsEnabled: s
    }),
    T = dRT(t, n, e != null && e.header.id === n ? e.composerDataHandle : void 0),
    I = pRT(t, e, n, w, T),
    A = I.childAgentIds,
    P = Cx0(n) ?? "",
    [M, N] = bN({
      key: r ? P : "",
      storageMode: "application",
      defaultValue: V7_,
      decode: TRT
    }),
    O = r && i !== void 0 ? s ? "active" : "completed" : void 0,
    [U, j] = yjs(null),
    $ = U !== null && U === n,
    [H, W] = yjs(null),
    z = H !== null,
    [K, G] = yjs(null),
    Y = o ?? n,
    [Q, X] = yjs(Y);
  Q !== Y && (X(Y), W(null), G(null));
  const ee = gRT({
      agentReference: e,
      canonicalIdByAlias: I.canonicalIdByAlias,
      childAgentIds: A,
      cloudChildHeaderIndex: I.cloudChildHeaderIndex,
      cloudChildIds: I.cloudChildIds,
      doneSectionEnabled: r,
      projectWorkerIds: I.projectWorkerIds,
      projectWorkerMembershipPending: I.projectWorkerMembership?.resolution === "pending",
      projectWorkerPlacementById: I.projectWorkerPlacementById,
      projectRecentsEnabled: s,
      resolveCompletedCloudReview: !s,
      parentAgentId: n,
      parentConversation: I.parentConversation,
      parentComposerSnapshot: T,
      resolveRowDetails: $ || z,
      trayWorkspace: t
    }),
    te = jHi(() => uAT(ee.model, M, {
      doneSectionEnabled: r,
      includeAllCompletedGroups: s
    }), [M, r, s, ee.model]),
    ie = j7_(te),
    re = iAT(te),
    se = ie || h;
  !se && U !== null && j(null);
  const oe = se && $,
    le = dH(Tt => {
      j(Tt && se ? n ?? null : null);
    }, [se, n]),
    ce = dH(() => {
      le(!oe);
    }, [oe, le]),
    ae = dH(() => {
      le(!1);
    }, [le]),
    de = jo(H),
    ue = z7_(0),
    pe = z7_(void 0),
    me = dH(() => {
      ue.current += 1, pe.current?.dispose(!0);
    }, []);
  CRT(() => (ue.current += 1, () => pe.current?.dispose(!0)), [Y]);
  const fe = BHi(H),
    be = jHi(() => {
      const Tt = ee.rows.find(Gt => Gt.id === fe?.agentId);
      return Tt === void 0 ? void 0 : S7_(Tt).environmentIcon;
    }, [fe?.agentId, ee.rows]),
    ge = dH(() => BHi(de.current) ?? null, [de]),
    _e = dH(Tt => {
      BHi(de.current)?.agentId === Tt && (me(), de.current = null, W(null), le(!1), _?.());
    }, [me, _, de, le]),
    Ee = dH(Tt => {
      const Gt = Tt.trim();
      Gt.length !== 0 && N(jt => jt.includes(Gt) ? jt : [...jt, Gt]);
    }, [N]),
    {
      allowRow: ye,
      openCompletedCloudChanges: Te,
      openCompletedCloudDesktop: Ce,
      stopRow: De,
      stopRows: Re,
      unparentRow: Me,
      viewPlan: Fe
    } = vRT({
      state: ee,
      parentAgentId: n,
      onSelectAgent: l,
      setExpanded: le,
      dismissStaleRow: O !== void 0 ? Ee : void 0
    }),
    we = I.projectWorkerMembership,
    $e = dH(Tt => FxT(Tt.id, we), [we]),
    Le = dH(Tt => {
      me(), W(null), _?.(), l(Tt.id, {
        resetSelectedSubagent: !0
      }), le(!1);
    }, [me, _, l, le]),
    qe = dH(Tt => {
      const jt = (H?.navigationStack ?? []).at(-2)?.agentId ?? o ?? n;
      return AxT({
        agentRepositoryService: y,
        childComposerId: Tt,
        composerDataService: S,
        parentComposerId: jt
      });
    }, [y, S, o, n, H]),
    Ue = jHi(() => ({
      getActiveEntry: ge,
      ensureParentLink: qe,
      closeOnSubmitted: _e
    }), [_e, qe, ge]),
    Pe = jo(I.parentConversation),
    Oe = T.childComposerIds;
  wRT(() => () => {
    Pe.current = D2c;
  }, [Pe]);
  const Je = dH(Tt => n === void 0 ? !1 : A.includes(Tt) || Pe.current.cloudChildIds.includes(Tt) || Oe.includes(Tt) || y.getAgentHeader(Tt)?.subagentParentId?.trim() === n, [y, A, n, Oe, Pe]),
    it = dH(Tt => {
      if (d === void 0) return !1;
      const Gt = y.getAgentHeader(Tt);
      return Gt !== void 0 && QB_({
        rootAgentId: d,
        header: Gt,
        agentRepositoryService: y,
        composerDataService: S
      }) === "descendant";
    }, [y, S, d]),
    rt = dH(Tt => u && (it(Tt) || Je(Tt)), [it, Je, u]),
    Ke = dH((Tt, Gt) => {
      const jt = ++ue.current;
      pe.current?.dispose(!0), (async () => {
        try {
          await qe(Tt), await xxT({
            agentId: Tt,
            composerDataService: S,
            initialPrompt: Gt?.initialPrompt,
            initialPromptTaskToolCallId: Gt?.initialPromptTaskToolCallId
          });
        } catch (Wt) {
          Sr(Wt);
        }
        if (ue.current !== jt) return;
        if (y.getAgentHeader(Tt) === void 0) {
          const Wt = new Al();
          pe.current = Wt;
          const nn = await dxT({
            agentRepositoryService: y,
            agentId: Tt,
            token: Wt.token
          });
          if (Wt.dispose(), !nn || ue.current !== jt) return;
        }
        c ? c(Tt, {
          forceSplit: Gt?.forceSplit
        }) : l(Tt, {
          preserveEditorPanelVisibility: !0,
          resetSelectedSubagent: !0
        });
        const Ft = de.current !== null;
        de.current = null, W(null), Ft && _?.();
      })();
    }, [y, S, qe, _, c, l, de]),
    nt = dH((Tt, Gt) => {
      if (rt(Tt.id)) {
        Ke(Tt.id, {
          forceSplit: Gt?.forceSplit
        });
        return;
      }
      if (fe?.agentId === Tt.id) {
        me(), W(null);
        return;
      }
      me(), le(!0), g?.("tray"), W(w2c({
        agentId: Tt.id,
        agentName: Tt.name,
        environment: Tt.environment
      }, "tray"));
    }, [fe?.agentId, me, g, Ke, le, rt]),
    ze = dH(Tt => {
      le(!1), G(Tt.id);
    }, [le]),
    ct = p ? ze : nt,
    ht = z ? fe?.agentId ?? null : K,
    xe = uDe(jHi(() => rAT(ee.rows), [ee.rows])),
    lt = dH(() => {
      me(), W(null), _?.();
    }, [me, _]),
    He = dH(() => {
      me();
      const Tt = H !== null && H.navigationStack.length <= 1;
      W(Gt => Gt && DxT(Gt)), Tt && b?.();
    }, [me, b, H]),
    Ne = dH(() => {
      const Tt = fe?.agentId;
      if (Tt) {
        (async () => {
          try {
            await qe(Tt);
          } catch (Gt) {
            Sr(Gt);
          }
          c ? c(Tt) : l(Tt, {
            preserveEditorPanelVisibility: !0,
            resetSelectedSubagent: !0
          }), me(), W(null), _?.();
        })();
        return;
      }
      me(), W(null), _?.();
    }, [fe?.agentId, qe, me, _, c, l]),
    tt = dH(Tt => {
      const Gt = Tt.trim();
      O === void 0 || Gt.length === 0 || !(O === "active" ? te.activeGroups : te.completedGroups).some(Wt => Wt.topLevel.id === Gt && _7_(Wt)) || N(Wt => Wt.includes(Gt) ? Wt : [...Wt, Gt]);
    }, [O, te.activeGroups, te.completedGroups, N]),
    ot = dH(({
      composerId: Tt,
      name: Gt,
      initialPrompt: jt,
      initialPromptTaskToolCallId: Ft,
      environment: Wt
    }) => {
      const nn = n === void 0 ? Tt : GAn(y.getAgentHeader(n)?.conversationState.value, Tt);
      if (a) {
        me(), W(null), le(!1), l(nn, {
          resetSelectedSubagent: !0
        });
        return;
      }
      if (rt(nn)) {
        le(!1), Ke(nn, {
          initialPrompt: jt,
          initialPromptTaskToolCallId: Ft
        });
        return;
      }
      if (fe?.agentId === nn) {
        me(), W(null), _?.();
        return;
      }
      const tn = ++ue.current;
      (async () => {
        try {
          await qe(nn);
        } catch (gn) {
          Sr(gn);
        }
        ue.current === tn && (le(!1), g?.("standalone"), W(gn => n7_({
          current: gn,
          entry: {
            agentId: nn,
            agentName: Gt,
            initialPrompt: jt,
            initialPromptTaskToolCallId: Ft,
            environment: Wt
          },
          openSource: "standalone"
        })));
      })();
    }, [fe?.agentId, y, qe, me, a, _, g, l, Ke, n, le, rt]);
  du("openSubagentPreviewInAgentsTrayRequested", ot, {
    enabled: f
  });
  const gt = dH(Tt => {
    const Gt = de.current;
    if (BHi(Gt)?.agentId === Tt) return;
    if (me(), Tt === void 0) {
      de.current = null, W(null), _?.();
      return;
    }
    const jt = y.getAgentHeader(Tt),
      Ft = MxT({
        current: Gt,
        entry: {
          agentId: Tt,
          agentName: jt?.name.value?.trim() || "Subagent",
          environment: wc(Tt) ? "cloud" : "local"
        }
      });
    Gt === null && (le(!1), g?.("standalone")), de.current = Ft, W(Ft);
  }, [y, me, _, g, de, le]);
  SRT({
    parentAgentId: n,
    enabled: f,
    activePreviewAgentId: fe?.agentId,
    onRestore: gt
  });
  const pt = (ie || h && oe) && !z,
    mt = oe && !z,
    bt = z || oe,
    Et = fjs(te.activeGroups) > 0 ? te.summaryLabel : null;
  return jHi(() => ({
    model: te,
    preview: H,
    previewEnvironmentIcon: be,
    expanded: oe,
    hasRows: ie,
    previewOpen: z,
    pillVisible: pt,
    expandedTrayVisible: mt,
    followupTrayVisible: bt,
    hasRunningChildWork: re,
    questionnaireAgentId: ht,
    waitingCloudChildIds: xe,
    statusLabel: Et,
    summaryLabel: te.summaryLabel,
    dismissibleSection: O,
    followupPreview: Ue,
    setExpanded: le,
    collapseExpanded: ae,
    toggleExpanded: ce,
    openAgent: Le,
    openCompletedCloudChanges: Te,
    openCompletedCloudDesktop: Ce,
    getUnparentRowAvailability: $e,
    unparentRow: Me,
    openOrPreviewRow: nt,
    backFromPreview: He,
    closePreview: lt,
    expandPreviewToChat: Ne,
    stopRow: De,
    stopRows: Re,
    dismissRow: tt,
    allowRow: ye,
    answerRow: ct,
    viewPlan: Fe
  }), [ye, ct, He, ae, lt, O, tt, Ne, oe, mt, bt, $e, re, ie, Le, Te, Ce, nt, Me, pt, H, be, z, ht, xe, le, te, Et, De, Re, Ue, ce, Fe]);
}
var V7_,
  B2c = L({
    "subagent-tray.controller.react.js"() {
      "use strict";

      E(), Rt(), mp(), fo(), bi(), Hl(), ul(), F_(), k1(), HF(), Yn(), s4n(), Mee(), KAt(), JB_(), t7_(), RxT(), i7_(), k7_(), hDt(), pjs(), G7_(), kRT(), P7_(), V7_ = [];
    }
  });
function _in(t, e) {
  const n = typeof e == "string" ? e : t === 1 ? e.one : e.other;
  return `${t} ${n}`;
}
var $Hi = L({
  "list-tray-title.js"() {
    "use strict";

    E();
  }
});
import { c as K7_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as ERT } from "./react-runtime/react/esm-index-production.js";
import { jsx as U2c } from "./react-runtime/react/esm-jsx-runtime-production.js";
function j2c(t) {
  const e = K7_(6),
    [n, i] = ERT(gjs),
    r = Math.min(n, t),
    s = Math.min(t - r, NAt);
  let o;
  e[0] !== r ? (o = () => i(r + NAt), e[0] = r, e[1] = o) : o = e[1];
  let a;
  return e[2] !== s || e[3] !== o || e[4] !== r ? (a = {
    visibleCount: r,
    nextPageCount: s,
    showMore: o
  }, e[2] = s, e[3] = o, e[4] = r, e[5] = a) : a = e[5], a;
}
function Sjs(t) {
  const e = K7_(6),
    {
      ariaLabel: n,
      onShowMore: i,
      revealedCount: r
    } = t;
  let s, o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = U2c(Jt, {
    color: "tertiary",
    children: NCs
  }), o = U2c("span", {
    "aria-hidden": !0,
    className: "glass-ncpac4 glass-2lah0s"
  }), e[0] = s, e[1] = o) : (s = e[0], o = e[1]);
  let a;
  return e[2] !== n || e[3] !== i || e[4] !== r ? (a = U2c(gi.Row, {
    "aria-label": n,
    label: s,
    leading: o,
    onClick: i
  }, r), e[2] = n, e[3] = i, e[4] = r, e[5] = a) : a = e[5], a;
}
var kjs = L({
  "list-tray-more-row.react.js"() {
    "use strict";

    E(), Rt(), zO(), hDt();
  }
});
import { c as IRT } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Y7_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function X7_(t) {
  const e = IRT(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = Y7_("div", {
    className: "glass-13ly8rp glass-1xpa7k glass-cnij5n glass-1uhho1l",
    children: Y7_(Jt, {
      color: "secondary",
      rootStyle: Q7_.label,
      children: n
    })
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var Q7_,
  Z7_ = L({
    "tray-section-subheader.react.js"() {
      "use strict";

      E(), Rt(), Q7_ = {
        label: {
          kLWn49: "glass-1ja60sm",
          $$css: !0
        }
      };
    }
  });
function wjs(t) {
  return typeof t == "string" ? t.length : 0;
}
function xRT(t) {
  if (t === void 0) return 0;
  let e = wjs(t.text);
  e += wjs(t.thinking?.text);
  for (const n of t.allThinkingBlocks ?? []) e += wjs(n?.text);
  return e += wjs(t.toolFormerData?.rawArgs), e;
}
function ART(t, e) {
  return t === void 0 ? "unknown" : jf(t) ? "project_root" : qat(t.subagentParentId?.trim()) && e !== "project_pane" ? "top_level" : t.subagentTypeName === void 0 ? "project_worker" : "subagent";
}
function RRT(t) {
  const e = as(),
    n = vt(() => {
      if (t.agentReference() === void 0) return 0;
      const c = t.composerDataHandle()?.data;
      return c === void 0 || (t.resolvedBcId() ?? c.createdFromBackgroundAgent?.bcId) === void 0 ? 0 : Reflect.ownKeys(c.conversationMap).filter(d => typeof d == "string").length;
    });
  let i, r;
  const s = new ei();
  let o;
  const a = () => {
      s.clear(), o = void 0, i !== void 0 && (_m0({
        agentId: i,
        metricsService: e.metricsService
      }), i = void 0, r = void 0);
    },
    l = () => {
      const c = o;
      o = void 0, !(c === void 0 || c.agentId !== i) && bm0({
        agentId: c.agentId,
        isSubagent: c.isSubagent,
        host: c.host,
        agentKind: c.agentKind,
        snapshot: c.snapshot,
        metricsService: e.metricsService,
        diagnosticLogger: c.diagnosticLogger
      });
    };
  jn(() => {
    const c = t.composerDataHandle()?.data,
      u = t.agentReference(),
      d = t.resolvedBcId() ?? c?.createdFromBackgroundAgent?.bcId,
      h = t.streamUiTelemetryHost();
    if (h === void 0 || d === void 0 || u === void 0 || c === void 0) {
      a();
      return;
    }
    const p = c.fullConversationHeadersOnly.length,
      f = c.fullConversationHeadersOnly[p - 1],
      g = f ? c.conversationMap[f.bubbleId] : void 0,
      _ = typeof g?.text == "string" ? g.text.length : 0,
      b = xRT(g),
      y = g?.toolFormerData?.status ?? "none",
      S = c.generatingBubbleIds?.length ?? 0,
      k = c.status ?? "unknown",
      w = ws(() => qV(c)),
      T = ART(u.header, h),
      I = y8f(p),
      A = M => {
        ws(() => {
          e.cursorAuthenticationService.privacyMode() || e.structuredLogService.info("background_composer", "ComposerPane: cloud stream UI discrepancy episode", {
            subkey: "cloud_stream_ui_discrepancy",
            bcId: d,
            agentId: d,
            composerId: c.composerId,
            durationMs: M.durationMs,
            terminalState: M.terminalState,
            dominantReason: M.dominantReason,
            streamUpdateCount: M.streamUpdateCount,
            adapterProcessedCount: M.adapterProcessedCount,
            droppedOrSuppressedCount: M.droppedOrSuppressedCount,
            checkpointHydrationCount: M.checkpointHydrationCount,
            uiObservedProgressCount: M.uiObservedProgressCount,
            maxDrainLagMs: M.maxDrainLagMs,
            maxQueueDepth: M.maxQueueDepth,
            isSubagent: M.isSubagent,
            bubbleCountBucket: M.bubbleCountBucket,
            visibleCheckpointHydrationEnabled: M.visibleCheckpointHydrationEnabled,
            lastStreamUpdateCase: M.lastStreamUpdateCase,
            lastStreamListenerCount: M.lastStreamListenerCount,
            lastCheckpointTurnCount: M.lastCheckpointTurnCount,
            lastUiHeaderCount: M.lastUiSnapshot?.headerCount,
            lastUiLoadedBubbleCount: M.lastUiSnapshot?.loadedBubbleCount,
            lastUiGeneratingBubbleCount: M.lastUiSnapshot?.generatingBubbleCount,
            lastUiStatus: M.lastUiSnapshot?.status,
            host: M.host,
            agentKind: M.agentKind,
            lagKind: M.lagKind,
            currentComposerStatus: c.status,
            currentHeaderCount: p,
            currentLoadedBubbleCount: n(),
            currentGeneratingBubbleCount: S,
            currentConversationStateTurnCount: c.conversationState?.turns.length,
            chatGenerationUUIDPresent: c.chatGenerationUUID !== void 0,
            latestChatGenerationUUIDPresent: c.latestChatGenerationUUID !== void 0
          });
        });
      };
    i !== d && (a(), i = d, gm0({
      agentId: d,
      isSubagent: w,
      bubbleCountBucket: I,
      host: h,
      agentKind: T,
      metricsService: e.metricsService,
      diagnosticLogger: A
    }));
    const P = [d, c.composerId, p, n(), b, y, S, k].join(":");
    if (P !== r) {
      r = P, vm0({
        agentId: d
      });
      const M = {
        headerCount: p,
        loadedBubbleCount: n(),
        lastBubbleTextLength: _,
        lastBubbleStreamedLength: b,
        generatingBubbleCount: S,
        status: k
      };
      o?.agentId === d ? (o.snapshot = M, o.isSubagent = w, o.host = h, o.agentKind = T, o.diagnosticLogger = A) : (o = {
        agentId: d,
        snapshot: M,
        isSubagent: w,
        host: h,
        agentKind: T,
        diagnosticLogger: A
      }, s.value = H1(() => {
        s.value = H1(l, void 0, e.window);
      }, void 0, e.window));
    }
  }), Zn(() => {
    a(), s.dispose();
  });
}
var PRT = L({
  "composerCloudAgentStreamUiTelemetry.js"() {
    "use strict";

    E(), _i(), CR(), Ve(), R8f(), ZB(), tDe(), Vo();
  }
});
function MRT(t) {
  return t !== void 0 && qV(t) && t.subagentInfo?.subagentTypeName !== tI;
}
function DRT(t) {
  return MRT(t === void 0 ? void 0 : UB(t));
}
function NRT(t) {
  return (t ?? document).createElement("div");
}
function LRT(t) {
  const e = J7_ ?? Ebv,
    {
      session: n
    } = e(t);
  return ws(() => t.onSession(n)), Zn(() => t.onSession(void 0)), null;
}
function ORT(t) {
  const e = vt(() => t.source()),
    n = vt(() => e()?.options?.agentReference),
    i = vt(() => e()?.composerDataHandle ?? n()?.composerDataHandle),
    r = vt(() => e()?.options),
    s = vt(() => r()?.enableStickyHumanMessages),
    o = vt(() => r()?.projectHumanBubbleLane),
    a = vt(() => r()?.backgroundComposerData),
    l = vt(() => a()?.bcId),
    c = vt(() => r()?.scrollRestoreStore),
    u = vt(() => r()?.setStandaloneSidecarContainer),
    d = vt(() => r()?.streamUiTelemetryHost),
    h = vt(() => r()?.switchModeAcceptKeybinding, void 0, {
      equals: (I, A) => I?.label === A?.label
    }),
    p = vt(() => e()?.composerHeader.firstUnreadBubbleId),
    f = () => t.overlayHeight(),
    g = () => t.bottomOverscroll(),
    _ = xMn(Lss, () => n()?.header.source === "cloud"),
    b = {
      isStandalone: () => !0,
      hasScrollInset: () => n() !== void 0,
      cloudAgentResubmitGateEnabled: _,
      switchModeAcceptKeybinding: h,
      firstUnreadBubbleId: p
    },
    y = KIl();
  keg(y, {
    slot: "overlay",
    contributor: "AgentConversationComposer",
    value: f
  });
  const S = xJt(),
    [, k] = Yt(),
    [, w] = Yt(),
    T = vt(I => {
      const A = i();
      if (A === void 0) return;
      const P = n()?.stableId ?? A.composerId;
      return I?.composerDataHandle === A && I.concreteComposerId === A.composerId && I.identityKey === P ? I : {
        composerDataHandle: A,
        concreteComposerId: A.composerId,
        identityKey: P
      };
    });
  return RRT({
    composerDataHandle: i,
    agentReference: n,
    resolvedBcId: l,
    streamUiTelemetryHost: d
  }), Ie(lKe.Provider, {
    value: n,
    get children() {
      return Ie(xws.Provider, {
        value: b,
        get children() {
          return Ie(Yw0, {
            value: g,
            get children() {
              return Ie(YMi.Provider, {
                value: y,
                get children() {
                  return Ie(Neg, {
                    get registry() {
                      return t.transcriptFindRegistry;
                    },
                    get children() {
                      return Ie(Bt, {
                        get when() {
                          return T();
                        },
                        keyed: !0,
                        children: I => Ie(LRT, {
                          get onSession() {
                            return t.onSession;
                          },
                          composerDataHandle: () => I.composerDataHandle,
                          virtualizationIdentity: () => I,
                          get scrollRestore() {
                            return (c() ?? S).forIdentity(I.identityKey);
                          },
                          identityScope: "ambient-agent",
                          isInputFocused: !1,
                          location: "pane",
                          get enableStickyHumanMessages() {
                            return s();
                          },
                          get projectHumanBubbleLane() {
                            return o();
                          },
                          get resolvedBcId() {
                            return l();
                          },
                          get reportInitialVisibleContentReady() {
                            return r()?.reportInitialVisibleContentReady;
                          },
                          get reportVisibleContentDisturbance() {
                            return r()?.reportVisibleContentDisturbance;
                          },
                          get scrollRestoreStore() {
                            return c();
                          },
                          get backgroundComposerData() {
                            return a();
                          },
                          get isSubagent() {
                            return DRT(i());
                          },
                          setLastHumanBubbleId: k,
                          setLastAiBubbleId: w,
                          get setConversationNavigationHandle() {
                            return t.setConversationNavigationHandle;
                          },
                          get setStandaloneSidecarContainer() {
                            return Kr(() => !!t.hasSidecar())() ? u() : void 0;
                          },
                          get onScrollStateChange() {
                            return t.scrolledToBottomChanged;
                          }
                        })
                      });
                    }
                  });
                }
              });
            }
          });
        }
      });
    }
  });
}
function FRT(t, e, n) {
  const i = Hp();
  i.set(Cjs, n.initialOverlayHeight ?? 0), i.set(Tjs, n.hasSidecar), i.set(HHi, e);
  const r = y => i.set(Cjs, y),
    s = y => i.set($2c, y);
  let o, a, l, c;
  const u = new Ze();
  let d = !0;
  const h = new Set(),
    p = () => {
      for (const y of h) y.cancel();
      h.clear();
    };
  let f;
  const g = NRT(n.ownerDocument),
    _ = mC(() => {
      const y = ja(i, Cjs),
        S = ja(i, $2c),
        k = ja(i, Tjs),
        w = ja(i, HHi);
      return Ie(ORT, {
        overlayHeight: y,
        bottomOverscroll: S,
        hasSidecar: k,
        source: w,
        scrolledToBottomChanged: (T, I) => o?.(T, I),
        setConversationNavigationHandle: T => {
          l?.dispose(), a = T, l = T?.onTranscriptReady(() => u.fire());
        },
        get transcriptFindRegistry() {
          return n.find.registry;
        },
        onSession: T => {
          c = T, n.onSession(T);
        }
      });
    }, g, t, J7_ === void 0 ? void 0 : {
      restrictToServices: ["experimentService"]
    });
  let b = !1;
  return {
    get session() {
      return c;
    },
    dispose: () => {
      b || (b = !0, c = void 0, n.onSession(void 0), a = void 0, l?.dispose(), u.dispose(), _.dispose());
    },
    setOverlayHeight: y => {
      const S = d;
      d = !1;
      const k = a?.getScrollViewportElement();
      if (k == null || S || (k.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)").matches ?? !1)) {
        r(y);
        return;
      }
      const w = f ?? 0,
        T = k.scrollTop,
        I = weg(k.scrollHeight, k.clientHeight, k.scrollTop, w, 3);
      if (r(y), !I) return;
      const A = k.scrollTop - T;
      if (Math.abs(A) < 1 || Math.abs(A) > 320) return;
      const P = k.animate([{
        transform: `translateY(${A}px)`
      }, {
        transform: "translateY(0)"
      }], {
        composite: "add",
        duration: 220,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)"
      });
      P.id = "composer-overlay-compensation", h.add(P);
      const M = () => h.delete(P);
      P.addEventListener("finish", M, {
        once: !0
      }), P.addEventListener("cancel", M, {
        once: !0
      });
    },
    setBottomOverscroll: y => {
      const S = Number.isFinite(y) ? Math.max(0, y) : 0;
      S !== f && (f = S, s(S));
    },
    setHasSidecar: y => {
      p(), i.set(Tjs, y);
    },
    setComposerSource: y => {
      p(), d = !0, i.set(HHi, y);
    },
    onScrolledToBottomChange: y => {
      o = y;
    },
    scrollToBottom: () => {
      i.get(HHi)?.composerDataHandle?.setData("scrollToBottomTrigger", Date.now());
    },
    scrollBySmallAmount: y => a?.scrollBySmallAmount(y),
    scrollToEdge: y => a?.scrollToEdge(y),
    jumpToNextHumanMessage: () => a?.jumpToNextHumanMessage(),
    jumpToPrevHumanMessage: () => a?.jumpToPrevHumanMessage(),
    findController: n.find.controller,
    getTopVisibleHumanBubbleId: () => a?.getTopVisibleHumanBubbleId(),
    requestEditTopVisibleHumanMessage: () => a?.requestEditTopVisibleHumanMessage() ?? !1,
    isWithinBottomThreshold: y => a?.isWithinBottomThreshold(y) ?? !1,
    scrollToTranscriptRow: (y, S) => a?.scrollToTranscriptRow(y, S),
    getTranscriptRowStartPlacement: y => a?.getTranscriptRowStartPlacement(y),
    onTranscriptReady: u.event,
    getScrollViewportElement: () => a?.getScrollViewportElement()
  };
}
var J7_,
  Cjs,
  $2c,
  Tjs,
  HHi,
  BRT = L({
    "mountComposerReactTranscriptSession.js"() {
      "use strict";

      E(), ut(), ut(), _a(), Fm(), _i(), qt(), uAn(), c5(), tDe(), nx(), o_(), tut(), xbv(), AJt(), XMi(), pJ(), nbs(), PRT(), Cjs = ys(0), $2c = ys(0), Tjs = ys(!1), HHi = ys(void 0);
    }
  });
function WHi(t, e) {
  return t.length > e ? `${t.slice(0, e - 1).trimEnd()}\u2026` : t;
}
function URT(t, e) {
  const n = e === void 0 ? null : Rjr(e);
  if (n === null) return WHi(t.trim(), Ijs);
  const i = [];
  let r = Ijs,
    s = !1;
  const o = l => {
      if (!(r <= 0)) switch (l.type) {
        case "text":
          {
            const c = (l.text ?? "").slice(0, r);
            return r -= c.length, s ||= c.trim().length > 0, l.marks === void 0 ? {
              type: "text",
              text: c
            } : {
              type: "text",
              text: c,
              marks: l.marks
            };
          }
        case "mention":
        case "mentionNode":
          {
            const c = M_e(C_i(l.attrs)),
              u = WHi(c.primaryText, r);
            r -= u.length, s = !0;
            const d = {
              primaryText: u,
              secondaryText: c.secondaryText === void 0 ? void 0 : WHi(c.secondaryText, H2c),
              tooltipText: WHi(c.tooltipText, H2c),
              icon: c.icon,
              iconColor: c.iconColor,
              statusDot: c.statusDot,
              chipColor: c.chipColor
            };
            return JSON.stringify(d).length > i8_ ? {
              type: "text",
              text: u
            } : (i.push(d), {
              type: l.type,
              attrs: {
                uuid: String(i.length - 1)
              }
            });
          }
        case "commandNode":
          {
            const {
              id: c,
              name: u,
              displayName: d,
              type: h,
              badgeAppearance: p
            } = l.attrs ?? {};
            return r -= String(u ?? "").length + 1, s = !0, {
              type: "commandNode",
              attrs: {
                id: c,
                name: u,
                displayName: d,
                type: h,
                badgeAppearance: p
              }
            };
          }
        default:
          {
            const c = [];
            for (const u of l.content ?? []) {
              const d = o(u);
              if (d === void 0) break;
              c.push(d);
            }
            return {
              type: l.type,
              attrs: l.attrs,
              content: c
            };
          }
      }
    },
    a = o(n);
  return a === void 0 || !s ? WHi(t.trim(), Ijs) : {
    doc: a,
    chips: i
  };
}
function jRT(t) {
  return e => {
    const n = t.chips[Number(e.uuid)];
    return n === void 0 ? M_e(e) : {
      ...n,
      action: {
        kind: "noop"
      }
    };
  };
}
function e8_(t) {
  let e = !1,
    n = 0;
  for (; n < t.length;) {
    const i = t.indexOf(`
`, n),
      r = t.slice(n, i === -1 ? t.length : i).trim();
    if (n = i === -1 ? t.length : i + 1, r.startsWith("```")) {
      e = !e;
      continue;
    }
    if (e) continue;
    const s = r.slice(0, Ejs * 4).replace(/^(?:#{1,6}\s+|>\s*|[-*+]\s+|\d+[.)]\s+)+/, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`~]+/g, "").trim();
    if (s.length > 0) return s.length > Ejs ? `${s.slice(0, Ejs - 1).trimEnd()}\u2026` : s;
  }
}
function t8_(t, e, n) {
  return e !== void 0 && n !== void 0 && t.isBubbleReady(n) ? t.getRowContent(e) : void 0;
}
function n8_(t, e) {
  const n = t8_(e, t.rowId, t.bubbleId),
    i = t8_(e, t.replyRowId, t.replyBubbleId),
    r = n?.kind === "human" ? n.entry.message.richText : void 0;
  return {
    prompt: r !== void 0 && yzm(r) ? r : n?.kind === "human" ? n.entry.message.text.trim() : "",
    reply: i?.kind === "assistantMarkdown" ? e8_(i.entry.markdown) : void 0
  };
}
function $RT(t, e, n) {
  const i = new Map(),
    r = new Set(),
    s = new Set();
  let o = [],
    a = [],
    l = !1;
  const c = new Map(),
    u = new Set();
  let d = new Set(),
    h = !1;
  const p = () => {
      for (const k of s) k();
    },
    f = new Set(),
    g = k => {
      h = !0;
      const w = e.readTurnPreviews(k).map((T, I) => T.then(A => {
        A !== void 0 && (c.set(k[I], {
          prompt: URT(A.text, A.richText),
          reply: A.replyMarkdown === void 0 ? void 0 : e8_(A.replyMarkdown)
        }), p());
      }, () => {
        f.add(k[I]);
      }));
      Promise.all(w).then(_);
    },
    _ = () => {
      h = !1;
      const k = [...d];
      d = new Set(), k.length > 0 && g(k);
    },
    b = k => {
      const {
        prompt: w,
        reply: T
      } = n8_(k, t);
      w.length > 0 && i.set(k.bubbleId, w), T !== void 0 && k.replyBubbleId !== void 0 && i.set(k.replyBubbleId, T);
    },
    y = (k, w) => {
      l = !0, t.loadBubbles(w).then(() => {
        for (const T of k) b(T);
        p(), S();
      }, T => {
        for (const I of w) r.delete(I);
        n(T), S();
      });
    },
    S = () => {
      l = !1;
      const k = o,
        w = a;
      o = [], a = [], w.length > 0 && y(k, w);
    };
  return {
    get: k => i.get(k),
    subscribe: k => (s.add(k), () => {
      s.delete(k);
    }),
    fill: k => {
      const w = [],
        T = [];
      for (const I of k) {
        const A = [];
        for (const M of [I.bubbleId, I.replyBubbleId]) M !== void 0 && !i.has(M) && !r.has(M) && A.push(M);
        if (A.length === 0) continue;
        b(I);
        const P = A.filter(M => !i.has(M) && !t.isBubbleReady(M));
        if (P.length !== 0) {
          for (const M of P) r.add(M);
          w.push(I), T.push(...P);
        }
      }
      T.length !== 0 && (l ? (o.push(...w), a.push(...T)) : y(w, T));
    },
    getUnloaded: k => {
      const w = e.turnPreviewKey(k);
      return w === void 0 ? void 0 : c.get(w);
    },
    fillUnloaded: k => {
      const w = new Set();
      for (const T of k) {
        const I = e.turnPreviewKey(T);
        I !== void 0 && (d.has(I) || !u.has(I)) && w.add(I);
      }
      for (const T of d) w.has(T) || u.delete(T);
      for (const T of w) u.add(T);
      h ? d = w : w.size > 0 && g([...w]);
    },
    retryFailedUnloaded: () => {
      for (const k of f) u.delete(k);
      f.clear();
    }
  };
}
var Ejs,
  Ijs,
  H2c,
  i8_,
  r8_ = L({
    "conversation-minimap-preview.js"() {
      "use strict";

      E(), Rt(), KCi(), Ejs = 160, Ijs = 280, H2c = 160, i8_ = 512;
    }
  });
import { c as xjs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as HRT, useSyncExternalStore as Ajs } from "./react-runtime/react/esm-index-production.js";
import { jsx as p1e, jsxs as s8_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
function GHi(t) {
  const e = Vc(t) ? Number(t.dataset.minimapIndex) : NaN;
  return Number.isNaN(e) ? void 0 : e;
}
function s7n(t, e) {
  e === void 0 ? t.style.removeProperty(W2c) : t.style.setProperty(W2c, String(e));
}
function WRT({
  turn: t,
  ...e
}, {
  turn: n,
  ...i
}) {
  return Object.keys(e).every(r => e[r] === i[r]) && t?.rowId === n?.rowId && t?.replyRowId === n?.replyRowId;
}
function GRT(t) {
  t?.focus({
    focusVisible: !0,
    preventScroll: !0
  });
}
function qRT(t) {
  const e = xjs(21),
    {
      source: n,
      previewCache: i,
      turn: r,
      fallbackLabel: s
    } = t;
  let o;
  e[0] !== n || e[1] !== r.bubbleId || e[2] !== r.replyBubbleId ? (o = () => n.isBubbleReady(r.bubbleId) || r.replyBubbleId !== void 0 && n.isBubbleReady(r.replyBubbleId), e[0] = n, e[1] = r.bubbleId, e[2] = r.replyBubbleId, e[3] = o) : o = e[3];
  const a = Ajs(n.subscribeRows, o);
  let l;
  e[4] !== i || e[5] !== r.bubbleId ? (l = () => i.get(r.bubbleId), e[4] = i, e[5] = r.bubbleId, e[6] = l) : l = e[6];
  const c = Ajs(i.subscribe, l);
  let u;
  e[7] !== i || e[8] !== r.replyBubbleId ? (u = () => r.replyBubbleId === void 0 ? void 0 : i.get(r.replyBubbleId), e[7] = i, e[8] = r.replyBubbleId, e[9] = u) : u = e[9];
  const d = Ajs(i.subscribe, u);
  let h;
  e[10] !== a || e[11] !== n || e[12] !== r ? (h = a ? n8_(r, n) : void 0, e[10] = a, e[11] = n, e[12] = r, e[13] = h) : h = e[13];
  const p = h,
    f = p?.prompt || c || s,
    g = p?.reply ?? d;
  let _;
  e[14] !== f ? (_ = p1e(o8_, {
    prompt: f
  }), e[14] = f, e[15] = _) : _ = e[15];
  let b;
  e[16] !== g ? (b = g === void 0 ? null : p1e("p", {
    className: "glass-1ghz6dp glass-1wm8ruf glass-spwq11 glass-j0a0fe glass-104kibb glass-1ua5tub glass-1gzmk7r glass-b3r6kr glass-4b2ntj",
    children: g
  }), e[16] = g, e[17] = b) : b = e[17];
  let y;
  return e[18] !== _ || e[19] !== b ? (y = s8_("div", {
    className: "glass-78zum5 glass-dt5ytf glass-nz9w4z glass-1jkqq1h",
    children: [_, b]
  }), e[18] = _, e[19] = b, e[20] = y) : y = e[20], y;
}
function o8_(t) {
  const e = xjs(7),
    {
      prompt: n
    } = t;
  if (typeof n != "string") {
    const r = n.doc;
    let s;
    e[0] !== n ? (s = jRT(n), e[0] = n, e[1] = s) : s = e[1];
    let o;
    return e[2] !== n.doc || e[3] !== s ? (o = p1e("div", {
      className: "glass-1ghz6dp glass-1wm8ruf glass-spwq11 glass-j0a0fe glass-104kibb glass-1ua5tub glass-1gzmk7r glass-b3r6kr glass-k50ysn glass-1wd3ewq",
      children: p1e(KHt, {
        content: r,
        mentionChipResolve: s
      })
    }), e[2] = n.doc, e[3] = s, e[4] = o) : o = e[4], o;
  }
  let i;
  return e[5] !== n ? (i = M_i(n) ? p1e("div", {
    className: "glass-1ghz6dp glass-1wm8ruf glass-spwq11 glass-j0a0fe glass-104kibb glass-1ua5tub glass-1gzmk7r glass-b3r6kr glass-k50ysn glass-1wd3ewq",
    children: p1e(KHt, {
      content: n
    })
  }) : p1e("p", {
    className: "glass-1ghz6dp glass-1wm8ruf glass-spwq11 glass-j0a0fe glass-104kibb glass-1ua5tub glass-1gzmk7r glass-b3r6kr glass-k50ysn glass-1wd3ewq",
    children: n
  }), e[5] = n, e[6] = i) : i = e[6], i;
}