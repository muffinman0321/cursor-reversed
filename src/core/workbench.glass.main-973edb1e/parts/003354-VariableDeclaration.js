var Qzi = class ymy {
    constructor(e = {}) {
      this.onDidSashResetRelay = new hY(), this._onDidScroll = new hY(), this._onDidChange = new hY(), this._boundarySashes = {}, this.disposable2x2 = new ei(), this.onDidSashReset = this.onDidSashResetRelay.event, this.onDidScroll = this._onDidScroll.event, this.onDidChange = this._onDidChange.event, this.maximizedNode = void 0, this._onDidChangeViewMaximized = new Ze(), this.onDidChangeViewMaximized = this._onDidChangeViewMaximized.event, this.element = wi(".monaco-grid-view"), this.styles = e.styles || mWE, this.proportionalLayout = typeof e.proportionalLayout < "u" ? !!e.proportionalLayout : !0, this.layoutController = new fWE(!1), this.root = new _q(0, this.layoutController, this.styles, this.proportionalLayout);
    }
    get root() {
      return this._root;
    }
    set root(e) {
      const n = this._root;
      n && (n.element.remove(), n.dispose()), this._root = e, this.element.appendChild(e.element), this.onDidSashResetRelay.input = e.onDidSashReset, this._onDidChange.input = sn.map(e.onDidChange, () => {}), this._onDidScroll.input = e.onDidScroll;
    }
    get width() {
      return this.root.width;
    }
    get height() {
      return this.root.height;
    }
    get minimumWidth() {
      return this.root.minimumWidth;
    }
    get minimumHeight() {
      return this.root.minimumHeight;
    }
    get maximumWidth() {
      return this.root.maximumHeight;
    }
    get maximumHeight() {
      return this.root.maximumHeight;
    }
    get orientation() {
      return this._root.orientation;
    }
    get boundarySashes() {
      return this._boundarySashes;
    }
    set orientation(e) {
      if (this._root.orientation === e) return;
      const {
        size: n,
        orthogonalSize: i,
        absoluteOffset: r,
        absoluteOrthogonalOffset: s
      } = this._root;
      this.root = zSb(this._root, i, n), this.root.layout(n, 0, {
        orthogonalSize: i,
        absoluteOffset: s,
        absoluteOrthogonalOffset: r,
        absoluteSize: n,
        absoluteOrthogonalSize: i
      }), this.boundarySashes = this.boundarySashes;
    }
    set boundarySashes(e) {
      this._boundarySashes = e, this.root.boundarySashes = vWE(e, this.orientation);
    }
    set edgeSnapping(e) {
      this.root.edgeSnapping = e;
    }
    style(e) {
      this.styles = e, this.root.style(e);
    }
    layout(e, n, i = 0, r = 0) {
      this.layoutController.isLayoutEnabled = !0;
      const [s, o, a, l] = this.root.orientation === 1 ? [n, e, i, r] : [e, n, r, i];
      this.root.layout(s, 0, {
        orthogonalSize: o,
        absoluteOffset: a,
        absoluteOrthogonalOffset: l,
        absoluteSize: s,
        absoluteOrthogonalSize: o
      });
    }
    addView(e, n, i) {
      this.hasMaximizedView() && this.exitMaximizedView(), this.disposable2x2.clear();
      const [r, s] = g8(i),
        [o, a] = this.getNode(r);
      if (a instanceof _q) {
        const l = new bq(e, oQe(a.orientation), this.layoutController, a.orthogonalSize);
        try {
          a.addChild(l, n, s);
        } catch (c) {
          throw l.dispose(), c;
        }
      } else {
        const [, l] = g8(o),
          [, c] = g8(r);
        let u = 0;
        const d = l.getChildCachedVisibleSize(c);
        typeof d == "number" && (u = B8.Invisible(d)), l.removeChild(c).dispose();
        const p = new _q(a.orientation, a.layoutController, this.styles, this.proportionalLayout, a.size, a.orthogonalSize, l.edgeSnapping);
        l.addChild(p, a.size, c);
        const f = new bq(a.view, l.orientation, this.layoutController, a.size);
        p.addChild(f, u, 0), typeof n != "number" && n.type === "split" && (n = B8.Split(0));
        const g = new bq(e, l.orientation, this.layoutController, a.size);
        p.addChild(g, n, s);
      }
      this.trySet2x2();
    }
    removeView(e, n) {
      this.hasMaximizedView() && this.exitMaximizedView(), this.disposable2x2.clear();
      const [i, r] = g8(e),
        [s, o] = this.getNode(i);
      if (!(o instanceof _q)) throw new Error("Invalid location");
      const a = o.children[r];
      if (!(a instanceof bq)) throw new Error("Invalid location");
      if (o.removeChild(r, n), a.dispose(), o.children.length === 0) throw new Error("Invalid grid state");
      if (o.children.length > 1) return this.trySet2x2(), a.view;
      if (s.length === 0) {
        const p = o.children[0];
        return p instanceof bq || (o.removeChild(0), o.dispose(), this.root = p, this.boundarySashes = this.boundarySashes, this.trySet2x2()), a.view;
      }
      const [, l] = g8(s),
        [, c] = g8(i),
        u = o.isChildVisible(0),
        d = o.removeChild(0),
        h = l.children.map((p, f) => l.getChildSize(f));
      if (l.removeChild(c, n), o.dispose(), d instanceof _q) {
        h.splice(c, 1, ...d.children.map(f => f.size));
        const p = d.removeAllChildren();
        for (let f = 0; f < p.length; f++) l.addChild(p[f], p[f].size, c + f);
      } else {
        const p = new bq(d.view, oQe(d.orientation), this.layoutController, d.size),
          f = u ? d.orthogonalSize : B8.Invisible(d.orthogonalSize);
        l.addChild(p, f, c);
      }
      d.dispose();
      for (let p = 0; p < h.length; p++) l.resizeChild(p, h[p]);
      return this.trySet2x2(), a.view;
    }
    moveView(e, n, i) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [, r] = this.getNode(e);
      if (!(r instanceof _q)) throw new Error("Invalid location");
      r.moveChild(n, i), this.trySet2x2();
    }
    swapViews(e, n) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [i, r] = g8(e),
        [, s] = this.getNode(i);
      if (!(s instanceof _q)) throw new Error("Invalid from location");
      const o = s.getChildSize(r),
        a = s.children[r];
      if (!(a instanceof bq)) throw new Error("Invalid from location");
      const [l, c] = g8(n),
        [, u] = this.getNode(l);
      if (!(u instanceof _q)) throw new Error("Invalid to location");
      const d = u.getChildSize(c),
        h = u.children[c];
      if (!(h instanceof bq)) throw new Error("Invalid to location");
      s === u ? s.swapChildren(r, c) : (s.removeChild(r), u.removeChild(c), s.addChild(h, o, r), u.addChild(a, d, c)), this.trySet2x2();
    }
    resizeView(e, n) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [i, r] = g8(e),
        [s, o] = this.getNode(i);
      if (!(o instanceof _q)) throw new Error("Invalid location");
      if (!n.width && !n.height) return;
      const [a, l] = o.orientation === 1 ? [n.width, n.height] : [n.height, n.width];
      if (typeof l == "number" && s.length > 0) {
        const [, c] = g8(s),
          [, u] = g8(i);
        c.resizeChild(u, l);
      }
      typeof a == "number" && o.resizeChild(r, a), this.trySet2x2();
    }
    getViewSize(e) {
      if (!e) return {
        width: this.root.width,
        height: this.root.height
      };
      const [, n] = this.getNode(e);
      return {
        width: n.width,
        height: n.height
      };
    }
    getViewCachedVisibleSize(e) {
      const [n, i] = g8(e),
        [, r] = this.getNode(n);
      if (!(r instanceof _q)) throw new Error("Invalid location");
      return r.getChildCachedVisibleSize(i);
    }
    expandView(e) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [n, i] = this.getNode(e);
      if (!(i instanceof bq)) throw new Error("Invalid location");
      for (let r = 0; r < n.length; r++) n[r].resizeChild(e[r], Number.POSITIVE_INFINITY);
    }
    isViewExpanded(e) {
      if (this.hasMaximizedView()) return !1;
      const [n, i] = this.getNode(e);
      if (!(i instanceof bq)) throw new Error("Invalid location");
      for (let r = 0; r < n.length; r++) if (!n[r].isChildExpanded(e[r])) return !1;
      return !0;
    }
    maximizeView(e) {
      const [, n] = this.getNode(e);
      if (!(n instanceof bq)) throw new Error("Location is not a LeafNode");
      if (this.maximizedNode === n) return;
      this.hasMaximizedView() && this.exitMaximizedView();
      function i(r, s) {
        for (let o = 0; o < r.children.length; o++) {
          const a = r.children[o];
          a instanceof bq ? a !== s && r.setChildVisible(o, !1) : i(a, s);
        }
      }
      i(this.root, n), this.maximizedNode = n, this._onDidChangeViewMaximized.fire(!0);
    }
    exitMaximizedView() {
      if (!this.maximizedNode) return;
      this.maximizedNode = void 0;
      function e(n) {
        for (let i = n.children.length - 1; i >= 0; i--) {
          const r = n.children[i];
          r instanceof bq ? n.setChildVisible(i, !0) : e(r);
        }
      }
      e(this.root), this._onDidChangeViewMaximized.fire(!1);
    }
    hasMaximizedView() {
      return this.maximizedNode !== void 0;
    }
    isViewMaximized(e) {
      const [, n] = this.getNode(e);
      if (!(n instanceof bq)) throw new Error("Location is not a LeafNode");
      return n === this.maximizedNode;
    }
    distributeViewSizes(e) {
      if (this.hasMaximizedView() && this.exitMaximizedView(), !e) {
        this.root.distributeViewSizes(!0);
        return;
      }
      const [, n] = this.getNode(e);
      if (!(n instanceof _q)) throw new Error("Invalid location");
      n.distributeViewSizes(), this.trySet2x2();
    }
    isViewVisible(e) {
      const [n, i] = g8(e),
        [, r] = this.getNode(n);
      if (!(r instanceof _q)) throw new Error("Invalid from location");
      return r.isChildVisible(i);
    }
    setViewVisible(e, n) {
      if (this.hasMaximizedView()) {
        this.exitMaximizedView();
        return;
      }
      const [i, r] = g8(e),
        [, s] = this.getNode(i);
      if (!(s instanceof _q)) throw new Error("Invalid from location");
      s.setChildVisible(r, n);
    }
    getView(e) {
      const n = e ? this.getNode(e)[1] : this._root;
      return this._getViews(n, this.orientation);
    }
    static deserialize(e, n, i = {}) {
      if (typeof e.orientation != "number") throw new Error("Invalid JSON: 'orientation' property must be a number.");
      if (typeof e.width != "number") throw new Error("Invalid JSON: 'width' property must be a number.");
      if (typeof e.height != "number") throw new Error("Invalid JSON: 'height' property must be a number.");
      if (e.root?.type !== "branch") throw new Error("Invalid JSON: 'root' property must have 'type' value of branch.");
      const r = e.orientation,
        s = e.height,
        o = new ymy(i);
      return o._deserialize(e.root, r, n, s), o;
    }
    _deserialize(e, n, i, r) {
      this.root = this._deserializeNode(e, n, i, r);
    }
    _deserializeNode(e, n, i, r) {
      let s;
      if (e.type === "branch") {
        const a = e.data.map(l => ({
          node: this._deserializeNode(l, oQe(n), i, e.size),
          visible: l.visible
        }));
        s = new _q(n, this.layoutController, this.styles, this.proportionalLayout, e.size, r, void 0, a);
      } else s = new bq(i.fromJSON(e.data), n, this.layoutController, r, e.size), e.maximized && !this.maximizedNode && (this.maximizedNode = s, this._onDidChangeViewMaximized.fire(!0));
      return s;
    }
    _getViews(e, n, i) {
      const r = {
        top: e.top,
        left: e.left,
        width: e.width,
        height: e.height
      };
      if (e instanceof bq) return {
        view: e.view,
        box: r,
        cachedVisibleSize: i,
        maximized: this.maximizedNode === e
      };
      const s = [];
      for (let o = 0; o < e.children.length; o++) {
        const a = e.children[o],
          l = e.getChildCachedVisibleSize(o);
        s.push(this._getViews(a, oQe(n), l));
      }
      return {
        children: s,
        box: r
      };
    }
    getNode(e, n = this.root, i = []) {
      if (e.length === 0) return [i, n];
      if (!(n instanceof _q)) throw new Error("Invalid location");
      const [r, ...s] = e;
      if (r < 0 || r >= n.children.length) throw new Error("Invalid location");
      const o = n.children[r];
      return i.push(n), this.getNode(s, o, i);
    }
    trySet2x2() {
      if (this.disposable2x2.clear(), this.root.children.length !== 2) return;
      const [e, n] = this.root.children;
      !(e instanceof _q) || !(n instanceof _q) || (this.disposable2x2.value = e.trySet2x2(n));
    }
    getViewMap(e, n) {
      n || (n = this.root), n instanceof _q ? n.children.forEach(i => this.getViewMap(e, i)) : e.set(n.view, n.element);
    }
    dispose() {
      this.onDidSashResetRelay.dispose(), this.disposable2x2.dispose(), this.root.dispose(), this.element.remove();
    }
  },
  u3 = (t => (t[t.Up = 0] = "Up", t[t.Down = 1] = "Down", t[t.Left = 2] = "Left", t[t.Right = 3] = "Right", t))(u3 || {});
function bWE(t) {
  switch (t) {
    case 0:
      return 1;
    case 1:
      return 0;
    case 2:
      return 3;
    case 3:
      return 2;
  }
}
function psn(t) {
  return !!t.children;
}
function VSb(t, e) {
  if (e.length === 0) return t;
  if (!psn(t)) throw new Error("Invalid location");
  const [n, ...i] = e;
  return VSb(t.children[n], i);
}
function yWE(t, e) {
  return !(t.start >= e.end || e.start >= t.end);
}
function KSb(t, e) {
  const n = XUc(e),
    i = e === 0 ? t.top : e === 3 ? t.left + t.width : e === 1 ? t.top + t.height : t.left,
    r = {
      start: n === 1 ? t.top : t.left,
      end: n === 1 ? t.top + t.height : t.left + t.width
    };
  return {
    offset: i,
    range: r
  };
}
function SWE(t, e, n) {
  const i = [];
  function r(s, o, a) {
    if (psn(s)) for (const l of s.children) r(l, o, a);else {
      const {
        offset: l,
        range: c
      } = KSb(s.box, o);
      l === a.offset && yWE(c, a.range) && i.push(s);
    }
  }
  return r(t, e, n), i;
}
function YUc(t, e) {
  return e.length % 2 === 0 ? oQe(t) : t;
}
function XUc(t) {
  return t === 0 || t === 1 ? 0 : 1;
}
function YSb(t, e, n) {
  const i = YUc(t, e),
    r = XUc(n);
  if (i === r) {
    let [s, o] = g8(e);
    return (n === 3 || n === 1) && (o += 1), [...s, o];
  } else {
    const s = n === 3 || n === 1 ? 1 : 0;
    return [...e, s];
  }
}
function kWE(t) {
  const e = t.parentElement;
  if (!e) throw new Error("Invalid grid element");
  let n = e.firstElementChild,
    i = 0;
  for (; n !== t && n !== e.lastElementChild && n;) n = n.nextElementSibling, i++;
  return i;
}
function XSb(t) {
  const e = t.parentElement;
  if (!e) throw new Error("Invalid grid element");
  if (/\bmonaco-grid-view\b/.test(e.className)) return [];
  const n = kWE(e),
    i = e.parentElement.parentElement.parentElement.parentElement;
  return [...XSb(i), n];
}
var H3e;
(t => {
  t.Distribute = {
    type: "distribute"
  }, t.Split = {
    type: "split"
  }, t.Auto = {
    type: "auto"
  };
  function e(n) {
    return {
      type: "invisible",
      cachedVisibleSize: n
    };
  }
  t.Invisible = e;
})(H3e || (H3e = {}));
var wWE = class extends at {
    constructor(t, e = {}) {
      super(), this.views = new Map(), this.didLayout = !1, t instanceof Qzi ? (this.gridview = t, this.gridview.getViewMap(this.views)) : this.gridview = new Qzi(e), this._register(this.gridview), this._register(this.gridview.onDidSashReset(this.onDidSashReset, this)), t instanceof Qzi || this._addView(t, 0, [0]), this.onDidChange = this.gridview.onDidChange, this.onDidScroll = this.gridview.onDidScroll, this.onDidChangeViewMaximized = this.gridview.onDidChangeViewMaximized;
    }
    get orientation() {
      return this.gridview.orientation;
    }
    set orientation(t) {
      this.gridview.orientation = t;
    }
    get width() {
      return this.gridview.width;
    }
    get height() {
      return this.gridview.height;
    }
    get minimumWidth() {
      return this.gridview.minimumWidth;
    }
    get minimumHeight() {
      return this.gridview.minimumHeight;
    }
    get maximumWidth() {
      return this.gridview.maximumWidth;
    }
    get maximumHeight() {
      return this.gridview.maximumHeight;
    }
    get boundarySashes() {
      return this.gridview.boundarySashes;
    }
    set boundarySashes(t) {
      this.gridview.boundarySashes = t;
    }
    set edgeSnapping(t) {
      this.gridview.edgeSnapping = t;
    }
    get element() {
      return this.gridview.element;
    }
    style(t) {
      this.gridview.style(t);
    }
    layout(t, e, n = 0, i = 0) {
      this.gridview.layout(t, e, n, i), this.didLayout = !0;
    }
    addView(t, e, n, i) {
      if (this.views.has(t)) throw new Error("Can't add same view twice");
      const r = XUc(i);
      this.views.size === 1 && this.orientation !== r && (this.orientation = r);
      const s = this.getViewLocation(n),
        o = YSb(this.gridview.orientation, s, i);
      let a;
      if (typeof e == "number") a = e;else if (e.type === "split") {
        const [, l] = g8(s);
        a = B8.Split(l);
      } else if (e.type === "distribute") a = B8.Distribute;else if (e.type === "auto") {
        const [, l] = g8(s);
        a = B8.Auto(l);
      } else a = e;
      this._addView(t, a, o);
    }
    addViewAt(t, e, n) {
      if (this.views.has(t)) throw new Error("Can't add same view twice");
      let i;
      typeof e == "number" ? i = e : e.type === "distribute" ? i = B8.Distribute : i = e, this._addView(t, i, n);
    }
    _addView(t, e, n) {
      this.views.set(t, t.element), this.gridview.addView(t, e, n);
    }
    removeView(t, e) {
      if (this.views.size === 1) throw new Error("Can't remove last view");
      const n = this.getViewLocation(t);
      let i;
      if (e?.type === "distribute") i = B8.Distribute;else if (e?.type === "auto") {
        const r = n[n.length - 1];
        i = B8.Auto(r === 0 ? 1 : r - 1);
      }
      this.gridview.removeView(n, i), this.views.delete(t);
    }
    moveView(t, e, n, i) {
      const r = this.getViewLocation(t),
        [s, o] = g8(r),
        a = this.getViewLocation(n),
        l = YSb(this.gridview.orientation, a, i),
        [c, u] = g8(l);
      dm(s, c) ? this.gridview.moveView(s, o, u) : (this.removeView(t, typeof e == "number" ? void 0 : e), this.addView(t, e, n, i));
    }
    moveViewTo(t, e) {
      const n = this.getViewLocation(t),
        [i, r] = g8(n),
        [s, o] = g8(e);
      if (dm(i, s)) this.gridview.moveView(i, r, o);else {
        const a = this.getViewSize(t),
          l = YUc(this.gridview.orientation, n),
          c = this.getViewCachedVisibleSize(t),
          u = typeof c > "u" ? l === 1 ? a.width : a.height : H3e.Invisible(c);
        this.removeView(t), this.addViewAt(t, u, e);
      }
    }
    swapViews(t, e) {
      const n = this.getViewLocation(t),
        i = this.getViewLocation(e);
      return this.gridview.swapViews(n, i);
    }
    resizeView(t, e) {
      const n = this.getViewLocation(t);
      return this.gridview.resizeView(n, e);
    }
    isViewExpanded(t) {
      const e = this.getViewLocation(t);
      return this.gridview.isViewExpanded(e);
    }
    isViewMaximized(t) {
      const e = this.getViewLocation(t);
      return this.gridview.isViewMaximized(e);
    }
    hasMaximizedView() {
      return this.gridview.hasMaximizedView();
    }
    getViewSize(t) {
      if (!t) return this.gridview.getViewSize();
      const e = this.getViewLocation(t);
      return this.gridview.getViewSize(e);
    }
    getViewCachedVisibleSize(t) {
      const e = this.getViewLocation(t);
      return this.gridview.getViewCachedVisibleSize(e);
    }
    maximizeView(t) {
      if (this.views.size < 2) throw new Error("At least two views are required to maximize a view");
      const e = this.getViewLocation(t);
      this.gridview.maximizeView(e);
    }
    exitMaximizedView() {
      this.gridview.exitMaximizedView();
    }
    expandView(t) {
      const e = this.getViewLocation(t);
      this.gridview.expandView(e);
    }
    distributeViewSizes() {
      this.gridview.distributeViewSizes();
    }
    isViewVisible(t) {
      const e = this.getViewLocation(t);
      return this.gridview.isViewVisible(e);
    }
    setViewVisible(t, e) {
      const n = this.getViewLocation(t);
      this.gridview.setViewVisible(n, e);
    }
    getViews() {
      return this.gridview.getView();
    }
    getNeighborViews(t, e, n = !1) {
      if (!this.didLayout) throw new Error("Can't call getNeighborViews before first layout");
      const i = this.getViewLocation(t),
        r = this.getViews(),
        s = VSb(r, i);
      let o = KSb(s.box, e);
      return n && (e === 0 && s.box.top === 0 ? o = {
        offset: r.box.top + r.box.height,
        range: o.range
      } : e === 3 && s.box.left + s.box.width === r.box.width ? o = {
        offset: 0,
        range: o.range
      } : e === 1 && s.box.top + s.box.height === r.box.height ? o = {
        offset: 0,
        range: o.range
      } : e === 2 && s.box.left === 0 && (o = {
        offset: r.box.left + r.box.width,
        range: o.range
      })), SWE(r, bWE(e), o).map(a => a.view);
    }
    getViewLocation(t) {
      const e = this.views.get(t);
      if (!e) throw new Error("View not found");
      return XSb(e);
    }
    onDidSashReset(t) {
      const e = r => {
        const s = this.gridview.getView(r);
        if (psn(s)) return !1;
        const o = YUc(this.orientation, r),
          a = o === 1 ? s.view.preferredWidth : s.view.preferredHeight;
        if (typeof a != "number") return !1;
        const l = o === 1 ? {
          width: Math.round(a)
        } : {
          height: Math.round(a)
        };
        return this.gridview.resizeView(r, l), !0;
      };
      if (e(t)) return;
      const [n, i] = g8(t);
      e([...n, i + 1]) || this.gridview.distributeViewSizes(n);
    }
  },
  QUc = class Zir extends wWE {
    constructor() {
      super(...arguments), this.initialLayoutContext = !0;
    }
    static serializeNode(e, n) {
      const i = n === 0 ? e.box.width : e.box.height;
      if (!psn(e)) {
        const s = {
          type: "leaf",
          data: e.view.toJSON(),
          size: i
        };
        return typeof e.cachedVisibleSize == "number" ? (s.size = e.cachedVisibleSize, s.visible = !1) : e.maximized && (s.maximized = !0), s;
      }
      const r = e.children.map(s => Zir.serializeNode(s, oQe(n)));
      return r.some(s => s.visible !== !1) ? {
        type: "branch",
        data: r,
        size: i
      } : {
        type: "branch",
        data: r,
        size: i,
        visible: !1
      };
    }
    static deserialize(e, n, i = {}) {
      if (typeof e.orientation != "number") throw new Error("Invalid JSON: 'orientation' property must be a number.");
      if (typeof e.width != "number") throw new Error("Invalid JSON: 'width' property must be a number.");
      if (typeof e.height != "number") throw new Error("Invalid JSON: 'height' property must be a number.");
      const r = Qzi.deserialize(e, n, i);
      return new Zir(r, i);
    }
    static from(e, n = {}) {
      return Zir.deserialize(tkb(e), {
        fromJSON: i => i
      }, n);
    }
    serialize() {
      return {
        root: Zir.serializeNode(this.getViews(), this.orientation),
        orientation: this.orientation,
        width: this.width,
        height: this.height
      };
    }
    layout(e, n, i = 0, r = 0) {
      super.layout(e, n, i, r), this.initialLayoutContext && (this.initialLayoutContext = !1, this.gridview.trySet2x2());
    }
  };
function QSb(t) {
  return !!t.groups;
}
function ZSb(t, e) {
  if (!e && t.groups && t.groups.length <= 1 && (t.groups = void 0), !QSb(t)) return;
  let n = 0,
    i = 0;
  for (const a of t.groups) ZSb(a, !1), a.size && (n += a.size, i++);
  const r = i > 0 ? n : 1,
    s = t.groups.length - i,
    o = r / s;
  for (const a of t.groups) a.size || (a.size = o);
}
function JSb(t) {
  return QSb(t) ? {
    type: "branch",
    data: t.groups.map(e => JSb(e)),
    size: t.size
  } : {
    type: "leaf",
    data: t.data,
    size: t.size
  };
}
function ekb(t, e) {
  if (t.type === "branch") {
    const n = t.data.map(i => ekb(i, oQe(e)));
    if (e === 0) {
      const i = t.size || (n.length === 0 ? void 0 : Math.max(...n.map(s => s.width || 0))),
        r = n.length === 0 ? void 0 : n.reduce((s, o) => s + (o.height || 0), 0);
      return {
        width: i,
        height: r
      };
    } else {
      const i = n.length === 0 ? void 0 : n.reduce((s, o) => s + (o.width || 0), 0),
        r = t.size || (n.length === 0 ? void 0 : Math.max(...n.map(s => s.height || 0)));
      return {
        width: i,
        height: r
      };
    }
  } else {
    const n = e === 0 ? t.size : void 0,
      i = e === 0 ? void 0 : t.size;
    return {
      width: n,
      height: i
    };
  }
}
function tkb(t) {
  ZSb(t, !0);
  const e = JSb(t),
    {
      width: n,
      height: i
    } = ekb(e, t.orientation);
  return {
    root: e,
    orientation: t.orientation,
    width: n || 1,
    height: i || 1
  };
}
Oa(), $o(), r7(), qn(), Ns();
var OKs = class extends ln {
  constructor(t, e) {
    super(t), this.direction = e;
  }
  run(t) {
    const e = t.get(Td),
      n = t.get(wa),
      i = t.get(jO),
      r = e.hasFocus("workbench.parts.editor"),
      s = e.hasFocus("workbench.parts.panel"),
      o = e.hasFocus("workbench.parts.sidebar"),
      a = e.hasFocus("workbench.parts.auxiliarybar");
    let l;
    if (r) {
      if (this.navigateAcrossEditorGroup(this.toGroupDirection(this.direction), n)) return;
      l = e.getVisibleNeighborPart("workbench.parts.editor", this.direction);
    }
    s && (l = e.getVisibleNeighborPart("workbench.parts.panel", this.direction)), o && (l = e.getVisibleNeighborPart("workbench.parts.sidebar", this.direction)), a && (l = l = e.getVisibleNeighborPart("workbench.parts.auxiliarybar", this.direction)), l === "workbench.parts.editor" ? this.navigateBackToEditorGroup(this.toGroupDirection(this.direction), n) || this.navigateToEditorGroup(this.direction === u3.Right ? 0 : 1, n) : l === "workbench.parts.sidebar" ? this.navigateToSidebar(e, i) : l === "workbench.parts.panel" ? this.navigateToPanel(e, i) : l === "workbench.parts.auxiliarybar" && this.navigateToAuxiliaryBar(e, i);
  }
  async navigateToPanel(t, e) {
    if (!t.isVisible("workbench.parts.panel")) return !1;
    const n = e.getActivePaneComposite(1);
    if (!n) return !1;
    const i = n.getId(),
      r = await e.openPaneComposite(i, 1, !0);
    return r || !1;
  }
  async navigateToSidebar(t, e) {
    if (!t.isVisible("workbench.parts.sidebar")) return !1;
    const n = e.getActivePaneComposite(0);
    if (!n) return !1;
    const i = n.getId();
    return !!(await e.openPaneComposite(i, 0, !0));
  }
  async navigateToAuxiliaryBar(t, e) {
    if (!t.isVisible("workbench.parts.auxiliarybar")) return !1;
    const n = e.getActivePaneComposite(2);
    if (!n) return !1;
    const i = n.getId(),
      r = await e.openPaneComposite(i, 2, !0);
    return r || !1;
  }
  navigateAcrossEditorGroup(t, e) {
    return this.doNavigateToEditorGroup({
      direction: t
    }, e);
  }
  navigateToEditorGroup(t, e) {
    return this.doNavigateToEditorGroup({
      location: t
    }, e);
  }
  navigateBackToEditorGroup(t, e) {
    if (!e.activeGroup) return !1;
    const n = this.toOppositeDirection(t);
    return e.findGroup({
      direction: n
    }, e.activeGroup) ? !1 : (e.activeGroup.focus(), !0);
  }
  toGroupDirection(t) {
    switch (t) {
      case u3.Down:
        return 1;
      case u3.Left:
        return 2;
      case u3.Right:
        return 3;
      case u3.Up:
        return 0;
    }
  }
  toOppositeDirection(t) {
    switch (t) {
      case 0:
        return 1;
      case 3:
        return 2;
      case 2:
        return 3;
      case 1:
        return 0;
    }
  }
  doNavigateToEditorGroup(t, e) {
    const n = e.findGroup(t, e.activeGroup);
    return n ? (n.focus(), !0) : !1;
  }
};
Ht(class extends OKs {
  constructor() {
    super({
      id: "workbench.action.navigateLeft",
      title: xt(3171, "Navigate to the View on the Left"),
      category: Zi.View,
      f1: !0
    }, u3.Left);
  }
}), Ht(class extends OKs {
  constructor() {
    super({
      id: "workbench.action.navigateRight",
      title: xt(3172, "Navigate to the View on the Right"),
      category: Zi.View,
      f1: !0
    }, u3.Right);
  }
}), Ht(class extends OKs {
  constructor() {
    super({
      id: "workbench.action.navigateUp",
      title: xt(3173, "Navigate to the View Above"),
      category: Zi.View,
      f1: !0
    }, u3.Up);
  }
}), Ht(class extends OKs {
  constructor() {
    super({
      id: "workbench.action.navigateDown",
      title: xt(3174, "Navigate to the View Below"),
      category: Zi.View,
      f1: !0
    }, u3.Down);
  }
});
var nkb = class extends ln {
  constructor(t, e) {
    super(t), this.focusNext = e;
  }
  run(t) {
    const e = t.get(Td),
      n = t.get(mr);
    this.focusNextOrPreviousPart(e, n, this.focusNext);
  }
  findVisibleNeighbour(t, e, n) {
    const i = al(),
      r = Mse(i);
    let s;
    if (r) switch (e) {
      case "workbench.parts.editor":
        s = "workbench.parts.statusbar";
        break;
      default:
        s = "workbench.parts.editor";
    } else switch (e) {
      case "workbench.parts.editor":
        s = n ? "workbench.parts.panel" : "workbench.parts.sidebar";
        break;
      case "workbench.parts.panel":
        s = n ? "workbench.parts.auxiliarybar" : "workbench.parts.editor";
        break;
      case "workbench.parts.auxiliarybar":
        s = n ? "workbench.parts.statusbar" : "workbench.parts.panel";
        break;
      case "workbench.parts.statusbar":
        t.activityBarDirection === "vertical" ? s = n ? "workbench.parts.activitybar" : "workbench.parts.auxiliarybar" : s = n ? "workbench.parts.sidebar" : "workbench.parts.panel";
        break;
      case "workbench.parts.activitybar":
        s = n ? "workbench.parts.sidebar" : "workbench.parts.statusbar";
        break;
      case "workbench.parts.sidebar":
        t.activityBarDirection === "vertical" ? s = n ? "workbench.parts.editor" : "workbench.parts.activitybar" : s = "workbench.parts.editor";
        break;
      default:
        s = "workbench.parts.editor";
    }
    return t.isVisible(s, i) || s === "workbench.parts.editor" ? s : this.findVisibleNeighbour(t, s, n);
  }
  focusNextOrPreviousPart(t, e, n) {
    let i;
    e.activeEditorPane?.hasFocus() || t.hasFocus("workbench.parts.editor") ? i = "workbench.parts.editor" : t.hasFocus("workbench.parts.activitybar") ? i = "workbench.parts.activitybar" : t.hasFocus("workbench.parts.statusbar") ? i = "workbench.parts.statusbar" : t.hasFocus("workbench.parts.sidebar") ? i = "workbench.parts.sidebar" : t.hasFocus("workbench.parts.auxiliarybar") ? i = "workbench.parts.auxiliarybar" : t.hasFocus("workbench.parts.panel") && (i = "workbench.parts.panel"), t.focusPart(i ? this.findVisibleNeighbour(t, i, n) : "workbench.parts.editor", al());
  }
};
Ht(class extends nkb {
  constructor() {
    super({
      id: "workbench.action.focusNextPart",
      title: xt(3175, "Focus Next Part"),
      category: Zi.View,
      f1: !0,
      keybinding: {
        primary: Xe.F6,
        weight: 200
      }
    }, !0);
  }
}), Ht(class extends nkb {
  constructor() {
    super({
      id: "workbench.action.focusPreviousPart",
      title: xt(3176, "Focus Previous Part"),
      category: Zi.View,
      f1: !0,
      keybinding: {
        primary: dt.Shift | Xe.F6,
        weight: 200
      }
    }, !1);
  }
}), E(), Lt(), _d(), ss(), Oa(), ug(), A_(), Wm(), NT(), Gu(), wr(), Xf(), nu(), Ep(), Vp(), HD(), NB(), fs(), jx(), Ri(), Vi(), _Kt(), bd(), hu(), vs(), na(), ds(), ur(), E();
function ikb(t) {
  return t && t.hasOwnProperty("folderUri");
}
function CWE(t) {
  return t && t.hasOwnProperty("workspace");
}
qn(), mI(), mp(), ao();