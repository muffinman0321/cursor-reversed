Ga.registerCommandAndKeybindingRule({
  id: "list.expandSelectionDown",
  weight: 200,
  when: ft.and(GI, aSt),
  primary: dt.Shift | Xe.DownArrow,
  handler: (t, e) => {
    const n = t.get(pp).lastFocusedList;
    if (!n) return;
    const i = n.getFocus() ? n.getFocus()[0] : void 0,
      r = new KeyboardEvent("keydown");
    n.focusNext(typeof e == "number" ? e : 1, !1, r), qSb(n, i);
    const s = n.getFocus();
    s.length && n.reveal(s[0]), zUc(n);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.expandSelectionUp",
  weight: 200,
  when: ft.and(GI, aSt),
  primary: dt.Shift | Xe.UpArrow,
  handler: (t, e) => {
    const n = t.get(pp).lastFocusedList;
    if (!n) return;
    const i = n.getFocus() ? n.getFocus()[0] : void 0,
      r = new KeyboardEvent("keydown");
    n.focusPrevious(typeof e == "number" ? e : 1, !1, r), qSb(n, i);
    const s = n.getFocus();
    s.length && n.reveal(s[0]), zUc(n);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.collapse",
  weight: 200,
  when: ft.and(GI, ft.or(bui, xna)),
  primary: Xe.LeftArrow,
  mac: {
    primary: Xe.LeftArrow,
    secondary: [dt.CtrlCmd | Xe.UpArrow]
  },
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (!e || !(e instanceof ghe || e instanceof R0e || e instanceof Mz)) return;
    const n = e,
      i = n.getFocus();
    if (i.length === 0) return;
    const r = i[0];
    if (!n.collapse(r)) {
      const s = n.getParentElement(r);
      s && F1e(e, o => {
        const a = new KeyboardEvent("keydown");
        o.setFocus([s], a);
      });
    }
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.stickyScroll.collapse",
  weight: 250,
  when: iyn,
  primary: Xe.LeftArrow,
  mac: {
    primary: Xe.LeftArrow,
    secondary: [dt.CtrlCmd | Xe.UpArrow]
  },
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    !e || !(e instanceof ghe || e instanceof R0e || e instanceof Mz) || VUc(e, n => e.collapse(n));
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.collapseAll",
  weight: 200,
  when: GI,
  primary: dt.CtrlCmd | Xe.LeftArrow,
  mac: {
    primary: dt.CtrlCmd | Xe.LeftArrow,
    secondary: [dt.CtrlCmd | dt.Shift | Xe.UpArrow]
  },
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    e && !(e instanceof F6 || e instanceof B8t || e instanceof oSt) && e.collapseAll();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.collapseAllToFocus",
  weight: 200,
  when: GI,
  handler: t => {
    const e = t.get(pp).lastFocusedList,
      n = Cmh("keydown", !0);
    if (e instanceof ghe || e instanceof R0e || e instanceof Mz) {
      const i = e,
        r = i.getFocus();
      r.length > 0 && i.collapse(r[0], !0), i.setSelection(r, n), i.setAnchor(r[0]);
    }
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.focusParent",
  weight: 200,
  when: GI,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (!e || !(e instanceof ghe || e instanceof R0e || e instanceof Mz)) return;
    const n = e,
      i = n.getFocus();
    if (i.length === 0) return;
    const r = i[0],
      s = n.getParentElement(r);
    s && F1e(e, o => {
      const a = new KeyboardEvent("keydown");
      o.setFocus([s], a);
    });
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.expand",
  weight: 200,
  when: ft.and(GI, ft.or(yui, Ana)),
  primary: Xe.RightArrow,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (e) {
      if (e instanceof ghe || e instanceof R0e) {
        const n = e.getFocus();
        if (n.length === 0) return;
        const i = n[0];
        if (!e.expand(i)) {
          const r = e.getFirstElementChild(i);
          r && e.getNode(r).visible && F1e(e, o => {
            const a = new KeyboardEvent("keydown");
            o.setFocus([r], a);
          });
        }
      } else if (e instanceof Mz) {
        const n = e.getFocus();
        if (n.length === 0) return;
        const i = n[0];
        e.expand(i).then(r => {
          if (i && !r) {
            const s = e.getFirstElementChild(i);
            s && e.getNode(s).visible && F1e(e, a => {
              const l = new KeyboardEvent("keydown");
              a.setFocus([s], l);
            });
          }
        });
      }
    }
  }
});
function KUc(t, e) {
  const n = t.get(pp).lastFocusedList,
    i = Cmh("keydown", e);
  if (n instanceof F6 || n instanceof B8t || n instanceof oSt) {
    const r = n;
    r.setAnchor(r.getFocus()[0]), r.setSelection(r.getFocus(), i);
  } else if (n instanceof ghe || n instanceof R0e || n instanceof Mz) {
    const r = n,
      s = r.getFocus();
    if (s.length > 0) {
      let o = !0;
      (r.expandOnlyOnTwistieClick === !0 || typeof r.expandOnlyOnTwistieClick != "boolean" && r.expandOnlyOnTwistieClick(s[0])) && (o = !1), o && r.toggleCollapsed(s[0]);
    }
    r.setAnchor(s[0]), r.setSelection(s, i);
  }
}
Ga.registerCommandAndKeybindingRule({
  id: "list.select",
  weight: 200,
  when: GI,
  primary: Xe.Enter,
  mac: {
    primary: Xe.Enter,
    secondary: [dt.CtrlCmd | Xe.DownArrow]
  },
  handler: t => {
    KUc(t, !1);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.stickyScrollselect",
  weight: 250,
  when: iyn,
  primary: Xe.Enter,
  mac: {
    primary: Xe.Enter,
    secondary: [dt.CtrlCmd | Xe.DownArrow]
  },
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    !e || !(e instanceof ghe || e instanceof R0e || e instanceof Mz) || VUc(e, n => e.setSelection([n]));
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.selectAndPreserveFocus",
  weight: 200,
  when: GI,
  handler: t => {
    KUc(t, !0);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.selectAll",
  weight: 200,
  when: ft.and(GI, aSt),
  primary: dt.CtrlCmd | Xe.KeyA,
  handler: t => {
    const e = bE().activeElement;
    if (Vc(e) && e.getAttribute("contenteditable") === "true") return;
    const n = t.get(pp).lastFocusedList;
    if (n instanceof F6 || n instanceof B8t || n instanceof oSt) {
      const i = n,
        r = new KeyboardEvent("keydown");
      i.setSelection(Cte(i.length), r);
    } else if (n instanceof ghe || n instanceof R0e || n instanceof Mz) {
      const i = n,
        r = i.getFocus(),
        s = i.getSelection();
      let o;
      r.length > 0 && (s.length === 0 || !s.includes(r[0])) && (o = r[0]), !o && s.length > 0 && (o = s[0]);
      let a;
      o ? a = i.getParentElement(o) : a = void 0;
      const l = [],
        c = d => {
          for (const h of d.children) h.visible && (l.push(h.element), h.collapsed || c(h));
        };
      c(i.getNode(a)), a && s.length === l.length && l.unshift(a);
      const u = new KeyboardEvent("keydown");
      i.setSelection(l, u);
    }
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.toggleSelection",
  weight: 200,
  when: GI,
  primary: dt.CtrlCmd | dt.Shift | Xe.Enter,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (!e) return;
    const n = e.getFocus();
    if (n.length === 0) return;
    const i = e.getSelection(),
      r = i.indexOf(n[0]);
    r > -1 ? e.setSelection([...i.slice(0, r), ...i.slice(r + 1)]) : e.setSelection([...i, n[0]]);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.showHover",
  weight: 200,
  primary: Xl(wf, dt.CtrlCmd | Xe.KeyI),
  mac: {
    primary: Xl(ag, dt.CtrlCmd | Xe.KeyI)
  },
  when: GI,
  handler: async (t, ...e) => {
    const i = t.get(pp).lastFocusedList;
    if (!i) return;
    const r = i.getFocus();
    if (!r || r.length === 0) return;
    const l = i.getHTMLElement().querySelector(".monaco-scrollable-element")?.querySelector(".monaco-list-rows")?.querySelector(".focused");
    if (!l) return;
    const c = pWE(l);
    c && t.get(iv).showManagedHover(c);
  }
});
function pWE(t) {
  if (t.matches('[custom-hover="true"]')) return t;
  const e = t.querySelector('[custom-hover="true"]:not([tabindex]):not(.action-item)');
  if (e) return e;
}
Ga.registerCommandAndKeybindingRule({
  id: "list.toggleExpand",
  weight: 200,
  when: GI,
  primary: Xe.Space,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (e instanceof ghe || e instanceof R0e || e instanceof Mz) {
      const n = e,
        i = n.getFocus();
      if (i.length > 0 && n.isCollapsible(i[0])) {
        n.toggleCollapsed(i[0]);
        return;
      }
    }
    KUc(t, !0);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.stickyScrolltoggleExpand",
  weight: 250,
  when: iyn,
  primary: Xe.Space,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    !e || !(e instanceof ghe || e instanceof R0e || e instanceof Mz) || VUc(e);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.clear",
  weight: 200,
  when: ft.and(GI, _ui),
  primary: Xe.Escape,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (!e) return;
    const n = e.getSelection(),
      i = new KeyboardEvent("keydown");
    if (n.length > 1) {
      if (q8t.getValue(e.contextKeyService)) {
        const s = e.getFocus();
        e.setSelection([s[0]], i);
      } else e.setSelection([], i);
    } else e.setSelection([], i), e.setFocus([], i);
    e.setAnchor(void 0);
  }
}), us.registerCommand({
  id: "list.triggerTypeNavigation",
  handler: t => {
    t.get(pp).lastFocusedList?.triggerTypeNavigation();
  }
}), us.registerCommand({
  id: "list.toggleFindMode",
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (e instanceof G8t || e instanceof Mz) {
      const n = e;
      n.findMode = n.findMode === L6e.Filter ? L6e.Highlight : L6e.Filter;
    }
  }
}), us.registerCommand({
  id: "list.toggleFindMatchType",
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    if (e instanceof G8t || e instanceof Mz) {
      const n = e;
      n.findMatchType = n.findMatchType === W8t.Contiguous ? W8t.Fuzzy : W8t.Contiguous;
    }
  }
}), us.registerCommandAlias("list.toggleKeyboardNavigation", "list.triggerTypeNavigation"), us.registerCommandAlias("list.toggleFilterOnType", "list.toggleFindMode"), Ga.registerCommandAndKeybindingRule({
  id: "list.find",
  weight: 200,
  when: ft.and(vui, Ina),
  primary: dt.CtrlCmd | dt.Alt | Xe.KeyF,
  secondary: [Xe.F3],
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    e instanceof F6 || e instanceof B8t || e instanceof oSt || (e instanceof G8t || e instanceof Mz) && e.openFind();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.closeFind",
  weight: 200,
  when: ft.and(vui, Rna),
  primary: Xe.Escape,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    (e instanceof G8t || e instanceof Mz) && e.closeFind();
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.scrollUp",
  weight: 200,
  when: ft.and(GI, Tna?.negate()),
  primary: dt.CtrlCmd | Xe.UpArrow,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    e && (e.scrollTop -= 10);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.scrollDown",
  weight: 200,
  when: ft.and(GI, Ena?.negate()),
  primary: dt.CtrlCmd | Xe.DownArrow,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    e && (e.scrollTop += 10);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.scrollLeft",
  weight: 200,
  when: GI,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    e && (e.scrollLeft -= 10);
  }
}), Ga.registerCommandAndKeybindingRule({
  id: "list.scrollRight",
  weight: 200,
  when: GI,
  handler: t => {
    const e = t.get(pp).lastFocusedList;
    e && (e.scrollLeft += 10);
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "tree.toggleStickyScroll",
      title: {
        ...xt(3170, "Toggle Tree Sticky Scroll"),
        mnemonicTitle: D(3168, null)
      },
      category: "View",
      metadata: {
        description: D(3169, null)
      },
      f1: !0
    });
  }
  run(e) {
    const n = e.get(fi),
      i = !n.getValue("workbench.tree.enableStickyScroll");
    n.updateValue("workbench.tree.enableStickyScroll", i);
  }
}), E(), Lt(), Nd(), Iv(), ss(), Wm(), E(), ho(), Ve(), E(), qn(), wRe(), ho(), pb(), qt(), Ve(), aF(), Eo(), w0e(), wRe();
var mWE = {
  separatorBorder: hs.transparent
};
function oQe(t) {
  return t === 0 ? 1 : 0;
}
var fWE = class {
  constructor(t) {
    this.isLayoutEnabled = t;
  }
};
function gWE(t, e) {
  return e === 1 ? {
    left: t.start,
    right: t.end,
    top: t.orthogonalStart,
    bottom: t.orthogonalEnd
  } : {
    top: t.start,
    bottom: t.end,
    left: t.orthogonalStart,
    right: t.orthogonalEnd
  };
}
function vWE(t, e) {
  return e === 1 ? {
    start: t.left,
    end: t.right,
    orthogonalStart: t.top,
    orthogonalEnd: t.bottom
  } : {
    start: t.top,
    end: t.bottom,
    orthogonalStart: t.left,
    orthogonalEnd: t.right
  };
}
function S8e(t, e) {
  if (Math.abs(t) > e) throw new Error("Invalid index");
  return bVo(t, e + 1);
}
var _q = class Qir {
  constructor(e, n, i, r, s = 0, o = 0, a = !1, l) {
    if (this.orientation = e, this.layoutController = n, this.splitviewProportionalLayout = r, this.children = [], this._absoluteOffset = 0, this._absoluteOrthogonalOffset = 0, this.absoluteOrthogonalSize = 0, this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this._onDidVisibilityChange = new Ze(), this.onDidVisibilityChange = this._onDidVisibilityChange.event, this.childrenVisibilityChangeDisposable = new Pt(), this._onDidScroll = new Ze(), this.onDidScrollDisposable = new ei(), this.onDidScroll = this._onDidScroll.event, this.childrenChangeDisposable = new ei(), this._onDidSashReset = new Ze(), this.onDidSashReset = this._onDidSashReset.event, this.splitviewSashResetDisposable = at.None, this.childrenSashResetDisposable = new ei(), this._boundarySashes = {}, this._edgeSnapping = !1, this._styles = i, this._size = s, this._orthogonalSize = o, this.element = wi(".monaco-grid-branch-node"), !l) this.splitview = new kRe(this.element, {
      orientation: e,
      styles: i,
      proportionalLayout: r
    }), this.splitview.layout(s, {
      orthogonalSize: o,
      absoluteOffset: 0,
      absoluteOrthogonalOffset: 0,
      absoluteSize: s,
      absoluteOrthogonalSize: o
    });else {
      const u = {
          views: l.map(h => ({
            view: h.node,
            size: h.node.size,
            visible: h.visible !== !1
          })),
          size: this.orthogonalSize
        },
        d = {
          proportionalLayout: r,
          orientation: e,
          styles: i
        };
      this.children = l.map(h => h.node), this.splitview = new kRe(this.element, {
        ...d,
        descriptor: u
      }), this.children.forEach((h, p) => {
        const f = p === 0,
          g = p === this.children.length;
        h.boundarySashes = {
          start: this.boundarySashes.orthogonalStart,
          end: this.boundarySashes.orthogonalEnd,
          orthogonalStart: f ? this.boundarySashes.start : this.splitview.sashes[p - 1],
          orthogonalEnd: g ? this.boundarySashes.end : this.splitview.sashes[p]
        };
      });
    }
    const c = sn.map(this.splitview.onDidSashReset, u => [u]);
    this.splitviewSashResetDisposable = c(this._onDidSashReset.fire, this._onDidSashReset), this.updateChildrenEvents();
  }
  get size() {
    return this._size;
  }
  get orthogonalSize() {
    return this._orthogonalSize;
  }
  get absoluteOffset() {
    return this._absoluteOffset;
  }
  get absoluteOrthogonalOffset() {
    return this._absoluteOrthogonalOffset;
  }
  get styles() {
    return this._styles;
  }
  get width() {
    return this.orientation === 1 ? this.size : this.orthogonalSize;
  }
  get height() {
    return this.orientation === 1 ? this.orthogonalSize : this.size;
  }
  get top() {
    return this.orientation === 1 ? this._absoluteOffset : this._absoluteOrthogonalOffset;
  }
  get left() {
    return this.orientation === 1 ? this._absoluteOrthogonalOffset : this._absoluteOffset;
  }
  get minimumSize() {
    return this.children.length === 0 ? 0 : Math.max(...this.children.map((e, n) => this.splitview.isViewVisible(n) ? e.minimumOrthogonalSize : 0));
  }
  get maximumSize() {
    return Math.min(...this.children.map((e, n) => this.splitview.isViewVisible(n) ? e.maximumOrthogonalSize : Number.POSITIVE_INFINITY));
  }
  get priority() {
    if (this.children.length === 0) return 0;
    const e = this.children.map(n => typeof n.priority > "u" ? 0 : n.priority);
    return e.some(n => n === 2) ? 2 : e.some(n => n === 1) ? 1 : 0;
  }
  get proportionalLayout() {
    return this.children.length === 0 ? !0 : this.children.every(e => e.proportionalLayout);
  }
  get minimumOrthogonalSize() {
    return this.splitview.minimumSize;
  }
  get maximumOrthogonalSize() {
    return this.splitview.maximumSize;
  }
  get minimumWidth() {
    return this.orientation === 1 ? this.minimumOrthogonalSize : this.minimumSize;
  }
  get minimumHeight() {
    return this.orientation === 1 ? this.minimumSize : this.minimumOrthogonalSize;
  }
  get maximumWidth() {
    return this.orientation === 1 ? this.maximumOrthogonalSize : this.maximumSize;
  }
  get maximumHeight() {
    return this.orientation === 1 ? this.maximumSize : this.maximumOrthogonalSize;
  }
  get boundarySashes() {
    return this._boundarySashes;
  }
  set boundarySashes(e) {
    if (!(this._boundarySashes.start === e.start && this._boundarySashes.end === e.end && this._boundarySashes.orthogonalStart === e.orthogonalStart && this._boundarySashes.orthogonalEnd === e.orthogonalEnd)) {
      this._boundarySashes = e, this.splitview.orthogonalStartSash = e.orthogonalStart, this.splitview.orthogonalEndSash = e.orthogonalEnd;
      for (let n = 0; n < this.children.length; n++) {
        const i = this.children[n],
          r = n === 0,
          s = n === this.children.length - 1;
        i.boundarySashes = {
          start: e.orthogonalStart,
          end: e.orthogonalEnd,
          orthogonalStart: r ? e.start : i.boundarySashes.orthogonalStart,
          orthogonalEnd: s ? e.end : i.boundarySashes.orthogonalEnd
        };
      }
    }
  }
  get edgeSnapping() {
    return this._edgeSnapping;
  }
  set edgeSnapping(e) {
    if (this._edgeSnapping !== e) {
      this._edgeSnapping = e;
      for (const n of this.children) n instanceof Qir && (n.edgeSnapping = e);
      this.updateSplitviewEdgeSnappingEnablement();
    }
  }
  style(e) {
    this._styles = e, this.splitview.style(e);
    for (const n of this.children) n instanceof Qir && n.style(e);
  }
  layout(e, n, i) {
    if (this.layoutController.isLayoutEnabled) {
      if (typeof i > "u") throw new Error("Invalid state");
      this._size = i.orthogonalSize, this._orthogonalSize = e, this._absoluteOffset = i.absoluteOffset + n, this._absoluteOrthogonalOffset = i.absoluteOrthogonalOffset, this.absoluteOrthogonalSize = i.absoluteOrthogonalSize, this.splitview.layout(i.orthogonalSize, {
        orthogonalSize: e,
        absoluteOffset: this._absoluteOrthogonalOffset,
        absoluteOrthogonalOffset: this._absoluteOffset,
        absoluteSize: i.absoluteOrthogonalSize,
        absoluteOrthogonalSize: i.absoluteSize
      }), this.updateSplitviewEdgeSnappingEnablement();
    }
  }
  setVisible(e) {
    for (const n of this.children) n.setVisible(e);
  }
  addChild(e, n, i, r) {
    i = S8e(i, this.children.length), this.splitview.addView(e, n, i, r), this.children.splice(i, 0, e), this.updateBoundarySashes(), this.onDidChildrenChange();
  }
  removeChild(e, n) {
    e = S8e(e, this.children.length);
    const i = this.splitview.removeView(e, n);
    return this.children.splice(e, 1), this.updateBoundarySashes(), this.onDidChildrenChange(), i;
  }
  removeAllChildren() {
    const e = this.splitview.removeAllViews();
    return this.children.splice(0, this.children.length), this.updateBoundarySashes(), this.onDidChildrenChange(), e;
  }
  moveChild(e, n) {
    e = S8e(e, this.children.length), n = S8e(n, this.children.length), e !== n && (e < n && (n -= 1), this.splitview.moveView(e, n), this.children.splice(n, 0, this.children.splice(e, 1)[0]), this.updateBoundarySashes(), this.onDidChildrenChange());
  }
  swapChildren(e, n) {
    e = S8e(e, this.children.length), n = S8e(n, this.children.length), e !== n && (this.splitview.swapViews(e, n), [this.children[e].boundarySashes, this.children[n].boundarySashes] = [this.children[e].boundarySashes, this.children[n].boundarySashes], [this.children[e], this.children[n]] = [this.children[n], this.children[e]], this.onDidChildrenChange());
  }
  resizeChild(e, n) {
    e = S8e(e, this.children.length), this.splitview.resizeView(e, n);
  }
  isChildExpanded(e) {
    return this.splitview.isViewExpanded(e);
  }
  distributeViewSizes(e = !1) {
    if (this.splitview.distributeViewSizes(), e) for (const n of this.children) n instanceof Qir && n.distributeViewSizes(!0);
  }
  getChildSize(e) {
    return e = S8e(e, this.children.length), this.splitview.getViewSize(e);
  }
  isChildVisible(e) {
    return e = S8e(e, this.children.length), this.splitview.isViewVisible(e);
  }
  setChildVisible(e, n) {
    if (e = S8e(e, this.children.length), this.splitview.isViewVisible(e) === n) return;
    const i = this.splitview.contentSize === 0;
    this.splitview.setViewVisible(e, n);
    const r = this.splitview.contentSize === 0;
    (n && i || !n && r) && this._onDidVisibilityChange.fire(n);
  }
  getChildCachedVisibleSize(e) {
    return e = S8e(e, this.children.length), this.splitview.getViewCachedVisibleSize(e);
  }
  updateBoundarySashes() {
    for (let e = 0; e < this.children.length; e++) this.children[e].boundarySashes = {
      start: this.boundarySashes.orthogonalStart,
      end: this.boundarySashes.orthogonalEnd,
      orthogonalStart: e === 0 ? this.boundarySashes.start : this.splitview.sashes[e - 1],
      orthogonalEnd: e === this.children.length - 1 ? this.boundarySashes.end : this.splitview.sashes[e]
    };
  }
  onDidChildrenChange() {
    this.updateChildrenEvents(), this._onDidChange.fire(void 0);
  }
  updateChildrenEvents() {
    const e = sn.map(sn.any(...this.children.map(r => r.onDidChange)), () => {});
    this.childrenChangeDisposable.value = e(this._onDidChange.fire, this._onDidChange);
    const n = sn.any(...this.children.map((r, s) => sn.map(r.onDidSashReset, o => [s, ...o])));
    this.childrenSashResetDisposable.value = n(this._onDidSashReset.fire, this._onDidSashReset);
    const i = sn.any(sn.signal(this.splitview.onDidScroll), ...this.children.map(r => r.onDidScroll));
    this.onDidScrollDisposable.value = i(this._onDidScroll.fire, this._onDidScroll), this.childrenVisibilityChangeDisposable.clear(), this.children.forEach((r, s) => {
      r instanceof Qir && this.childrenVisibilityChangeDisposable.add(r.onDidVisibilityChange(o => {
        this.setChildVisible(s, o);
      }));
    });
  }
  trySet2x2(e) {
    if (this.children.length !== 2 || e.children.length !== 2 || this.getChildSize(0) !== e.getChildSize(0)) return at.None;
    const [n, i] = this.children,
      [r, s] = e.children;
    if (!(n instanceof bq) || !(i instanceof bq) || !(r instanceof bq) || !(s instanceof bq)) return at.None;
    this.orientation === 0 ? (i.linkedWidthNode = r.linkedHeightNode = n, n.linkedWidthNode = s.linkedHeightNode = i, s.linkedWidthNode = n.linkedHeightNode = r, r.linkedWidthNode = i.linkedHeightNode = s) : (r.linkedWidthNode = i.linkedHeightNode = n, s.linkedWidthNode = n.linkedHeightNode = i, n.linkedWidthNode = s.linkedHeightNode = r, i.linkedWidthNode = r.linkedHeightNode = s);
    const o = this.splitview.sashes[0],
      a = e.splitview.sashes[0];
    return o.linkedSash = a, a.linkedSash = o, this._onDidChange.fire(void 0), e._onDidChange.fire(void 0), On(() => {
      o.linkedSash = a.linkedSash = void 0, n.linkedHeightNode = n.linkedWidthNode = void 0, i.linkedHeightNode = i.linkedWidthNode = void 0, r.linkedHeightNode = r.linkedWidthNode = void 0, s.linkedHeightNode = s.linkedWidthNode = void 0;
    });
  }
  updateSplitviewEdgeSnappingEnablement() {
    this.splitview.startSnappingEnabled = this._edgeSnapping || this._absoluteOrthogonalOffset > 0, this.splitview.endSnappingEnabled = this._edgeSnapping || this._absoluteOrthogonalOffset + this._size < this.absoluteOrthogonalSize;
  }
  dispose() {
    for (const e of this.children) e.dispose();
    this._onDidChange.dispose(), this._onDidSashReset.dispose(), this._onDidVisibilityChange.dispose(), this.childrenVisibilityChangeDisposable.dispose(), this.splitviewSashResetDisposable.dispose(), this.childrenSashResetDisposable.dispose(), this.childrenChangeDisposable.dispose(), this.onDidScrollDisposable.dispose(), this.splitview.dispose();
  }
};
function _WE(t) {
  const [e, n] = sn.split(t.onDidChange, Dv);
  return sn.any(n, sn.map(sn.latch(sn.map(e, i => [t.minimumWidth, t.maximumWidth, t.minimumHeight, t.maximumHeight]), dm), i => {}));
}
var bq = class {
  constructor(t, e, n, i, r = 0) {
    this.view = t, this.orientation = e, this.layoutController = n, this._size = 0, this.absoluteOffset = 0, this.absoluteOrthogonalOffset = 0, this.onDidScroll = sn.None, this.onDidSashReset = sn.None, this._onDidLinkedWidthNodeChange = new hY(), this._linkedWidthNode = void 0, this._onDidLinkedHeightNodeChange = new hY(), this._linkedHeightNode = void 0, this._onDidSetLinkedNode = new Ze(), this.disposables = new Pt(), this._boundarySashes = {}, this.cachedWidth = 0, this.cachedHeight = 0, this.cachedTop = 0, this.cachedLeft = 0, this._orthogonalSize = i, this._size = r;
    const s = _WE(t);
    this._onDidViewChange = sn.map(s, o => o && (this.orientation === 0 ? o.width : o.height), this.disposables), this.onDidChange = sn.any(this._onDidViewChange, this._onDidSetLinkedNode.event, this._onDidLinkedWidthNodeChange.event, this._onDidLinkedHeightNodeChange.event);
  }
  get size() {
    return this._size;
  }
  get orthogonalSize() {
    return this._orthogonalSize;
  }
  get linkedWidthNode() {
    return this._linkedWidthNode;
  }
  set linkedWidthNode(t) {
    this._onDidLinkedWidthNodeChange.input = t ? t._onDidViewChange : sn.None, this._linkedWidthNode = t, this._onDidSetLinkedNode.fire(void 0);
  }
  get linkedHeightNode() {
    return this._linkedHeightNode;
  }
  set linkedHeightNode(t) {
    this._onDidLinkedHeightNodeChange.input = t ? t._onDidViewChange : sn.None, this._linkedHeightNode = t, this._onDidSetLinkedNode.fire(void 0);
  }
  get width() {
    return this.orientation === 1 ? this.orthogonalSize : this.size;
  }
  get height() {
    return this.orientation === 1 ? this.size : this.orthogonalSize;
  }
  get top() {
    return this.orientation === 1 ? this.absoluteOffset : this.absoluteOrthogonalOffset;
  }
  get left() {
    return this.orientation === 1 ? this.absoluteOrthogonalOffset : this.absoluteOffset;
  }
  get element() {
    return this.view.element;
  }
  get minimumWidth() {
    return this.linkedWidthNode ? Math.max(this.linkedWidthNode.view.minimumWidth, this.view.minimumWidth) : this.view.minimumWidth;
  }
  get maximumWidth() {
    return this.linkedWidthNode ? Math.min(this.linkedWidthNode.view.maximumWidth, this.view.maximumWidth) : this.view.maximumWidth;
  }
  get minimumHeight() {
    return this.linkedHeightNode ? Math.max(this.linkedHeightNode.view.minimumHeight, this.view.minimumHeight) : this.view.minimumHeight;
  }
  get maximumHeight() {
    return this.linkedHeightNode ? Math.min(this.linkedHeightNode.view.maximumHeight, this.view.maximumHeight) : this.view.maximumHeight;
  }
  get minimumSize() {
    return this.orientation === 1 ? this.minimumHeight : this.minimumWidth;
  }
  get maximumSize() {
    return this.orientation === 1 ? this.maximumHeight : this.maximumWidth;
  }
  get priority() {
    return this.view.priority;
  }
  get proportionalLayout() {
    return this.view.proportionalLayout ?? !0;
  }
  get snap() {
    return this.view.snap;
  }
  get minimumOrthogonalSize() {
    return this.orientation === 1 ? this.minimumWidth : this.minimumHeight;
  }
  get maximumOrthogonalSize() {
    return this.orientation === 1 ? this.maximumWidth : this.maximumHeight;
  }
  get boundarySashes() {
    return this._boundarySashes;
  }
  set boundarySashes(t) {
    this._boundarySashes = t, this.view.setBoundarySashes?.(gWE(t, this.orientation));
  }
  layout(t, e, n) {
    if (this.layoutController.isLayoutEnabled) {
      if (typeof n > "u") throw new Error("Invalid state");
      this._size = t, this._orthogonalSize = n.orthogonalSize, this.absoluteOffset = n.absoluteOffset + e, this.absoluteOrthogonalOffset = n.absoluteOrthogonalOffset, this._layout(this.width, this.height, this.top, this.left);
    }
  }
  _layout(t, e, n, i) {
    this.cachedWidth === t && this.cachedHeight === e && this.cachedTop === n && this.cachedLeft === i || (this.cachedWidth = t, this.cachedHeight = e, this.cachedTop = n, this.cachedLeft = i, this.view.layout(t, e, n, i));
  }
  setVisible(t) {
    this.view.setVisible?.(t);
  }
  dispose() {
    this.disposables.dispose();
  }
};
function zSb(t, e, n) {
  if (t instanceof _q) {
    const i = new _q(oQe(t.orientation), t.layoutController, t.styles, t.splitviewProportionalLayout, e, n, t.edgeSnapping);
    let r = 0;
    for (let s = t.children.length - 1; s >= 0; s--) {
      const o = t.children[s],
        a = o instanceof _q ? o.orthogonalSize : o.size;
      let l = t.size === 0 ? 0 : Math.round(e * a / t.size);
      r += l, s === 0 && (l += e - r), i.addChild(zSb(o, n, l), l, 0, !0);
    }
    return t.dispose(), i;
  } else {
    const i = new bq(t.view, oQe(t.orientation), t.layoutController, n);
    return t.dispose(), i;
  }
}