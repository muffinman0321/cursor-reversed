function U1v(e) {
  const t = B1v(23),
    {
      open: n,
      isConfirming: i,
      onCancel: r,
      onConfirm: s,
      title: o,
      confirmLabel: a
    } = e,
    c = i === void 0 ? !1 : i,
    l = o === void 0 ? "Confirm Plugin Removal" : o,
    u = a === void 0 ? "Remove and continue" : a,
    p = U6()?.parentElement ?? null;
  let g;
  t[0] !== c || t[1] !== r ? (g = A => {
    c || A || r();
  }, t[0] = c, t[1] = r, t[2] = g) : g = t[2];
  let f;
  t[3] !== l ? (f = b6i(Ql.Header, {
    title: l,
    description: "The plugins you're removing from the marketplace will no longer be available to users and Cloud Agents that rely on them."
  }), t[3] = l, t[4] = f) : f = t[4];
  let v;
  t[5] !== c || t[6] !== r ? (v = b6i(Sr, {
    variant: "text",
    size: "lg",
    onClick: r,
    disabled: c,
    children: "Cancel"
  }), t[5] = c, t[6] = r, t[7] = v) : v = t[7];
  const b = c ? "Working..." : u;
  let y;
  t[8] !== c || t[9] !== s || t[10] !== b ? (y = b6i(Sr, {
    variant: "outline",
    size: "lg",
    onClick: s,
    disabled: c,
    children: b
  }), t[8] = c, t[9] = s, t[10] = b, t[11] = y) : y = t[11];
  let w;
  t[12] !== v || t[13] !== y ? (w = rSu(Ql.Footer, {
    children: [v, y]
  }), t[12] = v, t[13] = y, t[14] = w) : w = t[14];
  let E;
  t[15] !== n || t[16] !== g || t[17] !== f || t[18] !== w ? (E = rSu(Ql, {
    open: n,
    onOpenChange: g,
    size: "md",
    "aria-label": "MCP impact confirmation",
    modal: !0,
    children: [f, w]
  }), t[15] = n, t[16] = g, t[17] = f, t[18] = w, t[19] = E) : E = t[19];
  let x;
  return t[20] !== p || t[21] !== E ? (x = b6i(i8, {
    root: p,
    children: E
  }), t[20] = p, t[21] = E, t[22] = x) : x = t[22], x;
}
var $1v = W({
  "McpImpactConfirmDialog.js"() {
    "use strict";

    I(), $6(), kX(), pw();
  }
});
import { c as H1v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as MRn } from "./react-runtime/react/esm-index-production.js";
function W1v(e) {
  const t = H1v(15),
    [n, i] = MRn(null),
    [r, s] = MRn(null);
  let o;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (o = {}, t[0] = o) : o = t[0];
  const [a, c] = MRn(o),
    [l, u] = MRn(null),
    [h, p] = MRn(!1);
  let g;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (g = x => {
    const A = v6i(x);
    A !== void 0 && (s(A), c(zyu(A, x.teamMarketplaceConfiguredVariables)), u(null), i(x));
  }, t[1] = g) : g = t[1];
  const f = g;
  let v;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (v = () => {
    i(null), s(null), c({}), u(null);
  }, t[2] = v) : v = t[2];
  const b = v;
  let y;
  t[3] !== n || t[4] !== e || t[5] !== r || t[6] !== a ? (y = async () => {
    if (r === null || n === null) return;
    u(null);
    let x;
    if (Object.keys(a).length === 0) x = {};else {
      const A = Kyu({
        schema: r,
        values: a
      });
      if (!A.success) {
        u(A.error);
        return;
      }
      x = A.data ?? {};
    }
    p(!0);
    try {
      await e(n, x), b();
    } catch (A) {
      const M = A,
        D = M instanceof Error ? M.message : void 0;
      u(D ?? "Failed to save plugin variables. Please try again.");
    }
    p(!1);
  }, t[3] = n, t[4] = e, t[5] = r, t[6] = a, t[7] = y) : y = t[7];
  const w = y;
  let E;
  return t[8] !== l || t[9] !== n || t[10] !== h || t[11] !== w || t[12] !== r || t[13] !== a ? (E = {
    configuringPlugin: n,
    variableSchema: r,
    variableValues: a,
    setVariableValues: c,
    configureError: l,
    isSavingVariables: h,
    startConfigure: f,
    cancelConfigure: b,
    saveConfigure: w
  }, t[8] = l, t[9] = n, t[10] = h, t[11] = w, t[12] = r, t[13] = a, t[14] = E) : E = t[14], E;
}
var G1v = W({
  "useInlineConfigureForm.js"() {
    "use strict";

    I(), s4s();
  }
});
import { c as j1v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as KSt, useRef as V1v } from "./react-runtime/react/esm-index-production.js";
function q1v(e, t, n) {
  const i = j1v(24),
    [r, s] = KSt(null),
    [o, a] = KSt(null),
    [c, l] = KSt(!1),
    [u, h] = KSt(""),
    [p, g] = KSt(!1),
    [f, v] = KSt(null),
    [b, y] = KSt(!1),
    w = V1v(0);
  let E;
  i[0] !== e || i[1] !== n ? (E = j => {
    if (e === void 0) return;
    const q = w.current = w.current + 1;
    s(j), a(null), l(!1), h(""), v(null), g(!0), new Promise(z => z(e(j))).then(z => {
      if (w.current !== q) return;
      const Y = z1v(z);
      Y !== null && (a(Y), l(!0)), h(K1v(z));
    }).catch(z => {
      w.current === q && v(n(z));
    }).finally(() => {
      w.current === q && g(!1);
    });
  }, i[0] = e, i[1] = n, i[2] = E) : E = i[2];
  const x = E;
  let A;
  i[3] === Symbol.for("react.memo_cache_sentinel") ? (A = () => {
    w.current = w.current + 1, s(null), a(null), l(!1), h(""), v(null), g(!1);
  }, i[3] = A) : A = i[3];
  const M = A;
  let D;
  i[4] !== r || i[5] !== t || i[6] !== n ? (D = async j => {
    r === null || t === void 0 || (v(null), y(!0), await new Promise(q => q(t(r, j))).then(() => M()).catch(q => v(n(q))).finally(() => y(!1)));
  }, i[4] = r, i[5] = t, i[6] = n, i[7] = D) : D = i[7];
  const L = D;
  let O;
  i[8] !== L ? (O = async j => {
    await L(X6s(j));
  }, i[8] = L, i[9] = O) : O = i[9];
  const F = O;
  let H;
  i[10] !== u || i[11] !== L ? (H = async () => {
    try {
      JSON.parse(u);
    } catch (j) {
      const q = j;
      v(`Invalid JSON: ${q instanceof Error ? q.message : String(q)}`);
      return;
    }
    await L(u);
  }, i[10] = u, i[11] = L, i[12] = H) : H = i[12];
  const B = H;
  let G;
  return i[13] !== u || i[14] !== r || i[15] !== p || i[16] !== b || i[17] !== c || i[18] !== f || i[19] !== B || i[20] !== F || i[21] !== x || i[22] !== o ? (G = {
    editingPlugin: r,
    isLoadingConfig: p,
    mcpConfigError: f,
    isSavingMcpConfig: b,
    structuredValue: o,
    isStructured: c,
    configJson: u,
    setConfigJson: h,
    startEditMcpConfig: x,
    cancelEditMcpConfig: M,
    saveStructuredMcpConfig: F,
    saveMcpConfigJson: B
  }, i[13] = u, i[14] = r, i[15] = p, i[16] = b, i[17] = c, i[18] = f, i[19] = B, i[20] = F, i[21] = x, i[22] = o, i[23] = G) : G = i[23], G;
}
function z1v(e) {
  try {
    const t = V6s(e);
    return sSu(X6s(t)) === sSu(e) ? t : null;
  } catch {
    return null;
  }
}
function sSu(e) {
  return JSON.stringify(JSON.parse(e), (t, n) => typeof n == "object" && n !== null && !Array.isArray(n) ? Object.fromEntries(Object.entries(n).sort(([i], [r]) => i < r ? -1 : 1)) : n);
}
function K1v(e) {
  try {
    return JSON.stringify(JSON.parse(e), null, 2);
  } catch {
    return e;
  }
}
var Y1v = W({
  "useInlineMcpConfigForm.js"() {
    "use strict";

    I(), Z6s(), Y6s();
  }
});
import { c as X1v } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as k$t } from "./react-runtime/react/esm-index-production.js";
function Z1v(e) {
  const t = X1v(51);
  let n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = {}, t[0] = n) : n = t[0];
  const [i, r] = k$t(n),
    [s, o] = k$t(!1);
  let a;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = new Set(), t[1] = a) : a = t[1];
  const [c, l] = k$t(a);
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = [], t[2] = u) : u = t[2];
  const [h, p] = k$t(u);
  let g;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (g = [], t[3] = g) : g = t[3];
  const [f, v] = k$t(g);
  let b;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (b = [], t[4] = b) : b = t[4];
  const [y, w] = k$t(b);
  let E;
  if (t[5] !== e) {
    E = {};
    for (const qe of e ?? []) E[qe.id] = qe.teamMarketplaceInstallMode ?? "available";
    t[5] = e, t[6] = E;
  } else E = t[6];
  const x = E;
  let A;
  t[7] !== x || t[8] !== i ? (A = qe => i[qe] ?? x[qe] ?? "available", t[7] = x, t[8] = i, t[9] = A) : A = t[9];
  const M = A;
  let D;
  t[10] !== x ? (D = (qe, je) => {
    const it = x[qe] ?? "available";
    r(Ge => {
      const Xe = {
        ...Ge
      };
      return je === it ? delete Xe[qe] : Xe[qe] = je, Xe;
    });
  }, t[10] = x, t[11] = D) : D = t[11];
  const L = D;
  let O;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (O = qe => {
    l(je => {
      const it = new Set(je);
      return it.has(qe) ? it.delete(qe) : it.add(qe), it;
    });
  }, t[12] = O) : O = t[12];
  const F = O;
  let H;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (H = qe => {
    qe.length !== 0 && p(je => [...je, ...qe]);
  }, t[13] = H) : H = t[13];
  const B = H;
  let G;
  t[14] === Symbol.for("react.memo_cache_sentinel") ? (G = (qe, je) => {
    qe.length !== 0 && v(it => [...it, {
      entries: qe,
      result: je
    }]);
  }, t[14] = G) : G = t[14];
  const j = G;
  let q;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (q = qe => {
    p(je => je.filter(it => it.id !== qe));
  }, t[15] = q) : q = t[15];
  const z = q;
  let Y;
  t[16] === Symbol.for("react.memo_cache_sentinel") ? (Y = (qe, je) => {
    v(it => it.map((Ge, Xe) => Xe === qe ? {
      ...Ge,
      entries: Ge.entries.filter(Be => Be.name !== je)
    } : Ge).filter(oTv));
  }, t[16] = Y) : Y = t[16];
  const Z = Y,
    X = sTv;
  let K;
  t[17] === Symbol.for("react.memo_cache_sentinel") ? (K = qe => {
    const je = X();
    return w(it => [...it, {
      id: je,
      input: qe
    }]), je;
  }, t[17] = K) : K = t[17];
  const Q = K;
  let te;
  t[18] === Symbol.for("react.memo_cache_sentinel") ? (te = qe => {
    w(je => je.filter(it => it.id !== qe));
  }, t[18] = te) : te = t[18];
  const ee = te;
  let ne;
  t[19] === Symbol.for("react.memo_cache_sentinel") ? (ne = () => {
    l(new Set());
  }, t[19] = ne) : ne = t[19];
  const oe = ne,
    le = Object.entries(i).some(qe => {
      const [je, it] = qe;
      return it !== (x[je] ?? "available");
    }) || c.size > 0 || h.length > 0 || f.length > 0 || y.length > 0,
    ue = h.length > 0 || f.length > 0 || y.length > 0,
    de = (e?.length ?? 0) + h.length + f.reduce(rTv, 0) + y.length - c.size;
  let pe;
  t[20] !== e || t[21] !== h || t[22] !== f ? (pe = new Set([...(e ?? []).map(iTv), ...h.map(nTv), ...f.flatMap(tTv)]), t[20] = e, t[21] = h, t[22] = f, t[23] = pe) : pe = t[23];
  const fe = pe;
  let me;
  if (t[24] !== e || t[25] !== y || t[26] !== f) {
    me = [];
    for (const qe of e ?? []) {
      me.push(qe.name);
      for (const je of qe.mcpServers) me.push(je.name);
    }
    for (const qe of f) for (const je of qe.entries) me.push(je.name);
    for (const qe of y) me.push(qe.input.name);
    t[24] = e, t[25] = y, t[26] = f, t[27] = me;
  } else me = t[27];
  const Ce = me;
  let ye;
  t[28] !== x || t[29] !== h || t[30] !== y || t[31] !== f || t[32] !== i || t[33] !== c ? (ye = () => {
    const qe = {
      ...x,
      ...i
    };
    return {
      pluginPolicies: Object.entries(qe).filter(je => {
        const [it] = je;
        return !c.has(it);
      }).map(eTv),
      addedGlobalPlugins: h.filter(je => !c.has(je.id)),
      addedParsedBatches: f.map(J1v),
      addedMcpServers: y.map(Q1v),
      removedPluginIds: Array.from(c)
    };
  }, t[28] = x, t[29] = h, t[30] = y, t[31] = f, t[32] = i, t[33] = c, t[34] = ye) : ye = t[34];
  const ke = ye;
  let Re;
  t[35] === Symbol.for("react.memo_cache_sentinel") ? (Re = () => {
    r({}), l(new Set()), p([]), v([]), w([]), o(!1);
  }, t[35] = Re) : Re = t[35];
  const Ne = Re;
  let Ke;
  return t[36] !== ke || t[37] !== Ce || t[38] !== fe || t[39] !== M || t[40] !== le || t[41] !== ue || t[42] !== s || t[43] !== de || t[44] !== L || t[45] !== h || t[46] !== y || t[47] !== f || t[48] !== i || t[49] !== c ? (Ke = {
    stagedPluginStatuses: i,
    stagedRemovals: c,
    stagedGlobalAdditions: h,
    stagedParsedAdditions: f,
    stagedMcpAdditions: y,
    isEditMode: s,
    setIsEditMode: o,
    hasPluginStatusChanges: le,
    hasStagedAdditions: ue,
    pluginCount: de,
    getPluginStatus: M,
    existingPluginIds: fe,
    existingMcpServerNames: Ce,
    setPluginStatus: L,
    toggleStagedRemoval: F,
    addGlobal: B,
    addParsed: j,
    addMcp: Q,
    removeStagedGlobal: z,
    removeStagedParsed: Z,
    removeStagedMcp: ee,
    clearStagedRemovals: oe,
    buildSavePayload: ke,
    resetAfterSave: Ne
  }, t[36] = ke, t[37] = Ce, t[38] = fe, t[39] = M, t[40] = le, t[41] = ue, t[42] = s, t[43] = de, t[44] = L, t[45] = h, t[46] = y, t[47] = f, t[48] = i, t[49] = c, t[50] = Ke) : Ke = t[50], Ke;
}
function Q1v(e) {
  return e.input;
}
function J1v(e) {
  return {
    entries: e.entries,
    parseResult: e.result
  };
}
function eTv(e) {
  const [t, n] = e;
  return {
    pluginId: t,
    installMode: n
  };
}
function tTv(e) {
  return e.entries.map(t => `${e.result.marketplaceName}/${t.name}`);
}
function nTv(e) {
  return e.id;
}
function iTv(e) {
  return e.id;
}
function rTv(e, t) {
  return e + t.entries.length;
}
function sTv() {
  return typeof globalThis.crypto?.randomUUID == "function" ? globalThis.crypto.randomUUID() : `mcp-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}
function oTv(e) {
  return e.entries.length > 0;
}
var aTv = W({
  "useTeamMarketplaceStaging.js"() {
    "use strict";

    I();
  }
});
import { jsxs as YSt, jsx as roe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useCallback as XSt, useMemo as d4s, useState as ZSt, useRef as oSu, useEffect as aSu } from "./react-runtime/react/esm-index-production.js";
function cTv(e) {
  return e instanceof Error && e.message.trim().length > 0 ? e.message : "Failed to save changes.";
}
function lTv({
  marketplace: e,
  teamName: t,
  plugins: n,
  isLoadingPlugins: i,
  availableGlobalPlugins: r,
  isLoadingGlobalPlugins: s,
  directoryGroups: o,
  organizationGroups: a,
  onSave: c,
  formatSaveError: l,
  onSavePluginVariables: u,
  onLoadPluginMcpConfig: h,
  onSavePluginMcpConfig: p,
  onReindex: g,
  onDeleteMarketplace: f,
  onPreviewPolicyMcpImpact: v,
  onPreviewRemoveMarketplaceMcpImpact: b,
  onParseGitHubUrl: y,
  onClose: w,
  addPluginOpen: E,
  onAddPluginOpenChange: x,
  enableTeamMarketplaceMcps: A = !1,
  renderMcpServerForm: M,
  enableAccessGrants: D = !1,
  enablePublishUserSkills: L = !1,
  allowUserPublishCallout: O,
  originDistribution: F,
  originDistributionServerEnabled: H
}) {
  const B = Z1v(n),
    G = W1v(u),
    j = XSt(Qe => l?.(Qe) ?? cTv(Qe), [l]),
    q = q1v(h, p, j),
    z = d4s(() => {
      const Qe = A1v(e);
      return H === void 0 ? Qe : {
        ...Qe,
        originDistributionEnabled: H
      };
    }, [e, H]),
    [Y, Z] = ZSt(z),
    X = oSu(Y);
  X.current = Y;
  const K = oSu(z),
    [Q, te] = ZSt(() => ({
      organizationGroupIds: z.organizationGroupIds,
      scimSelection: {
        mode: z.mode,
        selectedIds: z.selectedIds
      }
    })),
    ee = d4s(() => ({
      enableAccessGrants: D
    }), [D]);
  aSu(() => {
    const Qe = K.current;
    K.current = z;
    const lt = X.current,
      xe = o4s(lt, Qe, ee),
      rt = tSu(lt, z, ee),
      Ue = tSu(lt, Qe, ee),
      mt = D1v(xe),
      at = Ue && (a4s(lt, Qe) || c4s(lt, Qe) || mt),
      Je = Ue && (c4s(lt, Qe) || mt);
    rt || Z(z), te(ht => ({
      organizationGroupIds: Je ? ht.organizationGroupIds : z.organizationGroupIds,
      scimSelection: at ? ht.scimSelection : {
        mode: z.mode,
        selectedIds: z.selectedIds
      }
    }));
  }, [z, ee]);
  const ne = e.displayName || e.name,
    [oe, ce] = ZSt(ne);
  aSu(() => {
    B.isEditMode || ce(ne);
  }, [ne, B.isEditMode]);
  const le = oe.trim(),
    ue = le.length > 0 && le !== ne,
    de = B.isEditMode && le.length === 0 ? "Marketplace name cannot be empty." : null,
    pe = d4s(() => o4s(Y, z, ee), [Y, z, ee]),
    fe = pe.directoryGroupIds !== void 0 || pe.autoReindex !== void 0 || pe.allowUserPublish !== void 0 || pe.originDistributionEnabled !== void 0 || pe.accessGrants !== void 0 || pe.syncAccessGrants !== void 0,
    me = B.hasPluginStatusChanges || fe || ue,
    [Ce, ye] = ZSt(!1),
    [ke, Re] = ZSt(null),
    [Ne, Ke] = ZSt(null),
    [qe, je] = ZSt(null),
    it = XSt(async Qe => {
      ye(!0), Re(null);
      try {
        await c(Qe), Qe.marketplace?.displayName !== void 0 && ce(Qe.marketplace.displayName), B.hasPluginStatusChanges ? B.resetAfterSave() : B.setIsEditMode(!1);
      } catch (lt) {
        Re(j(lt));
      } finally {
        ye(!1);
      }
    }, [c, B, j]),
    Ge = XSt(async () => {
      if (!me || de !== null || Ce || Ne !== null) return;
      const Qe = {};
      ue && (Qe.marketplace = {
        displayName: le
      }), B.hasPluginStatusChanges && (Qe.pluginPolicies = B.buildSavePayload()), fe && (Qe.access = pe);
      const lt = Qe.pluginPolicies?.removedPluginIds ?? [];
      if (v !== void 0 && Qe.pluginPolicies !== void 0 && lt.length > 0) {
        ye(!0), Re(null);
        try {
          const xe = [...Qe.pluginPolicies.pluginPolicies, ...Qe.pluginPolicies.addedGlobalPlugins.map(Ue => ({
              pluginId: Ue.id,
              installMode: "available"
            }))],
            rt = await v(xe);
          if (rt.length > 0) {
            je(rt), Ke(Qe);
            return;
          }
        } catch (xe) {
          Re(j(xe));
          return;
        } finally {
          ye(!1);
        }
      }
      await it(Qe);
    }, [me, de, ue, le, fe, pe, B, v, it, Ce, Ne, j]),
    Xe = XSt(async () => {
      if (Ne === null) return;
      const Qe = Ne;
      je(null), Ke(null), await it(Qe);
    }, [Ne, it]),
    Be = XSt(() => {
      Ce || (je(null), Ke(null));
    }, [Ce]),
    dt = XSt((Qe, lt) => {
      const xe = B.getPluginStatus(Qe);
      if (B.setPluginStatus(Qe, lt), lt === xe || lt !== "default" && lt !== "required") return;
      const rt = n?.find(Ue => Ue.id === Qe);
      rt !== void 0 && G.startConfigure(rt);
    }, [B, n, G]),
    et = XSt(() => {
      if (!B.isEditMode) {
        ce(ne), Re(null), B.setIsEditMode(!0);
        return;
      }
      (B.stagedRemovals.size > 0 || ue) && !window.confirm("Discard changes?") || (B.clearStagedRemovals(), ce(ne), B.setIsEditMode(!1));
    }, [B, ne, ue]);
  return YSt("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1p5oq8j ui-8e5d8q ui-wxc41k ui-d3ty66 ui-ou54vl ui-euugli",
    children: [YSt("div", {
      className: "ui-78zum5 ui-1qughib ui-1cy8zhl ui-167g77z",
      children: [YSt("div", {
        className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-euugli ui-1iyjqo2",
        children: [roe("div", {
          className: "ui-78zum5 ui-6s0dn4 ui-17d4w8g ui-euugli",
          children: B.isEditMode ? roe(m_, {
            size: "lg",
            disabled: Ce,
            className: "ui-h8yej3",
            children: roe(m_.Input, {
              "aria-label": "Marketplace name",
              value: oe,
              onChange: Qe => {
                ce(Qe.target.value), Re(null);
              },
              onKeyDown: Qe => {
                Qe.key === "Enter" ? (Qe.preventDefault(), Ge()) : Qe.key === "Escape" && et();
              },
              autoFocus: !0,
              style: lSu
            })
          }) : roe("h2", {
            className: "ui-osj86m ui-o5v014 ui-13ebx5f ui-1wd3ewq ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-1mzt3pk",
            children: ne
          })
        }), YSt("span", {
          className: "ui-11wthnw ui-20ajya ui-1ja60sm ui-19aaqeu",
          children: [B.pluginCount, " ", B.pluginCount === 1 ? "plugin" : "plugins"]
        })]
      }), YSt("div", {
        className: "ui-78zum5 ui-6s0dn4 ui-167g77z",
        children: [roe(Sr, {
          variant: "ghost",
          size: "lg",
          onClick: et,
          children: B.isEditMode ? "Cancel" : "Edit"
        }), roe(t1v, {
          addPluginOpen: E,
          onAddPluginOpenChange: x,
          enableTeamMarketplaceMcps: A,
          isEditMode: B.isEditMode,
          availableGlobalPlugins: r,
          isLoadingGlobalPlugins: s,
          existingPluginIds: B.existingPluginIds,
          existingMcpServerNames: B.existingMcpServerNames,
          onParseGitHubUrl: y,
          onConfirmGlobal: B.addGlobal,
          onConfirmParsed: B.addParsed,
          onAddMcp: B.addMcp,
          renderMcpServerForm: M
        })]
      })]
    }), roe(y1v, {
      plugins: n,
      isLoadingPlugins: i,
      isEditMode: B.isEditMode,
      stagedRemovals: B.stagedRemovals,
      stagedGlobalAdditions: B.stagedGlobalAdditions,
      stagedParsedAdditions: B.stagedParsedAdditions,
      stagedMcpAdditions: B.stagedMcpAdditions,
      hasStagedAdditions: B.hasStagedAdditions,
      getPluginStatus: B.getPluginStatus,
      onStatusChange: dt,
      onToggleRemoval: B.toggleStagedRemoval,
      onRemoveStagedGlobal: B.removeStagedGlobal,
      onRemoveStagedParsed: B.removeStagedParsed,
      onRemoveStagedMcp: B.removeStagedMcp,
      configuringPluginId: G.configuringPlugin?.id ?? null,
      variableSchema: G.variableSchema,
      variableValues: G.variableValues,
      onVariableValuesChange: G.setVariableValues,
      configureError: G.configureError,
      isSavingVariables: G.isSavingVariables,
      onStartConfigure: G.startConfigure,
      onCancelConfigure: G.cancelConfigure,
      onSaveConfigure: () => void G.saveConfigure(),
      editingMcpConfigPluginId: q.editingPlugin?.id ?? null,
      mcpConfigStructuredValue: q.structuredValue,
      isMcpConfigStructured: q.isStructured,
      mcpConfigJson: q.configJson,
      onMcpConfigJsonChange: q.setConfigJson,
      isLoadingMcpConfig: q.isLoadingConfig,
      mcpConfigError: q.mcpConfigError,
      isSavingMcpConfig: q.isSavingMcpConfig,
      mcpConfigExistingNames: B.existingMcpServerNames,
      onStartEditMcpConfig: A && h !== void 0 && p !== void 0 ? q.startEditMcpConfig : void 0,
      onCancelEditMcpConfig: q.cancelEditMcpConfig,
      onSaveMcpConfigStructured: Qe => void q.saveStructuredMcpConfig(Qe),
      onSaveMcpConfigJson: () => void q.saveMcpConfigJson(),
      renderMcpServerForm: M
    }), roe(N1v, {
      teamName: t,
      directoryGroups: o,
      organizationGroups: a,
      enableAccessGrants: D,
      value: Y,
      savedOrganizationGroupIds: Q.organizationGroupIds,
      savedScimSelection: Q.scimSelection,
      onChange: Z,
      onReindex: g,
      repositoryUrl: e.gitUrl,
      onDeleteMarketplace: async () => {
        await f(), w();
      },
      onPreviewMcpImpact: b,
      disabled: Ce,
      hasGitUrl: !!e.gitUrl,
      showAllowUserPublish: L && ebu(e),
      allowUserPublishCallout: O,
      supportsOriginDistribution: nSu(e.gitUrl),
      originDistribution: F
    }), ke && roe("p", {
      ...Pn(b$t),
      children: ke
    }), de && roe("p", {
      ...Pn(b$t),
      children: de
    }), YSt(Ql.Footer, {
      rootStyle: cSu.footerFlush,
      children: [roe(Sr, {
        variant: "ghost",
        size: "lg",
        onClick: w,
        children: "Cancel"
      }), roe(Sr, {
        variant: "primary",
        tone: "monochrome",
        size: "lg",
        onClick: () => void Ge(),
        disabled: !me || Ce || de !== null || Ne !== null,
        children: Ce ? YSt("span", {
          ...Pn(bRn),
          children: [roe(NJe, {
            size: 12
          }), "Saving..."]
        }) : "Save"
      })]
    }), roe(U1v, {
      open: qe !== null,
      isConfirming: Ce,
      onCancel: Be,
      onConfirm: () => void Xe(),
      title: "Confirm Plugin Removal",
      confirmLabel: "Remove and save"
    })]
  });
}
var cSu,
  lSu,
  uTv = W({
    "ManageTeamMarketplaceModalContent.js"() {
      "use strict";

      I(), Ac(), u6i(), i1v(), E1v(), iSu(), $1v(), LJe(), fRn(), G1v(), Y1v(), aTv(), Sde(), pw(), kX(), cSu = {
        footerFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          $$css: !0
        }
      }, lSu = {
        fontSize: "18px",
        lineHeight: 1,
        fontWeight: "var(--cursor-font-weight-semibold, 590)"
      };
    }
  });
import { c as dTv } from "./react-runtime/react/esm-compiler-runtime-production.js";
function hTv(e, t, n, i) {
  const r = dTv(56),
    s = i?.onAfterDelete;
  let o;
  r[0] !== e || r[1] !== t.id || r[2] !== t.name || r[3] !== t.teamId ? (o = async j => {
    const [q, z] = await Promise.all([Promise.all(j.addedParsedBatches.map(Z => e.registerMarketplaceAndPlugins({
        marketplaceName: t.name,
        teamId: t.teamId,
        repositoryUrl: Z.parseResult.repositoryUrl,
        commitSha: Z.parseResult.commitSha,
        entries: Z.entries
      }))), Promise.all(j.addedMcpServers.map(Z => e.createPlugin(K0v(Z, t.id, t.teamId))))]),
      Y = [...q.flatMap(vTv), ...z.map(fTv)];
    await e.setPluginPolicies({
      marketplaceId: t.id,
      teamId: t.teamId,
      policies: [...j.pluginPolicies, ...j.addedGlobalPlugins.map(gTv), ...Y.map(mTv)]
    });
  }, r[0] = e, r[1] = t.id, r[2] = t.name, r[3] = t.teamId, r[4] = o) : o = r[4];
  const a = o;
  let c;
  r[5] !== e || r[6] !== t.directoryGroupIds || r[7] !== t.id || r[8] !== t.teamId || r[9] !== a ? (c = async j => {
    const q = j.marketplace?.displayName;
    j.pluginPolicies !== void 0 && (await a(j.pluginPolicies)), (j.access?.directoryGroupIds !== void 0 || j.access?.accessGrants !== void 0 || j.access?.syncAccessGrants === !0) && (await e.updateTeamMarketplaceConfig({
      marketplaceId: t.id,
      teamId: t.teamId,
      directoryGroupIds: j.access?.directoryGroupIds ?? (t.directoryGroupIds ?? []).map(pTv),
      accessGrants: j.access?.accessGrants,
      syncAccessGrants: j.access?.syncAccessGrants
    })), (q !== void 0 || j.access?.autoReindex !== void 0 || j.access?.allowUserPublish !== void 0) && (await e.updateMarketplace({
      marketplaceId: t.id,
      teamId: t.teamId,
      displayName: q,
      autoReindex: j.access?.autoReindex,
      allowUserPublish: j.access?.allowUserPublish
    })), j.access?.originDistributionEnabled !== void 0 && e.setMarketplaceOriginDistribution !== void 0 && (await e.setMarketplaceOriginDistribution({
      marketplaceId: t.id,
      teamId: t.teamId,
      enabled: j.access.originDistributionEnabled
    }));
  }, r[5] = e, r[6] = t.directoryGroupIds, r[7] = t.id, r[8] = t.teamId, r[9] = a, r[10] = c) : c = r[10];
  const l = c;
  let u;
  r[11] !== e || r[12] !== t.id || r[13] !== t.teamId ? (u = async (j, q) => {
    await e.setPluginPolicyVariables({
      marketplaceId: t.id,
      teamId: t.teamId,
      pluginId: j.id,
      variables: q
    });
  }, r[11] = e, r[12] = t.id, r[13] = t.teamId, r[14] = u) : u = r[14];
  const h = u,
    p = e.getPluginMcpConfig,
    g = e.updatePluginMcpConfig,
    f = t.teamId;
  let v;
  r[15] !== p ? (v = p === void 0 ? void 0 : async j => (await p(j.id)).configJson, r[15] = p, r[16] = v) : v = r[16];
  const b = v;
  let y;
  r[17] !== f || r[18] !== g ? (y = g === void 0 ? void 0 : async (j, q) => {
    await g({
      pluginId: j.id,
      teamId: f,
      mcpConfigJson: q
    });
  }, r[17] = f, r[18] = g, r[19] = y) : y = r[19];
  const w = y;
  let E;
  r[20] !== e || r[21] !== t.gitUrl || r[22] !== t.id || r[23] !== t.teamId ? (E = async () => {
    await e.reindex({
      marketplaceId: t.id,
      teamId: t.teamId,
      hasGitUrl: !!t.gitUrl
    });
  }, r[20] = e, r[21] = t.gitUrl, r[22] = t.id, r[23] = t.teamId, r[24] = E) : E = r[24];
  const x = E;
  let A;
  r[25] !== e || r[26] !== t.id || r[27] !== t.teamId || r[28] !== s ? (A = async () => {
    await e.removeMarketplace({
      marketplaceId: t.id,
      teamId: t.teamId
    }), s?.();
  }, r[25] = e, r[26] = t.id, r[27] = t.teamId, r[28] = s, r[29] = A) : A = r[29];
  const M = A;
  let D;
  r[30] !== e ? (D = e.parseGitHubRepoForPlugins.bind(e), r[30] = e, r[31] = D) : D = r[31];
  const L = D;
  let O;
  r[32] !== e || r[33] !== t.id || r[34] !== t.teamId ? (O = j => e.previewMcpImpact({
    kind: "setPolicies",
    marketplaceId: t.id,
    teamId: t.teamId,
    policies: j
  }), r[32] = e, r[33] = t.id, r[34] = t.teamId, r[35] = O) : O = r[35];
  const F = O;
  let H;
  r[36] !== e || r[37] !== t.id || r[38] !== t.teamId ? (H = () => e.previewMcpImpact({
    kind: "removeMarketplace",
    marketplaceId: t.id,
    teamId: t.teamId
  }), r[36] = e, r[37] = t.id, r[38] = t.teamId, r[39] = H) : H = r[39];
  const B = H;
  let G;
  return r[40] !== n.availableGlobalPlugins || r[41] !== n.directoryGroups || r[42] !== n.isLoadingGlobalPlugins || r[43] !== n.isLoadingPlugins || r[44] !== n.organizationGroups || r[45] !== n.plugins || r[46] !== M || r[47] !== b || r[48] !== L || r[49] !== F || r[50] !== B || r[51] !== x || r[52] !== l || r[53] !== w || r[54] !== h ? (G = {
    plugins: n.plugins,
    isLoadingPlugins: n.isLoadingPlugins,
    availableGlobalPlugins: n.availableGlobalPlugins,
    isLoadingGlobalPlugins: n.isLoadingGlobalPlugins,
    directoryGroups: n.directoryGroups,
    organizationGroups: n.organizationGroups,
    onSave: l,
    onSavePluginVariables: h,
    onLoadPluginMcpConfig: b,
    onSavePluginMcpConfig: w,
    onReindex: x,
    onDeleteMarketplace: M,
    onParseGitHubUrl: L,
    onPreviewPolicyMcpImpact: F,
    onPreviewRemoveMarketplaceMcpImpact: B
  }, r[40] = n.availableGlobalPlugins, r[41] = n.directoryGroups, r[42] = n.isLoadingGlobalPlugins, r[43] = n.isLoadingPlugins, r[44] = n.organizationGroups, r[45] = n.plugins, r[46] = M, r[47] = b, r[48] = L, r[49] = F, r[50] = B, r[51] = x, r[52] = l, r[53] = w, r[54] = h, r[55] = G) : G = r[55], G;
}
function pTv(e) {
  return Number(e);
}
function mTv(e) {
  return {
    pluginId: e,
    installMode: "available"
  };
}
function gTv(e) {
  return {
    pluginId: e.id,
    installMode: "available"
  };
}
function fTv(e) {
  return e.pluginId;
}
function vTv(e) {
  return e.pluginIds;
}
var _Tv = W({
  "useManageTeamMarketplaceCallbacks.js"() {
    "use strict";

    I(), Z6s();
  }
});
import { c as bTv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as y6i, useEffect as uSu } from "./react-runtime/react/esm-index-production.js";
function yTv(e) {
  return e < 10 ? 1e3 : e < 15 ? 2e3 : 1e4;
}
function STv(e) {
  const t = Math.max(0, e - 1);
  return Math.min(1e3 * 2 ** t, dSu);
}
function kTv(e, t, n) {
  const i = bTv(27),
    [r, s] = y6i(!1),
    [o, a] = y6i(void 0),
    [c, l] = y6i(!1),
    [u, h] = y6i(!1);
  let p;
  i[0] !== o || i[1] !== t.distributionGitUrl ? (p = o ?? l4s(t.distributionGitUrl), i[0] = o, i[1] = t.distributionGitUrl, i[2] = p) : p = i[2];
  const g = p,
    f = e.getMarketplaceOriginDistributionStatus;
  let v;
  i[3] !== t.gitUrl ? (v = nSu(t.gitUrl), i[3] = t.gitUrl, i[4] = v) : v = i[4];
  const b = v,
    y = g && !c,
    w = b && n && y && f !== void 0 && !u,
    E = y && f !== void 0 && !u,
    x = y && (f === void 0 || u);
  let A;
  i[5] !== e || i[6] !== t.id || i[7] !== t.teamId ? (A = async q => {
    if (e.setMarketplaceOriginDistribution !== void 0) {
      s(!0);
      try {
        const z = await e.setMarketplaceOriginDistribution({
          marketplaceId: t.id,
          teamId: t.teamId,
          enabled: q
        });
        a(z.enabled), h(!1), l(!z.enabled);
      } catch (z) {
        const Y = z;
        throw console.error("Failed to update marketplace Origin distribution", Y), s(!1), Y;
      }
      s(!1);
    }
  }, i[5] = e, i[6] = t.id, i[7] = t.teamId, i[8] = A) : A = i[8];
  const M = A,
    D = t.id,
    L = t.teamId;
  let O, F;
  i[9] !== D || i[10] !== f || i[11] !== w || i[12] !== L ? (O = () => {
    if (!w || f === void 0) return;
    let q = !1,
      z = 0,
      Y = 0,
      Z;
    const X = Date.now(),
      K = te => {
        if (q) return;
        const ee = Date.now() - X;
        if (ee >= h4s) {
          h(!0);
          return;
        }
        const ne = h4s - ee;
        Z = setTimeout(Q, Math.min(te, ne));
      },
      Q = () => {
        f({
          marketplaceId: D,
          teamId: L
        }).then(te => {
          if (!q) {
            if (Y = 0, a(te.enabled), !te.enabled || te.initialSyncComplete) {
              l(!0);
              return;
            }
            l(!1), z = z + 1, K(yTv(z));
          }
        }).catch(() => {
          q || (Y = Y + 1, K(STv(Y)));
        });
      };
    return Q(), () => {
      q = !0, Z !== void 0 && clearTimeout(Z);
    };
  }, F = [w, f, D, L], i[9] = D, i[10] = f, i[11] = w, i[12] = L, i[13] = O, i[14] = F) : (O = i[13], F = i[14]), uSu(O, F);
  let H, B;
  if (i[15] !== o || i[16] !== t.distributionGitUrl ? (H = () => {
    if (o === void 0) return;
    l4s(t.distributionGitUrl) === o && a(void 0);
  }, B = [t.distributionGitUrl, o], i[15] = o, i[16] = t.distributionGitUrl, i[17] = H, i[18] = B) : (H = i[17], B = i[18]), uSu(H, B), !n || !b || e.setMarketplaceOriginDistribution === void 0) return;
  let G;
  i[19] !== r || i[20] !== E || i[21] !== x ? (G = {
    busy: r,
    loading: E,
    syncWarning: x
  }, i[19] = r, i[20] = E, i[21] = x, i[22] = G) : G = i[22];
  let j;
  return i[23] !== M || i[24] !== g || i[25] !== G ? (j = {
    status: G,
    serverEnabled: g,
    applyOriginDistribution: M
  }, i[23] = M, i[24] = g, i[25] = G, i[26] = j) : j = i[26], j;
}
var dSu,
  h4s,
  wTv = W({
    "useOriginDistributionControl.js"() {
      "use strict";

      I(), iSu(), dSu = 3e4, h4s = 2 * 6e4;
    }
  });
import { jsx as S6i } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as hSu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as pSu } from "./react-runtime/react/esm-index-production.js";
function CTv(e) {
  const t = hSu(32),
    {
      open: n,
      onOpenChange: i,
      marketplace: r,
      teamName: s,
      client: o,
      plugins: a,
      isLoadingPlugins: c,
      availableGlobalPlugins: l,
      isLoadingGlobalPlugins: u,
      directoryGroups: h,
      organizationGroups: p,
      onAfterDelete: g,
      enableTeamMarketplaceMcps: f,
      renderMcpServerForm: v,
      enableAccessGrants: b,
      enableOriginDistribution: y,
      enablePublishUserSkills: w,
      allowUserPublishCallout: E
    } = e,
    x = f === void 0 ? !1 : f,
    A = b === void 0 ? !1 : b,
    M = y === void 0 ? !1 : y,
    D = w === void 0 ? !1 : w,
    [L, O] = pSu(!1),
    [F, H] = pSu(null);
  let B;
  t[0] !== L || t[1] !== i ? (B = X => {
    if (!X && L) {
      O(!1);
      return;
    }
    i(X);
  }, t[0] = L, t[1] = i, t[2] = B) : B = t[2];
  const G = B,
    j = r.displayName || r.name,
    q = !L;
  let z;
  t[3] !== L || t[4] !== E || t[5] !== l || t[6] !== o || t[7] !== h || t[8] !== A || t[9] !== M || t[10] !== D || t[11] !== x || t[12] !== u || t[13] !== c || t[14] !== r || t[15] !== g || t[16] !== i || t[17] !== n || t[18] !== p || t[19] !== a || t[20] !== v || t[21] !== s ? (z = n && S6i(TTv, {
    marketplace: r,
    teamName: s,
    client: o,
    plugins: a,
    isLoadingPlugins: c,
    availableGlobalPlugins: l,
    isLoadingGlobalPlugins: u,
    directoryGroups: h,
    organizationGroups: p,
    onClose: () => i(!1),
    onAfterDelete: g,
    addPluginOpen: L,
    onAddPluginOpenChange: O,
    enableTeamMarketplaceMcps: x,
    renderMcpServerForm: v,
    enableAccessGrants: A,
    enableOriginDistribution: M,
    enablePublishUserSkills: D,
    allowUserPublishCallout: E
  }, r.id), t[3] = L, t[4] = E, t[5] = l, t[6] = o, t[7] = h, t[8] = A, t[9] = M, t[10] = D, t[11] = x, t[12] = u, t[13] = c, t[14] = r, t[15] = g, t[16] = i, t[17] = n, t[18] = p, t[19] = a, t[20] = v, t[21] = s, t[22] = z) : z = t[22];
  let Y;
  t[23] !== F || t[24] !== z ? (Y = S6i(i8, {
    root: F,
    children: z
  }), t[23] = F, t[24] = z, t[25] = Y) : Y = t[25];
  let Z;
  return t[26] !== G || t[27] !== n || t[28] !== j || t[29] !== q || t[30] !== Y ? (Z = S6i(Ql, {
    open: n,
    onOpenChange: G,
    "aria-label": j,
    ref: H,
    closeOnOutsidePress: q,
    className: "ui-1xwk8fm",
    children: Y
  }), t[26] = G, t[27] = n, t[28] = j, t[29] = q, t[30] = Y, t[31] = Z) : Z = t[31], Z;
}