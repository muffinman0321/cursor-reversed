function Wna(e, t) {
  const n = e.get(fu).lastFocusedList,
    i = Rve("keydown", t);
  if (n instanceof gR || n instanceof uvt || n instanceof NXe) {
    const r = n;
    r.setAnchor(r.getFocus()[0]), r.setSelection(r.getFocus(), i);
  } else if (n instanceof Tee || n instanceof Uue || n instanceof jU) {
    const r = n,
      s = r.getFocus();
    if (s.length > 0) {
      let o = !0;
      (r.expandOnlyOnTwistieClick === !0 || typeof r.expandOnlyOnTwistieClick != "boolean" && r.expandOnlyOnTwistieClick(s[0])) && (o = !1), o && r.toggleCollapsed(s[0]);
    }
    r.setAnchor(s[0]), r.setSelection(s, i);
  }
}
rs.registerCommandAndKeybindingRule({
  id: "list.select",
  weight: 200,
  when: QC,
  primary: ve.Enter,
  mac: {
    primary: ve.Enter,
    secondary: [Me.CtrlCmd | ve.DownArrow]
  },
  handler: e => {
    Wna(e, !1);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.stickyScrollselect",
  weight: 250,
  when: b9t,
  primary: ve.Enter,
  mac: {
    primary: ve.Enter,
    secondary: [Me.CtrlCmd | ve.DownArrow]
  },
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    !t || !(t instanceof Tee || t instanceof Uue || t instanceof jU) || Hna(t, n => t.setSelection([n]));
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.selectAndPreserveFocus",
  weight: 200,
  when: QC,
  handler: e => {
    Wna(e, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.selectAll",
  weight: 200,
  when: he.and(QC, FXe),
  primary: Me.CtrlCmd | ve.KeyA,
  handler: e => {
    const t = _C().activeElement;
    if (cu(t) && t.getAttribute("contenteditable") === "true") return;
    const n = e.get(fu).lastFocusedList;
    if (n instanceof gR || n instanceof uvt || n instanceof NXe) {
      const i = n,
        r = new KeyboardEvent("keydown");
      i.setSelection(s$(i.length), r);
    } else if (n instanceof Tee || n instanceof Uue || n instanceof jU) {
      const i = n,
        r = i.getFocus(),
        s = i.getSelection();
      let o;
      r.length > 0 && (s.length === 0 || !s.includes(r[0])) && (o = r[0]), !o && s.length > 0 && (o = s[0]);
      let a;
      o ? a = i.getParentElement(o) : a = void 0;
      const c = [],
        l = h => {
          for (const p of h.children) p.visible && (c.push(p.element), p.collapsed || l(p));
        };
      l(i.getNode(a)), a && s.length === c.length && c.unshift(a);
      const u = new KeyboardEvent("keydown");
      i.setSelection(c, u);
    }
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.toggleSelection",
  weight: 200,
  when: QC,
  primary: Me.CtrlCmd | Me.Shift | ve.Enter,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (!t) return;
    const n = t.getFocus();
    if (n.length === 0) return;
    const i = t.getSelection(),
      r = i.indexOf(n[0]);
    r > -1 ? t.setSelection([...i.slice(0, r), ...i.slice(r + 1)]) : t.setSelection([...i, n[0]]);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.showHover",
  weight: 200,
  primary: Js(Pd, Me.CtrlCmd | ve.KeyI),
  mac: {
    primary: Js(Th, Me.CtrlCmd | ve.KeyI)
  },
  when: QC,
  handler: async (e, ...t) => {
    const i = e.get(fu).lastFocusedList;
    if (!i) return;
    const r = i.getFocus();
    if (!r || r.length === 0) return;
    const c = i.getHTMLElement().querySelector(".monaco-scrollable-element")?.querySelector(".monaco-list-rows")?.querySelector(".focused");
    if (!c) return;
    const l = dDy(c);
    l && e.get(_a).showManagedHover(l);
  }
});
function dDy(e) {
  if (e.matches('[custom-hover="true"]')) return e;
  const t = e.querySelector('[custom-hover="true"]:not([tabindex]):not(.action-item)');
  if (t) return t;
}
rs.registerCommandAndKeybindingRule({
  id: "list.toggleExpand",
  weight: 200,
  when: QC,
  primary: ve.Space,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (t instanceof Tee || t instanceof Uue || t instanceof jU) {
      const n = t,
        i = n.getFocus();
      if (i.length > 0 && n.isCollapsible(i[0])) {
        n.toggleCollapsed(i[0]);
        return;
      }
    }
    Wna(e, !0);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.stickyScrolltoggleExpand",
  weight: 250,
  when: b9t,
  primary: ve.Space,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    !t || !(t instanceof Tee || t instanceof Uue || t instanceof jU) || Hna(t);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.clear",
  weight: 200,
  when: he.and(QC, kkn),
  primary: ve.Escape,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (!t) return;
    const n = t.getSelection(),
      i = new KeyboardEvent("keydown");
    if (n.length > 1) {
      if (vvt.getValue(t.contextKeyService)) {
        const s = t.getFocus();
        t.setSelection([s[0]], i);
      } else t.setSelection([], i);
    } else t.setSelection([], i), t.setFocus([], i);
    t.setAnchor(void 0);
  }
}), xi.registerCommand({
  id: "list.triggerTypeNavigation",
  handler: e => {
    e.get(fu).lastFocusedList?.triggerTypeNavigation();
  }
}), xi.registerCommand({
  id: "list.toggleFindMode",
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (t instanceof fvt || t instanceof jU) {
      const n = t;
      n.findMode = n.findMode === D6.Filter ? D6.Highlight : D6.Filter;
    }
  }
}), xi.registerCommand({
  id: "list.toggleFindMatchType",
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    if (t instanceof fvt || t instanceof jU) {
      const n = t;
      n.findMatchType = n.findMatchType === OXe.Contiguous ? OXe.Fuzzy : OXe.Contiguous;
    }
  }
}), xi.registerCommandAlias("list.toggleKeyboardNavigation", "list.triggerTypeNavigation"), xi.registerCommandAlias("list.toggleFilterOnType", "list.toggleFindMode"), rs.registerCommandAndKeybindingRule({
  id: "list.find",
  weight: 200,
  when: he.and(Skn, Mps),
  primary: Me.CtrlCmd | Me.Alt | ve.KeyF,
  secondary: [ve.F3],
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    t instanceof gR || t instanceof uvt || t instanceof NXe || (t instanceof fvt || t instanceof jU) && t.openFind();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.closeFind",
  weight: 200,
  when: he.and(Skn, Lps),
  primary: ve.Escape,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    (t instanceof fvt || t instanceof jU) && t.closeFind();
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.scrollUp",
  weight: 200,
  when: he.and(QC, Aps?.negate()),
  primary: Me.CtrlCmd | ve.UpArrow,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    t && (t.scrollTop -= 10);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.scrollDown",
  weight: 200,
  when: he.and(QC, Rps?.negate()),
  primary: Me.CtrlCmd | ve.DownArrow,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    t && (t.scrollTop += 10);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.scrollLeft",
  weight: 200,
  when: QC,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    t && (t.scrollLeft -= 10);
  }
}), rs.registerCommandAndKeybindingRule({
  id: "list.scrollRight",
  weight: 200,
  when: QC,
  handler: e => {
    const t = e.get(fu).lastFocusedList;
    t && (t.scrollLeft += 10);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "tree.toggleStickyScroll",
      title: {
        ...De(3170, "Toggle Tree Sticky Scroll"),
        mnemonicTitle: k(3168, null)
      },
      category: "View",
      metadata: {
        description: k(3169, null)
      },
      f1: !0
    });
  }
  run(t) {
    const n = t.get(qt),
      i = !n.getValue("workbench.tree.enableStickyScroll");
    n.updateValue("workbench.tree.enableStickyScroll", i);
  }
}), I(), ut(), Gc(), ep(), ni(), Uu(), I(), br(), we(), I(), Jt(), I$(), br(), Tm(), Ct(), we(), mA(), Ir(), UY(), I$();
var hDy = {
  separatorBorder: Ri.transparent
};
function SOe(e) {
  return e === 0 ? 1 : 0;
}
var pDy = class {
  constructor(e) {
    this.isLayoutEnabled = e;
  }
};
function mDy(e, t) {
  return t === 1 ? {
    left: e.start,
    right: e.end,
    top: e.orthogonalStart,
    bottom: e.orthogonalEnd
  } : {
    top: e.start,
    bottom: e.end,
    left: e.orthogonalStart,
    right: e.orthogonalEnd
  };
}
function gDy(e, t) {
  return t === 1 ? {
    start: e.left,
    end: e.right,
    orthogonalStart: e.top,
    orthogonalEnd: e.bottom
  } : {
    start: e.top,
    end: e.bottom,
    orthogonalStart: e.left,
    orthogonalEnd: e.right
  };
}
function LIe(e, t) {
  if (Math.abs(e) > t) throw new Error("Invalid index");
  return vgt(e, t + 1);
}
var W4 = class Ari {
  constructor(t, n, i, r, s = 0, o = 0, a = !1, c) {
    if (this.orientation = t, this.layoutController = n, this.splitviewProportionalLayout = r, this.children = [], this._absoluteOffset = 0, this._absoluteOrthogonalOffset = 0, this.absoluteOrthogonalSize = 0, this._onDidChange = new be(), this.onDidChange = this._onDidChange.event, this._onDidVisibilityChange = new be(), this.onDidVisibilityChange = this._onDidVisibilityChange.event, this.childrenVisibilityChangeDisposable = new We(), this._onDidScroll = new be(), this.onDidScrollDisposable = new on(), this.onDidScroll = this._onDidScroll.event, this.childrenChangeDisposable = new on(), this._onDidSashReset = new be(), this.onDidSashReset = this._onDidSashReset.event, this.splitviewSashResetDisposable = Ee.None, this.childrenSashResetDisposable = new on(), this._boundarySashes = {}, this._edgeSnapping = !1, this._styles = i, this._size = s, this._orthogonalSize = o, this.element = ze(".monaco-grid-branch-node"), !c) this.splitview = new $V(this.element, {
      orientation: t,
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
          views: c.map(p => ({
            view: p.node,
            size: p.node.size,
            visible: p.visible !== !1
          })),
          size: this.orthogonalSize
        },
        h = {
          proportionalLayout: r,
          orientation: t,
          styles: i
        };
      this.children = c.map(p => p.node), this.splitview = new $V(this.element, {
        ...h,
        descriptor: u
      }), this.children.forEach((p, g) => {
        const f = g === 0,
          v = g === this.children.length;
        p.boundarySashes = {
          start: this.boundarySashes.orthogonalStart,
          end: this.boundarySashes.orthogonalEnd,
          orthogonalStart: f ? this.boundarySashes.start : this.splitview.sashes[g - 1],
          orthogonalEnd: v ? this.boundarySashes.end : this.splitview.sashes[g]
        };
      });
    }
    const l = It.map(this.splitview.onDidSashReset, u => [u]);
    this.splitviewSashResetDisposable = l(this._onDidSashReset.fire, this._onDidSashReset), this.updateChildrenEvents();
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
    return this.children.length === 0 ? 0 : Math.max(...this.children.map((t, n) => this.splitview.isViewVisible(n) ? t.minimumOrthogonalSize : 0));
  }
  get maximumSize() {
    return Math.min(...this.children.map((t, n) => this.splitview.isViewVisible(n) ? t.maximumOrthogonalSize : Number.POSITIVE_INFINITY));
  }
  get priority() {
    if (this.children.length === 0) return 0;
    const t = this.children.map(n => typeof n.priority > "u" ? 0 : n.priority);
    return t.some(n => n === 2) ? 2 : t.some(n => n === 1) ? 1 : 0;
  }
  get proportionalLayout() {
    return this.children.length === 0 ? !0 : this.children.every(t => t.proportionalLayout);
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
  set boundarySashes(t) {
    if (!(this._boundarySashes.start === t.start && this._boundarySashes.end === t.end && this._boundarySashes.orthogonalStart === t.orthogonalStart && this._boundarySashes.orthogonalEnd === t.orthogonalEnd)) {
      this._boundarySashes = t, this.splitview.orthogonalStartSash = t.orthogonalStart, this.splitview.orthogonalEndSash = t.orthogonalEnd;
      for (let n = 0; n < this.children.length; n++) {
        const i = this.children[n],
          r = n === 0,
          s = n === this.children.length - 1;
        i.boundarySashes = {
          start: t.orthogonalStart,
          end: t.orthogonalEnd,
          orthogonalStart: r ? t.start : i.boundarySashes.orthogonalStart,
          orthogonalEnd: s ? t.end : i.boundarySashes.orthogonalEnd
        };
      }
    }
  }
  get edgeSnapping() {
    return this._edgeSnapping;
  }
  set edgeSnapping(t) {
    if (this._edgeSnapping !== t) {
      this._edgeSnapping = t;
      for (const n of this.children) n instanceof Ari && (n.edgeSnapping = t);
      this.updateSplitviewEdgeSnappingEnablement();
    }
  }
  style(t) {
    this._styles = t, this.splitview.style(t);
    for (const n of this.children) n instanceof Ari && n.style(t);
  }
  layout(t, n, i) {
    if (this.layoutController.isLayoutEnabled) {
      if (typeof i > "u") throw new Error("Invalid state");
      this._size = i.orthogonalSize, this._orthogonalSize = t, this._absoluteOffset = i.absoluteOffset + n, this._absoluteOrthogonalOffset = i.absoluteOrthogonalOffset, this.absoluteOrthogonalSize = i.absoluteOrthogonalSize, this.splitview.layout(i.orthogonalSize, {
        orthogonalSize: t,
        absoluteOffset: this._absoluteOrthogonalOffset,
        absoluteOrthogonalOffset: this._absoluteOffset,
        absoluteSize: i.absoluteOrthogonalSize,
        absoluteOrthogonalSize: i.absoluteSize
      }), this.updateSplitviewEdgeSnappingEnablement();
    }
  }
  setVisible(t) {
    for (const n of this.children) n.setVisible(t);
  }
  addChild(t, n, i, r) {
    i = LIe(i, this.children.length), this.splitview.addView(t, n, i, r), this.children.splice(i, 0, t), this.updateBoundarySashes(), this.onDidChildrenChange();
  }
  removeChild(t, n) {
    t = LIe(t, this.children.length);
    const i = this.splitview.removeView(t, n);
    return this.children.splice(t, 1), this.updateBoundarySashes(), this.onDidChildrenChange(), i;
  }
  removeAllChildren() {
    const t = this.splitview.removeAllViews();
    return this.children.splice(0, this.children.length), this.updateBoundarySashes(), this.onDidChildrenChange(), t;
  }
  moveChild(t, n) {
    t = LIe(t, this.children.length), n = LIe(n, this.children.length), t !== n && (t < n && (n -= 1), this.splitview.moveView(t, n), this.children.splice(n, 0, this.children.splice(t, 1)[0]), this.updateBoundarySashes(), this.onDidChildrenChange());
  }
  swapChildren(t, n) {
    t = LIe(t, this.children.length), n = LIe(n, this.children.length), t !== n && (this.splitview.swapViews(t, n), [this.children[t].boundarySashes, this.children[n].boundarySashes] = [this.children[t].boundarySashes, this.children[n].boundarySashes], [this.children[t], this.children[n]] = [this.children[n], this.children[t]], this.onDidChildrenChange());
  }
  resizeChild(t, n) {
    t = LIe(t, this.children.length), this.splitview.resizeView(t, n);
  }
  isChildExpanded(t) {
    return this.splitview.isViewExpanded(t);
  }
  distributeViewSizes(t = !1) {
    if (this.splitview.distributeViewSizes(), t) for (const n of this.children) n instanceof Ari && n.distributeViewSizes(!0);
  }
  getChildSize(t) {
    return t = LIe(t, this.children.length), this.splitview.getViewSize(t);
  }
  isChildVisible(t) {
    return t = LIe(t, this.children.length), this.splitview.isViewVisible(t);
  }
  setChildVisible(t, n) {
    if (t = LIe(t, this.children.length), this.splitview.isViewVisible(t) === n) return;
    const i = this.splitview.contentSize === 0;
    this.splitview.setViewVisible(t, n);
    const r = this.splitview.contentSize === 0;
    (n && i || !n && r) && this._onDidVisibilityChange.fire(n);
  }
  getChildCachedVisibleSize(t) {
    return t = LIe(t, this.children.length), this.splitview.getViewCachedVisibleSize(t);
  }
  updateBoundarySashes() {
    for (let t = 0; t < this.children.length; t++) this.children[t].boundarySashes = {
      start: this.boundarySashes.orthogonalStart,
      end: this.boundarySashes.orthogonalEnd,
      orthogonalStart: t === 0 ? this.boundarySashes.start : this.splitview.sashes[t - 1],
      orthogonalEnd: t === this.children.length - 1 ? this.boundarySashes.end : this.splitview.sashes[t]
    };
  }
  onDidChildrenChange() {
    this.updateChildrenEvents(), this._onDidChange.fire(void 0);
  }
  updateChildrenEvents() {
    const t = It.map(It.any(...this.children.map(r => r.onDidChange)), () => {});
    this.childrenChangeDisposable.value = t(this._onDidChange.fire, this._onDidChange);
    const n = It.any(...this.children.map((r, s) => It.map(r.onDidSashReset, o => [s, ...o])));
    this.childrenSashResetDisposable.value = n(this._onDidSashReset.fire, this._onDidSashReset);
    const i = It.any(It.signal(this.splitview.onDidScroll), ...this.children.map(r => r.onDidScroll));
    this.onDidScrollDisposable.value = i(this._onDidScroll.fire, this._onDidScroll), this.childrenVisibilityChangeDisposable.clear(), this.children.forEach((r, s) => {
      r instanceof Ari && this.childrenVisibilityChangeDisposable.add(r.onDidVisibilityChange(o => {
        this.setChildVisible(s, o);
      }));
    });
  }
  trySet2x2(t) {
    if (this.children.length !== 2 || t.children.length !== 2 || this.getChildSize(0) !== t.getChildSize(0)) return Ee.None;
    const [n, i] = this.children,
      [r, s] = t.children;
    if (!(n instanceof G4) || !(i instanceof G4) || !(r instanceof G4) || !(s instanceof G4)) return Ee.None;
    this.orientation === 0 ? (i.linkedWidthNode = r.linkedHeightNode = n, n.linkedWidthNode = s.linkedHeightNode = i, s.linkedWidthNode = n.linkedHeightNode = r, r.linkedWidthNode = i.linkedHeightNode = s) : (r.linkedWidthNode = i.linkedHeightNode = n, s.linkedWidthNode = n.linkedHeightNode = i, n.linkedWidthNode = s.linkedHeightNode = r, i.linkedWidthNode = r.linkedHeightNode = s);
    const o = this.splitview.sashes[0],
      a = t.splitview.sashes[0];
    return o.linkedSash = a, a.linkedSash = o, this._onDidChange.fire(void 0), t._onDidChange.fire(void 0), en(() => {
      o.linkedSash = a.linkedSash = void 0, n.linkedHeightNode = n.linkedWidthNode = void 0, i.linkedHeightNode = i.linkedWidthNode = void 0, r.linkedHeightNode = r.linkedWidthNode = void 0, s.linkedHeightNode = s.linkedWidthNode = void 0;
    });
  }
  updateSplitviewEdgeSnappingEnablement() {
    this.splitview.startSnappingEnabled = this._edgeSnapping || this._absoluteOrthogonalOffset > 0, this.splitview.endSnappingEnabled = this._edgeSnapping || this._absoluteOrthogonalOffset + this._size < this.absoluteOrthogonalSize;
  }
  dispose() {
    for (const t of this.children) t.dispose();
    this._onDidChange.dispose(), this._onDidSashReset.dispose(), this._onDidVisibilityChange.dispose(), this.childrenVisibilityChangeDisposable.dispose(), this.splitviewSashResetDisposable.dispose(), this.childrenSashResetDisposable.dispose(), this.childrenChangeDisposable.dispose(), this.onDidScrollDisposable.dispose(), this.splitview.dispose();
  }
};
function fDy(e) {
  const [t, n] = It.split(e.onDidChange, dm);
  return It.any(n, It.map(It.latch(It.map(t, i => [e.minimumWidth, e.maximumWidth, e.minimumHeight, e.maximumHeight]), nh), i => {}));
}
var G4 = class {
  constructor(e, t, n, i, r = 0) {
    this.view = e, this.orientation = t, this.layoutController = n, this._size = 0, this.absoluteOffset = 0, this.absoluteOrthogonalOffset = 0, this.onDidScroll = It.None, this.onDidSashReset = It.None, this._onDidLinkedWidthNodeChange = new v6(), this._linkedWidthNode = void 0, this._onDidLinkedHeightNodeChange = new v6(), this._linkedHeightNode = void 0, this._onDidSetLinkedNode = new be(), this.disposables = new We(), this._boundarySashes = {}, this.cachedWidth = 0, this.cachedHeight = 0, this.cachedTop = 0, this.cachedLeft = 0, this._orthogonalSize = i, this._size = r;
    const s = fDy(e);
    this._onDidViewChange = It.map(s, o => o && (this.orientation === 0 ? o.width : o.height), this.disposables), this.onDidChange = It.any(this._onDidViewChange, this._onDidSetLinkedNode.event, this._onDidLinkedWidthNodeChange.event, this._onDidLinkedHeightNodeChange.event);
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
  set linkedWidthNode(e) {
    this._onDidLinkedWidthNodeChange.input = e ? e._onDidViewChange : It.None, this._linkedWidthNode = e, this._onDidSetLinkedNode.fire(void 0);
  }
  get linkedHeightNode() {
    return this._linkedHeightNode;
  }
  set linkedHeightNode(e) {
    this._onDidLinkedHeightNodeChange.input = e ? e._onDidViewChange : It.None, this._linkedHeightNode = e, this._onDidSetLinkedNode.fire(void 0);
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
  set boundarySashes(e) {
    this._boundarySashes = e, this.view.setBoundarySashes?.(mDy(e, this.orientation));
  }
  layout(e, t, n) {
    if (this.layoutController.isLayoutEnabled) {
      if (typeof n > "u") throw new Error("Invalid state");
      this._size = e, this._orthogonalSize = n.orthogonalSize, this.absoluteOffset = n.absoluteOffset + t, this.absoluteOrthogonalOffset = n.absoluteOrthogonalOffset, this._layout(this.width, this.height, this.top, this.left);
    }
  }
  _layout(e, t, n, i) {
    this.cachedWidth === e && this.cachedHeight === t && this.cachedTop === n && this.cachedLeft === i || (this.cachedWidth = e, this.cachedHeight = t, this.cachedTop = n, this.cachedLeft = i, this.view.layout(e, t, n, i));
  }
  setVisible(e) {
    this.view.setVisible?.(e);
  }
  dispose() {
    this.disposables.dispose();
  }
};
function oVp(e, t, n) {
  if (e instanceof W4) {
    const i = new W4(SOe(e.orientation), e.layoutController, e.styles, e.splitviewProportionalLayout, t, n, e.edgeSnapping);
    let r = 0;
    for (let s = e.children.length - 1; s >= 0; s--) {
      const o = e.children[s],
        a = o instanceof W4 ? o.orthogonalSize : o.size;
      let c = e.size === 0 ? 0 : Math.round(t * a / e.size);
      r += c, s === 0 && (c += t - r), i.addChild(oVp(o, n, c), c, 0, !0);
    }
    return e.dispose(), i;
  } else {
    const i = new G4(e.view, SOe(e.orientation), e.layoutController, n);
    return e.dispose(), i;
  }
}