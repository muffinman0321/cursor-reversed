function oUb(t) {
  const e = G4I(44);
  let n, i, r;
  e[0] !== t ? ({
    workspace: r,
    navigate: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const {
      toast: s
    } = q4I(),
    o = Qe(ts);
  let a;
  e[4] !== o ? (a = o.getTeamId(), e[4] = o, e[5] = a) : a = e[5];
  const l = a,
    c = J8I(r, i),
    u = Viu(r),
    d = rUb(r),
    h = Kiu(r),
    p = sUI(r),
    f = iUI(r);
  let g;
  e[6] !== u || e[7] !== l || e[8] !== s ? (g = (H, W) => w7b({
    workflowDraft: H,
    options: W,
    teamId: l,
    createMutation: u,
    toast: s
  }), e[6] = u, e[7] = l, e[8] = s, e[9] = g) : g = e[9];
  const _ = g;
  let b;
  e[10] !== l || e[11] !== s || e[12] !== d ? (b = (H, W) => wFI({
    agentId: H,
    workflowDraft: W,
    teamId: l,
    updateMutation: d,
    toast: s
  }), e[10] = l, e[11] = s, e[12] = d, e[13] = b) : b = e[13];
  const y = b;
  let S;
  e[14] !== h || e[15] !== i || e[16] !== s ? (S = async H => {
    await CFI({
      agentId: H,
      deleteMutation: h,
      toast: s
    }), i("list");
  }, e[14] = h, e[15] = i, e[16] = s, e[17] = S) : S = e[17];
  const k = S;
  let w;
  e[18] !== d ? (w = (H, W) => TFI({
    agentId: H,
    enabled: W,
    updateMutation: d
  }), e[18] = d, e[19] = w) : w = e[19];
  const T = w;
  let I;
  e[20] !== s || e[21] !== p ? (I = (H, W, z) => EFI({
    agentId: H,
    metadata: W,
    updateMetadataMutation: p,
    toast: s,
    options: z
  }), e[20] = s, e[21] = p, e[22] = I) : I = e[22];
  const A = I;
  let P;
  e[23] !== s || e[24] !== f ? (P = (H, W, z) => IFI({
    agentId: H,
    managedBy: W,
    deployKey: z,
    updateManagedByMutation: f,
    toast: s
  }), e[23] = s, e[24] = f, e[25] = P) : P = e[25];
  const M = P;
  if (n.editingAgent === null) {
    let H;
    return e[26] !== c || e[27] !== n || e[28] !== _ || e[29] !== k ? (H = sUb(V7b, {
      ...n,
      confirmDialogAppearance: "prominent",
      consumerDeps: c,
      onCreateAgent: _,
      onDeleteAgent: k,
      onUpdateAgent: aUI
    }), e[26] = c, e[27] = n, e[28] = _, e[29] = k, e[30] = H) : H = e[30], H;
  }
  const N = n.editingAgent.automationId;
  let O;
  e[31] !== N || e[32] !== i ? (O = H => {
    H === "runs" && i({
      kind: "automation-runs",
      automationId: N
    });
  }, e[31] = N, e[32] = i, e[33] = O) : O = e[33];
  const U = O;
  let j;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (j = [{
    id: "details",
    label: "Settings"
  }, {
    id: "runs",
    label: "Run History"
  }], e[34] = j) : j = e[34];
  let $;
  return e[35] !== c || e[36] !== n || e[37] !== k || e[38] !== U || e[39] !== T || e[40] !== y || e[41] !== A || e[42] !== M ? ($ = sUb(V7b, {
    ...n,
    activeTab: "details",
    confirmDialogAppearance: "prominent",
    consumerDeps: c,
    onDeleteAgent: k,
    onTabChange: U,
    onToggleEnabled: T,
    onUpdateAgent: y,
    onUpdateAgentMetadata: A,
    onUpdateManagedBy: M,
    tabs: j
  }), e[35] = c, e[36] = n, e[37] = k, e[38] = U, e[39] = T, e[40] = y, e[41] = A, e[42] = M, e[43] = $) : $ = e[43], $;
}
async function aUI() {}
E(), Rt(), Sn(), Nc();
import { c as lUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), Rt(), iBl();
import { c as aUb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as zJs, jsxs as cUI } from "./react-runtime/react/esm-jsx-runtime-production.js";
var uUI = "Automate repetitive tasks with always-on cloud agents that respond to environment triggers.",
  lUb = "Automate repetitive tasks with always-on agents and configure Cursor's built-in agents for your team.";
function cUb(t) {
  const e = aUb(6),
    {
      trailing: n
    } = t,
    i = ENt();
  let r;
  e[0] !== i.enabled ? (r = nBl({
    legacyNewAgentLabel: "New Agent",
    rolloutEnabled: i.enabled
  }), e[0] = i.enabled, e[1] = r) : r = e[1];
  const {
      pageTitle: s
    } = r,
    o = i.enabled ? lUb : uUI;
  let a;
  return e[2] !== s || e[3] !== o || e[4] !== n ? (a = zJs(UTn, {
    description: o,
    title: s,
    trailing: n
  }), e[2] = s, e[3] = o, e[4] = n, e[5] = a) : a = e[5], a;
}
function uUb(t) {
  const e = aUb(3),
    {
      children: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = zJs(cUb, {}), e[0] = i) : i = e[0];
  let r;
  return e[1] !== n ? (r = zJs("div", {
    className: "glass-43uua0 glass-l2ecb6 glass-tsey96 glass-1bizyrg glass-8x9d4c glass-ack27t glass-9f619 glass-h8yej3 glass-14jpq49 glass-1hi4g37 glass-1kyyjj0 glass-l8an7g glass-98fzwu glass-f6mfmo glass-1g325gp glass-1q8uoa4 glass-1hr4iz1",
    children: zJs("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-v9sppr glass-kh2ocl",
      children: cUI("div", {
        className: "glass-78zum5 glass-dt5ytf glass-1qjc9v5 glass-1m87ff3 glass-kh2ocl",
        children: [i, n]
      })
    })
  }), e[1] = n, e[2] = r) : r = e[2], r;
}
kc();
import { jsx as dUb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var dUI = "https://cursor.com/pricing",
  hUI = "Upgrade for Automations, unlimited completions, MAX Mode, and more";
function pUI() {
  const t = lUI(4),
    e = Qe(oc);
  let n;
  t[0] !== e ? (n = () => {
    e.open(st.parse(dUI), {
      openExternal: !0
    });
  }, t[0] = e, t[1] = n) : n = t[1];
  const i = n;
  let r;
  return t[2] !== i ? (r = dUb(uUb, {
    children: dUb(yp, {
      body: hUI,
      cta: {
        label: "Upgrade",
        onClick: i
      }
    })
  }), t[2] = i, t[3] = r) : r = t[3], r;
}
E(), Rt(), Mu(), Sn(), Nc(), CKe();
import { c as mUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
kc(), iDt();
import { jsx as CZi, jsxs as hUb } from "./react-runtime/react/esm-jsx-runtime-production.js";
var fUI = "https://cursor.com/docs/cloud-agent/automations",
  pUb = "Automations use Cloud Agents, which require us to give agents access to your codebase. This is not compatible with Legacy Privacy Mode.",
  gUI = " Ask a team admin to update your team's privacy setting to use automations.";
function vUI(t) {
  return t?.role === k2.OWNER || t?.role === k2.FREE_OWNER;
}
function Yiu() {
  const t = mUI(20),
    {
      teamId: e,
      team: n
    } = wDe(),
    {
      openPrivacyModeSettings: i
    } = TXe(),
    r = Qe(oc);
  let s;
  t[0] !== n || t[1] !== e ? (s = e !== void 0 && !vUI(n), t[0] = n, t[1] = e, t[2] = s) : s = t[2];
  const o = s,
    a = o ? `${pUb}${gUI}` : pUb;
  let l;
  t[3] !== i ? (l = () => {
    i();
  }, t[3] = i, t[4] = l) : l = t[4];
  const c = l;
  let u;
  t[5] !== r ? (u = () => {
    r.open(st.parse(fUI), {
      openExternal: !0
    });
  }, t[5] = r, t[6] = u) : u = t[6];
  const d = u;
  let h;
  t[7] !== a ? (h = CZi(yp.Header, {
    children: CZi(yp.Description, {
      children: a
    })
  }), t[7] = a, t[8] = h) : h = t[8];
  let p;
  t[9] !== c || t[10] !== o ? (p = o ? null : CZi(Fn, {
    onClick: c,
    size: "sm",
    variant: "secondary",
    children: "Edit Privacy Settings"
  }), t[9] = c, t[10] = o, t[11] = p) : p = t[11];
  let f;
  t[12] !== d ? (f = CZi(Fn, {
    onClick: d,
    size: "sm",
    variant: "secondary",
    children: "Learn More"
  }), t[12] = d, t[13] = f) : f = t[13];
  let g;
  t[14] !== p || t[15] !== f ? (g = hUb(yp.Content, {
    children: [p, f]
  }), t[14] = p, t[15] = f, t[16] = g) : g = t[16];
  let _;
  return t[17] !== h || t[18] !== g ? (_ = CZi(uUb, {
    children: hUb(yp.Root, {
      children: [h, g]
    })
  }), t[17] = h, t[18] = g, t[19] = _) : _ = t[19], _;
}
E(), Rt(), Eo(), Rs(), hOn(), pN();
import { CustomerEvalsTabbedList as _UI } from "./workbench.anysphere-ui-automations.js";
import { AutomationsListPageShell as bUI } from "./workbench.anysphere-ui-automations.js";
import { RunSummaryOverview as yUI } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsNavigate as SUI, useAutomationsRuntime as kUI } from "./workbench.anysphere-ui-automations.js";
import { buildIdTemplateGallerySections as wUI, getDynamicPopularTemplateIds as CUI, getUsedTemplateIdsForCurrentUser as TUI, isTemplateGalleryCatalogReady as EUI, TemplateGallery as IUI } from "./workbench.anysphere-ui-automations.js";
import { useCallback as XQe, useMemo as Oon, useState as xUI } from "./react-runtime/react/esm-index-production.js";
Nc(), E(), SE();
var mUb = {
  dataThemes: {
    light: ["cursor-light", "light"],
    dark: ["cursor-dark", "dark"]
  },
  classNames: {
    light: ["vscode-light", "light", UI.VS, UI.HC_LIGHT],
    dark: ["vscode-dark", "dark", UI.VS_DARK, UI.HC_BLACK]
  },
  fallback: "dark"
};
E(), E();
import { CUSTOMER_EVAL_STATIC_METRIC_TOOL_CALL_COUNT as fUb } from "./workbench.anysphere-ui-automations.js";
function AUI(t) {
  switch (t) {
    case fUb:
      return uKs.TOOL_CALL_COUNT;
  }
  return t;
}
function RUI(t) {
  switch (t) {
    case uKs.TOOL_CALL_COUNT:
      return fUb;
    case uKs.UNSPECIFIED:
      return;
    default:
      throw new Error(`Unsupported customer eval static metric key: ${t}`);
  }
}
var VJs = "customer_evals_ui";
function KJs(t) {
  return t instanceof Error ? t.message : void 0;
}
function gUb(t) {
  const e = t.trim();
  if (e === "") return;
  const n = Number(e);
  return Number.isFinite(n) ? n : void 0;
}
function vUb(t) {
  const e = t.targetSpec,
    n = e?.source.case === "automation" ? e.source.value?.automationId ?? "" : "",
    i = e?.source.case === "createdByUsers" ? e.source.value?.userIds.map(o => String(o)) ?? [] : [],
    r = t.metrics.flatMap((o, a) => {
      if (o.metric.case !== "judged") return [];
      const l = o.metric.value;
      return l === void 0 ? [] : [{
        clientKey: `${t.customerEvalDefinitionId}-${l.name}-${a}`,
        name: l.name,
        min: String(l.min),
        max: String(l.max),
        prompt: l.prompt
      }];
    }),
    s = t.metrics.flatMap(o => {
      if (o.metric.case !== "static") return [];
      if (o.metric.value === void 0) return [];
      const a = RUI(o.metric.value.key);
      return a === void 0 ? [] : [{
        key: a
      }];
    });
  return {
    name: t.name,
    description: t.description ?? "",
    targetKind: e?.source.case === "createdByUsers" ? "created_by_users" : "automation",
    automationId: n,
    createdByUserIds: i,
    environmentPublicIds: [...t.environmentPublicIds],
    schedule: t.schedule === void 0 ? {
      enabled: !1,
      cron: "0 9 * * *"
    } : {
      enabled: !0,
      cron: t.schedule.cron
    },
    judgedMetrics: r,
    staticMetrics: s
  };
}
function PUI(t, e) {
  const {
      automationLabelById: n,
      userLabelById: i
    } = e,
    r = t.targetSpec?.source.case === "automation" ? t.targetSpec.source.value?.automationId ?? "" : "",
    s = t.targetSpec?.source.case === "createdByUsers" ? t.targetSpec.source.value?.userIds.map(a => {
      const l = String(a);
      return i.get(l) ?? `User ${l}`;
    }) ?? [] : [],
    o = n.get(r);
  return {
    id: t.customerEvalDefinitionId,
    name: t.name,
    description: t.description,
    automationId: r,
    automationLabel: o,
    targetLabel: s.length > 0 ? s.join(", ") : o,
    schedule: t.schedule === void 0 ? {
      enabled: !1,
      cron: "0 9 * * *"
    } : {
      enabled: !0,
      cron: t.schedule.cron
    }
  };
}
function Xiu(t) {
  return t.flatMap(e => {
    const n = e.workflow;
    return n === void 0 || n.hidden === !0 ? [] : [{
      id: n.automationId,
      label: n.name || n.automationId,
      description: n.description !== void 0 && n.description.trim() !== "" ? n.description : void 0,
      enabled: n.enabled
    }];
  }).sort((e, n) => e.label.localeCompare(n.label));
}
function _Ub(t) {
  return t.filter(e => e.publicId.trim() !== "").map(e => ({
    id: e.publicId,
    label: e.name || e.publicId,
    enabled: !0
  })).sort((e, n) => e.label.localeCompare(n.label));
}
function MUI(t) {
  const e = t.name.trim(),
    n = t.email.trim();
  return e !== "" && n !== "" ? `${e} (${n})` : e !== "" ? e : n !== "" ? n : `User ${t.id}`;
}
function Qiu(t) {
  return t.filter(e => e.isRemoved !== !0 && e.id > 0).map(e => {
    const n = e.email.trim();
    return {
      id: String(e.id),
      label: MUI(e),
      description: n === "" ? void 0 : n,
      enabled: !0
    };
  }).sort((e, n) => e.label.localeCompare(n.label));
}
E(), xh();
import { c as lHn } from "./react-runtime/react/esm-compiler-runtime-production.js";
pf(), E(), jc(), Nc();
import { c as DUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cHn(t) {
  const e = DUI(2),
    n = Qe(Ql);
  let i;
  return e[0] !== n ? (i = () => n.customerEvalsClient(), e[0] = n, e[1] = i) : i = e[1], i;
}
var _Q = {
  all: ["customer-evals"],
  definitions: t => [..._Q.all, "definitions", t ?? "personal"],
  definition: (t, e) => [..._Q.all, "definition", t ?? "missing", e ?? "personal"],
  runAggregatesRoot: () => [..._Q.all, "run-aggregates"],
  runAggregates: (t, e) => {
    const n = NUI(t);
    return [..._Q.runAggregatesRoot(), e ?? "personal", n.case, n.value];
  },
  runAggregatesDisabled: t => [..._Q.runAggregatesRoot(), t ?? "personal", "disabled"],
  runListRoot: () => [..._Q.all, "run-list"],
  runList: (t, e, n) => {
    const i = Dfe(t);
    return [..._Q.runListRoot(), e ?? "personal", i ?? "missing", n ?? "default"];
  },
  runListDisabled: t => [..._Q.runListRoot(), t ?? "personal", "disabled"]
};
function Dfe(t) {
  const e = t?.trim();
  return e === "" ? void 0 : e;
}
function NUI(t) {
  const e = Dfe(t.runId),
    n = Dfe(t.latestForDefinitionId),
    i = e !== void 0 ? {
      case: "runId",
      value: e
    } : n !== void 0 ? {
      case: "latestForDefinitionId",
      value: n
    } : void 0;
  if (i === void 0) throw new Error("Customer eval run ID or definition ID is required");
  return i;
}
function LUI(t, e) {
  const n = lHn(10),
    i = cHn(t),
    {
      teamId: r,
      enabled: s
    } = e,
    o = s === void 0 ? !0 : s;
  let a;
  n[0] !== r ? (a = _Q.definitions(r), n[0] = r, n[1] = a) : a = n[1];
  let l;
  n[2] !== i || n[3] !== r ? (l = async d => {
    const {
      signal: h
    } = d;
    return (await i()).listCustomerEvalDefinitions(new Pbb({
      ...(r !== void 0 ? {
        teamId: r
      } : {})
    }), {
      signal: h
    });
  }, n[2] = i, n[3] = r, n[4] = l) : l = n[4];
  let c;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (c = rS(2), n[5] = c) : c = n[5];
  let u;
  return n[6] !== o || n[7] !== a || n[8] !== l ? (u = {
    queryKey: a,
    queryFn: l,
    enabled: o,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    retry: c
  }, n[6] = o, n[7] = a, n[8] = l, n[9] = u) : u = n[9], em(u);
}
function bUb(t, e) {
  const n = lHn(15),
    i = cHn(t),
    {
      definitionId: r,
      teamId: s,
      enabled: o
    } = e,
    a = o === void 0 ? !0 : o;
  let l;
  n[0] !== r || n[1] !== s ? (l = _Q.definition(r, s), n[0] = r, n[1] = s, n[2] = l) : l = n[2];
  let c;
  n[3] !== r || n[4] !== i || n[5] !== s ? (c = async p => {
    const {
      signal: f
    } = p;
    return (await i()).getCustomerEvalDefinition(new Abb({
      definitionId: r,
      ...(s !== void 0 ? {
        teamId: s
      } : {})
    }), {
      signal: f
    });
  }, n[3] = r, n[4] = i, n[5] = s, n[6] = c) : c = n[6];
  let u;
  n[7] !== r || n[8] !== a ? (u = a && r.trim() !== "", n[7] = r, n[8] = a, n[9] = u) : u = n[9];
  let d;
  n[10] === Symbol.for("react.memo_cache_sentinel") ? (d = rS(2), n[10] = d) : d = n[10];
  let h;
  return n[11] !== l || n[12] !== c || n[13] !== u ? (h = {
    queryKey: l,
    queryFn: c,
    enabled: u,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    retry: d
  }, n[11] = l, n[12] = c, n[13] = u, n[14] = h) : h = n[14], em(h);
}
function OUI(t, e) {
  const n = lHn(21),
    i = cHn(t),
    {
      definitionId: r,
      teamId: s,
      enabled: o,
      limit: a
    } = e,
    l = o === void 0 ? !0 : o;
  let c, u, d, h;
  n[0] !== r || n[1] !== a || n[2] !== s ? (u = Dfe(r), c = u !== void 0, h = wCs, d = c ? _Q.runList(u, s, a) : _Q.runListDisabled(s), n[0] = r, n[1] = a, n[2] = s, n[3] = c, n[4] = u, n[5] = d, n[6] = h) : (c = n[3], u = n[4], d = n[5], h = n[6]);
  let p;
  n[7] !== i || n[8] !== a || n[9] !== u || n[10] !== s ? (p = async y => {
    const {
      pageParam: S,
      signal: k
    } = y;
    if (u === void 0) throw new Error("Customer eval definition ID is required");
    return (await i()).listCustomerEvalRuns(new Mbb({
      definitionId: u,
      ...(s !== void 0 ? {
        teamId: s
      } : {}),
      ...(a !== void 0 ? {
        limit: a
      } : {}),
      cursor: typeof S == "string" ? S : void 0
    }), {
      signal: k
    });
  }, n[7] = i, n[8] = a, n[9] = u, n[10] = s, n[11] = p) : p = n[11];
  const f = l && c;
  let g;
  n[12] !== e.refetchInterval || n[13] !== e.refetchUntilRunId ? (g = y => {
    const S = Dfe(e.refetchUntilRunId);
    return S === void 0 ? e.refetchInterval ?? !1 : y.state.data?.pages.some(k => k.runs.some(w => w.runId === S)) ? !1 : 1e3;
  }, n[12] = e.refetchInterval, n[13] = e.refetchUntilRunId, n[14] = g) : g = n[14];
  let _;
  n[15] === Symbol.for("react.memo_cache_sentinel") ? (_ = rS(2), n[15] = _) : _ = n[15];
  let b;
  return n[16] !== d || n[17] !== p || n[18] !== f || n[19] !== g ? (b = {
    queryKey: d,
    queryFn: p,
    enabled: f,
    initialPageParam: void 0,
    getNextPageParam: FUI,
    staleTime: 3e4,
    refetchOnWindowFocus: !1,
    refetchInterval: g,
    retry: _
  }, n[16] = d, n[17] = p, n[18] = f, n[19] = g, n[20] = b) : b = n[20], h(b);
}
function FUI(t) {
  return Dfe(t.nextCursor);
}
function BUI(t, e) {
  const n = lHn(9),
    i = cHn(t),
    r = o0();
  let s;
  n[0] !== i || n[1] !== e ? (s = async l => {
    const c = Dfe(l.name);
    if (c === void 0) throw new Error("Name is required");
    const u = l.target.kind === "automation" ? Dfe(l.target.automationId) : void 0;
    if (l.target.kind === "automation" && u === void 0) throw new Error("Automation is required");
    if (l.target.kind === "created_by_users") {
      const f = l.target.userIds.length > 0,
        g = l.target.userIds.every($UI);
      if (!f || !g) throw new Error("Select at least one creator");
    }
    if (l.environmentPublicIds.length < 1) throw new Error("At least one environment is required");
    if (l.judgedMetrics.length + (l.staticMetrics?.length ?? 0) < 1) throw new Error("At least one metric is required");
    const d = Dfe(l.scheduleCron),
      h = l.target.kind === "automation" ? new dKs({
        source: {
          case: "automation",
          value: new Sbb({
            automationId: u ?? ""
          })
        },
        environmentPublicIds: l.environmentPublicIds
      }) : new dKs({
        source: {
          case: "createdByUsers",
          value: new kbb({
            userIds: [...l.target.userIds]
          })
        },
        environmentPublicIds: l.environmentPublicIds
      });
    return (await i()).createCustomerEvalDefinition(new Tbb({
      name: c,
      description: Dfe(l.description),
      automationId: u,
      environmentPublicIds: l.environmentPublicIds,
      targetSpec: h,
      metrics: [...l.judgedMetrics.map(jUI), ...(l.staticMetrics ?? []).map(UUI)],
      schedule: d === void 0 ? void 0 : new Nzi({
        cron: d
      }),
      ...(e !== void 0 ? {
        teamId: e
      } : {})
    }));
  }, n[0] = i, n[1] = e, n[2] = s) : s = n[2];
  let o;
  n[3] !== r || n[4] !== e ? (o = async l => {
    const c = l.definition;
    c !== void 0 && r.setQueryData(_Q.definition(c.customerEvalDefinitionId, e), new Rbb({
      definition: c,
      viewerCanEdit: !0
    })), await r.invalidateQueries({
      queryKey: _Q.definitions(e)
    });
  }, n[3] = r, n[4] = e, n[5] = o) : o = n[5];
  let a;
  return n[6] !== s || n[7] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, n[6] = s, n[7] = o, n[8] = a) : a = n[8], _T(a);
}
function UUI(t) {
  return new hKs({
    metric: {
      case: "static",
      value: new Cbb({
        key: AUI(t.key)
      })
    }
  });
}
function jUI(t) {
  return new hKs({
    metric: {
      case: "judged",
      value: new wbb({
        name: t.name,
        min: t.min,
        max: t.max,
        prompt: t.prompt
      })
    }
  });
}
function $UI(t) {
  return Number.isSafeInteger(t) && t > 0;
}
function HUI(t, e) {
  const n = lHn(8),
    i = cHn(t),
    r = o0();
  let s;
  n[0] !== i || n[1] !== e ? (s = async l => {
    const c = Dfe(l.definitionId);
    if (c === void 0) throw new Error("Customer eval definition ID is required");
    return (await i()).triggerCustomerEvalRun(new Ibb({
      definitionId: c,
      runId: Dfe(l.runId),
      ...(e !== void 0 ? {
        teamId: e
      } : {})
    }));
  }, n[0] = i, n[1] = e, n[2] = s) : s = n[2];
  let o;
  n[3] !== r ? (o = l => {
    r.invalidateQueries({
      queryKey: _Q.runListRoot()
    }), Dfe(l.runId) === void 0 && r.invalidateQueries({
      queryKey: _Q.runAggregatesRoot()
    });
  }, n[3] = r, n[4] = o) : o = n[4];
  let a;
  return n[5] !== s || n[6] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, n[5] = s, n[6] = o, n[7] = a) : a = n[7], _T(a);
}
function WUI(t, e) {
  const n = lHn(9),
    i = cHn(t),
    r = o0();
  let s;
  n[0] !== i || n[1] !== e ? (s = async l => {
    const c = Dfe(l.definitionId);
    if (c === void 0) throw new Error("Customer eval definition ID is required");
    const u = Dfe(l.scheduleCron);
    return (await i()).updateCustomerEvalDefinitionSchedule(new Ebb({
      definitionId: c,
      schedule: u === void 0 ? void 0 : new Nzi({
        cron: u
      }),
      ...(e !== void 0 ? {
        teamId: e
      } : {})
    }));
  }, n[0] = i, n[1] = e, n[2] = s) : s = n[2];
  let o;
  n[3] !== r || n[4] !== e ? (o = (l, c) => {
    r.invalidateQueries({
      queryKey: _Q.definitions(e)
    }), r.invalidateQueries({
      queryKey: _Q.definition(c.definitionId, e)
    });
  }, n[3] = r, n[4] = e, n[5] = o) : o = n[5];
  let a;
  return n[6] !== s || n[7] !== o ? (a = {
    mutationFn: s,
    onSuccess: o
  }, n[6] = s, n[7] = o, n[8] = a) : a = n[8], _T(a);
}
E();
import { c as YJs } from "./react-runtime/react/esm-compiler-runtime-production.js";
E(), pN();
import { c as GUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
var qUI = ["triage-github-workflow-failures", "autofix-pr-review-comments"];
function XJs() {
  const t = GUI(2),
    e = _l("new_automation_templates_slack_github_triggers");
  let n;
  if (t[0] !== e) {
    if (n = new Set(), !e) for (const i of qUI) n.add(i);
    t[0] = e, t[1] = n;
  } else n = t[1];
  return n;
}
E(), xh(), AP(), pf(), fk();
import { c as zUI } from "./react-runtime/react/esm-compiler-runtime-production.js";
async function yUb({
  getClient: t,
  teamId: e,
  signal: n
}) {
  return (await (await t()).listAutomations(new Mas({
    ...(e !== void 0 ? {
      teamId: e
    } : {})
  }), {
    signal: n
  })).workflows;
}
function QJs(t, e) {
  const n = zUI(13),
    i = g9(t),
    {
      teamId: r,
      disableRefetch: s
    } = e,
    o = rHn();
  let a;
  n[0] !== r ? (a = rd.list(r), n[0] = r, n[1] = a) : a = n[1];
  let l;
  n[2] !== i || n[3] !== r ? (l = f => {
    const {
      signal: g
    } = f;
    return yUb({
      getClient: i,
      teamId: r,
      signal: g
    });
  }, n[2] = i, n[3] = r, n[4] = l) : l = n[4];
  const c = s ? !1 : 3e4,
    u = s ? !1 : "always",
    d = !s;
  let h;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (h = rS(3), n[5] = h) : h = n[5];
  let p;
  return n[6] !== o || n[7] !== a || n[8] !== l || n[9] !== c || n[10] !== u || n[11] !== d ? (p = {
    queryKey: a,
    queryFn: l,
    enabled: o,
    refetchInterval: c,
    refetchIntervalInBackground: !1,
    refetchOnMount: u,
    staleTime: 1e4,
    refetchOnWindowFocus: d,
    retry: h,
    retryDelay: VUI
  }, n[6] = o, n[7] = a, n[8] = l, n[9] = c, n[10] = u, n[11] = d, n[12] = p) : p = n[12], em(p);
}
function VUI(t) {
  return Math.min(1e3 * 2 ** t, 3e4);
}
E(), xh(), AP(), pf(), fk();
import { c as SUb } from "./react-runtime/react/esm-compiler-runtime-production.js";
async function kUb({
  getClient: t,
  category: e,
  signal: n
}) {
  return (await (await t()).listWorkflowTemplates(new jcl({
    category: e
  }), {
    signal: n
  })).templates;
}
function KUI(t, e) {
  const n = SUb(9),
    i = g9(t);
  let r;
  n[0] !== e ? (r = Xtn.list(e), n[0] = e, n[1] = r) : r = n[1];
  let s;
  n[2] !== e || n[3] !== i ? (s = l => {
    const {
      signal: c
    } = l;
    return kUb({
      getClient: i,
      category: e,
      signal: c
    });
  }, n[2] = e, n[3] = i, n[4] = s) : s = n[4];
  let o;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (o = rS(2), n[5] = o) : o = n[5];
  let a;
  return n[6] !== r || n[7] !== s ? (a = {
    queryKey: r,
    queryFn: s,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: o
  }, n[6] = r, n[7] = s, n[8] = a) : a = n[8], em(a);
}
function wUb(t, e) {
  const n = SUb(10),
    i = g9(t);
  let r;
  n[0] !== e ? (r = Xtn.detail(e ?? ""), n[0] = e, n[1] = r) : r = n[1];
  let s;
  n[2] !== i || n[3] !== e ? (s = async c => {
    const {
      signal: u
    } = c;
    return e === null ? null : (await (await i()).getWorkflowTemplate(new $cl({
      templateId: e
    }), {
      signal: u
    })).template ?? null;
  }, n[2] = i, n[3] = e, n[4] = s) : s = n[4];
  const o = e !== null;
  let a;
  n[5] === Symbol.for("react.memo_cache_sentinel") ? (a = rS(2), n[5] = a) : a = n[5];
  let l;
  return n[6] !== r || n[7] !== s || n[8] !== o ? (l = {
    queryKey: r,
    queryFn: s,
    enabled: o,
    staleTime: 3e5,
    refetchOnWindowFocus: !1,
    retry: a
  }, n[6] = r, n[7] = s, n[8] = o, n[9] = l) : l = n[9], em(l);
}
E();
function YUI(t) {
  switch (t.case) {
    case "stringValue":
      return {
        kind: "string",
        value: t.value
      };
    case "stringListValue":
      return {
        kind: "stringList",
        values: [...t.value.values]
      };
    case "boolValue":
      return {
        kind: "bool",
        value: t.value
      };
    default:
      return;
  }
}
function XUI(t) {
  const e = YUI(t.type);
  return {
    key: t.key,
    displayName: t.displayName,
    description: t.description,
    ...(e !== void 0 ? {
      defaultValue: e
    } : {})
  };
}
function CUb(t) {
  return {
    id: t.id,
    name: t.name,
    description: t.description,
    category: t.category,
    icon: t.icon,
    ...(t.featuredIndex !== void 0 ? {
      featuredIndex: t.featuredIndex
    } : {}),
    ...(t.workflow !== void 0 ? {
      workflow: pZi(t.workflow)
    } : {}),
    ...(t.inputSchema !== void 0 ? {
      inputFields: t.inputSchema.fields.map(XUI)
    } : {}),
    mcpHints: t.mcpHints.map(e => ({
      name: e.name,
      ...(e.url !== void 0 ? {
        url: e.url
      } : {})
    }))
  };
}
function TZi(t, e) {
  return {
    data: e,
    isLoading: t.isLoading,
    isFetching: t.isFetching,
    error: t.error,
    refetch: () => t.refetch()
  };
}
function TUb(t, e) {
  const n = YJs(5),
    i = QJs(t, e);
  let r;
  n[0] !== i.data ? (r = i.data?.map(_Zi).filter(QUI), n[0] = i.data, n[1] = r) : r = n[1];
  const s = r;
  let o;
  return n[2] !== s || n[3] !== i ? (o = TZi(i, s), n[2] = s, n[3] = i, n[4] = o) : o = n[4], o;
}
function QUI(t) {
  return t !== void 0;
}
function ZUI(t, e, n) {
  const i = YJs(7),
    r = fiu(t, e, n),
    s = r.data;
  let o;
  e: {
    if (s === void 0) {
      o = void 0;
      break e;
    }
    let c;
    i[0] !== s.kind || i[1] !== s.summary || i[2] !== s.workflow ? (c = s.kind === "full" ? _Zi(s.workflow) : yFI(s.summary), i[0] = s.kind, i[1] = s.summary, i[2] = s.workflow, i[3] = c) : c = i[3], o = c;
  }
  const a = o;
  let l;
  return i[4] !== a || i[5] !== r ? (l = TZi(r, a), i[4] = a, i[5] = r, i[6] = l) : l = i[6], l;
}
function JUI(t, e) {
  const n = YJs(6),
    i = KUI(t, e),
    r = XJs();
  let s;
  n[0] !== r || n[1] !== i.data ? (s = i.data?.filter(l => !r.has(l.id)).map(CUb), n[0] = r, n[1] = i.data, n[2] = s) : s = n[2];
  const o = s;
  let a;
  return n[3] !== o || n[4] !== i ? (a = TZi(i, o), n[3] = o, n[4] = i, n[5] = a) : a = n[5], a;
}
function ejI(t, e) {
  const n = YJs(5),
    i = wUb(t, e),
    r = XJs();
  let s;
  e: {
    if (i.data === void 0) {
      s = void 0;
      break e;
    }
    if (i.data === null || e !== null && r.has(e)) {
      s = null;
      break e;
    }
    let l;
    n[0] !== i.data ? (l = CUb(i.data), n[0] = i.data, n[1] = l) : l = n[1], s = l;
  }
  const o = s;
  let a;
  return n[2] !== o || n[3] !== i ? (a = TZi(i, o), n[2] = o, n[3] = i, n[4] = a) : a = n[4], a;
}
iBl(), E(), OE(), Nc();
import { c as tjI } from "./react-runtime/react/esm-compiler-runtime-production.js";
E();
function EUb(t) {
  return t.flatMap(e => e.name.trim() === "" ? [] : [{
    name: e.name,
    ...(e.url !== void 0 && e.url !== "" ? {
      url: e.url
    } : {})
  }]);
}
function njI(t) {
  const e = t.workflow;
  if (e === void 0) return null;
  const n = pZi(e, {
      name: t.name,
      description: t.description,
      templateId: t.id
    }),
    i = EUb(t.mcpHints ?? []);
  return i.length > 0 ? {
    ...n,
    templateMcpHints: i
  } : n;
}
function ijI(t) {
  const e = t.workflow;
  if (e === void 0) return null;
  const n = EUb(t.mcpHints);
  return {
    ...e,
    name: t.name,
    description: t.description,
    templateId: t.id,
    ...(n.length > 0 ? {
      templateMcpHints: n
    } : {})
  };
}
M_();
function rjI(t) {
  const e = tjI(7),
    n = ji(t, Wf),
    i = Qe(r0);
  let r;
  e[0] !== n ? (r = a => n.writeText(a), e[0] = n, e[1] = r) : r = e[1];
  let s;
  e[2] !== i ? (s = a => q8b(i, a), e[2] = i, e[3] = s) : s = e[3];
  let o;
  return e[4] !== r || e[5] !== s ? (o = {
    writeClipboardText: r,
    confirmDeleteAutomation: s,
    persistPrefillWorkflowData: sjI,
    buildTemplatePrefillWorkflowData: ijI
  }, e[4] = r, e[5] = s, e[6] = o) : o = e[6], o;
}
function sjI(t) {
  return KBb(t);
}
E(), Ss(), Nc();
import { c as ojI } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { isTemplateGalleryCatalogReady as ajI } from "./workbench.anysphere-ui-automations.js";
function IUb(t) {
  return t === "team" ? "all" : t === "evals" ? "evals" : "mine";
}
function ljI(t) {
  const e = ojI(22),
    {
      tab: n,
      isLoading: i,
      automationsError: r,
      templateCatalog: s
    } = t,
    o = Qe(Zr);
  let a;
  e[0] !== s.data || e[1] !== s.error || e[2] !== s.isLoading ? (a = ajI({
    error: s.error,
    isLoading: s.isLoading,
    templates: s.data
  }), e[0] = s.data, e[1] = s.error, e[2] = s.isLoading, e[3] = a) : a = e[3];
  const l = a,
    c = !s.isLoading || s.error !== null || s.data !== void 0;
  let u;
  e[4] !== o || e[5] !== n || e[6] !== l ? (u = () => o.trackEvent("glass.automations.list_page_viewed", {
    scope: IUb(n),
    templates_section_visible: l
  }), e[4] = o, e[5] = n, e[6] = l, e[7] = u) : u = e[7], aiu(u, !i && r === null && c);
  let d;
  e[8] !== o ? (d = () => {
    o.trackEvent("glass.automations.new_clicked", {
      cta_location: "header"
    });
  }, e[8] = o, e[9] = d) : d = e[9];
  const h = d;
  let p;
  e[10] !== o || e[11] !== n ? (p = k => {
    k === "team" && n !== "team" && o.trackEvent("glass.automations.team_tab_clicked", {
      previous_filter: IUb(n)
    });
  }, e[10] = o, e[11] = n, e[12] = p) : p = e[12];
  const f = p;
  let g;
  e[13] !== o ? (g = (k, w) => {
    o.trackEvent("glass.automations.template_clicked", {
      template_id: k.id,
      section: w
    });
  }, e[13] = o, e[14] = g) : g = e[14];
  const _ = g;
  let b;
  e[15] !== o ? (b = k => {
    o.trackEvent("glass.automations.template_modal.start_building", {
      template_id: k.id
    });
  }, e[15] = o, e[16] = b) : b = e[16];
  const y = b;
  let S;
  return e[17] !== h || e[18] !== f || e[19] !== _ || e[20] !== y ? (S = {
    onCreateAgent: h,
    onTabChange: f,
    onTemplateSelected: _,
    onTemplateStartBuilding: y
  }, e[17] = h, e[18] = f, e[19] = _, e[20] = y, e[21] = S) : S = e[21], S;
}
E(), _a(), Rt(), Sn(), Lk(), zx(), s_(), pN();
import { APPROVAL_AGENT_MANAGED_TYPE as cjI, APPROVAL_AGENT_METADATA_MARKER as ujI, SECURITY_AGENT_MANAGED_TYPES as djI, SECURITYBOT_METADATA_MARKER as xUb } from "./workbench.anysphere-ui-automations.js";
import { useAutomationsRuntime as hjI } from "./workbench.anysphere-ui-automations.js";
import { getManagedAgentsOnboardingAgentPath as pjI, getManagedAgentsOnboardingEntry as mjI, getManagedAgentsOnboardingEntryLabel as fjI, getManagedAgentsOnboardingEntryPath as Ziu } from "./workbench.anysphere-ui-automations.js";
import { useCallback as AUb, useSyncExternalStore as gjI } from "./react-runtime/react/esm-index-production.js";
Nc(), E();
var RUb = "Rollouts",
  vjI = "Automatically monitor changes deployed to production.";
E(), xh(), AP(), Mu(), Sn(), jc(), s_(), pf(), Rs(), uI(), sU();
import { c as xK } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { AutomationsGatesProvider as _jI, AutomationsNavProvider as bjI, AutomationsRuntimeProvider as yjI } from "./workbench.anysphere-ui-automations.js";
import { getMissingSlackConversationIds as SjI, mergeSlackConversationsWithAdditionalIds as kjI } from "./workbench.anysphere-ui-automations.js";
import { useCallback as PUb, useContext as wjI, useMemo as MUb } from "./react-runtime/react/esm-index-production.js";
wIs(), pN(), d2t(), Nc(), CKe(), fk(), iDt(), E(), xh(), AP(), fk();
import { c as DUb } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as CjI } from "./react-runtime/react/esm-index-production.js";
E(), AP();
var TjI = {
  [mEt.UNSPECIFIED]: "running",
  [mEt.RUNNING]: "running",
  [mEt.FAILED]: "failed",
  [mEt.SUCCEEDED]: "succeeded",
  [mEt.SKIPPED]: "skipped"
};
function EjI(t) {
  return TjI[t] ?? "running";
}
var IjI = {
  [Bpe.UNSPECIFIED]: "unknown",
  [Bpe.GIT]: "git",
  [Bpe.SLACK]: "slack",
  [Bpe.LINEAR]: "linear",
  [Bpe.CRON]: "cron",
  [Bpe.WEBHOOK]: "webhook",
  [Bpe.SLACK_CHANNEL_CREATED]: "slackChannelCreated",
  [Bpe.PAGERDUTY]: "pagerduty",
  [Bpe.SENTRY]: "sentry",
  [Bpe.MICROSOFT_TEAMS]: "microsoftTeams",
  [Bpe.MICROSOFT_TEAMS_CHANNEL_CREATED]: "microsoftTeamsChannelCreated",
  [Bpe.SLACK_REACTION_ADDED]: "slackReactionAdded",
  [Bpe.EMAIL_RECEIVED]: "unknown"
};
function xjI(t) {
  return IjI[t] ?? "unknown";
}
var AjI = {
  [GVt.UNSPECIFIED]: "pending",
  [GVt.PENDING]: "pending",
  [GVt.SUCCESS]: "success",
  [GVt.ERROR]: "error",
  [GVt.SKIPPED]: "skipped"
};
function RjI(t) {
  return AjI[t] ?? "pending";
}
var PjI = {
  [IF.UNSPECIFIED]: "unspecified",
  [IF.UNAUTHENTICATED_REPO_ACCESS]: "unauthenticatedRepoAccess",
  [IF.RESOURCE_EXHAUSTED]: "resourceExhausted",
  [IF.UNAVAILABLE]: "unavailable",
  [IF.CI_SIGNAL_FAILURE]: "ciSignalFailure",
  [IF.UNKNOWN]: "unknown",
  [IF.FAILED_TO_START_AGENT]: "failedToStartAgent",
  [IF.CANCELLED_BY_USER]: "cancelledByUser",
  [IF.CANCELLED_AUTOMATION_DISABLED]: "cancelledAutomationDisabled",
  [IF.CONCURRENT_LIMIT_EXCEEDED]: "concurrentLimitExceeded",
  [IF.BRANCH_NOT_FOUND]: "branchNotFound",
  [IF.MODEL_BLOCKED]: "modelBlocked",
  [IF.PRIVATE_WORKERS_DISABLED]: "privateWorkersDisabled",
  [IF.PRIVATE_WORKER_RESOURCE_EXHAUSTED]: "privateWorkerResourceExhausted",
  [IF.GITHUB_IP_ALLOWLIST]: "githubIpAllowlist",
  [IF.INVALID_REQUEST]: "invalidRequest",
  [IF.CLOUD_AGENT_PLAN_RESTRICTED]: "cloudAgentPlanRestricted",
  [IF.PRIVATE_WORKER_MISSING_REPO]: "privateWorkerMissingRepo",
  [IF.ENVIRONMENT_BUILD_FAILED]: "environmentBuildFailed",
  [IF.FORK_PR_UNSUPPORTED]: "forkPrUnsupported",
  [IF.PROTECTED_SCOPE_BLOCKED]: "protectedScopeBlocked",
  [IF.CANCELLED_SUPERSEDED_BY_NEWER_EVENT]: "cancelledSupersededByNewerEvent",
  [IF.USER_BLOCKED]: "userBlocked",
  [IF.PAYLOAD_TOO_LARGE]: "payloadTooLarge"
};
function MjI(t) {
  return PjI[t] ?? "unrecognized";
}
var DjI = {
  [cxi.UNSPECIFIED]: "unspecified",
  [cxi.LAUNCH_CONTEXT_MISSING]: "launchContextMissing",
  [cxi.PERMISSION_DENIED]: "permissionDenied"
};
function NjI(t) {
  return t === void 0 ? "unspecified" : DjI[t] ?? "unrecognized";
}
function LjI(t) {
  return {
    triggerType: xjI(t.triggerType),
    metadata: {
      ...t.metadata
    }
  };
}
function OjI(t) {
  const e = {
      actionType: t.actionType,
      metadata: {
        ...t.metadata
      },
      timestampSeconds: Number(t.timestamp)
    },
    n = RjI(t.status);
  return n === "error" ? {
    ...e,
    status: n,
    errorMessage: t.errorMessage
  } : {
    ...e,
    status: n
  };
}