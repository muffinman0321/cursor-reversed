function AqS(t, e) {
  if (!pFe(t)) return !1;
  if (e) {
    const n = jGe(t),
      i = t.tr;
    if (n.top == 0 && n.bottom == n.map.height) return !1;
    for (let r = n.bottom - 1; xqS(i, n, r), r != n.top; r--) {
      const s = n.tableStart ? i.doc.nodeAt(n.tableStart - 1) : i.doc;
      if (!s) throw new RangeError("No table found");
      n.table = s, n.map = AB.get(n.table);
    }
    e(i);
  }
  return !0;
}
function dOp(t) {
  const e = t.content;
  return e.childCount == 1 && e.child(0).isTextblock && e.child(0).childCount == 0;
}
function RqS({
  width: t,
  height: e,
  map: n
}, i) {
  let r = i.top * t + i.left,
    s = r,
    o = (i.bottom - 1) * t + i.left,
    a = r + (i.right - i.left - 1);
  for (let l = i.top; l < i.bottom; l++) {
    if (i.left > 0 && n[s] == n[s - 1] || i.right < t && n[a] == n[a + 1]) return !0;
    s += t, a += t;
  }
  for (let l = i.left; l < i.right; l++) {
    if (i.top > 0 && n[r] == n[r - t] || i.bottom < e && n[o] == n[o + t]) return !0;
    r++, o++;
  }
  return !1;
}
function hOp(t, e) {
  const n = t.selection;
  if (!(n instanceof CO) || n.$anchorCell.pos == n.$headCell.pos) return !1;
  const i = jGe(t),
    {
      map: r
    } = i;
  if (RqS(r, i)) return !1;
  if (e) {
    const s = t.tr,
      o = {};
    let a = xp.empty,
      l,
      c;
    for (let u = i.top; u < i.bottom; u++) for (let d = i.left; d < i.right; d++) {
      const h = r.map[u * r.width + d],
        p = i.table.nodeAt(h);
      if (!(o[h] || !p)) if (o[h] = !0, l == null) l = h, c = p;else {
        dOp(p) || (a = a.append(p.content));
        const f = s.mapping.map(h + i.tableStart);
        s.delete(f, f + p.nodeSize);
      }
    }
    if (l == null || c == null) return !0;
    if (s.setNodeMarkup(l + i.tableStart, null, {
      ...oOp(c.attrs, c.attrs.colspan, i.right - i.left - c.attrs.colspan),
      rowspan: i.bottom - i.top
    }), a.size > 0) {
      const u = l + 1 + c.content.size,
        d = dOp(c) ? l + 1 : u;
      s.replaceWith(d + i.tableStart, u + i.tableStart, a);
    }
    s.setSelection(new CO(s.doc.resolve(l + i.tableStart))), e(s);
  }
  return !0;
}
function pOp(t, e) {
  const n = Iae(t.schema);
  return PqS(({
    node: i
  }) => n[i.type.spec.tableRole])(t, e);
}
function PqS(t) {
  return (e, n) => {
    const i = e.selection;
    let r, s;
    if (i instanceof CO) {
      if (i.$anchorCell.pos != i.$headCell.pos) return !1;
      r = i.$anchorCell.nodeAfter, s = i.$anchorCell.pos;
    } else {
      var o;
      if (r = hqS(i.$from), !r) return !1;
      s = (o = XCn(i.$from)) === null || o === void 0 ? void 0 : o.pos;
    }
    if (r == null || s == null || r.attrs.colspan == 1 && r.attrs.rowspan == 1) return !1;
    if (n) {
      let a = r.attrs;
      const l = [],
        c = a.colwidth;
      a.rowspan > 1 && (a = {
        ...a,
        rowspan: 1
      }), a.colspan > 1 && (a = {
        ...a,
        colspan: 1
      });
      const u = jGe(e),
        d = e.tr;
      for (let p = 0; p < u.right - u.left; p++) l.push(c ? {
        ...a,
        colwidth: c && c[p] ? [c[p]] : null
      } : a);
      let h;
      for (let p = u.top; p < u.bottom; p++) {
        let f = u.map.positionAt(p, u.left, u.table);
        p == u.top && (f += r.nodeSize);
        for (let g = u.left, _ = 0; g < u.right; g++, _++) g == u.left && p == u.top || d.insert(h = d.mapping.map(f + u.tableStart, 1), t({
          node: r,
          row: p,
          col: g
        }).createAndFill(l[_]));
      }
      d.setNodeMarkup(s, t({
        node: r,
        row: u.top,
        col: u.left
      }), l[0]), i instanceof CO && d.setSelection(new CO(d.doc.resolve(i.$anchorCell.pos), h ? d.doc.resolve(h) : void 0)), n(d);
    }
    return !0;
  };
}
function MqS(t, e) {
  return function (n, i) {
    if (!pFe(n)) return !1;
    const r = _zr(n);
    if (r.nodeAfter.attrs[t] === e) return !1;
    if (i) {
      const s = n.tr;
      n.selection instanceof CO ? n.selection.forEachCell((o, a) => {
        o.attrs[t] !== e && s.setNodeMarkup(a, null, {
          ...o.attrs,
          [t]: e
        });
      }) : s.setNodeMarkup(r.pos, null, {
        ...r.nodeAfter.attrs,
        [t]: e
      }), i(s);
    }
    return !0;
  };
}
function DqS(t) {
  return function (e, n) {
    if (!pFe(e)) return !1;
    if (n) {
      const i = Iae(e.schema),
        r = jGe(e),
        s = e.tr,
        o = r.map.cellsInRect(t == "column" ? {
          left: r.left,
          top: 0,
          right: r.right,
          bottom: r.map.height
        } : t == "row" ? {
          left: 0,
          top: r.top,
          right: r.map.width,
          bottom: r.bottom
        } : r),
        a = o.map(l => r.table.nodeAt(l));
      for (let l = 0; l < o.length; l++) a[l].type == i.header_cell && s.setNodeMarkup(r.tableStart + o[l], i.cell, a[l].attrs);
      if (s.steps.length === 0) for (let l = 0; l < o.length; l++) s.setNodeMarkup(r.tableStart + o[l], i.header_cell, a[l].attrs);
      n(s);
    }
    return !0;
  };
}
function mOp(t, e, n) {
  const i = e.map.cellsInRect({
    left: 0,
    top: 0,
    right: t == "row" ? e.map.width : 1,
    bottom: t == "column" ? e.map.height : 1
  });
  for (let r = 0; r < i.length; r++) {
    const s = e.table.nodeAt(i[r]);
    if (s && s.type !== n.header_cell) return !1;
  }
  return !0;
}
function M1i(t, e) {
  return e = e || {
    useDeprecatedLogic: !1
  }, e.useDeprecatedLogic ? DqS(t) : function (n, i) {
    if (!pFe(n)) return !1;
    if (i) {
      const r = Iae(n.schema),
        s = jGe(n),
        o = n.tr,
        a = mOp("row", s, r),
        l = mOp("column", s, r),
        c = (t === "column" ? a : t === "row" && l) ? 1 : 0,
        u = t == "column" ? {
          left: 0,
          top: c,
          right: 1,
          bottom: s.map.height
        } : t == "row" ? {
          left: c,
          top: 0,
          right: s.map.width,
          bottom: 1
        } : s,
        d = t == "column" ? l ? r.cell : r.header_cell : t == "row" ? a ? r.cell : r.header_cell : r.cell;
      s.map.cellsInRect(u).forEach(h => {
        const p = h + s.tableStart,
          f = o.doc.nodeAt(p);
        f && o.setNodeMarkup(p, d, f.attrs);
      }), i(o);
    }
    return !0;
  };
}
function NqS(t, e) {
  if (e < 0) {
    const n = t.nodeBefore;
    if (n) return t.pos - n.nodeSize;
    for (let i = t.index(-1) - 1, r = t.before(); i >= 0; i--) {
      const s = t.node(-1).child(i),
        o = s.lastChild;
      if (o) return r - 1 - o.nodeSize;
      r -= s.nodeSize;
    }
  } else {
    if (t.index() < t.parent.childCount - 1) return t.pos + t.nodeAfter.nodeSize;
    const n = t.node(-1);
    for (let i = t.indexAfter(-1), r = t.after(); i < n.childCount; i++) {
      const s = n.child(i);
      if (s.childCount) return r + 1;
      r += s.nodeSize;
    }
  }
  return null;
}
function fOp(t) {
  return function (e, n) {
    if (!pFe(e)) return !1;
    const i = NqS(_zr(e), t);
    if (i == null) return !1;
    if (n) {
      const r = e.doc.resolve(i);
      n(e.tr.setSelection(r_.between(r, mqS(r))).scrollIntoView());
    }
    return !0;
  };
}
function LqS(t, e) {
  const n = t.selection.$anchor;
  for (let i = n.depth; i > 0; i--) if (n.node(i).type.spec.tableRole == "table") return e && e(t.tr.delete(n.before(i), n.after(i)).scrollIntoView()), !0;
  return !1;
}
function bzr(t, e) {
  const n = t.selection;
  if (!(n instanceof CO)) return !1;
  if (e) {
    const i = t.tr,
      r = Iae(t.schema).cell.createAndFill().content;
    n.forEachCell((s, o) => {
      s.content.eq(r) || i.replace(i.mapping.map(o + 1), i.mapping.map(o + s.nodeSize - 1), new Eg(r, 0, 0));
    }), i.docChanged && e(i);
  }
  return !0;
}
function OqS(t) {
  if (t.size === 0) return null;
  let {
    content: e,
    openStart: n,
    openEnd: i
  } = t;
  for (; e.childCount == 1 && (n > 0 && i > 0 || e.child(0).type.spec.tableRole == "table");) n--, i--, e = e.child(0).content;
  const r = e.child(0),
    s = r.type.spec.tableRole,
    o = r.type.schema,
    a = [];
  if (s == "row") for (let l = 0; l < e.childCount; l++) {
    let c = e.child(l).content;
    const u = l ? 0 : Math.max(0, n - 1),
      d = l < e.childCount - 1 ? 0 : Math.max(0, i - 1);
    (u || d) && (c = p6a(Iae(o).row, new Eg(c, u, d)).content), a.push(c);
  } else if (s == "cell" || s == "header_cell") a.push(n || i ? p6a(Iae(o).row, new Eg(e, n, i)).content : e);else return null;
  return FqS(o, a);
}
function FqS(t, e) {
  const n = [];
  for (let r = 0; r < e.length; r++) {
    const s = e[r];
    for (let o = s.childCount - 1; o >= 0; o--) {
      const {
        rowspan: a,
        colspan: l
      } = s.child(o).attrs;
      for (let c = r; c < r + a; c++) n[c] = (n[c] || 0) + l;
    }
  }
  let i = 0;
  for (let r = 0; r < n.length; r++) i = Math.max(i, n[r]);
  for (let r = 0; r < n.length; r++) if (r >= e.length && e.push(xp.empty), n[r] < i) {
    const s = Iae(t).cell.createAndFill(),
      o = [];
    for (let a = n[r]; a < i; a++) o.push(s);
    e[r] = e[r].append(xp.from(o));
  }
  return {
    height: e.length,
    width: i,
    rows: e
  };
}
function p6a(t, e) {
  const n = t.createAndFill();
  return new _Dr(n).replace(0, n.content.size, e).doc;
}
function BqS({
  width: t,
  height: e,
  rows: n
}, i, r) {
  if (t != i) {
    const s = [],
      o = [];
    for (let a = 0; a < n.length; a++) {
      const l = n[a],
        c = [];
      for (let u = s[a] || 0, d = 0; u < i; d++) {
        let h = l.child(d % l.childCount);
        u + h.attrs.colspan > i && (h = h.type.createChecked(hGt(h.attrs, h.attrs.colspan, u + h.attrs.colspan - i), h.content)), c.push(h), u += h.attrs.colspan;
        for (let p = 1; p < h.attrs.rowspan; p++) s[a + p] = (s[a + p] || 0) + h.attrs.colspan;
      }
      o.push(xp.from(c));
    }
    n = o, t = i;
  }
  if (e != r) {
    const s = [];
    for (let o = 0, a = 0; o < r; o++, a++) {
      const l = [],
        c = n[a % e];
      for (let u = 0; u < c.childCount; u++) {
        let d = c.child(u);
        o + d.attrs.rowspan > r && (d = d.type.create({
          ...d.attrs,
          rowspan: Math.max(1, r - d.attrs.rowspan)
        }, d.content)), l.push(d);
      }
      s.push(xp.from(l));
    }
    n = s, e = r;
  }
  return {
    width: t,
    height: e,
    rows: n
  };
}
function UqS(t, e, n, i, r, s, o) {
  const a = t.doc.type.schema,
    l = Iae(a);
  let c, u;
  if (r > e.width) for (let d = 0, h = 0; d < e.height; d++) {
    const p = n.child(d);
    h += p.nodeSize;
    const f = [];
    let g;
    p.lastChild == null || p.lastChild.type == l.cell ? g = c || (c = l.cell.createAndFill()) : g = u || (u = l.header_cell.createAndFill());
    for (let _ = e.width; _ < r; _++) f.push(g);
    t.insert(t.mapping.slice(o).map(h - 1 + i), f);
  }
  if (s > e.height) {
    const d = [];
    for (let f = 0, g = (e.height - 1) * e.width; f < Math.max(e.width, r); f++) {
      const _ = f >= e.width ? !1 : n.nodeAt(e.map[g + f]).type == l.header_cell;
      d.push(_ ? u || (u = l.header_cell.createAndFill()) : c || (c = l.cell.createAndFill()));
    }
    const h = l.row.create(null, xp.from(d)),
      p = [];
    for (let f = e.height; f < s; f++) p.push(h);
    t.insert(t.mapping.slice(o).map(i + n.nodeSize - 2), p);
  }
  return !!(c || u);
}
function gOp(t, e, n, i, r, s, o, a) {
  if (o == 0 || o == e.height) return !1;
  let l = !1;
  for (let c = r; c < s; c++) {
    const u = o * e.width + c,
      d = e.map[u];
    if (e.map[u - e.width] == d) {
      l = !0;
      const h = n.nodeAt(d),
        {
          top: p,
          left: f
        } = e.findCell(d);
      t.setNodeMarkup(t.mapping.slice(a).map(d + i), null, {
        ...h.attrs,
        rowspan: o - p
      }), t.insert(t.mapping.slice(a).map(e.positionAt(o, f, n)), h.type.createAndFill({
        ...h.attrs,
        rowspan: p + h.attrs.rowspan - o
      })), c += h.attrs.colspan - 1;
    }
  }
  return l;
}
function vOp(t, e, n, i, r, s, o, a) {
  if (o == 0 || o == e.width) return !1;
  let l = !1;
  for (let c = r; c < s; c++) {
    const u = c * e.width + o,
      d = e.map[u];
    if (e.map[u - 1] == d) {
      l = !0;
      const h = n.nodeAt(d),
        p = e.colCount(d),
        f = t.mapping.slice(a).map(d + i);
      t.setNodeMarkup(f, null, hGt(h.attrs, o - p, h.attrs.colspan - (o - p))), t.insert(f + h.nodeSize, h.type.createAndFill(hGt(h.attrs, 0, o - p))), c += h.attrs.rowspan - 1;
    }
  }
  return l;
}
function _Op(t, e, n, i, r) {
  let s = n ? t.doc.nodeAt(n - 1) : t.doc;
  if (!s) throw new Error("No table found");
  let o = AB.get(s);
  const {
      top: a,
      left: l
    } = i,
    c = l + r.width,
    u = a + r.height,
    d = t.tr;
  let h = 0;
  function p() {
    if (s = n ? d.doc.nodeAt(n - 1) : d.doc, !s) throw new Error("No table found");
    o = AB.get(s), h = d.mapping.maps.length;
  }
  UqS(d, o, s, n, c, u, h) && p(), gOp(d, o, s, n, l, c, a, h) && p(), gOp(d, o, s, n, l, c, u, h) && p(), vOp(d, o, s, n, a, u, l, h) && p(), vOp(d, o, s, n, a, u, c, h) && p();
  for (let f = a; f < u; f++) {
    const g = o.positionAt(f, l, s),
      _ = o.positionAt(f, c, s);
    d.replace(d.mapping.slice(h).map(g + n), d.mapping.slice(h).map(_ + n), new Eg(r.rows[f - a], 0, 0));
  }
  p(), d.setSelection(new CO(d.doc.resolve(n + o.positionAt(a, l, s)), d.doc.resolve(n + o.positionAt(u - 1, c - 1, s)))), e(d);
}
function yzr(t, e, n) {
  return n.eq(t.selection) ? !1 : (e && e(t.tr.setSelection(n).scrollIntoView()), !0);
}
function Szr(t, e) {
  return (n, i, r) => {
    if (!r) return !1;
    const s = n.selection;
    if (s instanceof CO) return yzr(n, i, kS.near(s.$headCell, e));
    if (t != "horiz" && !s.empty) return !1;
    const o = bOp(r, t, e);
    if (o == null) return !1;
    if (t == "horiz") return yzr(n, i, kS.near(n.doc.resolve(s.head + e), e));
    {
      const a = n.doc.resolve(o),
        l = sOp(a, t, e);
      let c;
      return l ? c = kS.near(l, 1) : e < 0 ? c = kS.near(n.doc.resolve(a.before(-1)), -1) : c = kS.near(n.doc.resolve(a.after(-1)), 1), yzr(n, i, c);
    }
  };
}
function kzr(t, e) {
  return (n, i, r) => {
    if (!r) return !1;
    const s = n.selection;
    let o;
    if (s instanceof CO) o = s;else {
      const l = bOp(r, t, e);
      if (l == null) return !1;
      o = new CO(n.doc.resolve(l));
    }
    const a = sOp(o.$headCell, t, e);
    return a ? yzr(n, i, new CO(o.$anchorCell, a)) : !1;
  };
}
function jqS(t, e) {
  const n = t.state.doc,
    i = XCn(n.resolve(e));
  return i ? (t.dispatch(t.state.tr.setSelection(new CO(i))), !0) : !1;
}
function $qS(t, e, n) {
  if (!pFe(t.state)) return !1;
  let i = OqS(n);
  const r = t.state.selection;
  if (r instanceof CO) {
    i || (i = {
      width: 1,
      height: 1,
      rows: [xp.from(p6a(Iae(t.state.schema).cell, n))]
    });
    const s = r.$anchorCell.node(-1),
      o = r.$anchorCell.start(-1),
      a = AB.get(s).rectBetween(r.$anchorCell.pos - o, r.$headCell.pos - o);
    return i = BqS(i, a.right - a.left, a.bottom - a.top), _Op(t.state, t.dispatch, o, a, i), !0;
  } else if (i) {
    const s = _zr(t.state),
      o = s.start(-1);
    return _Op(t.state, t.dispatch, o, AB.get(s.node(-1)).findCell(s.pos - o), i), !0;
  } else return !1;
}
function HqS(t, e) {
  var n;
  if (e.ctrlKey || e.metaKey) return;
  const i = yOp(t, e.target);
  let r;
  if (e.shiftKey && t.state.selection instanceof CO) s(t.state.selection.$anchorCell, e), e.preventDefault();else if (e.shiftKey && i && (r = XCn(t.state.selection.$anchor)) != null && ((n = m6a(t, e)) === null || n === void 0 ? void 0 : n.pos) != r.pos) s(r, e), e.preventDefault();else if (!i) return;
  function s(l, c) {
    let u = m6a(t, c);
    const d = Fst.getState(t.state) == null;
    if (!u || !h6a(l, u)) if (d) u = l;else return;
    const h = new CO(l, u);
    if (d || !t.state.selection.eq(h)) {
      const p = t.state.tr.setSelection(h);
      d && p.setMeta(Fst, l.pos), t.dispatch(p);
    }
  }
  function o() {
    t.root.removeEventListener("mouseup", o), t.root.removeEventListener("dragstart", o), t.root.removeEventListener("mousemove", a), Fst.getState(t.state) != null && t.dispatch(t.state.tr.setMeta(Fst, -1));
  }
  function a(l) {
    const c = l,
      u = Fst.getState(t.state);
    let d;
    if (u != null) d = t.state.doc.resolve(u);else if (yOp(t, c.target) != i && (d = m6a(t, e), !d)) return o();
    d && s(d, c);
  }
  t.root.addEventListener("mouseup", o), t.root.addEventListener("dragstart", o), t.root.addEventListener("mousemove", a);
}
function bOp(t, e, n) {
  if (!(t.state.selection instanceof r_)) return null;
  const {
    $head: i
  } = t.state.selection;
  for (let r = i.depth - 1; r >= 0; r--) {
    const s = i.node(r);
    if ((n < 0 ? i.index(r) : i.indexAfter(r)) != (n < 0 ? 0 : s.childCount)) return null;
    if (s.type.spec.tableRole == "cell" || s.type.spec.tableRole == "header_cell") {
      const o = i.before(r),
        a = e == "vert" ? n > 0 ? "down" : "up" : n > 0 ? "right" : "left";
      return t.endOfTextblock(a) ? o : null;
    }
  }
  return null;
}
function yOp(t, e) {
  for (; e && e != t.dom; e = e.parentNode) if (e.nodeName == "TD" || e.nodeName == "TH") return e;
  return null;
}
function m6a(t, e) {
  const n = t.posAtCoords({
    left: e.clientX,
    top: e.clientY
  });
  if (!n) return null;
  const i = n.inside >= 0 ? n.inside : n.pos;
  return XCn(t.state.doc.resolve(i));
}
function f6a(t, e, n, i, r, s) {
  let o = 0,
    a = !0,
    l = e.firstChild;
  const c = t.firstChild;
  if (c) {
    for (let d = 0, h = 0; d < c.childCount; d++) {
      const {
        colspan: p,
        colwidth: f
      } = c.child(d).attrs;
      for (let g = 0; g < p; g++, h++) {
        const _ = r == h ? s : f && f[g],
          b = _ ? _ + "px" : "";
        if (o += _ || i, _ || (a = !1), l) l.style.width != b && (l.style.width = b), l = l.nextSibling;else {
          const y = document.createElement("col");
          y.style.width = b, e.appendChild(y);
        }
      }
    }
    for (; l;) {
      var u;
      const d = l.nextSibling;
      (u = l.parentNode) === null || u === void 0 || u.removeChild(l), l = d;
    }
    a ? (n.style.width = o + "px", n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = o + "px");
  }
}
function WqS({
  handleWidth: t = 5,
  cellMinWidth: e = 25,
  defaultCellMinWidth: n = 100,
  View: i = AOp,
  lastColumnResizable: r = !0
} = {}) {
  const s = new J1({
    key: q_e,
    state: {
      init(o, a) {
        var l;
        const c = (l = s.spec) === null || l === void 0 || (l = l.props) === null || l === void 0 ? void 0 : l.nodeViews,
          u = Iae(a.schema).table.name;
        return i && c && (c[u] = (d, h) => new i(d, n, h)), new ROp(-1, !1);
      },
      apply(o, a) {
        return a.apply(o);
      }
    },
    props: {
      attributes: o => {
        const a = q_e.getState(o);
        return a && a.activeHandle > -1 ? {
          class: "resize-cursor"
        } : {};
      },
      handleDOMEvents: {
        mousemove: (o, a) => {
          GqS(o, a, t, r);
        },
        mouseleave: o => {
          qqS(o);
        },
        mousedown: (o, a) => {
          zqS(o, a, e, n);
        }
      },
      decorations: o => {
        const a = q_e.getState(o);
        if (a && a.activeHandle > -1) return QqS(o, a.activeHandle);
      },
      nodeViews: {}
    }
  });
  return s;
}
function GqS(t, e, n, i) {
  if (!t.editable) return;
  const r = q_e.getState(t.state);
  if (r && !r.dragging) {
    const s = KqS(e.target);
    let o = -1;
    if (s) {
      const {
        left: a,
        right: l
      } = s.getBoundingClientRect();
      e.clientX - a <= n ? o = SOp(t, e, "left", n) : l - e.clientX <= n && (o = SOp(t, e, "right", n));
    }
    if (o != r.activeHandle) {
      if (!i && o !== -1) {
        const a = t.state.doc.resolve(o),
          l = a.node(-1),
          c = AB.get(l),
          u = a.start(-1);
        if (c.colCount(a.pos - u) + a.nodeAfter.attrs.colspan - 1 == c.width - 1) return;
      }
      wOp(t, o);
    }
  }
}
function qqS(t) {
  if (!t.editable) return;
  const e = q_e.getState(t.state);
  e && e.activeHandle > -1 && !e.dragging && wOp(t, -1);
}
function zqS(t, e, n, i) {
  var r;
  if (!t.editable) return !1;
  const s = (r = t.dom.ownerDocument.defaultView) !== null && r !== void 0 ? r : window,
    o = q_e.getState(t.state);
  if (!o || o.activeHandle == -1 || o.dragging) return !1;
  const a = t.state.doc.nodeAt(o.activeHandle),
    l = VqS(t, o.activeHandle, a.attrs);
  t.dispatch(t.state.tr.setMeta(q_e, {
    setDragging: {
      startX: e.clientX,
      startWidth: l
    }
  }));
  function c(d) {
    s.removeEventListener("mouseup", c), s.removeEventListener("mousemove", u);
    const h = q_e.getState(t.state);
    h?.dragging && (YqS(t, h.activeHandle, kOp(h.dragging, d, n)), t.dispatch(t.state.tr.setMeta(q_e, {
      setDragging: null
    })));
  }
  function u(d) {
    if (!d.which) return c(d);
    const h = q_e.getState(t.state);
    if (h && h.dragging) {
      const p = kOp(h.dragging, d, n);
      COp(t, h.activeHandle, p, i);
    }
  }
  return COp(t, o.activeHandle, l, i), s.addEventListener("mouseup", c), s.addEventListener("mousemove", u), e.preventDefault(), !0;
}
function VqS(t, e, {
  colspan: n,
  colwidth: i
}) {
  const r = i && i[i.length - 1];
  if (r) return r;
  const s = t.domAtPos(e);
  let o = s.node.childNodes[s.offset].offsetWidth,
    a = n;
  if (i) for (let l = 0; l < n; l++) i[l] && (o -= i[l], a--);
  return o / a;
}
function KqS(t) {
  for (; t && t.nodeName != "TD" && t.nodeName != "TH";) t = t.classList && t.classList.contains("ProseMirror") ? null : t.parentNode;
  return t;
}
function SOp(t, e, n, i) {
  const r = n == "right" ? -i : i,
    s = t.posAtCoords({
      left: e.clientX + r,
      top: e.clientY
    });
  if (!s) return -1;
  const {
      pos: o
    } = s,
    a = XCn(t.state.doc.resolve(o));
  if (!a) return -1;
  if (n == "right") return a.pos;
  const l = AB.get(a.node(-1)),
    c = a.start(-1),
    u = l.map.indexOf(a.pos - c);
  return u % l.width == 0 ? -1 : c + l.map[u - 1];
}
function kOp(t, e, n) {
  const i = e.clientX - t.startX;
  return Math.max(n, t.startWidth + i);
}
function wOp(t, e) {
  t.dispatch(t.state.tr.setMeta(q_e, {
    setHandle: e
  }));
}
function YqS(t, e, n) {
  const i = t.state.doc.resolve(e),
    r = i.node(-1),
    s = AB.get(r),
    o = i.start(-1),
    a = s.colCount(i.pos - o) + i.nodeAfter.attrs.colspan - 1,
    l = t.state.tr;
  for (let c = 0; c < s.height; c++) {
    const u = c * s.width + a;
    if (c && s.map[u] == s.map[u - s.width]) continue;
    const d = s.map[u],
      h = r.nodeAt(d).attrs,
      p = h.colspan == 1 ? 0 : a - s.colCount(d);
    if (h.colwidth && h.colwidth[p] == n) continue;
    const f = h.colwidth ? h.colwidth.slice() : XqS(h.colspan);
    f[p] = n, l.setNodeMarkup(o + d, null, {
      ...h,
      colwidth: f
    });
  }
  l.docChanged && t.dispatch(l);
}
function COp(t, e, n, i) {
  const r = t.state.doc.resolve(e),
    s = r.node(-1),
    o = r.start(-1),
    a = AB.get(s).colCount(r.pos - o) + r.nodeAfter.attrs.colspan - 1;
  let l = t.domAtPos(r.start(-1)).node;
  for (; l && l.nodeName != "TABLE";) l = l.parentNode;
  l && f6a(s, l.firstChild, l, i, a, n);
}
function XqS(t) {
  return Array(t).fill(0);
}
function QqS(t, e) {
  const n = [],
    i = t.doc.resolve(e),
    r = i.node(-1);
  if (!r) return mM.empty;
  const s = AB.get(r),
    o = i.start(-1),
    a = s.colCount(i.pos - o) + i.nodeAfter.attrs.colspan - 1;
  for (let c = 0; c < s.height; c++) {
    const u = a + c * s.width;
    if ((a == s.width - 1 || s.map[u] != s.map[u + 1]) && (c == 0 || s.map[u] != s.map[u - s.width])) {
      var l;
      const d = s.map[u],
        h = o + d + r.nodeAt(d).nodeSize - 1,
        p = document.createElement("div");
      p.className = "column-resize-handle", !((l = q_e.getState(t)) === null || l === void 0) && l.dragging && n.push(kA.node(o + d, o + d + r.nodeAt(d).nodeSize, {
        class: "column-resize-dragging"
      })), n.push(kA.widget(h, p));
    }
  }
  return mM.create(t.doc, n);
}
function ZqS({
  allowTableNodeSelection: t = !1
} = {}) {
  return new J1({
    key: Fst,
    state: {
      init() {
        return null;
      },
      apply(e, n) {
        const i = e.getMeta(Fst);
        if (i != null) return i == -1 ? null : i;
        if (n == null || !e.docChanged) return n;
        const {
          deleted: r,
          pos: s
        } = e.mapping.mapResult(n);
        return r ? null : s;
      }
    },
    props: {
      decorations: gqS,
      handleDOMEvents: {
        mousedown: HqS
      },
      createSelectionBetween(e) {
        return Fst.getState(e.state) != null ? e.state.selection : null;
      },
      handleTripleClick: jqS,
      handleKeyDown: xOp,
      handlePaste: $qS
    },
    appendTransaction(e, n, i) {
      return bqS(i, lOp(i, n), t);
    }
  });
}