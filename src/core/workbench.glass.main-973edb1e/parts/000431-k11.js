function k11(t, e) {
  return t + e * rra;
}
function Zvh(t) {
  return t & ira;
}
function w11(t) {
  return (t - (t & ira)) / rra;
}
function Zia(t, e, n) {
  let i = [];
  for (let r = 0; r < t.childCount; r++) {
    let s = t.child(r);
    s.content.size && (s = s.copy(Zia(s.content, e, s))), s.isInline && (s = e(s, n, r)), i.push(s);
  }
  return xp.fromArray(i);
}
function Jia(t, e, n) {
  let i = t.resolve(e),
    r = n - e,
    s = i.depth;
  for (; r > 0 && s > 0 && i.indexAfter(s) == i.node(s).childCount;) s--, r--;
  if (r > 0) {
    let o = i.node(s).maybeChild(i.indexAfter(s));
    for (; r > 0;) {
      if (!o || o.isLeaf) return !0;
      o = o.firstChild, r--;
    }
  }
  return !1;
}
function C11(t, e, n, i) {
  let r = [],
    s = [],
    o,
    a;
  t.doc.nodesBetween(e, n, (l, c, u) => {
    if (!l.isInline) return;
    let d = l.marks;
    if (!i.isInSet(d) && u.type.allowsMarkType(i.type)) {
      let h = Math.max(c, e),
        p = Math.min(c + l.nodeSize, n),
        f = i.addToSet(d);
      for (let g = 0; g < d.length; g++) d[g].isInSet(f) || (o && o.to == h && o.mark.eq(d[g]) ? o.to = p : r.push(o = new cUt(h, p, d[g])));
      a && a.to == h ? a.to = p : s.push(a = new gDr(h, p, i));
    }
  }), r.forEach(l => t.step(l)), s.forEach(l => t.step(l));
}
function T11(t, e, n, i) {
  let r = [],
    s = 0;
  t.doc.nodesBetween(e, n, (o, a) => {
    if (!o.isInline) return;
    s++;
    let l = null;
    if (i instanceof zia) {
      let c = o.marks,
        u;
      for (; u = i.isInSet(c);) (l || (l = [])).push(u), c = u.removeFromSet(c);
    } else i ? i.isInSet(o.marks) && (l = [i]) : l = o.marks;
    if (l && l.length) {
      let c = Math.min(a + o.nodeSize, n);
      for (let u = 0; u < l.length; u++) {
        let d = l[u],
          h;
        for (let p = 0; p < r.length; p++) {
          let f = r[p];
          f.step == s - 1 && d.eq(r[p].style) && (h = f);
        }
        h ? (h.to = c, h.step = s) : r.push({
          style: d,
          from: Math.max(a, e),
          to: c,
          step: s
        });
      }
    }
  }), r.forEach(o => t.step(new cUt(o.from, o.to, o.style)));
}
function era(t, e, n, i = n.contentMatch, r = !0) {
  let s = t.doc.nodeAt(e),
    o = [],
    a = e + 1;
  for (let l = 0; l < s.childCount; l++) {
    let c = s.child(l),
      u = a + c.nodeSize,
      d = i.matchType(c.type);
    if (!d) o.push(new n_e(a, u, Eg.empty));else {
      i = d;
      for (let h = 0; h < c.marks.length; h++) n.allowsMarkType(c.marks[h].type) || t.step(new cUt(a, u, c.marks[h]));
      if (r && c.isText && n.whitespace != "pre") {
        let h,
          p = /\r?\n|\r/g,
          f;
        for (; h = p.exec(c.text);) f || (f = new Eg(xp.from(n.schema.text(" ", n.allowedMarks(c.marks))), 0, 0)), o.push(new n_e(a + h.index, a + h.index + h[0].length, f));
      }
    }
    a = u;
  }
  if (!i.validEnd) {
    let l = i.fillBefore(xp.empty, !0);
    t.replace(a, a, new Eg(l, 0, 0));
  }
  for (let l = o.length - 1; l >= 0; l--) t.step(o[l]);
}
function E11(t, e, n) {
  return (e == 0 || t.canReplace(e, t.childCount)) && (n == t.childCount || t.canReplace(0, n));
}
function Iyn(t) {
  let n = t.parent.content.cutByIndex(t.startIndex, t.endIndex);
  for (let i = t.depth, r = 0, s = 0;; --i) {
    let o = t.$from.node(i),
      a = t.$from.index(i) + r,
      l = t.$to.indexAfter(i) - s;
    if (i < t.depth && o.canReplace(a, l, n)) return i;
    if (i == 0 || o.type.spec.isolating || !E11(o, a, l)) break;
    a && (r = 1), l < o.childCount && (s = 1);
  }
  return null;
}
function I11(t, e, n) {
  let {
      $from: i,
      $to: r,
      depth: s
    } = e,
    o = i.before(s + 1),
    a = r.after(s + 1),
    l = o,
    c = a,
    u = xp.empty,
    d = 0;
  for (let f = s, g = !1; f > n; f--) g || i.index(f) > 0 ? (g = !0, u = xp.from(i.node(f).copy(u)), d++) : l--;
  let h = xp.empty,
    p = 0;
  for (let f = s, g = !1; f > n; f--) g || r.after(f + 1) < r.end(f) ? (g = !0, h = xp.from(r.node(f).copy(h)), p++) : c++;
  t.step(new _he(l, c, o, a, new Eg(u.append(h), d, p), u.size - d, !0));
}
function tra(t, e, n = null, i = t) {
  let r = x11(t, e),
    s = r && A11(i, e);
  return s ? r.map(Jvh).concat({
    type: e,
    attrs: n
  }).concat(s.map(Jvh)) : null;
}
function Jvh(t) {
  return {
    type: t,
    attrs: null
  };
}
function x11(t, e) {
  let {
      parent: n,
      startIndex: i,
      endIndex: r
    } = t,
    s = n.contentMatchAt(i).findWrapping(e);
  if (!s) return null;
  let o = s.length ? s[0] : e;
  return n.canReplaceWith(i, r, o) ? s : null;
}
function A11(t, e) {
  let {
      parent: n,
      startIndex: i,
      endIndex: r
    } = t,
    s = n.child(i),
    o = e.contentMatch.findWrapping(s.type);
  if (!o) return null;
  let l = (o.length ? o[o.length - 1] : e).contentMatch;
  for (let c = i; l && c < r; c++) l = l.matchType(n.child(c).type);
  return !l || !l.validEnd ? null : o;
}
function R11(t, e, n) {
  let i = xp.empty;
  for (let o = n.length - 1; o >= 0; o--) {
    if (i.size) {
      let a = n[o].type.contentMatch.matchFragment(i);
      if (!a || !a.validEnd) throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    i = xp.from(n[o].type.create(n[o].attrs, i));
  }
  let r = e.start,
    s = e.end;
  t.step(new _he(r, s, r, s, new Eg(i, 0, 0), n.length, !0));
}
function P11(t, e, n, i, r) {
  if (!i.isTextblock) throw new RangeError("Type given to setBlockType should be a textblock");
  let s = t.steps.length;
  t.doc.nodesBetween(e, n, (o, a) => {
    let l = typeof r == "function" ? r(o) : r;
    if (o.isTextblock && !o.hasMarkup(i, l) && M11(t.doc, t.mapping.slice(s).map(a), i)) {
      let c = null;
      if (i.schema.linebreakReplacement) {
        let p = i.whitespace == "pre",
          f = !!i.contentMatch.matchType(i.schema.linebreakReplacement);
        p && !f ? c = !1 : !p && f && (c = !0);
      }
      c === !1 && t_h(t, o, a, s), era(t, t.mapping.slice(s).map(a, 1), i, void 0, c === null);
      let u = t.mapping.slice(s),
        d = u.map(a, 1),
        h = u.map(a + o.nodeSize, 1);
      return t.step(new _he(d, h, d + 1, h - 1, new Eg(xp.from(i.create(l, null, o.marks)), 0, 0), 1, !0)), c === !0 && e_h(t, o, a, s), !1;
    }
  });
}
function e_h(t, e, n, i) {
  e.forEach((r, s) => {
    if (r.isText) {
      let o,
        a = /\r?\n|\r/g;
      for (; o = a.exec(r.text);) {
        let l = t.mapping.slice(i).map(n + 1 + s + o.index);
        t.replaceWith(l, l + 1, e.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function t_h(t, e, n, i) {
  e.forEach((r, s) => {
    if (r.type == r.type.schema.linebreakReplacement) {
      let o = t.mapping.slice(i).map(n + 1 + s);
      t.replaceWith(o, o + 1, e.type.schema.text(`
`));
    }
  });
}
function M11(t, e, n) {
  let i = t.resolve(e),
    r = i.index();
  return i.parent.canReplaceWith(r, r + 1, n);
}
function D11(t, e, n, i, r) {
  let s = t.doc.nodeAt(e);
  if (!s) throw new RangeError("No node at given position");
  n || (n = s.type);
  let o = n.create(i, null, r || s.marks);
  if (s.isLeaf) return t.replaceWith(e, e + s.nodeSize, o);
  if (!n.validContent(s.content)) throw new RangeError("Invalid content for node type " + n.name);
  t.step(new _he(e, e + s.nodeSize, e + 1, e + s.nodeSize - 1, new Eg(xp.from(o), 0, 0), 1, !0));
}
function dit(t, e, n = 1, i) {
  let r = t.resolve(e),
    s = r.depth - n,
    o = i && i[i.length - 1] || r.parent;
  if (s < 0 || r.parent.type.spec.isolating || !r.parent.canReplace(r.index(), r.parent.childCount) || !o.type.validContent(r.parent.content.cutByIndex(r.index(), r.parent.childCount))) return !1;
  for (let c = r.depth - 1, u = n - 2; c > s; c--, u--) {
    let d = r.node(c),
      h = r.index(c);
    if (d.type.spec.isolating) return !1;
    let p = d.content.cutByIndex(h, d.childCount),
      f = i && i[u + 1];
    f && (p = p.replaceChild(0, f.type.create(f.attrs)));
    let g = i && i[u] || d;
    if (!d.canReplace(h + 1, d.childCount) || !g.type.validContent(p)) return !1;
  }
  let a = r.indexAfter(s),
    l = i && i[0];
  return r.node(s).canReplaceWith(a, a, l ? l.type : r.node(s + 1).type);
}
function N11(t, e, n = 1, i) {
  let r = t.doc.resolve(e),
    s = xp.empty,
    o = xp.empty;
  for (let a = r.depth, l = r.depth - n, c = n - 1; a > l; a--, c--) {
    s = xp.from(r.node(a).copy(s));
    let u = i && i[c];
    o = xp.from(u ? u.type.create(u.attrs, o) : r.node(a).copy(o));
  }
  t.step(new n_e(e, e, new Eg(s.append(o), n, n), !0));
}
function bSt(t, e) {
  let n = t.resolve(e),
    i = n.index();
  return n_h(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(i, i + 1);
}
function L11(t, e) {
  e.content.size || t.type.compatibleContent(e.type);
  let n = t.contentMatchAt(t.childCount),
    {
      linebreakReplacement: i
    } = t.type.schema;
  for (let r = 0; r < e.childCount; r++) {
    let s = e.child(r),
      o = s.type == i ? t.type.schema.nodes.text : s.type;
    if (n = n.matchType(o), !n || !t.type.allowsMarks(s.marks)) return !1;
  }
  return n.validEnd;
}
function n_h(t, e) {
  return !!(t && e && !t.isLeaf && L11(t, e));
}
function hDr(t, e, n = -1) {
  let i = t.resolve(e);
  for (let r = i.depth;; r--) {
    let s,
      o,
      a = i.index(r);
    if (r == i.depth ? (s = i.nodeBefore, o = i.nodeAfter) : n > 0 ? (s = i.node(r + 1), a++, o = i.node(r).maybeChild(a)) : (s = i.node(r).maybeChild(a - 1), o = i.node(r + 1)), s && !s.isTextblock && n_h(s, o) && i.node(r).canReplace(a, a + 1)) return e;
    if (r == 0) break;
    e = n < 0 ? i.before(r) : i.after(r);
  }
}
function O11(t, e, n) {
  let i = null,
    {
      linebreakReplacement: r
    } = t.doc.type.schema,
    s = t.doc.resolve(e - n),
    o = s.node().type;
  if (r && o.inlineContent) {
    let u = o.whitespace == "pre",
      d = !!o.contentMatch.matchType(r);
    u && !d ? i = !1 : !u && d && (i = !0);
  }
  let a = t.steps.length;
  if (i === !1) {
    let u = t.doc.resolve(e + n);
    t_h(t, u.node(), u.before(), a);
  }
  o.inlineContent && era(t, e + n - 1, o, s.node().contentMatchAt(s.index()), i == null);
  let l = t.mapping.slice(a),
    c = l.map(e - n);
  if (t.step(new n_e(c, l.map(e + n, -1), Eg.empty, !0)), i === !0) {
    let u = t.doc.resolve(c);
    e_h(t, u.node(), u.before(), t.steps.length);
  }
  return t;
}
function F11(t, e, n) {
  let i = t.resolve(e);
  if (i.parent.canReplaceWith(i.index(), i.index(), n)) return e;
  if (i.parentOffset == 0) for (let r = i.depth - 1; r >= 0; r--) {
    let s = i.index(r);
    if (i.node(r).canReplaceWith(s, s, n)) return i.before(r + 1);
    if (s > 0) return null;
  }
  if (i.parentOffset == i.parent.content.size) for (let r = i.depth - 1; r >= 0; r--) {
    let s = i.indexAfter(r);
    if (i.node(r).canReplaceWith(s, s, n)) return i.after(r + 1);
    if (s < i.node(r).childCount) return null;
  }
  return null;
}
function i_h(t, e, n) {
  let i = t.resolve(e);
  if (!n.content.size) return e;
  let r = n.content;
  for (let s = 0; s < n.openStart; s++) r = r.firstChild.content;
  for (let s = 1; s <= (n.openStart == 0 && n.size ? 2 : 1); s++) for (let o = i.depth; o >= 0; o--) {
    let a = o == i.depth ? 0 : i.pos <= (i.start(o + 1) + i.end(o + 1)) / 2 ? -1 : 1,
      l = i.index(o) + (a > 0 ? 1 : 0),
      c = i.node(o),
      u = !1;
    if (s == 1) u = c.canReplace(l, l, r);else {
      let d = c.contentMatchAt(l).findWrapping(r.firstChild.type);
      u = d && c.canReplaceWith(l, l, d[0]);
    }
    if (u) return a == 0 ? i.pos : a < 0 ? i.before(o + 1) : i.after(o + 1);
  }
  return null;
}
function pDr(t, e, n = e, i = Eg.empty) {
  if (e == n && !i.size) return null;
  let r = t.resolve(e),
    s = t.resolve(n);
  return r_h(r, s, i) ? new n_e(e, n, i) : new u_h(r, s, i).fit();
}
function r_h(t, e, n) {
  return !n.openStart && !n.openEnd && t.start() == e.start() && t.parent.canReplace(t.index(), e.index(), n.content);
}
function Yui(t, e, n) {
  return e == 0 ? t.cutByIndex(n, t.childCount) : t.replaceChild(0, t.firstChild.copy(Yui(t.firstChild.content, e - 1, n)));
}
function Xui(t, e, n) {
  return e == 0 ? t.append(n) : t.replaceChild(t.childCount - 1, t.lastChild.copy(Xui(t.lastChild.content, e - 1, n)));
}
function s_h(t, e) {
  for (let n = 0; n < e; n++) t = t.firstChild.content;
  return t;
}
function o_h(t, e, n) {
  if (e <= 0) return t;
  let i = t.content;
  return e > 1 && (i = i.replaceChild(0, o_h(i.firstChild, e - 1, i.childCount == 1 ? n - 1 : 0))), e > 0 && (i = t.type.contentMatch.fillBefore(i).append(i), n <= 0 && (i = i.append(t.type.contentMatch.matchFragment(i).fillBefore(xp.empty, !0)))), t.copy(i);
}
function nra(t, e, n, i, r) {
  let s = t.node(e),
    o = r ? t.indexAfter(e) : t.index(e);
  if (o == s.childCount && !n.compatibleContent(s.type)) return null;
  let a = i.fillBefore(s.content, !0, o);
  return a && !B11(n, s.content, o) ? a : null;
}
function B11(t, e, n) {
  for (let i = n; i < e.childCount; i++) if (!t.allowsMarks(e.child(i).marks)) return !0;
  return !1;
}
function U11(t) {
  return t.spec.defining || t.spec.definingForContent;
}
function a_h(t, e) {
  for (let n = 0;; n++) {
    let i = e < 0 ? t.firstChild : t.lastChild;
    if (!i || i.isAtom) return n;
    t = i.content;
  }
}
function j11(t, e, n, i) {
  if (!i.size) return t.deleteRange(e, n);
  let r = t.doc.resolve(e),
    s = t.doc.resolve(n);
  if (r_h(r, s, i)) return t.step(new n_e(e, n, i));
  let o = c_h(r, s);
  o[o.length - 1] == 0 && o.pop();
  let a = -(r.depth + 1);
  o.unshift(a);
  for (let h = r.depth, p = r.pos - 1; h > 0; h--, p--) {
    let f = r.node(h).type.spec;
    if (f.defining || f.definingAsContext || f.isolating) break;
    o.indexOf(h) > -1 ? a = h : r.before(h) == p && o.splice(1, 0, -h);
  }
  let l = o.indexOf(a),
    c = [],
    u = i.openStart;
  for (let h = i.content, p = 0;; p++) {
    let f = h.firstChild;
    if (c.push(f), p == i.openStart) break;
    h = f.content;
  }
  for (let h = u - 1; h >= 0; h--) {
    let p = c[h],
      f = U11(p.type);
    if (f && !p.sameMarkup(r.node(Math.abs(a) - 1))) u = h;else if (f || !p.type.isTextblock) break;
  }
  for (let h = i.openStart; h >= 0; h--) {
    let p = (h + u + 1) % (i.openStart + 1),
      f = c[p];
    if (f) for (let g = 0; g < o.length; g++) {
      let _ = o[(g + l) % o.length],
        b = !0;
      _ < 0 && (b = !1, _ = -_);
      let y = r.node(_ - 1),
        S = r.index(_ - 1);
      if (y.canReplaceWith(S, S, f.type, f.marks)) return t.replace(r.before(_), b ? s.after(_) : n, new Eg(l_h(i.content, 0, i.openStart, p), p, i.openEnd));
    }
  }
  let d = t.steps.length;
  for (let h = o.length - 1; h >= 0 && (t.replace(e, n, i), !(t.steps.length > d)); h--) {
    let p = o[h];
    p < 0 || (e = r.before(p), n = s.after(p));
  }
}
function l_h(t, e, n, i, r) {
  if (e < n) {
    let s = t.firstChild;
    t = t.replaceChild(0, s.copy(l_h(s.content, e + 1, n, i, s)));
  }
  if (e > i) {
    let s = r.contentMatchAt(0),
      o = s.fillBefore(t).append(t);
    t = o.append(s.matchFragment(o).fillBefore(xp.empty, !0));
  }
  return t;
}
function $11(t, e, n, i) {
  if (!i.isInline && e == n && t.doc.resolve(e).parent.content.size) {
    let r = F11(t.doc, e, i.type);
    r != null && (e = n = r);
  }
  t.replaceRange(e, n, new Eg(xp.from(i), 0, 0));
}
function H11(t, e, n) {
  let i = t.doc.resolve(e),
    r = t.doc.resolve(n);
  if (i.parent.isTextblock && r.parent.isTextblock && i.start() != r.start() && i.parentOffset == 0 && r.parentOffset == 0) {
    let o = i.sharedDepth(n),
      a = !1;
    for (let l = i.depth; l > o; l--) i.node(l).type.spec.isolating && (a = !0);
    for (let l = r.depth; l > o; l--) r.node(l).type.spec.isolating && (a = !0);
    if (!a) {
      for (let l = i.depth; l > 0 && e == i.start(l); l--) e = i.before(l);
      for (let l = r.depth; l > 0 && n == r.start(l); l--) n = r.before(l);
      i = t.doc.resolve(e), r = t.doc.resolve(n);
    }
  }
  let s = c_h(i, r);
  for (let o = 0; o < s.length; o++) {
    let a = s[o],
      l = o == s.length - 1;
    if (l && a == 0 || i.node(a).type.contentMatch.validEnd) return t.delete(i.start(a), r.end(a));
    if (a > 0 && (l || i.node(a - 1).canReplace(i.index(a - 1), r.indexAfter(a - 1)))) return t.delete(i.before(a), r.after(a));
  }
  for (let o = 1; o <= i.depth && o <= r.depth; o++) if (e - i.start(o) == i.depth - o && n > i.end(o) && r.end(o) - n != r.depth - o && i.start(o - 1) == r.start(o - 1) && i.node(o - 1).canReplace(i.index(o - 1), r.index(o - 1))) return t.delete(i.before(o), n);
  t.delete(e, n);
}
function c_h(t, e) {
  let n = [],
    i = Math.min(t.depth, e.depth);
  for (let r = i; r >= 0; r--) {
    let s = t.start(r);
    if (s < t.pos - (t.depth - r) || e.end(r) > e.pos + (e.depth - r) || t.node(r).type.spec.isolating || e.node(r).type.spec.isolating) break;
    (s == e.start(r) || r == t.depth && r == e.depth && t.parent.inlineContent && e.parent.inlineContent && r && e.start(r - 1) == s - 1) && n.push(r);
  }
  return n;
}