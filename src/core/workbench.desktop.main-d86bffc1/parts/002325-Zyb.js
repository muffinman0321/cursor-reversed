function Zyb(e) {
  const t = Vyb(71),
    {
      teamId: n,
      enabled: i,
      canManage: r
    } = e,
    s = qi(ju),
    o = qi(Xs),
    a = qyb(),
    c = dE(),
    l = a.user.authId;
  let u;
  t[0] !== l || t[1] !== n ? (u = tu.managedAutomationTeamSettings(l, n), t[0] = l, t[1] = n, t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] !== s || t[4] !== n ? (p = async Re => {
    const {
      signal: Ne
    } = Re;
    if (n === void 0) throw new Error("Team is required");
    const Ke = await s.automationsClient();
    return Kyb({
      client: Ke,
      signal: Ne,
      teamId: n
    });
  }, t[3] = s, t[4] = n, t[5] = p) : p = t[5];
  let g;
  t[6] !== o || t[7] !== l || t[8] !== i || t[9] !== n ? (g = i && n !== void 0 && o.isAuthenticated() && l !== "", t[6] = o, t[7] = l, t[8] = i, t[9] = n, t[10] = g) : g = t[10];
  let f;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (f = XE(2), t[11] = f) : f = t[11];
  let v;
  t[12] !== h || t[13] !== p || t[14] !== g ? (v = {
    queryKey: h,
    queryFn: p,
    enabled: g,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: f
  }, t[12] = h, t[13] = p, t[14] = g, t[15] = v) : v = t[15];
  const b = yb(v);
  let y;
  t[16] !== l || t[17] !== n ? (y = uAp(l, n), t[16] = l, t[17] = n, t[18] = y) : y = t[18];
  const w = y;
  let E;
  t[19] !== w ? (E = () => LVo(w), t[19] = w, t[20] = E) : E = t[20];
  const [x, A] = zyb(E);
  let M;
  t[21] !== x || t[22] !== w ? (M = x.scopeKey === w ? x : LVo(w), t[21] = x, t[22] = w, t[23] = M) : M = t[23];
  const {
    pendingCounts: D,
    errorFeatures: L
  } = M;
  let O;
  t[24] === Symbol.for("react.memo_cache_sentinel") ? (O = (Re, Ne, Ke) => {
    const qe = uAp(Re.authId, Re.teamId);
    A(je => je.scopeKey === qe ? Ke(je) : Ne === "start" ? Ke(LVo(qe)) : je);
  }, t[24] = O) : O = t[24];
  const F = O,
    H = n ?? "personal";
  let B;
  t[25] !== l || t[26] !== H ? (B = [...tu.all, "managedAutomationTeamSettingsMutation", l, H], t[25] = l, t[26] = H, t[27] = B) : B = t[27];
  let G;
  t[28] !== s ? (G = async Re => {
    const Ne = await s.automationsClient();
    return Yyb({
      change: {
        enabled: Re.enabled,
        feature: Re.feature
      },
      client: Ne,
      teamId: Re.teamId
    });
  }, t[28] = s, t[29] = G) : G = t[29];
  let j;
  t[30] === Symbol.for("react.memo_cache_sentinel") ? (j = Re => {
    F(Re, "start", Ne => ({
      ...Ne,
      pendingCounts: cAp(Ne.pendingCounts, Re.feature, 1),
      errorFeatures: lAp(Ne.errorFeatures, Re.feature)
    }));
  }, t[30] = j) : j = t[30];
  let q;
  t[31] !== c ? (q = (Re, Ne) => {
    c.setQueryData(tu.managedAutomationTeamSettings(Ne.authId, Ne.teamId), Re), F(Ne, "finish", Ke => ({
      ...Ke,
      errorFeatures: lAp(Ke.errorFeatures, Ne.feature)
    }));
  }, t[31] = c, t[32] = q) : q = t[32];
  let z, Y;
  t[33] === Symbol.for("react.memo_cache_sentinel") ? (z = (Re, Ne) => {
    F(Ne, "finish", Ke => ({
      ...Ke,
      errorFeatures: Xyb(Ke.errorFeatures, Ne.feature)
    }));
  }, Y = (Re, Ne, Ke) => {
    F(Ke, "finish", qe => ({
      ...qe,
      pendingCounts: cAp(qe.pendingCounts, Ke.feature, -1)
    }));
  }, t[33] = z, t[34] = Y) : (z = t[33], Y = t[34]);
  let Z;
  t[35] !== B || t[36] !== G || t[37] !== q ? (Z = {
    mutationKey: B,
    mutationFn: G,
    onMutate: j,
    onSuccess: q,
    onError: z,
    onSettled: Y
  }, t[35] = B, t[36] = G, t[37] = q, t[38] = Z) : Z = t[38];
  const X = WN(Z);
  let K;
  t[39] !== l || t[40] !== X || t[41] !== n ? (K = Re => {
    n === void 0 || l === "" || X.mutate({
      authId: l,
      teamId: n,
      feature: "security",
      enabled: Re
    });
  }, t[39] = l, t[40] = X, t[41] = n, t[42] = K) : K = t[42];
  const Q = K;
  let te;
  t[43] !== l || t[44] !== X || t[45] !== n ? (te = Re => {
    n === void 0 || l === "" || X.mutate({
      authId: l,
      teamId: n,
      feature: "approval",
      enabled: Re
    });
  }, t[43] = l, t[44] = X, t[45] = n, t[46] = te) : te = t[46];
  const ee = te,
    ne = !r || b.data === void 0 || b.isError;
  b.data?.securityAgentDisabled;
  const oe = b.data?.securityAgentDisabled !== !0;
  let ce;
  t[47] !== L || t[48] !== D ? (ce = aAp({
    feature: "security",
    errorFeatures: L,
    pendingCounts: D
  }), t[47] = L, t[48] = D, t[49] = ce) : ce = t[49];
  let le;
  t[50] !== ne || t[51] !== Q || t[52] !== oe || t[53] !== ce ? (le = {
    enabled: oe,
    disabled: ne,
    ...ce,
    onEnabledChange: Q
  }, t[50] = ne, t[51] = Q, t[52] = oe, t[53] = ce, t[54] = le) : le = t[54];
  const ue = le;
  let de;
  t[55] !== ne || t[56] !== L || t[57] !== ee || t[58] !== D || t[59] !== b.data?.approvalAgentDisabled ? (de = () => ({
    enabled: b.data?.approvalAgentDisabled !== !0,
    disabled: ne,
    ...aAp({
      feature: "approval",
      errorFeatures: L,
      pendingCounts: D
    }),
    onEnabledChange: ee
  }), t[55] = ne, t[56] = L, t[57] = ee, t[58] = D, t[59] = b.data?.approvalAgentDisabled, t[60] = de) : de = t[60], b.data?.approvalAgentDisabled;
  let pe;
  t[61] !== de ? (pe = de(), t[61] = de, t[62] = pe) : pe = t[62];
  const fe = pe,
    me = b.isPending && !b.isFetched,
    Ce = b.isError ? "Unable to load Automations settings" : void 0;
  let ye;
  t[63] !== b ? (ye = () => {
    b.refetch();
  }, t[63] = b, t[64] = ye) : ye = t[64];
  let ke;
  return t[65] !== fe || t[66] !== ue || t[67] !== me || t[68] !== Ce || t[69] !== ye ? (ke = {
    securityControl: ue,
    approvalControl: fe,
    isLoading: me,
    queryError: Ce,
    refetch: ye
  }, t[65] = fe, t[66] = ue, t[67] = me, t[68] = Ce, t[69] = ye, t[70] = ke) : ke = t[70], ke;
}
var dAp,
  hAp,
  pAp,
  Qyb = W({
    "use-managed-automation-team-settings.react.js"() {
      "use strict";

      I(), mg(), Fx(), eh(), Bv(), wo(), Ec(), my(), dAp = {
        security: "Failed to update Security Agents",
        approval: "Failed to update PR Routing & Approval"
      }, hAp = {
        security: 0,
        approval: 0
      }, pAp = new Set();
    }
  });
import { APPROVAL_AGENT_MANAGED_TYPE as Jyb, APPROVAL_AGENT_METADATA_MARKER as eSb, SECURITY_AGENT_MANAGED_TYPES as tSb, SECURITYBOT_METADATA_MARKER as mAp } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as nSb } from "./workbench.anysphere-ui-automations.js";
import { getManagedAgentsOnboardingAgentPath as iSb, getManagedAgentsOnboardingEntry as rSb, getManagedAgentsOnboardingEntryLabel as sSb, getManagedAgentsOnboardingEntryPath as NVo } from "./workbench.anysphere-ui-automations.js";
import { useCallback as gAp, useSyncExternalStore as oSb } from "./react-runtime/react/esm-index-production.js";
import { jsx as aSb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function cSb(e, t) {
  return Ae.parse(new URL(t, e).toString());
}
function lSb(e, {
  canManageTeamSettings: t,
  teamId: n
}) {
  if (e.kind !== "configuration" && e.kind !== "dashboard-only") return;
  const {
      availability: i
    } = e,
    r = 1 + (i.security ? 1 : 0) + (i.approval ? 1 : 0);
  let s = !1;
  if (e.kind === "configuration") {
    let o = 0;
    e.bugbotEnabled && (o += 1), i.security && (e.securityReviewerEnabled || e.vulnerabilityScannerEnabled) && (o += 1), i.approval && e.approvalEnabled && (o += 1), s = r > 0 && o === r;
  }
  return rSb({
    allOnboardingAgentsEnabled: s,
    canManageTeamSettings: t,
    isTeamScope: n !== void 0
  });
}
function uSb(e) {
  return e.access !== "full" || !e.enabled ? !1 : e.managedType !== void 0 && tSb.has(e.managedType) || e.description.includes(mAp);
}
function dSb(e) {
  const t = `<!-- ${mAp}`,
    n = e.indexOf(t);
  if (n === -1) return;
  const i = e.indexOf(" -->", n + t.length);
  if (i !== -1) try {
    const r = JSON.parse(e.slice(n + t.length, i));
    return typeof r != "object" || r === null || !("botType" in r) ? void 0 : typeof r.botType == "string" ? r.botType : void 0;
  } catch {
    return;
  }
}
function fAp(e) {
  if (e.managedType !== void 0) return e.managedType === "VULNERABILITY_SCANNER";
  const t = dSb(e.description);
  return t !== void 0 ? t === "vulnerability-scanner" : e.triggerKinds.includes("cron");
}
function hSb(e) {
  return e.access !== "full" || !e.enabled ? !1 : e.managedType === Jyb || e.description.includes(eSb);
}
function pSb({
  automations: e,
  automationsError: t,
  automationsLoading: n,
  bugbotEnabled: i,
  changeMonitorEnabled: r,
  changeMonitorLoading: s,
  managedSettingsError: o,
  managedSettingsLoading: a,
  managedSettingsRevampEnabled: c,
  approvalSettingEnabled: l,
  securitySettingEnabled: u
}) {
  const h = {
    approval: !0,
    security: !0
  };
  if (n || a || s) return {
    kind: "loading"
  };
  const g = !c || u ? e.filter(uSb) : [],
    f = g.some(y => !fAp(y)),
    v = g.some(fAp),
    b = e.some(hSb) && (!c || l);
  return i || f || v || b || r ? {
    kind: "configuration",
    approvalEnabled: b,
    availability: h,
    bugbotEnabled: i,
    securityReviewerEnabled: f,
    vulnerabilityScannerEnabled: v
  } : t || o ? {
    kind: "dashboard-only",
    availability: h
  } : {
    kind: "get-started"
  };
}
function vAp({
  workspace: e
}) {
  const t = qmr(),
    n = nSb(),
    i = ST(oBh),
    r = qi(zs),
    s = qi(D1),
    o = qi(KS),
    {
      teamId: a,
      isTeamAdmin: c
    } = nAp(),
    l = Hyb(e, a, t.enabled),
    u = n.useAutomationViews({
      teamId: a
    }),
    h = Zyb({
      teamId: a,
      enabled: t.enabled && i && a !== void 0,
      canManage: c
    }),
    p = gAp(L => {
      const O = o.onDidRefreshServerConfig(L);
      return () => O.dispose();
    }, [o]),
    g = gAp(() => o.cachedServerConfig.bugbotConfig?.bugbotPlanEnabled === !0, [o]),
    f = oSb(p, g, () => !1);
  if (!t.enabled) return null;
  const v = L => {
      r.open(cSb(s.getWebsiteUrl(), L), {
        openExternal: !0,
        fromUserGesture: !0
      });
    },
    b = NVo($He, "get-started"),
    y = NVo($He, "learn-more"),
    w = i && a !== void 0 && h.isLoading,
    E = i && a !== void 0 && h.queryError !== void 0,
    x = pSb({
      approvalSettingEnabled: h.approvalControl.enabled,
      automations: u.data ?? [],
      automationsError: u.error !== null,
      automationsLoading: u.isLoading,
      bugbotEnabled: f,
      changeMonitorEnabled: l.visible && l.enabled,
      changeMonitorLoading: l.loading,
      managedSettingsError: E,
      managedSettingsLoading: w,
      managedSettingsRevampEnabled: i,
      securitySettingEnabled: h.securityControl.enabled
    }),
    A = lSb(x, {
      canManageTeamSettings: c,
      teamId: a
    }),
    M = A === void 0 ? void 0 : {
      label: sSb(A),
      onClick: () => v(NVo($He, A))
    },
    D = l.visible && l.settingKnown ? {
      description: Wxp,
      enabled: l.enabled,
      onEnable: () => v(_Ap),
      onOpen: () => v(OVo),
      title: DVo
    } : void 0;
  return aSb(otf, {
    changeMonitor: D,
    mediaBaseUrl: s.getWebsiteUrl(),
    onboardingCta: M,
    onEnableAgent: L => v(iSb($He, L === "security-reviewer" || L === "vulnerability-scanner" ? "security" : L)),
    onGetStarted: () => v(b),
    onOpenAgent: L => v(bAp[L]),
    onOpenDashboard: () => v(y),
    state: x
  });
}
var $He,
  OVo,
  _Ap,
  bAp,
  mSb = W({
    "glass-from-cursor-agents.react.js"() {
      "use strict";

      I(), Sc(), mi(), Qt(), O0(), m9(), sE(), uP(), zmr(), Ec(), Gxp(), sAp(), jyb(), Qyb(), lo(), $He = `${vEi}/from-cursor`, OVo = `${vEi}/rollouts`, _Ap = `${OVo}?setup=1`, bAp = {
        bugbot: `${$He}/bugbot`,
        "security-reviewer": `${$He}/security-reviewer`,
        "vulnerability-scanner": `${$He}/vulnerability-scanner`,
        "pr-routing": `${$He}/pr-routing-and-approval`
      };
    }
  });
import { CustomerEvalsTabbedList as gSb } from "./workbench.anysphere-ui-automations.js";
import { AutomationsListPageShell as fSb } from "./workbench.anysphere-ui-automations.js";
import { RunSummaryOverview as vSb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsNavigate as _Sb, useAutomationsRuntime as bSb } from "./workbench.anysphere-ui-automations.js";
import { buildIdTemplateGallerySections as ySb, getDynamicPopularTemplateIds as SSb, getUsedTemplateIdsForCurrentUser as kSb, isTemplateGalleryCatalogReady as wSb, TemplateGallery as CSb } from "./workbench.anysphere-ui-automations.js";
import { useCallback as j2e, useMemo as wIt, useState as TSb } from "./react-runtime/react/esm-index-production.js";
import { jsx as mj, jsxs as z$n } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ESb(e) {
  return up(e);
}
function yAp({
  workspace: e,
  tab: t,
  onTabChange: n,
  onCreateEval: i,
  onSelectEval: r,
  headerVariant: s = "page",
  topPadding: o
}) {
  const a = bSb(),
    c = _Sb(),
    u = qi(Xs).getTeamId(),
    h = B$n({
      teamId: u,
      enabled: u != null
    }),
    p = u == null ? "private" : h.data?.defaultAutomationScope ?? (h.isLoading ? void 0 : "team_visible"),
    [g, f] = TSb(""),
    v = SVo(e),
    b = S_b(e),
    {
      data: y,
      isLoading: w,
      error: E,
      refetch: x
    } = Jmr(e, {
      teamId: u
    }),
    A = pZt(V$n, !0),
    M = t === "evals" && !A ? "mine" : t,
    D = Qvb(e, {
      teamId: u ?? void 0,
      enabled: A && M === "evals"
    }),
    L = Omr(u ?? void 0, {
      enabled: A && M === "evals"
    }),
    O = a.useTemplateViews(),
    F = wSb({
      error: O.error,
      isLoading: O.isLoading,
      templates: O.data
    }),
    H = E_b({
      tab: M,
      isLoading: w,
      automationsError: E,
      templateCatalog: O
    }),
    B = Fxp(e, {
      teamId: u
    }),
    G = wIt(() => (B.data ?? []).filter(Be => !(Be.access === "full" && Be.hidden === !0)), [B.data]),
    j = j2e(Be => {
      const et = y?.find(lt => lt.workflow?.automationId === Be)?.workflow;
      if (et === void 0) return;
      const Qe = et.workflow !== void 0 ? et.workflow.toJson() : void 0;
      return {
        name: et.name,
        description: et.description,
        workflowJson: Qe !== void 0 && ESb(Qe) ? Qe : {}
      };
    }, [y]),
    q = a.user.numericId ?? null,
    z = wIt(() => {
      let Be = G;
      if (M === "mine") {
        if (q === null) return [];
        Be = Be.filter(et => et.access === "full" && et.ownerUserId === q);
      }
      const dt = g.trim().toLowerCase();
      return dt === "" ? Be : Be.filter(et => et.name.toLowerCase().includes(dt) || et.ownerName.toLowerCase().includes(dt));
    }, [G, q, M, g]),
    Y = wIt(() => {
      const Be = new Map();
      for (const et of xVo(y ?? [])) Be.set(et.id, et.label);
      const dt = new Map();
      for (const et of AVo(L.data ?? [])) dt.set(et.id, et.label);
      return (D.data?.definitions ?? []).map(et => zvb(et, {
        automationLabelById: Be,
        userLabelById: dt
      }));
    }, [y, D.data?.definitions, L.data]),
    Z = wIt(() => kSb({
      agents: G.flatMap(Be => Be.access === "full" ? [{
        userId: Be.ownerUserId,
        templateId: Be.templateId
      }] : []),
      includeAllVisibleAgents: u !== void 0,
      userId: q
    }), [G, q, u]),
    X = Qmr(),
    K = wIt(() => new Set([...Z, ...X]), [Z, X]),
    Q = enb(SAp, "group", y !== void 0 && E === null && F),
    te = wIt(() => [...SSb({
      group: Q === "treatment" ? "treatment" : "control",
      usedTemplateIds: K
    })], [Q, K]),
    ee = j2e(Be => {
      c({
        kind: "edit",
        automationId: Be.automationId
      });
    }, [c]),
    ne = j2e(async Be => {
      await v.mutateAsync(Be);
    }, [v]),
    oe = j2e(() => {
      H.onCreateAgent(), c({
        kind: "new"
      });
    }, [c, H]),
    ce = j2e(() => {
      i?.();
    }, [i]),
    le = j2e(Be => {
      H.onTabChange(Be), n(Be);
    }, [n, H]),
    ue = j2e(Be => {
      (Be === "mine" || Be === "team" || Be === "evals") && le(Be);
    }, [le]),
    de = j2e(Be => {
      c({
        kind: "new",
        prefillKey: Be
      });
    }, [c]),
    pe = j2e(Be => ySb({
      templates: Be,
      suggestedTemplateIds: te,
      sectionTitles: {
        suggested: "Most popular automations",
        more: "More automation templates"
      },
      defaultMoreSectionOpen: !w && G.length === 0
    }), [G.length, w, te]),
    fe = j2e(() => {
      c({
        kind: "all-runs"
      });
    }, [c]),
    me = qmr().enabled,
    Ce = a.useRunSummary({
      teamId: u,
      enabled: !me
    }),
    ye = Ovp({
      legacyNewAgentLabel: "New Automation",
      rolloutEnabled: me
    }),
    ke = M === "evals",
    Re = D.error instanceof Error ? D.error.message : void 0,
    Ne = wIt(() => [{
      value: "mine",
      label: "Mine"
    }, {
      value: "team",
      label: "Team"
    }, ...(A ? [{
      value: "evals",
      label: "Evals"
    }] : [])], [A]),
    Ke = me ? {
      createButton: "Add Automation",
      emptyDescription: wVo,
      emptyTitle: ye.emptyTitle,
      nameColumn: ye.nameColumn
    } : {
      createButton: "Add Automation",
      emptyTitle: "No Automations Yet",
      nameColumn: ye.pageTitle
    },
    je = me ? mj(Sr, {
      tone: "secondary",
      onClick: fe,
      size: "sm",
      variant: "text",
      trailingIcon: "arrow-right-up",
      children: "All Runs"
    }) : void 0,
    it = me ? void 0 : mj(vSb, {
      histogram: Ce.histogram,
      isSummaryLoading: Ce.isLoading,
      onOpenRunHistory: fe,
      totalAutomations: G.length,
      totalAutomationsLoading: w,
      windows: Ce.windows
    }),
    Ge = z$n("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
      children: [A && i !== void 0 ? mj(Sr, {
        onClick: ce,
        rounded: !0,
        size: "lg",
        variant: "outline",
        children: "New Eval"
      }) : null, z$n(Sr, {
        tone: "monochrome",
        onClick: oe,
        rounded: !0,
        size: "lg",
        variant: "primary",
        children: [me ? null : mj(ki, {
          name: "add"
        }), ye.newAutomationButtonLabel]
      })]
    }),
    Xe = s === "cloud-subpanel" ? mj(z7s, {
      description: "Cloud automations run agents from a variety of environment triggers or on a scheduled basis",
      title: "Cloud Automations",
      trailing: Ge
    }) : mj(gxp, {
      trailing: Ge
    });
  return E !== null ? mEp(E) ? mj(TVo, {}) : mj("div", {
    className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1",
    children: mj("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
      children: z$n("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
        children: [Xe, mj(vAp, {
          workspace: e
        }), z$n("div", {
          className: "glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1pkpdue glass-f1vpex glass-tgesqp glass-10cfkro glass-1dbk7ps glass-193t4r6 glass-2b8uid",
          children: [mj($s, {
            color: "tertiary",
            size: "sm",
            children: "Unable to load automations."
          }), mj(Sr, {
            onClick: () => {
              x();
            },
            variant: "primary",
            children: "Retry"
          })]
        })]
      })
    })
  }) : ke ? mj("div", {
    ...{
      0: {
        className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1"
      },
      1: {
        className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-1q8uoa4 glass-1hr4iz1 glass-1avjwpx"
      }
    }[(o === "compact") << 0],
    children: mj("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
      children: z$n("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
        children: [Xe, mj(gSb, {
          errorMessage: Re,
          isLoading: D.isLoading,
          items: Y,
          onCreate: i,
          onSearchQueryChange: f,
          onSelectItem: r,
          searchQuery: g,
          tabs: {
            options: Ne,
            value: M,
            onChange: ue
          }
        })]
      })
    })
  }) : mj(fSb, {
    agents: z,
    defaultAutomationScope: p,
    getAgentWorkflowJson: j,
    header: Xe,
    isLoading: w,
    isSearching: g.trim() !== "",
    onCreateAgent: oe,
    onDeleteAgent: ne,
    onDuplicateAgent: de,
    onSelectAgent: ee,
    labels: Ke,
    overview: me ? mj(vAp, {
      workspace: e
    }) : it,
    platform: b,
    search: {
      value: g,
      onChange: f,
      expandable: !1,
      placeholder: "Search..."
    },
    searchLeading: je,
    themeTypeMapping: IVo,
    tabs: {
      options: Ne,
      value: M,
      onChange: ue
    },
    templateGallery: mj(CSb, {
      buildSections: pe,
      onTemplateSelected: H.onTemplateSelected,
      onTemplateStartBuilding: H.onTemplateStartBuilding,
      platform: b,
      themeTypeMapping: IVo
    }),
    topPadding: o
  });
}
var SAp,
  ISb = W({
    "glass-automations-list-view.react.js"() {
      "use strict";

      I(), mi(), Ir(), wo(), q7n(), uP(), zmr(), Ec(), jvb(), Xmr(), Zmr(), Bxp(), CVo(), q$n(), Mmr(), $$o(), Cxp(), w_b(), I_b(), RVo(), mSb(), kVo(), Fmr(), Rjo(), SAp = "dynamic_automation_templates";
    }
  });
import { c as xSb } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ASb(e) {
  const t = xSb(3),
    n = dE();
  let i;
  if (t[0] !== e || t[1] !== n) {
    e: {
      const r = n.getQueriesData({
        queryKey: tu.lists()
      });
      for (const [, s] of r) {
        const o = s?.find(a => a.workflow?.automationId === e)?.workflow;
        if (o !== void 0) {
          i = o.name;
          break e;
        }
      }
      i = void 0;
    }
    t[0] = e, t[1] = n, t[2] = i;
  } else i = t[2];
  return i;
}
var RSb = W({
  "use-cached-automation-name.react.js"() {
    "use strict";

    I(), mg(), my();
  }
});
import { c as MSb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as DSb } from "./workbench.anysphere-ui-automations.js";
import { isHiddenNoRepoAutomationEnvironment as PSb } from "./workbench.anysphere-ui-automations.js";
function kAp(e, t) {
  const n = MSb(21),
    i = DSb(),
    r = Ou(e, ju),
    s = qi(Xs),
    o = i.team.teamId,
    a = i.user.authId;
  let c;
  n[0] !== a || n[1] !== o ? (c = wAp.list(a, o), n[0] = a, n[1] = o, n[2] = c) : c = n[2];
  let l;
  n[3] !== r ? (l = async y => {
    const {
      signal: w
    } = y;
    return (await (await r.backgroundComposerClient()).listEnvironments(new wCt({
      includeEnvironmentJson: !0
    }), {
      signal: w
    })).environments;
  }, n[3] = r, n[4] = l) : l = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== t.enabled ? (u = t.enabled && s.isAuthenticated() && a !== "", n[5] = s, n[6] = a, n[7] = t.enabled, n[8] = u) : u = n[8];
  let h;
  n[9] === Symbol.for("react.memo_cache_sentinel") ? (h = XE(2), n[9] = h) : h = n[9];
  let p;
  n[10] !== c || n[11] !== l || n[12] !== u ? (p = {
    queryKey: c,
    queryFn: l,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: h,
    placeholderData: NSb
  }, n[10] = c, n[11] = l, n[12] = u, n[13] = p) : p = n[13];
  const g = yb(p);
  let f;
  n[14] !== g.data ? (f = g.data ?? [], n[14] = g.data, n[15] = f) : f = n[15];
  let v;
  n[16] !== f ? (v = f.filter(LSb), n[16] = f, n[17] = v) : v = n[17];
  let b;
  return n[18] !== g.isLoading || n[19] !== v ? (b = {
    environments: v,
    isLoading: g.isLoading
  }, n[18] = g.isLoading, n[19] = v, n[20] = b) : b = n[20], b;
}
function LSb(e) {
  return !PSb(e);
}
function NSb(e) {
  return e;
}
var wAp,
  CAp = W({
    "use-customer-evals-environments-query.react.js"() {
      "use strict";

      I(), mg(), Rp(), eh(), Bv(), wo(), Ec(), wAp = {
        list: (e, t) => ["customer-evals-environments", e, t ?? "personal"]
      };
    }
  });
import { c as OSb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { CustomerEvalDefinitionForm as FSb, CustomerEvalDetailFrame as TAp, INITIAL_CUSTOMER_EVAL_DRAFT as Hpe } from "./workbench.anysphere-ui-automations.js";
import { validateCronExpression as BSb } from "./workbench.anysphere-ui-automations.js";
import { useState as EAp } from "./react-runtime/react/esm-index-production.js";
import { jsx as pQt, Fragment as USb, jsxs as $Sb } from "./react-runtime/react/esm-jsx-runtime-production.js";
function HSb(e) {
  return e.name !== Hpe.name || e.description !== Hpe.description || e.targetKind !== Hpe.targetKind || e.automationId !== Hpe.automationId || e.createdByUserIds.length !== Hpe.createdByUserIds.length || e.createdByUserIds.some((t, n) => t !== Hpe.createdByUserIds[n]) || e.environmentPublicIds.length !== Hpe.environmentPublicIds.length || e.environmentPublicIds.some((t, n) => t !== Hpe.environmentPublicIds[n]) || e.schedule.enabled !== Hpe.schedule.enabled || e.schedule.cron !== Hpe.schedule.cron || JSON.stringify(e.judgedMetrics) !== JSON.stringify(Hpe.judgedMetrics) || JSON.stringify(e.staticMetrics) !== JSON.stringify(Hpe.staticMetrics);
}
function WSb(e) {
  const t = OSb(61),
    {
      workspace: n,
      onCreated: i,
      onBack: r
    } = e,
    s = qi(Xs),
    o = qi(m0);
  let a;
  t[0] !== s ? (a = s.getTeamId() ?? void 0, t[0] = s, t[1] = a) : a = t[1];
  const c = a,
    l = ST(V$n),
    [u, h] = EAp(Hpe),
    [p, g] = EAp(null);
  let f;
  t[2] !== u ? (f = HSb(u), t[2] = u, t[3] = f) : f = t[3], WTp(f);
  let b;
  t[4] !== c ? (b = {
    teamId: c,
    disableRefetch: !0
  }, t[4] = c, t[5] = b) : b = t[5];
  const y = Jmr(n, b);
  let w;
  t[6] !== l ? (w = {
    enabled: l
  }, t[6] = l, t[7] = w) : w = t[7];
  const {
    environments: E,
    isLoading: x
  } = kAp(n, w);
  let A;
  t[8] !== l ? (A = {
    enabled: l
  }, t[8] = l, t[9] = A) : A = t[9];
  const M = Omr(c, A),
    D = t_b(n, c);
  let L;
  t[10] !== y.data ? (L = y.data ?? [], t[10] = y.data, t[11] = L) : L = t[11];
  let O;
  t[12] !== L ? (O = xVo(L), t[12] = L, t[13] = O) : O = t[13];
  const F = O;
  let H;
  t[14] !== E ? (H = Axp(E), t[14] = E, t[15] = H) : H = t[15];
  const B = H;
  let G;
  t[16] !== M.data ? (G = M.data ?? [], t[16] = M.data, t[17] = G) : G = t[17];
  let j;
  t[18] !== G ? (j = AVo(G), t[18] = G, t[19] = j) : j = t[19];
  const q = j;
  let z;
  t[20] !== D || t[21] !== u.automationId || t[22] !== u.createdByUserIds || t[23] !== u.description || t[24] !== u.environmentPublicIds || t[25] !== u.judgedMetrics || t[26] !== u.name || t[27] !== u.schedule || t[28] !== u.staticMetrics || t[29] !== u.targetKind || t[30] !== i ? (z = async () => {
    if (u.targetKind === "automation" && u.automationId.trim() === "") {
      g("Select an automation");
      return;
    }
    const ue = u.createdByUserIds.map(jSb);
    if (u.targetKind === "created_by_users") {
      const me = ue.length > 0,
        Ce = ue.every(GSb);
      if (!me || !Ce) {
        g("Select at least one creator");
        return;
      }
    }
    if (u.environmentPublicIds.length < 1) {
      g("Select at least one environment");
      return;
    }
    if (u.schedule.enabled) {
      const me = BSb(u.schedule.cron);
      if (me !== void 0) {
        g(me);
        return;
      }
    }
    const de = [];
    for (const me of u.judgedMetrics) {
      const Ce = Ixp(me.min),
        ye = Ixp(me.max);
      if (me.name.trim() === "" || me.prompt.trim() === "" || Ce === void 0 || ye === void 0) {
        g("Each judged metric needs name, min, max, and prompt");
        return;
      }
      de.push({
        name: me.name.trim(),
        min: Ce,
        max: ye,
        prompt: me.prompt.trim()
      });
    }
    g(null);
    const fe = (await D.mutateAsync({
      name: u.name,
      description: u.description.trim() || void 0,
      target: u.targetKind === "automation" ? {
        kind: "automation",
        automationId: u.automationId
      } : {
        kind: "created_by_users",
        userIds: ue
      },
      environmentPublicIds: u.environmentPublicIds,
      judgedMetrics: de,
      staticMetrics: u.staticMetrics,
      scheduleCron: u.schedule.enabled ? u.schedule.cron : void 0
    })).definition?.customerEvalDefinitionId ?? "";
    fe !== "" && i(fe);
  }, t[20] = D, t[21] = u.automationId, t[22] = u.createdByUserIds, t[23] = u.description, t[24] = u.environmentPublicIds, t[25] = u.judgedMetrics, t[26] = u.name, t[27] = u.schedule, t[28] = u.staticMetrics, t[29] = u.targetKind, t[30] = i, t[31] = z) : z = t[31];
  const Y = z;
  let Z;
  t[32] !== r || t[33] !== o ? (Z = async () => {
    (await _jo(o)) && r();
  }, t[32] = r, t[33] = o, t[34] = Z) : Z = t[34];
  const X = Z;
  if (!l) {
    let ue;
    return t[35] === Symbol.for("react.memo_cache_sentinel") ? (ue = pQt(TAp, {
      children: pQt($s, {
        color: "tertiary",
        size: "md",
        children: "Customer Evals UI is not enabled for your account."
      })
    }), t[35] = ue) : ue = t[35], ue;
  }
  let K;
  t[36] !== D.error || t[37] !== p ? (K = p ?? Ymr(D.error) ?? void 0, t[36] = D.error, t[37] = p, t[38] = K) : K = t[38];
  let Q;
  t[39] !== Y ? (Q = () => {
    Y();
  }, t[39] = Y, t[40] = Q) : Q = t[40];
  const te = D.isPending ? "Creating\u2026" : "Create";
  let ee;
  t[41] !== D.isPending || t[42] !== Q || t[43] !== te ? (ee = pQt(Sr, {
    disabled: D.isPending,
    onClick: Q,
    tone: "monochrome",
    variant: "primary",
    children: te
  }), t[41] = D.isPending, t[42] = Q, t[43] = te, t[44] = ee) : ee = t[44];
  let ne;
  t[45] !== X ? (ne = pQt(Sr, {
    onClick: () => {
      X();
    },
    tone: "secondary",
    variant: "text",
    children: "Cancel"
  }), t[45] = X, t[46] = ne) : ne = t[46];
  let oe;
  t[47] !== ee || t[48] !== ne ? (oe = $Sb(USb, {
    children: [ee, ne]
  }), t[47] = ee, t[48] = ne, t[49] = oe) : oe = t[49];
  let ce;
  t[50] === Symbol.for("react.memo_cache_sentinel") ? (ce = ue => {
    h(ue), g(null);
  }, t[50] = ce) : ce = t[50];
  let le;
  return t[51] !== F || t[52] !== y.isLoading || t[53] !== u || t[54] !== B || t[55] !== x || t[56] !== K || t[57] !== oe || t[58] !== M.isLoading || t[59] !== q ? (le = pQt(TAp, {
    children: pQt(FSb, {
      automationOptions: F,
      automationsLoading: y.isLoading,
      draft: u,
      environmentOptions: B,
      environmentsLoading: x,
      errorMessage: K,
      footer: oe,
      onChange: ce,
      userOptions: q,
      usersLoading: M.isLoading
    })
  }), t[51] = F, t[52] = y.isLoading, t[53] = u, t[54] = B, t[55] = x, t[56] = K, t[57] = oe, t[58] = M.isLoading, t[59] = q, t[60] = le) : le = t[60], le;
}
function GSb(e) {
  return Number.isSafeInteger(e) && e > 0;
}
function jSb(e) {
  return Number(e);
}
var VSb = W({
  "glass-customer-evals-create-view.react.js"() {
    "use strict";

    I(), mi(), WR(), wo(), uP(), Ec(), q$n(), Fmr(), Sjo(), Xmr(), CAp(), Zmr();
  }
});
import { c as qSb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { CustomerEvalDetailFrame as ngr, CustomerEvalDetailShell as zSb, CustomerEvalRunHistory as KSb } from "./workbench.anysphere-ui-automations.js";
import { jsx as V2e } from "./react-runtime/react/esm-jsx-runtime-production.js";
function YSb(e) {
  const t = qSb(43),
    {
      workspace: n,
      definitionId: i,
      onOpenSettings: r
    } = e,
    s = qi(Xs),
    o = dE();
  let a;
  t[0] !== s ? (a = s.getTeamId() ?? void 0, t[0] = s, t[1] = a) : a = t[1];
  const c = a,
    l = ST(V$n);
  let u;
  t[2] !== l || t[3] !== i || t[4] !== c ? (u = {
    definitionId: i,
    teamId: c,
    enabled: l
  }, t[2] = l, t[3] = i, t[4] = c, t[5] = u) : u = t[5];
  const h = Rxp(n, u);
  let p;
  t[6] !== l || t[7] !== i || t[8] !== c ? (p = {
    definitionId: i,
    teamId: c,
    enabled: l
  }, t[6] = l, t[7] = i, t[8] = c, t[9] = p) : p = t[9];
  const g = Jvb(n, p),
    f = g.error;
  let v;
  t[10] !== i || t[11] !== c ? (v = Z8.runList(i, c, void 0), t[10] = i, t[11] = c, t[12] = v) : v = t[12];
  const b = v;
  let y;
  t[13] !== g.data?.pages ? (y = g.data?.pages.flatMap(XSb) ?? [], t[13] = g.data?.pages, t[14] = y) : y = t[14];
  const w = y;
  let E;
  t[15] !== o || t[16] !== b ? (E = async () => {
    await o.resetQueries({
      exact: !0,
      queryKey: b
    });
  }, t[15] = o, t[16] = b, t[17] = E) : E = t[17];
  const x = E;
  if (!l) {
    let G;
    return t[18] === Symbol.for("react.memo_cache_sentinel") ? (G = V2e(ngr, {
      children: V2e($s, {
        color: "tertiary",
        size: "md",
        children: "Customer Evals UI is not enabled for your account."
      })
    }), t[18] = G) : G = t[18], G;
  }
  if (h.isLoading) {
    let G;
    return t[19] === Symbol.for("react.memo_cache_sentinel") ? (G = V2e(ngr, {
      children: V2e($s, {
        color: "tertiary",
        size: "sm",
        children: "Loading eval\u2026"
      })
    }), t[19] = G) : G = t[19], G;
  }
  if (h.error instanceof Error) {
    let G;
    return t[20] !== h.error.message ? (G = V2e(ngr, {
      children: V2e($s, {
        color: "red",
        size: "sm",
        children: h.error.message
      })
    }), t[20] = h.error.message, t[21] = G) : G = t[21], G;
  }
  const A = h.data?.definition;
  if (A === void 0) {
    let G;
    return t[22] === Symbol.for("react.memo_cache_sentinel") ? (G = V2e(ngr, {
      children: V2e($s, {
        color: "tertiary",
        size: "sm",
        children: "Eval not found."
      })
    }), t[22] = G) : G = t[22], G;
  }
  let M;
  t[23] !== r ? (M = G => {
    G === "details" && r();
  }, t[23] = r, t[24] = M) : M = t[24];
  const D = A.name;
  let L;
  t[25] !== f ? (L = Ymr(f), t[25] = f, t[26] = L) : L = t[26];
  let O;
  t[27] !== g ? (O = () => {
    g.fetchNextPage();
  }, t[27] = g, t[28] = O) : O = t[28];
  let F;
  t[29] !== x ? (F = () => {
    x();
  }, t[29] = x, t[30] = F) : F = t[30];
  let H;
  t[31] !== w || t[32] !== g.hasNextPage || t[33] !== g.isFetchingNextPage || t[34] !== g.isLoading || t[35] !== O || t[36] !== F || t[37] !== L ? (H = V2e(KSb, {
    aggregates: w,
    errorMessage: L,
    isLoading: g.isLoading,
    hasMoreRuns: g.hasNextPage,
    isLoadingMore: g.isFetchingNextPage,
    onLoadMore: O,
    onRefresh: F
  }), t[31] = w, t[32] = g.hasNextPage, t[33] = g.isFetchingNextPage, t[34] = g.isLoading, t[35] = O, t[36] = F, t[37] = L, t[38] = H) : H = t[38];
  let B;
  return t[39] !== A.name || t[40] !== H || t[41] !== M ? (B = V2e(zSb, {
    activeTabId: "runs",
    onTabChange: M,
    tabs: IAp,
    title: D,
    children: H
  }), t[39] = A.name, t[40] = H, t[41] = M, t[42] = B) : B = t[42], B;
}
function XSb(e) {
  return e.runs.map(ZSb);
}
function ZSb(e) {
  return {
    runId: e.runId,
    status: e.status,
    startedAt: e.startedAt?.toDate().toISOString(),
    completedAt: e.completedAt?.toDate().toISOString(),
    metrics: (e.snapshot?.metrics ?? []).map(QSb)
  };
}
function QSb(e) {
  return {
    name: e.name,
    avg: e.avg,
    failureCount: e.failureCount
  };
}
var IAp,
  JSb = W({
    "glass-customer-evals-runs-view.react.js"() {
      "use strict";

      I(), mi(), mg(), wo(), uP(), Ec(), Xmr(), Zmr(), IAp = [{
        id: "details",
        label: "Settings"
      }, {
        id: "runs",
        label: "Run History"
      }];
    }
  });
import { c as xAp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { CustomerEvalDefinitionForm as ekb, CustomerEvalDetailFrame as igr, CustomerEvalDetailShell as tkb } from "./workbench.anysphere-ui-automations.js";
import { validateCronExpression as nkb } from "./workbench.anysphere-ui-automations.js";
import { useState as rgr } from "./react-runtime/react/esm-index-production.js";
import { jsx as Pae, Fragment as ikb, jsxs as rkb } from "./react-runtime/react/esm-jsx-runtime-production.js";