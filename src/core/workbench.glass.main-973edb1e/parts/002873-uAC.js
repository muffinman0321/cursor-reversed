function uAC() {
  const t = Xo_(147),
    e = Qe(gre),
    n = Qe(WYe),
    i = Qe(Zr),
    r = _l("glass_custom_theme_support"),
    s = _l(Lgc),
    o = _l("conversation_table_of_contents"),
    [a, l] = CYe("showConversationMinimap"),
    c = nFs(e),
    u = sxC(n),
    d = c.customTint;
  let h;
  t[0] !== d ? (h = _vc(d), t[0] = d, t[1] = h) : h = t[1];
  const p = h;
  let f;
  t[2] !== d || t[3] !== p ? (f = () => ({
    key: p,
    value: d
  }), t[2] = d, t[3] = p, t[4] = f) : f = t[4];
  const [g, _] = Zo_(f),
    b = g.key === p ? g.value : d,
    [y, S] = APt(Uni, !1),
    [k, w] = APt(Pni, see.defaultValue),
    [T, I] = APt(JOe, oee.defaultValue),
    [A, P] = APt(_tt, !1),
    [M, N] = APt(Efn, !0),
    [O, U] = oxC(),
    [j, $] = APt(L0r, B0r);
  let H;
  t[5] !== j ? (H = Ivi(j), t[5] = j, t[6] = H) : H = t[6];
  const W = H,
    z = Mye(ea_);
  let K;
  t[7] !== z || t[8] !== e ? (K = gt => {
    const pt = _vc(e.customTint);
    z.trigger(() => {
      _vc(e.customTint) === pt && e.setCustomTint(gt);
    });
  }, t[7] = z, t[8] = e, t[9] = K) : K = t[9];
  const G = K;
  let Y, Q;
  t[10] !== z ? (Y = () => () => {
    z.cancel();
  }, Q = [z], t[10] = z, t[11] = Y, t[12] = Q) : (Y = t[11], Q = t[12]), Qo_(Y, Q);
  let X;
  t[13] !== i ? (X = (gt, pt) => {
    i.trackEvent("ide_settings.setting_changed", {
      settingId: gt,
      section: "appearance",
      value: String(pt)
    });
  }, t[13] = i, t[14] = X) : X = t[14];
  const ee = X;
  let te;
  t[15] !== r || t[16] !== c.detectColorScheme || t[17] !== c.explicitThemeSettingsId ? (te = c.detectColorScheme ? YFn : GPn(c.explicitThemeSettingsId, r), t[15] = r, t[16] = c.detectColorScheme, t[17] = c.explicitThemeSettingsId, t[18] = te) : te = t[18];
  const ie = te;
  let re;
  e: {
    let gt;
    if (t[19] !== ie || t[20] !== c.allThemes) {
      let It;
      t[22] !== ie ? (It = Et => Et.settingsId === ie, t[22] = ie, t[23] = It) : It = t[23], gt = c.allThemes.find(It), t[19] = ie, t[20] = c.allThemes, t[21] = gt;
    } else gt = t[21];
    const pt = gt;
    if (!pt || vFs.some(It => It.value === ie)) {
      re = vFs;
      break e;
    }
    let mt;
    t[24] === Symbol.for("react.memo_cache_sentinel") ? (mt = aw($t, {
      "aria-hidden": !0,
      color: "tertiary",
      name: "brush"
    }), t[24] = mt) : mt = t[24];
    let bt;
    t[25] !== pt.name || t[26] !== pt.settingsId ? (bt = [...vFs, {
      value: pt.settingsId,
      label: pt.name,
      leading: mt
    }], t[25] = pt.name, t[26] = pt.settingsId, t[27] = bt) : bt = t[27], re = bt;
  }
  const se = re;
  let oe;
  t[28] !== e || t[29] !== ee ? (oe = gt => {
    if (gt === YFn) {
      ee("theme", qfc(gt)), e.setDetectColorScheme(!0);
      return;
    }
    ee("theme", qfc(gt)), e.applyThemeBySettingsId(gt);
  }, t[28] = e, t[29] = ee, t[30] = oe) : oe = t[30];
  const le = oe;
  let ce;
  t[31] !== W || t[32] !== $ || t[33] !== ee ? (ce = gt => {
    gt !== W && (ee("conversation_density_prototype", gt), $(gt));
  }, t[31] = W, t[32] = $, t[33] = ee, t[34] = ce) : ce = t[34];
  const ae = ce;
  let de;
  t[35] !== ee ? (de = aw(Ys.Entry, {
    description: QKe.description,
    label: QKe.label,
    searchAliases: QKe.searchAliases,
    children: aw(ExC, {
      onCommit: gt => {
        ee("chat_max_width", gt);
      }
    })
  }), t[35] = ee, t[36] = de) : de = t[36];
  let ue;
  t[37] !== w || t[38] !== ee ? (ue = gt => {
    ee("code_block_word_wrap", gt), w(gt);
  }, t[37] = w, t[38] = ee, t[39] = ue) : ue = t[39];
  let pe;
  t[40] !== k || t[41] !== ue ? (pe = aw(Ys.Entry, {
    description: see.description,
    label: see.label,
    searchAliases: see.searchAliases,
    children: aw(Tv, {
      checked: k,
      onCheckedChange: ue
    })
  }), t[40] = k, t[41] = ue, t[42] = pe) : pe = t[42];
  let me;
  t[43] !== I || t[44] !== ee ? (me = gt => {
    ee("themed_diff_background", gt), I(gt);
  }, t[43] = I, t[44] = ee, t[45] = me) : me = t[45];
  let fe;
  t[46] !== me || t[47] !== T ? (fe = aw(Ys.Entry, {
    description: oee.description,
    label: oee.label,
    searchAliases: oee.searchAliases,
    children: aw(Tv, {
      checked: T,
      onCheckedChange: me
    })
  }), t[46] = me, t[47] = T, t[48] = fe) : fe = t[48];
  let be;
  t[49] !== o || t[50] !== l || t[51] !== a || t[52] !== ee ? (be = o ? aw(Ys.Entry, {
    description: "Show a dash for each of your messages to preview and jump to it",
    label: "Conversation Minimap",
    searchAliases: ["minimap", "outline", "table of contents", "jump to message"],
    children: aw(Tv, {
      checked: a,
      onCheckedChange: gt => {
        ee("conversation_minimap", gt), l(gt);
      }
    })
  }) : null, t[49] = o, t[50] = l, t[51] = a, t[52] = ee, t[53] = be) : be = t[53];
  let ge;
  t[54] !== de || t[55] !== pe || t[56] !== fe || t[57] !== be ? (ge = m4n(cAC, {
    children: [de, pe, fe, be]
  }), t[54] = de, t[55] = pe, t[56] = fe, t[57] = be, t[58] = ge) : ge = t[58];
  const _e = ge;
  let Ee;
  t[59] === Symbol.for("react.memo_cache_sentinel") ? (Ee = ["conversation density", "tool calls", "terminal", "shell", "edit file", "compact", "grouped"], t[59] = Ee) : Ee = t[59];
  let ye;
  t[60] !== ae || t[61] !== W ? (ye = aw(Ys.Entry, {
    description: "Adjust how much detail is shown for tool calls",
    label: "Tool Call Density",
    searchAliases: Ee,
    children: aw(dAC, {
      onSelect: ae,
      selectedOptionId: W
    })
  }), t[60] = ae, t[61] = W, t[62] = ye) : ye = t[62];
  let Te;
  t[63] !== _e || t[64] !== ye ? (Te = aw(Cg, {
    title: "Agent Conversations",
    children: m4n(Ys.Root, {
      accessibleLabel: "Agent Conversations",
      children: [ye, _e]
    })
  }), t[63] = _e, t[64] = ye, t[65] = Te) : Te = t[65];
  const Ce = Te,
    De = r ? "Window Colors" : "Colors";
  let Re;
  t[66] !== r || t[67] !== le || t[68] !== se || t[69] !== ie || t[70] !== ee ? (Re = r ? aw(HxC, {
    onSettingChanged: ee
  }) : aw(Cg, {
    children: aw(Ys.Root, {
      accessibleLabel: "Theme",
      children: aw(Ys.Entry, {
        description: "Choose between light, dark, or high contrast themes",
        label: "Theme",
        searchAliases: ["dark mode", "light mode", "high contrast", "system"],
        children: aw(F1, {
          "aria-label": "Theme",
          onValueChange: gt => {
            gt !== null && le(gt);
          },
          options: se,
          placement: "bottom-end",
          size: "md",
          value: ie
        })
      })
    })
  }), t[66] = r, t[67] = le, t[68] = se, t[69] = ie, t[70] = ee, t[71] = Re) : Re = t[71];
  const Me = r ? null : Ce;
  let Fe;
  t[72] === Symbol.for("react.memo_cache_sentinel") ? (Fe = ["hue", "tint", "custom", "color"], t[72] = Fe) : Fe = t[72];
  const we = b.intensity > 0;
  let $e;
  t[73] !== p || t[74] !== b ? ($e = gt => {
    _({
      key: p,
      value: {
        ...b,
        hue: gt
      }
    });
  }, t[73] = p, t[74] = b, t[75] = $e) : $e = t[75];
  let Le;
  t[76] !== p || t[77] !== b || t[78] !== G ? (Le = gt => {
    const pt = {
      ...b,
      hue: gt
    };
    _({
      key: p,
      value: pt
    }), G(pt);
  }, t[76] = p, t[77] = b, t[78] = G, t[79] = Le) : Le = t[79];
  let qe;
  t[80] !== b.hue || t[81] !== b.intensity || t[82] !== we || t[83] !== $e || t[84] !== Le ? (qe = aw(Ys.Entry, {
    description: "Choose a tint color",
    label: "Hue",
    searchAliases: Fe,
    children: aw(PTn.Hue, {
      active: we,
      "aria-label": "Tint hue",
      hue: b.hue,
      saturation: b.intensity,
      onChange: $e,
      onCommit: Le
    })
  }), t[80] = b.hue, t[81] = b.intensity, t[82] = we, t[83] = $e, t[84] = Le, t[85] = qe) : qe = t[85];
  let Ue;
  t[86] === Symbol.for("react.memo_cache_sentinel") ? (Ue = ["intensity", "tint", "custom"], t[86] = Ue) : Ue = t[86];
  let Pe;
  t[87] !== p || t[88] !== b ? (Pe = gt => {
    _({
      key: p,
      value: {
        ...b,
        intensity: gt
      }
    });
  }, t[87] = p, t[88] = b, t[89] = Pe) : Pe = t[89];
  let Oe;
  t[90] !== p || t[91] !== b || t[92] !== G ? (Oe = gt => {
    const pt = {
      ...b,
      intensity: gt
    };
    _({
      key: p,
      value: pt
    }), G(pt);
  }, t[90] = p, t[91] = b, t[92] = G, t[93] = Oe) : Oe = t[93];
  let Je;
  t[94] !== b.hue || t[95] !== b.intensity || t[96] !== Pe || t[97] !== Oe ? (Je = aw(Ys.Entry, {
    description: "Control how strongly the tint is applied",
    label: "Intensity",
    searchAliases: Ue,
    children: aw(PTn.Intensity, {
      "aria-label": "Tint intensity",
      hue: b.hue,
      intensity: b.intensity,
      onChange: Pe,
      onCommit: Oe
    })
  }), t[94] = b.hue, t[95] = b.intensity, t[96] = Pe, t[97] = Oe, t[98] = Je) : Je = t[98];
  let it;
  t[99] === Symbol.for("react.memo_cache_sentinel") ? (it = ["transparency", "vibrancy", "opaque", "reduce transparency", "accessibility"], t[99] = it) : it = t[99];
  let rt;
  t[100] !== y || t[101] !== S || t[102] !== c.reduceTransparencyManagedByOs || t[103] !== ee ? (rt = aw(Ys.Entry, {
    description: "Replace translucent surfaces with opaque backgrounds",
    label: "Reduce Transparency",
    searchAliases: it,
    children: c.reduceTransparencyManagedByOs ? aw(Cs, {
      content: "Your system has Reduce Transparency turned on right now",
      children: aw("span", {
        children: aw(Tv, {
          checked: !0,
          disabled: !0
        })
      })
    }) : aw(Tv, {
      checked: y,
      onCheckedChange: gt => {
        ee("reduce_transparency", gt), S(gt);
      }
    })
  }), t[100] = y, t[101] = S, t[102] = c.reduceTransparencyManagedByOs, t[103] = ee, t[104] = rt) : rt = t[104];
  let Ke;
  t[105] !== De || t[106] !== qe || t[107] !== Je || t[108] !== rt ? (Ke = m4n(Ys.Root, {
    accessibleLabel: De,
    children: [qe, Je, rt]
  }), t[105] = De, t[106] = qe, t[107] = Je, t[108] = rt, t[109] = Ke) : Ke = t[109];
  let nt;
  t[110] !== De || t[111] !== Ke ? (nt = aw(Cg, {
    title: De,
    children: Ke
  }), t[110] = De, t[111] = Ke, t[112] = nt) : nt = t[112];
  let ze;
  t[113] !== u || t[114] !== n || t[115] !== M || t[116] !== N || t[117] !== ee ? (ze = aw(oAC, {
    displayConfiguration: u,
    displayService: n,
    fontSmoothingAntialiased: M,
    onFontSmoothingAntialiasedChange: N,
    onSettingChanged: ee
  }), t[113] = u, t[114] = n, t[115] = M, t[116] = N, t[117] = ee, t[118] = ze) : ze = t[118];
  let ct;
  t[119] !== Ce || t[120] !== r || t[121] !== ee ? (ct = r ? Ce : aw(GxC, {
    onSettingChanged: ee
  }), t[119] = Ce, t[120] = r, t[121] = ee, t[122] = ct) : ct = t[122];
  let ht;
  t[123] === Symbol.for("react.memo_cache_sentinel") ? (ht = ["reduce motion", "animation", "animations", "accessibility", "motion", "system"], t[123] = ht) : ht = t[123];
  let xe;
  t[124] !== U || t[125] !== ee ? (xe = gt => {
    gt !== null && (ee("reduce_motion", gt), U(gt));
  }, t[124] = U, t[125] = ee, t[126] = xe) : xe = t[126];
  let lt;
  t[127] !== O || t[128] !== xe ? (lt = aw(Cg, {
    title: "Motion",
    children: aw(Ys.Root, {
      accessibleLabel: "Motion",
      children: aw(Ys.Entry, {
        description: "Minimize interface animations. System follows your OS preference.",
        label: "Reduce Motion",
        searchAliases: ht,
        children: aw(F1, {
          "aria-label": "Reduce Motion",
          onValueChange: xe,
          options: na_,
          placement: "bottom-end",
          size: "md",
          value: O
        })
      })
    })
  }), t[127] = O, t[128] = xe, t[129] = lt) : lt = t[129];
  let He;
  t[130] !== s ? (He = s ? aw(QEC, {}) : null, t[130] = s, t[131] = He) : He = t[131];
  let Ne;
  t[132] !== P || t[133] !== ee ? (Ne = gt => {
    ee("hide_email_address", gt), P(gt);
  }, t[132] = P, t[133] = ee, t[134] = Ne) : Ne = t[134];
  let tt;
  t[135] !== A || t[136] !== Ne ? (tt = aw(Cg, {
    title: "Privacy",
    children: aw(Ys.Root, {
      accessibleLabel: "Privacy",
      children: aw(Ys.Entry, {
        description: "Partially mask your email address in the Cursor user interface",
        label: "Hide Email Address",
        children: aw(Tv, {
          checked: A,
          onCheckedChange: Ne
        })
      })
    })
  }), t[135] = A, t[136] = Ne, t[137] = tt) : tt = t[137];
  let ot;
  return t[138] !== Re || t[139] !== Me || t[140] !== nt || t[141] !== ze || t[142] !== ct || t[143] !== lt || t[144] !== He || t[145] !== tt ? (ot = m4n(rK, {
    title: "Appearance",
    children: [Re, Me, nt, ze, ct, lt, He, tt]
  }), t[138] = Re, t[139] = Me, t[140] = nt, t[141] = ze, t[142] = ct, t[143] = lt, t[144] = He, t[145] = tt, t[146] = ot) : ot = t[146], ot;
}
function dAC(t) {
  const e = Xo_(29),
    {
      onSelect: n,
      selectedOptionId: i
    } = t,
    r = f4n.length - 1,
    [s, o] = Zo_(i),
    a = lAC(null),
    l = ta_[s] ?? s;
  let c;
  e[0] !== l ? (c = f4n.findIndex(N => N.value === l), e[0] = l, e[1] = c) : c = e[1];
  const u = Math.max(0, c),
    d = r - u,
    h = f4n[u] ?? cFs;
  let p;
  e[2] !== n || e[3] !== i ? (p = N => {
    if (N === i) {
      a.current = null;
      return;
    }
    a.current = N, n(N);
  }, e[2] = n, e[3] = i, e[4] = p) : p = e[4];
  const f = p;
  let g;
  e[5] !== s ? (g = N => {
    const O = Jo_(N);
    O.value !== s && o(O.value);
  }, e[5] = s, e[6] = g) : g = e[6];
  const _ = g;
  let b, y;
  e[7] !== i ? (b = () => {
    const N = a.current;
    N != null && i !== N || (i === N && (a.current = null), o(i));
  }, y = [i], e[7] = i, e[8] = b, e[9] = y) : (b = e[8], y = e[9]), Qo_(b, y);
  let S;
  e[10] !== h ? (S = () => aw(vo_, {
    option: h
  }), e[10] = h, e[11] = S) : S = e[11];
  let k;
  e[12] !== h.ariaLabel ? (k = () => h.ariaLabel, e[12] = h.ariaLabel, e[13] = k) : k = e[13];
  let w;
  e[14] !== _ ? (w = N => {
    _(N);
  }, e[14] = _, e[15] = w) : w = e[15];
  let T;
  e[16] !== f ? (T = N => {
    const O = Jo_(N);
    f(O.value);
  }, e[16] = f, e[17] = T) : T = e[17];
  let I;
  e[18] !== d || e[19] !== k || e[20] !== w || e[21] !== T ? (I = aw("div", {
    className: "glass-h8yej3 glass-13ly8rp glass-1xlntvz",
    children: aw(PSi, {
      "aria-label": "Conversation density",
      getAriaValueText: k,
      max: r,
      min: 0,
      onValueChange: w,
      onValueCommitted: T,
      showDetents: !0,
      step: 1,
      value: d
    })
  }), e[18] = d, e[19] = k, e[20] = w, e[21] = T, e[22] = I) : I = e[22];
  let A;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (A = m4n("div", {
    className: "glass-78zum5 glass-1qughib glass-1om1abp glass-4b2ntj glass-1wm8ruf glass-spwq11",
    children: [aw("span", {
      children: "Compact"
    }), aw("span", {
      children: "Detailed"
    })]
  }), e[23] = A) : A = e[23];
  let P;
  e[24] !== I ? (P = m4n("div", {
    className: "glass-rostsh glass-1ifrov1 glass-euugli glass-193iq5w glass-9f619",
    onClick: pAC,
    onMouseDown: hAC,
    children: [I, A]
  }), e[24] = I, e[25] = P) : P = e[25];
  let M;
  return e[26] !== P || e[27] !== S ? (M = aw(vB, {
    "aria-label": "Conversation density preview",
    content: S,
    offset: 10,
    placement: "bottom",
    children: P
  }), e[26] = P, e[27] = S, e[28] = M) : M = e[28], M;
}
function hAC(t) {
  t.stopPropagation();
}
function pAC(t) {
  t.stopPropagation();
}
var ea_,
  f4n,
  ta_,
  vFs,
  na_,
  mAC = L({
    "appearance-config.react.js"() {
      "use strict";

      E(), Rt(), ba(), sp(), d9i(), Ss(), DF(), Ygc(), G8i(), YTe(), pu(), axC(), Yn(), Ntn(), kEe(), B8i(), cvc(), So_(), xxC(), Adt(), fs_(), qye(), qxC(), aAC(), ea_ = 250, f4n = uvc.filter(t => t.value === "detailed" || t.value === "compact-ungrouped" || t.value === "compact-all-grouped"), ta_ = {
        "compact-shells": "compact-ungrouped",
        "compact-grouped": "compact-all-grouped"
      }, vFs = [{
        value: YFn,
        label: ovc.label,
        leading: aw($t, {
          "aria-hidden": !0,
          color: "tertiary",
          name: ovc.icon
        })
      }, ...ad1(avc).filter(t => !mTC(t)).map(t => {
        const e = avc[t];
        return {
          value: nQ[t],
          label: e.label,
          leading: aw($t, {
            "aria-hidden": !0,
            color: "tertiary",
            name: e.icon
          })
        };
      })], na_ = [{
        value: "on",
        label: "On"
      }, {
        value: "off",
        label: "Off"
      }, {
        value: "auto",
        label: "System"
      }];
    }
  });
import { c as fAC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as gAC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function vAC() {
  const t = fAC(9),
    e = Qe(LE),
    n = Qe(ll),
    i = e.dismissedGeneralCustomizeBanner,
    r = $M(() => i) ?? !1,
    s = QMv({
      activeTab: "general",
      dismissedGeneralCustomizeBanner: r
    });
  let o;
  t[0] !== i ? (o = () => {
    i.set(!0, void 0);
  }, t[0] = i, t[1] = o) : o = t[1];
  const a = o;
  let l;
  t[2] !== n ? (l = () => {
    n.emit({
      type: "sidebarActionRequested",
      payload: {
        actionId: "marketplace",
        customizeNavigation: {
          view: ia_,
          recordNavigation: !1
        }
      }
    });
  }, t[2] = n, t[3] = l) : l = t[3];
  const c = l;
  if (!s) return null;
  let u;
  t[4] !== c ? (u = {
    label: "Open Customize",
    onClick: c
  }, t[4] = c, t[5] = u) : u = t[5];
  let d;
  return t[6] !== a || t[7] !== u ? (d = gAC(KDs, {
    action: u,
    ariaLabel: "Plugins, MCPs, Skills, and Rules have moved to Customize",
    description: "We've introduced a new home for all the ways to customize Cursor.",
    onDismiss: a,
    title: "Plugins, MCPs, Skills, and Rules have moved to Customize"
  }), t[6] = a, t[7] = u, t[8] = d) : d = t[8], d;
}
var ia_,
  _AC = L({
    "general-customize-banner.react.js"() {
      "use strict";

      E(), h7(), ZMv(), Vze(), NA(), Yn(), Dw(), psc(), ia_ = eYt("skills").view;
    }
  });
function bAC(t) {
  return t === "account_menu" || t === "settings";
}
var _Fs,
  ra_,
  bvc = L({
    "glass-claim-handle-actions.js"() {
      "use strict";

      E(), _I(), Ss(), s_(), bs(), Ogc(), Dp(), Bb(), _Fs = "glass.openClaimHandleModal", ra_ = {
        account_menu: "glass_account_menu",
        settings: "glass_settings"
      }, us.registerCommand(_Fs, (t, e) => {
        const i = t.get(Pr).checkFeatureGate(eFs, {
            disableExposureLog: !1
          }),
          r = t.get(jC).isBuilt;
        if (!i && r) return;
        const s = t.get(Fv).getWebsiteUrl().replace(/\/+$/, "");
        let o = "";
        bAC(e) && (t.get(Zr).trackEvent("glass.claim_handle_clicked", {
          source: e
        }), o = `?${new URLSearchParams({
          source: ra_[e]
        })}`), t.get(eb).open(`${s}/profile${o}`, {
          openExternal: !0
        });
      });
    }
  });
import { c as yAC } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as Otn, jsxs as SAC } from "./react-runtime/react/esm-jsx-runtime-production.js";
function sa_(t) {
  const e = yAC(7),
    {
      sectionTitle: n
    } = t,
    i = Qe(ts);
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = Otn(Jt, {
    as: "p",
    color: "secondary",
    size: "md",
    className: "glass-1vnbkiq",
    children: HDi
  }), e[0] = r) : r = e[0];
  let s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (s = Otn("div", {
    className: "glass-78zum5 glass-dt5ytf glass-ehausa",
    children: WDi.split(`

`).map(kAC)
  }), e[1] = s) : s = e[1];
  let o;
  e[2] !== i ? (o = Otn("div", {
    className: "glass-13ly8rp glass-1yxiud8 glass-1xlntvz glass-yab65l",
    children: SAC("div", {
      className: "glass-9wzz4g glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-1jlwbde glass-dpxx8g",
      children: [r, s, Otn("div", {
        className: "glass-19snzy6",
        children: Otn(Fn, {
          onClick: () => void i.logout(),
          size: "sm",
          variant: "outline",
          children: "Log Out"
        })
      })]
    })
  }), e[2] = i, e[3] = o) : o = e[3];
  let a;
  return e[4] !== n || e[5] !== o ? (a = Otn(rK, {
    title: n,
    children: o
  }), e[4] = n, e[5] = o, e[6] = a) : a = e[6], a;
}
function kAC(t) {
  return Otn(Jt, {
    as: "p",
    color: "tertiary",
    size: "sm",
    children: t
  }, t);
}
var oa_ = L({
    "account-closed-settings-notice.react.js"() {
      "use strict";

      E(), Rt(), Rs(), GXt(), Yn(), qye();
    }
  }),
  aa_,
  wAC = L({
    "profile-settings-query-client.js"() {
      "use strict";

      E(), xh(), pf(), aa_ = new ece({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: !1,
            retry: rS(2),
            staleTime: 3e4
          }
        }
      });
    }
  });
function la_(t) {
  return t === "PUBLIC" || t === "TEAM" || t === "PRIVATE" ? t : "PRIVATE";
}
function CAC(t, e) {
  return t === "PUBLIC" || t === "TEAM" || t === "PRIVATE" ? t : e ? "PUBLIC" : "TEAM";
}
function TAC(t, e) {
  return t && e === "PUBLIC";
}
function EAC(t) {
  const e = t.isPublic ? "PUBLIC" : t.hasTeam || t.hasTeamLoading ? "TEAM" : "PRIVATE";
  return mSk(e, t.maxVisibility);
}
function IAC(t) {
  const [e, n] = kvc(t.profileDisplayName);
  if (e.length > 0 || n.length > 0) return {
    firstName: e,
    lastName: n
  };
  const [i, r] = kvc(t.accountDisplayName);
  return {
    firstName: i,
    lastName: r
  };
}
function yvc(t) {
  const e = t.trim();
  if (e.length === 0) return !1;
  const n = /^https?:\/\//i.test(e) ? e : `https://${e}`,
    i = URL.parse(n);
  if (i === null || i.protocol !== "http:" && i.protocol !== "https:") return !1;
  const r = i.hostname;
  if (r.length === 0 || r.length > 253 || r.startsWith(".") || r.endsWith(".")) return !1;
  const s = r.split(".");
  if (s.length < 2 || s.some(a => a.length === 0 || a.length > 63)) return !1;
  const o = s[s.length - 1] ?? "";
  return /^[a-z]{2,}$/i.test(o);
}
function xAC() {
  return Array.from({
    length: NPt
  }, () => "");
}
function ca_(t) {
  const e = xAC();
  if (!t) return e;
  for (let n = 0; n < NPt; n++) {
    const i = t[`link${n + 1}`];
    typeof i == "string" && (e[n] = i);
  }
  return e;
}
function AAC(t) {
  const e = {};
  return t.slice(0, NPt).forEach((n, i) => {
    const r = n.trim();
    r.length === 0 || !yvc(r) || (e[`link${i + 1}`] = r);
  }), e;
}
function RAC(t, e) {
  const n = i => i.map(r => r.trim()).join("\0");
  return n(t) === n(e);
}
function PAC(t) {
  const e = [];
  return t.forEach((n, i) => {
    const r = n.trim();
    r.length > 0 && !yvc(r) && e.push(i);
  }), e;
}
function ua_(t) {
  return PAC(t).length > 0;
}
function da_(t, e) {
  const n = e.firstName !== t.firstName || e.lastName !== t.lastName,
    i = e.selectedFile !== null || e.avatarUrl.trim() !== t.avatarUrl.trim(),
    r = !RAC(e.links, t.links),
    s = e.isPublic !== t.isPublic;
  return {
    nameDirty: n,
    avatarDirty: i,
    linksDirty: r,
    publicDirty: s,
    anyDirty: n || i || r || s
  };
}
function Svc(t) {
  let e = -1;
  for (let n = 0; n < Math.min(t.length, NPt); n++) (t[n] ?? "").trim().length > 0 && (e = n);
  return Math.max(1, e + 1);
}
function kvc(t) {
  const e = t.trim().split(/\s+/).filter(Boolean);
  return e.length === 0 ? ["", ""] : [e[0] ?? "", e.slice(1).join(" ")];
}
function MAC(t) {
  return fa_.has(t.type) ? t.size < 1 || t.size > ma_ ? "Profile image must be smaller than 2 MB." : null : "Profile image must be a PNG, JPEG, or WebP file.";
}
function ha_(t, e) {
  if ($Di(t)) return HDi;
  if (t instanceof Ts) switch (t.code) {
    case tr.Unavailable:
    case tr.DeadlineExceeded:
      return "Couldn't reach the Cursor server. Check your connection and try again.";
    case tr.Unauthenticated:
      return "We couldn't verify your session. Sign in again and retry.";
    case tr.PermissionDenied:
      return "Your account doesn't have access to edit this profile.";
    default:
      {
        const i = t.rawMessage.trim();
        return i.length > 0 && i.length <= 160 ? i : e;
      }
  }
  const n = t instanceof Error ? t.message.trim() : "";
  return n.length > 0 && n.length <= 160 && !/^[{[<]/.test(n) ? n : e;
}
var NPt,
  pa_,
  ma_,
  fa_,
  wvc = L({
    "profile-settings-utils.js"() {
      "use strict";

      E(), zo(), Gd(), GXt(), NPt = 4, pa_ = ["x.com/handle", "github.com/handle", "linkedin.com/in/handle", "website.com"], ma_ = 2 * 1024 * 1024, fa_ = new Set(["image/png", "image/jpeg", "image/webp"]);
    }
  });
import { c as ga_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
async function DAC(t, e) {
  let n = "";
  try {
    n = (await t.getEmailAndSignUpType()).email ?? "";
  } catch {}
  const i = await t.dashboardClient(),
    [r, s] = await Promise.all([i.getUserProfile(new yJr({
      includeActivitySummary: !1
    }), {
      signal: e
    }), EWl(t)]),
    o = r.profile,
    {
      firstName: a,
      lastName: l
    } = IAC({
      profileDisplayName: o?.displayName ?? "",
      accountDisplayName: s?.displayName ?? ""
    }),
    c = (o?.avatarUrl ?? "").trim() || (s?.pictureUrl ?? "").trim(),
    u = r.publicVisibilityAllowed ?? !0,
    d = la_(o?.visibility),
    h = CAC(r.maxVisibility, u);
  return {
    signedIn: !0,
    snapshot: {
      email: n,
      firstName: a,
      lastName: l,
      avatarUrl: c,
      handle: o?.handle ?? "",
      links: ca_(o?.links),
      visibility: d,
      isPublic: d === "PUBLIC",
      publicVisibilityAllowed: u,
      maxVisibility: h
    }
  };
}
async function NAC(t, e) {
  if (!t.isAuthenticated()) return {
    signedIn: !1
  };
  const n = AbortSignal.timeout(va_),
    i = AbortSignal.any([e, n]);
  try {
    return await n$e(DAC(t, i), "Profile settings fetch aborted", i);
  } catch (r) {
    throw n.aborted && !e.aborted ? new Error("Timed out loading your profile. Check your connection and try again.") : r;
  }
}
function LAC() {
  const t = ga_(7),
    e = Qe(ts),
    {
      teamId: n
    } = wDe();
  let i;
  t[0] !== n ? (i = K8i.byTeam(n), t[0] = n, t[1] = i) : i = t[1];
  let r;
  t[2] !== e ? (r = o => {
    const {
      signal: a
    } = o;
    return NAC(e, a);
  }, t[2] = e, t[3] = r) : r = t[3];
  let s;
  return t[4] !== i || t[5] !== r ? (s = {
    queryKey: i,
    queryFn: r,
    gcTime: 0
  }, t[4] = i, t[5] = r, t[6] = s) : s = t[6], em(s);
}
async function OAC(t, e, n) {
  const {
      baseline: i,
      firstName: r,
      lastName: s,
      avatarUrl: o,
      selectedFile: a,
      links: l,
      isPublic: c
    } = e,
    u = await t.dashboardClient(),
    {
      nameDirty: d,
      avatarDirty: h,
      linksDirty: p,
      publicDirty: f
    } = da_(i, {
      firstName: r,
      lastName: s,
      avatarUrl: o,
      selectedFile: a,
      links: l,
      isPublic: c
    });
  let g = i;
  if (d && (await u.updateUserName(new kqa({
    firstName: r.trim(),
    lastName: s.trim()
  })), g = {
    ...g,
    firstName: r.trim(),
    lastName: s.trim()
  }), a !== null) {
    const _ = new Uint8Array(await a.arrayBuffer()),
      b = await u.uploadUserProfilePicture(new wqa({
        contentType: a.type,
        bytes: _
      }));
    g = {
      ...g,
      avatarUrl: b.profilePictureUrl ?? ""
    };
  } else if (h) {
    const _ = await u.updateUserProfilePicture(new Cqa({}));
    g = {
      ...g,
      avatarUrl: _.profilePictureUrl ?? ""
    };
  }
  if (p || f) {
    const _ = EAC({
        isPublic: c,
        hasTeam: n.hasTeam,
        hasTeamLoading: n.hasTeamLoading,
        maxVisibility: i.maxVisibility
      }),
      y = (await u.updateUserProfile(new Sza({
        visibility: _,
        links: AAC(l)
      }))).profile,
      S = la_(y?.visibility);
    g = {
      ...g,
      links: ca_(y?.links),
      visibility: S,
      isPublic: S === "PUBLIC"
    };
  }
  return g;
}
function FAC() {
  const t = ga_(9),
    e = Qe(ts),
    n = o0(),
    {
      teamId: i
    } = wDe();
  let r;
  t[0] !== e || t[1] !== i ? (r = a => OAC(e, a, {
    hasTeam: i !== void 0,
    hasTeamLoading: !e.hasResolvedTeamMembership()
  }), t[0] = e, t[1] = i, t[2] = r) : r = t[2];
  let s;
  t[3] !== n || t[4] !== i ? (s = a => {
    n.setQueryData(K8i.byTeam(i), {
      signedIn: !0,
      snapshot: a
    });
  }, t[3] = n, t[4] = i, t[5] = s) : s = t[5];
  let o;
  return t[6] !== r || t[7] !== s ? (o = {
    mutationFn: r,
    onSuccess: s
  }, t[6] = r, t[7] = s, t[8] = o) : o = t[8], _T(o);
}
var K8i,
  va_,
  BAC = L({
    "use-profile-settings.react.js"() {
      "use strict";

      E(), xh(), Mu(), bi(), Rs(), l5i(), Yn(), CKe(), wvc(), K8i = {
        all: ["glass", "profile-settings"],
        byTeam: t => [...K8i.all, t ?? "personal"]
      }, va_ = 15e3;
    }
  });
import { c as bFs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as Cvc, useRef as UAC, useState as qYe } from "./react-runtime/react/esm-index-production.js";
import { jsx as $k, jsxs as pK } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jAC() {
  const t = bFs(1);
  let e;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = pK(kCs, {
    client: aa_,
    children: [$k($AC, {}), $k(HAC, {})]
  }), t[0] = e) : e = t[0], e;
}
function $AC() {
  const t = bFs(4),
    e = Qe(ts),
    n = o0();
  let i, r;
  return t[0] !== e || t[1] !== n ? (i = () => {
    let s = !1,
      o;
    e.getEmailAndSignUpType().then(l => {
      const {
        email: c
      } = l;
      s || (o = c);
    });
    const a = () => {
      e.getEmailAndSignUpType().then(l => {
        const {
          email: c
        } = l;
        s || c === o || (o = c, n.resetQueries({
          queryKey: K8i.all
        }));
      });
    };
    return e.addLoginChangedListener(a), () => {
      s = !0, e.removeLoginChangedListener(a);
    };
  }, r = [e, n], t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (i = t[2], r = t[3]), Cvc(i, r), null;
}
function HAC() {
  const t = bFs(25),
    e = LAC(),
    {
      refetch: n
    } = e,
    i = IKw(500);
  let r, s;
  if (t[0] !== n ? (r = () => {
    const l = () => void n();
    return window.addEventListener("focus", l), () => window.removeEventListener("focus", l);
  }, s = [n], t[0] = n, t[1] = r, t[2] = s) : (r = t[1], s = t[2]), Cvc(r, s), e.data === void 0) {
    if (e.isError) {
      if ($Di(e.error)) {
        let b;
        return t[3] === Symbol.for("react.memo_cache_sentinel") ? (b = $k(sa_, {
          sectionTitle: "Profile"
        }), t[3] = b) : b = t[3], b;
      }
      let u;
      t[4] !== e.error ? (u = ha_(e.error, "Failed to load your profile. Please try again."), t[4] = e.error, t[5] = u) : u = t[5];
      const d = u;
      let h;
      t[6] !== d ? (h = $k("span", {
        className: "glass-17t3aaf",
        children: d
      }), t[6] = d, t[7] = h) : h = t[7];
      let p;
      t[8] !== n ? (p = () => void n(), t[8] = n, t[9] = p) : p = t[9];
      const f = e.isFetching ? "Retrying\u2026" : "Retry";
      let g;
      t[10] !== e.isFetching || t[11] !== p || t[12] !== f ? (g = $k(Fn, {
        disabled: e.isFetching,
        onClick: p,
        size: "md",
        variant: "outline",
        children: f
      }), t[10] = e.isFetching, t[11] = p, t[12] = f, t[13] = g) : g = t[13];
      let _;
      return t[14] !== h || t[15] !== g ? (_ = $k(rK, {
        title: "Profile",
        children: pK("div", {
          className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-ehausa glass-t9g0qb glass-g31tg3 glass-20eq2h glass-43mhey",
          children: [h, g]
        })
      }), t[14] = h, t[15] = g, t[16] = _) : _ = t[16], _;
    }
    let l;
    t[17] !== i ? (l = i ? $k(Ig, {
      "aria-label": "Loading your profile",
      indeterminate: !0,
      size: "lg",
      variant: "ring"
    }) : null, t[17] = i, t[18] = l) : l = t[18];
    let c;
    return t[19] !== l ? (c = $k(rK, {
      title: "Profile",
      children: $k("div", {
        className: "glass-78zum5 glass-1skkevw glass-6s0dn4 glass-l56j7k glass-19aaqeu",
        children: l
      })
    }), t[19] = l, t[20] = c) : c = t[20], c;
  }
  if (!e.data.signedIn) {
    let l;
    return t[21] === Symbol.for("react.memo_cache_sentinel") ? (l = $k(rK, {
      title: "Profile",
      children: $k("div", {
        className: "glass-t9g0qb glass-g31tg3 glass-20eq2h glass-43mhey glass-19aaqeu",
        children: "Sign in to view and edit your profile."
      })
    }), t[21] = l) : l = t[21], l;
  }
  const o = e.data.snapshot.handle || "unclaimed";
  let a;
  return t[22] !== e.data.snapshot || t[23] !== o ? (a = $k(WAC, {
    snapshot: e.data.snapshot
  }, o), t[22] = e.data.snapshot, t[23] = o, t[24] = a) : a = t[24], a;
}