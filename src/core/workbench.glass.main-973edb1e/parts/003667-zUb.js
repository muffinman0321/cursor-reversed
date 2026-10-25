function zUb({
  workspace: t,
  tab: e,
  onTabChange: n,
  onCreateEval: i,
  onSelectEval: r,
  headerVariant: s = "page",
  topPadding: o
}) {
  const a = kUI(),
    l = SUI(),
    u = Qe(ts).getTeamId(),
    d = yZi({
      teamId: u,
      enabled: u != null
    }),
    h = u == null ? "private" : d.data?.defaultAutomationScope ?? (d.isLoading ? void 0 : "team_visible"),
    [p, f] = xUI(""),
    g = Kiu(t),
    _ = rjI(t),
    {
      data: b,
      isLoading: y,
      error: S,
      refetch: k
    } = QJs(t, {
      teamId: u
    }),
    w = yb(VJs, !0),
    T = e === "evals" && !w ? "mine" : e,
    I = LUI(t, {
      teamId: u ?? void 0,
      enabled: w && T === "evals"
    }),
    A = UJs(u ?? void 0, {
      enabled: w && T === "evals"
    }),
    P = a.useTemplateViews(),
    M = EUI({
      error: P.error,
      isLoading: P.isLoading,
      templates: P.data
    }),
    N = ljI({
      tab: T,
      isLoading: y,
      automationsError: S,
      templateCatalog: P
    }),
    O = TUb(t, {
      teamId: u
    }),
    U = Oon(() => (O.data ?? []).filter(Ce => !(Ce.access === "full" && Ce.hidden === !0)), [O.data]),
    j = XQe(Ce => {
      const Re = b?.find(Fe => Fe.workflow?.automationId === Ce)?.workflow;
      if (Re === void 0) return;
      const Me = Re.workflow !== void 0 ? Re.workflow.toJson() : void 0;
      return {
        name: Re.name,
        description: Re.description,
        workflowJson: Me !== void 0 && KHI(Me) ? Me : {}
      };
    }, [b]),
    $ = a.user.numericId ?? null,
    H = Oon(() => {
      let Ce = U;
      if (T === "mine") {
        if ($ === null) return [];
        Ce = Ce.filter(Re => Re.access === "full" && Re.ownerUserId === $);
      }
      const De = p.trim().toLowerCase();
      return De === "" ? Ce : Ce.filter(Re => Re.name.toLowerCase().includes(De) || Re.ownerName.toLowerCase().includes(De));
    }, [U, $, T, p]),
    W = Oon(() => {
      const Ce = new Map();
      for (const Re of Xiu(b ?? [])) Ce.set(Re.id, Re.label);
      const De = new Map();
      for (const Re of Qiu(A.data ?? [])) De.set(Re.id, Re.label);
      return (I.data?.definitions ?? []).map(Re => PUI(Re, {
        automationLabelById: Ce,
        userLabelById: De
      }));
    }, [b, I.data?.definitions, A.data]),
    z = Oon(() => TUI({
      agents: U.flatMap(Ce => Ce.access === "full" ? [{
        userId: Ce.ownerUserId,
        templateId: Ce.templateId
      }] : []),
      includeAllVisibleAgents: u !== void 0,
      userId: $
    }), [U, $, u]),
    K = XJs(),
    G = Oon(() => new Set([...z, ...K]), [z, K]),
    Y = LKe(VHI, "group", b !== void 0 && S === null && M),
    Q = Oon(() => [...CUI({
      group: Y === "treatment" ? "treatment" : "control",
      usedTemplateIds: G
    })], [Y, G]),
    X = XQe(Ce => {
      l({
        kind: "edit",
        automationId: Ce.automationId
      });
    }, [l]),
    ee = XQe(async Ce => {
      await g.mutateAsync(Ce);
    }, [g]),
    te = XQe(() => {
      N.onCreateAgent(), l({
        kind: "new"
      });
    }, [l, N]),
    ie = XQe(() => {
      i?.();
    }, [i]),
    re = XQe(Ce => {
      N.onTabChange(Ce), n(Ce);
    }, [n, N]),
    se = XQe(Ce => {
      (Ce === "mine" || Ce === "team" || Ce === "evals") && re(Ce);
    }, [re]),
    oe = XQe(Ce => {
      l({
        kind: "new",
        prefillKey: Ce
      });
    }, [l]),
    le = XQe(Ce => wUI({
      templates: Ce,
      suggestedTemplateIds: Q,
      sectionTitles: {
        suggested: "Most popular automations",
        more: "More automation templates"
      },
      defaultMoreSectionOpen: !y && U.length === 0
    }), [U.length, y, Q]),
    ce = XQe(() => {
      l({
        kind: "all-runs"
      });
    }, [l]),
    ae = ENt().enabled,
    de = a.useRunSummary({
      teamId: u,
      enabled: !ae
    }),
    ue = nBl({
      legacyNewAgentLabel: "New Automation",
      rolloutEnabled: ae
    }),
    pe = T === "evals",
    me = I.error instanceof Error ? I.error.message : void 0,
    fe = Oon(() => [{
      value: "mine",
      label: "Mine"
    }, {
      value: "team",
      label: "Team"
    }, ...(w ? [{
      value: "evals",
      label: "Evals"
    }] : [])], [w]),
    be = ae ? {
      createButton: "Add Automation",
      emptyDescription: lUb,
      emptyTitle: ue.emptyTitle,
      nameColumn: ue.nameColumn
    } : {
      createButton: "Add Automation",
      emptyTitle: "No Automations Yet",
      nameColumn: ue.pageTitle
    },
    _e = ae ? qee(Fn, {
      tone: "secondary",
      onClick: ce,
      size: "sm",
      variant: "text",
      trailingIcon: "arrow-right-up",
      children: "All Runs"
    }) : void 0,
    Ee = ae ? void 0 : qee(yUI, {
      histogram: de.histogram,
      isSummaryLoading: de.isLoading,
      onOpenRunHistory: ce,
      totalAutomations: U.length,
      totalAutomationsLoading: y,
      windows: de.windows
    }),
    ye = EZi("div", {
      className: "glass-78zum5 glass-6s0dn4 glass-ehausa",
      children: [w && i !== void 0 ? qee(Fn, {
        onClick: ie,
        rounded: !0,
        size: "lg",
        variant: "outline",
        children: "New Eval"
      }) : null, EZi(Fn, {
        tone: "monochrome",
        onClick: te,
        rounded: !0,
        size: "lg",
        variant: "primary",
        children: [ae ? null : qee($t, {
          name: "add"
        }), ue.newAutomationButtonLabel]
      })]
    }),
    Te = s === "cloud-subpanel" ? qee(UTn, {
      description: "Cloud automations run agents from a variety of environment triggers or on a scheduled basis",
      title: "Cloud Automations",
      trailing: ye
    }) : qee(cUb, {
      trailing: ye
    });
  return S !== null ? U7b(S) ? qee(Yiu, {}) : qee("div", {
    className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1",
    children: qee("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
      children: EZi("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
        children: [Te, qee(qUb, {
          workspace: t
        }), EZi("div", {
          className: "glass-178xt8z glass-13fuv20 glass-1aeic0j glass-s1s249 glass-32b0ac glass-141kqco glass-so031l glass-1q0q8m5 glass-17fyfba glass-e0pwq glass-19ypqd9 glass-1arpupx glass-1pkpdue glass-f1vpex glass-tgesqp glass-10cfkro glass-1dbk7ps glass-193t4r6 glass-2b8uid",
          children: [qee(Jt, {
            color: "tertiary",
            size: "sm",
            children: "Unable to load automations."
          }), qee(Fn, {
            onClick: () => {
              k();
            },
            variant: "primary",
            children: "Retry"
          })]
        })]
      })
    })
  }) : pe ? qee("div", {
    ...{
      0: {
        className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1"
      },
      1: {
        className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-1q8uoa4 glass-1hr4iz1 glass-1avjwpx"
      }
    }[(o === "compact") << 0],
    children: qee("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
      children: EZi("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
        children: [Te, qee(_UI, {
          errorMessage: me,
          isLoading: I.isLoading,
          items: W,
          onCreate: i,
          onSearchQueryChange: f,
          onSelectItem: r,
          searchQuery: p,
          tabs: {
            options: fe,
            value: T,
            onChange: se
          }
        })]
      })
    })
  }) : qee(bUI, {
    agents: H,
    defaultAutomationScope: h,
    getAgentWorkflowJson: j,
    header: Te,
    isLoading: y,
    isSearching: p.trim() !== "",
    onCreateAgent: te,
    onDeleteAgent: ee,
    onDuplicateAgent: oe,
    onSelectAgent: X,
    labels: be,
    overview: ae ? qee(qUb, {
      workspace: t
    }) : Ee,
    platform: _,
    search: {
      value: p,
      onChange: f,
      expandable: !1,
      placeholder: "Search..."
    },
    searchLeading: _e,
    themeTypeMapping: mUb,
    tabs: {
      options: fe,
      value: T,
      onChange: se
    },
    templateGallery: qee(IUI, {
      buildSections: le,
      onTemplateSelected: N.onTemplateSelected,
      onTemplateStartBuilding: N.onTemplateStartBuilding,
      platform: _,
      themeTypeMapping: mUb
    }),
    topPadding: o
  });
}
E(), xh(), fk();
import { c as YHI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function XHI(t) {
  const e = YHI(3),
    n = o0();
  let i;
  if (e[0] !== t || e[1] !== n) {
    e: {
      const r = n.getQueriesData({
        queryKey: rd.lists()
      });
      for (const [, s] of r) {
        const o = s?.find(a => a.workflow?.automationId === t)?.workflow;
        if (o !== void 0) {
          i = o.name;
          break e;
        }
      }
      i = void 0;
    }
    e[0] = t, e[1] = n, e[2] = i;
  } else i = e[2];
  return i;
}
E(), Rt(), OE(), Rs(), pN(), Nc();
import { c as QHI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { CustomerEvalDefinitionForm as ZHI, CustomerEvalDetailFrame as VUb, INITIAL_CUSTOMER_EVAL_DRAFT as kIe } from "./workbench.anysphere-ui-automations.js";
import { validateCronExpression as JHI } from "./workbench.anysphere-ui-automations.js";
import { useState as KUb } from "./react-runtime/react/esm-index-production.js";
E(), xh(), Hu(), jc(), pf(), Rs(), Nc();
import { c as eWI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useAutomationsRuntime as tWI } from "./workbench.anysphere-ui-automations.js";
import { isHiddenNoRepoAutomationEnvironment as nWI } from "./workbench.anysphere-ui-automations.js";
var iWI = {
  list: (t, e) => ["customer-evals-environments", t, e ?? "personal"]
};
function YUb(t, e) {
  const n = eWI(21),
    i = tWI(),
    r = ji(t, Ql),
    s = Qe(ts),
    o = i.team.teamId,
    a = i.user.authId;
  let l;
  n[0] !== a || n[1] !== o ? (l = iWI.list(a, o), n[0] = a, n[1] = o, n[2] = l) : l = n[2];
  let c;
  n[3] !== r ? (c = async b => {
    const {
      signal: y
    } = b;
    return (await (await r.backgroundComposerClient()).listEnvironments(new zot({
      includeEnvironmentJson: !0
    }), {
      signal: y
    })).environments;
  }, n[3] = r, n[4] = c) : c = n[4];
  let u;
  n[5] !== s || n[6] !== a || n[7] !== e.enabled ? (u = e.enabled && s.isAuthenticated() && a !== "", n[5] = s, n[6] = a, n[7] = e.enabled, n[8] = u) : u = n[8];
  let d;
  n[9] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2), n[9] = d) : d = n[9];
  let h;
  n[10] !== l || n[11] !== c || n[12] !== u ? (h = {
    queryKey: l,
    queryFn: c,
    enabled: u,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: d,
    placeholderData: sWI
  }, n[10] = l, n[11] = c, n[12] = u, n[13] = h) : h = n[13];
  const p = em(h);
  let f;
  n[14] !== p.data ? (f = p.data ?? [], n[14] = p.data, n[15] = f) : f = n[15];
  let g;
  n[16] !== f ? (g = f.filter(rWI), n[16] = f, n[17] = g) : g = n[17];
  let _;
  return n[18] !== p.isLoading || n[19] !== g ? (_ = {
    environments: g,
    isLoading: p.isLoading
  }, n[18] = p.isLoading, n[19] = g, n[20] = _) : _ = n[20], _;
}
function rWI(t) {
  return !nWI(t);
}
function sWI(t) {
  return t;
}
import { jsx as pHn, Fragment as oWI, jsxs as aWI } from "./react-runtime/react/esm-jsx-runtime-production.js";
function lWI(t) {
  return t.name !== kIe.name || t.description !== kIe.description || t.targetKind !== kIe.targetKind || t.automationId !== kIe.automationId || t.createdByUserIds.length !== kIe.createdByUserIds.length || t.createdByUserIds.some((e, n) => e !== kIe.createdByUserIds[n]) || t.environmentPublicIds.length !== kIe.environmentPublicIds.length || t.environmentPublicIds.some((e, n) => e !== kIe.environmentPublicIds[n]) || t.schedule.enabled !== kIe.schedule.enabled || t.schedule.cron !== kIe.schedule.cron || JSON.stringify(t.judgedMetrics) !== JSON.stringify(kIe.judgedMetrics) || JSON.stringify(t.staticMetrics) !== JSON.stringify(kIe.staticMetrics);
}
function cWI(t) {
  const e = QHI(61),
    {
      workspace: n,
      onCreated: i,
      onBack: r
    } = t,
    s = Qe(ts),
    o = Qe(r0);
  let a;
  e[0] !== s ? (a = s.getTeamId() ?? void 0, e[0] = s, e[1] = a) : a = e[1];
  const l = a,
    c = _l(VJs),
    [u, d] = KUb(kIe),
    [h, p] = KUb(null);
  let f;
  e[2] !== u ? (f = lWI(u), e[2] = u, e[3] = f) : f = e[3], iiu(f);
  let _;
  e[4] !== l ? (_ = {
    teamId: l,
    disableRefetch: !0
  }, e[4] = l, e[5] = _) : _ = e[5];
  const b = QJs(n, _);
  let y;
  e[6] !== c ? (y = {
    enabled: c
  }, e[6] = c, e[7] = y) : y = e[7];
  const {
    environments: S,
    isLoading: k
  } = YUb(n, y);
  let w;
  e[8] !== c ? (w = {
    enabled: c
  }, e[8] = c, e[9] = w) : w = e[9];
  const T = UJs(l, w),
    I = BUI(n, l);
  let A;
  e[10] !== b.data ? (A = b.data ?? [], e[10] = b.data, e[11] = A) : A = e[11];
  let P;
  e[12] !== A ? (P = Xiu(A), e[12] = A, e[13] = P) : P = e[13];
  const M = P;
  let N;
  e[14] !== S ? (N = _Ub(S), e[14] = S, e[15] = N) : N = e[15];
  const O = N;
  let U;
  e[16] !== T.data ? (U = T.data ?? [], e[16] = T.data, e[17] = U) : U = e[17];
  let j;
  e[18] !== U ? (j = Qiu(U), e[18] = U, e[19] = j) : j = e[19];
  const $ = j;
  let H;
  e[20] !== I || e[21] !== u.automationId || e[22] !== u.createdByUserIds || e[23] !== u.description || e[24] !== u.environmentPublicIds || e[25] !== u.judgedMetrics || e[26] !== u.name || e[27] !== u.schedule || e[28] !== u.staticMetrics || e[29] !== u.targetKind || e[30] !== i ? (H = async () => {
    if (u.targetKind === "automation" && u.automationId.trim() === "") {
      p("Select an automation");
      return;
    }
    const se = u.createdByUserIds.map(dWI);
    if (u.targetKind === "created_by_users") {
      const ae = se.length > 0,
        de = se.every(uWI);
      if (!ae || !de) {
        p("Select at least one creator");
        return;
      }
    }
    if (u.environmentPublicIds.length < 1) {
      p("Select at least one environment");
      return;
    }
    if (u.schedule.enabled) {
      const ae = JHI(u.schedule.cron);
      if (ae !== void 0) {
        p(ae);
        return;
      }
    }
    const oe = [];
    for (const ae of u.judgedMetrics) {
      const de = gUb(ae.min),
        ue = gUb(ae.max);
      if (ae.name.trim() === "" || ae.prompt.trim() === "" || de === void 0 || ue === void 0) {
        p("Each judged metric needs name, min, max, and prompt");
        return;
      }
      oe.push({
        name: ae.name.trim(),
        min: de,
        max: ue,
        prompt: ae.prompt.trim()
      });
    }
    p(null);
    const ce = (await I.mutateAsync({
      name: u.name,
      description: u.description.trim() || void 0,
      target: u.targetKind === "automation" ? {
        kind: "automation",
        automationId: u.automationId
      } : {
        kind: "created_by_users",
        userIds: se
      },
      environmentPublicIds: u.environmentPublicIds,
      judgedMetrics: oe,
      staticMetrics: u.staticMetrics,
      scheduleCron: u.schedule.enabled ? u.schedule.cron : void 0
    })).definition?.customerEvalDefinitionId ?? "";
    ce !== "" && i(ce);
  }, e[20] = I, e[21] = u.automationId, e[22] = u.createdByUserIds, e[23] = u.description, e[24] = u.environmentPublicIds, e[25] = u.judgedMetrics, e[26] = u.name, e[27] = u.schedule, e[28] = u.staticMetrics, e[29] = u.targetKind, e[30] = i, e[31] = H) : H = e[31];
  const W = H;
  let z;
  e[32] !== r || e[33] !== o ? (z = async () => {
    (await $8e(o)) && r();
  }, e[32] = r, e[33] = o, e[34] = z) : z = e[34];
  const K = z;
  if (!c) {
    let se;
    return e[35] === Symbol.for("react.memo_cache_sentinel") ? (se = pHn(VUb, {
      children: pHn(Jt, {
        color: "tertiary",
        size: "md",
        children: "Customer Evals UI is not enabled for your account."
      })
    }), e[35] = se) : se = e[35], se;
  }
  let G;
  e[36] !== I.error || e[37] !== h ? (G = h ?? KJs(I.error) ?? void 0, e[36] = I.error, e[37] = h, e[38] = G) : G = e[38];
  let Y;
  e[39] !== W ? (Y = () => {
    W();
  }, e[39] = W, e[40] = Y) : Y = e[40];
  const Q = I.isPending ? "Creating\u2026" : "Create";
  let X;
  e[41] !== I.isPending || e[42] !== Y || e[43] !== Q ? (X = pHn(Fn, {
    disabled: I.isPending,
    onClick: Y,
    tone: "monochrome",
    variant: "primary",
    children: Q
  }), e[41] = I.isPending, e[42] = Y, e[43] = Q, e[44] = X) : X = e[44];
  let ee;
  e[45] !== K ? (ee = pHn(Fn, {
    onClick: () => {
      K();
    },
    tone: "secondary",
    variant: "text",
    children: "Cancel"
  }), e[45] = K, e[46] = ee) : ee = e[46];
  let te;
  e[47] !== X || e[48] !== ee ? (te = aWI(oWI, {
    children: [X, ee]
  }), e[47] = X, e[48] = ee, e[49] = te) : te = e[49];
  let ie;
  e[50] === Symbol.for("react.memo_cache_sentinel") ? (ie = se => {
    d(se), p(null);
  }, e[50] = ie) : ie = e[50];
  let re;
  return e[51] !== M || e[52] !== b.isLoading || e[53] !== u || e[54] !== O || e[55] !== k || e[56] !== G || e[57] !== te || e[58] !== T.isLoading || e[59] !== $ ? (re = pHn(VUb, {
    children: pHn(ZHI, {
      automationOptions: M,
      automationsLoading: b.isLoading,
      draft: u,
      environmentOptions: O,
      environmentsLoading: k,
      errorMessage: G,
      footer: te,
      onChange: ie,
      userOptions: $,
      usersLoading: T.isLoading
    })
  }), e[51] = M, e[52] = b.isLoading, e[53] = u, e[54] = O, e[55] = k, e[56] = G, e[57] = te, e[58] = T.isLoading, e[59] = $, e[60] = re) : re = e[60], re;
}
function uWI(t) {
  return Number.isSafeInteger(t) && t > 0;
}
function dWI(t) {
  return Number(t);
}
E(), Rt(), xh(), Rs(), pN(), Nc();
import { c as hWI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { CustomerEvalDetailFrame as ZJs, CustomerEvalDetailShell as pWI, CustomerEvalRunHistory as mWI } from "./workbench.anysphere-ui-automations.js";
import { jsx as QQe } from "./react-runtime/react/esm-jsx-runtime-production.js";
var fWI = [{
  id: "details",
  label: "Settings"
}, {
  id: "runs",
  label: "Run History"
}];
function gWI(t) {
  const e = hWI(43),
    {
      workspace: n,
      definitionId: i,
      onOpenSettings: r
    } = t,
    s = Qe(ts),
    o = o0();
  let a;
  e[0] !== s ? (a = s.getTeamId() ?? void 0, e[0] = s, e[1] = a) : a = e[1];
  const l = a,
    c = _l(VJs);
  let u;
  e[2] !== c || e[3] !== i || e[4] !== l ? (u = {
    definitionId: i,
    teamId: l,
    enabled: c
  }, e[2] = c, e[3] = i, e[4] = l, e[5] = u) : u = e[5];
  const d = bUb(n, u);
  let h;
  e[6] !== c || e[7] !== i || e[8] !== l ? (h = {
    definitionId: i,
    teamId: l,
    enabled: c
  }, e[6] = c, e[7] = i, e[8] = l, e[9] = h) : h = e[9];
  const p = OUI(n, h),
    f = p.error;
  let g;
  e[10] !== i || e[11] !== l ? (g = _Q.runList(i, l, void 0), e[10] = i, e[11] = l, e[12] = g) : g = e[12];
  const _ = g;
  let b;
  e[13] !== p.data?.pages ? (b = p.data?.pages.flatMap(vWI) ?? [], e[13] = p.data?.pages, e[14] = b) : b = e[14];
  const y = b;
  let S;
  e[15] !== o || e[16] !== _ ? (S = async () => {
    await o.resetQueries({
      exact: !0,
      queryKey: _
    });
  }, e[15] = o, e[16] = _, e[17] = S) : S = e[17];
  const k = S;
  if (!c) {
    let U;
    return e[18] === Symbol.for("react.memo_cache_sentinel") ? (U = QQe(ZJs, {
      children: QQe(Jt, {
        color: "tertiary",
        size: "md",
        children: "Customer Evals UI is not enabled for your account."
      })
    }), e[18] = U) : U = e[18], U;
  }
  if (d.isLoading) {
    let U;
    return e[19] === Symbol.for("react.memo_cache_sentinel") ? (U = QQe(ZJs, {
      children: QQe(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Loading eval\u2026"
      })
    }), e[19] = U) : U = e[19], U;
  }
  if (d.error instanceof Error) {
    let U;
    return e[20] !== d.error.message ? (U = QQe(ZJs, {
      children: QQe(Jt, {
        color: "red",
        size: "sm",
        children: d.error.message
      })
    }), e[20] = d.error.message, e[21] = U) : U = e[21], U;
  }
  const w = d.data?.definition;
  if (w === void 0) {
    let U;
    return e[22] === Symbol.for("react.memo_cache_sentinel") ? (U = QQe(ZJs, {
      children: QQe(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Eval not found."
      })
    }), e[22] = U) : U = e[22], U;
  }
  let T;
  e[23] !== r ? (T = U => {
    U === "details" && r();
  }, e[23] = r, e[24] = T) : T = e[24];
  const I = w.name;
  let A;
  e[25] !== f ? (A = KJs(f), e[25] = f, e[26] = A) : A = e[26];
  let P;
  e[27] !== p ? (P = () => {
    p.fetchNextPage();
  }, e[27] = p, e[28] = P) : P = e[28];
  let M;
  e[29] !== k ? (M = () => {
    k();
  }, e[29] = k, e[30] = M) : M = e[30];
  let N;
  e[31] !== y || e[32] !== p.hasNextPage || e[33] !== p.isFetchingNextPage || e[34] !== p.isLoading || e[35] !== P || e[36] !== M || e[37] !== A ? (N = QQe(mWI, {
    aggregates: y,
    errorMessage: A,
    isLoading: p.isLoading,
    hasMoreRuns: p.hasNextPage,
    isLoadingMore: p.isFetchingNextPage,
    onLoadMore: P,
    onRefresh: M
  }), e[31] = y, e[32] = p.hasNextPage, e[33] = p.isFetchingNextPage, e[34] = p.isLoading, e[35] = P, e[36] = M, e[37] = A, e[38] = N) : N = e[38];
  let O;
  return e[39] !== w.name || e[40] !== N || e[41] !== T ? (O = QQe(pWI, {
    activeTabId: "runs",
    onTabChange: T,
    tabs: fWI,
    title: I,
    children: N
  }), e[39] = w.name, e[40] = N, e[41] = T, e[42] = O) : O = e[42], O;
}
function vWI(t) {
  return t.runs.map(_WI);
}
function _WI(t) {
  return {
    runId: t.runId,
    status: t.status,
    startedAt: t.startedAt?.toDate().toISOString(),
    completedAt: t.completedAt?.toDate().toISOString(),
    metrics: (t.snapshot?.metrics ?? []).map(bWI)
  };
}
function bWI(t) {
  return {
    name: t.name,
    avg: t.avg,
    failureCount: t.failureCount
  };
}
E(), Rt(), Rs(), pN(), Nc();
import { c as XUb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { CustomerEvalDefinitionForm as yWI, CustomerEvalDetailFrame as JJs, CustomerEvalDetailShell as SWI } from "./workbench.anysphere-ui-automations.js";
import { validateCronExpression as kWI } from "./workbench.anysphere-ui-automations.js";
import { useState as eeo } from "./react-runtime/react/esm-index-production.js";
import { jsx as G1e, Fragment as wWI, jsxs as CWI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var TWI = [{
  id: "details",
  label: "Settings"
}, {
  id: "runs",
  label: "Run History"
}];
function EWI(t) {
  const e = XUb(20),
    {
      workspace: n,
      definitionId: i,
      onOpenRuns: r
    } = t,
    s = Qe(ts);
  let o;
  e[0] !== s ? (o = s.getTeamId() ?? void 0, e[0] = s, e[1] = o) : o = e[1];
  const a = o,
    l = _l(VJs);
  let c;
  e[2] !== l || e[3] !== i || e[4] !== a ? (c = {
    definitionId: i,
    teamId: a,
    enabled: l
  }, e[2] = l, e[3] = i, e[4] = a, e[5] = c) : c = e[5];
  const u = bUb(n, c),
    d = u.data?.definition;
  let h;
  e[6] !== d ? (h = d !== void 0 ? vUb(d) : null, e[6] = d, e[7] = h) : h = e[7];
  const p = h;
  if (!l) {
    let _;
    return e[8] === Symbol.for("react.memo_cache_sentinel") ? (_ = G1e(JJs, {
      children: G1e(Jt, {
        color: "tertiary",
        size: "md",
        children: "Customer Evals UI is not enabled for your account."
      })
    }), e[8] = _) : _ = e[8], _;
  }
  if (u.isLoading) {
    let _;
    return e[9] === Symbol.for("react.memo_cache_sentinel") ? (_ = G1e(JJs, {
      children: G1e(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Loading eval\u2026"
      })
    }), e[9] = _) : _ = e[9], _;
  }
  if (u.error instanceof Error && p === null) {
    let _;
    return e[10] !== u.error.message ? (_ = G1e(JJs, {
      children: G1e(Jt, {
        color: "red",
        size: "sm",
        children: u.error.message
      })
    }), e[10] = u.error.message, e[11] = _) : _ = e[11], _;
  }
  if (d === void 0 || p === null) {
    let _;
    return e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = G1e(JJs, {
      children: G1e(Jt, {
        color: "tertiary",
        size: "sm",
        children: "Eval not found."
      })
    }), e[12] = _) : _ = e[12], _;
  }
  const f = u.data?.viewerCanEdit === !0;
  let g;
  return e[13] !== i || e[14] !== p || e[15] !== r || e[16] !== f || e[17] !== a || e[18] !== n ? (g = G1e(IWI, {
    canEditSchedule: f,
    definitionId: i,
    loadedDraft: p,
    onOpenRuns: r,
    teamId: a,
    workspace: n
  }, i), e[13] = i, e[14] = p, e[15] = r, e[16] = f, e[17] = a, e[18] = n, e[19] = g) : g = e[19], g;
}
function IWI(t) {
  const e = XUb(60),
    {
      canEditSchedule: n,
      workspace: i,
      definitionId: r,
      teamId: s,
      loadedDraft: o,
      onOpenRuns: a
    } = t,
    l = HUI(i, s),
    c = WUI(i, s),
    [u, d] = eeo(o),
    [h, p] = eeo(o),
    [f, g] = eeo(),
    [_, b] = eeo(!1);
  let y;
  e[0] !== s ? (y = {
    teamId: s,
    disableRefetch: !0
  }, e[0] = s, e[1] = y) : y = e[1];
  const S = QJs(i, y);
  let k;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    enabled: !0
  }, e[2] = k) : k = e[2];
  const {
    environments: w,
    isLoading: T
  } = YUb(i, k);
  let I;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (I = {
    enabled: !0
  }, e[3] = I) : I = e[3];
  const A = UJs(s, I);
  let P;
  e[4] !== S.data ? (P = S.data ?? [], e[4] = S.data, e[5] = P) : P = e[5];
  let M;
  e[6] !== P ? (M = Xiu(P), e[6] = P, e[7] = M) : M = e[7];
  const N = M;
  let O;
  e[8] !== w ? (O = _Ub(w), e[8] = w, e[9] = O) : O = e[9];
  const U = O;
  let j;
  e[10] !== A.data ? (j = A.data ?? [], e[10] = A.data, e[11] = j) : j = e[11];
  let $;
  e[12] !== j ? ($ = Qiu(j), e[12] = j, e[13] = $) : $ = e[13];
  const H = $,
    W = u.schedule.enabled !== h.schedule.enabled || u.schedule.cron !== h.schedule.cron;
  let z;
  e[14] !== c.error || e[15] !== f || e[16] !== l.error ? (z = f ?? KJs(c.error) ?? KJs(l.error), e[14] = c.error, e[15] = f, e[16] = l.error, e[17] = z) : z = e[17];
  const K = z;
  let G;
  e[18] !== r || e[19] !== h.schedule.cron || e[20] !== h.schedule.enabled || e[21] !== c ? (G = async () => {
    if (b(!1), g(void 0), h.schedule.enabled) {
      const fe = kWI(h.schedule.cron);
      if (fe !== void 0) {
        g(fe);
        return;
      }
    }
    const me = await c.mutateAsync({
      definitionId: r,
      scheduleCron: h.schedule.enabled ? h.schedule.cron : void 0
    });
    if (me.definition !== void 0) {
      const fe = vUb(me.definition);
      d(fe), p(fe);
    }
    b(!0);
  }, e[18] = r, e[19] = h.schedule.cron, e[20] = h.schedule.enabled, e[21] = c, e[22] = G) : G = e[22];
  const Y = G;
  let Q;
  e[23] !== a ? (Q = me => {
    me === "runs" && a();
  }, e[23] = a, e[24] = Q) : Q = e[24];
  const X = h.name || "Eval";
  let ee;
  e[25] !== r || e[26] !== l ? (ee = () => {
    l.mutateAsync({
      definitionId: r
    });
  }, e[25] = r, e[26] = l, e[27] = ee) : ee = e[27];
  let te;
  e[28] !== ee || e[29] !== l.isPending ? (te = G1e(Fn, {
    disabled: l.isPending,
    onClick: ee,
    size: "sm",
    variant: "outline",
    leadingIcon: "play",
    children: "Run Eval"
  }), e[28] = ee, e[29] = l.isPending, e[30] = te) : te = e[30];
  const ie = !n || !W || c.isPending;
  let re;
  e[31] !== Y ? (re = () => {
    Y();
  }, e[31] = Y, e[32] = re) : re = e[32];
  const se = c.isPending ? "Saving\u2026" : "Save Schedule";
  let oe;
  e[33] !== ie || e[34] !== re || e[35] !== se ? (oe = G1e(Fn, {
    disabled: ie,
    onClick: re,
    size: "sm",
    variant: "primary",
    children: se
  }), e[33] = ie, e[34] = re, e[35] = se, e[36] = oe) : oe = e[36];
  let le;
  e[37] !== W || e[38] !== _ ? (le = _ && !W ? G1e(Jt, {
    color: "tertiary",
    size: "sm",
    children: "Schedule saved."
  }) : null, e[37] = W, e[38] = _, e[39] = le) : le = e[39];
  let ce;
  e[40] !== oe || e[41] !== le ? (ce = CWI(wWI, {
    children: [oe, le]
  }), e[40] = oe, e[41] = le, e[42] = ce) : ce = e[42];
  let ae;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (ae = me => {
    p(me), b(!1), g(void 0);
  }, e[43] = ae) : ae = e[43];
  const de = !n;
  let ue;
  e[44] !== N || e[45] !== S.isLoading || e[46] !== h || e[47] !== U || e[48] !== T || e[49] !== K || e[50] !== ce || e[51] !== de || e[52] !== A.isLoading || e[53] !== H ? (ue = G1e(yWI, {
    automationOptions: N,
    automationsLoading: S.isLoading,
    draft: h,
    environmentOptions: U,
    environmentsLoading: T,
    errorMessage: K,
    footer: ce,
    onChange: ae,
    readOnly: !0,
    scheduleReadOnly: de,
    userOptions: H,
    usersLoading: A.isLoading
  }), e[44] = N, e[45] = S.isLoading, e[46] = h, e[47] = U, e[48] = T, e[49] = K, e[50] = ce, e[51] = de, e[52] = A.isLoading, e[53] = H, e[54] = ue) : ue = e[54];
  let pe;
  return e[55] !== Q || e[56] !== X || e[57] !== te || e[58] !== ue ? (pe = G1e(SWI, {
    activeTabId: "details",
    onTabChange: Q,
    tabs: TWI,
    title: X,
    trailing: te,
    children: ue
  }), e[55] = Q, e[56] = X, e[57] = te, e[58] = ue, e[59] = pe) : pe = e[59], pe;
}
import { jsx as WR } from "./react-runtime/react/esm-jsx-runtime-production.js";
function xWI(t) {
  if (t === "list") return {
    kind: "list",
    tab: "mine"
  };
  if (t === "templates") return {
    kind: "templates"
  };
  switch (t.kind) {
    case "new":
      {
        const e = J6I(t.prefillKey);
        return {
          kind: "new",
          templateId: t.templateId,
          prefillKey: t.prefillKey,
          ...(e !== void 0 ? {
            prefillWorkflowDataJson: e
          } : {})
        };
      }
    case "edit":
      return {
        kind: "edit",
        automationId: t.automationId
      };
    case "view":
      return {
        kind: "view",
        automationId: t.automationId
      };
    case "all-runs":
      return {
        kind: "all-runs",
        automationId: t.automationId,
        runFilter: t.runFilter
      };
    case "automation-runs":
      return {
        kind: "automation-runs",
        automationId: t.automationId
      };
    case "automation-filter-runs":
      return {
        kind: "automation-runs",
        automationId: t.automationId
      };
    default:
      {
        const e = t;
        throw new Error(`Unexpected automations nav target: ${JSON.stringify(e)}`);
      }
  }
}
function QUb(t) {
  return t.kind === "new" || t.kind === "edit" || t.kind === "view";
}
function eru(t) {
  return QUb(t) || t.kind === "evals-new";
}
function ZUb(t) {
  return QUb(t) || t.kind === "local-runs" || t.kind === "all-runs" || t.kind === "automation-runs" || t.kind === "evals-new" || t.kind === "evals-settings" || t.kind === "evals-runs";
}
function tru() {
  return {
    kind: "list",
    tab: "evals"
  };
}
function AWI(t) {
  return t.kind === "evals-list" ? tru() : t;
}
function RWI(t) {
  return t.kind === "evals-new" || t.kind === "evals-settings" || t.kind === "evals-runs";
}
function PWI(t) {
  const e = siu(6);
  let n;
  e[0] !== t ? (n = WR(MWI, {
    ...t
  }), e[0] = t, e[1] = n) : n = e[1];
  let i;
  return e[2] !== t.navigate || e[3] !== t.workspace || e[4] !== n ? (i = WR(G$I, {
    navigate: t.navigate,
    workspace: t.workspace,
    children: n
  }), e[2] = t.navigate, e[3] = t.workspace, e[4] = n, e[5] = i) : i = e[5], i;
}