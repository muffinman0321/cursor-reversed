var QGn = class xJm {
    constructor(t = {}) {
      this.onDidSashResetRelay = new v6(), this._onDidScroll = new v6(), this._onDidChange = new v6(), this._boundarySashes = {}, this.disposable2x2 = new on(), this.onDidSashReset = this.onDidSashResetRelay.event, this.onDidScroll = this._onDidScroll.event, this.onDidChange = this._onDidChange.event, this.maximizedNode = void 0, this._onDidChangeViewMaximized = new be(), this.onDidChangeViewMaximized = this._onDidChangeViewMaximized.event, this.element = ze(".monaco-grid-view"), this.styles = t.styles || hDy, this.proportionalLayout = typeof t.proportionalLayout < "u" ? !!t.proportionalLayout : !0, this.layoutController = new pDy(!1), this.root = new W4(0, this.layoutController, this.styles, this.proportionalLayout);
    }
    get root() {
      return this._root;
    }
    set root(t) {
      const n = this._root;
      n && (n.element.remove(), n.dispose()), this._root = t, this.element.appendChild(t.element), this.onDidSashResetRelay.input = t.onDidSashReset, this._onDidChange.input = It.map(t.onDidChange, () => {}), this._onDidScroll.input = t.onDidScroll;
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
    set orientation(t) {
      if (this._root.orientation === t) return;
      const {
        size: n,
        orthogonalSize: i,
        absoluteOffset: r,
        absoluteOrthogonalOffset: s
      } = this._root;
      this.root = oVp(this._root, i, n), this.root.layout(n, 0, {
        orthogonalSize: i,
        absoluteOffset: s,
        absoluteOrthogonalOffset: r,
        absoluteSize: n,
        absoluteOrthogonalSize: i
      }), this.boundarySashes = this.boundarySashes;
    }
    set boundarySashes(t) {
      this._boundarySashes = t, this.root.boundarySashes = gDy(t, this.orientation);
    }
    set edgeSnapping(t) {
      this.root.edgeSnapping = t;
    }
    style(t) {
      this.styles = t, this.root.style(t);
    }
    layout(t, n, i = 0, r = 0) {
      this.layoutController.isLayoutEnabled = !0;
      const [s, o, a, c] = this.root.orientation === 1 ? [n, t, i, r] : [t, n, r, i];
      this.root.layout(s, 0, {
        orthogonalSize: o,
        absoluteOffset: a,
        absoluteOrthogonalOffset: c,
        absoluteSize: s,
        absoluteOrthogonalSize: o
      });
    }
    addView(t, n, i) {
      this.hasMaximizedView() && this.exitMaximizedView(), this.disposable2x2.clear();
      const [r, s] = D3(i),
        [o, a] = this.getNode(r);
      if (a instanceof W4) {
        const c = new G4(t, SOe(a.orientation), this.layoutController, a.orthogonalSize);
        try {
          a.addChild(c, n, s);
        } catch (l) {
          throw c.dispose(), l;
        }
      } else {
        const [, c] = D3(o),
          [, l] = D3(r);
        let u = 0;
        const h = c.getChildCachedVisibleSize(l);
        typeof h == "number" && (u = _R.Invisible(h)), c.removeChild(l).dispose();
        const g = new W4(a.orientation, a.layoutController, this.styles, this.proportionalLayout, a.size, a.orthogonalSize, c.edgeSnapping);
        c.addChild(g, a.size, l);
        const f = new G4(a.view, c.orientation, this.layoutController, a.size);
        g.addChild(f, u, 0), typeof n != "number" && n.type === "split" && (n = _R.Split(0));
        const v = new G4(t, c.orientation, this.layoutController, a.size);
        g.addChild(v, n, s);
      }
      this.trySet2x2();
    }
    removeView(t, n) {
      this.hasMaximizedView() && this.exitMaximizedView(), this.disposable2x2.clear();
      const [i, r] = D3(t),
        [s, o] = this.getNode(i);
      if (!(o instanceof W4)) throw new Error("Invalid location");
      const a = o.children[r];
      if (!(a instanceof G4)) throw new Error("Invalid location");
      if (o.removeChild(r, n), a.dispose(), o.children.length === 0) throw new Error("Invalid grid state");
      if (o.children.length > 1) return this.trySet2x2(), a.view;
      if (s.length === 0) {
        const g = o.children[0];
        return g instanceof G4 || (o.removeChild(0), o.dispose(), this.root = g, this.boundarySashes = this.boundarySashes, this.trySet2x2()), a.view;
      }
      const [, c] = D3(s),
        [, l] = D3(i),
        u = o.isChildVisible(0),
        h = o.removeChild(0),
        p = c.children.map((g, f) => c.getChildSize(f));
      if (c.removeChild(l, n), o.dispose(), h instanceof W4) {
        p.splice(l, 1, ...h.children.map(f => f.size));
        const g = h.removeAllChildren();
        for (let f = 0; f < g.length; f++) c.addChild(g[f], g[f].size, l + f);
      } else {
        const g = new G4(h.view, SOe(h.orientation), this.layoutController, h.size),
          f = u ? h.orthogonalSize : _R.Invisible(h.orthogonalSize);
        c.addChild(g, f, l);
      }
      h.dispose();
      for (let g = 0; g < p.length; g++) c.resizeChild(g, p[g]);
      return this.trySet2x2(), a.view;
    }
    moveView(t, n, i) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [, r] = this.getNode(t);
      if (!(r instanceof W4)) throw new Error("Invalid location");
      r.moveChild(n, i), this.trySet2x2();
    }
    swapViews(t, n) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [i, r] = D3(t),
        [, s] = this.getNode(i);
      if (!(s instanceof W4)) throw new Error("Invalid from location");
      const o = s.getChildSize(r),
        a = s.children[r];
      if (!(a instanceof G4)) throw new Error("Invalid from location");
      const [c, l] = D3(n),
        [, u] = this.getNode(c);
      if (!(u instanceof W4)) throw new Error("Invalid to location");
      const h = u.getChildSize(l),
        p = u.children[l];
      if (!(p instanceof G4)) throw new Error("Invalid to location");
      s === u ? s.swapChildren(r, l) : (s.removeChild(r), u.removeChild(l), s.addChild(p, o, r), u.addChild(a, h, l)), this.trySet2x2();
    }
    resizeView(t, n) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [i, r] = D3(t),
        [s, o] = this.getNode(i);
      if (!(o instanceof W4)) throw new Error("Invalid location");
      if (!n.width && !n.height) return;
      const [a, c] = o.orientation === 1 ? [n.width, n.height] : [n.height, n.width];
      if (typeof c == "number" && s.length > 0) {
        const [, l] = D3(s),
          [, u] = D3(i);
        l.resizeChild(u, c);
      }
      typeof a == "number" && o.resizeChild(r, a), this.trySet2x2();
    }
    getViewSize(t) {
      if (!t) return {
        width: this.root.width,
        height: this.root.height
      };
      const [, n] = this.getNode(t);
      return {
        width: n.width,
        height: n.height
      };
    }
    getViewCachedVisibleSize(t) {
      const [n, i] = D3(t),
        [, r] = this.getNode(n);
      if (!(r instanceof W4)) throw new Error("Invalid location");
      return r.getChildCachedVisibleSize(i);
    }
    expandView(t) {
      this.hasMaximizedView() && this.exitMaximizedView();
      const [n, i] = this.getNode(t);
      if (!(i instanceof G4)) throw new Error("Invalid location");
      for (let r = 0; r < n.length; r++) n[r].resizeChild(t[r], Number.POSITIVE_INFINITY);
    }
    isViewExpanded(t) {
      if (this.hasMaximizedView()) return !1;
      const [n, i] = this.getNode(t);
      if (!(i instanceof G4)) throw new Error("Invalid location");
      for (let r = 0; r < n.length; r++) if (!n[r].isChildExpanded(t[r])) return !1;
      return !0;
    }
    maximizeView(t) {
      const [, n] = this.getNode(t);
      if (!(n instanceof G4)) throw new Error("Location is not a LeafNode");
      if (this.maximizedNode === n) return;
      this.hasMaximizedView() && this.exitMaximizedView();
      function i(r, s) {
        for (let o = 0; o < r.children.length; o++) {
          const a = r.children[o];
          a instanceof G4 ? a !== s && r.setChildVisible(o, !1) : i(a, s);
        }
      }
      i(this.root, n), this.maximizedNode = n, this._onDidChangeViewMaximized.fire(!0);
    }
    exitMaximizedView() {
      if (!this.maximizedNode) return;
      this.maximizedNode = void 0;
      function t(n) {
        for (let i = n.children.length - 1; i >= 0; i--) {
          const r = n.children[i];
          r instanceof G4 ? n.setChildVisible(i, !0) : t(r);
        }
      }
      t(this.root), this._onDidChangeViewMaximized.fire(!1);
    }
    hasMaximizedView() {
      return this.maximizedNode !== void 0;
    }
    isViewMaximized(t) {
      const [, n] = this.getNode(t);
      if (!(n instanceof G4)) throw new Error("Location is not a LeafNode");
      return n === this.maximizedNode;
    }
    distributeViewSizes(t) {
      if (this.hasMaximizedView() && this.exitMaximizedView(), !t) {
        this.root.distributeViewSizes(!0);
        return;
      }
      const [, n] = this.getNode(t);
      if (!(n instanceof W4)) throw new Error("Invalid location");
      n.distributeViewSizes(), this.trySet2x2();
    }
    isViewVisible(t) {
      const [n, i] = D3(t),
        [, r] = this.getNode(n);
      if (!(r instanceof W4)) throw new Error("Invalid from location");
      return r.isChildVisible(i);
    }
    setViewVisible(t, n) {
      if (this.hasMaximizedView()) {
        this.exitMaximizedView();
        return;
      }
      const [i, r] = D3(t),
        [, s] = this.getNode(i);
      if (!(s instanceof W4)) throw new Error("Invalid from location");
      s.setChildVisible(r, n);
    }
    getView(t) {
      const n = t ? this.getNode(t)[1] : this._root;
      return this._getViews(n, this.orientation);
    }
    static deserialize(t, n, i = {}) {
      if (typeof t.orientation != "number") throw new Error("Invalid JSON: 'orientation' property must be a number.");
      if (typeof t.width != "number") throw new Error("Invalid JSON: 'width' property must be a number.");
      if (typeof t.height != "number") throw new Error("Invalid JSON: 'height' property must be a number.");
      if (t.root?.type !== "branch") throw new Error("Invalid JSON: 'root' property must have 'type' value of branch.");
      const r = t.orientation,
        s = t.height,
        o = new xJm(i);
      return o._deserialize(t.root, r, n, s), o;
    }
    _deserialize(t, n, i, r) {
      this.root = this._deserializeNode(t, n, i, r);
    }
    _deserializeNode(t, n, i, r) {
      let s;
      if (t.type === "branch") {
        const a = t.data.map(c => ({
          node: this._deserializeNode(c, SOe(n), i, t.size),
          visible: c.visible
        }));
        s = new W4(n, this.layoutController, this.styles, this.proportionalLayout, t.size, r, void 0, a);
      } else s = new G4(i.fromJSON(t.data), n, this.layoutController, r, t.size), t.maximized && !this.maximizedNode && (this.maximizedNode = s, this._onDidChangeViewMaximized.fire(!0));
      return s;
    }
    _getViews(t, n, i) {
      const r = {
        top: t.top,
        left: t.left,
        width: t.width,
        height: t.height
      };
      if (t instanceof G4) return {
        view: t.view,
        box: r,
        cachedVisibleSize: i,
        maximized: this.maximizedNode === t
      };
      const s = [];
      for (let o = 0; o < t.children.length; o++) {
        const a = t.children[o],
          c = t.getChildCachedVisibleSize(o);
        s.push(this._getViews(a, SOe(n), c));
      }
      return {
        children: s,
        box: r
      };
    }
    getNode(t, n = this.root, i = []) {
      if (t.length === 0) return [i, n];
      if (!(n instanceof W4)) throw new Error("Invalid location");
      const [r, ...s] = t;
      if (r < 0 || r >= n.children.length) throw new Error("Invalid location");
      const o = n.children[r];
      return i.push(n), this.getNode(s, o, i);
    }
    trySet2x2() {
      if (this.disposable2x2.clear(), this.root.children.length !== 2) return;
      const [t, n] = this.root.children;
      !(t instanceof W4) || !(n instanceof W4) || (this.disposable2x2.value = t.trySet2x2(n));
    }
    getViewMap(t, n) {
      n || (n = this.root), n instanceof W4 ? n.children.forEach(i => this.getViewMap(t, i)) : t.set(n.view, n.element);
    }
    dispose() {
      this.onDidSashResetRelay.dispose(), this.disposable2x2.dispose(), this.root.dispose(), this.element.remove();
    }
  },
  WA = (e => (e[e.Up = 0] = "Up", e[e.Down = 1] = "Down", e[e.Left = 2] = "Left", e[e.Right = 3] = "Right", e))(WA || {});
function vDy(e) {
  switch (e) {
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
function Vxt(e) {
  return !!e.children;
}
function aVp(e, t) {
  if (t.length === 0) return e;
  if (!Vxt(e)) throw new Error("Invalid location");
  const [n, ...i] = t;
  return aVp(e.children[n], i);
}
function _Dy(e, t) {
  return !(e.start >= t.end || t.start >= e.end);
}
function cVp(e, t) {
  const n = jna(t),
    i = t === 0 ? e.top : t === 3 ? e.left + e.width : t === 1 ? e.top + e.height : e.left,
    r = {
      start: n === 1 ? e.top : e.left,
      end: n === 1 ? e.top + e.height : e.left + e.width
    };
  return {
    offset: i,
    range: r
  };
}
function bDy(e, t, n) {
  const i = [];
  function r(s, o, a) {
    if (Vxt(s)) for (const c of s.children) r(c, o, a);else {
      const {
        offset: c,
        range: l
      } = cVp(s.box, o);
      c === a.offset && _Dy(l, a.range) && i.push(s);
    }
  }
  return r(e, t, n), i;
}
function Gna(e, t) {
  return t.length % 2 === 0 ? SOe(e) : e;
}
function jna(e) {
  return e === 0 || e === 1 ? 0 : 1;
}
function lVp(e, t, n) {
  const i = Gna(e, t),
    r = jna(n);
  if (i === r) {
    let [s, o] = D3(t);
    return (n === 3 || n === 1) && (o += 1), [...s, o];
  } else {
    const s = n === 3 || n === 1 ? 1 : 0;
    return [...t, s];
  }
}
function yDy(e) {
  const t = e.parentElement;
  if (!t) throw new Error("Invalid grid element");
  let n = t.firstElementChild,
    i = 0;
  for (; n !== e && n !== t.lastElementChild && n;) n = n.nextElementSibling, i++;
  return i;
}
function uVp(e) {
  const t = e.parentElement;
  if (!t) throw new Error("Invalid grid element");
  if (/\bmonaco-grid-view\b/.test(t.className)) return [];
  const n = yDy(t),
    i = t.parentElement.parentElement.parentElement.parentElement;
  return [...uVp(i), n];
}
var bSe;
(e => {
  e.Distribute = {
    type: "distribute"
  }, e.Split = {
    type: "split"
  }, e.Auto = {
    type: "auto"
  };
  function t(n) {
    return {
      type: "invisible",
      cachedVisibleSize: n
    };
  }
  e.Invisible = t;
})(bSe || (bSe = {}));
var SDy = class extends Ee {
    constructor(e, t = {}) {
      super(), this.views = new Map(), this.didLayout = !1, e instanceof QGn ? (this.gridview = e, this.gridview.getViewMap(this.views)) : this.gridview = new QGn(t), this._register(this.gridview), this._register(this.gridview.onDidSashReset(this.onDidSashReset, this)), e instanceof QGn || this._addView(e, 0, [0]), this.onDidChange = this.gridview.onDidChange, this.onDidScroll = this.gridview.onDidScroll, this.onDidChangeViewMaximized = this.gridview.onDidChangeViewMaximized;
    }
    get orientation() {
      return this.gridview.orientation;
    }
    set orientation(e) {
      this.gridview.orientation = e;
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
    set boundarySashes(e) {
      this.gridview.boundarySashes = e;
    }
    set edgeSnapping(e) {
      this.gridview.edgeSnapping = e;
    }
    get element() {
      return this.gridview.element;
    }
    style(e) {
      this.gridview.style(e);
    }
    layout(e, t, n = 0, i = 0) {
      this.gridview.layout(e, t, n, i), this.didLayout = !0;
    }
    addView(e, t, n, i) {
      if (this.views.has(e)) throw new Error("Can't add same view twice");
      const r = jna(i);
      this.views.size === 1 && this.orientation !== r && (this.orientation = r);
      const s = this.getViewLocation(n),
        o = lVp(this.gridview.orientation, s, i);
      let a;
      if (typeof t == "number") a = t;else if (t.type === "split") {
        const [, c] = D3(s);
        a = _R.Split(c);
      } else if (t.type === "distribute") a = _R.Distribute;else if (t.type === "auto") {
        const [, c] = D3(s);
        a = _R.Auto(c);
      } else a = t;
      this._addView(e, a, o);
    }
    addViewAt(e, t, n) {
      if (this.views.has(e)) throw new Error("Can't add same view twice");
      let i;
      typeof t == "number" ? i = t : t.type === "distribute" ? i = _R.Distribute : i = t, this._addView(e, i, n);
    }
    _addView(e, t, n) {
      this.views.set(e, e.element), this.gridview.addView(e, t, n);
    }
    removeView(e, t) {
      if (this.views.size === 1) throw new Error("Can't remove last view");
      const n = this.getViewLocation(e);
      let i;
      if (t?.type === "distribute") i = _R.Distribute;else if (t?.type === "auto") {
        const r = n[n.length - 1];
        i = _R.Auto(r === 0 ? 1 : r - 1);
      }
      this.gridview.removeView(n, i), this.views.delete(e);
    }
    moveView(e, t, n, i) {
      const r = this.getViewLocation(e),
        [s, o] = D3(r),
        a = this.getViewLocation(n),
        c = lVp(this.gridview.orientation, a, i),
        [l, u] = D3(c);
      nh(s, l) ? this.gridview.moveView(s, o, u) : (this.removeView(e, typeof t == "number" ? void 0 : t), this.addView(e, t, n, i));
    }
    moveViewTo(e, t) {
      const n = this.getViewLocation(e),
        [i, r] = D3(n),
        [s, o] = D3(t);
      if (nh(i, s)) this.gridview.moveView(i, r, o);else {
        const a = this.getViewSize(e),
          c = Gna(this.gridview.orientation, n),
          l = this.getViewCachedVisibleSize(e),
          u = typeof l > "u" ? c === 1 ? a.width : a.height : bSe.Invisible(l);
        this.removeView(e), this.addViewAt(e, u, t);
      }
    }
    swapViews(e, t) {
      const n = this.getViewLocation(e),
        i = this.getViewLocation(t);
      return this.gridview.swapViews(n, i);
    }
    resizeView(e, t) {
      const n = this.getViewLocation(e);
      return this.gridview.resizeView(n, t);
    }
    isViewExpanded(e) {
      const t = this.getViewLocation(e);
      return this.gridview.isViewExpanded(t);
    }
    isViewMaximized(e) {
      const t = this.getViewLocation(e);
      return this.gridview.isViewMaximized(t);
    }
    hasMaximizedView() {
      return this.gridview.hasMaximizedView();
    }
    getViewSize(e) {
      if (!e) return this.gridview.getViewSize();
      const t = this.getViewLocation(e);
      return this.gridview.getViewSize(t);
    }
    getViewCachedVisibleSize(e) {
      const t = this.getViewLocation(e);
      return this.gridview.getViewCachedVisibleSize(t);
    }
    maximizeView(e) {
      if (this.views.size < 2) throw new Error("At least two views are required to maximize a view");
      const t = this.getViewLocation(e);
      this.gridview.maximizeView(t);
    }
    exitMaximizedView() {
      this.gridview.exitMaximizedView();
    }
    expandView(e) {
      const t = this.getViewLocation(e);
      this.gridview.expandView(t);
    }
    distributeViewSizes() {
      this.gridview.distributeViewSizes();
    }
    isViewVisible(e) {
      const t = this.getViewLocation(e);
      return this.gridview.isViewVisible(t);
    }
    setViewVisible(e, t) {
      const n = this.getViewLocation(e);
      this.gridview.setViewVisible(n, t);
    }
    getViews() {
      return this.gridview.getView();
    }
    getNeighborViews(e, t, n = !1) {
      if (!this.didLayout) throw new Error("Can't call getNeighborViews before first layout");
      const i = this.getViewLocation(e),
        r = this.getViews(),
        s = aVp(r, i);
      let o = cVp(s.box, t);
      return n && (t === 0 && s.box.top === 0 ? o = {
        offset: r.box.top + r.box.height,
        range: o.range
      } : t === 3 && s.box.left + s.box.width === r.box.width ? o = {
        offset: 0,
        range: o.range
      } : t === 1 && s.box.top + s.box.height === r.box.height ? o = {
        offset: 0,
        range: o.range
      } : t === 2 && s.box.left === 0 && (o = {
        offset: r.box.left + r.box.width,
        range: o.range
      })), bDy(r, vDy(t), o).map(a => a.view);
    }
    getViewLocation(e) {
      const t = this.views.get(e);
      if (!t) throw new Error("View not found");
      return uVp(t);
    }
    onDidSashReset(e) {
      const t = r => {
        const s = this.gridview.getView(r);
        if (Vxt(s)) return !1;
        const o = Gna(this.orientation, r),
          a = o === 1 ? s.view.preferredWidth : s.view.preferredHeight;
        if (typeof a != "number") return !1;
        const c = o === 1 ? {
          width: Math.round(a)
        } : {
          height: Math.round(a)
        };
        return this.gridview.resizeView(r, c), !0;
      };
      if (t(e)) return;
      const [n, i] = D3(e);
      t([...n, i + 1]) || this.gridview.distributeViewSizes(n);
    }
  },
  Vna = class Rri extends SDy {
    constructor() {
      super(...arguments), this.initialLayoutContext = !0;
    }
    static serializeNode(t, n) {
      const i = n === 0 ? t.box.width : t.box.height;
      if (!Vxt(t)) {
        const s = {
          type: "leaf",
          data: t.view.toJSON(),
          size: i
        };
        return typeof t.cachedVisibleSize == "number" ? (s.size = t.cachedVisibleSize, s.visible = !1) : t.maximized && (s.maximized = !0), s;
      }
      const r = t.children.map(s => Rri.serializeNode(s, SOe(n)));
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
    static deserialize(t, n, i = {}) {
      if (typeof t.orientation != "number") throw new Error("Invalid JSON: 'orientation' property must be a number.");
      if (typeof t.width != "number") throw new Error("Invalid JSON: 'width' property must be a number.");
      if (typeof t.height != "number") throw new Error("Invalid JSON: 'height' property must be a number.");
      const r = QGn.deserialize(t, n, i);
      return new Rri(r, i);
    }
    static from(t, n = {}) {
      return Rri.deserialize(gVp(t), {
        fromJSON: i => i
      }, n);
    }
    serialize() {
      return {
        root: Rri.serializeNode(this.getViews(), this.orientation),
        orientation: this.orientation,
        width: this.width,
        height: this.height
      };
    }
    layout(t, n, i = 0, r = 0) {
      super.layout(t, n, i, r), this.initialLayoutContext && (this.initialLayoutContext = !1, this.gridview.trySet2x2());
    }
  };
function dVp(e) {
  return !!e.groups;
}
function hVp(e, t) {
  if (!t && e.groups && e.groups.length <= 1 && (e.groups = void 0), !dVp(e)) return;
  let n = 0,
    i = 0;
  for (const a of e.groups) hVp(a, !1), a.size && (n += a.size, i++);
  const r = i > 0 ? n : 1,
    s = e.groups.length - i,
    o = r / s;
  for (const a of e.groups) a.size || (a.size = o);
}
function pVp(e) {
  return dVp(e) ? {
    type: "branch",
    data: e.groups.map(t => pVp(t)),
    size: e.size
  } : {
    type: "leaf",
    data: e.data,
    size: e.size
  };
}
function mVp(e, t) {
  if (e.type === "branch") {
    const n = e.data.map(i => mVp(i, SOe(t)));
    if (t === 0) {
      const i = e.size || (n.length === 0 ? void 0 : Math.max(...n.map(s => s.width || 0))),
        r = n.length === 0 ? void 0 : n.reduce((s, o) => s + (o.height || 0), 0);
      return {
        width: i,
        height: r
      };
    } else {
      const i = n.length === 0 ? void 0 : n.reduce((s, o) => s + (o.width || 0), 0),
        r = e.size || (n.length === 0 ? void 0 : Math.max(...n.map(s => s.height || 0)));
      return {
        width: i,
        height: r
      };
    }
  } else {
    const n = t === 0 ? e.size : void 0,
      i = t === 0 ? void 0 : e.size;
    return {
      width: n,
      height: i
    };
  }
}
function gVp(e) {
  hVp(e, !0);
  const t = pVp(e),
    {
      width: n,
      height: i
    } = mVp(t, e.orientation);
  return {
    root: t,
    orientation: e.orientation,
    width: n || 1,
    height: i || 1
  };
}
Hr(), $i(), Gx(), Jt(), ro();
var Dyr = class extends vt {
  constructor(e, t) {
    super(e), this.direction = t;
  }
  run(e) {
    const t = e.get(Vc),
      n = e.get(ys),
      i = e.get(UC),
      r = t.hasFocus("workbench.parts.editor"),
      s = t.hasFocus("workbench.parts.panel"),
      o = t.hasFocus("workbench.parts.sidebar"),
      a = t.hasFocus("workbench.parts.auxiliarybar");
    let c;
    if (r) {
      if (this.navigateAcrossEditorGroup(this.toGroupDirection(this.direction), n)) return;
      c = t.getVisibleNeighborPart("workbench.parts.editor", this.direction);
    }
    s && (c = t.getVisibleNeighborPart("workbench.parts.panel", this.direction)), o && (c = t.getVisibleNeighborPart("workbench.parts.sidebar", this.direction)), a && (c = c = t.getVisibleNeighborPart("workbench.parts.auxiliarybar", this.direction)), c === "workbench.parts.editor" ? this.navigateBackToEditorGroup(this.toGroupDirection(this.direction), n) || this.navigateToEditorGroup(this.direction === WA.Right ? 0 : 1, n) : c === "workbench.parts.sidebar" ? this.navigateToSidebar(t, i) : c === "workbench.parts.panel" ? this.navigateToPanel(t, i) : c === "workbench.parts.auxiliarybar" && this.navigateToAuxiliaryBar(t, i);
  }
  async navigateToPanel(e, t) {
    if (!e.isVisible("workbench.parts.panel")) return !1;
    const n = t.getActivePaneComposite(1);
    if (!n) return !1;
    const i = n.getId(),
      r = await t.openPaneComposite(i, 1, !0);
    return r || !1;
  }
  async navigateToSidebar(e, t) {
    if (!e.isVisible("workbench.parts.sidebar")) return !1;
    const n = t.getActivePaneComposite(0);
    if (!n) return !1;
    const i = n.getId();
    return !!(await t.openPaneComposite(i, 0, !0));
  }
  async navigateToAuxiliaryBar(e, t) {
    if (!e.isVisible("workbench.parts.auxiliarybar")) return !1;
    const n = t.getActivePaneComposite(2);
    if (!n) return !1;
    const i = n.getId(),
      r = await t.openPaneComposite(i, 2, !0);
    return r || !1;
  }
  navigateAcrossEditorGroup(e, t) {
    return this.doNavigateToEditorGroup({
      direction: e
    }, t);
  }
  navigateToEditorGroup(e, t) {
    return this.doNavigateToEditorGroup({
      location: e
    }, t);
  }
  navigateBackToEditorGroup(e, t) {
    if (!t.activeGroup) return !1;
    const n = this.toOppositeDirection(e);
    return t.findGroup({
      direction: n
    }, t.activeGroup) ? !1 : (t.activeGroup.focus(), !0);
  }
  toGroupDirection(e) {
    switch (e) {
      case WA.Down:
        return 1;
      case WA.Left:
        return 2;
      case WA.Right:
        return 3;
      case WA.Up:
        return 0;
    }
  }
  toOppositeDirection(e) {
    switch (e) {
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
  doNavigateToEditorGroup(e, t) {
    const n = t.findGroup(e, t.activeGroup);
    return n ? (n.focus(), !0) : !1;
  }
};
Ye(class extends Dyr {
  constructor() {
    super({
      id: "workbench.action.navigateLeft",
      title: De(3171, "Navigate to the View on the Left"),
      category: Kn.View,
      f1: !0
    }, WA.Left);
  }
}), Ye(class extends Dyr {
  constructor() {
    super({
      id: "workbench.action.navigateRight",
      title: De(3172, "Navigate to the View on the Right"),
      category: Kn.View,
      f1: !0
    }, WA.Right);
  }
}), Ye(class extends Dyr {
  constructor() {
    super({
      id: "workbench.action.navigateUp",
      title: De(3173, "Navigate to the View Above"),
      category: Kn.View,
      f1: !0
    }, WA.Up);
  }
}), Ye(class extends Dyr {
  constructor() {
    super({
      id: "workbench.action.navigateDown",
      title: De(3174, "Navigate to the View Below"),
      category: Kn.View,
      f1: !0
    }, WA.Down);
  }
});
var fVp = class extends vt {
  constructor(e, t) {
    super(e), this.focusNext = t;
  }
  run(e) {
    const t = e.get(Vc),
      n = e.get(hn);
    this.focusNextOrPreviousPart(t, n, this.focusNext);
  }
  findVisibleNeighbour(e, t, n) {
    const i = ua(),
      r = eee(i);
    let s;
    if (r) switch (t) {
      case "workbench.parts.editor":
        s = "workbench.parts.statusbar";
        break;
      default:
        s = "workbench.parts.editor";
    } else switch (t) {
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
        e.activityBarDirection === "vertical" ? s = n ? "workbench.parts.activitybar" : "workbench.parts.auxiliarybar" : s = n ? "workbench.parts.sidebar" : "workbench.parts.panel";
        break;
      case "workbench.parts.activitybar":
        s = n ? "workbench.parts.sidebar" : "workbench.parts.statusbar";
        break;
      case "workbench.parts.sidebar":
        e.activityBarDirection === "vertical" ? s = n ? "workbench.parts.editor" : "workbench.parts.activitybar" : s = "workbench.parts.editor";
        break;
      default:
        s = "workbench.parts.editor";
    }
    return e.isVisible(s, i) || s === "workbench.parts.editor" ? s : this.findVisibleNeighbour(e, s, n);
  }
  focusNextOrPreviousPart(e, t, n) {
    let i;
    t.activeEditorPane?.hasFocus() || e.hasFocus("workbench.parts.editor") ? i = "workbench.parts.editor" : e.hasFocus("workbench.parts.activitybar") ? i = "workbench.parts.activitybar" : e.hasFocus("workbench.parts.statusbar") ? i = "workbench.parts.statusbar" : e.hasFocus("workbench.parts.sidebar") ? i = "workbench.parts.sidebar" : e.hasFocus("workbench.parts.auxiliarybar") ? i = "workbench.parts.auxiliarybar" : e.hasFocus("workbench.parts.panel") && (i = "workbench.parts.panel"), e.focusPart(i ? this.findVisibleNeighbour(e, i, n) : "workbench.parts.editor", ua());
  }
};
Ye(class extends fVp {
  constructor() {
    super({
      id: "workbench.action.focusNextPart",
      title: De(3175, "Focus Next Part"),
      category: Kn.View,
      f1: !0,
      keybinding: {
        primary: ve.F6,
        weight: 200
      }
    }, !0);
  }
}), Ye(class extends fVp {
  constructor() {
    super({
      id: "workbench.action.focusPreviousPart",
      title: De(3176, "Focus Previous Part"),
      category: Kn.View,
      f1: !0,
      keybinding: {
        primary: Me.Shift | ve.F6,
        weight: 200
      }
    }, !1);
  }
}), I(), ut(), jc(), ni(), Hr(), Id(), sf(), Uu(), ob(), tc(), di(), xu(), ao(), Gl(), El(), FR(), VD(), Wi(), aT(), qn(), dn(), aEe(), Ul(), lc(), Si(), Ar(), wi(), Sn(), I();
function vVp(e) {
  return e && e.hasOwnProperty("folderUri");
}
function kDy(e) {
  return e && e.hasOwnProperty("workspace");
}
Jt(), BN(), A_(), jr();