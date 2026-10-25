function QAv(e, t) {
  if (!F1e(e)) return !1;
  if (t) {
    const n = jPe(e),
      i = e.tr;
    if (n.top == 0 && n.bottom == n.map.height) return !1;
    for (let r = n.bottom - 1; ZAv(i, n, r), r != n.top; r--) {
      const s = n.tableStart ? i.doc.nodeAt(n.tableStart - 1) : i.doc;
      if (!s) throw new RangeError("No table found");
      n.table = s, n.map = vF.get(n.table);
    }
    t(i);
  }
  return !0;
}
function NCu(e) {
  const t = e.content;
  return t.childCount == 1 && t.child(0).isTextblock && t.child(0).childCount == 0;
}
function JAv({
  width: e,
  height: t,
  map: n
}, i) {
  let r = i.top * e + i.left,
    s = r,
    o = (i.bottom - 1) * e + i.left,
    a = r + (i.right - i.left - 1);
  for (let c = i.top; c < i.bottom; c++) {
    if (i.left > 0 && n[s] == n[s - 1] || i.right < e && n[a] == n[a + 1]) return !0;
    s += e, a += e;
  }
  for (let c = i.left; c < i.right; c++) {
    if (i.top > 0 && n[r] == n[r - e] || i.bottom < t && n[o] == n[o + e]) return !0;
    r++, o++;
  }
  return !1;
}
function OCu(e, t) {
  const n = e.selection;
  if (!(n instanceof $D) || n.$anchorCell.pos == n.$headCell.pos) return !1;
  const i = jPe(e),
    {
      map: r
    } = i;
  if (JAv(r, i)) return !1;
  if (t) {
    const s = e.tr,
      o = {};
    let a = jd.empty,
      c,
      l;
    for (let u = i.top; u < i.bottom; u++) for (let h = i.left; h < i.right; h++) {
      const p = r.map[u * r.width + h],
        g = i.table.nodeAt(p);
      if (!(o[p] || !g)) if (o[p] = !0, c == null) c = p, l = g;else {
        NCu(g) || (a = a.append(g.content));
        const f = s.mapping.map(p + i.tableStart);
        s.delete(f, f + g.nodeSize);
      }
    }
    if (c == null || l == null) return !0;
    if (s.setNodeMarkup(c + i.tableStart, null, {
      ...RCu(l.attrs, l.attrs.colspan, i.right - i.left - l.attrs.colspan),
      rowspan: i.bottom - i.top
    }), a.size > 0) {
      const u = c + 1 + l.content.size,
        h = NCu(l) ? c + 1 : u;
      s.replaceWith(h + i.tableStart, u + i.tableStart, a);
    }
    s.setSelection(new $D(s.doc.resolve(c + i.tableStart))), t(s);
  }
  return !0;
}
function FCu(e, t) {
  const n = zX(e.schema);
  return eRv(({
    node: i
  }) => n[i.type.spec.tableRole])(e, t);
}
function eRv(e) {
  return (t, n) => {
    const i = t.selection;
    let r, s;
    if (i instanceof $D) {
      if (i.$anchorCell.pos != i.$headCell.pos) return !1;
      r = i.$anchorCell.nodeAfter, s = i.$anchorCell.pos;
    } else {
      var o;
      if (r = NAv(i.$from), !r) return !1;
      s = (o = B$t(i.$from)) === null || o === void 0 ? void 0 : o.pos;
    }
    if (r == null || s == null || r.attrs.colspan == 1 && r.attrs.rowspan == 1) return !1;
    if (n) {
      let a = r.attrs;
      const c = [],
        l = a.colwidth;
      a.rowspan > 1 && (a = {
        ...a,
        rowspan: 1
      }), a.colspan > 1 && (a = {
        ...a,
        colspan: 1
      });
      const u = jPe(t),
        h = t.tr;
      for (let g = 0; g < u.right - u.left; g++) c.push(l ? {
        ...a,
        colwidth: l && l[g] ? [l[g]] : null
      } : a);
      let p;
      for (let g = u.top; g < u.bottom; g++) {
        let f = u.map.positionAt(g, u.left, u.table);
        g == u.top && (f += r.nodeSize);
        for (let v = u.left, b = 0; v < u.right; v++, b++) v == u.left && g == u.top || h.insert(p = h.mapping.map(f + u.tableStart, 1), e({
          node: r,
          row: g,
          col: v
        }).createAndFill(c[b]));
      }
      h.setNodeMarkup(s, e({
        node: r,
        row: u.top,
        col: u.left
      }), c[0]), i instanceof $D && h.setSelection(new $D(h.doc.resolve(i.$anchorCell.pos), p ? h.doc.resolve(p) : void 0)), n(h);
    }
    return !0;
  };
}
function tRv(e, t) {
  return function (n, i) {
    if (!F1e(n)) return !1;
    const r = g4i(n);
    if (r.nodeAfter.attrs[e] === t) return !1;
    if (i) {
      const s = n.tr;
      n.selection instanceof $D ? n.selection.forEachCell((o, a) => {
        o.attrs[e] !== t && s.setNodeMarkup(a, null, {
          ...o.attrs,
          [e]: t
        });
      }) : s.setNodeMarkup(r.pos, null, {
        ...r.nodeAfter.attrs,
        [e]: t
      }), i(s);
    }
    return !0;
  };
}
function nRv(e) {
  return function (t, n) {
    if (!F1e(t)) return !1;
    if (n) {
      const i = zX(t.schema),
        r = jPe(t),
        s = t.tr,
        o = r.map.cellsInRect(e == "column" ? {
          left: r.left,
          top: 0,
          right: r.right,
          bottom: r.map.height
        } : e == "row" ? {
          left: 0,
          top: r.top,
          right: r.map.width,
          bottom: r.bottom
        } : r),
        a = o.map(c => r.table.nodeAt(c));
      for (let c = 0; c < o.length; c++) a[c].type == i.header_cell && s.setNodeMarkup(r.tableStart + o[c], i.cell, a[c].attrs);
      if (s.steps.length === 0) for (let c = 0; c < o.length; c++) s.setNodeMarkup(r.tableStart + o[c], i.header_cell, a[c].attrs);
      n(s);
    }
    return !0;
  };
}
function BCu(e, t, n) {
  const i = t.map.cellsInRect({
    left: 0,
    top: 0,
    right: e == "row" ? t.map.width : 1,
    bottom: e == "column" ? t.map.height : 1
  });
  for (let r = 0; r < i.length; r++) {
    const s = t.table.nodeAt(i[r]);
    if (s && s.type !== n.header_cell) return !1;
  }
  return !0;
}
function _Mn(e, t) {
  return t = t || {
    useDeprecatedLogic: !1
  }, t.useDeprecatedLogic ? nRv(e) : function (n, i) {
    if (!F1e(n)) return !1;
    if (i) {
      const r = zX(n.schema),
        s = jPe(n),
        o = n.tr,
        a = BCu("row", s, r),
        c = BCu("column", s, r),
        l = (e === "column" ? a : e === "row" && c) ? 1 : 0,
        u = e == "column" ? {
          left: 0,
          top: l,
          right: 1,
          bottom: s.map.height
        } : e == "row" ? {
          left: l,
          top: 0,
          right: s.map.width,
          bottom: 1
        } : s,
        h = e == "column" ? c ? r.cell : r.header_cell : e == "row" ? a ? r.cell : r.header_cell : r.cell;
      s.map.cellsInRect(u).forEach(p => {
        const g = p + s.tableStart,
          f = o.doc.nodeAt(g);
        f && o.setNodeMarkup(g, h, f.attrs);
      }), i(o);
    }
    return !0;
  };
}
function iRv(e, t) {
  if (t < 0) {
    const n = e.nodeBefore;
    if (n) return e.pos - n.nodeSize;
    for (let i = e.index(-1) - 1, r = e.before(); i >= 0; i--) {
      const s = e.node(-1).child(i),
        o = s.lastChild;
      if (o) return r - 1 - o.nodeSize;
      r -= s.nodeSize;
    }
  } else {
    if (e.index() < e.parent.childCount - 1) return e.pos + e.nodeAfter.nodeSize;
    const n = e.node(-1);
    for (let i = e.indexAfter(-1), r = e.after(); i < n.childCount; i++) {
      const s = n.child(i);
      if (s.childCount) return r + 1;
      r += s.nodeSize;
    }
  }
  return null;
}
function UCu(e) {
  return function (t, n) {
    if (!F1e(t)) return !1;
    const i = iRv(g4i(t), e);
    if (i == null) return !1;
    if (n) {
      const r = t.doc.resolve(i);
      n(t.tr.setSelection(Vg.between(r, FAv(r))).scrollIntoView());
    }
    return !0;
  };
}
function rRv(e, t) {
  const n = e.selection.$anchor;
  for (let i = n.depth; i > 0; i--) if (n.node(i).type.spec.tableRole == "table") return t && t(e.tr.delete(n.before(i), n.after(i)).scrollIntoView()), !0;
  return !1;
}
function f4i(e, t) {
  const n = e.selection;
  if (!(n instanceof $D)) return !1;
  if (t) {
    const i = e.tr,
      r = zX(e.schema).cell.createAndFill().content;
    n.forEachCell((s, o) => {
      s.content.eq(r) || i.replace(i.mapping.map(o + 1), i.mapping.map(o + s.nodeSize - 1), new gm(r, 0, 0));
    }), i.docChanged && t(i);
  }
  return !0;
}
function sRv(e) {
  if (e.size === 0) return null;
  let {
    content: t,
    openStart: n,
    openEnd: i
  } = e;
  for (; t.childCount == 1 && (n > 0 && i > 0 || t.child(0).type.spec.tableRole == "table");) n--, i--, t = t.child(0).content;
  const r = t.child(0),
    s = r.type.spec.tableRole,
    o = r.type.schema,
    a = [];
  if (s == "row") for (let c = 0; c < t.childCount; c++) {
    let l = t.child(c).content;
    const u = c ? 0 : Math.max(0, n - 1),
      h = c < t.childCount - 1 ? 0 : Math.max(0, i - 1);
    (u || h) && (l = DUs(zX(o).row, new gm(l, u, h)).content), a.push(l);
  } else if (s == "cell" || s == "header_cell") a.push(n || i ? DUs(zX(o).row, new gm(t, n, i)).content : t);else return null;
  return oRv(o, a);
}
function oRv(e, t) {
  const n = [];
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    for (let o = s.childCount - 1; o >= 0; o--) {
      const {
        rowspan: a,
        colspan: c
      } = s.child(o).attrs;
      for (let l = r; l < r + a; l++) n[l] = (n[l] || 0) + c;
    }
  }
  let i = 0;
  for (let r = 0; r < n.length; r++) i = Math.max(i, n[r]);
  for (let r = 0; r < n.length; r++) if (r >= t.length && t.push(jd.empty), n[r] < i) {
    const s = zX(e).cell.createAndFill(),
      o = [];
    for (let a = n[r]; a < i; a++) o.push(s);
    t[r] = t[r].append(jd.from(o));
  }
  return {
    height: t.length,
    width: i,
    rows: t
  };
}
function DUs(e, t) {
  const n = e.createAndFill();
  return new FIi(n).replace(0, n.content.size, t).doc;
}
function aRv({
  width: e,
  height: t,
  rows: n
}, i, r) {
  if (e != i) {
    const s = [],
      o = [];
    for (let a = 0; a < n.length; a++) {
      const c = n[a],
        l = [];
      for (let u = s[a] || 0, h = 0; u < i; h++) {
        let p = c.child(h % c.childCount);
        u + p.attrs.colspan > i && (p = p.type.createChecked(ikt(p.attrs, p.attrs.colspan, u + p.attrs.colspan - i), p.content)), l.push(p), u += p.attrs.colspan;
        for (let g = 1; g < p.attrs.rowspan; g++) s[a + g] = (s[a + g] || 0) + p.attrs.colspan;
      }
      o.push(jd.from(l));
    }
    n = o, e = i;
  }
  if (t != r) {
    const s = [];
    for (let o = 0, a = 0; o < r; o++, a++) {
      const c = [],
        l = n[a % t];
      for (let u = 0; u < l.childCount; u++) {
        let h = l.child(u);
        o + h.attrs.rowspan > r && (h = h.type.create({
          ...h.attrs,
          rowspan: Math.max(1, r - h.attrs.rowspan)
        }, h.content)), c.push(h);
      }
      s.push(jd.from(c));
    }
    n = s, t = r;
  }
  return {
    width: e,
    height: t,
    rows: n
  };
}
function cRv(e, t, n, i, r, s, o) {
  const a = e.doc.type.schema,
    c = zX(a);
  let l, u;
  if (r > t.width) for (let h = 0, p = 0; h < t.height; h++) {
    const g = n.child(h);
    p += g.nodeSize;
    const f = [];
    let v;
    g.lastChild == null || g.lastChild.type == c.cell ? v = l || (l = c.cell.createAndFill()) : v = u || (u = c.header_cell.createAndFill());
    for (let b = t.width; b < r; b++) f.push(v);
    e.insert(e.mapping.slice(o).map(p - 1 + i), f);
  }
  if (s > t.height) {
    const h = [];
    for (let f = 0, v = (t.height - 1) * t.width; f < Math.max(t.width, r); f++) {
      const b = f >= t.width ? !1 : n.nodeAt(t.map[v + f]).type == c.header_cell;
      h.push(b ? u || (u = c.header_cell.createAndFill()) : l || (l = c.cell.createAndFill()));
    }
    const p = c.row.create(null, jd.from(h)),
      g = [];
    for (let f = t.height; f < s; f++) g.push(p);
    e.insert(e.mapping.slice(o).map(i + n.nodeSize - 2), g);
  }
  return !!(l || u);
}
function $Cu(e, t, n, i, r, s, o, a) {
  if (o == 0 || o == t.height) return !1;
  let c = !1;
  for (let l = r; l < s; l++) {
    const u = o * t.width + l,
      h = t.map[u];
    if (t.map[u - t.width] == h) {
      c = !0;
      const p = n.nodeAt(h),
        {
          top: g,
          left: f
        } = t.findCell(h);
      e.setNodeMarkup(e.mapping.slice(a).map(h + i), null, {
        ...p.attrs,
        rowspan: o - g
      }), e.insert(e.mapping.slice(a).map(t.positionAt(o, f, n)), p.type.createAndFill({
        ...p.attrs,
        rowspan: g + p.attrs.rowspan - o
      })), l += p.attrs.colspan - 1;
    }
  }
  return c;
}
function HCu(e, t, n, i, r, s, o, a) {
  if (o == 0 || o == t.width) return !1;
  let c = !1;
  for (let l = r; l < s; l++) {
    const u = l * t.width + o,
      h = t.map[u];
    if (t.map[u - 1] == h) {
      c = !0;
      const p = n.nodeAt(h),
        g = t.colCount(h),
        f = e.mapping.slice(a).map(h + i);
      e.setNodeMarkup(f, null, ikt(p.attrs, o - g, p.attrs.colspan - (o - g))), e.insert(f + p.nodeSize, p.type.createAndFill(ikt(p.attrs, 0, o - g))), l += p.attrs.rowspan - 1;
    }
  }
  return c;
}
function WCu(e, t, n, i, r) {
  let s = n ? e.doc.nodeAt(n - 1) : e.doc;
  if (!s) throw new Error("No table found");
  let o = vF.get(s);
  const {
      top: a,
      left: c
    } = i,
    l = c + r.width,
    u = a + r.height,
    h = e.tr;
  let p = 0;
  function g() {
    if (s = n ? h.doc.nodeAt(n - 1) : h.doc, !s) throw new Error("No table found");
    o = vF.get(s), p = h.mapping.maps.length;
  }
  cRv(h, o, s, n, l, u, p) && g(), $Cu(h, o, s, n, c, l, a, p) && g(), $Cu(h, o, s, n, c, l, u, p) && g(), HCu(h, o, s, n, a, u, c, p) && g(), HCu(h, o, s, n, a, u, l, p) && g();
  for (let f = a; f < u; f++) {
    const v = o.positionAt(f, c, s),
      b = o.positionAt(f, l, s);
    h.replace(h.mapping.slice(p).map(v + n), h.mapping.slice(p).map(b + n), new gm(r.rows[f - a], 0, 0));
  }
  g(), h.setSelection(new $D(h.doc.resolve(n + o.positionAt(a, c, s)), h.doc.resolve(n + o.positionAt(u - 1, l - 1, s)))), t(h);
}
function v4i(e, t, n) {
  return n.eq(e.selection) ? !1 : (t && t(e.tr.setSelection(n).scrollIntoView()), !0);
}
function _4i(e, t) {
  return (n, i, r) => {
    if (!r) return !1;
    const s = n.selection;
    if (s instanceof $D) return v4i(n, i, lb.near(s.$headCell, t));
    if (e != "horiz" && !s.empty) return !1;
    const o = GCu(r, e, t);
    if (o == null) return !1;
    if (e == "horiz") return v4i(n, i, lb.near(n.doc.resolve(s.head + t), t));
    {
      const a = n.doc.resolve(o),
        c = ACu(a, e, t);
      let l;
      return c ? l = lb.near(c, 1) : t < 0 ? l = lb.near(n.doc.resolve(a.before(-1)), -1) : l = lb.near(n.doc.resolve(a.after(-1)), 1), v4i(n, i, l);
    }
  };
}
function b4i(e, t) {
  return (n, i, r) => {
    if (!r) return !1;
    const s = n.selection;
    let o;
    if (s instanceof $D) o = s;else {
      const c = GCu(r, e, t);
      if (c == null) return !1;
      o = new $D(n.doc.resolve(c));
    }
    const a = ACu(o.$headCell, e, t);
    return a ? v4i(n, i, new $D(o.$anchorCell, a)) : !1;
  };
}
function lRv(e, t) {
  const n = e.state.doc,
    i = B$t(n.resolve(t));
  return i ? (e.dispatch(e.state.tr.setSelection(new $D(i))), !0) : !1;
}
function uRv(e, t, n) {
  if (!F1e(e.state)) return !1;
  let i = sRv(n);
  const r = e.state.selection;
  if (r instanceof $D) {
    i || (i = {
      width: 1,
      height: 1,
      rows: [jd.from(DUs(zX(e.state.schema).cell, n))]
    });
    const s = r.$anchorCell.node(-1),
      o = r.$anchorCell.start(-1),
      a = vF.get(s).rectBetween(r.$anchorCell.pos - o, r.$headCell.pos - o);
    return i = aRv(i, a.right - a.left, a.bottom - a.top), WCu(e.state, e.dispatch, o, a, i), !0;
  } else if (i) {
    const s = g4i(e.state),
      o = s.start(-1);
    return WCu(e.state, e.dispatch, o, vF.get(s.node(-1)).findCell(s.pos - o), i), !0;
  } else return !1;
}
function dRv(e, t) {
  var n;
  if (t.ctrlKey || t.metaKey) return;
  const i = jCu(e, t.target);
  let r;
  if (t.shiftKey && e.state.selection instanceof $D) s(e.state.selection.$anchorCell, t), t.preventDefault();else if (t.shiftKey && i && (r = B$t(e.state.selection.$anchor)) != null && ((n = PUs(e, t)) === null || n === void 0 ? void 0 : n.pos) != r.pos) s(r, t), t.preventDefault();else if (!i) return;
  function s(c, l) {
    let u = PUs(e, l);
    const h = RUe.getState(e.state) == null;
    if (!u || !MUs(c, u)) if (h) u = c;else return;
    const p = new $D(c, u);
    if (h || !e.state.selection.eq(p)) {
      const g = e.state.tr.setSelection(p);
      h && g.setMeta(RUe, c.pos), e.dispatch(g);
    }
  }
  function o() {
    e.root.removeEventListener("mouseup", o), e.root.removeEventListener("dragstart", o), e.root.removeEventListener("mousemove", a), RUe.getState(e.state) != null && e.dispatch(e.state.tr.setMeta(RUe, -1));
  }
  function a(c) {
    const l = c,
      u = RUe.getState(e.state);
    let h;
    if (u != null) h = e.state.doc.resolve(u);else if (jCu(e, l.target) != i && (h = PUs(e, t), !h)) return o();
    h && s(h, l);
  }
  e.root.addEventListener("mouseup", o), e.root.addEventListener("dragstart", o), e.root.addEventListener("mousemove", a);
}
function GCu(e, t, n) {
  if (!(e.state.selection instanceof Vg)) return null;
  const {
    $head: i
  } = e.state.selection;
  for (let r = i.depth - 1; r >= 0; r--) {
    const s = i.node(r);
    if ((n < 0 ? i.index(r) : i.indexAfter(r)) != (n < 0 ? 0 : s.childCount)) return null;
    if (s.type.spec.tableRole == "cell" || s.type.spec.tableRole == "header_cell") {
      const o = i.before(r),
        a = t == "vert" ? n > 0 ? "down" : "up" : n > 0 ? "right" : "left";
      return e.endOfTextblock(a) ? o : null;
    }
  }
  return null;
}
function jCu(e, t) {
  for (; t && t != e.dom; t = t.parentNode) if (t.nodeName == "TD" || t.nodeName == "TH") return t;
  return null;
}
function PUs(e, t) {
  const n = e.posAtCoords({
    left: t.clientX,
    top: t.clientY
  });
  if (!n) return null;
  const i = n.inside >= 0 ? n.inside : n.pos;
  return B$t(e.state.doc.resolve(i));
}
function LUs(e, t, n, i, r, s) {
  let o = 0,
    a = !0,
    c = t.firstChild;
  const l = e.firstChild;
  if (l) {
    for (let h = 0, p = 0; h < l.childCount; h++) {
      const {
        colspan: g,
        colwidth: f
      } = l.child(h).attrs;
      for (let v = 0; v < g; v++, p++) {
        const b = r == p ? s : f && f[v],
          y = b ? b + "px" : "";
        if (o += b || i, b || (a = !1), c) c.style.width != y && (c.style.width = y), c = c.nextSibling;else {
          const w = document.createElement("col");
          w.style.width = y, t.appendChild(w);
        }
      }
    }
    for (; c;) {
      var u;
      const h = c.nextSibling;
      (u = c.parentNode) === null || u === void 0 || u.removeChild(c), c = h;
    }
    a ? (n.style.width = o + "px", n.style.minWidth = "") : (n.style.width = "", n.style.minWidth = o + "px");
  }
}
function hRv({
  handleWidth: e = 5,
  cellMinWidth: t = 25,
  defaultCellMinWidth: n = 100,
  View: i = JCu,
  lastColumnResizable: r = !0
} = {}) {
  const s = new Db({
    key: ooe,
    state: {
      init(o, a) {
        var c;
        const l = (c = s.spec) === null || c === void 0 || (c = c.props) === null || c === void 0 ? void 0 : c.nodeViews,
          u = zX(a.schema).table.name;
        return i && l && (l[u] = (h, p) => new i(h, n, p)), new e0u(-1, !1);
      },
      apply(o, a) {
        return a.apply(o);
      }
    },
    props: {
      attributes: o => {
        const a = ooe.getState(o);
        return a && a.activeHandle > -1 ? {
          class: "resize-cursor"
        } : {};
      },
      handleDOMEvents: {
        mousemove: (o, a) => {
          pRv(o, a, e, r);
        },
        mouseleave: o => {
          mRv(o);
        },
        mousedown: (o, a) => {
          gRv(o, a, t, n);
        }
      },
      decorations: o => {
        const a = ooe.getState(o);
        if (a && a.activeHandle > -1) return yRv(o, a.activeHandle);
      },
      nodeViews: {}
    }
  });
  return s;
}
function pRv(e, t, n, i) {
  if (!e.editable) return;
  const r = ooe.getState(e.state);
  if (r && !r.dragging) {
    const s = vRv(t.target);
    let o = -1;
    if (s) {
      const {
        left: a,
        right: c
      } = s.getBoundingClientRect();
      t.clientX - a <= n ? o = VCu(e, t, "left", n) : c - t.clientX <= n && (o = VCu(e, t, "right", n));
    }
    if (o != r.activeHandle) {
      if (!i && o !== -1) {
        const a = e.state.doc.resolve(o),
          c = a.node(-1),
          l = vF.get(c),
          u = a.start(-1);
        if (l.colCount(a.pos - u) + a.nodeAfter.attrs.colspan - 1 == l.width - 1) return;
      }
      zCu(e, o);
    }
  }
}
function mRv(e) {
  if (!e.editable) return;
  const t = ooe.getState(e.state);
  t && t.activeHandle > -1 && !t.dragging && zCu(e, -1);
}
function gRv(e, t, n, i) {
  var r;
  if (!e.editable) return !1;
  const s = (r = e.dom.ownerDocument.defaultView) !== null && r !== void 0 ? r : window,
    o = ooe.getState(e.state);
  if (!o || o.activeHandle == -1 || o.dragging) return !1;
  const a = e.state.doc.nodeAt(o.activeHandle),
    c = fRv(e, o.activeHandle, a.attrs);
  e.dispatch(e.state.tr.setMeta(ooe, {
    setDragging: {
      startX: t.clientX,
      startWidth: c
    }
  }));
  function l(h) {
    s.removeEventListener("mouseup", l), s.removeEventListener("mousemove", u);
    const p = ooe.getState(e.state);
    p?.dragging && (_Rv(e, p.activeHandle, qCu(p.dragging, h, n)), e.dispatch(e.state.tr.setMeta(ooe, {
      setDragging: null
    })));
  }
  function u(h) {
    if (!h.which) return l(h);
    const p = ooe.getState(e.state);
    if (p && p.dragging) {
      const g = qCu(p.dragging, h, n);
      KCu(e, p.activeHandle, g, i);
    }
  }
  return KCu(e, o.activeHandle, c, i), s.addEventListener("mouseup", l), s.addEventListener("mousemove", u), t.preventDefault(), !0;
}
function fRv(e, t, {
  colspan: n,
  colwidth: i
}) {
  const r = i && i[i.length - 1];
  if (r) return r;
  const s = e.domAtPos(t);
  let o = s.node.childNodes[s.offset].offsetWidth,
    a = n;
  if (i) for (let c = 0; c < n; c++) i[c] && (o -= i[c], a--);
  return o / a;
}
function vRv(e) {
  for (; e && e.nodeName != "TD" && e.nodeName != "TH";) e = e.classList && e.classList.contains("ProseMirror") ? null : e.parentNode;
  return e;
}
function VCu(e, t, n, i) {
  const r = n == "right" ? -i : i,
    s = e.posAtCoords({
      left: t.clientX + r,
      top: t.clientY
    });
  if (!s) return -1;
  const {
      pos: o
    } = s,
    a = B$t(e.state.doc.resolve(o));
  if (!a) return -1;
  if (n == "right") return a.pos;
  const c = vF.get(a.node(-1)),
    l = a.start(-1),
    u = c.map.indexOf(a.pos - l);
  return u % c.width == 0 ? -1 : l + c.map[u - 1];
}
function qCu(e, t, n) {
  const i = t.clientX - e.startX;
  return Math.max(n, e.startWidth + i);
}
function zCu(e, t) {
  e.dispatch(e.state.tr.setMeta(ooe, {
    setHandle: t
  }));
}
function _Rv(e, t, n) {
  const i = e.state.doc.resolve(t),
    r = i.node(-1),
    s = vF.get(r),
    o = i.start(-1),
    a = s.colCount(i.pos - o) + i.nodeAfter.attrs.colspan - 1,
    c = e.state.tr;
  for (let l = 0; l < s.height; l++) {
    const u = l * s.width + a;
    if (l && s.map[u] == s.map[u - s.width]) continue;
    const h = s.map[u],
      p = r.nodeAt(h).attrs,
      g = p.colspan == 1 ? 0 : a - s.colCount(h);
    if (p.colwidth && p.colwidth[g] == n) continue;
    const f = p.colwidth ? p.colwidth.slice() : bRv(p.colspan);
    f[g] = n, c.setNodeMarkup(o + h, null, {
      ...p,
      colwidth: f
    });
  }
  c.docChanged && e.dispatch(c);
}
function KCu(e, t, n, i) {
  const r = e.state.doc.resolve(t),
    s = r.node(-1),
    o = r.start(-1),
    a = vF.get(s).colCount(r.pos - o) + r.nodeAfter.attrs.colspan - 1;
  let c = e.domAtPos(r.start(-1)).node;
  for (; c && c.nodeName != "TABLE";) c = c.parentNode;
  c && LUs(s, c.firstChild, c, i, a, n);
}
function bRv(e) {
  return Array(e).fill(0);
}
function yRv(e, t) {
  const n = [],
    i = e.doc.resolve(t),
    r = i.node(-1);
  if (!r) return wx.empty;
  const s = vF.get(r),
    o = i.start(-1),
    a = s.colCount(i.pos - o) + i.nodeAfter.attrs.colspan - 1;
  for (let l = 0; l < s.height; l++) {
    const u = a + l * s.width;
    if ((a == s.width - 1 || s.map[u] != s.map[u + 1]) && (l == 0 || s.map[u] != s.map[u - s.width])) {
      var c;
      const h = s.map[u],
        p = o + h + r.nodeAt(h).nodeSize - 1,
        g = document.createElement("div");
      g.className = "column-resize-handle", !((c = ooe.getState(e)) === null || c === void 0) && c.dragging && n.push(rT.node(o + h, o + h + r.nodeAt(h).nodeSize, {
        class: "column-resize-dragging"
      })), n.push(rT.widget(p, g));
    }
  }
  return wx.create(e.doc, n);
}
function SRv({
  allowTableNodeSelection: e = !1
} = {}) {
  return new Db({
    key: RUe,
    state: {
      init() {
        return null;
      },
      apply(t, n) {
        const i = t.getMeta(RUe);
        if (i != null) return i == -1 ? null : i;
        if (n == null || !t.docChanged) return n;
        const {
          deleted: r,
          pos: s
        } = t.mapping.mapResult(n);
        return r ? null : s;
      }
    },
    props: {
      decorations: UAv,
      handleDOMEvents: {
        mousedown: dRv
      },
      createSelectionBetween(t) {
        return RUe.getState(t.state) != null ? t.state.selection : null;
      },
      handleTripleClick: lRv,
      handleKeyDown: QCu,
      handlePaste: uRv
    },
    appendTransaction(t, n, i) {
      return WAv(i, DCu(i, n), e);
    }
  });
}