function Ltf(e, t) {
  return e + t * zfs;
}
function Spl(e) {
  return e & qfs;
}
function Ntf(e) {
  return (e - (e & qfs)) / zfs;
}
function Hfs(e, t, n) {
  let i = [];
  for (let r = 0; r < e.childCount; r++) {
    let s = e.child(r);
    s.content.size && (s = s.copy(Hfs(s.content, t, s))), s.isInline && (s = t(s, n, r)), i.push(s);
  }
  return jd.fromArray(i);
}
function Wfs(e, t, n) {
  let i = e.resolve(t),
    r = n - t,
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
function Otf(e, t, n, i) {
  let r = [],
    s = [],
    o,
    a;
  e.doc.nodesBetween(t, n, (c, l, u) => {
    if (!c.isInline) return;
    let h = c.marks;
    if (!i.isInSet(h) && u.type.allowsMarkType(i.type)) {
      let p = Math.max(l, t),
        g = Math.min(l + c.nodeSize, n),
        f = i.addToSet(h);
      for (let v = 0; v < h.length; v++) h[v].isInSet(f) || (o && o.to == p && o.mark.eq(h[v]) ? o.to = g : r.push(o = new Gvt(p, g, h[v])));
      a && a.to == p ? a.to = g : s.push(a = new NIi(p, g, i));
    }
  }), r.forEach(c => e.step(c)), s.forEach(c => e.step(c));
}
function Ftf(e, t, n, i) {
  let r = [],
    s = 0;
  e.doc.nodesBetween(t, n, (o, a) => {
    if (!o.isInline) return;
    s++;
    let c = null;
    if (i instanceof Nfs) {
      let l = o.marks,
        u;
      for (; u = i.isInSet(l);) (c || (c = [])).push(u), l = u.removeFromSet(l);
    } else i ? i.isInSet(o.marks) && (c = [i]) : c = o.marks;
    if (c && c.length) {
      let l = Math.min(a + o.nodeSize, n);
      for (let u = 0; u < c.length; u++) {
        let h = c[u],
          p;
        for (let g = 0; g < r.length; g++) {
          let f = r[g];
          f.step == s - 1 && h.eq(r[g].style) && (p = f);
        }
        p ? (p.to = l, p.step = s) : r.push({
          style: h,
          from: Math.max(a, t),
          to: l,
          step: s
        });
      }
    }
  }), r.forEach(o => e.step(new Gvt(o.from, o.to, o.style)));
}
function Gfs(e, t, n, i = n.contentMatch, r = !0) {
  let s = e.doc.nodeAt(t),
    o = [],
    a = t + 1;
  for (let c = 0; c < s.childCount; c++) {
    let l = s.child(c),
      u = a + l.nodeSize,
      h = i.matchType(l.type);
    if (!h) o.push(new Rse(a, u, gm.empty));else {
      i = h;
      for (let p = 0; p < l.marks.length; p++) n.allowsMarkType(l.marks[p].type) || e.step(new Gvt(a, u, l.marks[p]));
      if (r && l.isText && n.whitespace != "pre") {
        let p,
          g = /\r?\n|\r/g,
          f;
        for (; p = g.exec(l.text);) f || (f = new gm(jd.from(n.schema.text(" ", n.allowedMarks(l.marks))), 0, 0)), o.push(new Rse(a + p.index, a + p.index + p[0].length, f));
      }
    }
    a = u;
  }
  if (!i.validEnd) {
    let c = i.fillBefore(jd.empty, !0);
    e.replace(a, a, new gm(c, 0, 0));
  }
  for (let c = o.length - 1; c >= 0; c--) e.step(o[c]);
}
function Btf(e, t, n) {
  return (t == 0 || e.canReplace(t, e.childCount)) && (n == e.childCount || e.canReplace(0, n));
}
function b6t(e) {
  let n = e.parent.content.cutByIndex(e.startIndex, e.endIndex);
  for (let i = e.depth, r = 0, s = 0;; --i) {
    let o = e.$from.node(i),
      a = e.$from.index(i) + r,
      c = e.$to.indexAfter(i) - s;
    if (i < e.depth && o.canReplace(a, c, n)) return i;
    if (i == 0 || o.type.spec.isolating || !Btf(o, a, c)) break;
    a && (r = 1), c < o.childCount && (s = 1);
  }
  return null;
}
function Utf(e, t, n) {
  let {
      $from: i,
      $to: r,
      depth: s
    } = t,
    o = i.before(s + 1),
    a = r.after(s + 1),
    c = o,
    l = a,
    u = jd.empty,
    h = 0;
  for (let f = s, v = !1; f > n; f--) v || i.index(f) > 0 ? (v = !0, u = jd.from(i.node(f).copy(u)), h++) : c--;
  let p = jd.empty,
    g = 0;
  for (let f = s, v = !1; f > n; f--) v || r.after(f + 1) < r.end(f) ? (v = !0, p = jd.from(r.node(f).copy(p)), g++) : l++;
  e.step(new Ree(c, l, o, a, new gm(u.append(p), h, g), u.size - h, !0));
}
function jfs(e, t, n = null, i = e) {
  let r = $tf(e, t),
    s = r && Htf(i, t);
  return s ? r.map(kpl).concat({
    type: t,
    attrs: n
  }).concat(s.map(kpl)) : null;
}
function kpl(e) {
  return {
    type: e,
    attrs: null
  };
}
function $tf(e, t) {
  let {
      parent: n,
      startIndex: i,
      endIndex: r
    } = e,
    s = n.contentMatchAt(i).findWrapping(t);
  if (!s) return null;
  let o = s.length ? s[0] : t;
  return n.canReplaceWith(i, r, o) ? s : null;
}
function Htf(e, t) {
  let {
      parent: n,
      startIndex: i,
      endIndex: r
    } = e,
    s = n.child(i),
    o = t.contentMatch.findWrapping(s.type);
  if (!o) return null;
  let c = (o.length ? o[o.length - 1] : t).contentMatch;
  for (let l = i; c && l < r; l++) c = c.matchType(n.child(l).type);
  return !c || !c.validEnd ? null : o;
}
function Wtf(e, t, n) {
  let i = jd.empty;
  for (let o = n.length - 1; o >= 0; o--) {
    if (i.size) {
      let a = n[o].type.contentMatch.matchFragment(i);
      if (!a || !a.validEnd) throw new RangeError("Wrapper type given to Transform.wrap does not form valid content of its parent wrapper");
    }
    i = jd.from(n[o].type.create(n[o].attrs, i));
  }
  let r = t.start,
    s = t.end;
  e.step(new Ree(r, s, r, s, new gm(i, 0, 0), n.length, !0));
}
function Gtf(e, t, n, i, r) {
  if (!i.isTextblock) throw new RangeError("Type given to setBlockType should be a textblock");
  let s = e.steps.length;
  e.doc.nodesBetween(t, n, (o, a) => {
    let c = typeof r == "function" ? r(o) : r;
    if (o.isTextblock && !o.hasMarkup(i, c) && jtf(e.doc, e.mapping.slice(s).map(a), i)) {
      let l = null;
      if (i.schema.linebreakReplacement) {
        let g = i.whitespace == "pre",
          f = !!i.contentMatch.matchType(i.schema.linebreakReplacement);
        g && !f ? l = !1 : !g && f && (l = !0);
      }
      l === !1 && Cpl(e, o, a, s), Gfs(e, e.mapping.slice(s).map(a, 1), i, void 0, l === null);
      let u = e.mapping.slice(s),
        h = u.map(a, 1),
        p = u.map(a + o.nodeSize, 1);
      return e.step(new Ree(h, p, h + 1, p - 1, new gm(jd.from(i.create(c, null, o.marks)), 0, 0), 1, !0)), l === !0 && wpl(e, o, a, s), !1;
    }
  });
}
function wpl(e, t, n, i) {
  t.forEach((r, s) => {
    if (r.isText) {
      let o,
        a = /\r?\n|\r/g;
      for (; o = a.exec(r.text);) {
        let c = e.mapping.slice(i).map(n + 1 + s + o.index);
        e.replaceWith(c, c + 1, t.type.schema.linebreakReplacement.create());
      }
    }
  });
}
function Cpl(e, t, n, i) {
  t.forEach((r, s) => {
    if (r.type == r.type.schema.linebreakReplacement) {
      let o = e.mapping.slice(i).map(n + 1 + s);
      e.replaceWith(o, o + 1, t.type.schema.text(`
`));
    }
  });
}
function jtf(e, t, n) {
  let i = e.resolve(t),
    r = i.index();
  return i.parent.canReplaceWith(r, r + 1, n);
}
function Vtf(e, t, n, i, r) {
  let s = e.doc.nodeAt(t);
  if (!s) throw new RangeError("No node at given position");
  n || (n = s.type);
  let o = n.create(i, null, r || s.marks);
  if (s.isLeaf) return e.replaceWith(t, t + s.nodeSize, o);
  if (!n.validContent(s.content)) throw new RangeError("Invalid content for node type " + n.name);
  e.step(new Ree(t, t + s.nodeSize, t + 1, t + s.nodeSize - 1, new gm(jd.from(o), 0, 0), 1, !0));
}
function L6e(e, t, n = 1, i) {
  let r = e.resolve(t),
    s = r.depth - n,
    o = i && i[i.length - 1] || r.parent;
  if (s < 0 || r.parent.type.spec.isolating || !r.parent.canReplace(r.index(), r.parent.childCount) || !o.type.validContent(r.parent.content.cutByIndex(r.index(), r.parent.childCount))) return !1;
  for (let l = r.depth - 1, u = n - 2; l > s; l--, u--) {
    let h = r.node(l),
      p = r.index(l);
    if (h.type.spec.isolating) return !1;
    let g = h.content.cutByIndex(p, h.childCount),
      f = i && i[u + 1];
    f && (g = g.replaceChild(0, f.type.create(f.attrs)));
    let v = i && i[u] || h;
    if (!h.canReplace(p + 1, h.childCount) || !v.type.validContent(g)) return !1;
  }
  let a = r.indexAfter(s),
    c = i && i[0];
  return r.node(s).canReplaceWith(a, a, c ? c.type : r.node(s + 1).type);
}
function qtf(e, t, n = 1, i) {
  let r = e.doc.resolve(t),
    s = jd.empty,
    o = jd.empty;
  for (let a = r.depth, c = r.depth - n, l = n - 1; a > c; a--, l--) {
    s = jd.from(r.node(a).copy(s));
    let u = i && i[l];
    o = jd.from(u ? u.type.create(u.attrs, o) : r.node(a).copy(o));
  }
  e.step(new Rse(t, t, new gm(s.append(o), n, n), !0));
}
function iZe(e, t) {
  let n = e.resolve(t),
    i = n.index();
  return Tpl(n.nodeBefore, n.nodeAfter) && n.parent.canReplace(i, i + 1);
}
function ztf(e, t) {
  t.content.size || e.type.compatibleContent(t.type);
  let n = e.contentMatchAt(e.childCount),
    {
      linebreakReplacement: i
    } = e.type.schema;
  for (let r = 0; r < t.childCount; r++) {
    let s = t.child(r),
      o = s.type == i ? e.type.schema.nodes.text : s.type;
    if (n = n.matchType(o), !n || !e.type.allowsMarks(s.marks)) return !1;
  }
  return n.validEnd;
}
function Tpl(e, t) {
  return !!(e && t && !e.isLeaf && ztf(e, t));
}
function MIi(e, t, n = -1) {
  let i = e.resolve(t);
  for (let r = i.depth;; r--) {
    let s,
      o,
      a = i.index(r);
    if (r == i.depth ? (s = i.nodeBefore, o = i.nodeAfter) : n > 0 ? (s = i.node(r + 1), a++, o = i.node(r).maybeChild(a)) : (s = i.node(r).maybeChild(a - 1), o = i.node(r + 1)), s && !s.isTextblock && Tpl(s, o) && i.node(r).canReplace(a, a + 1)) return t;
    if (r == 0) break;
    t = n < 0 ? i.before(r) : i.after(r);
  }
}
function Ktf(e, t, n) {
  let i = null,
    {
      linebreakReplacement: r
    } = e.doc.type.schema,
    s = e.doc.resolve(t - n),
    o = s.node().type;
  if (r && o.inlineContent) {
    let u = o.whitespace == "pre",
      h = !!o.contentMatch.matchType(r);
    u && !h ? i = !1 : !u && h && (i = !0);
  }
  let a = e.steps.length;
  if (i === !1) {
    let u = e.doc.resolve(t + n);
    Cpl(e, u.node(), u.before(), a);
  }
  o.inlineContent && Gfs(e, t + n - 1, o, s.node().contentMatchAt(s.index()), i == null);
  let c = e.mapping.slice(a),
    l = c.map(t - n);
  if (e.step(new Rse(l, c.map(t + n, -1), gm.empty, !0)), i === !0) {
    let u = e.doc.resolve(l);
    wpl(e, u.node(), u.before(), e.steps.length);
  }
  return e;
}
function Ytf(e, t, n) {
  let i = e.resolve(t);
  if (i.parent.canReplaceWith(i.index(), i.index(), n)) return t;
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
function Epl(e, t, n) {
  let i = e.resolve(t);
  if (!n.content.size) return t;
  let r = n.content;
  for (let s = 0; s < n.openStart; s++) r = r.firstChild.content;
  for (let s = 1; s <= (n.openStart == 0 && n.size ? 2 : 1); s++) for (let o = i.depth; o >= 0; o--) {
    let a = o == i.depth ? 0 : i.pos <= (i.start(o + 1) + i.end(o + 1)) / 2 ? -1 : 1,
      c = i.index(o) + (a > 0 ? 1 : 0),
      l = i.node(o),
      u = !1;
    if (s == 1) u = l.canReplace(c, c, r);else {
      let h = l.contentMatchAt(c).findWrapping(r.firstChild.type);
      u = h && l.canReplaceWith(c, c, h[0]);
    }
    if (u) return a == 0 ? i.pos : a < 0 ? i.before(o + 1) : i.after(o + 1);
  }
  return null;
}
function DIi(e, t, n = t, i = gm.empty) {
  if (t == n && !i.size) return null;
  let r = e.resolve(t),
    s = e.resolve(n);
  return Ipl(r, s, i) ? new Rse(t, n, i) : new Ppl(r, s, i).fit();
}
function Ipl(e, t, n) {
  return !n.openStart && !n.openEnd && e.start() == t.start() && e.parent.canReplace(e.index(), t.index(), n.content);
}
function bCn(e, t, n) {
  return t == 0 ? e.cutByIndex(n, e.childCount) : e.replaceChild(0, e.firstChild.copy(bCn(e.firstChild.content, t - 1, n)));
}
function yCn(e, t, n) {
  return t == 0 ? e.append(n) : e.replaceChild(e.childCount - 1, e.lastChild.copy(yCn(e.lastChild.content, t - 1, n)));
}
function xpl(e, t) {
  for (let n = 0; n < t; n++) e = e.firstChild.content;
  return e;
}
function Apl(e, t, n) {
  if (t <= 0) return e;
  let i = e.content;
  return t > 1 && (i = i.replaceChild(0, Apl(i.firstChild, t - 1, i.childCount == 1 ? n - 1 : 0))), t > 0 && (i = e.type.contentMatch.fillBefore(i).append(i), n <= 0 && (i = i.append(e.type.contentMatch.matchFragment(i).fillBefore(jd.empty, !0)))), e.copy(i);
}
function Vfs(e, t, n, i, r) {
  let s = e.node(t),
    o = r ? e.indexAfter(t) : e.index(t);
  if (o == s.childCount && !n.compatibleContent(s.type)) return null;
  let a = i.fillBefore(s.content, !0, o);
  return a && !Xtf(n, s.content, o) ? a : null;
}
function Xtf(e, t, n) {
  for (let i = n; i < t.childCount; i++) if (!e.allowsMarks(t.child(i).marks)) return !0;
  return !1;
}
function Ztf(e) {
  return e.spec.defining || e.spec.definingForContent;
}
function Rpl(e, t) {
  for (let n = 0;; n++) {
    let i = t < 0 ? e.firstChild : e.lastChild;
    if (!i || i.isAtom) return n;
    e = i.content;
  }
}
function Qtf(e, t, n, i) {
  if (!i.size) return e.deleteRange(t, n);
  let r = e.doc.resolve(t),
    s = e.doc.resolve(n);
  if (Ipl(r, s, i)) return e.step(new Rse(t, n, i));
  let o = Dpl(r, s);
  o[o.length - 1] == 0 && o.pop();
  let a = -(r.depth + 1);
  o.unshift(a);
  for (let p = r.depth, g = r.pos - 1; p > 0; p--, g--) {
    let f = r.node(p).type.spec;
    if (f.defining || f.definingAsContext || f.isolating) break;
    o.indexOf(p) > -1 ? a = p : r.before(p) == g && o.splice(1, 0, -p);
  }
  let c = o.indexOf(a),
    l = [],
    u = i.openStart;
  for (let p = i.content, g = 0;; g++) {
    let f = p.firstChild;
    if (l.push(f), g == i.openStart) break;
    p = f.content;
  }
  for (let p = u - 1; p >= 0; p--) {
    let g = l[p],
      f = Ztf(g.type);
    if (f && !g.sameMarkup(r.node(Math.abs(a) - 1))) u = p;else if (f || !g.type.isTextblock) break;
  }
  for (let p = i.openStart; p >= 0; p--) {
    let g = (p + u + 1) % (i.openStart + 1),
      f = l[g];
    if (f) for (let v = 0; v < o.length; v++) {
      let b = o[(v + c) % o.length],
        y = !0;
      b < 0 && (y = !1, b = -b);
      let w = r.node(b - 1),
        E = r.index(b - 1);
      if (w.canReplaceWith(E, E, f.type, f.marks)) return e.replace(r.before(b), y ? s.after(b) : n, new gm(Mpl(i.content, 0, i.openStart, g), g, i.openEnd));
    }
  }
  let h = e.steps.length;
  for (let p = o.length - 1; p >= 0 && (e.replace(t, n, i), !(e.steps.length > h)); p--) {
    let g = o[p];
    g < 0 || (t = r.before(g), n = s.after(g));
  }
}
function Mpl(e, t, n, i, r) {
  if (t < n) {
    let s = e.firstChild;
    e = e.replaceChild(0, s.copy(Mpl(s.content, t + 1, n, i, s)));
  }
  if (t > i) {
    let s = r.contentMatchAt(0),
      o = s.fillBefore(e).append(e);
    e = o.append(s.matchFragment(o).fillBefore(jd.empty, !0));
  }
  return e;
}
function Jtf(e, t, n, i) {
  if (!i.isInline && t == n && e.doc.resolve(t).parent.content.size) {
    let r = Ytf(e.doc, t, i.type);
    r != null && (t = n = r);
  }
  e.replaceRange(t, n, new gm(jd.from(i), 0, 0));
}
function enf(e, t, n) {
  let i = e.doc.resolve(t),
    r = e.doc.resolve(n);
  if (i.parent.isTextblock && r.parent.isTextblock && i.start() != r.start() && i.parentOffset == 0 && r.parentOffset == 0) {
    let o = i.sharedDepth(n),
      a = !1;
    for (let c = i.depth; c > o; c--) i.node(c).type.spec.isolating && (a = !0);
    for (let c = r.depth; c > o; c--) r.node(c).type.spec.isolating && (a = !0);
    if (!a) {
      for (let c = i.depth; c > 0 && t == i.start(c); c--) t = i.before(c);
      for (let c = r.depth; c > 0 && n == r.start(c); c--) n = r.before(c);
      i = e.doc.resolve(t), r = e.doc.resolve(n);
    }
  }
  let s = Dpl(i, r);
  for (let o = 0; o < s.length; o++) {
    let a = s[o],
      c = o == s.length - 1;
    if (c && a == 0 || i.node(a).type.contentMatch.validEnd) return e.delete(i.start(a), r.end(a));
    if (a > 0 && (c || i.node(a - 1).canReplace(i.index(a - 1), r.indexAfter(a - 1)))) return e.delete(i.before(a), r.after(a));
  }
  for (let o = 1; o <= i.depth && o <= r.depth; o++) if (t - i.start(o) == i.depth - o && n > i.end(o) && r.end(o) - n != r.depth - o && i.start(o - 1) == r.start(o - 1) && i.node(o - 1).canReplace(i.index(o - 1), r.index(o - 1))) return e.delete(i.before(o), n);
  e.delete(t, n);
}
function Dpl(e, t) {
  let n = [],
    i = Math.min(e.depth, t.depth);
  for (let r = i; r >= 0; r--) {
    let s = e.start(r);
    if (s < e.pos - (e.depth - r) || t.end(r) > t.pos + (t.depth - r) || e.node(r).type.spec.isolating || t.node(r).type.spec.isolating) break;
    (s == t.start(r) || r == e.depth && r == t.depth && e.parent.inlineContent && t.parent.inlineContent && r && t.start(r - 1) == s - 1) && n.push(r);
  }
  return n;
}