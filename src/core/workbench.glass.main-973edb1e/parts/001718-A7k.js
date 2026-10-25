function A7k(t) {
  const e = NVt(154),
    {
      item: n,
      showDivider: i,
      editing: r,
      actions: s
    } = t,
    {
      onPluginClick: o,
      resolvePluginForPrimitive: a,
      onOpenPrimitiveSource: l,
      onSaveInlinePrimitive: c,
      onDeleteInlinePrimitive: u,
      onDeletePrimitive: d,
      onPublishSkill: h,
      onCopySkillLink: p,
      onSyncSkill: f,
      onUnpublishSkill: g,
      onToggleTeamRule: _,
      onShowTeamRuleInfo: b,
      onUninstallPlugin: y,
      onInstallPlugin: S,
      copyToClipboard: k
    } = s,
    w = n.kind === "plugin" || n.kind === "marketplacePlugin",
    T = n.kind === "marketplacePlugin",
    I = w ? n.plugin.displayName : n.primitive.name;
  let A;
  e[0] !== w || e[1] !== n.plugin ? (A = w && n.plugin.id.startsWith("user-local:"), e[0] = w, e[1] = n.plugin, e[2] = A) : A = e[2];
  const P = A;
  let M;
  e[3] !== n ? (M = tmf(n), e[3] = n, e[4] = M) : M = e[4];
  const N = M,
    O = r7k(n);
  let U;
  e[5] !== w || e[6] !== n.plugin || e[7] !== n.primitive ? (U = w ? o7k(n.plugin) : i7k(n.primitive), e[5] = w, e[6] = n.plugin, e[7] = n.primitive, e[8] = U) : U = e[8];
  const j = U,
    $ = n.kind === "plugin" && y !== void 0,
    H = n.kind === "primitive" && n.primitive.editableInline === !0,
    W = H,
    z = n.kind === "primitive" && n.primitive.kind === "rule" && n.primitive.scope === "team",
    K = n.kind === "primitive" && !H && n.primitive.deletable === !0 && d !== void 0,
    G = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.scope === "user" && n.primitive.publishedByCurrentUser !== !0 && h !== void 0,
    Y = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.publishedByCurrentUser === !0 && n.primitive.pluginId !== void 0 && f !== void 0,
    Q = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.publishedByCurrentUser === !0 && n.primitive.pluginId !== void 0 && p !== void 0,
    X = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.publishedByCurrentUser === !0 && n.primitive.pluginId !== void 0 && g !== void 0;
  let ee, te, ie;
  e[9] !== n.kind || e[10] !== n.primitive || e[11] !== a ? (te = n.kind === "primitive" ? a?.(n.primitive) : void 0, ee = te !== void 0, ie = te !== void 0 ? xNa(te) : void 0, e[9] = n.kind, e[10] = n.primitive, e[11] = a, e[12] = ee, e[13] = te, e[14] = ie) : (ee = e[12], te = e[13], ie = e[14]);
  const re = ie,
    se = n.kind === "primitive" && n.primitive.teamRuleEnabled !== !1,
    [oe, le] = WIi(!1),
    ce = n.kind === "primitive" ? n.primitive.pendingSkillAction : void 0,
    ae = ce !== void 0,
    de = r || ae;
  let ue;
  e[15] !== H || e[16] !== z || e[17] !== n.kind || e[18] !== n.plugin || e[19] !== n.primitive || e[20] !== l || e[21] !== o || e[22] !== b ? (ue = () => {
    n.kind === "plugin" || n.kind === "marketplacePlugin" ? o(n.plugin) : H ? le(!0) : z && b !== void 0 ? b() : l?.(n.primitive.id, n.primitive.kind);
  }, e[15] = H, e[16] = z, e[17] = n.kind, e[18] = n.plugin, e[19] = n.primitive, e[20] = l, e[21] = o, e[22] = b, e[23] = ue) : ue = e[23];
  const pe = ue;
  let me;
  e[24] !== n.kind || e[25] !== n.plugin || e[26] !== y ? (me = () => {
    n.kind === "plugin" && y?.(n.plugin);
  }, e[24] = n.kind, e[25] = n.plugin, e[26] = y, e[27] = me) : me = e[27];
  const fe = me;
  let be;
  e[28] !== n.kind || e[29] !== n.primitive || e[30] !== u ? (be = () => {
    n.kind === "primitive" && u(n.primitive.id);
  }, e[28] = n.kind, e[29] = n.primitive, e[30] = u, e[31] = be) : be = e[31];
  const ge = be;
  let _e;
  e[32] !== n.kind || e[33] !== n.primitive || e[34] !== d ? (_e = () => {
    n.kind === "primitive" && d?.(n.primitive.id, n.primitive.kind, n.primitive.name);
  }, e[32] = n.kind, e[33] = n.primitive, e[34] = d, e[35] = _e) : _e = e[35];
  const Ee = _e;
  let ye;
  e[36] !== n.kind || e[37] !== n.primitive || e[38] !== _ || e[39] !== se ? (ye = () => {
    n.kind === "primitive" && _?.(n.primitive.id, !se);
  }, e[36] = n.kind, e[37] = n.primitive, e[38] = _, e[39] = se, e[40] = ye) : ye = e[40];
  const Te = ye;
  let Ce;
  e[41] !== k ? (Ce = In => {
    k ? k(In) : navigator.clipboard.writeText(In);
  }, e[41] = k, e[42] = Ce) : Ce = e[42];
  const De = Ce;
  let Re;
  e[43] !== o || e[44] !== te ? (Re = () => {
    te !== void 0 && o(te);
  }, e[43] = o, e[44] = te, e[45] = Re) : Re = e[45];
  const Me = Re;
  let Fe;
  e[46] !== n.kind || e[47] !== n.primitive || e[48] !== h ? (Fe = () => {
    n.kind !== "primitive" || h === void 0 || h(n.primitive);
  }, e[46] = n.kind, e[47] = n.primitive, e[48] = h, e[49] = Fe) : Fe = e[49];
  const we = Fe;
  let $e;
  e[50] !== n.kind || e[51] !== n.primitive || e[52] !== f ? ($e = () => {
    n.kind !== "primitive" || f === void 0 || f(n.primitive);
  }, e[50] = n.kind, e[51] = n.primitive, e[52] = f, e[53] = $e) : $e = e[53];
  const Le = $e;
  let qe;
  e[54] !== n.kind || e[55] !== n.primitive || e[56] !== p ? (qe = () => {
    n.kind === "primitive" && p?.(n.primitive);
  }, e[54] = n.kind, e[55] = n.primitive, e[56] = p, e[57] = qe) : qe = e[57];
  const Ue = qe;
  let Pe;
  e[58] !== n.kind || e[59] !== n.primitive || e[60] !== g ? (Pe = () => {
    n.kind !== "primitive" || g === void 0 || g(n.primitive);
  }, e[58] = n.kind, e[59] = n.primitive, e[60] = g, e[61] = Pe) : Pe = e[61];
  const Oe = Pe,
    Je = H ? "Edit" : z && b !== void 0 ? "Manage in Dashboard" : "Open";
  if (oe && n.kind === "primitive") {
    let In;
    e[62] !== i ? (In = Cc(Kh.row, Kh.rowEditing, i && Kh.rowDivided), e[62] = i, e[63] = In) : In = e[63];
    const en = n.primitive.editableValue ?? "";
    let wn;
    e[64] !== n.primitive.id || e[65] !== c ? (wn = Vn => {
      c(n.primitive.id, Vn), le(!1);
    }, e[64] = n.primitive.id, e[65] = c, e[66] = wn) : wn = e[66];
    let fn;
    e[67] === Symbol.for("react.memo_cache_sentinel") ? (fn = () => le(!1), e[67] = fn) : fn = e[67];
    let xn;
    e[68] !== en || e[69] !== wn ? (xn = b1(E7k, {
      value: en,
      onSave: wn,
      onCancel: fn
    }), e[68] = en, e[69] = wn, e[70] = xn) : xn = e[70];
    let di;
    return e[71] !== In || e[72] !== xn ? (di = b1("div", {
      ...In,
      children: xn
    }), e[71] = In, e[72] = xn, e[73] = di) : di = e[73], di;
  }
  let it;
  e[74] !== i ? (it = Cc(Kh.row, i && Kh.rowDivided), e[74] = i, e[75] = it) : it = e[75];
  const rt = w ? "plugin" : n.primitive.kind;
  let Ke;
  e[76] !== $ || e[77] !== r || e[78] !== fe || e[79] !== I ? (Ke = r && $ && b1(co, {
    icon: "trash",
    variant: "ghost",
    size: "sm",
    "aria-label": `Remove ${I}`,
    onClick: fe,
    className: Cc(Kh.rowRemove).className
  }), e[76] = $, e[77] = r, e[78] = fe, e[79] = I, e[80] = Ke) : Ke = e[80];
  let nt;
  e[81] === Symbol.for("react.memo_cache_sentinel") ? (nt = Cc(Kh.rowMain), e[81] = nt) : nt = e[81];
  let ze;
  e[82] === Symbol.for("react.memo_cache_sentinel") ? (ze = Cc(Kh.rowOpenIcon), e[82] = ze) : ze = e[82];
  let ct;
  e[83] !== w ? (ct = Cc(Kh.rowIcon, !w && Kh.rowIconPrimitive), e[83] = w, e[84] = ct) : ct = e[84];
  let ht;
  e[85] !== w || e[86] !== n.plugin || e[87] !== n.primitive || e[88] !== re ? (ht = w ? Z8(n.plugin, 28) : b1(k7k, {
    kind: n.primitive.kind,
    pluginLogoUrl: re
  }, re ?? ""), e[85] = w, e[86] = n.plugin, e[87] = n.primitive, e[88] = re, e[89] = ht) : ht = e[89];
  let xe;
  e[90] !== ct || e[91] !== ht ? (xe = b1("div", {
    ...ct,
    children: ht
  }), e[90] = ct, e[91] = ht, e[92] = xe) : xe = e[92];
  let lt;
  e[93] !== pe || e[94] !== de || e[95] !== xe ? (lt = b1("button", {
    type: "button",
    ...ze,
    onClick: pe,
    disabled: de,
    tabIndex: -1,
    "aria-hidden": !0,
    children: xe
  }), e[93] = pe, e[94] = de, e[95] = xe, e[96] = lt) : lt = e[96];
  let He;
  e[97] === Symbol.for("react.memo_cache_sentinel") ? (He = Cc(Kh.rowText), e[97] = He) : He = e[97];
  let Ne;
  e[98] === Symbol.for("react.memo_cache_sentinel") ? (Ne = Cc(Kh.rowOpenTitle), e[98] = Ne) : Ne = e[98];
  let tt;
  e[99] === Symbol.for("react.memo_cache_sentinel") ? (tt = Cc(Kh.rowTitle), e[99] = tt) : tt = e[99];
  const ot = ae ? "tertiary" : "primary";
  let gt;
  e[100] !== I || e[101] !== ot ? (gt = b1(Jt, {
    size: "md",
    color: ot,
    truncate: !0,
    children: I
  }), e[100] = I, e[101] = ot, e[102] = gt) : gt = e[102];
  let pt;
  e[103] !== ce ? (pt = ce !== void 0 && b1($t, {
    name: "circle-dashed",
    modifier: "spin",
    size: "xs",
    "aria-label": vmf[ce]
  }), e[103] = ce, e[104] = pt) : pt = e[104];
  let mt;
  e[105] !== P ? (mt = P ? ["Local"] : [], e[105] = P, e[106] = mt) : mt = e[106];
  let bt;
  e[107] !== n.kind || e[108] !== n.primitive ? (bt = n.kind === "primitive" && n.primitive.publishedByCurrentUser === !0 ? ["Published"] : [], e[107] = n.kind, e[108] = n.primitive, e[109] = bt) : bt = e[109];
  let It;
  e[110] !== mt || e[111] !== bt ? (It = b1(pqr, {
    labels: [...mt, ...bt]
  }), e[110] = mt, e[111] = bt, e[112] = It) : It = e[112];
  let Et;
  e[113] !== w || e[114] !== n.plugin ? (Et = w && b1(ECn, {
    capabilities: n.plugin.capabilities ?? []
  }), e[113] = w, e[114] = n.plugin, e[115] = Et) : Et = e[115];
  let Tt;
  e[116] !== gt || e[117] !== pt || e[118] !== It || e[119] !== Et ? (Tt = bJ("div", {
    ...tt,
    children: [gt, pt, It, Et]
  }), e[116] = gt, e[117] = pt, e[118] = It, e[119] = Et, e[120] = Tt) : Tt = e[120];
  let Gt;
  e[121] !== j || e[122] !== N ? (Gt = N === void 0 && j !== void 0 && j !== "" && b1(Jt, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    children: j
  }), e[121] = j, e[122] = N, e[123] = Gt) : Gt = e[123];
  let jt;
  e[124] !== pe || e[125] !== I || e[126] !== de || e[127] !== Tt || e[128] !== Gt ? (jt = bJ("button", {
    type: "button",
    ...Ne,
    onClick: pe,
    disabled: de,
    "aria-label": I,
    children: [Tt, Gt]
  }), e[124] = pe, e[125] = I, e[126] = de, e[127] = Tt, e[128] = Gt, e[129] = jt) : jt = e[129];
  let Ft;
  e[130] !== De || e[131] !== r || e[132] !== pe || e[133] !== de || e[134] !== N ? (Ft = N !== void 0 && bJ("div", {
    ...Cc(Kh.rowLoadErrorByline),
    children: [b1(Cs, {
      content: b1("div", {
        ...Cc(Kh.loadErrorTooltip),
        children: N.details
      }),
      placement: "top",
      children: b1("button", {
        type: "button",
        ...Cc(Kh.loadErrorLabel),
        "aria-label": "Copy error details",
        disabled: r,
        onClick: In => {
          In.stopPropagation(), De(N.details);
        },
        children: N.label
      })
    }), b1("button", {
      type: "button",
      ...Cc(Kh.rowOpenBylineFiller),
      onClick: pe,
      disabled: de,
      tabIndex: -1,
      "aria-hidden": !0
    })]
  }), e[130] = De, e[131] = r, e[132] = pe, e[133] = de, e[134] = N, e[135] = Ft) : Ft = e[135];
  let Wt;
  e[136] !== jt || e[137] !== Ft ? (Wt = bJ("div", {
    ...He,
    children: [jt, Ft]
  }), e[136] = jt, e[137] = Ft, e[138] = Wt) : Wt = e[138];
  let nn;
  e[139] !== lt || e[140] !== Wt ? (nn = bJ("div", {
    ...nt,
    children: [lt, Wt]
  }), e[139] = lt, e[140] = Wt, e[141] = nn) : nn = e[141];
  let tn;
  e[142] !== T || e[143] !== n.plugin || e[144] !== S ? (tn = T && b1("div", {
    ...Cc(Kh.rowAction),
    children: b1(x7k, {
      plugin: n.plugin,
      onInstallPlugin: S
    })
  }), e[142] = T, e[143] = n.plugin, e[144] = S, e[145] = tn) : tn = e[145];
  const gn = !w && bJ("div", {
    ...Cc(Kh.rowAction, Kh.rowActionGroup),
    children: [O !== void 0 && b1(Cs, {
      content: b1("div", {
        ...Cc(Kh.warningsTooltip),
        children: O.map(R7k)
      }),
      placement: "top",
      children: b1(co, {
        icon: "warning",
        tone: "warning",
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy skill warnings",
        disabled: r,
        onClick: () => De(O.join(`
`))
      })
    }), z && n.kind === "primitive" && (n.primitive.teamRuleRequired === !0 ? b1(Jt, {
      size: "sm",
      color: "tertiary",
      children: "Required"
    }) : _ !== void 0 ? b1(Tv, {
      size: "sm",
      checked: se,
      onCheckedChange: Te,
      "aria-label": `${se ? "Disable" : "Enable"} ${I}`
    }) : null), bJ(mn, {
      children: [b1(mn.Trigger, {
        disabled: ae,
        children: b1(co, {
          icon: "ellipsis",
          variant: "ghost",
          size: "sm",
          disabled: ae,
          "aria-label": `${I} options`
        })
      }), bJ(mn.Content, {
        "aria-label": `${I} options`,
        children: [b1(mn.Item, {
          onSelect: pe,
          children: Je
        }), ee && b1(mn.Item, {
          onSelect: Me,
          children: "Go to Plugin"
        }), G && b1(mn.Item, {
          onSelect: we,
          children: "Publish Skill"
        }), Y && b1(mn.Item, {
          onSelect: Le,
          children: "Sync changes"
        }), Q && b1(mn.Item, {
          onSelect: Ue,
          children: "Copy link"
        }), X && b1(mn.Item, {
          onSelect: Oe,
          children: "Unpublish Skill"
        }), W && b1(mn.Item, {
          onSelect: ge,
          children: "Delete"
        }), K && b1(mn.Item, {
          onSelect: Ee,
          children: "Delete"
        })]
      })]
    })]
  });
  let Tn;
  return e[146] !== I || e[147] !== it || e[148] !== rt || e[149] !== Ke || e[150] !== nn || e[151] !== tn || e[152] !== gn ? (Tn = bJ("div", {
    ...it,
    "data-customize-manage-row": I,
    "data-customize-manage-kind": rt,
    children: [Ke, nn, tn, gn]
  }), e[146] = I, e[147] = it, e[148] = rt, e[149] = Ke, e[150] = nn, e[151] = tn, e[152] = gn, e[153] = Tn) : Tn = e[153], Tn;
}
function R7k(t) {
  return b1("div", {
    children: t
  }, t);
}
var gmf,
  vmf,
  Kos = L({
    "CustomizeManageGroups.js"() {
      "use strict";

      E(), Rt(), H4(), Nat(), Lat(), Vos(), gmf = /\/(skills|rules|subagents|commands|hooks)\//g, vmf = {
        publish: "Publishing",
        sync: "Syncing changes",
        unpublish: "Unpublishing"
      };
    }
  });
import { jsx as Ew, jsxs as tle, Fragment as Yos } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DAn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as P7k } from "./react-runtime/react/esm-index-production.js";
function M7k(t) {
  const e = DAn(14),
    {
      hooks: n,
      isLoading: i,
      query: r,
      actions: s,
      log: o,
      logDetailsEnabled: a,
      onClearLog: l,
      onOpenConfig: c,
      onOpenDocsUrl: u
    } = t;
  let d;
  if (e[0] !== s || e[1] !== n || e[2] !== i || e[3] !== c || e[4] !== u || e[5] !== r) {
    const f = h7k(n),
      g = jos(f.length);
    d = i ? Ew(Bol, {}) : n.length === 0 && r ? Ew(UIi, {
      message: `No hooks match "${r}".`
    }) : n.length === 0 ? Ew(qos, {
      title: m4e.hooks.title,
      description: m4e.hooks.description,
      docsUrl: m4e.hooks.docsUrl,
      onOpenConfig: c,
      onOpenDocsUrl: u
    }) : f.map(_ => Ew(D7k, {
      group: _,
      actions: s,
      visibleLimit: g
    }, _.key)), e[0] = s, e[1] = n, e[2] = i, e[3] = c, e[4] = u, e[5] = r, e[6] = d;
  } else d = e[6];
  let h;
  e[7] !== o || e[8] !== a || e[9] !== l ? (h = Ew(N7k, {
    log: o,
    detailsEnabled: a,
    onClearLog: l
  }), e[7] = o, e[8] = a, e[9] = l, e[10] = h) : h = e[10];
  let p;
  return e[11] !== d || e[12] !== h ? (p = tle(Yos, {
    children: [d, h]
  }), e[11] = d, e[12] = h, e[13] = p) : p = e[13], p;
}
function D7k(t) {
  const e = DAn(12),
    {
      group: n,
      actions: i,
      visibleLimit: r
    } = t,
    {
      onOpenHookConfig: s
    } = i,
    o = n.canOpenConfig && s !== void 0;
  let a;
  e[0] !== o || e[1] !== n.key || e[2] !== s ? (a = o ? Ew("div", {
    ...Cc(Kh.groupActions),
    children: Ew(Fn, {
      variant: "outline",
      tone: "secondary",
      size: "md",
      rounded: !0,
      onClick: () => s(n.key),
      leadingIcon: "file-arrow-right-up",
      children: "Open config"
    })
  }) : void 0, e[0] = o, e[1] = n.key, e[2] = s, e[3] = a) : a = e[3];
  const l = a;
  let c;
  e[4] !== i ? (c = (d, h) => Ew(_mf, {
    hook: d,
    showDivider: h > 0,
    actions: i
  }, d.id), e[4] = i, e[5] = c) : c = e[5];
  let u;
  return e[6] !== n.hooks || e[7] !== n.title || e[8] !== l || e[9] !== c || e[10] !== r ? (u = Ew(HIi, {
    title: n.title,
    items: n.hooks,
    visibleLimit: r,
    headerActions: l,
    renderRow: c
  }), e[6] = n.hooks, e[7] = n.title, e[8] = l, e[9] = c, e[10] = r, e[11] = u) : u = e[11], u;
}
function _mf(t) {
  const e = DAn(27),
    {
      hook: n,
      showDivider: i,
      actions: r
    } = t,
    {
      onOpenHookConfig: s
    } = r,
    o = n.canOpenConfig && s !== void 0;
  let a;
  e[0] !== o || e[1] !== n.sourceKey || e[2] !== s ? (a = () => {
    o && s(n.sourceKey);
  }, e[0] = o, e[1] = n.sourceKey, e[2] = s, e[3] = a) : a = e[3];
  const l = a;
  let c, u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (c = Ew("div", {
    ...Cc(Kh.rowIcon, Kh.rowIconPrimitive),
    children: Ew($t, {
      name: "file-code",
      size: "sm",
      "aria-hidden": !0
    })
  }), u = Cc(Kh.rowText), e[4] = c, e[5] = u) : (c = e[4], u = e[5]);
  let d;
  e[6] !== n.step ? (d = Ew(Jt, {
    size: "md",
    color: "primary",
    truncate: !0,
    children: n.step
  }), e[6] = n.step, e[7] = d) : d = e[7];
  let h;
  e[8] !== n.label ? (h = n.label !== "" && Ew(Jt, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    children: n.label
  }), e[8] = n.label, e[9] = h) : h = e[9];
  let p;
  e[10] !== d || e[11] !== h ? (p = tle(Yos, {
    children: [c, tle("div", {
      ...u,
      children: [d, h]
    })]
  }), e[10] = d, e[11] = h, e[12] = p) : p = e[12];
  const f = p;
  let g;
  e[13] !== i ? (g = Cc(Kh.row, i && Kh.rowDivided), e[13] = i, e[14] = g) : g = e[14];
  let _;
  e[15] !== o || e[16] !== l || e[17] !== f ? (_ = o ? Ew("button", {
    type: "button",
    ...Cc(Kh.rowBody),
    onClick: l,
    children: f
  }) : Ew("div", {
    ...Cc(Kh.rowBody, Kh.rowBodyStatic),
    children: f
  }), e[15] = o, e[16] = l, e[17] = f, e[18] = _) : _ = e[18];
  let b;
  e[19] !== o || e[20] !== n.step || e[21] !== l ? (b = o && Ew("div", {
    ...Cc(Kh.rowAction),
    children: tle(mn, {
      children: [Ew(mn.Trigger, {
        children: Ew(co, {
          icon: "ellipsis",
          variant: "ghost",
          size: "sm",
          "aria-label": `${n.step} options`
        })
      }), Ew(mn.Content, {
        placement: "bottom-end",
        width: 180,
        "aria-label": `${n.step} options`,
        children: Ew(mn.Item, {
          onSelect: l,
          children: "Open config"
        })
      })]
    })
  }), e[19] = o, e[20] = n.step, e[21] = l, e[22] = b) : b = e[22];
  let y;
  return e[23] !== g || e[24] !== _ || e[25] !== b ? (y = tle("div", {
    ...g,
    children: [_, b]
  }), e[23] = g, e[24] = _, e[25] = b, e[26] = y) : y = e[26], y;
}
function N7k(t) {
  const e = DAn(20),
    {
      log: n,
      detailsEnabled: i,
      onClearLog: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Cc(Kh.groupActions), e[0] = s) : s = e[0];
  const o = n.length === 0 || r === void 0;
  let a;
  e[1] !== r ? (a = () => r?.(), e[1] = r, e[2] = a) : a = e[2];
  let l;
  e[3] !== o || e[4] !== a ? (l = Ew("div", {
    ...s,
    children: Ew(Fn, {
      variant: "outline",
      tone: "secondary",
      size: "md",
      rounded: !0,
      disabled: o,
      onClick: a,
      leadingIcon: "trash",
      children: "Clear log"
    })
  }), e[3] = o, e[4] = a, e[5] = l) : l = e[5];
  const c = l;
  if (n.length === 0) {
    let h, p, f;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = Cc(Kh.group), p = Cc(Kh.groupHeader), f = tle("div", {
      ...Cc(Kh.groupTitle),
      children: [Ew(Jt, {
        size: "md",
        weight: "medium",
        color: "primary",
        children: "Execution Log"
      }), Ew(Jt, {
        size: "md",
        color: "tertiary",
        children: "0"
      })]
    }), e[6] = h, e[7] = p, e[8] = f) : (h = e[6], p = e[7], f = e[8]);
    let g;
    e[9] !== c ? (g = tle("div", {
      ...p,
      children: [f, c]
    }), e[9] = c, e[10] = g) : g = e[10];
    let _;
    e[11] === Symbol.for("react.memo_cache_sentinel") ? (_ = tle("div", {
      ...Cc(Kh.empty),
      children: [Ew(Jt, {
        size: "md",
        weight: "medium",
        color: "primary",
        children: "No hook executions yet"
      }), Ew(Jt, {
        size: "sm",
        color: "secondary",
        children: "Hooks that run during the agent's loop will show up here."
      })]
    }), e[11] = _) : _ = e[11];
    let b;
    return e[12] !== g ? (b = tle("section", {
      ...h,
      children: [g, _]
    }), e[12] = g, e[13] = b) : b = e[13], b;
  }
  let u;
  e[14] !== i ? (u = (h, p) => Ew(L7k, {
    entry: h,
    showDivider: p > 0,
    detailsEnabled: i
  }, h.id), e[14] = i, e[15] = u) : u = e[15];
  let d;
  return e[16] !== c || e[17] !== n || e[18] !== u ? (d = Ew(HIi, {
    title: "Execution Log",
    items: n,
    headerActions: c,
    renderRow: u
  }), e[16] = c, e[17] = n, e[18] = u, e[19] = d) : d = e[19], d;
}
function L7k(t) {
  const e = DAn(37),
    {
      entry: n,
      showDivider: i,
      detailsEnabled: r
    } = t,
    [s, o] = P7k(!1);
  let a, l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = Ew("div", {
    ...Cc(Kh.rowIcon, Kh.rowIconPrimitive),
    children: Ew($t, {
      name: "file-code",
      size: "sm",
      "aria-hidden": !0
    })
  }), l = Cc(Kh.rowText), e[0] = a, e[1] = l) : (a = e[0], l = e[1]);
  let c;
  e[2] !== n.step ? (c = Ew(Jt, {
    size: "md",
    color: "primary",
    truncate: !0,
    children: n.step
  }), e[2] = n.step, e[3] = c) : c = e[3];
  let u;
  e[4] !== n.label ? (u = n.label !== "" && Ew(Jt, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    children: n.label
  }), e[4] = n.label, e[5] = u) : u = e[5];
  let d;
  e[6] !== c || e[7] !== u ? (d = tle("div", {
    ...l,
    children: [c, u]
  }), e[6] = c, e[7] = u, e[8] = d) : d = e[8];
  let h;
  e[9] !== r || e[10] !== n || e[11] !== s ? (h = Ew(B7k, {
    entry: n,
    expanded: s,
    showChevron: r
  }), e[9] = r, e[10] = n, e[11] = s, e[12] = h) : h = e[12];
  let p;
  e[13] !== d || e[14] !== h ? (p = tle(Yos, {
    children: [a, d, h]
  }), e[13] = d, e[14] = h, e[15] = p) : p = e[15];
  const f = p;
  let g;
  e[16] !== i ? (g = Cc(Kh.row, i && Kh.rowDivided), e[16] = i, e[17] = g) : g = e[17];
  let _;
  e[18] !== r || e[19] !== s || e[20] !== f ? (_ = r ? Ew("button", {
    type: "button",
    ...Cc(Kh.rowBody),
    "aria-expanded": s,
    onClick: () => o(F7k),
    children: f
  }) : Ew("div", {
    ...Cc(Kh.rowBody, Kh.rowBodyStatic),
    children: f
  }), e[18] = r, e[19] = s, e[20] = f, e[21] = _) : _ = e[21];
  let b;
  e[22] !== g || e[23] !== _ ? (b = Ew("div", {
    ...g,
    children: _
  }), e[22] = g, e[23] = _, e[24] = b) : b = e[24];
  const y = !r || !s,
    S = !r || !s || void 0;
  let k;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (k = Cc(Kh.logDetailPanel), e[25] = k) : k = e[25];
  let w;
  e[26] !== n.detailSections ? (w = n.detailSections.map(O7k), e[26] = n.detailSections, e[27] = w) : w = e[27];
  let T;
  e[28] !== w ? (T = Ew("div", {
    ...k,
    children: w
  }), e[28] = w, e[29] = T) : T = e[29];
  let I;
  e[30] !== y || e[31] !== S || e[32] !== T ? (I = Ew(Qrt, {
    collapsed: y,
    "aria-hidden": S,
    children: T
  }), e[30] = y, e[31] = S, e[32] = T, e[33] = I) : I = e[33];
  let A;
  return e[34] !== b || e[35] !== I ? (A = tle(Yos, {
    children: [b, I]
  }), e[34] = b, e[35] = I, e[36] = A) : A = e[36], A;
}
function O7k(t) {
  const e = t.title === "Error Output";
  return tle("div", {
    ...Cc(Kh.logDetailSection),
    children: [tle(Jt, {
      size: "sm",
      weight: "medium",
      color: e ? "red" : "primary",
      children: [t.title, ":"]
    }), Ew("pre", {
      ...Cc(Kh.logDetailBody, e && Kh.logDetailBodyError),
      children: t.body
    })]
  }, t.title);
}
function F7k(t) {
  return !t;
}
function B7k(t) {
  const e = DAn(21),
    {
      entry: n,
      expanded: i,
      showChevron: r
    } = t;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Cc(Kh.logMeta), e[0] = s) : s = e[0];
  let o;
  e[1] !== n.errorMessage || e[2] !== n.hasError ? (o = n.hasError && n.errorMessage !== void 0 && Ew(Cs, {
    content: n.errorMessage,
    placement: "top",
    children: Ew("span", {
      ...Cc(Kh.logError),
      role: "img",
      "aria-label": "Hook execution error",
      children: Ew($t, {
        name: "warning",
        size: "xs",
        "aria-hidden": !0
      })
    })
  }), e[1] = n.errorMessage, e[2] = n.hasError, e[3] = o) : o = e[3];
  let a;
  e[4] !== n.transportMode ? (a = n.transportMode !== void 0 && n.transportMode !== "" && Ew(Jt, {
    size: "sm",
    color: "tertiary",
    children: n.transportMode
  }), e[4] = n.transportMode, e[5] = a) : a = e[5];
  let l;
  e[6] !== n.durationMs ? (l = tle(Jt, {
    size: "sm",
    color: "tertiary",
    children: [n.durationMs, "ms"]
  }), e[6] = n.durationMs, e[7] = l) : l = e[7];
  let c;
  e[8] !== n.timestamp ? (c = U7k(n.timestamp), e[8] = n.timestamp, e[9] = c) : c = e[9];
  let u;
  e[10] !== c ? (u = Ew(Jt, {
    size: "sm",
    color: "tertiary",
    children: c
  }), e[10] = c, e[11] = u) : u = e[11];
  let d;
  e[12] !== i || e[13] !== r ? (d = r && Ew($t, {
    name: i ? "chevron-up" : "chevron-down",
    size: "xs",
    "aria-hidden": !0
  }), e[12] = i, e[13] = r, e[14] = d) : d = e[14];
  let h;
  return e[15] !== o || e[16] !== a || e[17] !== l || e[18] !== u || e[19] !== d ? (h = tle("div", {
    ...s,
    children: [o, a, l, u, d]
  }), e[15] = o, e[16] = a, e[17] = l, e[18] = u, e[19] = d, e[20] = h) : h = e[20], h;
}
function U7k(t) {
  return new Date(t).toLocaleTimeString();
}
var bmf = L({
  "CustomizeManageHooks.js"() {
    "use strict";

    E(), Rt(), H4(), Nat(), Lat(), jIi(), Vos(), Kos();
  }
});
function j7k(t) {
  if (t.startsWith("https://www.google.com/s2/favicons?")) try {
    const e = new URL(t);
    if (e.hostname !== "www.google.com" || e.pathname !== "/s2/favicons") return;
    const n = e.searchParams.get("sz");
    if (!n) return;
    const i = Number(n);
    return Number.isFinite(i) ? i : void 0;
  } catch {
    return;
  }
}
function $7k(t) {
  if (!t.src) return !1;
  const e = j7k(t.src);
  return e === void 0 || e < ymf ? !1 : t.naturalWidth <= Uol && t.naturalHeight <= Uol;
}
var ymf,
  Uol,
  H7k = L({
    "googleFaviconFallback.js"() {
      "use strict";

      E(), ymf = 32, Uol = 16;
    }
  });
import { jsx as iEt, jsxs as Smf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as W7k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function jol(t) {
  return t.kind === "project" ? `project:${t.workspaceId}` : t.kind;
}
function kmf(t) {
  const e = W7k(28),
    {
      targets: n,
      onSelect: i,
      children: r
    } = t;
  let s, o, a, l, c, u, d, h;
  if (e[0] !== r || e[1] !== i || e[2] !== n) {
    const g = n.filter(z7k),
      _ = n.filter(q7k),
      b = n.filter(G7k);
    o = mn, e[11] !== r ? (h = iEt(mn.Trigger, {
      children: r
    }), e[11] = r, e[12] = h) : h = e[12], s = mn.Content, a = "Create destinations", l = 272;
    let y;
    e[13] !== i ? (y = k => iEt(mn.Item, {
      description: k.description,
      leading: iEt($t, {
        "aria-hidden": !0,
        color: "tertiary",
        name: "cloud",
        size: "sm"
      }),
      onSelect: () => i(k),
      children: k.label
    }, jol(k)), e[13] = i, e[14] = y) : y = e[14], c = g.map(y);
    let S;
    e[15] !== i ? (S = k => iEt(mn.Item, {
      description: k.description,
      leading: iEt($t, {
        "aria-hidden": !0,
        color: "tertiary",
        name: Mol({
          kind: "user"
        }),
        size: "sm"
      }),
      onSelect: () => i(k),
      children: k.label
    }, jol(k)), e[15] = i, e[16] = S) : S = e[16], u = _.map(S), d = b.length > 0 ? iEt(mn.Section, {
      title: "Workspaces",
      children: b.map(k => iEt(mn.Item, {
        description: k.description,
        leading: iEt($t, {
          "aria-hidden": !0,
          color: "tertiary",
          name: Mol({
            kind: "workspace",
            id: k.workspaceId
          }),
          size: "sm"
        }),
        onSelect: () => i(k),
        children: k.label
      }, jol(k)))
    }) : null, e[0] = r, e[1] = i, e[2] = n, e[3] = s, e[4] = o, e[5] = a, e[6] = l, e[7] = c, e[8] = u, e[9] = d, e[10] = h;
  } else s = e[3], o = e[4], a = e[5], l = e[6], c = e[7], u = e[8], d = e[9], h = e[10];
  let p;
  e[17] !== s || e[18] !== a || e[19] !== l || e[20] !== c || e[21] !== u || e[22] !== d ? (p = Smf(s, {
    "aria-label": a,
    width: l,
    children: [c, u, d]
  }), e[17] = s, e[18] = a, e[19] = l, e[20] = c, e[21] = u, e[22] = d, e[23] = p) : p = e[23];
  let f;
  return e[24] !== o || e[25] !== h || e[26] !== p ? (f = Smf(o, {
    children: [h, p]
  }), e[24] = o, e[25] = h, e[26] = p, e[27] = f) : f = e[27], f;
}
function G7k(t) {
  return t.kind === "project";
}
function q7k(t) {
  return t.kind === "user";
}
function z7k(t) {
  return t.kind === "account";
}
var V7k = L({
  "McpCreateDestinationMenu.js"() {
    "use strict";

    E(), Rt(), Lat();
  }
});
import { jsx as MM, jsxs as rEt, Fragment as wmf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NAn } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Cmf, useRef as K7k } from "./react-runtime/react/esm-index-production.js";
function Y7k(t) {
  const e = NAn(4),
    {
      iconUrl: n
    } = t,
    [i, r] = Cmf(null),
    [s, o] = Cmf(n),
    a = K7k(null);
  n !== s && (o(n), r(null));
  const l = n !== void 0 && n !== "" && i !== n;
  let c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = Cc(Kh.rowIcon, Kh.rowIconPrimitive), e[0] = c) : c = e[0];
  let u;
  return e[1] !== n || e[2] !== l ? (u = MM("div", {
    ...c,
    children: l ? MM("img", {
      ref: a,
      src: n,
      alt: "",
      draggable: !1,
      className: "cursor-ui-h8yej3 cursor-ui-5yr21d cursor-ui-19kjcj4 cursor-ui-1lliihq",
      onError: d => {
        d.currentTarget === a.current && r(n ?? null);
      },
      onLoad: d => {
        d.currentTarget === a.current && $7k({
          src: n,
          naturalWidth: d.currentTarget.naturalWidth,
          naturalHeight: d.currentTarget.naturalHeight
        }) && r(n ?? null);
      }
    }) : MM($t, {
      name: "logo-mcp",
      size: "sm",
      "aria-hidden": !0
    })
  }), e[1] = n, e[2] = l, e[3] = u) : u = e[3], u;
}
function X7k(t) {
  const e = NAn(32),
    {
      servers: n,
      isLoading: i,
      groupBy: r,
      sortBy: s,
      teamDisplayName: o,
      workspaceName: a,
      query: l,
      unfilteredServerCount: c,
      actions: u,
      createAction: d,
      onBrowse: h,
      onOpenDocsUrl: p
    } = t;
  if (i) {
    let b;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (b = MM(Bol, {}), e[0] = b) : b = e[0], b;
  }
  if (n.length === 0) {
    if (l !== "" && (c ?? 0) > 0) {
      const k = `No MCP servers match "${l}".`;
      let w;
      e[1] !== k ? (w = MM(UIi, {
        message: k
      }), e[1] = k, e[2] = w) : w = e[2];
      let T;
      e[3] !== d ? (T = d !== void 0 ? MM(Tmf, {
        createAction: d
      }) : null, e[3] = d, e[4] = T) : T = e[4];
      let I;
      return e[5] !== w || e[6] !== T ? (I = rEt(wmf, {
        children: [w, T]
      }), e[5] = w, e[6] = T, e[7] = I) : I = e[7], I;
    }
    if (l !== "") {
      const k = `No MCP servers match "${l}".`;
      let w;
      return e[8] !== k ? (w = MM(UIi, {
        message: k
      }), e[8] = k, e[9] = w) : w = e[9], w;
    }
    const b = d?.type === "direct" ? d.onNew : void 0;
    let y;
    e[10] !== d ? (y = d?.type === "menu" ? MM(kmf, {
      onSelect: d.onSelect,
      targets: d.targets,
      children: MM(Fn, {
        size: "md",
        variant: "secondary",
        leadingIcon: "add",
        children: "New"
      })
    }) : void 0, e[10] = d, e[11] = y) : y = e[11];
    let S;
    return e[12] !== h || e[13] !== p || e[14] !== b || e[15] !== y ? (S = MM(qos, {
      title: m4e.mcps.title,
      description: m4e.mcps.description,
      docsUrl: m4e.mcps.docsUrl,
      onNew: b,
      onBrowse: h,
      onOpenDocsUrl: p,
      primaryAction: y
    }), e[12] = h, e[13] = p, e[14] = b, e[15] = y, e[16] = S) : S = e[16], S;
  }
  let f;
  if (e[17] !== u || e[18] !== r || e[19] !== l || e[20] !== n || e[21] !== s || e[22] !== o || e[23] !== a) {
    let b;
    e[25] !== l ? (b = l.trim(), e[25] = l, e[26] = b) : b = e[26];
    const y = p7k(n, r, s, o, a, "Team MCPs", b !== ""),
      S = jos(y.length);
    f = y.map(k => MM(Emf, {
      group: k,
      actions: u,
      visibleLimit: S,
      showSourceLabel: r === "status"
    }, k.key)), e[17] = u, e[18] = r, e[19] = l, e[20] = n, e[21] = s, e[22] = o, e[23] = a, e[24] = f;
  } else f = e[24];
  let g;
  e[27] !== d ? (g = d !== void 0 ? MM(Tmf, {
    createAction: d
  }) : null, e[27] = d, e[28] = g) : g = e[28];
  let _;
  return e[29] !== f || e[30] !== g ? (_ = rEt(wmf, {
    children: [f, g]
  }), e[29] = f, e[30] = g, e[31] = _) : _ = e[31], _;
}
function Q7k(t) {
  const e = NAn(8),
    {
      servers: n,
      actions: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Cc(Kh.card), e[0] = r) : r = e[0];
  let s;
  if (e[1] !== i || e[2] !== n) {
    let a;
    e[4] !== i ? (a = (l, c) => MM(Imf, {
      server: l,
      showDivider: c > 0,
      actions: i,
      showSourceLabel: !1
    }, l.id), e[4] = i, e[5] = a) : a = e[5], s = n.map(a), e[1] = i, e[2] = n, e[3] = s;
  } else s = e[3];
  let o;
  return e[6] !== s ? (o = MM("div", {
    ...r,
    children: s
  }), e[6] = s, e[7] = o) : o = e[7], o;
}
function Tmf(t) {
  const e = NAn(11),
    {
      createAction: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = Cc(Kh.mcpNewRow), e[0] = i) : i = e[0];
  const r = n.type === "direct" ? n.onNew : void 0;
  let s, o;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = MM("div", {
    ...Cc(Kh.rowIcon, Kh.rowIconPrimitive),
    children: MM($t, {
      name: "add",
      size: "sm",
      "aria-hidden": !0
    })
  }), o = rEt("div", {
    ...Cc(Kh.rowText),
    children: [MM(Jt, {
      size: "md",
      color: "primary",
      children: "New MCP Server"
    }), MM(Jt, {
      size: "sm",
      color: "tertiary",
      children: "Add a Custom MCP Server"
    })]
  }), e[1] = s, e[2] = o) : (s = e[1], o = e[2]);
  let a;
  e[3] !== r ? (a = rEt("button", {
    type: "button",
    ...i,
    onClick: r,
    children: [s, o]
  }), e[3] = r, e[4] = a) : a = e[4];
  const l = a;
  let c;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (c = Cc(Kh.card), e[5] = c) : c = e[5];
  let u;
  return e[6] !== n.onSelect || e[7] !== n.targets || e[8] !== n.type || e[9] !== l ? (u = MM("div", {
    ...c,
    children: n.type === "menu" ? MM(kmf, {
      onSelect: n.onSelect,
      targets: n.targets,
      children: l
    }) : l
  }), e[6] = n.onSelect, e[7] = n.targets, e[8] = n.type, e[9] = l, e[10] = u) : u = e[10], u;
}
function Emf(t) {
  const e = NAn(8),
    {
      group: n,
      actions: i,
      visibleLimit: r,
      showSourceLabel: s
    } = t;
  let o;
  e[0] !== i || e[1] !== s ? (o = (l, c) => MM(Imf, {
    server: l,
    showDivider: c > 0,
    actions: i,
    showSourceLabel: s
  }, l.id), e[0] = i, e[1] = s, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n.servers || e[4] !== n.title || e[5] !== o || e[6] !== r ? (a = MM(HIi, {
    title: n.title,
    items: n.servers,
    visibleLimit: r,
    renderRow: o
  }), e[3] = n.servers, e[4] = n.title, e[5] = o, e[6] = r, e[7] = a) : a = e[7], a;
}