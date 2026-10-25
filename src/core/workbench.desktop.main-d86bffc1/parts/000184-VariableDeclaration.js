var CXe,
  RI,
  p0e,
  C$,
  aKg,
  K5t,
  snl,
  uN,
  onl,
  kve,
  ahs,
  ivt,
  m0e,
  chs,
  rf = W({
    "defaultStyles.js"() {
      "use strict";

      I(), oc(), Tm(), CXe = {
        keybindingLabelBackground: Ps($Gc),
        keybindingLabelForeground: Ps(HGc),
        keybindingLabelBorder: Ps(WGc),
        keybindingLabelBottomBorder: Ps(GGc),
        keybindingLabelShadow: Ps(ive)
      }, RI = {
        buttonForeground: Ps(vue),
        buttonSeparator: Ps(Jss),
        buttonBackground: Ps(pee),
        buttonHoverBackground: Ps(rft),
        buttonSecondaryForeground: Ps(eos),
        buttonSecondaryBackground: Ps(nBt),
        buttonSecondaryHoverBackground: Ps(PGc),
        buttonBorder: Ps(DGc)
      }, p0e = {
        progressBarBackground: Ps(GWc)
      }, C$ = {
        inputActiveOptionBorder: Ps(tft),
        inputActiveOptionForeground: Ps(nft),
        inputActiveOptionBackground: Ps(TYe)
      }, aKg = {
        activeForeground: Ps(iBt),
        activeBackground: Ps(LGc),
        activeBorder: Ps(NGc),
        inactiveForeground: Ps(OGc),
        inactiveBackground: Ps(FGc),
        inactiveBorder: Ps(BGc),
        inactiveHoverBackground: Ps(UGc)
      }, K5t = {
        checkboxBackground: Ps(tos),
        checkboxBorder: Ps(ios),
        checkboxForeground: Ps(nos)
      }, snl = {
        dialogBackground: Ps(B3),
        dialogForeground: Ps(kYe),
        dialogShadow: Ps(ive),
        dialogBorder: Ps(hc),
        errorIconForeground: Ps(dGc),
        warningIconForeground: Ps(hGc),
        infoIconForeground: Ps(pGc),
        textLinkForeground: Ps(ise)
      }, uN = {
        inputBackground: Ps(L9e),
        inputForeground: Ps(CYe),
        inputBorder: Ps(WCe),
        inputValidationInfoBorder: Ps(IGc),
        inputValidationInfoBackground: Ps(TGc),
        inputValidationInfoForeground: Ps(EGc),
        inputValidationWarningBorder: Ps(RGc),
        inputValidationWarningBackground: Ps(xGc),
        inputValidationWarningForeground: Ps(AGc),
        inputValidationErrorBorder: Ps(Qss),
        inputValidationErrorBackground: Ps(Xss),
        inputValidationErrorForeground: Ps(Zss)
      }, onl = {
        listFilterWidgetBackground: Ps(ZGc),
        listFilterWidgetOutline: Ps(QGc),
        listFilterWidgetNoMatchesOutline: Ps(JGc),
        listFilterWidgetShadow: Ps(ejc),
        inputBoxStyles: uN,
        toggleStyles: C$
      }, kve = {
        badgeBackground: Ps(rse),
        badgeForeground: Ps(kMe),
        badgeBorder: Ps(hc)
      }, ahs = {
        breadcrumbsBackground: Ps(lGc),
        breadcrumbsForeground: Ps(cGc),
        breadcrumbsHoverForeground: Ps(Gss),
        breadcrumbsFocusForeground: Ps(Gss),
        breadcrumbsFocusAndSelectionForeground: Ps(uGc)
      }, ivt = {
        listBackground: void 0,
        listInactiveFocusForeground: void 0,
        listFocusBackground: Ps(sft),
        listFocusForeground: Ps(rBt),
        listFocusOutline: Ps(sBt),
        listActiveSelectionBackground: Ps(wY),
        listActiveSelectionForeground: Ps(CMe),
        listActiveSelectionIconForeground: Ps(ros),
        listFocusAndSelectionOutline: Ps(VGc),
        listFocusAndSelectionBackground: Ps(wY),
        listFocusAndSelectionForeground: Ps(CMe),
        listInactiveSelectionBackground: Ps(WW),
        listInactiveSelectionIconForeground: Ps(qGc),
        listInactiveSelectionForeground: Ps(sos),
        listInactiveFocusBackground: Ps(oos),
        listInactiveFocusOutline: Ps(zGc),
        listHoverBackground: Ps(TMe),
        listHoverForeground: Ps(oBt),
        listDropOverBackground: Ps(aos),
        listDropBetweenBackground: Ps(KGc),
        listSelectionOutline: Ps(qb),
        listHoverOutline: Ps(qb),
        treeIndentGuidesStroke: Ps(Wbn),
        treeInactiveIndentGuidesStroke: Ps(ijc),
        treeStickyScrollBackground: void 0,
        treeStickyScrollBorder: void 0,
        treeStickyScrollShadow: Ps(R9e),
        tableColumnsBorder: Ps(rjc),
        tableOddRowsBackgroundColor: Ps(Qki)
      }, m0e = {
        selectBackground: Ps(ift),
        selectListBackground: Ps(MGc),
        selectForeground: Ps($bn),
        decoratorRightForeground: Ps(dos),
        selectBorder: Ps(EYe),
        focusBorder: Ps(cN),
        listFocusBackground: Ps(cBt),
        listInactiveSelectionIconForeground: Ps(Jki),
        listFocusForeground: Ps(aBt),
        listFocusOutline: Kgt(qb, Ri.transparent.toString()),
        listHoverBackground: Ps(TMe),
        listHoverForeground: Ps(oBt),
        listHoverOutline: Ps(qb),
        selectListBorder: Ps(Rbn),
        listBackground: void 0,
        listActiveSelectionBackground: void 0,
        listActiveSelectionForeground: void 0,
        listActiveSelectionIconForeground: void 0,
        listFocusAndSelectionBackground: void 0,
        listDropOverBackground: void 0,
        listDropBetweenBackground: void 0,
        listInactiveSelectionBackground: void 0,
        listInactiveSelectionForeground: void 0,
        listInactiveFocusBackground: void 0,
        listInactiveFocusOutline: void 0,
        listSelectionOutline: void 0,
        listFocusAndSelectionForeground: void 0,
        listFocusAndSelectionOutline: void 0,
        listInactiveFocusForeground: void 0,
        tableColumnsBorder: void 0,
        tableOddRowsBackgroundColor: void 0,
        treeIndentGuidesStroke: void 0,
        treeInactiveIndentGuidesStroke: void 0,
        treeStickyScrollBackground: void 0,
        treeStickyScrollBorder: void 0,
        treeStickyScrollShadow: void 0
      }, chs = {
        shadowColor: Ps(ive),
        borderColor: Ps(ojc),
        foregroundColor: Ps(ajc),
        backgroundColor: Ps(cjc),
        selectionForegroundColor: Ps(ljc),
        selectionBackgroundColor: Ps(ujc),
        selectionBorderColor: Ps(djc),
        separatorColor: Ps(hjc),
        scrollbarShadow: Ps(R9e),
        scrollbarSliderBackground: Ps(Ygt),
        scrollbarSliderHoverBackground: Ps(Xgt),
        scrollbarSliderActiveBackground: Ps(Zgt)
      };
    }
  }),
  cKg = W({
    "menuEntryActionViewItem.css"() {}
  });
function Pue(e, t) {
  const n = {
    primary: [],
    secondary: []
  };
  return anl(e, n, t), n;
}
function yse(e, t) {
  const n = [];
  return anl(e, n, t), n;
}
function anl(e, t, n) {
  const i = UCe.getInstance(),
    r = i.keyStatus.altKey || (Ho || ff) && i.keyStatus.shiftKey;
  cnl(e, t, r, n ? s => s === n : s => s === "navigation");
}
function dN(e, t, n, i) {
  const r = {
    primary: [],
    secondary: []
  };
  return rvt(e, r, t, n, i), r;
}
function HY(e, t, n, i) {
  const r = [];
  return rvt(e, r, t, n, i), r;
}
function rvt(e, t, n, i, r) {
  cnl(e, t, !1, typeof n == "string" ? o => o === n : n, i, r);
}
function cnl(e, t, n, i = o => o === "navigation", r = () => !1, s = !1) {
  let o, a;
  Array.isArray(t) ? (o = t, a = t) : (o = t.primary, a = t.secondary);
  const c = new Set();
  for (const [l, u] of e) {
    let h;
    i(l) ? (h = o, h.length > 0 && s && h.push(new Jc())) : (h = a, h.length > 0 && h.push(new Jc()));
    for (let p of u) {
      n && (p = p instanceof iv && p.alt ? p.alt : p);
      const g = h.push(p);
      p instanceof oN && c.add({
        group: l,
        action: p,
        index: g - 1
      });
    }
  }
  for (const {
    group: l,
    action: u,
    index: h
  } of c) {
    const p = i(l) ? o : a,
      g = u.actions;
    r(u, l, p.length) && p.splice(h, 1, ...g);
  }
}
function ED(e, t, n) {
  return t instanceof iv ? e.createInstance(V3, t, n) : t instanceof d2 ? t.item.isSelection ? e.createInstance(y1i, t) : t.item.rememberDefaultAction ? e.createInstance(b1i, t, {
    ...n,
    persistLastActionId: !0
  }) : e.createInstance(qMe, t, n) : void 0;
}