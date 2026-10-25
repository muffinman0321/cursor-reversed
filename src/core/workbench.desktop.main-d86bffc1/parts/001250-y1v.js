function y1v(e) {
  const t = _6i(125),
    {
      plugins: n,
      isLoadingPlugins: i,
      isEditMode: r,
      stagedRemovals: s,
      stagedGlobalAdditions: o,
      stagedParsedAdditions: a,
      stagedMcpAdditions: c,
      hasStagedAdditions: l,
      getPluginStatus: u,
      onStatusChange: h,
      onToggleRemoval: p,
      onRemoveStagedGlobal: g,
      onRemoveStagedParsed: f,
      onRemoveStagedMcp: v,
      configuringPluginId: b,
      variableSchema: y,
      variableValues: w,
      onVariableValuesChange: E,
      configureError: x,
      isSavingVariables: A,
      onStartConfigure: M,
      onCancelConfigure: D,
      onSaveConfigure: L,
      editingMcpConfigPluginId: O,
      mcpConfigStructuredValue: F,
      isMcpConfigStructured: H,
      mcpConfigJson: B,
      onMcpConfigJsonChange: G,
      isLoadingMcpConfig: j,
      mcpConfigError: q,
      isSavingMcpConfig: z,
      mcpConfigExistingNames: Y,
      onStartEditMcpConfig: Z,
      onCancelEditMcpConfig: X,
      onSaveMcpConfigStructured: K,
      onSaveMcpConfigJson: Q,
      renderMcpServerForm: te
    } = e,
    ee = O === void 0 ? null : O,
    ne = F === void 0 ? null : F,
    oe = H === void 0 ? !1 : H,
    ce = B === void 0 ? "" : B,
    le = j === void 0 ? !1 : j,
    ue = q === void 0 ? null : q,
    de = z === void 0 ? !1 : z;
  let pe;
  t[0] !== Y ? (pe = Y === void 0 ? [] : Y, t[0] = Y, t[1] = pe) : pe = t[1];
  const fe = pe,
    [me, Ce] = v1v("");
  let ye;
  t[2] !== me ? (ye = me.trim(), t[2] = me, t[3] = ye) : ye = t[3];
  const ke = ye;
  let Re;
  if (t[4] !== b || t[5] !== n || t[6] !== ke) {
    e: {
      const st = FPe(n ?? [], ke);
      if (b === null || st.some(bt => bt.id === b)) {
        Re = st;
        break e;
      }
      let tt;
      t[8] !== n ? (tt = n ?? [], t[8] = n, t[9] = tt) : tt = t[9];
      let St;
      if (t[10] !== b || t[11] !== tt) {
        let bt;
        t[13] !== b ? (bt = Bt => Bt.id === b, t[13] = b, t[14] = bt) : bt = t[14], St = tt.find(bt), t[10] = b, t[11] = tt, t[12] = St;
      } else St = t[12];
      const kt = St;
      Re = kt === void 0 ? st : [kt, ...st];
    }
    t[4] = b, t[5] = n, t[6] = ke, t[7] = Re;
  } else Re = t[7];
  const Ne = Re;
  let Ke;
  t[15] !== ke || t[16] !== o ? (Ke = FPe(o, ke), t[15] = ke, t[16] = o, t[17] = Ke) : Ke = t[17];
  const qe = Ke;
  let je;
  if (t[18] !== ke || t[19] !== a) {
    let st;
    t[21] !== ke ? (st = tt => ({
      ...tt,
      entries: tt.entries.filter(St => rbu([St.displayName, St.name], ke))
    }), t[21] = ke, t[22] = st) : st = t[22], je = a.map(st), t[18] = ke, t[19] = a, t[20] = je;
  } else je = t[20];
  const it = je;
  let Ge;
  if (t[23] !== ke || t[24] !== c) {
    let st;
    t[26] !== ke ? (st = tt => rbu([tt.input.name], ke), t[26] = ke, t[27] = st) : st = t[27], Ge = c.filter(st), t[23] = ke, t[24] = c, t[25] = Ge;
  } else Ge = t[25];
  const Xe = Ge;
  if (i) {
    let st;
    return t[28] === Symbol.for("react.memo_cache_sentinel") ? (st = oT("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1miatn0 ui-1xpa7k ui-1gan7if ui-1uhho1l ui-19aaqeu",
      children: oT(NJe, {
        size: 20
      })
    }), t[28] = st) : st = t[28], st;
  }
  if (!(n && n.length > 0 || l)) {
    let st;
    return t[29] === Symbol.for("react.memo_cache_sentinel") ? (st = L1e("div", {
      className: "ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1p5oq8j ui-8e5d8q ui-wxc41k ui-d3ty66 ui-2b8uid ui-4pepcl ui-cxb6k5 ui-h8yej3 ui-1jnr06f",
      children: [oT("span", {
        className: "ui-fc7y3v ui-1wd3ewq",
        children: "No plugins found"
      }), oT("span", {
        className: "ui-fc7y3v ui-19aaqeu",
        children: "Add plugins or import from GitHub to make them available for your team."
      })]
    }), t[29] = st) : st = t[29], st;
  }
  let Be;
  t[30] !== ee || t[31] !== n ? (Be = (n ?? []).find(st => st.id === ee) ?? null, t[30] = ee, t[31] = n, t[32] = Be) : Be = t[32];
  const dt = Be;
  let et;
  t[33] !== Ne.length || t[34] !== qe.length || t[35] !== Xe.length || t[36] !== it ? (et = Ne.length > 0 || qe.length > 0 || it.some(S1v) || Xe.length > 0, t[33] = Ne.length, t[34] = qe.length, t[35] = Xe.length, t[36] = it, t[37] = et) : et = t[37];
  const Qe = et;
  let lt;
  t[38] === Symbol.for("react.memo_cache_sentinel") ? (lt = Pn(N6s), t[38] = lt) : lt = t[38];
  let xe;
  t[39] === Symbol.for("react.memo_cache_sentinel") ? (xe = oT(m_.Icon, {
    name: "search",
    color: "secondary"
  }), t[39] = xe) : xe = t[39];
  let rt;
  t[40] === Symbol.for("react.memo_cache_sentinel") ? (rt = st => Ce(st.target.value), t[40] = rt) : rt = t[40];
  let Ue;
  t[41] !== me ? (Ue = st => {
    st.key === "Escape" && me !== "" && (st.stopPropagation(), Ce(""));
  }, t[41] = me, t[42] = Ue) : Ue = t[42];
  let mt;
  t[43] !== me || t[44] !== Ue ? (mt = oT(m_.Input, {
    type: "text",
    "aria-label": "Search plugins",
    placeholder: "Search plugins",
    autoComplete: "off",
    spellCheck: !1,
    value: me,
    onChange: rt,
    onKeyDown: Ue
  }), t[43] = me, t[44] = Ue, t[45] = mt) : mt = t[45];
  let at;
  t[46] !== me ? (at = me !== "" && oT(m_.IconButton, {
    icon: "x",
    "aria-label": "Clear search",
    onClick: () => Ce("")
  }), t[46] = me, t[47] = at) : at = t[47];
  let Je;
  t[48] !== mt || t[49] !== at ? (Je = oT("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1yrsyyn ui-cicffo ui-10b6aqq ui-1lqa7cf ui-so031l ui-1q0q8m5 ui-17fyfba",
    children: L1e(m_, {
      size: "md",
      variant: "unfilled",
      children: [xe, mt, at]
    })
  }), t[48] = mt, t[49] = at, t[50] = Je) : Je = t[50];
  let ht;
  t[51] !== Qe ? (ht = !Qe && L1e("div", {
    className: "ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1jnr06f ui-1p5oq8j ui-8e5d8q ui-wxc41k ui-d3ty66 ui-2b8uid",
    children: [oT("span", {
      className: "ui-11wthnw ui-1wd3ewq",
      children: "No matching plugins"
    }), oT("span", {
      className: "ui-11wthnw ui-19aaqeu",
      children: "Try a different search."
    })]
  }), t[51] = Qe, t[52] = ht) : ht = t[52];
  let Ot;
  if (t[53] !== x || t[54] !== b || t[55] !== u || t[56] !== r || t[57] !== A || t[58] !== D || t[59] !== L || t[60] !== M || t[61] !== Z || t[62] !== h || t[63] !== p || t[64] !== E || t[65] !== s || t[66] !== y || t[67] !== w || t[68] !== Ne) {
    let st;
    t[70] !== x || t[71] !== b || t[72] !== u || t[73] !== r || t[74] !== A || t[75] !== D || t[76] !== L || t[77] !== M || t[78] !== Z || t[79] !== h || t[80] !== p || t[81] !== E || t[82] !== s || t[83] !== y || t[84] !== w ? (st = tt => {
      const St = s.has(tt.id),
        bt = b === tt.id && y !== null ? oT(T1v, {
          schema: y,
          values: w,
          onChange: E,
          error: x,
          isSaving: A,
          onCancel: D,
          onSave: L
        }) : void 0;
      return oT(_1v, {
        children: oT(UPe, {
          className: St ? "ui-ti2d7y" : void 0,
          leadingIcon: AG(m$t(tt)),
          capabilities: tt.capabilities ?? [],
          label: tt.displayName || tt.name,
          description: ERn[u(tt.id)],
          trailingItems: r || St ? oT(C1v, {
            marked: St,
            onToggle: () => p(tt.id)
          }) : oT(k1v, {
            plugin: tt,
            currentStatus: u(tt.id),
            onStatusChange: Bt => h(tt.id, Bt),
            onConfigure: () => M(tt),
            onEditMcpConfig: Z !== void 0 && b1v(tt) ? () => Z(tt) : void 0,
            onToggleRemoval: () => p(tt.id)
          }),
          fullWidthFooter: bt
        })
      }, tt.id);
    }, t[70] = x, t[71] = b, t[72] = u, t[73] = r, t[74] = A, t[75] = D, t[76] = L, t[77] = M, t[78] = Z, t[79] = h, t[80] = p, t[81] = E, t[82] = s, t[83] = y, t[84] = w, t[85] = st) : st = t[85], Ot = Ne.map(st), t[53] = x, t[54] = b, t[55] = u, t[56] = r, t[57] = A, t[58] = D, t[59] = L, t[60] = M, t[61] = Z, t[62] = h, t[63] = p, t[64] = E, t[65] = s, t[66] = y, t[67] = w, t[68] = Ne, t[69] = Ot;
  } else Ot = t[69];
  let Tt;
  if (t[86] !== g || t[87] !== qe) {
    let st;
    t[89] !== g ? (st = tt => oT(UPe, {
      leadingIcon: AG(m$t(tt)),
      capabilities: tt.capabilities ?? [],
      label: tt.displayName || tt.name,
      description: ERn.available,
      trailingItems: oT(rp, {
        icon: "trash",
        size: "md",
        iconSize: "base",
        variant: "ghost",
        tone: "danger",
        "aria-label": "Remove staged plugin",
        onClick: () => g(tt.id)
      })
    }, `staged-global-${tt.id}`), t[89] = g, t[90] = st) : st = t[90], Tt = qe.map(st), t[86] = g, t[87] = qe, t[88] = Tt;
  } else Tt = t[88];
  let Wt;
  if (t[91] !== f || t[92] !== it) {
    let st;
    t[94] !== f ? (st = (tt, St) => tt.entries.map(kt => oT(UPe, {
      leadingIcon: AG(m$t(kt)),
      label: kt.displayName || kt.name,
      description: ERn.available,
      trailingItems: oT(rp, {
        icon: "trash",
        size: "md",
        iconSize: "base",
        variant: "ghost",
        tone: "danger",
        "aria-label": "Remove staged plugin",
        onClick: () => f(St, kt.name)
      })
    }, `staged-parsed-${tt.result.marketplaceName}-${kt.name}`)), t[94] = f, t[95] = st) : st = t[95], Wt = it.flatMap(st), t[91] = f, t[92] = it, t[93] = Wt;
  } else Wt = t[93];
  let Ht;
  if (t[96] !== v || t[97] !== Xe) {
    let st;
    t[99] !== v ? (st = tt => oT(UPe, {
      leadingIcon: AG(m$t({
        name: tt.input.name
      })),
      label: tt.input.name,
      description: tt.input.type === "STDIO" ? `MCP \xB7 ${tt.input.command}` : `MCP \xB7 ${tt.input.url}`,
      trailingItems: oT(rp, {
        icon: "trash",
        size: "md",
        iconSize: "base",
        variant: "ghost",
        tone: "danger",
        "aria-label": "Remove staged MCP server",
        onClick: () => v(tt.id)
      })
    }, `staged-mcp-${tt.id}`), t[99] = v, t[100] = st) : st = t[100], Ht = Xe.map(st), t[96] = v, t[97] = Xe, t[98] = Ht;
  } else Ht = t[98];
  let Pt;
  t[101] !== Ot || t[102] !== Tt || t[103] !== Wt || t[104] !== Ht ? (Pt = L1e(n0, {
    maxHeight: "25vh",
    viewportClassName: "hide-scrollbar",
    children: [Ot, Tt, Wt, Ht]
  }), t[101] = Ot, t[102] = Tt, t[103] = Wt, t[104] = Ht, t[105] = Pt) : Pt = t[105];
  let Kt;
  t[106] !== dt || t[107] !== le || t[108] !== oe || t[109] !== de || t[110] !== ue || t[111] !== fe || t[112] !== ce || t[113] !== ne || t[114] !== X || t[115] !== G || t[116] !== Q || t[117] !== K || t[118] !== te ? (Kt = dt !== null && X !== void 0 && oT(Q0v, {
    title: `Edit MCP Server \xB7 ${dt.displayName || dt.name}`,
    initialValue: ne,
    existingNames: fe,
    isLoading: le,
    isSaving: de,
    errorMessage: ue,
    jsonValue: !oe && ce !== "" ? ce : null,
    onJsonChange: G,
    onSaveJson: Q,
    onSave: st => K?.(st),
    onCancel: X,
    renderMcpServerForm: te
  }), t[106] = dt, t[107] = le, t[108] = oe, t[109] = de, t[110] = ue, t[111] = fe, t[112] = ce, t[113] = ne, t[114] = X, t[115] = G, t[116] = Q, t[117] = K, t[118] = te, t[119] = Kt) : Kt = t[119];
  let gt;
  return t[120] !== Je || t[121] !== ht || t[122] !== Pt || t[123] !== Kt ? (gt = L1e("div", {
    ...lt,
    children: [Je, ht, Pt, Kt]
  }), t[120] = Je, t[121] = ht, t[122] = Pt, t[123] = Kt, t[124] = gt) : gt = t[124], gt;
}
function S1v(e) {
  return e.entries.length > 0;
}
function k1v(e) {
  const t = _6i(24),
    {
      plugin: n,
      currentStatus: i,
      onStatusChange: r,
      onConfigure: s,
      onEditMcpConfig: o,
      onToggleRemoval: a
    } = e;
  let c;
  t[0] !== n ? (c = v6i(n), t[0] = n, t[1] = c) : c = t[1];
  const l = c !== void 0;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = oT(Pi.Trigger, {
    children: oT(rp, {
      icon: "kebab-horizontal",
      size: "md",
      iconSize: "base",
      variant: "ghost",
      "aria-label": "Plugin options"
    })
  }), t[2] = u) : u = t[2];
  const h = `${n.displayName || n.name} options`;
  let p;
  t[3] !== r ? (p = x => r(x), t[3] = r, t[4] = p) : p = t[4];
  let g;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (g = Xyu.map(w1v), t[5] = g) : g = t[5];
  let f;
  t[6] !== i || t[7] !== p ? (f = oT(Pi.Section, {
    title: "Team Access",
    children: oT(Pi.RadioGroup, {
      "aria-label": "Team Access",
      value: i,
      onValueChange: p,
      children: g
    })
  }), t[6] = i, t[7] = p, t[8] = f) : f = t[8];
  let v;
  t[9] !== l || t[10] !== s ? (v = l && oT(Pi.Item, {
    onSelect: s,
    children: "Configure"
  }), t[9] = l, t[10] = s, t[11] = v) : v = t[11];
  let b;
  t[12] !== o ? (b = o !== void 0 && oT(Pi.Item, {
    onSelect: o,
    children: "Edit MCP config"
  }), t[12] = o, t[13] = b) : b = t[13];
  let y;
  t[14] !== a ? (y = oT(Pi.Item, {
    onSelect: a,
    children: "Remove"
  }), t[14] = a, t[15] = y) : y = t[15];
  let w;
  t[16] !== v || t[17] !== b || t[18] !== y ? (w = L1e(Pi.Section, {
    title: "Plugin Settings",
    children: [v, b, y]
  }), t[16] = v, t[17] = b, t[18] = y, t[19] = w) : w = t[19];
  let E;
  return t[20] !== w || t[21] !== h || t[22] !== f ? (E = L1e(Pi, {
    children: [u, L1e(Pi.Content, {
      "aria-label": h,
      children: [f, w]
    })]
  }), t[20] = w, t[21] = h, t[22] = f, t[23] = E) : E = t[23], E;
}
function w1v(e) {
  return oT(Pi.RadioItem, {
    value: e,
    closeOnSelect: !0,
    children: ERn[e]
  }, e);
}
function C1v(e) {
  const t = _6i(7),
    {
      marked: n,
      onToggle: i
    } = e,
    r = n ? "arrow-u-up-left" : "trash",
    s = n ? "secondary" : "danger",
    o = n ? "Undo remove" : "Remove plugin";
  let a;
  t[0] !== i ? (a = l => {
    l.stopPropagation(), i();
  }, t[0] = i, t[1] = a) : a = t[1];
  let c;
  return t[2] !== r || t[3] !== s || t[4] !== o || t[5] !== a ? (c = oT(rp, {
    icon: r,
    size: "md",
    iconSize: "base",
    variant: "ghost",
    tone: s,
    "aria-label": o,
    onClick: a
  }), t[2] = r, t[3] = s, t[4] = o, t[5] = a, t[6] = c) : c = t[6], c;
}
function T1v(e) {
  const t = _6i(22),
    {
      schema: n,
      values: i,
      onChange: r,
      error: s,
      isSaving: o,
      onCancel: a,
      onSave: c
    } = e;
  let l;
  t[0] !== r || t[1] !== n || t[2] !== i ? (l = oT(Yyu, {
    schema: n,
    values: i,
    onChange: r
  }), t[0] = r, t[1] = n, t[2] = i, t[3] = l) : l = t[3];
  let u;
  t[4] !== s ? (u = s !== null && oT("p", {
    ...Pn(b$t),
    children: s
  }), t[4] = s, t[5] = u) : u = t[5];
  let h;
  t[6] !== o || t[7] !== a ? (h = oT(Sr, {
    variant: "text",
    size: "md",
    onClick: a,
    disabled: o,
    children: "Cancel"
  }), t[6] = o, t[7] = a, t[8] = h) : h = t[8];
  let p;
  t[9] !== o ? (p = o ? L1e("span", {
    ...Pn(bRn),
    children: [oT(NJe, {
      size: 12
    }), "Saving..."]
  }) : "Save", t[9] = o, t[10] = p) : p = t[10];
  let g;
  t[11] !== o || t[12] !== c || t[13] !== p ? (g = oT(Sr, {
    variant: "primary",
    tone: "monochrome",
    size: "md",
    onClick: c,
    disabled: o,
    children: p
  }), t[11] = o, t[12] = c, t[13] = p, t[14] = g) : g = t[14];
  let f;
  t[15] !== h || t[16] !== g ? (f = L1e("div", {
    className: "ui-78zum5 ui-13a6bvl ui-167g77z",
    children: [h, g]
  }), t[15] = h, t[16] = g, t[17] = f) : f = t[17];
  let v;
  return t[18] !== l || t[19] !== u || t[20] !== f ? (v = L1e("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1v2ro7d ui-1iorvi4 ui-1xpa7k ui-jkvuk6 ui-1uhho1l",
    children: [l, u, f]
  }), t[18] = l, t[19] = u, t[20] = f, t[21] = v) : v = t[21], v;
}
var Xyu,
  E1v = W({
    "ManageTeamMarketplacePluginList.js"() {
      "use strict";

      I(), Ac(), u6i(), r1v(), Byu(), Vyu(), a6i(), LJe(), s4s(), fRn(), Sde(), pF(), RM(), $$(), pw(), Xyu = ["available", "default", "required"];
    }
  });
import { jsx as WE, jsxs as $Pe } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Zyu } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as zSt, useRef as I1v, useEffect as x1v } from "./react-runtime/react/esm-index-production.js";
function A1v(e) {
  const t = (e.directoryGroupIds ?? []).map(i => Number(i)),
    n = e.accessGrants ?? [];
  return {
    mode: t.length === 0 ? "all" : "selected",
    selectedIds: t,
    autoReindex: e.autoReindex ?? !1,
    allowUserPublish: e.allowUserPublish ?? !0,
    originDistributionEnabled: l4s(e.distributionGitUrl),
    organizationGroupIds: n.filter(i => i.principalKind === "GROUP").map(i => i.principalId),
    preservedGrants: n.filter(i => i.principalKind !== "GROUP")
  };
}
function Qyu(e) {
  return [...e.preservedGrants, ...e.organizationGroupIds.map(t => ({
    principalKind: "GROUP",
    principalId: t
  }))];
}
function o4s(e, t, n) {
  const i = n?.enableAccessGrants ?? !1,
    r = {},
    s = Qyu(t),
    o = e.mode === "all" ? [] : [...e.selectedIds].sort((p, g) => p - g),
    a = t.mode === "all" ? [] : [...t.selectedIds].sort((p, g) => p - g);
  (o.length !== a.length || o.some((p, g) => p !== a[g])) && (r.directoryGroupIds = o, i && s.length > 0 && (r.accessGrants = e.preservedGrants, t.organizationGroupIds.length > 0 && (r.syncAccessGrants = !0))), e.autoReindex !== t.autoReindex && (r.autoReindex = e.autoReindex), e.allowUserPublish !== t.allowUserPublish && (r.allowUserPublish = e.allowUserPublish), e.originDistributionEnabled !== t.originDistributionEnabled && (r.originDistributionEnabled = e.originDistributionEnabled);
  const l = [...e.organizationGroupIds].sort(),
    u = [...t.organizationGroupIds].sort(),
    h = l.length !== u.length || l.some((p, g) => p !== u[g]);
  if (i && h) {
    r.directoryGroupIds = [];
    const p = Qyu(e);
    r.accessGrants = p, r.syncAccessGrants = !0;
  }
  return r;
}
function Jyu(e) {
  const t = e.mode === "all" ? [] : [...e.selectedIds].sort((n, i) => n - i);
  return `${e.mode}:${t.join(",")}`;
}
function eSu(e, t) {
  return Jyu(e) !== Jyu(t);
}
function a4s(e, t) {
  return eSu(e, t);
}
function c4s(e, t) {
  const n = [...e.organizationGroupIds].sort(),
    i = [...t.organizationGroupIds].sort();
  return n.length !== i.length || n.some((r, s) => r !== i[s]);
}
function R1v(e, t, n) {
  return c4s(e, t) ? n?.enableAccessGrants === !0 ? !0 : !a4s(e, t) : !1;
}
function tSu(e, t, n) {
  return R1v(e, t, n) || a4s(e, t) || e.autoReindex !== t.autoReindex || e.allowUserPublish !== t.allowUserPublish || e.originDistributionEnabled !== t.originDistributionEnabled ? !0 : !M1v(o4s(e, t, n));
}
function M1v(e) {
  return e.directoryGroupIds === void 0 && e.autoReindex === void 0 && e.allowUserPublish === void 0 && e.originDistributionEnabled === void 0 && e.accessGrants === void 0 && e.syncAccessGrants === void 0;
}
function D1v(e) {
  return e.directoryGroupIds === void 0 && e.accessGrants === void 0 && e.syncAccessGrants === void 0 && (e.autoReindex !== void 0 || e.allowUserPublish !== void 0 || e.originDistributionEnabled !== void 0);
}
function nSu(e) {
  if (e === void 0 || e.trim() === "") return !1;
  let t = e.trim();
  iIs(t) && (t = rIs(t));
  try {
    const n = new URL(t.includes("://") ? t : `https://${t}`),
      i = n.hostname,
      r = i.toLowerCase();
    return gFl(i) || XPi(i) || r.includes("bitbucket") || uIs(i) || r.includes("azure") && r.includes("dev") || r.includes("gitea") || r.includes("codeberg") ? !1 : n.pathname.split("/").filter(Boolean).length >= 2;
  } catch {
    return !1;
  }
}
function P1v(e, t, n = [], i = {
  mode: "all",
  selectedIds: []
}, r = !1) {
  if (!r || t.mode === "selected" && t.selectedIds.length > 0 || eSu(t, i)) return !1;
  const o = t.organizationGroupIds.length > 0,
    a = n.length > 0;
  return (e?.length ?? 0) > 0 || o || a;
}
function l4s(e) {
  return e !== void 0 && e !== "";
}
function L1v(e, t) {
  const n = new Map((e ?? []).map(i => [i.id, i]));
  for (const i of t) n.has(i) || n.set(i, {
    id: i,
    name: `Group ${i}`,
    memberCount: 0
  });
  return [...n.values()];
}
function N1v(e) {
  const t = Zyu(149),
    {
      teamName: n,
      directoryGroups: i,
      organizationGroups: r,
      enableAccessGrants: s,
      value: o,
      savedOrganizationGroupIds: a,
      savedScimSelection: c,
      onChange: l,
      onReindex: u,
      repositoryUrl: h,
      onDeleteMarketplace: p,
      onPreviewMcpImpact: g,
      disabled: f,
      cellClassName: v,
      hasGitUrl: b,
      showAllowUserPublish: y,
      allowUserPublishCallout: w,
      supportsOriginDistribution: E,
      originDistribution: x
    } = e,
    A = s === void 0 ? !1 : s;
  let M;
  t[0] !== a ? (M = a === void 0 ? [] : a, t[0] = a, t[1] = M) : M = t[1];
  const D = M;
  let L;
  t[2] !== c ? (L = c === void 0 ? {
    mode: "all",
    selectedIds: []
  } : c, t[2] = c, t[3] = L) : L = t[3];
  const O = L,
    F = b === void 0 ? !0 : b,
    H = y === void 0 ? !1 : y,
    B = E === void 0 ? !0 : E,
    [G, j] = zSt(!1),
    [q, z] = zSt(!1),
    [Y, Z] = zSt(!1);
  let X;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (X = [], t[4] = X) : X = t[4];
  const [K, Q] = zSt(X),
    ee = U6()?.parentElement ?? null,
    [ne, oe] = zSt(!1),
    [ce, le] = zSt(!1),
    [ue, de] = zSt(null);
  let pe;
  if (t[5] !== h) {
    const ss = h?.trim(),
      ra = ss !== void 0 && iIs(ss) ? rIs(ss) : ss;
    pe = ra !== void 0 && s6i(ra) ? ra : void 0, t[5] = h, t[6] = pe;
  } else pe = t[6];
  const fe = pe,
    me = I1v(null);
  let Ce, ye;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (Ce = () => () => {
    me.current !== null && window.clearTimeout(me.current);
  }, ye = [], t[7] = Ce, t[8] = ye) : (Ce = t[7], ye = t[8]), x1v(Ce, ye);
  let ke;
  t[9] !== A || t[10] !== l || t[11] !== o ? (ke = ss => {
    const ra = o.selectedIds.includes(ss) ? o.selectedIds.filter(Vo => Vo !== ss) : [...o.selectedIds, ss];
    l({
      ...o,
      selectedIds: ra,
      mode: ra.length === 0 ? "all" : "selected",
      ...(A && ra.length === 0 ? {
        organizationGroupIds: []
      } : {})
    });
  }, t[9] = A, t[10] = l, t[11] = o, t[12] = ke) : ke = t[12];
  const Re = ke;
  let Ne;
  t[13] !== A || t[14] !== l || t[15] !== o ? (Ne = () => {
    l({
      ...o,
      selectedIds: [],
      mode: "all",
      ...(A ? {
        organizationGroupIds: []
      } : {})
    });
  }, t[13] = A, t[14] = l, t[15] = o, t[16] = Ne) : Ne = t[16];
  const Ke = Ne;
  let qe;
  t[17] !== l || t[18] !== o ? (qe = ss => {
    const ra = o.organizationGroupIds.includes(ss) ? o.organizationGroupIds.filter(Vo => Vo !== ss) : [...o.organizationGroupIds, ss];
    l({
      ...o,
      organizationGroupIds: ra
    });
  }, t[17] = l, t[18] = o, t[19] = qe) : qe = t[19];
  const je = qe;
  let it;
  t[20] !== l || t[21] !== o ? (it = () => {
    l({
      ...o,
      organizationGroupIds: []
    });
  }, t[20] = l, t[21] = o, t[22] = it) : it = t[22];
  const Ge = it;
  let Xe;
  t[23] !== l || t[24] !== o ? (Xe = ss => {
    l({
      ...o,
      autoReindex: ss
    });
  }, t[23] = l, t[24] = o, t[25] = Xe) : Xe = t[25];
  const Be = Xe;
  let dt;
  t[26] !== l || t[27] !== o ? (dt = ss => {
    l({
      ...o,
      allowUserPublish: ss
    });
  }, t[26] = l, t[27] = o, t[28] = dt) : dt = t[28];
  const et = dt,
    Qe = o.allowUserPublish ? void 0 : w;
  let lt;
  t[29] !== l || t[30] !== o ? (lt = ss => {
    l({
      ...o,
      originDistributionEnabled: ss
    });
  }, t[29] = l, t[30] = o, t[31] = lt) : lt = t[31];
  const xe = lt;
  let rt;
  t[32] !== g ? (rt = async () => {
    if (g !== void 0) {
      Z(!0);
      try {
        Q(await g());
      } catch {
        Q([]);
      }
      Z(!1);
    } else Q([]);
    j(!0);
  }, t[32] = g, t[33] = rt) : rt = t[33];
  const Ue = rt;
  let mt;
  t[34] !== p ? (mt = async () => {
    z(!0);
    try {
      await p(), j(!1);
    } catch (ss) {
      const ra = ss;
      throw z(!1), ra;
    }
    z(!1);
  }, t[34] = p, t[35] = mt) : mt = t[35];
  const at = mt;
  let Je;
  t[36] !== u ? (Je = async () => {
    le(!1), de(null), me.current !== null && (window.clearTimeout(me.current), me.current = null), oe(!0);
    try {
      await u(), le(!0), me.current = window.setTimeout(() => {
        le(!1), me.current = null;
      }, 2500);
    } catch (ss) {
      const ra = ss;
      de(ra instanceof Error ? ra.message : "Failed to refresh marketplace.");
    }
    oe(!1);
  }, t[36] = u, t[37] = Je) : Je = t[37];
  const ht = Je,
    Ot = f || q;
  let Tt;
  t[38] !== A || t[39] !== r || t[40] !== D || t[41] !== O || t[42] !== o ? (Tt = P1v(r, o, D, O, A), t[38] = A, t[39] = r, t[40] = D, t[41] = O, t[42] = o, t[43] = Tt) : Tt = t[43];
  const Wt = Tt;
  let Ht;
  t[44] !== r || t[45] !== D || t[46] !== o.organizationGroupIds ? (Ht = L1v(r, [...D, ...o.organizationGroupIds]), t[44] = r, t[45] = D, t[46] = o.organizationGroupIds, t[47] = Ht) : Ht = t[47];
  const Pt = Ht;
  let Kt;
  t[48] === Symbol.for("react.memo_cache_sentinel") ? (Kt = WE("h3", {
    className: "ui-1wm8ruf ui-20ajya ui-spwq11 ui-19aaqeu ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-exx8yu ui-y13l1i ui-18d9i69 ui-163pfp",
    children: "Marketplace Settings"
  }), t[48] = Kt) : Kt = t[48];
  let gt;
  t[49] !== ue ? (gt = ue && WE("p", {
    ...Pn(b$t),
    children: ue
  }), t[49] = ue, t[50] = gt) : gt = t[50];
  let st;
  t[51] === Symbol.for("react.memo_cache_sentinel") ? (st = Pn(N6s), t[51] = st) : st = t[51];
  let tt;
  t[52] !== i || t[53] !== Ke || t[54] !== Ge || t[55] !== Re || t[56] !== je || t[57] !== Ot || t[58] !== Wt || t[59] !== Pt || t[60] !== n || t[61] !== o.organizationGroupIds || t[62] !== o.selectedIds ? (tt = Wt ? WE(v$t, {
    directoryGroups: Pt.map(O1v),
    selectedGroupIds: o.organizationGroupIds,
    onToggleGroupId: je,
    onSelectAll: Ge,
    teamName: n,
    disabled: Ot
  }) : WE(v$t, {
    directoryGroups: i,
    selectedGroupIds: o.selectedIds,
    onToggleGroupId: Re,
    onSelectAll: Ke,
    teamName: n,
    disabled: Ot
  }), t[52] = i, t[53] = Ke, t[54] = Ge, t[55] = Re, t[56] = je, t[57] = Ot, t[58] = Wt, t[59] = Pt, t[60] = n, t[61] = o.organizationGroupIds, t[62] = o.selectedIds, t[63] = tt) : tt = t[63];
  let St;
  t[64] !== v || t[65] !== tt ? (St = WE(UPe, {
    className: v,
    label: "Marketplace Access",
    description: "Select who can see and use plugins from this team marketplace",
    trailingItems: tt
  }), t[64] = v, t[65] = tt, t[66] = St) : St = t[66];
  let kt;
  t[67] !== v || t[68] !== Be || t[69] !== F || t[70] !== Ot || t[71] !== o.autoReindex ? (kt = F && WE(UPe, {
    className: v,
    label: "Enable Auto Refresh",
    description: "Automatically update plugins when changes are pushed to the repository",
    trailingItems: WE(hb, {
      size: "md",
      "aria-label": "Enable Auto Refresh",
      checked: o.autoReindex,
      disabled: Ot,
      onCheckedChange: Be
    })
  }), t[67] = v, t[68] = Be, t[69] = F, t[70] = Ot, t[71] = o.autoReindex, t[72] = kt) : kt = t[72];
  let bt;
  t[73] !== Qe || t[74] !== v || t[75] !== et || t[76] !== Ot || t[77] !== H || t[78] !== o.allowUserPublish ? (bt = H && $Pe("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-dt5ytf ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-1elnft9 ui-w8i89x ui-y80zi5 ui-1850n35",
    children: [Qe !== void 0 && WE(F1v, {
      description: Qe.description,
      onDismiss: Qe.onDismiss
    }), WE(UPe, {
      className: v,
      label: "Allow Members to Publish",
      description: "Let any team member publish plugins to this marketplace. When off, only team admins can publish.",
      hideTopDivider: !0,
      trailingItems: WE(hb, {
        size: "md",
        "aria-label": "Allow Members to Publish",
        checked: o.allowUserPublish,
        disabled: Ot,
        onCheckedChange: et
      })
    })]
  }), t[73] = Qe, t[74] = v, t[75] = et, t[76] = Ot, t[77] = H, t[78] = o.allowUserPublish, t[79] = bt) : bt = t[79];
  let Bt;
  t[80] !== v || t[81] !== xe || t[82] !== F || t[83] !== Ot || t[84] !== x || t[85] !== B || t[86] !== o.originDistributionEnabled ? (Bt = F && B && x !== void 0 && WE(UPe, {
    className: v,
    label: "Serve Marketplace From Cursor",
    description: "Cursor keeps a synced copy of this repository and serves plugins from it, so team members can use the marketplace without GitHub access to the source repo. Access is controlled by Marketplace Access.",
    trailingItems: $Pe("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-167g77z",
      children: [x.syncWarning === !0 ? WE(Zh, {
        content: u4s,
        placement: "top",
        children: WE("span", {
          className: "ui-3nfvp2 ui-19aaqeu",
          role: "img",
          "aria-label": u4s,
          children: WE(ki, {
            name: "warning",
            size: "sm",
            "aria-hidden": !0
          })
        })
      }) : WE("span", {
        ...{
          0: {
            className: "ui-3nfvp2 ui-npuxes"
          },
          1: {
            className: "ui-3nfvp2 ui-lshs6z"
          }
        }[(x.loading !== !0 && x.busy !== !0) << 0],
        "aria-hidden": x.loading !== !0 && x.busy !== !0,
        children: WE(NJe, {
          size: 16
        })
      }), WE(hb, {
        size: "md",
        "aria-label": "Serve Marketplace From Cursor",
        checked: x.loading === !0 ? !0 : o.originDistributionEnabled,
        disabled: Ot || x.busy === !0 || x.loading === !0,
        onCheckedChange: xe
      })]
    })
  }), t[80] = v, t[81] = xe, t[82] = F, t[83] = Ot, t[84] = x, t[85] = B, t[86] = o.originDistributionEnabled, t[87] = Bt) : Bt = t[87];
  let Xt;
  t[88] !== ht ? (Xt = () => {
    ht();
  }, t[88] = ht, t[89] = Xt) : Xt = t[89];
  let tn;
  t[90] !== ne || t[91] !== ce ? (tn = ne ? $Pe("span", {
    ...Pn(bRn),
    children: [WE(NJe, {
      size: 12
    }), "Refreshing..."]
  }) : ce ? $Pe("span", {
    ...Pn(bRn),
    children: [WE(ki, {
      name: "check",
      size: "base"
    }), "Refreshed"]
  }) : "Refresh", t[90] = ne, t[91] = ce, t[92] = tn) : tn = t[92];
  let ln;
  t[93] !== ne || t[94] !== Xt || t[95] !== tn ? (ln = WE(Sr, {
    variant: "outline",
    size: "lg",
    onClick: Xt,
    disabled: ne,
    children: tn
  }), t[93] = ne, t[94] = Xt, t[95] = tn, t[96] = ln) : ln = t[96];
  let an;
  t[97] !== fe ? (an = fe ? WE(rp, {
    render: WE("a", {
      href: fe,
      target: "_blank",
      rel: "noopener noreferrer"
    }),
    nativeButton: !1,
    icon: "link-external",
    iconSize: "base",
    size: "md",
    "aria-label": "Open marketplace repository",
    title: "Open marketplace repository"
  }) : null, t[97] = fe, t[98] = an) : an = t[98];
  let pn;
  t[99] !== ln || t[100] !== an ? (pn = $Pe("span", {
    className: "ui-3nfvp2 ui-6s0dn4 ui-167g77z",
    children: [ln, an]
  }), t[99] = ln, t[100] = an, t[101] = pn) : pn = t[101];
  let In;
  t[102] !== v || t[103] !== pn ? (In = WE(UPe, {
    className: v,
    label: "Plugin Repository",
    description: "Fetch marketplace plugins from the GitHub repository",
    trailingItems: pn
  }), t[102] = v, t[103] = pn, t[104] = In) : In = t[104];
  let Nn;
  t[105] !== Ue ? (Nn = () => void Ue(), t[105] = Ue, t[106] = Nn) : Nn = t[106];
  const Ln = Ot || Y,
    Ni = Y ? "Checking..." : "Delete Marketplace";
  let Hi;
  t[107] !== Nn || t[108] !== Ln || t[109] !== Ni ? (Hi = WE(Sr, {
    variant: "secondary",
    tone: "danger",
    size: "lg",
    onClick: Nn,
    disabled: Ln,
    children: Ni
  }), t[107] = Nn, t[108] = Ln, t[109] = Ni, t[110] = Hi) : Hi = t[110];
  let Qn;
  t[111] !== v || t[112] !== Hi ? (Qn = WE(UPe, {
    className: v,
    label: "Remove Marketplace",
    description: "This marketplace and its access settings will be removed. The source repository won't be affected.",
    trailingItems: Hi
  }), t[111] = v, t[112] = Hi, t[113] = Qn) : Qn = t[113];
  let Bn;
  t[114] !== St || t[115] !== kt || t[116] !== bt || t[117] !== Bt || t[118] !== In || t[119] !== Qn ? (Bn = $Pe("div", {
    ...st,
    children: [St, kt, bt, Bt, In, Qn]
  }), t[114] = St, t[115] = kt, t[116] = bt, t[117] = Bt, t[118] = In, t[119] = Qn, t[120] = Bn) : Bn = t[120];
  let Ti;
  t[121] !== q ? (Ti = ss => {
    q || j(ss);
  }, t[121] = q, t[122] = Ti) : Ti = t[122];
  const cr = K.length > 0 ? "All associated plugins will be removed for users and Cloud Agents." : "This removes the marketplace and its access settings; the repository isn't affected.";
  let _r;
  t[123] !== cr ? (_r = WE(Ql.Header, {
    title: "Confirm Marketplace Deletion",
    description: cr
  }), t[123] = cr, t[124] = _r) : _r = t[124];
  let Qr;
  t[125] === Symbol.for("react.memo_cache_sentinel") ? (Qr = () => j(!1), t[125] = Qr) : Qr = t[125];
  let Dr;
  t[126] !== q ? (Dr = WE(Sr, {
    variant: "text",
    size: "lg",
    onClick: Qr,
    disabled: q,
    children: "Cancel"
  }), t[126] = q, t[127] = Dr) : Dr = t[127];
  let si;
  t[128] !== at ? (si = () => void at(), t[128] = at, t[129] = si) : si = t[129];
  const Pr = q ? "Deleting..." : "Delete";
  let Tr;
  t[130] !== q || t[131] !== si || t[132] !== Pr ? (Tr = WE(Sr, {
    variant: "secondary",
    tone: "danger",
    size: "lg",
    onClick: si,
    disabled: q,
    children: Pr
  }), t[130] = q, t[131] = si, t[132] = Pr, t[133] = Tr) : Tr = t[133];
  let wr;
  t[134] !== Dr || t[135] !== Tr ? (wr = $Pe(Ql.Footer, {
    children: [Dr, Tr]
  }), t[134] = Dr, t[135] = Tr, t[136] = wr) : wr = t[136];
  let gs;
  t[137] !== G || t[138] !== Ti || t[139] !== _r || t[140] !== wr ? (gs = $Pe(Ql, {
    open: G,
    onOpenChange: Ti,
    size: "md",
    "aria-label": "Delete marketplace confirmation",
    modal: !0,
    children: [_r, wr]
  }), t[137] = G, t[138] = Ti, t[139] = _r, t[140] = wr, t[141] = gs) : gs = t[141];
  let Er;
  t[142] !== ee || t[143] !== gs ? (Er = WE(i8, {
    root: ee,
    children: gs
  }), t[142] = ee, t[143] = gs, t[144] = Er) : Er = t[144];
  let so;
  return t[145] !== gt || t[146] !== Bn || t[147] !== Er ? (so = $Pe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-mmi0ta",
    children: [Kt, gt, Bn, Er]
  }), t[145] = gt, t[146] = Bn, t[147] = Er, t[148] = so) : so = t[148], so;
}
function O1v(e) {
  return {
    id: e.id,
    name: e.name,
    memberCount: e.memberCount ?? 0
  };
}
function F1v(e) {
  const t = Zyu(8),
    {
      description: n,
      onDismiss: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = WE("span", {
    className: "ui-78zum5 ui-2lah0s ui-p6nzhx",
    children: WE(ki, {
      name: "check-circle",
      size: "sm",
      "aria-hidden": !0
    })
  }), t[0] = r) : r = t[0];
  let s;
  t[1] !== n ? (s = WE("span", {
    className: "ui-5mp9sv ui-euugli ui-11wthnw ui-1ja60sm ui-1wd3ewq ui-1mzt3pk",
    children: n
  }), t[1] = n, t[2] = s) : s = t[2];
  let o;
  t[3] !== i ? (o = WE("span", {
    className: "ui-78zum5 ui-2lah0s",
    children: WE(Sr, {
      variant: "outline",
      size: "sm",
      onClick: i,
      children: "Dismiss"
    })
  }), t[3] = i, t[4] = o) : o = t[4];
  let a;
  return t[5] !== s || t[6] !== o ? (a = $Pe("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-883omv ui-9f619 ui-14vqqas ui-1wsuqlk ui-12nagc ui-1tpqehw ui-z9dl7a ui-nuq7ks ui-sag5q8 ui-f18ygs ui-ur7f20 ui-1buh4up ui-1lsdope",
    role: "status",
    children: [r, s, o]
  }), t[5] = s, t[6] = o, t[7] = a) : a = t[7], a;
}
var u4s,
  iSu = W({
    "MarketplaceAccessSection.js"() {
      "use strict";

      I(), Ac(), u6i(), D6s(), Vyu(), LJe(), fRn(), ZOl(), _Fl(), $6(), dxn(), C2(), ip(), pw(), pF(), kX(), u4s = "Repo sync is unable to complete. Access will continue being served from GitHub.";
    }
  });
import { jsx as b6i, jsxs as rSu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as B1v } from "./react-runtime/react/esm-compiler-runtime-production.js";