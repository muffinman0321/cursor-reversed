var Mai = KYn(i(function (e) {
    const a = ZYn(5),
      {
        displayName: s,
        inheritColor: l
      } = e,
      p = (l === void 0 ? !1 : l) && Q$.markdownInheritColor;
    let m;
    a[0] !== p ? (m = [Q$.nonSelectableLabel, Q$.markdownFill, p], a[0] = p, a[1] = m) : m = a[1];
    let b;
    return a[2] !== s || a[3] !== m ? (b = TS(og, {
      singleLine: !0,
      generatedChildStyles: zFi,
      stylexStyles: m,
      children: s
    }), a[2] = s, a[3] = m, a[4] = b) : b = a[4], b;
  }, "TriggerDisplayName")),
  Z0e = KYn(i(function (e) {
    const a = ZYn(61),
      {
        displayName: s,
        buttonVariant: l,
        size: u,
        rounded: p,
        appearance: m,
        showChevron: b,
        splitVariantDetail: g,
        chevronSize: _,
        triggerProps: k,
        triggerStyle: x,
        triggerTextStyle: C,
        ref: E,
        useBaseModelDisplayName: A,
        tooltipTitle: $,
        tooltipShortcut: I,
        tooltipShortcutRows: R,
        tooltipPlacement: M
      } = e,
      P = l === void 0 ? "ghost" : l,
      j = u === void 0 ? "sm" : u,
      L = m === void 0 ? "default" : m,
      z = b === void 0 ? !0 : b,
      B = g === void 0 ? !1 : g,
      F = _ === void 0 ? 9 : _,
      q = A === void 0 ? !1 : A,
      H = M === void 0 ? "bottom" : M,
      Z = Aai();
    let V, K;
    a[0] !== Z || a[1] !== s || a[2] !== B || a[3] !== q ? (s !== void 0 ? V = s : Z ? V = Rai(Z.state, Z.models, q) : V = "Select model", K = B && Z !== null && Z.state.selections.length > 0 ? Nai(V, Qze(Z.state.selections[0], Z.models)) : void 0, a[0] = Z, a[1] = s, a[2] = B, a[3] = q, a[4] = V, a[5] = K) : (V = a[4], K = a[5]);
    const X = K,
      te = (X ? V : void 0) ?? V,
      ne = typeof k?.["aria-label"] == "string" && k["aria-label"].length > 0 ? k["aria-label"] : te === "Select model" ? te : `${te}, select model`,
      ie = x != null && x !== !1;
    let W;
    a[6] !== L ? (W = Iai(L), a[6] = L, a[7] = W) : W = a[7];
    const oe = W;
    let le;
    a[8] !== ie ? (le = Ne({
      rootClass: "ui-model-picker__trigger",
      stylexStyles: ie ? !1 : lin()
    }), a[8] = ie, a[9] = le) : le = a[9];
    const Q = le,
      ce = L === "input-shell" && Q$.textInputShell;
    let de;
    a[10] !== ce || a[11] !== C ? (de = Ne({
      rootClass: "ui-model-picker__trigger-text",
      stylexStyles: [Q$.text, ce, C]
    }), a[10] = ce, a[11] = C, a[12] = de) : de = a[12];
    const pe = de,
      ye = L === "input-shell" && Q$.chevronInputShell;
    let ue;
    a[13] !== ye ? (ue = Ne({
      rootClass: "ui-model-picker__trigger-chevron",
      stylexStyles: [Q$.chevron, ye]
    }), a[13] = ye, a[14] = ue) : ue = a[14];
    const ge = ue;
    let we;
    a[15] === Symbol.for("react.memo_cache_sentinel") ? (we = Ne({
      rootClass: "ui-model-picker__trigger-variant-suffix",
      stylexStyles: Q$.variantSuffix
    }), a[15] = we) : we = a[15];
    const Ce = we,
      [Ae, Se] = Vvi(!1),
      je = k?.onPointerMove,
      He = k?.onPointerLeave;
    let Ue;
    a[16] !== je ? (Ue = i(ze => {
      je?.(ze), Se(!0);
    }, "t17"), a[16] = je, a[17] = Ue) : Ue = a[17];
    const et = Ue;
    let ut;
    a[18] !== He ? (ut = i(ze => {
      He?.(ze), Se(!1);
    }, "t18"), a[18] = He, a[19] = ut) : ut = a[19];
    const nt = ut;
    let Ve;
    a[20] !== oe || a[21] !== ie || a[22] !== x ? (Ve = ie ? [lin(), oe, x] : oe, a[20] = oe, a[21] = ie, a[22] = x, a[23] = Ve) : Ve = a[23];
    const Ie = Ae ? !0 : void 0,
      De = X?.name ?? V,
      Ze = X?.name ?? V;
    let Ge;
    a[24] !== De || a[25] !== Ze ? (Ge = TS(Mai, {
      displayName: Ze,
      inheritColor: !0
    }, De), a[24] = De, a[25] = Ze, a[26] = Ge) : Ge = a[26];
    let at;
    a[27] !== Ge || a[28] !== pe.className || a[29] !== pe.style ? (at = TS("span", {
      className: pe.className,
      style: pe.style,
      children: Ge
    }), a[27] = Ge, a[28] = pe.className, a[29] = pe.style, a[30] = at) : at = a[30];
    let Me;
    a[31] !== X ? (Me = X && TS("span", {
      className: Ce.className,
      style: Ce.style,
      children: TS(Mai, {
        displayName: X.detail
      }, X.detail)
    }), a[31] = X, a[32] = Me) : Me = a[32];
    let We;
    a[33] !== ge || a[34] !== F || a[35] !== z ? (We = z && TS(Mn, {
      name: "chevron-down",
      size: F,
      className: ge.className,
      style: ge.style
    }), a[33] = ge, a[34] = F, a[35] = z, a[36] = We) : We = a[36];
    let re;
    a[37] !== P || a[38] !== nt || a[39] !== et || a[40] !== E || a[41] !== p || a[42] !== j || a[43] !== Ve || a[44] !== Ie || a[45] !== at || a[46] !== Me || a[47] !== We || a[48] !== ne || a[49] !== Q.className || a[50] !== Q.style || a[51] !== k ? (re = Qvi($a, {
      ref: E,
      variant: P,
      size: j,
      rounded: p,
      rootStyle: Ve,
      className: Q.className,
      style: Q.style,
      ...k,
      "aria-label": ne,
      "data-pointer-hover-intent": Ie,
      onPointerLeave: nt,
      onPointerMove: et,
      children: [at, Me, We]
    }), a[37] = P, a[38] = nt, a[39] = et, a[40] = E, a[41] = p, a[42] = j, a[43] = Ve, a[44] = Ie, a[45] = at, a[46] = Me, a[47] = We, a[48] = ne, a[49] = Q.className, a[50] = Q.style, a[51] = k, a[52] = re) : re = a[52];
    const Je = re;
    if (!$ && !I && !R?.length) return Je;
    let rt;
    a[53] !== I || a[54] !== R || a[55] !== $ ? (rt = R?.length ? TS(Iq, {
      shortcutRows: R,
      title: $
    }) : I ? TS(Iq, {
      shortcut: I,
      title: $
    }) : TS(Iq, {
      title: $
    }), a[53] = I, a[54] = R, a[55] = $, a[56] = rt) : rt = a[56];
    const lt = rt;
    let Fe;
    return a[57] !== lt || a[58] !== H || a[59] !== Je ? (Fe = TS(hm, {
      content: lt,
      offset: 6,
      placement: H,
      sameAxisOnly: !0,
      children: Je
    }), a[57] = lt, a[58] = H, a[59] = Je, a[60] = Fe) : Fe = a[60], Fe;
  }, "ModelPickerTrigger")),
  BFi = new WeakSet();
function Pai(r) {
  BFi.add(r.nativeEvent);
}
i(Pai, "markPromptInputInteractiveClick");
function D8(r) {
  return r?.routedModelViewConfig;
}
i(D8, "getRoutedModelViewConfig");
function uin(r) {
  const e = D8(r)?.title?.trim();
  return e || void 0;
}
i(uin, "getRoutedModelViewTitle");
function din(r) {
  const a = D8(r)?.routedModelViewToNamedViewToggle?.subtitle?.trim();
  if (a !== void 0 && a !== "") return a;
}
i(din, "getRoutedModelViewToNamedViewToggleSubtitle");
function eBe(r) {
  return D8(r)?.routedModelViewToNamedViewToggle?.setToLastNamedModel;
}
i(eBe, "getRoutedModelViewToNamedViewToggleSetToLastNamedModel");
function pin(r) {
  const a = D8(r)?.routedModelViewToNamedViewToggle?.titleMarkdown?.trim();
  return a || void 0;
}
i(pin, "getRoutedModelViewToNamedViewToggleTitleMarkdown");
function min(r) {
  return D8(r)?.routedModelViewToNamedViewButton !== void 0;
}
i(min, "getUsesRoutedModelViewToNamedViewButton");
function K0e(r) {
  return D8(r)?.routedModelViewToNamedViewToggle !== void 0;
}
i(K0e, "getUsesRoutedModelViewToNamedViewToggle");
function jai(r) {
  return D8(r)?.hideSearchBar === !0;
}
i(jai, "getHideSearchBarInRoutedModelView");
function Lai(r) {
  return r?.hideSearchBar === !0;
}
i(Lai, "getHideSearchBar");
function fin(r) {
  return r?.hideAddModels === !0;
}
i(fin, "getHideAddModels");
function X0e(r) {
  const e = r?.modelSelectionRestrictionMessage?.trim();
  return e || void 0;
}
i(X0e, "getModelSelectionRestrictionMessage");
function hin(r) {
  return D8(r)?.hideRoutedModelView === !0;
}
i(hin, "getHideRoutedModelView");
function gin(r) {
  const a = D8(r)?.routedModelViewToNamedViewButton?.markdown?.trim();
  return a || void 0;
}
i(gin, "getRoutedModelViewToNamedViewButtonMarkdown");
function tBe(r) {
  return r?.namedModelsViewConfig;
}
i(tBe, "getNamedModelsViewConfig");
function Dai(r) {
  return tBe(r)?.namedViewToRoutedModelViewButton !== void 0;
}
i(Dai, "getUsesNamedViewToRoutedModelViewButton");
function nBe(r, e) {
  return e !== !0 && Dai(r);
}
i(nBe, "shouldShowNamedViewToRoutedModelViewButton");
function Fai(r) {
  return tBe(r)?.namedViewToRoutedModelViewToggle !== void 0;
}
i(Fai, "getUsesNamedViewToRoutedModelViewToggle");
function Oai(r) {
  const a = tBe(r)?.namedViewToRoutedModelViewButton?.markdown?.trim();
  return a || void 0;
}
i(Oai, "getNamedViewToRoutedModelViewButtonMarkdown");
function bin(r, e) {
  return (e ? r.tooltipDataForMaxMode ?? r.tooltipData : r.tooltipData)?.markdownContent;
}
i(bin, "getModelTooltipMarkdown");
function rBe({
  model: r,
  variant: e,
  maxMode: a,
  override: s
}) {
  return s ?? (r.parameterDefinitions.length > 0 ? e.tooltipData?.markdownContent : void 0) ?? bin(r, a);
}
i(rBe, "getModelRowTooltipMarkdown"), Aa();
var yin;
function zai(r) {
  return typeof Intl.Segmenter != "function" ? Array.from(r) : (yin ?? (yin = new Intl.Segmenter(void 0, {
    granularity: "grapheme"
  })), Array.from(yin.segment(r), ({
    segment: e
  }) => e));
}
i(zai, "splitGraphemes");
function Bai(r, e) {
  const a = r.length,
    s = e.map(u => ({
      start: Math.max(0, Math.min(u.start, a)),
      end: Math.max(0, Math.min(u.end, a))
    })).filter(u => u.end > u.start).sort((u, p) => u.start - p.start || u.end - p.end),
    l = [];
  for (const u of s) {
    const p = l[l.length - 1];
    if (!p) {
      l.push(u);
      continue;
    }
    u.start <= p.end ? p.end = Math.max(p.end, u.end) : l.push(u);
  }
  return l;
}
i(Bai, "normalizeMatchRanges");
function win(r) {
  const e = [],
    a = [];
  let s = "",
    l = 0;
  for (; l < r.length;) {
    const u = r.codePointAt(l),
      p = u !== void 0 && u > 65535 ? 2 : 1,
      m = l + p,
      b = r.slice(l, m).toLocaleLowerCase();
    for (let g = 0; g < b.length; g++) e.push(l), a.push(m);
    s += b, l = m;
  }
  return {
    folded: s,
    originStart: e,
    originEnd: a
  };
}
i(win, "foldCodePoints");
function qai(r) {
  const e = new Uint8Array(r.length + 1);
  let a = 0;
  for (const s of zai(r)) e[a] = 1, a += s.length;
  return e[r.length] = 1, e;
}
i(qai, "graphemeBoundaries");
function _in(r, e, a, s, l) {
  let u = Math.max(0, Math.min(s, e.length)),
    p = Math.max(0, Math.min(l, e.length));
  for (; u > 0 && a[u] === 0;) u--;
  for (; p < e.length && a[p] === 0;) p++;
  if (p <= u) return;
  const m = r[r.length - 1];
  m !== void 0 && m.start === u && m.end === p || r.push({
    start: u,
    end: p
  });
}
i(_in, "pushGraphemeRange");
function Uai({
  text: r,
  query: e
}) {
  if (!e) return [];
  const a = e.toLocaleLowerCase();
  if (a.length === 0) return [];
  const s = qai(r),
    l = [],
    u = r.toLocaleLowerCase();
  if (u.length === r.length) {
    let g = 0;
    for (; g <= u.length;) {
      const _ = u.indexOf(a, g);
      if (_ === -1) break;
      _in(l, r, s, _, _ + a.length), g = _ + 1;
    }
    return l;
  }
  const p = win(r),
    m = win(e).folded;
  if (m.length === 0) return [];
  let b = 0;
  for (; b <= p.folded.length;) {
    const g = p.folded.indexOf(m, b);
    if (g === -1) break;
    const _ = g + m.length,
      k = p.originStart[g],
      x = p.originEnd[_ - 1];
    k !== void 0 && x !== void 0 && _in(l, r, s, k, x), b = g + 1;
  }
  return l;
}
i(Uai, "findSubstringMatchRanges");
var qFi = /:icon-[a-z0-9-]+:/g;
function Gai(r) {
  return r.replace(/<[^>]*>/g, "");
}
i(Gai, "stripHtmlTags");
function iBe(r) {
  return Gai(r).replace(qFi, "");
}
i(iBe, "stripHtmlTagsAndIcons");
function Wai(r, e) {
  return Uai({
    text: r,
    query: e
  });
}
i(Wai, "findMatchRanges");
function Hai(r, e, a) {
  if (e.length === 0) return r;
  const s = Bai(iBe(r), e);
  if (s.length === 0) return r;
  let l = "",
    u = 0,
    p = 0,
    m = 0,
    b = !1;
  for (; u < r.length;) {
    if (r[u] === "<") {
      b && (l += "</span>", b = !1);
      const _ = r.indexOf(">", u);
      if (_ === -1) {
        l += r.slice(u);
        break;
      }
      l += r.slice(u, _ + 1), u = _ + 1;
      continue;
    }
    if (r[u] === ":") {
      const _ = r.slice(u).match(/^:icon-[a-z0-9-]+:/);
      if (_) {
        b && (l += "</span>", b = !1), l += _[0], u += _[0].length;
        continue;
      }
    }
    const g = s[m];
    if (g && p >= g.start && p < g.end && !b && (l += `<span class="${a}">`, b = !0), b && g && p >= g.end) {
      l += "</span>", b = !1, m++;
      const _ = s[m];
      _ && p >= _.start && p < _.end && (l += `<span class="${a}">`, b = !0);
    }
    l += r[u], u++, p++;
  }
  return b && (l += "</span>"), l;
}
i(Hai, "highlightHtmlContent");
function O0(r) {
  return r ? iBe(r).replace(/\s+/g, " ").trim().toLowerCase() : "";
}
i(O0, "normalizeSearchText");
var Vai,
  Zai = "";
function vin(r) {
  return r !== Vai && (Zai = O0(r), Vai = r), Zai;
}
i(vin, "normalizeSearchQuery");
var Kai = new WeakMap();
function Xai(r) {
  let e = Kai.get(r);
  return e === void 0 && (e = O0(r.displayName), Kai.set(r, e)), e;
}
i(Xai, "getVariantSearchText");
var Yai = new WeakMap();
function kin(r) {
  let e = Yai.get(r);
  if (e === void 0) {
    const a = r.visibleInRoutedModelView === !0 ? [] : r.variants.map(Xai),
      s = O0(r.clientDisplayName);
    e = {
      searchableText: [O0(r.name), O0(r.name.replace(/-/g, " ")), s, ...a].filter(Boolean).join(" "),
      variantNames: a,
      clientName: s
    }, Yai.set(r, e);
  }
  return e;
}
i(kin, "getModelSearchIndex");
function xin(r, e) {
  const a = vin(e);
  return a ? kin(r).searchableText.includes(a) : !0;
}
i(xin, "doesModelMatchSearchQuery");
function Cin(r, e) {
  const a = vin(e);
  if (!a) return 4;
  const {
    variantNames: s,
    clientName: l
  } = kin(r);
  return s.some(u => u.startsWith(a)) ? 0 : s.some(u => u.includes(a)) ? 1 : l.startsWith(a) ? 2 : l.includes(a) ? 3 : 4;
}
i(Cin, "getModelMatchScore"), zo(), Aa(), g1(), e3(), zo(), Li();
var JC = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-11twubx",
    khDVqt: "ui-uxw1ft",
    kMv6JI: "ui-1acoasx",
    krdFHd: "ui-1bi1pm6",
    kfmiAY: "ui-4ao1vk",
    kT0f0o: "ui-cwn6ta",
    kVL7Gh: "ui-42qtjs",
    kGuDYH: "ui-1wm8ruf",
    kLWn49: "ui-spwq11",
    khiITx: "ui-vmahel",
    kTUp5R: "ui-lh3980",
    $$css: !0
  },
  sizeSm: {
    kLKAdn: "ui-exx8yu",
    kwRFfy: "ui-1hcev8z",
    kGO01o: "ui-18d9i69",
    kZCmMZ: "ui-149t747",
    $$css: !0
  },
  sizeMd: {
    kLKAdn: "ui-493x5y",
    kwRFfy: "ui-1tlft3r",
    kGO01o: "ui-b6dno7",
    kZCmMZ: "ui-tw3t59",
    $$css: !0
  },
  pill: {
    krdFHd: "ui-inloh",
    kfmiAY: "ui-zbf5sq",
    kT0f0o: "ui-jpqjuy",
    kVL7Gh: "ui-mzb00y",
    $$css: !0
  },
  pillSizeSm: {
    kLKAdn: "ui-493x5y",
    kwRFfy: "ui-196pc8s",
    kGO01o: "ui-b6dno7",
    kZCmMZ: "ui-22095l",
    $$css: !0
  },
  pillSizeMd: {
    kLKAdn: "ui-5pb957",
    kwRFfy: "ui-19bzwdx",
    kGO01o: "ui-1mmyrcj",
    kZCmMZ: "ui-v853mj",
    $$css: !0
  },
  variantAccent: {
    kMwMTN: "ui-kbann2",
    kWkggS: "ui-gsjhps",
    $$css: !0
  },
  variantNeutral: {
    kMwMTN: "ui-19aaqeu",
    kWkggS: "ui-i07v4r",
    $$css: !0
  },
  variantSuccess: {
    kMwMTN: "ui-1w5rjie",
    kWkggS: "ui-18wk26n",
    $$css: !0
  },
  variantWarn: {
    kMwMTN: "ui-1izesbo",
    kWkggS: "ui-t9f1jb",
    $$css: !0
  },
  variantDanger: {
    kMwMTN: "ui-1jh5svw",
    kWkggS: "ui-qhj6il",
    $$css: !0
  }
};
function Jai({
  pill: r,
  size: e,
  variant: a
}) {
  return [JC.base, e === "sm" ? JC.sizeSm : JC.sizeMd, r ? [JC.pill, e === "sm" ? JC.pillSizeSm : JC.pillSizeMd] : null, Sin(a)];
}
i(Jai, "badgeStyleForProps");
function Sin(r) {
  switch (r) {
    case "accent":
      return JC.variantAccent;
    case "neutral":
      return JC.variantNeutral;
    case "success":
      return JC.variantSuccess;
    case "warn":
      return JC.variantWarn;
    case "danger":
      return JC.variantDanger;
  }
}
i(Sin, "badgeVariantColorStyle");
function Ein(r) {
  const e = dki(24);
  let a, s, l, u, p, m, b, g;
  e[0] !== r ? ({
    children: a,
    variant: p,
    size: m,
    pill: b,
    as: g,
    className: s,
    style: u,
    ...l
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b, e[8] = g) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7], g = e[8]);
  const _ = p === void 0 ? "neutral" : p,
    k = m === void 0 ? "md" : m,
    x = b === void 0 ? !1 : b,
    C = g === void 0 ? "span" : g;
  let E;
  e[9] !== s || e[10] !== x || e[11] !== k || e[12] !== u || e[13] !== _ ? (E = Ne({
    rootClass: "ui-status-badge",
    stylexStyles: Jai({
      pill: x,
      size: k,
      variant: _
    }),
    className: s,
    style: u
  }), e[9] = s, e[10] = x, e[11] = k, e[12] = u, e[13] = _, e[14] = E) : E = e[14];
  const A = E,
    $ = x || void 0;
  let I;
  return e[15] !== C || e[16] !== a || e[17] !== l || e[18] !== A.className || e[19] !== A.style || e[20] !== k || e[21] !== $ || e[22] !== _ ? (I = pki(C, {
    className: A.className,
    style: A.style,
    "data-variant": _,
    "data-size": k,
    "data-pill": $,
    ...l,
    children: a
  }), e[15] = C, e[16] = a, e[17] = l, e[18] = A.className, e[19] = A.style, e[20] = k, e[21] = $, e[22] = _, e[23] = I) : I = e[23], I;
}
i(Ein, "Badge"), Aa(), mIe(), Li(), Aa();
function Qai(r) {
  const e = F$e(3),
    {
      count: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = {
    className: "ui-19aaqeu ui-1bfovwe"
  }, e[0] = s) : s = e[0];
  const l = s;
  let u;
  return e[1] !== a ? (u = O$e("span", {
    className: l.className,
    style: l.style,
    "data-testid": "model-count-label",
    children: [a, "x"]
  }), e[1] = a, e[2] = u) : u = e[2], u;
}
i(Qai, "ModelCountLabel");
function eoi(r) {
  const e = F$e(11),
    {
      count: a
    } = r,
    {
      getTriggerProps: s
    } = Bi.SubMenu.useContext();
  let l;
  e[0] !== s ? (l = s(), e[0] = s, e[1] = l) : l = e[1];
  const u = l;
  let p, m;
  e[2] !== u ? ({
    onClick: p,
    ...m
  } = u, e[2] = u, e[3] = p, e[4] = m) : (p = e[3], m = e[4]);
  let b;
  e[5] !== p ? (b = i(_ => {
    _.stopPropagation(), typeof p == "function" && p(_);
  }, "t2"), e[5] = p, e[6] = b) : b = e[6];
  let g;
  return e[7] !== a || e[8] !== m || e[9] !== b ? (g = O$e($a, {
    variant: "text",
    size: "sm",
    className: "ui-model-picker__count-btn",
    "data-testid": "model-count-dropdown",
    ...m,
    onClick: b,
    trailingIcon: "chevron-down",
    children: [a, "x"]
  }), e[7] = a, e[8] = m, e[9] = b, e[10] = g) : g = e[10], g;
}
i(eoi, "ModelCountDropdownTrigger");
function Ain(r) {
  const e = F$e(10),
    {
      count: a,
      modelId: s
    } = r,
    {
      state: l,
      maxModelCount: u,
      maxSelectedModelCount: p,
      setModelCount: m
    } = Ms(),
    {
      setIsOpen: b
    } = Bi.SubMenu.useContext();
  let g;
  e[0] !== s ? (g = i((A, $) => $.modelId === s ? A : A + ($.count ?? 1), "t1"), e[0] = s, e[1] = g) : g = e[1];
  const _ = l.selections.reduce(g, 0),
    k = p === void 0 ? u : Math.max(1, p - _),
    x = Math.min(u, k);
  let C;
  e[2] !== x ? (C = Array.from({
    length: x
  }, toi), e[2] = x, e[3] = C) : C = e[3];
  let E;
  return e[4] !== a || e[5] !== s || e[6] !== b || e[7] !== m || e[8] !== C ? (E = pme(mki, {
    children: C.map(A => O$e(Bi.Item, {
      onSelect: $ => {
        $.preventDefault(), m(s, A), b(!1);
      },
      trailing: a === A ? pme(Mn, {
        name: "check",
        size: "sm",
        className: "ui-model-picker__param-check"
      }) : void 0,
      children: [A, "x"]
    }, A))
  }), e[4] = a, e[5] = s, e[6] = b, e[7] = m, e[8] = C, e[9] = E) : E = e[9], E;
}
i(Ain, "ModelCountMenuItems");
function toi(r, e) {
  return e + 1;
}
i(toi, "_temp");
function noi(r) {
  const e = F$e(9),
    {
      count: a,
      modelId: s,
      anchorRef: l
    } = r;
  let u;
  e[0] !== a ? (u = pme(eoi, {
    count: a
  }), e[0] = a, e[1] = u) : u = e[1];
  let p;
  e[2] !== a || e[3] !== s ? (p = pme(Bi.SubMenuContent, {
    "aria-label": "Select model count",
    children: pme(Ain, {
      count: a,
      modelId: s
    })
  }), e[2] = a, e[3] = s, e[4] = p) : p = e[4];
  let m;
  return e[5] !== l || e[6] !== u || e[7] !== p ? (m = O$e(Bi.SubMenu, {
    trigger: "click",
    placement: "right",
    anchorRef: l,
    offset: 4,
    closeOnSelect: !0,
    children: [u, p]
  }), e[5] = l, e[6] = u, e[7] = p, e[8] = m) : m = e[8], m;
}
i(noi, "ModelCountDropdown");
var QC = {
    itemContentName: {
      "--ui-model-picker-row-fade-width": "ui-lvxoj5",
      k7Eaqz: "ui-euugli",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kzQI83: "ui-1iyjqo2",
      kmuXW: "ui-s83m0k",
      kCS8Yb: "ui-dl72j9",
      kX1K2I: "ui-zl1669",
      $$css: !0
    },
    itemContentNameUnmasked: {
      kX1K2I: "ui-w4ya9i",
      $$css: !0
    },
    nameMarkdown: {
      k1xSpc: "ui-1lliihq",
      k7Eaqz: "ui-euugli",
      kMwMTN: "ui-1heor9g",
      khDVqt: "ui-uxw1ft",
      $$css: !0
    },
    nameMarkdownParagraph: {
      keoZOQ: "ui-dj266r",
      k71WvV: "ui-14z9mp",
      k1K539: "ui-at24cr",
      keTefX: "ui-1lziwak",
      khDVqt: "ui-uxw1ft",
      $$css: !0
    },
    badge: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kLKAdn: "ui-4p5aij",
      kwRFfy: "ui-1hcev8z",
      kGO01o: "ui-1j85h84",
      kZCmMZ: "ui-149t747",
      krdFHd: "ui-1fqc64z",
      kfmiAY: "ui-s83zq4",
      kT0f0o: "ui-t6ovg4",
      kVL7Gh: "ui-1ru8ea5",
      kGuDYH: "ui-1k6wstc",
      kLWn49: "ui-1b1uo88",
      k63SB2: "ui-1yl5bsf",
      kb6lSQ: "ui-1dg6oi4",
      kP9fke: "ui-tvhhri",
      khDVqt: "ui-uxw1ft",
      khiITx: "ui-vmahel",
      kTUp5R: "ui-lh3980",
      $$css: !0
    },
    badgeAccentStrongBg: {
      kWkggS: "ui-zo5pyv",
      $$css: !0
    },
    itemCheck: {
      kLKAdn: "ui-exx8yu",
      kwRFfy: "ui-1czcfko",
      kGO01o: "ui-18d9i69",
      kZCmMZ: "ui-1qdp5ne",
      $$css: !0
    },
    itemCheckHiddenWhenRowActive: {
      k1xSpc: "ui-3nfvp2 ui-16rpp5e",
      $$css: !0
    },
    itemRightSection: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-1ns6icm",
      $$css: !0
    }
  },
  UFi = {
    p: QC.nameMarkdownParagraph
  };
function Jee(r) {
  const e = D$e(32),
    {
      model: a,
      variant: s,
      multiModelMode: l,
      isDisabled: u,
      searchQuery: p,
      tagline: m
    } = r,
    b = s.displayName;
  let g;
  if (e[0] !== b || e[1] !== p) {
    const $ = iBe(b),
      I = p ? Wai($, p) : [];
    g = I.length > 0 ? Hai(b, I, "ui-model-picker__highlight") : b, e[0] = b, e[1] = p, e[2] = g;
  } else g = e[2];
  const _ = g;
  let k;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-pkkfsy ui-euugli ui-1iyjqo2 ui-s83m0k ui-dl72j9 ui-19aaqeu"
    }
  }, e[3] = k) : k = e[3];
  const x = k[!!u << 0],
    C = u ? `ui-model-picker__item-content ui-model-picker__item-content--disabled ${x.className ?? ""}` : `ui-model-picker__item-content ${x.className ?? ""}`,
    {
      shouldShowModelPickerBadge: E
    } = Ms();
  let A;
  if (e[4] !== _ || e[5] !== C || e[6] !== x.style || e[7] !== a || e[8] !== l || e[9] !== p || e[10] !== E || e[11] !== m || e[12] !== s.suppressNameOverflowFade) {
    let $;
    e[14] !== a || e[15] !== E ? ($ = i(Z => E(a, Z), "t4"), e[14] = a, e[15] = E, e[16] = $) : $ = e[16];
    const I = Yee(a.modelPickerBadges).filter($),
      R = s.suppressNameOverflowFade === !0 && QC.itemContentNameUnmasked;
    let M;
    e[17] !== R ? (M = Ne({
      rootClass: "ui-model-picker__item-content-name",
      stylexStyles: [QC.itemContentName, R]
    }), e[17] = R, e[18] = M) : M = e[18];
    const P = M;
    let j;
    e[19] === Symbol.for("react.memo_cache_sentinel") ? (j = {
      className: "ui-19aaqeu"
    }, e[19] = j) : j = e[19];
    const L = j,
      z = l || void 0,
      B = p ? `${a.name}-${p}` : a.name;
    let F;
    e[20] !== _ || e[21] !== B ? (F = j4(og, {
      generatedChildStyles: UFi,
      stylexStyles: QC.nameMarkdown,
      children: _
    }, B), e[20] = _, e[21] = B, e[22] = F) : F = e[22];
    let q;
    e[23] !== m ? (q = m && j4("span", {
      className: L.className,
      style: L.style,
      children: m
    }), e[23] = m, e[24] = q) : q = e[24];
    let H;
    e[25] !== P.className || e[26] !== P.style || e[27] !== a.name || e[28] !== F || e[29] !== q || e[30] !== z ? (H = zAt("div", {
      className: P.className,
      style: P.style,
      "data-model-picker-item-name": a.name,
      "data-multi-model-mode": z,
      children: [F, q]
    }), e[25] = P.className, e[26] = P.style, e[27] = a.name, e[28] = F, e[29] = q, e[30] = z, e[31] = H) : H = e[31], A = zAt("div", {
      className: C,
      style: x.style,
      children: [H, I.length > 0 ? j4("span", {
        className: "ui-3nfvp2 ui-6s0dn4 ui-1ns6icm ui-2lah0s",
        children: I.map(roi)
      }) : null]
    }), e[4] = _, e[5] = C, e[6] = x.style, e[7] = a, e[8] = l, e[9] = p, e[10] = E, e[11] = m, e[12] = s.suppressNameOverflowFade, e[13] = A;
  } else A = e[13];
  return A;
}
i(Jee, "ModelItemRowContent");
function roi(r) {
  const e = Jrn(r.variant);
  return j4("span", {
    "data-testid": "model-picker-badge",
    "data-variant": e,
    ..._n(Sin(e), QC.badge, e === "accent" ? QC.badgeAccentStrongBg : null),
    children: r.label
  }, rU(r));
}
i(roi, "_temp");
function ioi(r) {
  const e = D$e(9),
    {
      onReset: a
    } = r,
    {
      labels: s
    } = Ms();
  let l;
  e[0] !== a ? (l = i(b => {
    b.stopPropagation(), a();
  }, "t1"), e[0] = a, e[1] = l) : l = e[1];
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = j4(Mn, {
    name: "arrow-ccw",
    size: "xs"
  }), e[2] = u) : u = e[2];
  let p;
  e[3] !== s.restoreDefaultParameters || e[4] !== l ? (p = j4($a, {
    variant: "text",
    "data-testid": "reset-parameters-btn",
    size: "sm",
    rootStyle: FTt,
    frame: "content",
    className: "ui-model-picker__reset-btn",
    "aria-label": s.restoreDefaultParameters,
    onClick: l,
    children: u
  }), e[3] = s.restoreDefaultParameters, e[4] = l, e[5] = p) : p = e[5];
  let m;
  return e[6] !== s.restoreDefaultParameters || e[7] !== p ? (m = j4(hm, {
    content: s.restoreDefaultParameters,
    placement: "top",
    openDelay: 200,
    children: p
  }), e[6] = s.restoreDefaultParameters, e[7] = p, e[8] = m) : m = e[8], m;
}
i(ioi, "ResetModelParametersButton");
function Tin(r) {
  const e = D$e(13),
    {
      modelId: a,
      anchorRef: s,
      isSelected: l,
      multiModelMode: u,
      count: p,
      replaceSelectionIndicatorOnRowActive: m,
      children: b
    } = r,
    g = m === void 0 ? !1 : m;
  let _;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (_ = Ne({
    rootClass: "ui-model-picker__item-right-section",
    stylexStyles: QC.itemRightSection
  }), e[0] = _) : _ = e[0];
  const k = _,
    x = g ? QC.itemCheckHiddenWhenRowActive : null;
  let C;
  e[1] !== x ? (C = Ne({
    rootClass: "ui-model-picker__item-check",
    stylexStyles: [QC.itemCheck, x]
  }), e[1] = x, e[2] = C) : C = e[2];
  const E = C;
  if (!b && !l) return;
  let A;
  e[3] !== s || e[4] !== p || e[5] !== l || e[6] !== E || e[7] !== a || e[8] !== u ? (A = l && (u ? j4(noi, {
    count: p,
    modelId: a,
    anchorRef: s
  }) : j4(Mn, {
    name: "check",
    size: "sm",
    className: E.className,
    style: E.style
  })), e[3] = s, e[4] = p, e[5] = l, e[6] = E, e[7] = a, e[8] = u, e[9] = A) : A = e[9];
  let $;
  return e[10] !== b || e[11] !== A ? ($ = zAt("div", {
    className: k.className,
    style: k.style,
    children: [b, A]
  }), e[10] = b, e[11] = A, e[12] = $) : $ = e[12], $;
}
i(Tin, "ModelItemTrailingControls");
function aBe(r) {
  const e = D$e(5),
    {
      isSelected: a,
      multiModelMode: s,
      count: l
    } = r;
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = Ne({
    rootClass: "ui-model-picker__item-right-section",
    stylexStyles: QC.itemRightSection
  }), e[0] = u) : u = e[0];
  const p = u;
  let m;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
    rootClass: "ui-model-picker__item-check",
    stylexStyles: QC.itemCheck
  }), e[1] = m) : m = e[1];
  const b = m;
  if (!a) return;
  let g;
  return e[2] !== l || e[3] !== s ? (g = j4("div", {
    className: p.className,
    style: p.style,
    children: s ? j4(Qai, {
      count: l
    }) : j4(Mn, {
      name: "check",
      size: "sm",
      className: b.className,
      style: b.style
    })
  }), e[2] = l, e[3] = s, e[4] = g) : g = e[4], g;
}
i(aBe, "ModelItemStaticCountTrailingControls"), zo(), Aa(), Li(), Aa();
function oBe(r) {
  const e = fki(2),
    {
      testId: a
    } = r;
  let s;
  return e[0] !== a ? (s = hki("span", {
    "aria-hidden": !0,
    "data-testid": a,
    className: "ui-2lah0s ui-19j8p08 ui-1feg4er ui-1i4c3av ui-1gxx7xa"
  }), e[0] = a, e[1] = s) : s = e[1], s;
}
i(oBe, "DismissibleBadgeDot");
function aoi(r) {
  const e = JYn(5),
    {
      showDismissibleBadgeDot: a,
      children: s
    } = r;
  let l;
  e[0] !== a ? (l = a ? fme(oBe, {
    testId: "parameter-value-dismissible-dot"
  }) : null, e[0] = a, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = QYn("span", {
    className: "ui-78zum5 ui-6s0dn4 ui-11twubx",
    children: [l, s]
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
i(aoi, "ParameterValueRightSection");
function ooi(r) {
  const e = JYn(9),
    {
      badges: a,
      markdown: s
    } = r;
  let l, u;
  if (e[0] !== a) {
    const b = Yee(a);
    l = "ui-78zum5 ui-dt5ytf ui-1cy8zhl ui-11twubx", u = b.length > 0 ? fme("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-1ns6icm",
      children: b.map(soi)
    }) : null, e[0] = a, e[1] = l, e[2] = u;
  } else l = e[1], u = e[2];
  let p;
  e[3] !== s ? (p = s !== void 0 ? fme(og, {
    children: s
  }) : null, e[3] = s, e[4] = p) : p = e[4];
  let m;
  return e[5] !== l || e[6] !== u || e[7] !== p ? (m = QYn("div", {
    className: l,
    children: [u, p]
  }), e[5] = l, e[6] = u, e[7] = p, e[8] = m) : m = e[8], m;
}
i(ooi, "ParameterValueTooltip");
function soi(r) {
  return fme(Ein, {
    "data-testid": iU(r) ? "parameter-value-dismissible-badge" : "parameter-value-badge",
    size: "sm",
    variant: Jrn(r.variant),
    children: fme("span", {
      className: "ui-tvhhri",
      children: r.label
    })
  }, rU(r));
}
i(soi, "_temp");
function Qee(r) {
  const e = [];
  for (const a of r) {
    const s = a.parameterType?.booleanParameter;
    if (s !== void 0) {
      const u = s.values !== void 0 && s.values.length > 0 ? s.values : [{
        value: "true"
      }, {
        value: "false"
      }];
      e.push({
        kind: "boolean",
        id: a.id,
        name: a.name,
        markdownTooltip: a.markdownTooltip,
        values: u.map(p => ({
          value: p.value,
          displayName: p.displayName ?? (p.value === "true" ? "On" : "Off"),
          blockedByAdminAllowlist: p.blockedByAdminAllowlist
        }))
      });
      continue;
    }
    const l = a.parameterType?.enumParameter;
    l !== void 0 && e.push({
      kind: "enum",
      id: a.id,
      name: a.name,
      markdownTooltip: a.markdownTooltip,
      values: l.values.map(u => ({
        value: u.value,
        displayName: u.displayName ?? u.value,
        markdownTooltip: u.markdownTooltip,
        modelPickerBadges: u.modelPickerBadges,
        blockedByAdminAllowlist: u.blockedByAdminAllowlist
      }))
    });
  }
  return e;
}
i(Qee, "normalizeModelParameterControls");
function $in(r, e) {
  const a = e === "true",
    s = a ? "false" : "true",
    l = nU(r.values.find(b => b.value === s) ?? {}),
    u = nU(r.values.find(b => b.value === e) ?? {}),
    p = l || u,
    m = p ? wai : r.markdownTooltip;
  return {
    isEnabled: a,
    nextValue: s,
    isBlocked: p,
    paramTooltip: m
  };
}
i($in, "getBooleanParameterToggle");
function sBe(r) {
  const e = mme(18),
    {
      parameter: a,
      currentValue: s,
      onValueChange: l
    } = r;
  let u;
  e[0] !== s || e[1] !== a ? (u = $in(a, s), e[0] = s, e[1] = a, e[2] = u) : u = e[2];
  const {
    isEnabled: p,
    nextValue: m,
    isBlocked: b,
    paramTooltip: g
  } = u;
  let _;
  e[3] !== b || e[4] !== m || e[5] !== l ? (_ = i(() => {
    b || l(m);
  }, "t2"), e[3] = b, e[4] = m, e[5] = l, e[6] = _) : _ = e[6];
  let k;
  e[7] !== g ? (k = g ? () => H_(og, {
    children: g
  }) : void 0, e[7] = g, e[8] = k) : k = e[8];
  let x;
  e[9] !== b ? (x = b ? H_("span", {
    className: "ui-4so5ww",
    children: H_(Mn, {
      name: "lock",
      size: "sm",
      className: "ui-model-picker__param-lock"
    })
  }) : void 0, e[9] = b, e[10] = x) : x = e[10];
  let C;
  return e[11] !== b || e[12] !== p || e[13] !== a.name || e[14] !== _ || e[15] !== k || e[16] !== x ? (C = H_(Bi.SwitchItem, {
    checked: p,
    disabled: b,
    onChange: _,
    label: a.name,
    tooltip: k,
    trailing: x,
    children: a.name
  }), e[11] = b, e[12] = p, e[13] = a.name, e[14] = _, e[15] = k, e[16] = x, e[17] = C) : C = e[17], C;
}
i(sBe, "BooleanParameterSection");
function Iin(r) {
  const e = mme(13),
    {
      modelId: a,
      parameterId: s,
      values: l,
      onValueChange: u
    } = r,
    {
      hasSeenDismissibleParameterBadge: p,
      markDismissibleParameterBadgesSeen: m
    } = Ms();
  let b;
  if (e[0] !== p || e[1] !== m || e[2] !== a || e[3] !== u || e[4] !== s || e[5] !== l) {
    let g;
    e[7] !== p || e[8] !== m || e[9] !== a || e[10] !== u || e[11] !== s ? (g = i(_ => {
      const k = nU(_),
        x = k ? wai : _.markdownTooltip,
        C = k ? [] : Yee(_.modelPickerBadges).filter(M => !iU(M) || !p(a, s, _.value, M)),
        E = C.some(iU),
        A = x !== void 0 || C.length > 0;
      return {
        value: _,
        isBlocked: k,
        showDismissibleBadgeDot: E && !k,
        tooltip: A ? () => H_(ooi, {
          badges: C,
          markdown: x
        }) : void 0,
        select: i(() => {
          k || (E && m(a, s, _.value, _.modelPickerBadges), u(_.value));
        }, "select")
      };
    }, "t2"), e[7] = p, e[8] = m, e[9] = a, e[10] = u, e[11] = s, e[12] = g) : g = e[12], b = l.map(g), e[0] = p, e[1] = m, e[2] = a, e[3] = u, e[4] = s, e[5] = l, e[6] = b;
  } else b = e[6];
  return b;
}
i(Iin, "useParameterValueRows");
function cBe(r) {
  const e = mme(14),
    {
      modelId: a,
      parameterId: s,
      values: l,
      currentValue: u,
      onValueChange: p,
      closeOnSelect: m,
      selectionAppearance: b
    } = r,
    g = b === void 0 ? "indicator" : b;
  let _;
  e[0] !== a || e[1] !== p || e[2] !== s || e[3] !== l ? (_ = {
    modelId: a,
    parameterId: s,
    values: l,
    onValueChange: p
  }, e[0] = a, e[1] = p, e[2] = s, e[3] = l, e[4] = _) : _ = e[4];
  const k = Iin(_);
  let x;
  if (e[5] !== m || e[6] !== u || e[7] !== k || e[8] !== g) {
    let C;
    e[10] !== m || e[11] !== u || e[12] !== g ? (C = i(E => {
      const {
        value: A,
        isBlocked: $,
        showDismissibleBadgeDot: I,
        tooltip: R,
        select: M
      } = E;
      return H_(Bi.Item, {
        disabled: $,
        closeOnSelect: m,
        selected: g === "indicator-and-background" && u === A.value ? !0 : void 0,
        onSelect: M,
        tooltip: R,
        trailing: I || $ || u === A.value ? H_(aoi, {
          showDismissibleBadgeDot: I,
          children: $ ? H_(Mn, {
            name: "lock",
            size: "sm",
            className: "ui-model-picker__param-lock"
          }) : u === A.value ? H_(Mn, {
            name: "check",
            size: "sm",
            className: "ui-model-picker__param-check"
          }) : null
        }) : void 0,
        children: A.displayName
      }, A.value);
    }, "t4"), e[10] = m, e[11] = u, e[12] = g, e[13] = C) : C = e[13], x = k.map(C), e[5] = m, e[6] = u, e[7] = k, e[8] = g, e[9] = x;
  } else x = e[9];
  return x;
}
i(cBe, "ParameterValueItems");