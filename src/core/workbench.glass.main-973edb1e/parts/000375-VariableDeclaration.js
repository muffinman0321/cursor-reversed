var Hci,
  X1t,
  Rbn,
  CHe,
  vv1,
  vdh,
  _dh,
  gRe,
  bdh,
  Pea,
  Mea,
  E8t,
  Dea,
  Nea,
  pM = L({
    "defaultStyles.js"() {
      "use strict";

      E(), Ip(), pb(), Hci = {
        keybindingLabelBackground: tl(MJd),
        keybindingLabelForeground: tl(DJd),
        keybindingLabelBorder: tl(NJd),
        keybindingLabelBottomBorder: tl(LJd),
        keybindingLabelShadow: tl(ZAe)
      }, X1t = {
        buttonForeground: tl(Zyt),
        buttonSeparator: tl(kJd),
        buttonBackground: tl(aHe),
        buttonHoverBackground: tl(wJd),
        buttonSecondaryForeground: tl(YKo),
        buttonSecondaryBackground: tl(Hai),
        buttonSecondaryHoverBackground: tl(TJd),
        buttonBorder: tl(CJd)
      }, Rbn = {
        progressBarBackground: tl(DZd)
      }, CHe = {
        inputActiveOptionBorder: tl(l_n),
        inputActiveOptionForeground: tl(c_n),
        inputActiveOptionBackground: tl(U7t)
      }, vv1 = {
        activeForeground: tl(d_n),
        activeBackground: tl(EJd),
        activeBorder: tl(IJd),
        inactiveForeground: tl(xJd),
        inactiveBackground: tl(AJd),
        inactiveBorder: tl(RJd),
        inactiveHoverBackground: tl(PJd)
      }, vdh = {
        checkboxBackground: tl(XKo),
        checkboxBorder: tl(ZKo),
        checkboxForeground: tl(QKo)
      }, _dh = {
        dialogBackground: tl(_Z),
        dialogForeground: tl(Vyt),
        dialogShadow: tl(ZAe),
        dialogBorder: tl(Id),
        errorIconForeground: tl(eJd),
        warningIconForeground: tl(tJd),
        infoIconForeground: tl(nJd),
        textLinkForeground: tl(P7t)
      }, gRe = {
        inputBackground: tl(a_n),
        inputForeground: tl(Uai),
        inputBorder: tl(Qyt),
        inputValidationInfoBorder: tl(mJd),
        inputValidationInfoBackground: tl(hJd),
        inputValidationInfoForeground: tl(pJd),
        inputValidationWarningBorder: tl(vJd),
        inputValidationWarningBackground: tl(fJd),
        inputValidationWarningForeground: tl(gJd),
        inputValidationErrorBorder: tl(yJd),
        inputValidationErrorBackground: tl(_Jd),
        inputValidationErrorForeground: tl(bJd)
      }, bdh = {
        listFilterWidgetBackground: tl(qJd),
        listFilterWidgetOutline: tl(zJd),
        listFilterWidgetNoMatchesOutline: tl(VJd),
        listFilterWidgetShadow: tl(KJd),
        inputBoxStyles: gRe,
        toggleStyles: CHe
      }, Pea = {
        badgeBackground: tl(hnt),
        badgeForeground: tl(Aai),
        badgeBorder: tl(Id)
      }, Mea = {
        breadcrumbsBackground: tl(ZZd),
        breadcrumbsForeground: tl(QZd),
        breadcrumbsHoverForeground: tl($Ko),
        breadcrumbsFocusForeground: tl($Ko),
        breadcrumbsFocusAndSelectionForeground: tl(JZd)
      }, E8t = {
        listBackground: void 0,
        listInactiveFocusForeground: void 0,
        listFocusBackground: tl(Nxr),
        listFocusForeground: tl(Lxr),
        listFocusOutline: tl(Oxr),
        listActiveSelectionBackground: tl(Dve),
        listActiveSelectionForeground: tl(gnt),
        listActiveSelectionIconForeground: tl(JKo),
        listFocusAndSelectionOutline: tl(FJd),
        listFocusAndSelectionBackground: tl(Dve),
        listFocusAndSelectionForeground: tl(gnt),
        listInactiveSelectionBackground: tl(h_n),
        listInactiveSelectionIconForeground: tl(UJd),
        listInactiveSelectionForeground: tl(BJd),
        listInactiveFocusBackground: tl(jJd),
        listInactiveFocusOutline: tl($Jd),
        listHoverBackground: tl(vnt),
        listHoverForeground: tl(Wai),
        listDropOverBackground: tl(HJd),
        listDropBetweenBackground: tl(WJd),
        listSelectionOutline: tl(xk),
        listHoverOutline: tl(xk),
        treeIndentGuidesStroke: tl(Gai),
        treeInactiveIndentGuidesStroke: tl(YJd),
        treeStickyScrollBackground: void 0,
        treeStickyScrollBorder: void 0,
        treeStickyScrollShadow: tl(oHe),
        tableColumnsBorder: tl(XJd),
        tableOddRowsBackgroundColor: tl(QJd)
      }, Dea = {
        selectBackground: tl(u_n),
        selectListBackground: tl(SJd),
        selectForeground: tl(jai),
        decoratorRightForeground: tl(cYo),
        selectBorder: tl($ai),
        focusBorder: tl(rhe),
        listFocusBackground: tl(m_n),
        listInactiveSelectionIconForeground: tl(Bxr),
        listFocusForeground: tl(p_n),
        listFocusOutline: e_n(xk, hs.transparent.toString()),
        listHoverBackground: tl(vnt),
        listHoverForeground: tl(Wai),
        listHoverOutline: tl(xk),
        selectListBorder: tl(Pai),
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
      }, Nea = {
        shadowColor: tl(ZAe),
        borderColor: tl(tYo),
        foregroundColor: tl(nYo),
        backgroundColor: tl(iYo),
        selectionForegroundColor: tl(rYo),
        selectionBackgroundColor: tl(sYo),
        selectionBorderColor: tl(oYo),
        separatorColor: tl(aYo),
        scrollbarShadow: tl(oHe),
        scrollbarSliderBackground: tl(M7t),
        scrollbarSliderHoverBackground: tl(D7t),
        scrollbarSliderActiveBackground: tl(N7t)
      };
    }
  }),
  _v1 = L({
    "menuEntryActionViewItem.css"() {}
  });
function $2r(t, e) {
  const n = {
    primary: [],
    secondary: []
  };
  return ydh(t, n, e), n;
}
function Pbn(t, e) {
  const n = [];
  return ydh(t, n, e), n;
}
function ydh(t, e, n) {
  const i = Pve.getInstance(),
    r = i.keyStatus.altKey || (La || n_) && i.keyStatus.shiftKey;
  Sdh(t, e, r, n ? s => s === n : s => s === "navigation");
}
function znt(t, e, n, i) {
  const r = {
    primary: [],
    secondary: []
  };
  return H2r(t, r, e, n, i), r;
}
function Vnt(t, e, n, i) {
  const r = [];
  return H2r(t, r, e, n, i), r;
}
function H2r(t, e, n, i, r) {
  Sdh(t, e, !1, typeof n == "string" ? o => o === n : n, i, r);
}
function Sdh(t, e, n, i = o => o === "navigation", r = () => !1, s = !1) {
  let o, a;
  Array.isArray(e) ? (o = e, a = e) : (o = e.primary, a = e.secondary);
  const l = new Set();
  for (const [c, u] of t) {
    let d;
    i(c) ? (d = o, d.length > 0 && s && d.push(new Qh())) : (d = a, d.length > 0 && d.push(new Qh()));
    for (let h of u) {
      n && (h = h instanceof cF && h.alt ? h.alt : h);
      const p = d.push(h);
      h instanceof yz && l.add({
        group: c,
        action: h,
        index: p - 1
      });
    }
  }
  for (const {
    group: c,
    action: u,
    index: d
  } of l) {
    const h = i(c) ? o : a,
      p = u.actions;
    r(u, c, h.length) && h.splice(d, 1, ...p);
  }
}
function vRe(t, e, n) {
  return e instanceof cF ? t.createInstance(EHe, e, n) : e instanceof mZ ? e.item.isSelection ? t.createInstance(G2r, e) : e.item.rememberDefaultAction ? t.createInstance(W2r, e, {
    ...n,
    persistLastActionId: !0
  }) : t.createInstance(Wci, e, n) : void 0;
}