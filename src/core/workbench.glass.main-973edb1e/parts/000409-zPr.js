function zPr(t, e) {
  const n = t.get(fi),
    i = t.get(Nl),
    r = new Pt();
  return [{
    ...e,
    keyboardNavigationDelegate: {
      mightProducePrintableCharacter(o) {
        return i.mightProducePrintableCharacter(o);
      }
    },
    smoothScrolling: !!n.getValue(TRe),
    mouseWheelScrollSensitivity: n.getValue(F6e),
    fastScrollSensitivity: n.getValue(B6e),
    multipleSelectionController: e.multipleSelectionController ?? r.add(new xmh(n)),
    keyboardNavigationEventFilter: ub1(i),
    scrollByPage: !!n.getValue(CRe)
  }, r];
}
function Cmh(t = "keydown", e, n) {
  const i = new KeyboardEvent(t);
  return i.preserveFocus = e, i.pinned = n, i.__forceEvent = !0, i;
}
function ub1(t) {
  let e = !1;
  return n => {
    if (n.toKeyCodeChord().isModifierKey()) return !1;
    if (e) return e = !1, !1;
    const i = t.softDispatch(n, n.target);
    return i.kind === 1 ? (e = !0, !1) : (e = !1, i.kind === 0);
  };
}
function Tmh(t) {
  const e = t.getValue(KPr);
  if (e === "highlight") return L6e.Highlight;
  if (e === "filter") return L6e.Filter;
  const n = t.getValue(kui);
  if (n === "simple" || n === "highlight") return L6e.Highlight;
  if (n === "filter") return L6e.Filter;
}
function Emh(t) {
  const e = t.getValue(XPr);
  if (e === "fuzzy") return W8t.Fuzzy;
  if (e === "contiguous") return W8t.Contiguous;
}
function gui(t, e) {
  const n = t.get(fi),
    i = t.get(XN),
    r = t.get(Dr),
    s = t.get(_n),
    o = () => {
      const h = r.getContextKeyValue(Pna);
      if (h === "automatic") return v8t.Automatic;
      if (h === "trigger" || r.getContextKeyValue(Mna) === !1) return v8t.Trigger;
      const f = n.getValue(YPr);
      if (f === "automatic") return v8t.Automatic;
      if (f === "trigger") return v8t.Trigger;
    },
    a = e.horizontalScrolling !== void 0 ? e.horizontalScrolling : !!n.getValue(Qve),
    [l, c] = s.invokeFunction(zPr, e),
    u = e.paddingBottom,
    d = e.renderIndentGuides !== void 0 ? e.renderIndentGuides : n.getValue(wui);
  return {
    getTypeNavigationMode: o,
    disposable: c,
    options: {
      keyboardSupport: !1,
      ...l,
      indent: typeof n.getValue(ryn) == "number" ? n.getValue(ryn) : void 0,
      renderIndentGuides: d,
      smoothScrolling: !!n.getValue(TRe),
      defaultFindMode: Tmh(n),
      defaultFindMatchType: Emh(n),
      horizontalScrolling: a,
      scrollByPage: !!n.getValue(CRe),
      paddingBottom: u,
      hideTwistiesOfChildlessElements: e.hideTwistiesOfChildlessElements,
      expandOnlyOnTwistieClick: e.expandOnlyOnTwistieClick ?? n.getValue(Cui) === "doubleClick",
      contextViewProvider: i,
      findWidgetStyles: bdh,
      enableStickyScroll: !!n.getValue(Tui),
      stickyScrollMaxItemCount: Number(n.getValue(Eui))
    }
  };
}