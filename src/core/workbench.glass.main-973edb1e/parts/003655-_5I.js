function _5I(t) {
  const e = ZBb(32),
    {
      value: n,
      onChange: i
    } = t,
    [r, s] = p5I(!1),
    o = zAt(),
    a = Dbc();
  let l;
  e[0] !== n ? (l = f5I(n), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  let u;
  e[2] !== i ? (u = A => {
    const P = g5I(A);
    P !== void 0 && (i(P), s(!1));
  }, e[2] = i, e[3] = u) : u = e[3];
  const d = u;
  let h;
  e[4] !== d || e[5] !== r || e[6] !== c ? (h = {
    menuOpen: r,
    onSelectTarget: d,
    selectedTarget: c
  }, e[4] = d, e[5] = r, e[6] = c, e[7] = h) : h = e[7];
  const {
    recentSortTarget: p,
    handleSelectTargetWithRecents: f
  } = Fbc(h);
  let g;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (g = [$2.noRepo], e[8] = g) : g = e[8];
  let _;
  e[9] !== i ? (_ = () => {
    i(EJs), s(!1);
  }, e[9] = i, e[10] = _) : _ = e[10];
  let b;
  e[11] !== n ? (b = JBb(n), e[11] = n, e[12] = b) : b = e[12];
  let y;
  e[13] !== _ || e[14] !== b ? (y = j8e(WF, {
    noDivider: !0,
    children: j8e(v5I, {
      onSelect: _,
      selected: b
    })
  }), e[13] = _, e[14] = b, e[15] = y) : y = e[15];
  let S;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (S = j8e(to, {
    title: "Project"
  }), e[16] = S) : S = e[16];
  const k = JBb(n) ? "home" : "folder";
  let w;
  e[17] !== k ? (w = j8e($t, {
    name: k
  }), e[17] = k, e[18] = w) : w = e[18];
  let T;
  e[19] !== r || e[20] !== w || e[21] !== n.label ? (T = j8e(Cs, {
    content: S,
    placement: "bottom",
    sameAxisOnly: !0,
    children: j8e(gne, {
      "aria-label": "Scheduled task project",
      hug: !0,
      leading: w,
      open: r,
      size: "md",
      variant: "text",
      children: n.label
    })
  }), e[19] = r, e[20] = w, e[21] = n.label, e[22] = T) : T = e[22];
  let I;
  return e[23] !== f || e[24] !== r || e[25] !== o || e[26] !== p || e[27] !== c || e[28] !== a || e[29] !== T || e[30] !== y ? (I = j8e(Mbc, {
    allowLocalWorkspaceChanges: !1,
    capabilities: zc_,
    extraSearchValues: g,
    onOpenChange: s,
    onSelectTarget: f,
    open: r,
    placement: "bottom-start",
    recentProjects: o,
    recentSortTarget: p,
    selectedTarget: c,
    suggestedProjects: a,
    targetScope: "workspace",
    topContent: y,
    trigger: T,
    workspaceProjectFilter: m5I
  }), e[23] = f, e[24] = r, e[25] = o, e[26] = p, e[27] = c, e[28] = a, e[29] = T, e[30] = y, e[31] = I) : I = e[31], I;
}
E(), Rt();
import { c as b5I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { InlineTriggerButton as y5I } from "./workbench.anysphere-ui-automations.js";
E();
var S5I = [{
    value: "new-chat",
    label: "New chat"
  }, {
    value: "same-chat",
    label: "Same chat"
  }],
  k5I = [{
    id: "hourly",
    label: "Hourly"
  }, {
    id: "daily",
    label: "Daily"
  }, {
    id: "weekdays",
    label: "Weekdays"
  }, {
    id: "weekly",
    label: "Weekly"
  }, {
    id: "custom",
    label: "Custom"
  }],
  tiu = [{
    value: 0,
    label: "Sunday"
  }, {
    value: 1,
    label: "Monday"
  }, {
    value: 2,
    label: "Tuesday"
  }, {
    value: 3,
    label: "Wednesday"
  }, {
    value: 4,
    label: "Thursday"
  }, {
    value: 5,
    label: "Friday"
  }, {
    value: 6,
    label: "Saturday"
  }],
  w5I = "09:00",
  IJs = 1,
  C5I = Array.from({
    length: 96
  }, (t, e) => {
    const n = Math.floor(e / 4),
      i = e % 4 * 15;
    return `${n.toString().padStart(2, "0")}:${i.toString().padStart(2, "0")}`;
  });
function fZi({
  value: t,
  minimum: e,
  maximum: n
}) {
  if (!/^\d+$/.test(t)) return;
  const i = Number.parseInt(t, 10);
  return i >= e && i <= n ? i : void 0;
}
function T5I({
  hour: t,
  minute: e
}) {
  return `${t.toString().padStart(2, "0")}:${e.toString().padStart(2, "0")}`;
}
function t7b(t) {
  const [e = "", n = ""] = t.split(":");
  return {
    hour: fZi({
      value: e,
      minimum: 0,
      maximum: 23
    }) ?? 9,
    minute: fZi({
      value: n,
      minimum: 0,
      maximum: 59
    }) ?? 0
  };
}
function E5I({
  currentTime: t,
  locale: e
}) {
  const n = [...new Set([t, ...C5I])].sort((i, r) => i.localeCompare(r));
  try {
    const i = new Intl.DateTimeFormat(e, {
      hour: "numeric",
      minute: "2-digit"
    });
    return n.map(r => {
      const {
        hour: s,
        minute: o
      } = t7b(r);
      return {
        label: i.format(new Date(2e3, 0, 1, s, o)),
        value: r
      };
    });
  } catch {
    return n.map(i => ({
      label: i,
      value: i
    }));
  }
}
function n7b(t) {
  return t === "UTC" ? t : (t.split("/").at(-1) || t).replaceAll("_", " ");
}
function I5I({
  timeZone: t,
  timestamp: e = Date.now(),
  locale: n
}) {
  const i = n7b(t);
  try {
    const r = new Intl.DateTimeFormat(n, {
      timeZone: t,
      timeZoneName: "short"
    }).formatToParts(new Date(e)).find(s => s.type === "timeZoneName")?.value.trim();
    return r && r.toLowerCase() !== i.toLowerCase() ? `${i} (${r})` : i;
  } catch {
    return i;
  }
}
function x5I(t) {
  let e = t.supportedTimeZones;
  if (e === void 0) try {
    e = Intl.supportedValuesOf("timeZone");
  } catch {
    e = [];
  }
  return [...new Set([t.currentTimeZone, "UTC", ...e])].map(n => {
    const i = I5I({
      timeZone: n,
      timestamp: t.timestamp,
      locale: t.locale
    });
    return {
      label: i,
      searchLabel: `${i} ${n}`,
      value: n
    };
  }).sort((n, i) => n.label.localeCompare(i.label) || n.value.localeCompare(i.value));
}
function i7b(t) {
  const [e, n, i, r, s] = t.trim().split(/\s+/),
    o = fZi({
      value: e ?? "",
      minimum: 0,
      maximum: 59
    }),
    a = fZi({
      value: n ?? "",
      minimum: 0,
      maximum: 23
    }),
    l = o !== void 0 && a !== void 0 ? T5I({
      hour: a,
      minute: o
    }) : w5I;
  if (e === "0" && n === "*" && i === "*" && r === "*" && s === "*") return {
    mode: "hourly",
    time: l,
    weekday: IJs
  };
  if (o !== void 0 && a !== void 0 && i === "*" && r === "*") {
    if (s === "*") return {
      mode: "daily",
      time: l,
      weekday: IJs
    };
    if (s === "1-5") return {
      mode: "weekdays",
      time: l,
      weekday: IJs
    };
    const c = fZi({
      value: s ?? "",
      minimum: 0,
      maximum: 7
    });
    if (c !== void 0) return {
      mode: "weekly",
      time: l,
      weekday: c === 7 ? 0 : c
    };
  }
  return {
    mode: "custom",
    time: l,
    weekday: IJs
  };
}
function r7b({
  mode: t,
  time: e,
  weekday: n,
  customSchedule: i
}) {
  const {
    hour: r,
    minute: s
  } = t7b(e);
  switch (t) {
    case "hourly":
      return "0 * * * *";
    case "daily":
      return `${s} ${r} * * *`;
    case "weekdays":
      return `${s} ${r} * * 1-5`;
    case "weekly":
      return `${s} ${r} * * ${Math.max(0, Math.min(6, n))}`;
    case "custom":
      return i;
  }
}
function A5I(t) {
  const e = i7b(t);
  return r7b({
    ...e,
    customSchedule: t
  });
}
function niu(t, e, n) {
  if (t === void 0) return "Not scheduled";
  try {
    return new Intl.DateTimeFormat(n, {
      timeZone: e,
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short"
    }).format(new Date(t));
  } catch {
    return new Date(t).toLocaleString();
  }
}
function R5I({
  nextRunAt: t,
  now: e = Date.now(),
  locale: n
}) {
  if (t === void 0 || !Number.isFinite(t)) return "Next run not scheduled";
  const i = Math.max(0, t - e);
  if (i === 0) return "Next run now";
  const r = 6e4,
    s = 60 * r,
    o = 24 * s,
    a = 7 * o;
  let l, c;
  i < s ? (l = Math.max(1, Math.round(i / r)), c = "minute") : i < o ? (l = Math.max(1, Math.round(i / s)), c = "hour") : i < a ? (l = Math.max(1, Math.round(i / o)), c = "day") : (l = Math.max(1, Math.round(i / a)), c = "week");
  try {
    return `Next run ${new Intl.RelativeTimeFormat(n, {
      numeric: "always"
    }).format(l, c)}`;
  } catch {
    return `Next run in ${l} ${c}${l === 1 ? "" : "s"}`;
  }
}
function P5I(t) {
  switch (t) {
    case "claimed":
      return "Queued";
    case "starting":
      return "Preparing";
    case "running":
      return "Running";
    case "needs_attention":
      return "Needs Attention";
    case "completed":
      return "Completed";
    case "failed":
      return "Failed";
    case "canceled":
      return "Canceled";
    case "interrupted":
      return "Interrupted";
    case "skipped":
      return "Skipped";
  }
}
function M5I(t) {
  if (t.error) return t.error;
  switch (t.skipReason) {
    case "missed":
      return "Cursor was unavailable outside the run window";
    case "overlap":
      return "The previous run was still active";
    case "duplicate_wall_clock":
      return "Skipped the repeated local time after a clock change";
    default:
      return;
  }
}
function gZi(t) {
  return t.status === "claimed" || t.status === "starting" || t.status === "running" || t.status === "needs_attention";
}
import { jsx as Mon, jsxs as s7b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function D5I(t) {
  const e = b5I(19),
    {
      value: n,
      onChange: i
    } = t;
  let r;
  e[0] !== n ? (r = x5I({
    currentTimeZone: n
  }), e[0] = n, e[1] = r) : r = e[1];
  const s = r;
  let o;
  e[2] !== s || e[3] !== n ? (o = s.find(g => g.value === n) ?? null, e[2] = s, e[3] = n, e[4] = o) : o = e[4];
  const a = o;
  let l;
  e[5] !== a?.label || e[6] !== n ? (l = a?.label ?? n7b(n), e[5] = a?.label, e[6] = n, e[7] = l) : l = e[7];
  const c = l;
  let u;
  e[8] !== i ? (u = g => {
    g !== null && i(g.value);
  }, e[8] = i, e[9] = u) : u = e[9];
  const d = `Time zone: ${c}; ${n}`;
  let h;
  e[10] !== c || e[11] !== d ? (h = Mon(Ua.Trigger, {
    children: Mon(y5I, {
      "aria-label": d,
      label: c
    })
  }), e[10] = c, e[11] = d, e[12] = h) : h = e[12];
  let p;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (p = s7b(Ua.Content, {
    "aria-label": "Time zone",
    maxHeight: 200,
    minWidth: 280,
    children: [Mon(Ua.Input, {
      "aria-label": "Search time zones",
      leading: null,
      placeholder: "Search time zones\u2026"
    }), Mon(Ua.List, {
      children: N5I
    }), Mon(Ua.EmptyState, {
      children: "No time zones found"
    })]
  }), e[13] = p) : p = e[13];
  let f;
  return e[14] !== s || e[15] !== a || e[16] !== u || e[17] !== h ? (f = s7b(Ua.Root, {
    itemToStringLabel: L5I,
    items: s,
    mode: "selection",
    onValueChange: u,
    value: a,
    children: [h, p]
  }), e[14] = s, e[15] = a, e[16] = u, e[17] = h, e[18] = f) : f = e[18], f;
}
function N5I(t) {
  return Mon(Ua.Item, {
    trailing: Mon(Ua.ItemIndicator, {}),
    value: t,
    children: t.label
  }, t.value);
}
function L5I(t) {
  return t.searchLabel;
}
E(), Rt(), Ns();
import { c as o7b } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as xJs, useEffectEvent as a7b, useRef as O5I } from "./react-runtime/react/esm-index-production.js";
var F5I = "Unsaved changes",
  l7b = "Your edits will be lost if you leave without saving.",
  c7b = "discard-changes",
  AJs = !1,
  Fmt = null,
  ANt = null,
  vZi = null;
function $8e(t, e = l7b) {
  if (!AJs) return Promise.resolve(!0);
  if (vZi !== null) return vZi;
  const n = ANt,
    r = (Fmt !== null ? Fmt() : t.openDialog({
      title: F5I,
      message: e,
      cancelButton: {
        id: "cancel-discard-changes",
        label: "Cancel"
      },
      primaryButton: {
        id: c7b,
        label: "Discard"
      }
    }).then(o => o === c7b)).then(o => (o && (n?.(), AJs = !1), o));
  vZi = r;
  const s = () => {
    vZi === r && (vZi = null);
  };
  return r.then(s, s), r;
}
function B5I(t, e) {
  const n = o7b(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = r => t === "automations" ? $8e(e) : Promise.resolve(!0), n[0] = t, n[1] = e, n[2] = i) : i = n[2], u$(i);
}
function iiu(t, e, n) {
  const i = o7b(21),
    r = O5I(t);
  let s;
  i[0] !== e ? (s = () => e?.() ?? Promise.resolve(!0), i[0] = e, i[1] = s) : s = i[1];
  const o = a7b(s);
  let a;
  i[2] !== n ? (a = () => {
    r.current = !1, n?.();
  }, i[2] = n, i[3] = a) : a = i[3];
  const l = a7b(a);
  let c, u;
  i[4] !== t ? (c = () => {
    r.current = t, AJs = t;
  }, u = [t], i[4] = t, i[5] = c, i[6] = u) : (c = i[5], u = i[6]), xJs(c, u);
  let d;
  i[7] !== e || i[8] !== o || i[9] !== t || i[10] !== l ? (d = () => {
    if (t) return ANt = l, e !== void 0 && (Fmt = o), () => {
      Fmt === o && (Fmt = null), ANt === l && (ANt = null);
    };
    Fmt === o && (Fmt = null), ANt === l && (ANt = null);
  }, i[7] = e, i[8] = o, i[9] = t, i[10] = l, i[11] = d) : d = i[11];
  let h;
  i[12] !== e || i[13] !== t ? (h = [e, t], i[12] = e, i[13] = t, i[14] = h) : h = i[14], xJs(d, h);
  let p;
  i[15] !== o || i[16] !== l ? (p = () => () => {
    AJs = !1, Fmt === o && (Fmt = null), ANt === l && (ANt = null);
  }, i[15] = o, i[16] = l, i[17] = p) : p = i[17];
  let f;
  i[18] === Symbol.for("react.memo_cache_sentinel") ? (f = [], i[18] = f) : f = i[18], xJs(p, f);
  let g, _;
  i[19] === Symbol.for("react.memo_cache_sentinel") ? (g = () => {
    const b = y => {
      r.current && (y.preventDefault(), y.returnValue = l7b);
    };
    return Ut.addEventListener("beforeunload", b), () => {
      Ut.removeEventListener("beforeunload", b);
    };
  }, _ = [], i[19] = g, i[20] = _) : (g = i[19], _ = i[20]), xJs(g, _);
}
E();
import { c as U5I } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as u7b } from "./react-runtime/react/esm-index-production.js";
function j5I(t) {
  const e = U5I(8),
    [n, i] = u7b(t),
    [r, s] = u7b(t);
  let o;
  e[0] !== r ? (o = JSON.stringify(r), e[0] = r, e[1] = o) : o = e[1];
  let a;
  e[2] !== n ? (a = JSON.stringify(n), e[2] = n, e[3] = a) : a = e[3];
  const l = o !== a;
  let c;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = d => {
    i(d);
  }, e[4] = c) : c = e[4];
  let u;
  return e[5] !== r || e[6] !== l ? (u = {
    modelConfig: r,
    setModelConfig: s,
    modelConfigDirty: l,
    markModelConfigSaved: c
  }, e[5] = r, e[6] = l, e[7] = u) : u = e[7], u;
}
import { jsx as hS, jsxs as vQ, Fragment as d7b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function $5I(t) {
  switch (t.workspaceKind) {
    case "none":
      return EJs;
    case "folder":
    case "multi-root":
      return {
        kind: t.workspaceKind,
        id: t.workspaceId,
        uri: t.workspaceUri,
        label: t.workspaceLabel
      };
    default:
      {
        const e = t.workspaceKind;
        throw new Error(`Unsupported scheduled task workspace kind: ${e}`);
      }
  }
}
function H5I(t) {
  if (t?.workspaceId === void 0 || t.workspaceUri === void 0 || t.workspaceUri.length === 0 || t.workspaceLabel === void 0) return EJs;
  const e = t.workspaceKind ?? "folder";
  return e === "none" ? EJs : {
    kind: e,
    id: t.workspaceId,
    uri: t.workspaceUri,
    label: t.workspaceLabel
  };
}
function W5I() {
  return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
}
function G5I(t) {
  return t.selectedModels && t.selectedModels.length > 0 ? jQt(t.selectedModels) : [{
    modelId: t.modelName || "default",
    count: 1,
    parameters: []
  }];
}
function h7b(t) {
  switch (t) {
    case "hourly":
      return "hour";
    case "daily":
      return "day";
    case "weekdays":
      return "weekday";
    case "weekly":
      return "week";
    case "custom":
      return "custom schedule";
  }
}
function q5I({
  task: t,
  prefill: e,
  activeTab: n,
  availableModels: i,
  defaultModelConfig: r,
  modelPickerDisplayConfiguration: s,
  deleteDisabled: o = !1,
  onCancel: a,
  onDiscardChanges: l,
  onCopyJson: c,
  onDelete: u,
  onDuplicate: d,
  onRunNow: h,
  runNowDisabled: p = !1,
  onTabChange: f,
  onSave: g
}) {
  const _ = t ? $5I(t) : H5I(e),
    b = t?.name ?? e?.name ?? "",
    y = t?.prompt ?? e?.prompt ?? "",
    [S, k] = Afe(b),
    [w, T] = Afe(y),
    [I, A] = Afe(_),
    P = t?.runTarget ?? e?.runTarget ?? "new-chat",
    [M, N] = Afe(P),
    O = t?.schedule ?? e?.schedule ?? "0 9 * * 1-5",
    U = A5I(O),
    [j, $] = Afe(O),
    [H] = Afe(() => i7b(O)),
    [W, z] = Afe(H.mode),
    [K, G] = Afe(H.time),
    [Y, Q] = Afe(H.weekday),
    X = t?.timeZone ?? e?.timeZone ?? W5I(),
    ee = t?.enabled ?? e?.enabled ?? !0,
    [te, ie] = Afe(X),
    [re, se] = Afe(ee),
    oe = t?.modelConfig ?? e?.modelConfig ?? r,
    {
      modelConfig: le,
      setModelConfig: ce,
      modelConfigDirty: ae,
      markModelConfigSaved: de
    } = j5I(oe),
    {
      presentation: ue
    } = q5i({
      isRestrictedModelPicker: !1
    }),
    [pe] = Afe(() => G5I(oe)),
    [me, fe] = Afe(),
    [be, ge] = Afe(!1),
    [_e, Ee] = Afe(!1),
    {
      alert: ye
    } = XGe(),
    Te = QBb(() => E5I({
      currentTime: K
    }), [K]),
    Ce = Te.find(ht => ht.value === K)?.label ?? K,
    De = pe[0]?.modelId === "default" && pe.length === 1,
    Re = W === "daily" || W === "weekdays" || W === "weekly",
    Me = r7b({
      mode: W,
      time: K,
      weekday: Y,
      customSchedule: j
    }),
    Fe = S.trim().length > 0 && w.trim().length > 0 && AYi(Me) && vKc(te),
    we = cN(),
    $e = QBb(() => AYi(Me) && vKc(te) ? PMb(Me, we, te) : void 0, [we, Me, te]),
    Le = t === void 0 && e !== void 0 || S !== b || w !== y || I.id !== _.id || M !== P || Me !== U || te !== X || ae || re !== ee,
    qe = JSON.stringify([S, w, I.id, M, Me, te, le, re]),
    Ue = me?.formFingerprint === qe ? me.message : void 0;
  iiu(Le, void 0, l);
  const Pe = () => ({
      name: S,
      prompt: w,
      workspaceId: I.id,
      workspaceKind: I.kind,
      workspaceUri: I.uri,
      workspaceLabel: I.label,
      executionMode: "local",
      runTarget: M,
      modelConfig: le,
      schedule: Me,
      timeZone: te,
      enabled: re
    }),
    Oe = async () => {
      if (!Fe) {
        fe({
          message: "Complete every field before saving",
          formFingerprint: qe
        });
        return;
      }
      if (t !== void 0 && !Le) {
        fe(void 0);
        return;
      }
      ge(!0), fe(void 0);
      const ht = le;
      try {
        await g(Pe(), {
          scheduleMode: W
        }), t !== void 0 && de(ht);
      } catch (xe) {
        fe({
          message: xe instanceof Error ? xe.message : "Could not save scheduled task",
          formFingerprint: qe
        });
      } finally {
        ge(!1);
      }
    },
    Je = ht => {
      ht.preventDefault(), Oe();
    },
    it = async () => {
      if (h !== void 0) {
        Ee(!0), fe(void 0);
        try {
          await h();
        } catch (ht) {
          fe({
            message: ht instanceof Error ? ht.message : "Could not start task",
            formFingerprint: qe
          });
        } finally {
          Ee(!1);
        }
      }
    },
    rt = async () => {
      if (c !== void 0) {
        fe(void 0);
        try {
          await c(Pe());
        } catch (ht) {
          fe({
            message: ht instanceof Error ? ht.message : "Could not copy task as JSON",
            formFingerprint: qe
          });
        }
      }
    },
    Ke = () => {
      if (d === void 0) return;
      const ht = Pe(),
        xe = ht.name.trim() || "Scheduled Task";
      d({
        ...ht,
        name: xe.startsWith("Copy of ") ? xe : `Copy of ${xe}`
      });
    },
    nt = () => {
      u !== void 0 && ye({
        title: "Delete Scheduled Task?",
        description: `Delete \u201C${S}\u201D and its run history? This can\u2019t be undone.`,
        destructiveAction: {
          label: "Delete Task",
          action: async ({
            dismiss: ht,
            setIsLoading: xe
          }) => {
            xe(!0);
            try {
              await u(), ht();
            } catch (lt) {
              ht(), fe({
                message: lt instanceof Error ? lt.message : "Could not delete task",
                formFingerprint: qe
              });
            }
          }
        },
        regretAction: {
          label: "Cancel"
        }
      });
    },
    ze = ht => {
      A(ht);
    },
    ct = (ht, xe) => {
      const lt = ht[0];
      lt && ce({
        modelName: lt.modelId,
        maxMode: xe,
        selectedModels: $Qt(ht)
      });
    };
  return vQ("form", {
    onSubmit: Je,
    className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-h8yej3 glass-9f619",
    children: [vQ("div", {
      className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-1yxiud8 glass-yab65l",
      children: [t ? hS(h5I, {
        trailingContent: vQ("div", {
          className: "glass-78zum5 glass-13a6bvl glass-6s0dn4 glass-11twubx glass-8x9d4c",
          children: [hS(Fn, {
            disabled: !Fe || be || !Le,
            onClick: () => {
              Oe();
            },
            size: "md",
            type: "button",
            variant: "secondary",
            children: be ? "Saving\u2026" : "Save"
          }), hS(Cs, {
            content: p ? "A run is already in progress" : Le ? "Save changes before running" : "Run Now",
            openDelay: 200,
            placement: "bottom",
            children: hS("span", {
              children: hS(co, {
                "aria-label": "Run Now",
                disabled: p || Le || be || _e,
                icon: "play",
                onClick: () => {
                  it();
                },
                size: "sm",
                type: "button"
              })
            })
          }), vQ(mn, {
            children: [hS(mn.Trigger, {
              children: hS(co, {
                "aria-label": "More Actions",
                icon: "ellipsis",
                size: "sm",
                type: "button"
              })
            }), vQ(mn.Content, {
              "aria-label": "More Actions",
              children: [vQ(mn.Section, {
                children: [hS(mn.Item, {
                  onSelect: Ke,
                  children: "Duplicate"
                }), hS(mn.Item, {
                  onSelect: () => {
                    rt();
                  },
                  children: "Copy as JSON"
                })]
              }), hS(mn.Section, {
                children: hS(mn.Item, {
                  disabled: o,
                  onSelect: nt,
                  children: hS(Jt, {
                    as: "span",
                    color: "red",
                    children: "Delete"
                  })
                })
              })]
            })]
          })]
        }),
        children: hS(kVt, {
          currentLabel: t.name,
          onRootClick: ht => {
            ht.preventDefault(), a();
          },
          rootLabel: "Scheduled Tasks"
        })
      }) : null, vQ("div", {
        className: "glass-78zum5 glass-dt5ytf glass-ehausa",
        children: [hS(wcf, {
          ariaLabel: "Scheduled task name",
          inputId: "scheduled-task-name-input",
          isPlaceholder: S.trim().length === 0,
          maxLength: DMb,
          onTitleChange: k,
          placeholder: "Untitled",
          title: S
        }), vQ("div", {
          className: "glass-78zum5 glass-euugli glass-6s0dn4 glass-ehausa",
          children: [hS(kcf, {
            ariaLabel: "Toggle scheduled task enabled state",
            enabled: re,
            onEnabledChange: se
          }), hS("span", {
            "aria-hidden": !0,
            className: "glass-akrjlu glass-1vatr1o glass-1bl94mz glass-1qmjd7y"
          }), hS(_5I, {
            onChange: ze,
            value: I
          }), hS(Cs, {
            content: hS(to, {
              title: "Run in"
            }),
            placement: "bottom",
            sameAxisOnly: !0,
            children: hS("span", {
              children: hS(F1, {
                "aria-label": "Scheduled task run target",
                hug: !0,
                onValueChange: ht => {
                  ht !== null && N(ht);
                },
                options: S5I,
                size: "md",
                value: M,
                variant: "text"
              })
            })
          })]
        })]
      }), t ? hS(lC.Root, {
        onValueChange: f,
        size: "lg",
        value: n,
        children: vQ(lC.List, {
          "aria-label": "Scheduled task sections",
          children: [hS(lC.Item, {
            value: "details",
            children: "Settings"
          }), hS(lC.Item, {
            value: "runs",
            children: "Run History"
          })]
        })
      }) : null]
    }), Ue ? hS("div", {
      className: "glass-1yxiud8 glass-yab65l",
      children: hS(Jt, {
        color: "red",
        size: "sm",
        children: Ue
      })
    }) : null, vQ("div", {
      ...{
        0: {
          className: "glass-78zum5 glass-dt5ytf glass-1qqbgdy glass-1yxiud8 glass-yab65l"
        },
        1: {
          className: "glass-dt5ytf glass-1qqbgdy glass-1yxiud8 glass-yab65l glass-1s85apg"
        }
      }[(n !== "details") << 0],
      children: [vQ("div", {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
        children: [hS(Jt, {
          color: "secondary",
          size: "sm",
          weight: "medium",
          children: "Triggers"
        }), vQ("div", {
          className: "glass-78zum5 glass-dt5ytf glass-h8yej3 glass-178xt8z glass-s1s249 glass-so031l glass-e0pwq glass-13fuv20 glass-32b0ac glass-1q0q8m5 glass-19ypqd9 glass-1aeic0j glass-141kqco glass-17fyfba glass-1arpupx glass-1m7fhj7 glass-f1vpex",
          children: [vQ("div", {
            className: "glass-78zum5 glass-6s0dn4 glass-1a02dak glass-pkkfsy glass-phwom3 glass-13ly8rp glass-1jkygx glass-1xlntvz glass-1o7kk3e",
            children: [hS($t, {
              "aria-hidden": !0,
              color: "secondary",
              name: "clock"
            }), hS(Jt, {
              color: "primary",
              size: "md",
              children: "Every"
            }), hS(Omt, {
              ariaLabel: `Repeat frequency: ${h7b(W)}`,
              label: h7b(W),
              children: hS(Omt.RadioGroup, {
                value: W,
                onValueChange: z,
                children: k5I.map(ht => hS(Omt.RadioItem, {
                  closeOnSelect: !0,
                  value: ht.id,
                  children: ht.label
                }, ht.id))
              })
            }), W === "weekly" ? vQ(d7b, {
              children: [hS(Jt, {
                color: "primary",
                size: "md",
                children: "on"
              }), hS(Omt, {
                ariaLabel: `Scheduled weekday: ${tiu.find(ht => ht.value === Y)?.label ?? "Monday"}`,
                label: tiu.find(ht => ht.value === Y)?.label ?? "Monday",
                children: hS(Omt.RadioGroup, {
                  value: Y,
                  onValueChange: Q,
                  children: tiu.map(ht => hS(Omt.RadioItem, {
                    closeOnSelect: !0,
                    value: ht.value,
                    children: ht.label
                  }, ht.value))
                })
              })]
            }) : null, Re ? vQ(d7b, {
              children: [hS(Jt, {
                color: "primary",
                size: "md",
                children: "at"
              }), hS(Omt, {
                ariaLabel: `Scheduled time: ${Ce}`,
                label: Ce,
                children: hS(Omt.RadioGroup, {
                  value: K,
                  onValueChange: G,
                  children: Te.map(ht => hS(Omt.RadioItem, {
                    closeOnSelect: !0,
                    value: ht.value,
                    children: ht.label
                  }, ht.value))
                })
              })]
            }) : null, hS(D5I, {
              onChange: ie,
              value: te
            }), $e !== void 0 ? vQ(Jt, {
              color: "tertiary",
              size: "md",
              children: ["Next run ", niu($e, te)]
            }) : null]
          }), W === "custom" ? vQ("label", {
            className: "glass-78zum5 glass-dt5ytf glass-pkkfsy glass-exx8yu glass-1jkygx glass-usxwy5 glass-1o7kk3e",
            children: [hS(Jt, {
              color: "secondary",
              size: "sm",
              weight: "medium",
              children: "Cron Expression"
            }), hS(ww, {
              "aria-invalid": !AYi(Me),
              onChange: ht => $(ht.currentTarget.value),
              placeholder: "0 9 * * 1-5",
              spellCheck: !1,
              value: Me
            }), hS(Jt, {
              color: "tertiary",
              size: "xs",
              children: "Five fields: minute, hour, day of month, month, day of week. Day of month and month must be *"
            })]
          }) : null]
        })]
      }), vQ("div", {
        className: "glass-78zum5 glass-dt5ytf glass-pkkfsy",
        children: [hS("div", {
          children: hS(Jt, {
            color: "secondary",
            size: "sm",
            weight: "medium",
            children: "Agent Instructions"
          })
        }), hS(l5I, {
          footerStart: hS(iX, {
            displayConfiguration: s,
            hideMultiModelToggle: !0,
            initialAutoMode: De,
            initialMaxMode: le.maxMode,
            initialMultiModelMode: !1,
            initialSelections: pe,
            maxModelCount: 1,
            maxSelectedModelCount: 1,
            models: [...i],
            onAutoModeChange: ht => {
              ht && ce({
                modelName: "default",
                maxMode: !1,
                selectedModels: [{
                  modelId: "default",
                  parameters: []
                }]
              });
            },
            onMaxModeChange: ht => ce(xe => ({
              ...xe,
              maxMode: ht
            })),
            onSelectionChange: ct,
            placement: "bottom-start",
            trigger: ({
              triggerProps: ht,
              selections: xe,
              models: lt,
              isMaxMode: He
            }) => hS(_Cn, {
              appearance: "prompt",
              displayName: d5I({
                presentation: ue,
                selections: xe,
                models: lt,
                maxMode: He
              }),
              size: "sm",
              tooltipTitle: "Select Model",
              triggerProps: ht
            }),
            children: hS(u5I, {
              modelPicker: iX,
              presentation: ue
            })
          }),
          children: hS(c5I, {
            ariaLabel: "Scheduled task instructions",
            maxLength: NMb,
            onChange: T,
            placeholder: "Describe what this scheduled task should do",
            rows: 8,
            value: w
          })
        })]
      }), t === void 0 ? vQ("div", {
        className: "glass-78zum5 glass-13a6bvl glass-ehausa",
        children: [hS(Fn, {
          variant: "ghost",
          onClick: a,
          type: "button",
          children: "Cancel"
        }), hS(Fn, {
          disabled: !Fe || be,
          type: "submit",
          children: be ? "Saving\u2026" : "Create Task"
        })]
      }) : null]
    })]
  });
}
E();
function z5I(t, e) {
  const n = e - bKc,
    i = bKc / yKc,
    r = new Array(yKc).fill(0);
  let s = 0,
    o = 0;
  for (const a of t) for (const l of a.runStats ?? []) {
    if (l.at < n || l.at > e) continue;
    l.outcome === "succeeded" ? s++ : l.outcome === "failed" && o++;
    const c = Math.min(yKc - 1, Math.floor((l.at - n) / i));
    r[c]++;
  }
  return {
    windows: [{
      key: "7d",
      succeeded: s,
      failed: o
    }],
    histogram: r
  };
}
import { jsx as dv, jsxs as YU, Fragment as V5I } from "./react-runtime/react/esm-jsx-runtime-production.js";
var K5I = [{
  id: "daily-brief",
  icon: "bell",
  name: "Daily Brief",
  description: "Summarize urgent messages, assigned issues, and GitHub activity each weekday.",
  prompt: "Summarize urgent Slack messages, assigned Linear issues, and GitHub activity. Highlight what needs attention today.",
  schedule: "0 9 * * 1-5",
  executionMode: "local"
}, {
  id: "track-ongoing-work",
  icon: "list-checks",
  name: "Track Ongoing Work",
  description: "Review active work and summarize progress, blockers, and next actions.",
  prompt: "Review my assigned Linear issues, active GitHub pull requests, and relevant Slack threads. Summarize progress, blockers, and next actions.",
  schedule: "0 10 * * 1-5",
  executionMode: "local"
}, {
  id: "project-status",
  icon: "pulse",
  name: "Project Status",
  description: "Summarize recent project activity, progress, risks, and blockers.",
  prompt: "Summarize recent code changes, GitHub activity, Linear updates, and relevant Slack or Notion context for this project. Highlight progress, risks, and blockers.",
  schedule: "0 16 * * 5",
  executionMode: "local"
}, {
  id: "keep-main-fresh",
  icon: "git-branch",
  name: "Fetch Main",
  description: "Fetches the latest origin/main and reports whether the current branch is behind.",
  prompt: "Fetch the latest origin/main without changing the checked-out branch or working tree. Report the previous and fetched origin/main commits, whether the current branch is behind or diverged, and any fetch errors. Never merge, rebase, reset, stash, switch branches, install dependencies, or modify files.",
  schedule: "0 9 * * *",
  executionMode: "local"
}];
function p7b(t, e) {
  return {
    scheduleMode: e,
    executionMode: t.executionMode,
    enabled: t.enabled
  };
}
function Y5I(t) {
  const e = KQe(2);
  let n;
  e[0] !== t.tasks ? (n = () => t.tasks, e[0] = t.tasks, e[1] = n) : n = e[1];
  const i = n;
  return Lp(t.onDidChangeTasks, i);
}
var m7b = 1440 * 60 * 1e3;
function X5I(t) {
  switch (t) {
    case "completed":
      return "success";
    case "failed":
    case "interrupted":
      return "danger";
    case "claimed":
    case "starting":
    case "running":
    case "needs_attention":
      return "warn";
    case "canceled":
    case "skipped":
      return "neutral";
  }
}
function f7b(t) {
  return t === "completed" ? "Succeeded" : P5I(t);
}
function riu(t) {
  return t.status === "skipped" ? t.scheduledFor : t.claimedAt;
}
function Q5I(t, e) {
  if (t.startedAt === void 0) return "\u2014";
  const n = t.completedAt ?? (gZi(t) ? e : t.startedAt),
    i = Math.max(0, Math.floor((n - t.startedAt) / 1e3));
  if (i < 60) return gZi(t) ? "<1m" : `${i}s`;
  const r = Math.floor(i / 60);
  if (r < 60) return `${r}m`;
  const s = Math.floor(r / 60),
    o = r % 60;
  return o === 0 ? `${s}h` : `${s}h ${o}m`;
}
function Z5I(t) {
  const e = KQe(10),
    {
      run: n,
      task: i
    } = t,
    r = n.trigger === "schedule" ? "clock" : "play";
  let s;
  e[0] !== r ? (s = dv($t, {
    "aria-hidden": !0,
    color: "secondary",
    name: r,
    size: "sm"
  }), e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== n.trigger || e[3] !== i ? (o = n.trigger === "schedule" ? `Scheduled \xB7 ${MMb(i.schedule)}` : "Manual run", e[2] = n.trigger, e[3] = i, e[4] = o) : o = e[4];
  let a;
  e[5] !== o ? (a = dv(Jt, {
    color: "secondary",
    size: "sm",
    truncate: !0,
    children: o
  }), e[5] = o, e[6] = a) : a = e[6];
  let l;
  return e[7] !== s || e[8] !== a ? (l = YU("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-pkkfsy glass-euugli",
    children: [s, a]
  }), e[7] = s, e[8] = a, e[9] = l) : l = e[9], l;
}
function J5I(t) {
  const e = KQe(13),
    {
      run: n
    } = t;
  let i;
  e[0] !== n ? (i = M5I(n), e[0] = n, e[1] = i) : i = e[1];
  const r = i;
  let s;
  e[2] !== r || e[3] !== n.status ? (s = r ?? f7b(n.status), e[2] = r, e[3] = n.status, e[4] = s) : s = e[4];
  let o;
  e[5] !== n.status ? (o = X5I(n.status), e[5] = n.status, e[6] = o) : o = e[6];
  let a;
  e[7] !== n.status ? (a = f7b(n.status), e[7] = n.status, e[8] = a) : a = e[8];
  let l;
  return e[9] !== s || e[10] !== o || e[11] !== a ? (l = dv(EB, {
    pill: !0,
    title: s,
    variant: o,
    children: a
  }), e[9] = s, e[10] = o, e[11] = a, e[12] = l) : l = e[12], l;
}