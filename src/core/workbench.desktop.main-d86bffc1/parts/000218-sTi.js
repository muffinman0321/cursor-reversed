function sTi(e, t) {
  const n = _9t.bindTo(e),
    i = () => {
      const r = t.scrollTop === 0,
        s = t.scrollHeight - t.renderHeight - t.scrollTop < 1;
      r && s ? n.set("both") : r ? n.set("top") : s ? n.set("bottom") : n.set("none");
    };
  return i(), t.onDidScroll(i);
}
function YMe(e) {
  return e.getValue(BXe) === "alt";
}
function oTi(e, t) {
  const n = e.get(qt),
    i = e.get(Yr),
    r = new We();
  return [{
    ...t,
    keyboardNavigationDelegate: {
      mightProducePrintableCharacter(o) {
        return i.mightProducePrintableCharacter(o);
      }
    },
    smoothScrolling: !!n.getValue(Dve),
    mouseWheelScrollSensitivity: n.getValue(_0e),
    fastScrollSensitivity: n.getValue(b0e),
    multipleSelectionController: t.multipleSelectionController ?? r.add(new Zrl(n)),
    keyboardNavigationEventFilter: gYg(i),
    scrollByPage: !!n.getValue(Mve)
  }, r];
}
function Rve(e = "keydown", t, n) {
  const i = new KeyboardEvent(e);
  return i.preserveFocus = t, i.pinned = n, i.__forceEvent = !0, i;
}
function gYg(e) {
  let t = !1;
  return n => {
    if (n.toKeyCodeChord().isModifierKey()) return !1;
    if (t) return t = !1, !1;
    const i = e.softDispatch(n, n.target);
    return i.kind === 1 ? (t = !0, !1) : (t = !1, i.kind === 0);
  };
}
function Krl(e) {
  const t = e.getValue(cTi);
  if (t === "highlight") return D6.Highlight;
  if (t === "filter") return D6.Filter;
  const n = e.getValue(Ekn);
  if (n === "simple" || n === "highlight") return D6.Highlight;
  if (n === "filter") return D6.Filter;
}
function Yrl(e) {
  const t = e.getValue(uTi);
  if (t === "fuzzy") return OXe.Fuzzy;
  if (t === "contiguous") return OXe.Contiguous;
}
function ykn(e, t) {
  const n = e.get(qt),
    i = e.get(Mv),
    r = e.get(Tn),
    s = e.get(wt),
    o = () => {
      const p = r.getContextKeyValue(Nps);
      if (p === "automatic") return Yft.Automatic;
      if (p === "trigger" || r.getContextKeyValue(Ops) === !1) return Yft.Trigger;
      const f = n.getValue(lTi);
      if (f === "automatic") return Yft.Automatic;
      if (f === "trigger") return Yft.Trigger;
    },
    a = t.horizontalScrolling !== void 0 ? t.horizontalScrolling : !!n.getValue(wse),
    [c, l] = s.invokeFunction(oTi, t),
    u = t.paddingBottom,
    h = t.renderIndentGuides !== void 0 ? t.renderIndentGuides : n.getValue(Ikn);
  return {
    getTypeNavigationMode: o,
    disposable: l,
    options: {
      keyboardSupport: !1,
      ...c,
      indent: typeof n.getValue(y9t) == "number" ? n.getValue(y9t) : void 0,
      renderIndentGuides: h,
      smoothScrolling: !!n.getValue(Dve),
      defaultFindMode: Krl(n),
      defaultFindMatchType: Yrl(n),
      horizontalScrolling: a,
      scrollByPage: !!n.getValue(Mve),
      paddingBottom: u,
      hideTwistiesOfChildlessElements: t.hideTwistiesOfChildlessElements,
      expandOnlyOnTwistieClick: t.expandOnlyOnTwistieClick ?? n.getValue(xkn) === "doubleClick",
      contextViewProvider: i,
      findWidgetStyles: onl,
      enableStickyScroll: !!n.getValue(Akn),
      stickyScrollMaxItemCount: Number(n.getValue(Rkn))
    }
  };
}