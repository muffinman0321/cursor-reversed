function Zm_(e) {
  const t = J0t(154),
    {
      item: n,
      showDivider: i,
      editing: r,
      actions: s
    } = e,
    {
      onPluginClick: o,
      resolvePluginForPrimitive: a,
      onOpenPrimitiveSource: c,
      onSaveInlinePrimitive: l,
      onDeleteInlinePrimitive: u,
      onDeletePrimitive: h,
      onPublishSkill: p,
      onCopySkillLink: g,
      onSyncSkill: f,
      onUnpublishSkill: v,
      onToggleTeamRule: b,
      onShowTeamRuleInfo: y,
      onUninstallPlugin: w,
      onInstallPlugin: E,
      copyToClipboard: x
    } = s,
    A = n.kind === "plugin" || n.kind === "marketplacePlugin",
    M = n.kind === "marketplacePlugin",
    D = A ? n.plugin.displayName : n.primitive.name;
  let L;
  t[0] !== A || t[1] !== n.plugin ? (L = A && n.plugin.id.startsWith("user-local:"), t[0] = A, t[1] = n.plugin, t[2] = L) : L = t[2];
  const O = L;
  let F;
  t[3] !== n ? (F = Dyh(n), t[3] = n, t[4] = F) : F = t[4];
  const H = F,
    B = Em_(n);
  let G;
  t[5] !== A || t[6] !== n.plugin || t[7] !== n.primitive ? (G = A ? xm_(n.plugin) : Tm_(n.primitive), t[5] = A, t[6] = n.plugin, t[7] = n.primitive, t[8] = G) : G = t[8];
  const j = G,
    q = n.kind === "plugin" && w !== void 0,
    z = n.kind === "primitive" && n.primitive.editableInline === !0,
    Y = z,
    Z = n.kind === "primitive" && n.primitive.kind === "rule" && n.primitive.scope === "team",
    X = n.kind === "primitive" && !z && n.primitive.deletable === !0 && h !== void 0,
    K = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.scope === "user" && n.primitive.publishedByCurrentUser !== !0 && p !== void 0,
    Q = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.publishedByCurrentUser === !0 && n.primitive.pluginId !== void 0 && f !== void 0,
    te = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.publishedByCurrentUser === !0 && n.primitive.pluginId !== void 0 && g !== void 0,
    ee = n.kind === "primitive" && n.primitive.kind === "skill" && n.primitive.publishedByCurrentUser === !0 && n.primitive.pluginId !== void 0 && v !== void 0;
  let ne, oe, ce;
  t[9] !== n.kind || t[10] !== n.primitive || t[11] !== a ? (oe = n.kind === "primitive" ? a?.(n.primitive) : void 0, ne = oe !== void 0, ce = oe !== void 0 ? X_u(oe) : void 0, t[9] = n.kind, t[10] = n.primitive, t[11] = a, t[12] = ne, t[13] = oe, t[14] = ce) : (ne = t[12], oe = t[13], ce = t[14]);
  const le = ce,
    ue = n.kind === "primitive" && n.primitive.teamRuleEnabled !== !1,
    [de, pe] = f5n(!1),
    fe = n.kind === "primitive" ? n.primitive.pendingSkillAction : void 0,
    me = fe !== void 0,
    Ce = r || me;
  let ye;
  t[15] !== z || t[16] !== Z || t[17] !== n.kind || t[18] !== n.plugin || t[19] !== n.primitive || t[20] !== c || t[21] !== o || t[22] !== y ? (ye = () => {
    n.kind === "plugin" || n.kind === "marketplacePlugin" ? o(n.plugin) : z ? pe(!0) : Z && y !== void 0 ? y() : c?.(n.primitive.id, n.primitive.kind);
  }, t[15] = z, t[16] = Z, t[17] = n.kind, t[18] = n.plugin, t[19] = n.primitive, t[20] = c, t[21] = o, t[22] = y, t[23] = ye) : ye = t[23];
  const ke = ye;
  let Re;
  t[24] !== n.kind || t[25] !== n.plugin || t[26] !== w ? (Re = () => {
    n.kind === "plugin" && w?.(n.plugin);
  }, t[24] = n.kind, t[25] = n.plugin, t[26] = w, t[27] = Re) : Re = t[27];
  const Ne = Re;
  let Ke;
  t[28] !== n.kind || t[29] !== n.primitive || t[30] !== u ? (Ke = () => {
    n.kind === "primitive" && u(n.primitive.id);
  }, t[28] = n.kind, t[29] = n.primitive, t[30] = u, t[31] = Ke) : Ke = t[31];
  const qe = Ke;
  let je;
  t[32] !== n.kind || t[33] !== n.primitive || t[34] !== h ? (je = () => {
    n.kind === "primitive" && h?.(n.primitive.id, n.primitive.kind, n.primitive.name);
  }, t[32] = n.kind, t[33] = n.primitive, t[34] = h, t[35] = je) : je = t[35];
  const it = je;
  let Ge;
  t[36] !== n.kind || t[37] !== n.primitive || t[38] !== b || t[39] !== ue ? (Ge = () => {
    n.kind === "primitive" && b?.(n.primitive.id, !ue);
  }, t[36] = n.kind, t[37] = n.primitive, t[38] = b, t[39] = ue, t[40] = Ge) : Ge = t[40];
  const Xe = Ge;
  let Be;
  t[41] !== x ? (Be = Dr => {
    x ? x(Dr) : navigator.clipboard.writeText(Dr);
  }, t[41] = x, t[42] = Be) : Be = t[42];
  const dt = Be;
  let et;
  t[43] !== o || t[44] !== oe ? (et = () => {
    oe !== void 0 && o(oe);
  }, t[43] = o, t[44] = oe, t[45] = et) : et = t[45];
  const Qe = et;
  let lt;
  t[46] !== n.kind || t[47] !== n.primitive || t[48] !== p ? (lt = () => {
    n.kind !== "primitive" || p === void 0 || p(n.primitive);
  }, t[46] = n.kind, t[47] = n.primitive, t[48] = p, t[49] = lt) : lt = t[49];
  const xe = lt;
  let rt;
  t[50] !== n.kind || t[51] !== n.primitive || t[52] !== f ? (rt = () => {
    n.kind !== "primitive" || f === void 0 || f(n.primitive);
  }, t[50] = n.kind, t[51] = n.primitive, t[52] = f, t[53] = rt) : rt = t[53];
  const Ue = rt;
  let mt;
  t[54] !== n.kind || t[55] !== n.primitive || t[56] !== g ? (mt = () => {
    n.kind === "primitive" && g?.(n.primitive);
  }, t[54] = n.kind, t[55] = n.primitive, t[56] = g, t[57] = mt) : mt = t[57];
  const at = mt;
  let Je;
  t[58] !== n.kind || t[59] !== n.primitive || t[60] !== v ? (Je = () => {
    n.kind !== "primitive" || v === void 0 || v(n.primitive);
  }, t[58] = n.kind, t[59] = n.primitive, t[60] = v, t[61] = Je) : Je = t[61];
  const ht = Je,
    Ot = z ? "Edit" : Z && y !== void 0 ? "Manage in Dashboard" : "Open";
  if (de && n.kind === "primitive") {
    let Dr;
    t[62] !== i ? (Dr = dc(gd.row, gd.rowEditing, i && gd.rowDivided), t[62] = i, t[63] = Dr) : Dr = t[63];
    const si = n.primitive.editableValue ?? "";
    let Pr;
    t[64] !== n.primitive.id || t[65] !== l ? (Pr = Er => {
      l(n.primitive.id, Er), pe(!1);
    }, t[64] = n.primitive.id, t[65] = l, t[66] = Pr) : Pr = t[66];
    let Tr;
    t[67] === Symbol.for("react.memo_cache_sentinel") ? (Tr = () => pe(!1), t[67] = Tr) : Tr = t[67];
    let wr;
    t[68] !== si || t[69] !== Pr ? (wr = __(Km_, {
      value: si,
      onSave: Pr,
      onCancel: Tr
    }), t[68] = si, t[69] = Pr, t[70] = wr) : wr = t[70];
    let gs;
    return t[71] !== Dr || t[72] !== wr ? (gs = __("div", {
      ...Dr,
      children: wr
    }), t[71] = Dr, t[72] = wr, t[73] = gs) : gs = t[73], gs;
  }
  let Tt;
  t[74] !== i ? (Tt = dc(gd.row, i && gd.rowDivided), t[74] = i, t[75] = Tt) : Tt = t[75];
  const Wt = A ? "plugin" : n.primitive.kind;
  let Ht;
  t[76] !== q || t[77] !== r || t[78] !== Ne || t[79] !== D ? (Ht = r && q && __(rp, {
    icon: "trash",
    variant: "ghost",
    size: "sm",
    "aria-label": `Remove ${D}`,
    onClick: Ne,
    className: dc(gd.rowRemove).className
  }), t[76] = q, t[77] = r, t[78] = Ne, t[79] = D, t[80] = Ht) : Ht = t[80];
  let Pt;
  t[81] === Symbol.for("react.memo_cache_sentinel") ? (Pt = dc(gd.rowMain), t[81] = Pt) : Pt = t[81];
  let Kt;
  t[82] === Symbol.for("react.memo_cache_sentinel") ? (Kt = dc(gd.rowOpenIcon), t[82] = Kt) : Kt = t[82];
  let gt;
  t[83] !== A ? (gt = dc(gd.rowIcon, !A && gd.rowIconPrimitive), t[83] = A, t[84] = gt) : gt = t[84];
  let st;
  t[85] !== A || t[86] !== n.plugin || t[87] !== n.primitive || t[88] !== le ? (st = A ? AG(n.plugin, 28) : __(jm_, {
    kind: n.primitive.kind,
    pluginLogoUrl: le
  }, le ?? ""), t[85] = A, t[86] = n.plugin, t[87] = n.primitive, t[88] = le, t[89] = st) : st = t[89];
  let tt;
  t[90] !== gt || t[91] !== st ? (tt = __("div", {
    ...gt,
    children: st
  }), t[90] = gt, t[91] = st, t[92] = tt) : tt = t[92];
  let St;
  t[93] !== ke || t[94] !== Ce || t[95] !== tt ? (St = __("button", {
    type: "button",
    ...Kt,
    onClick: ke,
    disabled: Ce,
    tabIndex: -1,
    "aria-hidden": !0,
    children: tt
  }), t[93] = ke, t[94] = Ce, t[95] = tt, t[96] = St) : St = t[96];
  let kt;
  t[97] === Symbol.for("react.memo_cache_sentinel") ? (kt = dc(gd.rowText), t[97] = kt) : kt = t[97];
  let bt;
  t[98] === Symbol.for("react.memo_cache_sentinel") ? (bt = dc(gd.rowOpenTitle), t[98] = bt) : bt = t[98];
  let Bt;
  t[99] === Symbol.for("react.memo_cache_sentinel") ? (Bt = dc(gd.rowTitle), t[99] = Bt) : Bt = t[99];
  const Xt = me ? "tertiary" : "primary";
  let tn;
  t[100] !== D || t[101] !== Xt ? (tn = __($s, {
    size: "md",
    color: Xt,
    truncate: !0,
    children: D
  }), t[100] = D, t[101] = Xt, t[102] = tn) : tn = t[102];
  let ln;
  t[103] !== fe ? (ln = fe !== void 0 && __(ki, {
    name: "circle-dashed",
    modifier: "spin",
    size: "xs",
    "aria-label": Kyh[fe]
  }), t[103] = fe, t[104] = ln) : ln = t[104];
  let an;
  t[105] !== O ? (an = O ? ["Local"] : [], t[105] = O, t[106] = an) : an = t[106];
  let pn;
  t[107] !== n.kind || t[108] !== n.primitive ? (pn = n.kind === "primitive" && n.primitive.publishedByCurrentUser === !0 ? ["Published"] : [], t[107] = n.kind, t[108] = n.primitive, t[109] = pn) : pn = t[109];
  let In;
  t[110] !== an || t[111] !== pn ? (In = __(g4s, {
    labels: [...an, ...pn]
  }), t[110] = an, t[111] = pn, t[112] = In) : In = t[112];
  let Nn;
  t[113] !== A || t[114] !== n.plugin ? (Nn = A && __(IRn, {
    capabilities: n.plugin.capabilities ?? []
  }), t[113] = A, t[114] = n.plugin, t[115] = Nn) : Nn = t[115];
  let Ln;
  t[116] !== tn || t[117] !== ln || t[118] !== In || t[119] !== Nn ? (Ln = GG("div", {
    ...Bt,
    children: [tn, ln, In, Nn]
  }), t[116] = tn, t[117] = ln, t[118] = In, t[119] = Nn, t[120] = Ln) : Ln = t[120];
  let Ni;
  t[121] !== j || t[122] !== H ? (Ni = H === void 0 && j !== void 0 && j !== "" && __($s, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    children: j
  }), t[121] = j, t[122] = H, t[123] = Ni) : Ni = t[123];
  let Hi;
  t[124] !== ke || t[125] !== D || t[126] !== Ce || t[127] !== Ln || t[128] !== Ni ? (Hi = GG("button", {
    type: "button",
    ...bt,
    onClick: ke,
    disabled: Ce,
    "aria-label": D,
    children: [Ln, Ni]
  }), t[124] = ke, t[125] = D, t[126] = Ce, t[127] = Ln, t[128] = Ni, t[129] = Hi) : Hi = t[129];
  let Qn;
  t[130] !== dt || t[131] !== r || t[132] !== ke || t[133] !== Ce || t[134] !== H ? (Qn = H !== void 0 && GG("div", {
    ...dc(gd.rowLoadErrorByline),
    children: [__(Zh, {
      content: __("div", {
        ...dc(gd.loadErrorTooltip),
        children: H.details
      }),
      placement: "top",
      children: __("button", {
        type: "button",
        ...dc(gd.loadErrorLabel),
        "aria-label": "Copy error details",
        disabled: r,
        onClick: Dr => {
          Dr.stopPropagation(), dt(H.details);
        },
        children: H.label
      })
    }), __("button", {
      type: "button",
      ...dc(gd.rowOpenBylineFiller),
      onClick: ke,
      disabled: Ce,
      tabIndex: -1,
      "aria-hidden": !0
    })]
  }), t[130] = dt, t[131] = r, t[132] = ke, t[133] = Ce, t[134] = H, t[135] = Qn) : Qn = t[135];
  let Bn;
  t[136] !== Hi || t[137] !== Qn ? (Bn = GG("div", {
    ...kt,
    children: [Hi, Qn]
  }), t[136] = Hi, t[137] = Qn, t[138] = Bn) : Bn = t[138];
  let Ti;
  t[139] !== St || t[140] !== Bn ? (Ti = GG("div", {
    ...Pt,
    children: [St, Bn]
  }), t[139] = St, t[140] = Bn, t[141] = Ti) : Ti = t[141];
  let cr;
  t[142] !== M || t[143] !== n.plugin || t[144] !== E ? (cr = M && __("div", {
    ...dc(gd.rowAction),
    children: __(Xm_, {
      plugin: n.plugin,
      onInstallPlugin: E
    })
  }), t[142] = M, t[143] = n.plugin, t[144] = E, t[145] = cr) : cr = t[145];
  const _r = !A && GG("div", {
    ...dc(gd.rowAction, gd.rowActionGroup),
    children: [B !== void 0 && __(Zh, {
      content: __("div", {
        ...dc(gd.warningsTooltip),
        children: B.map(Qm_)
      }),
      placement: "top",
      children: __(rp, {
        icon: "warning",
        tone: "warning",
        variant: "ghost",
        size: "sm",
        "aria-label": "Copy skill warnings",
        disabled: r,
        onClick: () => dt(B.join(`
`))
      })
    }), Z && n.kind === "primitive" && (n.primitive.teamRuleRequired === !0 ? __($s, {
      size: "sm",
      color: "tertiary",
      children: "Required"
    }) : b !== void 0 ? __(hb, {
      size: "sm",
      checked: ue,
      onCheckedChange: Xe,
      "aria-label": `${ue ? "Disable" : "Enable"} ${D}`
    }) : null), GG(Pi, {
      children: [__(Pi.Trigger, {
        disabled: me,
        children: __(rp, {
          icon: "ellipsis",
          variant: "ghost",
          size: "sm",
          disabled: me,
          "aria-label": `${D} options`
        })
      }), GG(Pi.Content, {
        "aria-label": `${D} options`,
        children: [__(Pi.Item, {
          onSelect: ke,
          children: Ot
        }), ne && __(Pi.Item, {
          onSelect: Qe,
          children: "Go to Plugin"
        }), K && __(Pi.Item, {
          onSelect: xe,
          children: "Publish Skill"
        }), Q && __(Pi.Item, {
          onSelect: Ue,
          children: "Sync changes"
        }), te && __(Pi.Item, {
          onSelect: at,
          children: "Copy link"
        }), ee && __(Pi.Item, {
          onSelect: ht,
          children: "Unpublish Skill"
        }), Y && __(Pi.Item, {
          onSelect: qe,
          children: "Delete"
        }), X && __(Pi.Item, {
          onSelect: it,
          children: "Delete"
        })]
      })]
    })]
  });
  let Qr;
  return t[146] !== D || t[147] !== Tt || t[148] !== Wt || t[149] !== Ht || t[150] !== Ti || t[151] !== cr || t[152] !== _r ? (Qr = GG("div", {
    ...Tt,
    "data-customize-manage-row": D,
    "data-customize-manage-kind": Wt,
    children: [Ht, Ti, cr, _r]
  }), t[146] = D, t[147] = Tt, t[148] = Wt, t[149] = Ht, t[150] = Ti, t[151] = cr, t[152] = _r, t[153] = Qr) : Qr = t[153], Qr;
}
function Qm_(e) {
  return __("div", {
    children: e
  }, e);
}
var zyh,
  Kyh,
  EJi = W({
    "CustomizeManageGroups.js"() {
      "use strict";

      I(), mi(), mB(), O7e(), F7e(), TJi(), zyh = /\/(skills|rules|subagents|commands|hooks)\//g, Kyh = {
        publish: "Publishing",
        sync: "Syncing changes",
        unpublish: "Unpublishing"
      };
    }
  });
import { jsx as YS, jsxs as EZ, Fragment as IJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Oqt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Jm_ } from "./react-runtime/react/esm-index-production.js";
function eg_(e) {
  const t = Oqt(14),
    {
      hooks: n,
      isLoading: i,
      query: r,
      actions: s,
      log: o,
      logDetailsEnabled: a,
      onClearLog: c,
      onOpenConfig: l,
      onOpenDocsUrl: u
    } = e;
  let h;
  if (t[0] !== s || t[1] !== n || t[2] !== i || t[3] !== l || t[4] !== u || t[5] !== r) {
    const f = Lm_(n),
      v = _Ji(f.length);
    h = i ? YS(PCo, {}) : n.length === 0 && r ? YS(h5n, {
      message: `No hooks match "${r}".`
    }) : n.length === 0 ? YS(wJi, {
      title: KTe.hooks.title,
      description: KTe.hooks.description,
      docsUrl: KTe.hooks.docsUrl,
      onOpenConfig: l,
      onOpenDocsUrl: u
    }) : f.map(b => YS(tg_, {
      group: b,
      actions: s,
      visibleLimit: v
    }, b.key)), t[0] = s, t[1] = n, t[2] = i, t[3] = l, t[4] = u, t[5] = r, t[6] = h;
  } else h = t[6];
  let p;
  t[7] !== o || t[8] !== a || t[9] !== c ? (p = YS(ng_, {
    log: o,
    detailsEnabled: a,
    onClearLog: c
  }), t[7] = o, t[8] = a, t[9] = c, t[10] = p) : p = t[10];
  let g;
  return t[11] !== h || t[12] !== p ? (g = EZ(IJi, {
    children: [h, p]
  }), t[11] = h, t[12] = p, t[13] = g) : g = t[13], g;
}
function tg_(e) {
  const t = Oqt(12),
    {
      group: n,
      actions: i,
      visibleLimit: r
    } = e,
    {
      onOpenHookConfig: s
    } = i,
    o = n.canOpenConfig && s !== void 0;
  let a;
  t[0] !== o || t[1] !== n.key || t[2] !== s ? (a = o ? YS("div", {
    ...dc(gd.groupActions),
    children: YS(Sr, {
      variant: "outline",
      tone: "secondary",
      size: "md",
      rounded: !0,
      onClick: () => s(n.key),
      leadingIcon: "file-arrow-right-up",
      children: "Open config"
    })
  }) : void 0, t[0] = o, t[1] = n.key, t[2] = s, t[3] = a) : a = t[3];
  const c = a;
  let l;
  t[4] !== i ? (l = (h, p) => YS(Yyh, {
    hook: h,
    showDivider: p > 0,
    actions: i
  }, h.id), t[4] = i, t[5] = l) : l = t[5];
  let u;
  return t[6] !== n.hooks || t[7] !== n.title || t[8] !== c || t[9] !== l || t[10] !== r ? (u = YS(g5n, {
    title: n.title,
    items: n.hooks,
    visibleLimit: r,
    headerActions: c,
    renderRow: l
  }), t[6] = n.hooks, t[7] = n.title, t[8] = c, t[9] = l, t[10] = r, t[11] = u) : u = t[11], u;
}
function Yyh(e) {
  const t = Oqt(27),
    {
      hook: n,
      showDivider: i,
      actions: r
    } = e,
    {
      onOpenHookConfig: s
    } = r,
    o = n.canOpenConfig && s !== void 0;
  let a;
  t[0] !== o || t[1] !== n.sourceKey || t[2] !== s ? (a = () => {
    o && s(n.sourceKey);
  }, t[0] = o, t[1] = n.sourceKey, t[2] = s, t[3] = a) : a = t[3];
  const c = a;
  let l, u;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (l = YS("div", {
    ...dc(gd.rowIcon, gd.rowIconPrimitive),
    children: YS(ki, {
      name: "file-code",
      size: "sm",
      "aria-hidden": !0
    })
  }), u = dc(gd.rowText), t[4] = l, t[5] = u) : (l = t[4], u = t[5]);
  let h;
  t[6] !== n.step ? (h = YS($s, {
    size: "md",
    color: "primary",
    truncate: !0,
    children: n.step
  }), t[6] = n.step, t[7] = h) : h = t[7];
  let p;
  t[8] !== n.label ? (p = n.label !== "" && YS($s, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    children: n.label
  }), t[8] = n.label, t[9] = p) : p = t[9];
  let g;
  t[10] !== h || t[11] !== p ? (g = EZ(IJi, {
    children: [l, EZ("div", {
      ...u,
      children: [h, p]
    })]
  }), t[10] = h, t[11] = p, t[12] = g) : g = t[12];
  const f = g;
  let v;
  t[13] !== i ? (v = dc(gd.row, i && gd.rowDivided), t[13] = i, t[14] = v) : v = t[14];
  let b;
  t[15] !== o || t[16] !== c || t[17] !== f ? (b = o ? YS("button", {
    type: "button",
    ...dc(gd.rowBody),
    onClick: c,
    children: f
  }) : YS("div", {
    ...dc(gd.rowBody, gd.rowBodyStatic),
    children: f
  }), t[15] = o, t[16] = c, t[17] = f, t[18] = b) : b = t[18];
  let y;
  t[19] !== o || t[20] !== n.step || t[21] !== c ? (y = o && YS("div", {
    ...dc(gd.rowAction),
    children: EZ(Pi, {
      children: [YS(Pi.Trigger, {
        children: YS(rp, {
          icon: "ellipsis",
          variant: "ghost",
          size: "sm",
          "aria-label": `${n.step} options`
        })
      }), YS(Pi.Content, {
        placement: "bottom-end",
        width: 180,
        "aria-label": `${n.step} options`,
        children: YS(Pi.Item, {
          onSelect: c,
          children: "Open config"
        })
      })]
    })
  }), t[19] = o, t[20] = n.step, t[21] = c, t[22] = y) : y = t[22];
  let w;
  return t[23] !== v || t[24] !== b || t[25] !== y ? (w = EZ("div", {
    ...v,
    children: [b, y]
  }), t[23] = v, t[24] = b, t[25] = y, t[26] = w) : w = t[26], w;
}
function ng_(e) {
  const t = Oqt(20),
    {
      log: n,
      detailsEnabled: i,
      onClearLog: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = dc(gd.groupActions), t[0] = s) : s = t[0];
  const o = n.length === 0 || r === void 0;
  let a;
  t[1] !== r ? (a = () => r?.(), t[1] = r, t[2] = a) : a = t[2];
  let c;
  t[3] !== o || t[4] !== a ? (c = YS("div", {
    ...s,
    children: YS(Sr, {
      variant: "outline",
      tone: "secondary",
      size: "md",
      rounded: !0,
      disabled: o,
      onClick: a,
      leadingIcon: "trash",
      children: "Clear log"
    })
  }), t[3] = o, t[4] = a, t[5] = c) : c = t[5];
  const l = c;
  if (n.length === 0) {
    let p, g, f;
    t[6] === Symbol.for("react.memo_cache_sentinel") ? (p = dc(gd.group), g = dc(gd.groupHeader), f = EZ("div", {
      ...dc(gd.groupTitle),
      children: [YS($s, {
        size: "md",
        weight: "medium",
        color: "primary",
        children: "Execution Log"
      }), YS($s, {
        size: "md",
        color: "tertiary",
        children: "0"
      })]
    }), t[6] = p, t[7] = g, t[8] = f) : (p = t[6], g = t[7], f = t[8]);
    let v;
    t[9] !== l ? (v = EZ("div", {
      ...g,
      children: [f, l]
    }), t[9] = l, t[10] = v) : v = t[10];
    let b;
    t[11] === Symbol.for("react.memo_cache_sentinel") ? (b = EZ("div", {
      ...dc(gd.empty),
      children: [YS($s, {
        size: "md",
        weight: "medium",
        color: "primary",
        children: "No hook executions yet"
      }), YS($s, {
        size: "sm",
        color: "secondary",
        children: "Hooks that run during the agent's loop will show up here."
      })]
    }), t[11] = b) : b = t[11];
    let y;
    return t[12] !== v ? (y = EZ("section", {
      ...p,
      children: [v, b]
    }), t[12] = v, t[13] = y) : y = t[13], y;
  }
  let u;
  t[14] !== i ? (u = (p, g) => YS(ig_, {
    entry: p,
    showDivider: g > 0,
    detailsEnabled: i
  }, p.id), t[14] = i, t[15] = u) : u = t[15];
  let h;
  return t[16] !== l || t[17] !== n || t[18] !== u ? (h = YS(g5n, {
    title: "Execution Log",
    items: n,
    headerActions: l,
    renderRow: u
  }), t[16] = l, t[17] = n, t[18] = u, t[19] = h) : h = t[19], h;
}
function ig_(e) {
  const t = Oqt(37),
    {
      entry: n,
      showDivider: i,
      detailsEnabled: r
    } = e,
    [s, o] = Jm_(!1);
  let a, c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = YS("div", {
    ...dc(gd.rowIcon, gd.rowIconPrimitive),
    children: YS(ki, {
      name: "file-code",
      size: "sm",
      "aria-hidden": !0
    })
  }), c = dc(gd.rowText), t[0] = a, t[1] = c) : (a = t[0], c = t[1]);
  let l;
  t[2] !== n.step ? (l = YS($s, {
    size: "md",
    color: "primary",
    truncate: !0,
    children: n.step
  }), t[2] = n.step, t[3] = l) : l = t[3];
  let u;
  t[4] !== n.label ? (u = n.label !== "" && YS($s, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    children: n.label
  }), t[4] = n.label, t[5] = u) : u = t[5];
  let h;
  t[6] !== l || t[7] !== u ? (h = EZ("div", {
    ...c,
    children: [l, u]
  }), t[6] = l, t[7] = u, t[8] = h) : h = t[8];
  let p;
  t[9] !== r || t[10] !== n || t[11] !== s ? (p = YS(og_, {
    entry: n,
    expanded: s,
    showChevron: r
  }), t[9] = r, t[10] = n, t[11] = s, t[12] = p) : p = t[12];
  let g;
  t[13] !== h || t[14] !== p ? (g = EZ(IJi, {
    children: [a, h, p]
  }), t[13] = h, t[14] = p, t[15] = g) : g = t[15];
  const f = g;
  let v;
  t[16] !== i ? (v = dc(gd.row, i && gd.rowDivided), t[16] = i, t[17] = v) : v = t[17];
  let b;
  t[18] !== r || t[19] !== s || t[20] !== f ? (b = r ? YS("button", {
    type: "button",
    ...dc(gd.rowBody),
    "aria-expanded": s,
    onClick: () => o(sg_),
    children: f
  }) : YS("div", {
    ...dc(gd.rowBody, gd.rowBodyStatic),
    children: f
  }), t[18] = r, t[19] = s, t[20] = f, t[21] = b) : b = t[21];
  let y;
  t[22] !== v || t[23] !== b ? (y = YS("div", {
    ...v,
    children: b
  }), t[22] = v, t[23] = b, t[24] = y) : y = t[24];
  const w = !r || !s,
    E = !r || !s || void 0;
  let x;
  t[25] === Symbol.for("react.memo_cache_sentinel") ? (x = dc(gd.logDetailPanel), t[25] = x) : x = t[25];
  let A;
  t[26] !== n.detailSections ? (A = n.detailSections.map(rg_), t[26] = n.detailSections, t[27] = A) : A = t[27];
  let M;
  t[28] !== A ? (M = YS("div", {
    ...x,
    children: A
  }), t[28] = A, t[29] = M) : M = t[29];
  let D;
  t[30] !== w || t[31] !== E || t[32] !== M ? (D = YS(mFs, {
    collapsed: w,
    "aria-hidden": E,
    children: M
  }), t[30] = w, t[31] = E, t[32] = M, t[33] = D) : D = t[33];
  let L;
  return t[34] !== y || t[35] !== D ? (L = EZ(IJi, {
    children: [y, D]
  }), t[34] = y, t[35] = D, t[36] = L) : L = t[36], L;
}
function rg_(e) {
  const t = e.title === "Error Output";
  return EZ("div", {
    ...dc(gd.logDetailSection),
    children: [EZ($s, {
      size: "sm",
      weight: "medium",
      color: t ? "red" : "primary",
      children: [e.title, ":"]
    }), YS("pre", {
      ...dc(gd.logDetailBody, t && gd.logDetailBodyError),
      children: e.body
    })]
  }, e.title);
}
function sg_(e) {
  return !e;
}
function og_(e) {
  const t = Oqt(21),
    {
      entry: n,
      expanded: i,
      showChevron: r
    } = e;
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = dc(gd.logMeta), t[0] = s) : s = t[0];
  let o;
  t[1] !== n.errorMessage || t[2] !== n.hasError ? (o = n.hasError && n.errorMessage !== void 0 && YS(Zh, {
    content: n.errorMessage,
    placement: "top",
    children: YS("span", {
      ...dc(gd.logError),
      role: "img",
      "aria-label": "Hook execution error",
      children: YS(ki, {
        name: "warning",
        size: "xs",
        "aria-hidden": !0
      })
    })
  }), t[1] = n.errorMessage, t[2] = n.hasError, t[3] = o) : o = t[3];
  let a;
  t[4] !== n.transportMode ? (a = n.transportMode !== void 0 && n.transportMode !== "" && YS($s, {
    size: "sm",
    color: "tertiary",
    children: n.transportMode
  }), t[4] = n.transportMode, t[5] = a) : a = t[5];
  let c;
  t[6] !== n.durationMs ? (c = EZ($s, {
    size: "sm",
    color: "tertiary",
    children: [n.durationMs, "ms"]
  }), t[6] = n.durationMs, t[7] = c) : c = t[7];
  let l;
  t[8] !== n.timestamp ? (l = ag_(n.timestamp), t[8] = n.timestamp, t[9] = l) : l = t[9];
  let u;
  t[10] !== l ? (u = YS($s, {
    size: "sm",
    color: "tertiary",
    children: l
  }), t[10] = l, t[11] = u) : u = t[11];
  let h;
  t[12] !== i || t[13] !== r ? (h = r && YS(ki, {
    name: i ? "chevron-up" : "chevron-down",
    size: "xs",
    "aria-hidden": !0
  }), t[12] = i, t[13] = r, t[14] = h) : h = t[14];
  let p;
  return t[15] !== o || t[16] !== a || t[17] !== c || t[18] !== u || t[19] !== h ? (p = EZ("div", {
    ...s,
    children: [o, a, c, u, h]
  }), t[15] = o, t[16] = a, t[17] = c, t[18] = u, t[19] = h, t[20] = p) : p = t[20], p;
}
function ag_(e) {
  return new Date(e).toLocaleTimeString();
}
var Xyh = W({
  "CustomizeManageHooks.js"() {
    "use strict";

    I(), mi(), mB(), O7e(), F7e(), p5n(), TJi(), EJi();
  }
});
function cg_(e) {
  if (e.startsWith("https://www.google.com/s2/favicons?")) try {
    const t = new URL(e);
    if (t.hostname !== "www.google.com" || t.pathname !== "/s2/favicons") return;
    const n = t.searchParams.get("sz");
    if (!n) return;
    const i = Number(n);
    return Number.isFinite(i) ? i : void 0;
  } catch {
    return;
  }
}
function lg_(e) {
  if (!e.src) return !1;
  const t = cg_(e.src);
  return t === void 0 || t < Zyh ? !1 : e.naturalWidth <= LCo && e.naturalHeight <= LCo;
}
var Zyh,
  LCo,
  ug_ = W({
    "googleFaviconFallback.js"() {
      "use strict";

      I(), Zyh = 32, LCo = 16;
    }
  });
import { jsx as tit, jsxs as Qyh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as dg_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function NCo(e) {
  return e.kind === "project" ? `project:${e.workspaceId}` : e.kind;
}
function Jyh(e) {
  const t = dg_(28),
    {
      targets: n,
      onSelect: i,
      children: r
    } = e;
  let s, o, a, c, l, u, h, p;
  if (t[0] !== r || t[1] !== i || t[2] !== n) {
    const v = n.filter(mg_),
      b = n.filter(pg_),
      y = n.filter(hg_);
    o = Pi, t[11] !== r ? (p = tit(Pi.Trigger, {
      children: r
    }), t[11] = r, t[12] = p) : p = t[12], s = Pi.Content, a = "Create destinations", c = 272;
    let w;
    t[13] !== i ? (w = x => tit(Pi.Item, {
      description: x.description,
      leading: tit(ki, {
        "aria-hidden": !0,
        color: "tertiary",
        name: "cloud",
        size: "sm"
      }),
      onSelect: () => i(x),
      children: x.label
    }, NCo(x)), t[13] = i, t[14] = w) : w = t[14], l = v.map(w);
    let E;
    t[15] !== i ? (E = x => tit(Pi.Item, {
      description: x.description,
      leading: tit(ki, {
        "aria-hidden": !0,
        color: "tertiary",
        name: ICo({
          kind: "user"
        }),
        size: "sm"
      }),
      onSelect: () => i(x),
      children: x.label
    }, NCo(x)), t[15] = i, t[16] = E) : E = t[16], u = b.map(E), h = y.length > 0 ? tit(Pi.Section, {
      title: "Workspaces",
      children: y.map(x => tit(Pi.Item, {
        description: x.description,
        leading: tit(ki, {
          "aria-hidden": !0,
          color: "tertiary",
          name: ICo({
            kind: "workspace",
            id: x.workspaceId
          }),
          size: "sm"
        }),
        onSelect: () => i(x),
        children: x.label
      }, NCo(x)))
    }) : null, t[0] = r, t[1] = i, t[2] = n, t[3] = s, t[4] = o, t[5] = a, t[6] = c, t[7] = l, t[8] = u, t[9] = h, t[10] = p;
  } else s = t[3], o = t[4], a = t[5], c = t[6], l = t[7], u = t[8], h = t[9], p = t[10];
  let g;
  t[17] !== s || t[18] !== a || t[19] !== c || t[20] !== l || t[21] !== u || t[22] !== h ? (g = Qyh(s, {
    "aria-label": a,
    width: c,
    children: [l, u, h]
  }), t[17] = s, t[18] = a, t[19] = c, t[20] = l, t[21] = u, t[22] = h, t[23] = g) : g = t[23];
  let f;
  return t[24] !== o || t[25] !== p || t[26] !== g ? (f = Qyh(o, {
    children: [p, g]
  }), t[24] = o, t[25] = p, t[26] = g, t[27] = f) : f = t[27], f;
}
function hg_(e) {
  return e.kind === "project";
}
function pg_(e) {
  return e.kind === "user";
}
function mg_(e) {
  return e.kind === "account";
}
var gg_ = W({
  "McpCreateDestinationMenu.js"() {
    "use strict";

    I(), mi(), F7e();
  }
});
import { jsx as Ox, jsxs as nit, Fragment as eSh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Fqt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as tSh, useRef as fg_ } from "./react-runtime/react/esm-index-production.js";
function vg_(e) {
  const t = Fqt(4),
    {
      iconUrl: n
    } = e,
    [i, r] = tSh(null),
    [s, o] = tSh(n),
    a = fg_(null);
  n !== s && (o(n), r(null));
  const c = n !== void 0 && n !== "" && i !== n;
  let l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (l = dc(gd.rowIcon, gd.rowIconPrimitive), t[0] = l) : l = t[0];
  let u;
  return t[1] !== n || t[2] !== c ? (u = Ox("div", {
    ...l,
    children: c ? Ox("img", {
      ref: a,
      src: n,
      alt: "",
      draggable: !1,
      className: "cursor-ui-h8yej3 cursor-ui-5yr21d cursor-ui-19kjcj4 cursor-ui-1lliihq",
      onError: h => {
        h.currentTarget === a.current && r(n ?? null);
      },
      onLoad: h => {
        h.currentTarget === a.current && lg_({
          src: n,
          naturalWidth: h.currentTarget.naturalWidth,
          naturalHeight: h.currentTarget.naturalHeight
        }) && r(n ?? null);
      }
    }) : Ox(ki, {
      name: "logo-mcp",
      size: "sm",
      "aria-hidden": !0
    })
  }), t[1] = n, t[2] = c, t[3] = u) : u = t[3], u;
}
function _g_(e) {
  const t = Fqt(32),
    {
      servers: n,
      isLoading: i,
      groupBy: r,
      sortBy: s,
      teamDisplayName: o,
      workspaceName: a,
      query: c,
      unfilteredServerCount: l,
      actions: u,
      createAction: h,
      onBrowse: p,
      onOpenDocsUrl: g
    } = e;
  if (i) {
    let y;
    return t[0] === Symbol.for("react.memo_cache_sentinel") ? (y = Ox(PCo, {}), t[0] = y) : y = t[0], y;
  }
  if (n.length === 0) {
    if (c !== "" && (l ?? 0) > 0) {
      const x = `No MCP servers match "${c}".`;
      let A;
      t[1] !== x ? (A = Ox(h5n, {
        message: x
      }), t[1] = x, t[2] = A) : A = t[2];
      let M;
      t[3] !== h ? (M = h !== void 0 ? Ox(nSh, {
        createAction: h
      }) : null, t[3] = h, t[4] = M) : M = t[4];
      let D;
      return t[5] !== A || t[6] !== M ? (D = nit(eSh, {
        children: [A, M]
      }), t[5] = A, t[6] = M, t[7] = D) : D = t[7], D;
    }
    if (c !== "") {
      const x = `No MCP servers match "${c}".`;
      let A;
      return t[8] !== x ? (A = Ox(h5n, {
        message: x
      }), t[8] = x, t[9] = A) : A = t[9], A;
    }
    const y = h?.type === "direct" ? h.onNew : void 0;
    let w;
    t[10] !== h ? (w = h?.type === "menu" ? Ox(Jyh, {
      onSelect: h.onSelect,
      targets: h.targets,
      children: Ox(Sr, {
        size: "md",
        variant: "secondary",
        leadingIcon: "add",
        children: "New"
      })
    }) : void 0, t[10] = h, t[11] = w) : w = t[11];
    let E;
    return t[12] !== p || t[13] !== g || t[14] !== y || t[15] !== w ? (E = Ox(wJi, {
      title: KTe.mcps.title,
      description: KTe.mcps.description,
      docsUrl: KTe.mcps.docsUrl,
      onNew: y,
      onBrowse: p,
      onOpenDocsUrl: g,
      primaryAction: w
    }), t[12] = p, t[13] = g, t[14] = y, t[15] = w, t[16] = E) : E = t[16], E;
  }
  let f;
  if (t[17] !== u || t[18] !== r || t[19] !== c || t[20] !== n || t[21] !== s || t[22] !== o || t[23] !== a) {
    let y;
    t[25] !== c ? (y = c.trim(), t[25] = c, t[26] = y) : y = t[26];
    const w = Nm_(n, r, s, o, a, "Team MCPs", y !== ""),
      E = _Ji(w.length);
    f = w.map(x => Ox(iSh, {
      group: x,
      actions: u,
      visibleLimit: E,
      showSourceLabel: r === "status"
    }, x.key)), t[17] = u, t[18] = r, t[19] = c, t[20] = n, t[21] = s, t[22] = o, t[23] = a, t[24] = f;
  } else f = t[24];
  let v;
  t[27] !== h ? (v = h !== void 0 ? Ox(nSh, {
    createAction: h
  }) : null, t[27] = h, t[28] = v) : v = t[28];
  let b;
  return t[29] !== f || t[30] !== v ? (b = nit(eSh, {
    children: [f, v]
  }), t[29] = f, t[30] = v, t[31] = b) : b = t[31], b;
}
function bg_(e) {
  const t = Fqt(8),
    {
      servers: n,
      actions: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = dc(gd.card), t[0] = r) : r = t[0];
  let s;
  if (t[1] !== i || t[2] !== n) {
    let a;
    t[4] !== i ? (a = (c, l) => Ox(rSh, {
      server: c,
      showDivider: l > 0,
      actions: i,
      showSourceLabel: !1
    }, c.id), t[4] = i, t[5] = a) : a = t[5], s = n.map(a), t[1] = i, t[2] = n, t[3] = s;
  } else s = t[3];
  let o;
  return t[6] !== s ? (o = Ox("div", {
    ...r,
    children: s
  }), t[6] = s, t[7] = o) : o = t[7], o;
}
function nSh(e) {
  const t = Fqt(11),
    {
      createAction: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = dc(gd.mcpNewRow), t[0] = i) : i = t[0];
  const r = n.type === "direct" ? n.onNew : void 0;
  let s, o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (s = Ox("div", {
    ...dc(gd.rowIcon, gd.rowIconPrimitive),
    children: Ox(ki, {
      name: "add",
      size: "sm",
      "aria-hidden": !0
    })
  }), o = nit("div", {
    ...dc(gd.rowText),
    children: [Ox($s, {
      size: "md",
      color: "primary",
      children: "New MCP Server"
    }), Ox($s, {
      size: "sm",
      color: "tertiary",
      children: "Add a Custom MCP Server"
    })]
  }), t[1] = s, t[2] = o) : (s = t[1], o = t[2]);
  let a;
  t[3] !== r ? (a = nit("button", {
    type: "button",
    ...i,
    onClick: r,
    children: [s, o]
  }), t[3] = r, t[4] = a) : a = t[4];
  const c = a;
  let l;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (l = dc(gd.card), t[5] = l) : l = t[5];
  let u;
  return t[6] !== n.onSelect || t[7] !== n.targets || t[8] !== n.type || t[9] !== c ? (u = Ox("div", {
    ...l,
    children: n.type === "menu" ? Ox(Jyh, {
      onSelect: n.onSelect,
      targets: n.targets,
      children: c
    }) : c
  }), t[6] = n.onSelect, t[7] = n.targets, t[8] = n.type, t[9] = c, t[10] = u) : u = t[10], u;
}
function iSh(e) {
  const t = Fqt(8),
    {
      group: n,
      actions: i,
      visibleLimit: r,
      showSourceLabel: s
    } = e;
  let o;
  t[0] !== i || t[1] !== s ? (o = (c, l) => Ox(rSh, {
    server: c,
    showDivider: l > 0,
    actions: i,
    showSourceLabel: s
  }, c.id), t[0] = i, t[1] = s, t[2] = o) : o = t[2];
  let a;
  return t[3] !== n.servers || t[4] !== n.title || t[5] !== o || t[6] !== r ? (a = Ox(g5n, {
    title: n.title,
    items: n.servers,
    visibleLimit: r,
    renderRow: o
  }), t[3] = n.servers, t[4] = n.title, t[5] = o, t[6] = r, t[7] = a) : a = t[7], a;
}