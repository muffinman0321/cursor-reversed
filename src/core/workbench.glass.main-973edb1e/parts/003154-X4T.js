function X4T(t) {
  const e = Nin(63),
    {
      focusPromptInput: n,
      followupPills: i,
      followupTrayDescriptors: r,
      scrollToBottomButton: s,
      suppressPills: o,
      trayController: a,
      voiceCallBar: l,
      onVoiceCallBarExitComplete: c
    } = t,
    u = r === void 0 ? xW_ : r,
    d = o === void 0 ? !1 : o,
    h = $4T(null),
    {
      slot: p
    } = a,
    f = p.shown,
    g = p.floating,
    _ = p.blocker,
    b = p.retainedBlockers,
    y = p.retainedOwner,
    S = a.handleEscape;
  let k;
  e[0] !== a ? (k = Me => UU(Y4T, {
    surfaceId: Me.id,
    children: Me.presentation.anchor({
      expanded: a.isShown(Me.id),
      toggle: () => a.toggle(Me.id)
    })
  }), e[0] = a, e[1] = k) : k = e[1];
  const w = k;
  let T;
  e[2] !== u || e[3] !== w ? (T = Me => {
    if (Me.trayAnchorId === void 0) return Me;
    const Fe = u.find(we => we.id === Me.trayAnchorId);
    return {
      ...Me,
      content: Fe !== void 0 && n1e(Fe) ? w(Fe) : null
    };
  }, e[2] = u, e[3] = w, e[4] = T) : T = e[4];
  const I = i.map(T),
    A = new Set(i.map(Z4T)),
    P = u.flatMap(Me => !Me.available || !n1e(Me) || Me.presentation.trigger === "external" || A.has(Me.id) ? [] : [{
      content: w(Me),
      id: `tray-anchor:${Me.id}`,
      visible: !0
    }]);
  let M;
  e[5] !== a ? (M = Me => ({
    content: Me.closeBehavior.pill({
      open: () => a.open(Me.descriptor.id)
    }),
    id: `tray-collapsed:${Me.descriptor.id}`,
    visible: !0
  }), e[5] = a, e[6] = M) : M = e[6];
  const N = p.collapsed.map(M),
    O = [...P, ...N],
    U = v4T([...I, ...O]),
    j = _ === null ? void 0 : `${_.id}:${_.eventKey}`;
  let $;
  e[7] !== n || e[8] !== j ? ($ = {
    focusPromptInput: n,
    trayKey: j
  }, e[7] = n, e[8] = j, e[9] = $) : $ = e[9];
  const H = w4T($),
    W = CW_(mFn);
  lW_(f, W);
  const z = W && dfC({
    activeTray: f,
    rowAnchoredTrayIds: A,
    trayEscape: S
  });
  let K;
  e[10] !== f || e[11] !== W ? (K = W && ufC({
    activeTray: f
  }), e[10] = f, e[11] = W, e[12] = K) : K = e[12], E4T(K);
  let G;
  e[13] !== f || e[14] !== S ? (G = Me => {
    Me.key !== "Escape" || Me.defaultPrevented || S === void 0 || f === null || Me.target?.closest("[data-followup-managed-surface-id]")?.dataset.followupManagedSurfaceId !== f.id || S() && (Me.preventDefault(), Me.stopPropagation());
  }, e[13] = f, e[14] = S, e[15] = G) : G = e[15];
  const Y = G;
  let Q;
  e[16] !== S ? (Q = () => {
    S?.();
  }, e[16] = S, e[17] = Q) : Q = e[17];
  let X;
  e[18] !== z ? (X = {
    enabled: z,
    targetRef: h
  }, e[18] = z, e[19] = X) : X = e[19], ESi(Q, X);
  let ee;
  e[20] !== s ? (ee = z4T(s), e[20] = s, e[21] = ee) : ee = e[21];
  const te = ee,
    ie = RPT({
      followupPills: U,
      suppressPills: d
    }),
    re = (ie || te !== null) && p.pillsAllowed;
  let se;
  e[22] !== te ? (se = UU(V4T, {
    button: te
  }), e[22] = te, e[23] = se) : se = e[23];
  const oe = se;
  let le;
  if (e[24] !== g || e[25] !== y) {
    if (le = [], y !== null) {
      const Me = g?.id === y.id;
      let Fe;
      e[27] !== y || e[28] !== Me ? (Fe = H$s(y, {
        retained: !0,
        shown: Me
      }), e[27] = y, e[28] = Me, e[29] = Fe) : Fe = e[29], le.push(Fe);
    }
    if (g !== null && g.id !== y?.id) {
      let Me;
      e[30] !== g ? (Me = H$s(g, {
        retained: !1,
        shown: !0
      }), e[30] = g, e[31] = Me) : Me = e[31], le.push(Me);
    }
    e[24] = g, e[25] = y, e[26] = le;
  } else le = e[26];
  let ce;
  if (e[32] !== _ || e[33] !== b) {
    let Me;
    e[35] !== _?.id ? (Me = Fe => H$s(Fe, {
      retained: !0,
      shown: _?.id === Fe.id
    }), e[35] = _?.id, e[36] = Me) : Me = e[36], ce = b.map(Me), _ !== null && _.presentation.keepMountedWhileDisplaced !== !0 && ce.push(H$s(_, {
      layerKey: "blocker",
      retained: !1,
      shown: !0
    })), e[32] = _, e[33] = b, e[34] = ce;
  } else ce = e[34];
  const ae = f?.id,
    de = z ? "Escape" : void 0,
    ue = "glass-1n2onr6 glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1lj7dz9 glass-47corl glass-1chn0ka glass-14c88is glass-1cmf0ip glass-6v5jyq glass-apax6n";
  let pe;
  e[37] !== le || e[38] !== n || e[39] !== a ? (pe = UU(IW_, {
    entries: le,
    onFocusExit: n,
    placement: "floating",
    trayController: a
  }), e[37] = le, e[38] = n, e[39] = a, e[40] = pe) : pe = e[40];
  const me = "true",
    fe = "glass-rvj5dj glass-10t4yfq glass-pqajaz glass-ir9zt1 glass-h8yej3 glass-47corl";
  let be;
  e[41] !== H || e[42] !== ce || e[43] !== a ? (be = UU("div", {
    "data-followup-cell-tray-layer": !0,
    className: "glass-175mniq glass-1n2onr6 glass-rvj5dj glass-1dut17x glass-pqajaz glass-h8yej3 glass-euugli glass-47corl",
    children: UU(IW_, {
      activeBodyRef: H,
      entries: ce,
      placement: "cell",
      trayController: a
    })
  }), e[41] = H, e[42] = ce, e[43] = a, e[44] = be) : be = e[44];
  const ge = nwt,
    _e = !1,
    Ee = re ? UU(bne, {
      delay: 300,
      children: UU(kW_, {
        className: MW_,
        presenceFade: !0,
        trailing: oe,
        children: ie ? U.map(Q4T) : null
      })
    }, "pills") : null;
  let ye;
  e[45] !== ge || e[46] !== Ee ? (ye = UU(ge, {
    initial: _e,
    children: Ee
  }), e[45] = ge, e[46] = Ee, e[47] = ye) : ye = e[47];
  let Te;
  e[48] !== be || e[49] !== ye ? (Te = EW_("div", {
    "data-collapse-when-empty": me,
    className: fe,
    children: [be, ye]
  }), e[48] = be, e[49] = ye, e[50] = Te) : Te = e[50];
  let Ce;
  e[51] !== l ? (Ce = l ? UU(W4T, {
    content: l
  }, "voice-call-bar") : null, e[51] = l, e[52] = Ce) : Ce = e[52];
  let De;
  e[53] !== c || e[54] !== Ce ? (De = UU(nwt, {
    initial: !1,
    onExitComplete: c,
    children: Ce
  }), e[53] = c, e[54] = Ce, e[55] = De) : De = e[55];
  let Re;
  return e[56] !== Y || e[57] !== ae || e[58] !== de || e[59] !== pe || e[60] !== Te || e[61] !== De ? (Re = EW_("div", {
    "data-active-followup-tray-id": ae,
    "data-block-global-shortcuts": de,
    onKeyDown: Y,
    ref: h,
    className: ue,
    children: [pe, Te, De]
  }), e[56] = Y, e[57] = ae, e[58] = de, e[59] = pe, e[60] = Te, e[61] = De, e[62] = Re) : Re = e[62], Re;
}
function Q4T(t) {
  return t.visible ? UU(j4T, {
    children: t.content
  }, t.id) : null;
}
function Z4T(t) {
  return t.trayAnchorId;
}
var xW_,
  AW_,
  RW_,
  PW_,
  MW_,
  J4T = L({
    "followup-header-content.react.js"() {
      "use strict";

      E(), Rt(), Awn(), Y5n(), _4T(), q7i(), hFn(), Ace(), cW_(), tQ(), C4T(), I4T(), $7i(), pW_(), N4T(), wW_(), K7e(), sDc(), xW_ = [], AW_ = {
        "data-followup-retained-blocking-tray": !0
      }, RW_ = {
        "data-followup-anchored-tray-slot": !0
      }, PW_ = "glass-10l6tqk glass-1tp4nh3 glass-u96u03 glass-3m8u43 glass-euugli glass-47corl", MW_ = "glass-175mniq glass-h8yej3 glass-euugli glass-47corl";
    }
  });
function e9T(t, e) {
  const {
      newProject: n
    } = e,
    {
      hidesGitPills: i,
      appsPublishHoldsSlot: r
    } = n,
    {
      review: s,
      gitAction: o,
      designMode: a
    } = t;
  return [...e.pills, {
    ...s,
    visible: s.visible && !i
  }, t.openDesktop, n.createRepo, {
    ...n.connectVercel,
    visible: n.connectVercel.visible && !r
  }, n.appsPublish, t.continueWorking, {
    ...o,
    visible: o.visible && !i
  }, {
    ...a,
    visible: a.visible && !n.connectVercel.visible && !r
  }, t.branchMismatchCheckout, t.branchMismatchContinueInCloud, t.localLoop];
}
var t9T = L({
  "followup-pill-row.js"() {
    "use strict";

    E();
  }
});
import { useCallback as n9T, useEffect as i9T, useMemo as r9T, useRef as DW_, useState as lDc } from "./react-runtime/react/esm-index-production.js";
import { jsx as yDt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function s9T({
  agentReference: t,
  diffService: e,
  ensureCloudEntrypointGithubAccess: n,
  exposedCloudEntrypointTarget: i,
  hasCloudEntrypointGithubRemote: r,
  hasOpenNonDraftPr: s,
  logService: o,
  modelConfigService: a,
  pullRequestState: l,
  resolvedCloudProjects: c,
  runInCloudTarget: u,
  selectedTarget: d,
  shouldSuppressMissingWorktreeQuickActions: h,
  skillsItems: p,
  startExternalMigration: f,
  storageService: g
}) {
  const _ = rJv(e),
    b = fmc(e),
    y = e !== void 0 && !_ && !b,
    S = _l("expose_babysit_pr_cloud_entrypoint"),
    k = S ? i : u,
    T = !zl(t?.composerDataHandle, () => t ? o8C(t) : !1) && t?.header.source === "local" && !h && y && s && k !== void 0,
    I = euC(d, c),
    [A, P] = lDc(!1),
    M = thw(p),
    N = M ? D("glass.agentPanel.autopilotPill", "Autopilot PR") : D("glass.agentPanel.babysitPrInCloudPill", "Babysit PR"),
    O = l?.baseBranch,
    U = mKv(e),
    j = mmc(N, a8C(U, l?.branchName) ? l?.prUrl : void 0),
    $ = I ? D("glass.agentPanel.babysitPrInCloudPillTooltipContentSubagent", "Fix CI, conflicts, and comments in cloud subagent") : D("glass.agentPanel.babysitPrInCloudPillTooltipContent", "Fix CI, conflicts, and comments in cloud."),
    H = n9T(async () => {
      if (!(!t || !k || A)) {
        P(!0);
        try {
          if (S && r && !(await n()).isAvailable) return;
          const K = t.composerDataHandle,
            G = K.data.modelConfig ?? a.getModelConfig(K.data.unifiedMode === "background" ? "background-composer" : "composer"),
            Y = e ? mOs({
              diffService: e,
              storageService: g
            }) : void 0,
            Q = bcC(O, Y),
            X = {
              modelConfig: G,
              simulatedMsgReason: Ou.BABYSIT_PR_IN_CLOUD,
              diffTabGitAction: Q.diffTabGitAction,
              ...(M ? {
                simulatedMessageMetadata: {
                  title: N
                }
              } : {})
            };
          if (I) await t.submitMessage(p7i("babysitPrInCloud"), X);else {
            const ee = f({
              sourceAgentId: t.header.id,
              target: k,
              message: p7i("babysitPrInCloud"),
              submitOptions: X,
              entrypoint: "babysit_pr_in_cloud_pill"
            });
            await Soc(ee);
          }
        } catch (K) {
          o.error("[AgentPanel] Failed to babysit PR in cloud:", K);
        } finally {
          P(!1);
        }
      }
    }, [t, A, k, N, e, n, S, r, a, o, O, I, M, f, g]),
    W = yDt(qF, {
      labelStyle: NW_.babysitLabel,
      loading: A,
      loadingProgressLabel: j,
      onClick: H,
      children: j
    });
  return {
    id: "babysit-pr-in-cloud",
    content: T ? M ? I ? yDt(w$s, {
      "aria-label": D("glass.agentPanel.autopilotPillTooltipAria", "Autopilot details"),
      content: yDt(dWi, {
        body: D("glass.agentPanel.babysitPrInCloudPillTooltipContentSubagent", "Fix CI, conflicts, and comments in cloud subagent"),
        title: D("glass.agentPanel.autopilotPillTooltipTitle", "Autopilot")
      }),
      placement: "bottom-start",
      children: W
    }) : yDt(w$s, {
      "aria-label": D("glass.agentPanel.autopilotPillTooltipAria", "Autopilot details"),
      content: yDt(dWi, {
        body: D("glass.agentPanel.autopilotPillTooltipBody", "Autopilot keeps the pull request merge-ready by triaging review comments, resolving clear conflicts, and fixing CI in a loop"),
        title: D("glass.agentPanel.autopilotPillTooltipTitle", "Autopilot")
      }),
      placement: "bottom-start",
      children: W
    }) : yDt(Cs, {
      content: yDt(to, {
        title: $
      }),
      children: W
    }) : null,
    visible: T
  };
}
function o9T({
  agentReference: t,
  isAgentGenerating: e,
  notificationService: n,
  prRepositoryService: i,
  pullRequestState: r,
  shouldSuppressMissingWorktreeQuickActions: s
}) {
  const o = A6_(t),
    [a, l] = lDc(!1),
    [c, u] = lDc(void 0),
    d = DW_(0),
    h = DW_(new Set()),
    p = r?.ciStatus === "failure",
    f = ZAt(r?.prUrl),
    g = Z2i(sme(f)),
    _ = r9T(() => c?.failedChecks.map(I => ({
      name: I.name,
      detailsUrl: I.detailsUrl
    })) ?? [], [c?.failedChecks]),
    {
      findings: b
    } = S6_(p ? t : void 0, c?.prUrl, _),
    y = !s && p && !g && !o.disabled && !e && !!r?.prUrl,
    S = () => {
      const I = r?.prUrl;
      !I || !p || o.disabled || a || (l(!0), (async () => {
        try {
          const P = (await i.getPullRequestChecks(I))?.checks?.filter(M => M.status === "failure") ?? [];
          if (P.length === 0) {
            l(!1);
            return;
          }
          u({
            id: ++d.current,
            prUrl: I,
            failedChecks: P
          });
        } catch (A) {
          l(!1), n.notify({
            severity: ii.Error,
            message: `Failed to start CI investigation: ${A instanceof Error ? A.message : "Unknown error"}`,
            id: lm.ciInvestigationFailed
          });
        }
      })());
    };
  i9T(() => {
    if (!c) return;
    const {
      id: I,
      prUrl: A,
      failedChecks: P
    } = c;
    if (h.current.has(I)) return;
    h.current.add(I), (_6_(P, b).allFailuresAlreadyDebugged ? o.fixWithFindings({
      prUrl: A,
      checks: P,
      findings: b
    }) : o.investigateAll({
      prUrl: A,
      checks: P,
      existingFindings: b
    })).catch(O => {
      n.notify({
        severity: ii.Error,
        message: `Failed to start CI investigation: ${O instanceof Error ? O.message : "Unknown error"}`,
        id: lm.ciInvestigationFailed
      });
    }).finally(() => {
      h.current.delete(I), u(O => O?.id === I ? void 0 : O), l(!1);
    });
  }, [o, n, c, b]);
  const k = mmc(D("glass.agentPanel.fixCiPill", "Debug CI"), r?.prUrl),
    w = D("glass.agentPanel.fixCiPillLoading", "Debugging CI");
  return {
    id: "fix-ci",
    content: y ? yDt(qF, {
      className: "glass-1ypdohk",
      loading: a,
      loadingLabel: w,
      loadingProgressLabel: w,
      onClick: S,
      children: k
    }) : null,
    visible: y
  };
}
var NW_,
  a9T = L({
    "use-pr-automation-pills.react.js"() {
      "use strict";

      E(), Rt(), Su(), Lt(), eFi(), i7(), b6_(), x6_(), v7i(), pu(), gmc(), F6_(), KV(), zf(), cBi(), eQ(), Upc(), xc(), dy(), $Jv(), X2t(), C$s(), bre(), e9n(), NW_ = {
        babysitLabel: {
          kOIVth: "glass-zjsala",
          $$css: !0
        }
      };
    }
  });
import { c as l9T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as LW_, useRef as c9T, useState as u9T } from "./react-runtime/react/esm-index-production.js";
function d9T(t) {
  return BW_.test(t.trimStart());
}
function OW_(t) {
  const e = l9T(24),
    {
      text: n,
      promptInputRef: i,
      pluginsProviderService: r,
      mcpService: s,
      analyticsService: o,
      disabled: a
    } = t,
    [l, c] = u9T("");
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = new Set(), e[0] = u) : u = e[0];
  const d = c9T(u),
    h = Mye(0);
  let p, f;
  e[1] !== i || e[2] !== n || e[3] !== h ? (p = () => {
    h.trigger(() => c(d9T(n) ? "" : i.current?.getTextWithoutMentions() ?? ""), FW_);
  }, f = [n, i, h], e[1] = i, e[2] = n, e[3] = h, e[4] = p, e[5] = f) : (p = e[4], f = e[5]), LW_(p, f);
  let g;
  e[6] !== r.pluginsCache ? (g = () => r.pluginsCache, e[6] = r.pluginsCache, e[7] = g) : g = e[7];
  const _ = $M(g),
    b = zl(s, p9T);
  let y;
  if (e[8] !== b || e[9] !== l || e[10] !== _?.allMarketplacePlugins || e[11] !== _?.installedPlugins) {
    const M = _?.allMarketplacePlugins ?? [],
      N = new Set((_?.installedPlugins ?? []).map(h9T));
    y = aRg(l, M, N, b)[0] ?? null, e[8] = b, e[9] = l, e[10] = _?.allMarketplacePlugins, e[11] = _?.installedPlugins, e[12] = y;
  } else y = e[12];
  const k = a ? null : y;
  let w, T;
  e[13] !== o || e[14] !== k ? (w = () => {
    k !== null && (d.current.has(k.pluginId) || (d.current.add(k.pluginId), o.trackEvent("marketplace.plugin_nudge_shown", {
      pluginName: k.pluginName,
      pluginId: k.pluginId,
      keyword: k.pluginKeyword
    })));
  }, T = [k, o], e[13] = o, e[14] = k, e[15] = w, e[16] = T) : (w = e[15], T = e[16]), LW_(w, T);
  let I;
  e[17] !== o || e[18] !== _?.allMarketplacePlugins || e[19] !== k ? (I = M => {
    if (k === null) return !1;
    const N = (_?.allMarketplacePlugins ?? []).find(U => U.id === k.pluginId);
    if (!N) return !1;
    const O = XMe(N);
    return o.trackEvent("marketplace.plugin_nudge_clicked", {
      pluginName: O.name,
      pluginId: String(O.id)
    }), M.data.pluginFlowState != null && M.setData("pluginFlowState", null), M.setData("pluginFlowState", {
      step: "confirm",
      action: "add",
      selectedPlugin: O,
      fromKeywordNudge: !0
    }), !0;
  }, e[17] = o, e[18] = _?.allMarketplacePlugins, e[19] = k, e[20] = I) : I = e[20];
  const A = I;
  let P;
  return e[21] !== A || e[22] !== k ? (P = {
    suggestion: k,
    acceptSuggestion: A
  }, e[21] = A, e[22] = k, e[23] = P) : P = e[23], P;
}
function h9T(t) {
  return t.plugin.id;
}
function p9T(t) {
  return t.allServers().map(m9T);
}
function m9T(t) {
  return {
    identifier: t.identifier,
    name: t.name
  };
}
var FW_,
  BW_,
  UW_ = L({
    "use-plugin-keyword-nudge.react.js"() {
      "use strict";

      E(), h7(), iAt(), jTe(), YTe(), zf(), FW_ = 50, BW_ = /^\/(add|remove)-plugin(\s|$)/;
    }
  });
import { c as f9T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as jW_, useEffect as g9T, useRef as v9T, useState as _9T, useSyncExternalStore as b9T } from "./react-runtime/react/esm-index-production.js";
import { jsx as y9T } from "./react-runtime/react/esm-jsx-runtime-production.js";
function S9T(t) {
  const e = f9T(8),
    {
      textStore: n,
      pluginNudgeParams: i,
      onUpdate: r
    } = t,
    s = b9T(n.subscribe, n.get);
  let o;
  e[0] !== i || e[1] !== s ? (o = {
    ...i,
    text: s
  }, e[0] = i, e[1] = s, e[2] = o) : o = e[2];
  const a = OW_(o);
  let l, c;
  return e[3] !== r || e[4] !== a.acceptSuggestion || e[5] !== a.suggestion ? (l = () => {
    r({
      acceptPluginSuggestion: a.acceptSuggestion
    }, {
      pluginSuggestion: a.suggestion
    });
  }, c = [r, a.acceptSuggestion, a.suggestion], e[3] = r, e[4] = a.acceptSuggestion, e[5] = a.suggestion, e[6] = l, e[7] = c) : (l = e[6], c = e[7]), g9T(l, c), null;
}
function k9T({
  agentReference: t,
  analyticsService: e,
  followupTargetAgentReference: n,
  mcpService: i,
  pluginsProviderService: r,
  promptInputRef: s,
  resetPluginConfirmError: o,
  showFollowupPluginInstalledTray: a,
  showPluginConfirmTray: l,
  textStore: c
}) {
  const u = v9T(null),
    [d, h] = _9T(cDc),
    p = n.stableId || n.header.id;
  _2c(p, () => {
    h(cDc);
  });
  const f = jW_((y, S) => {
      u.current = y, h(k => k.pluginSuggestion?.pluginId === S.pluginSuggestion?.pluginId ? k : S);
    }, []),
    g = y9T(S9T, {
      textStore: c,
      pluginNudgeParams: {
        promptInputRef: s,
        pluginsProviderService: r,
        mcpService: i,
        analyticsService: e,
        disabled: l || a
      },
      onUpdate: f
    }, p),
    _ = jW_(() => {
      if (!t) return !1;
      const y = u.current?.acceptPluginSuggestion(t.composerDataHandle) ?? !1;
      return y && o(), y;
    }, [t, o]),
    b = d.pluginSuggestion !== null && !l && !a;
  return {
    acceptPluginSuggestion: _,
    island: g,
    pluginSuggestion: d.pluginSuggestion,
    showPluginNudge: b
  };
}
var cDc,
  w9T = L({
    "use-followup-keyword-nudges.react.js"() {
      "use strict";

      E(), UW_(), b2c(), cDc = {
        pluginSuggestion: null
      };
    }
  });
import { useCallback as $W_, useMemo as C9T, useRef as T9T, useSyncExternalStore as E9T } from "./react-runtime/react/esm-index-production.js";
function I9T(t, e, n = !0) {
  const i = n ? t : void 0,
    r = Np(i, dh),
    s = Np(i, iu),
    o = Qe(QS),
    a = Qe(FG),
    l = Qe(u8i),
    c = i?.workspaceIdentifier.id,
    u = T9T(void 0),
    d = $W_(_ => {
      if (r === void 0) return () => {};
      const {
          manager: b
        } = r,
        y = new Pt(),
        S = y.add(new ei());
      y.add(l.onDidChange(_));
      const k = () => {
          const I = new Pt(),
            A = [];
          for (const P of b.getAllTabs()) {
            if (P.kind !== Ot.Browser) continue;
            const {
                browserId: M,
                initialUrl: N
              } = P.props,
              O = o.getTabState(M);
            O !== void 0 && I.add(lF(O, _));
            const U = HW_(r, M, N, O?.get());
            U !== void 0 && A.push(U);
          }
          S.value = I, l.checkNew(A);
        },
        w = () => {
          k(), _();
        },
        T = [b.subscribe("tabPushed", w), b.subscribe("tabClosed", w), b.subscribe("tabPropsChanged", _)];
      return y.add(o.onDidCreateView(w)), y.add(o.onDidDestroyView(w)), y.add(o.onDidChangeLastInteracted(_)), y.add(a.onDidChangeServedPorts(_)), k(), () => {
        T.forEach(I => I()), y.dispose();
      };
    }, [o, l, a, r]),
    h = $W_(() => {
      const _ = r === void 0 || c === void 0 ? void 0 : x9T(r, o, l, {
          agentId: e,
          workspaceId: c
        }),
        b = u.current;
      return b?.browserId === _?.browserId && b?.url === _?.url && b?.title === _?.title && b?.unseen === _?.unseen ? b : (u.current = _, _);
    }, [e, o, l, r, c]),
    p = E9T(d, h, h),
    f = yb("glass_design_mode_annotations", p !== void 0),
    g = L6s(p?.browserId) !== void 0;
  return C9T(() => {
    if (!(!f || p === void 0 || s === void 0)) return {
      ...p,
      isAnnotating: g,
      open: () => {
        jcc(p.browserId), CLs(p.browserId, {
          showHint: !0,
          source: "pill"
        }), s.executeCommand("glass.activateBrowserTab", {
          browserId: p.browserId,
          visibleToAgentId: e
        }).catch(Sr);
      }
    };
  }, [e, f, s, g, p]);
}
function x9T(t, e, n, i) {
  const {
    agentId: r,
    workspaceId: s
  } = i;
  let o,
    a = -1;
  for (const l of t.manager.getAllTabs()) {
    if (l.kind !== Ot.Browser || !t.isTabVisibleForAgent(l, r) || l.props.ownerAgentId !== r) continue;
    const {
        browserId: c,
        initialUrl: u
      } = l.props,
      d = e.getTabState(c)?.get();
    if (d?.loadError) continue;
    const h = HW_(t, c, u, d);
    if (!n.isServedLocalDevUrl(h, s)) continue;
    const p = Nx0(l.props),
      f = e.getLastInteractedAt(c) ?? 0;
    (o === void 0 || (p === o.unseen ? f > a || p && f === a : p)) && (o = {
      browserId: c,
      url: h,
      title: d?.pageTitle?.trim() || l.label?.trim(),
      unseen: p
    }, a = f);
  }
  return o;
}
function HW_(t, e, n, i) {
  return i === void 0 ? t.resolveBrowserRestoreUrl(e, n) : i.url || i.pendingUrl || n;
}
var A9T = L({
  "use-annotate-target.react.js"() {
    "use strict";

    E(), bi(), Ve(), Qc(), D$(), ume(), O6s(), Dp(), kJv(), dx(), l_(), DX(), W5n(), pu(), Yn();
  }
});
function R9T(t) {
  if (Array.isArray(t)) return t.filter(e => typeof e == "string");
}
function P9T({
  activeGrants: t,
  dismissedGrantIds: e,
  surface: n
}) {
  let i = null;
  for (const r of t) e.includes(r.grantId) || r.showInClient === !1 || n === "empty-state" && cNn(r.source) || (i === null || BigInt(r.grantId) > BigInt(i.grantId)) && (i = r);
  return i;
}
function M9T({
  activeGrants: t,
  dismissedGrantIds: e
}) {
  if (t.length === 0 || e.length === 0) return e;
  const n = new Set(t.map(r => r.grantId)),
    i = e.filter(r => n.has(r));
  return i.length === e.length ? e : i;
}
function D9T({
  availableModels: t,
  grant: e
}) {
  const {
    allowedModelIds: n,
    allowedModelSelections: i,
    allowedModelTags: r
  } = e;
  if (n && n.length > 0) return aBe(n);
  const s = (i ?? []).find(a => a.maxMode !== !0 && a.parameters.length === 0);
  if (s !== void 0) return aBe([s.modelId]);
  if (!r || r.length === 0) return null;
  const o = t.filter(a => lws(a.name, a.clientDisplayName, r)).map(a => a.name);
  return aBe(o);
}
var N9T = L({
  "glass-credit-grant-banner-controller.js"() {
    "use strict";

    E(), dws(), cws();
  }
});
import { c as WW_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as GW_, useEffectEvent as L9T, useLayoutEffect as qW_, useState as O9T } from "./react-runtime/react/esm-index-production.js";
function F9T(t) {
  const e = WW_(6),
    [n, i] = O9T(null);
  let r;
  if (e[0] !== t ? (r = () => {
    if (t === null) return;
    const o = $Fl(t.expiresAtMs);
    i(a => a?.grantId === t.grantId && a.expiresAtMs === t.expiresAtMs && a.label === o ? a : {
      expiresAtMs: t.expiresAtMs,
      grantId: t.grantId,
      label: o
    });
  }, e[0] = t, e[1] = r) : r = e[1], RDe(r, t === null ? null : 6e4), t === null) return "";
  let s;
  return e[2] !== n || e[3] !== t.expiresAtMs || e[4] !== t.grantId ? (s = n?.grantId === t.grantId && n.expiresAtMs === t.expiresAtMs ? n.label : $Fl(t.expiresAtMs), e[2] = n, e[3] = t.expiresAtMs, e[4] = t.grantId, e[5] = s) : s = e[5], s;
}
function B9T(t) {
  const e = WW_(78),
    {
      composerDataHandle: n,
      onVisibilityChange: i,
      surface: r
    } = t,
    s = Qe(v$),
    o = Qe(LE),
    a = Qe(fb),
    l = Qe(Om),
    c = Qe(Vu),
    u = Qe(iu);
  let d, h;
  e[0] !== s ? (d = () => (s.addConsumer(), s.refetch(), () => s.removeConsumer()), h = [s], e[0] = s, e[1] = d, e[2] = h) : (d = e[1], h = e[2]), GW_(d, h);
  const p = zl(s, j9T),
    f = zl(s, U9T),
    g = O2(o, YW_);
  let _;
  e[3] !== c ? (_ = {
    storageService: c,
    key: VW_,
    scope: qo.PROFILE,
    target: qg.USER,
    defaultValue: KW_,
    decode: R9T
  }, e[3] = c, e[4] = _) : _ = e[4];
  const [b, y] = KJ(_);
  let S;
  e[5] !== f || e[6] !== b || e[7] !== r ? (S = P9T({
    activeGrants: f,
    dismissedGrantIds: b,
    surface: r
  }), e[5] = f, e[6] = b, e[7] = r, e[8] = S) : S = e[8];
  const k = S;
  let w;
  e[9] !== g || e[10] !== k ? (w = k === null ? null : D9T({
    availableModels: g,
    grant: k
  }), e[9] = g, e[10] = k, e[11] = w) : w = e[11];
  const T = w,
    I = F9T(k),
    A = !p && k !== null;
  let P;
  e[12] !== i ? (P = re => {
    i?.(re);
  }, e[12] = i, e[13] = P) : P = e[13];
  const M = L9T(P);
  let N;
  e[14] !== M || e[15] !== A ? (N = () => {
    M(A);
  }, e[14] = M, e[15] = A, e[16] = N) : N = e[16];
  let O;
  e[17] !== A ? (O = [A], e[17] = A, e[18] = O) : O = e[18], qW_(N, O);
  let U;
  e[19] !== M ? (U = () => () => {
    M(!1);
  }, e[19] = M, e[20] = U) : U = e[20];
  let j;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (j = [], e[21] = j) : j = e[21], qW_(U, j);
  let $, H;
  e[22] !== f || e[23] !== b || e[24] !== y ? ($ = () => {
    const re = M9T({
      activeGrants: f,
      dismissedGrantIds: b
    });
    re !== b && y(re);
  }, H = [f, b, y], e[22] = f, e[23] = b, e[24] = y, e[25] = $, e[26] = H) : ($ = e[25], H = e[26]), GW_($, H);
  let W;
  e[27] !== u ? (W = () => {
    u.executeCommand(zW_, {
      source: "credit_grant_banner"
    });
  }, e[27] = u, e[28] = W) : W = e[28];
  const z = W;
  let K;
  e[29] !== a || e[30] !== o || e[31] !== n || e[32] !== k || e[33] !== l || e[34] !== T || e[35] !== y ? (K = () => {
    if (k !== null) {
      if (T !== null) {
        if (a.isModelBlocked(T)) return;
        o.enableModel(T);
        const re = {
          modelName: T,
          maxMode: !1
        };
        n !== void 0 ? l.setModelConfigForComposer(n, re) : l.setModelConfig("composer", re);
      }
      y(re => re.includes(k.grantId) ? re : [...re, k.grantId]);
    }
  }, e[29] = a, e[30] = o, e[31] = n, e[32] = k, e[33] = l, e[34] = T, e[35] = y, e[36] = K) : K = e[36];
  const G = K;
  let Y;
  e[37] !== f || e[38] !== k || e[39] !== y ? (Y = () => {
    if (k === null) return;
    const re = w4g({
      selectedGrant: k,
      activeGrants: f
    });
    y(se => {
      const oe = re.filter(le => !se.includes(le));
      return oe.length === 0 ? se : [...se, ...oe];
    });
  }, e[37] = f, e[38] = k, e[39] = y, e[40] = Y) : Y = e[40];
  const Q = Y;
  let X;
  e: {
    if (k === null) {
      X = null;
      break e;
    }
    if (cNn(k.source)) {
      let me;
      e[41] !== k.totalCents ? (me = y4g(k.totalCents), e[41] = k.totalCents, e[42] = me) : me = e[42];
      let fe;
      e[43] !== I || e[44] !== k.totalCents ? (fe = S4g(k.totalCents, I), e[43] = I, e[44] = k.totalCents, e[45] = fe) : fe = e[45];
      let be;
      e[46] !== fe ? (be = {
        kind: "cloud-unblock",
        text: fe
      }, e[46] = fe, e[47] = be) : be = e[47];
      const ge = T !== null;
      let _e;
      e[48] !== k.allowedClientTypes ? (_e = _4g(k.allowedClientTypes), e[48] = k.allowedClientTypes, e[49] = _e) : _e = e[49];
      let Ee;
      e[50] !== me || e[51] !== be || e[52] !== ge || e[53] !== _e ? (Ee = {
        title: me,
        description: be,
        showSwitchAction: ge,
        showUseInIdeCta: _e
      }, e[50] = me, e[51] = be, e[52] = ge, e[53] = _e, e[54] = Ee) : Ee = e[54], X = Ee;
      break e;
    }
    let re;
    e[55] !== g || e[56] !== T ? (re = T === null ? null : T4g(T, g), e[55] = g, e[56] = T, e[57] = re) : re = e[57];
    const se = re,
      oe = se === null ? "Free credits available" : `Free ${se} credits`;
    let le;
    e[58] !== k.totalCents ? (le = uws(k.totalCents), e[58] = k.totalCents, e[59] = le) : le = e[59];
    const ce = se === null ? "credits" : `${se} credits`;
    let ae;
    e[60] !== I || e[61] !== le || e[62] !== ce ? (ae = {
      kind: "model-credit",
      amount: le,
      creditsLabel: ce,
      expirationLabel: I
    }, e[60] = I, e[61] = le, e[62] = ce, e[63] = ae) : ae = e[63];
    const de = T !== null;
    let ue;
    e[64] !== k.allowedClientTypes ? (ue = _4g(k.allowedClientTypes), e[64] = k.allowedClientTypes, e[65] = ue) : ue = e[65];
    let pe;
    e[66] !== oe || e[67] !== ae || e[68] !== de || e[69] !== ue ? (pe = {
      title: oe,
      description: ae,
      showSwitchAction: de,
      showUseInIdeCta: ue
    }, e[66] = oe, e[67] = ae, e[68] = de, e[69] = ue, e[70] = pe) : pe = e[70], X = pe;
  }
  const ee = X,
    te = k?.grantId ?? null;
  let ie;
  return e[71] !== ee || e[72] !== Q || e[73] !== G || e[74] !== z || e[75] !== te || e[76] !== A ? (ie = {
    content: ee,
    grantId: te,
    handleDismiss: Q,
    handleSwitch: G,
    handleUseInIde: z,
    visible: A
  }, e[71] = ee, e[72] = Q, e[73] = G, e[74] = z, e[75] = te, e[76] = A, e[77] = ie) : ie = e[77], ie;
}
function U9T(t) {
  return t.activeGrants();
}
function j9T(t) {
  return t.status()?.isInSlowPool === !0;
}
var zW_,
  VW_,
  KW_,
  YW_,
  $9T = L({
    "use-glass-credit-grant-banner-controller.react.js"() {
      "use strict";

      E(), $Te(), b4g(), C4g(), dws(), E4g(), pG(), Jy(), NA(), qf(), PDe(), Yn(), zf(), Dp(), fu(), N9T(), zW_ = "glass.openIde", VW_ = "cursor.dismissedCreditGrantIds", KW_ = [], YW_ = t => t.getAvailableModelsReactiveWithStatus({
        specificModelField: "composer"
      }).map(e => ({
        name: e.name,
        clientDisplayName: e.clientDisplayName
      }));
    }
  });
import { c as uDc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as NXe, jsxs as wWi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function H9T(t) {
  const e = uDc(8),
    {
      description: n
    } = t;
  if (n.kind === "cloud-unblock") {
    let o;
    return e[0] !== n.text ? (o = NXe(gi.BannerDescription, {
      children: n.text
    }), e[0] = n.text, e[1] = o) : o = e[1], o;
  }
  let i;
  e[2] !== n.amount ? (i = wWi(Jt, {
    color: "green",
    size: "inherit",
    children: [n.amount, " free"]
  }), e[2] = n.amount, e[3] = i) : i = e[3];
  const r = n.expirationLabel ? `. ${n.expirationLabel}` : null;
  let s;
  return e[4] !== n.creditsLabel || e[5] !== i || e[6] !== r ? (s = wWi(gi.BannerDescription, {
    truncate: !0,
    children: ["Use your", " ", i, " ", n.creditsLabel, r]
  }), e[4] = n.creditsLabel, e[5] = i, e[6] = r, e[7] = s) : s = e[7], s;
}
function W9T(t) {
  const e = uDc(19),
    {
      content: n,
      onDismiss: i,
      onSwitch: r,
      onUseInIde: s
    } = t;
  let o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (o = NXe(gi.BannerLeading, {
    children: NXe($t, {
      "aria-hidden": !0,
      name: "gift",
      size: "base"
    })
  }), e[0] = o) : o = e[0];
  let a;
  e[1] !== n.title ? (a = NXe(gi.BannerTitle, {
    truncate: !0,
    children: n.title
  }), e[1] = n.title, e[2] = a) : a = e[2];
  let l;
  e[3] !== n.description ? (l = NXe(H9T, {
    description: n.description
  }), e[3] = n.description, e[4] = l) : l = e[4];
  let c;
  e[5] !== a || e[6] !== l ? (c = wWi(gi.BannerContent, {
    children: [a, l]
  }), e[5] = a, e[6] = l, e[7] = c) : c = e[7];
  let u;
  e[8] !== n.showSwitchAction || e[9] !== n.showUseInIdeCta || e[10] !== r || e[11] !== s ? (u = n.showUseInIdeCta || n.showSwitchAction ? wWi(gi.BannerActions, {
    children: [n.showUseInIdeCta ? NXe(Fn, {
      variant: "text",
      onClick: p => {
        p.stopPropagation(), s();
      },
      children: "Use in IDE"
    }) : null, n.showSwitchAction ? NXe(Fn, {
      variant: "primary",
      onClick: p => {
        p.stopPropagation(), r();
      },
      children: "Switch"
    }) : null]
  }) : null, e[8] = n.showSwitchAction, e[9] = n.showUseInIdeCta, e[10] = r, e[11] = s, e[12] = u) : u = e[12];
  let d;
  e[13] !== i ? (d = NXe(gi.BannerCloseButton, {
    "aria-label": "Dismiss",
    onClick: i
  }), e[13] = i, e[14] = d) : d = e[14];
  let h;
  return e[15] !== c || e[16] !== u || e[17] !== d ? (h = NXe(gi.Root, {
    "data-component": "glass-credit-grant-banner",
    children: wWi(gi.Banner, {
      children: [o, c, u, d]
    })
  }), e[15] = c, e[16] = u, e[17] = d, e[18] = h) : h = e[18], h;
}
function G9T({
  announcement: t,
  available: e,
  content: n,
  eventKey: i,
  onDismiss: r
}) {
  return {
    actions: {
      cancel: {
        run: r
      }
    },
    announcement: t,
    available: e,
    content: n,
    eventKey: i,
    id: "credit-grant",
    presentation: {
      type: "informative"
    }
  };
}
function XW_(t) {
  const e = uDc(21),
    {
      composerDataHandle: n,
      scopeKey: i,
      surface: r
    } = t;
  let s;
  e[0] !== n || e[1] !== r ? (s = {
    composerDataHandle: n,
    surface: r
  }, e[0] = n, e[1] = r, e[2] = s) : s = e[2];
  const o = B9T(s),
    a = o.visible ? o.content : null;
  let l;
  e[3] !== a || e[4] !== o.grantId ? (l = a === null || o.grantId === null ? [] : [o.grantId], e[3] = a, e[4] = o.grantId, e[5] = l) : l = e[5];
  let c;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (c = [], e[6] = c) : c = e[6];
  let u;
  e[7] !== i || e[8] !== l ? (u = {
    edgeIds: l,
    prefix: "credit-grant",
    scopeKey: i,
    stableIds: c
  }, e[7] = i, e[8] = l, e[9] = u) : u = e[9];
  const d = tE(u),
    h = a?.title,
    p = a !== null;
  let f;
  e[10] !== a || e[11] !== o.handleDismiss || e[12] !== o.handleSwitch || e[13] !== o.handleUseInIde ? (f = a === null ? null : NXe(W9T, {
    content: a,
    onDismiss: o.handleDismiss,
    onSwitch: o.handleSwitch,
    onUseInIde: o.handleUseInIde
  }), e[10] = a, e[11] = o.handleDismiss, e[12] = o.handleSwitch, e[13] = o.handleUseInIde, e[14] = f) : f = e[14];
  let g;
  return e[15] !== o.handleDismiss || e[16] !== d || e[17] !== h || e[18] !== p || e[19] !== f ? (g = G9T({
    announcement: h,
    available: p,
    content: f,
    eventKey: d,
    onDismiss: o.handleDismiss
  }), e[15] = o.handleDismiss, e[16] = d, e[17] = h, e[18] = p, e[19] = f, e[20] = g) : g = e[20], g;
}
var QW_ = L({
  "glass-credit-grant-banner.react.js"() {
    "use strict";

    E(), Rt(), tQ(), $9T();
  }
});
import { c as q9T } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as dDc } from "./react-runtime/react/esm-jsx-runtime-production.js";
function z9T(t) {
  const e = q9T(6),
    {
      model: n
    } = t;
  let i;
  return e[0] !== n.action || e[1] !== n.description || e[2] !== n.onAction || e[3] !== n.onDismiss || e[4] !== n.title ? (i = dDc(gi.Root, {
    "data-component": "grok-bot-contextual-banner",
    children: dDc(gi.Banner, {
      children: dDc(o3g, {
        action: n.action,
        description: n.description,
        onAction: n.onAction,
        onDismiss: n.onDismiss,
        title: n.title
      })
    })
  }), e[0] = n.action, e[1] = n.description, e[2] = n.onAction, e[3] = n.onDismiss, e[4] = n.title, e[5] = i) : i = e[5], i;
}