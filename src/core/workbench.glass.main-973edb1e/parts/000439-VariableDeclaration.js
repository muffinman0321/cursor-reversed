var o3r,
  fsa,
  Qbh,
  Zbh,
  gsa,
  vsa,
  _sa,
  Jbh,
  eyh,
  tyh,
  bsa,
  ysa,
  Ssa,
  ksa,
  wsa,
  nyh,
  Csa,
  Tsa,
  Esa,
  a3r,
  Isa,
  fit,
  iyh,
  zS1,
  xsa = L({
    "index.js"() {
      E(), hit(), ORe(), R0(), o3r = (t, e) => t.selection.empty ? !1 : (e && e(t.tr.deleteSelection().scrollIntoView()), !0), fsa = (t, e, n) => {
        let i = qbh(t, n);
        if (!i) return !1;
        let r = dsa(i);
        if (!r) {
          let o = i.blockRange(),
            a = o && Iyn(o);
          return a == null ? !1 : (e && e(t.tr.lift(o, a).scrollIntoView()), !0);
        }
        let s = r.nodeBefore;
        if (Kbh(t, r, e, -1)) return !0;
        if (i.parent.content.size == 0 && (zyn(s, "end") || O1.isSelectable(s))) for (let o = i.depth;; o--) {
          let a = pDr(t.doc, i.before(o), i.after(o), Eg.empty);
          if (a && a.slice.size < a.to - a.from) {
            if (e) {
              let l = t.tr.step(a);
              l.setSelection(zyn(s, "end") ? kS.findFrom(l.doc.resolve(l.mapping.map(r.pos, -1)), -1) : O1.create(l.doc, r.pos - s.nodeSize)), e(l.scrollIntoView());
            }
            return !0;
          }
          if (o == 1 || i.node(o - 1).childCount > 1) break;
        }
        return s.isAtom && r.depth == i.depth - 1 ? (e && e(t.tr.delete(r.pos - s.nodeSize, r.pos).scrollIntoView()), !0) : !1;
      }, Qbh = (t, e, n) => {
        let i = qbh(t, n);
        if (!i) return !1;
        let r = dsa(i);
        return r ? zbh(t, r, e) : !1;
      }, Zbh = (t, e, n) => {
        let i = Vbh(t, n);
        if (!i) return !1;
        let r = hsa(i);
        return r ? zbh(t, r, e) : !1;
      }, gsa = (t, e, n) => {
        let {
            $head: i,
            empty: r
          } = t.selection,
          s = i;
        if (!r) return !1;
        if (i.parent.isTextblock) {
          if (n ? !n.endOfTextblock("backward", t) : i.parentOffset > 0) return !1;
          s = dsa(i);
        }
        let o = s && s.nodeBefore;
        return !o || !O1.isSelectable(o) ? !1 : (e && e(t.tr.setSelection(O1.create(t.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
      }, vsa = (t, e, n) => {
        let i = Vbh(t, n);
        if (!i) return !1;
        let r = hsa(i);
        if (!r) return !1;
        let s = r.nodeAfter;
        if (Kbh(t, r, e, 1)) return !0;
        if (i.parent.content.size == 0 && (zyn(s, "start") || O1.isSelectable(s))) {
          let o = pDr(t.doc, i.before(), i.after(), Eg.empty);
          if (o && o.slice.size < o.to - o.from) {
            if (e) {
              let a = t.tr.step(o);
              a.setSelection(zyn(s, "start") ? kS.findFrom(a.doc.resolve(a.mapping.map(r.pos)), 1) : O1.create(a.doc, a.mapping.map(r.pos))), e(a.scrollIntoView());
            }
            return !0;
          }
        }
        return s.isAtom && r.depth == i.depth - 1 ? (e && e(t.tr.delete(r.pos, r.pos + s.nodeSize).scrollIntoView()), !0) : !1;
      }, _sa = (t, e, n) => {
        let {
            $head: i,
            empty: r
          } = t.selection,
          s = i;
        if (!r) return !1;
        if (i.parent.isTextblock) {
          if (n ? !n.endOfTextblock("forward", t) : i.parentOffset < i.parent.content.size) return !1;
          s = hsa(i);
        }
        let o = s && s.nodeAfter;
        return !o || !O1.isSelectable(o) ? !1 : (e && e(t.tr.setSelection(O1.create(t.doc, s.pos)).scrollIntoView()), !0);
      }, Jbh = (t, e) => {
        let n = t.selection,
          i = n instanceof O1,
          r;
        if (i) {
          if (n.node.isTextblock || !bSt(t.doc, n.from)) return !1;
          r = n.from;
        } else if (r = hDr(t.doc, n.from, -1), r == null) return !1;
        if (e) {
          let s = t.tr.join(r);
          i && s.setSelection(O1.create(s.doc, r - t.doc.resolve(r).nodeBefore.nodeSize)), e(s.scrollIntoView());
        }
        return !0;
      }, eyh = (t, e) => {
        let n = t.selection,
          i;
        if (n instanceof O1) {
          if (n.node.isTextblock || !bSt(t.doc, n.to)) return !1;
          i = n.to;
        } else if (i = hDr(t.doc, n.to, 1), i == null) return !1;
        return e && e(t.tr.join(i).scrollIntoView()), !0;
      }, tyh = (t, e) => {
        let {
            $from: n,
            $to: i
          } = t.selection,
          r = n.blockRange(i),
          s = r && Iyn(r);
        return s == null ? !1 : (e && e(t.tr.lift(r, s).scrollIntoView()), !0);
      }, bsa = (t, e) => {
        let {
          $head: n,
          $anchor: i
        } = t.selection;
        return !n.parent.type.spec.code || !n.sameParent(i) ? !1 : (e && e(t.tr.insertText(`
`).scrollIntoView()), !0);
      }, ysa = (t, e) => {
        let {
          $head: n,
          $anchor: i
        } = t.selection;
        if (!n.parent.type.spec.code || !n.sameParent(i)) return !1;
        let r = n.node(-1),
          s = n.indexAfter(-1),
          o = psa(r.contentMatchAt(s));
        if (!o || !r.canReplaceWith(s, s, o)) return !1;
        if (e) {
          let a = n.after(),
            l = t.tr.replaceWith(a, a, o.createAndFill());
          l.setSelection(kS.near(l.doc.resolve(a), 1)), e(l.scrollIntoView());
        }
        return !0;
      }, Ssa = (t, e) => {
        let n = t.selection,
          {
            $from: i,
            $to: r
          } = n;
        if (n instanceof W6e || i.parent.inlineContent || r.parent.inlineContent) return !1;
        let s = psa(r.parent.contentMatchAt(r.indexAfter()));
        if (!s || !s.isTextblock) return !1;
        if (e) {
          let o = (!i.parentOffset && r.index() < r.parent.childCount ? i : r).pos,
            a = t.tr.insert(o, s.createAndFill());
          a.setSelection(r_.create(a.doc, o + 1)), e(a.scrollIntoView());
        }
        return !0;
      }, ksa = (t, e) => {
        let {
          $cursor: n
        } = t.selection;
        if (!n || n.parent.content.size) return !1;
        if (n.depth > 1 && n.after() != n.end(-1)) {
          let s = n.before();
          if (dit(t.doc, s)) return e && e(t.tr.split(s).scrollIntoView()), !0;
        }
        let i = n.blockRange(),
          r = i && Iyn(i);
        return r == null ? !1 : (e && e(t.tr.lift(i, r).scrollIntoView()), !0);
      }, wsa = WS1(), nyh = (t, e) => {
        let {
            $from: n,
            to: i
          } = t.selection,
          r,
          s = n.sharedDepth(i);
        return s == 0 ? !1 : (r = n.before(s), e && e(t.tr.setSelection(O1.create(t.doc, r))), !0);
      }, Csa = (t, e) => (e && e(t.tr.setSelection(new W6e(t.doc))), !0), Tsa = Ybh(-1), Esa = Ybh(1), a3r = msa(o3r, fsa, gsa), Isa = msa(o3r, vsa, _sa), fit = {
        Enter: msa(bsa, Ssa, ksa, wsa),
        "Mod-Enter": ysa,
        Backspace: a3r,
        "Mod-Backspace": a3r,
        "Shift-Backspace": a3r,
        Delete: Isa,
        "Mod-Delete": Isa,
        "Mod-a": Csa
      }, iyh = {
        "Ctrl-h": fit.Backspace,
        "Alt-Backspace": fit["Mod-Backspace"],
        "Ctrl-d": fit.Delete,
        "Ctrl-Alt-Backspace": fit["Mod-Delete"],
        "Alt-Delete": fit["Mod-Delete"],
        "Alt-d": fit["Mod-Delete"],
        "Ctrl-a": Tsa,
        "Ctrl-e": Esa
      };
      for (let t in fit) iyh[t] = fit[t];
      zS1 = typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform ? os.platform() == "darwin" : !1;
    }
  }),
  Asa = L({
    "index.js"() {
      E();
    }
  }),
  kdi = L({
    "index.js"() {
      E();
    }
  });
function VS1(t, e = null) {
  return function (n, i) {
    let {
        $from: r,
        $to: s
      } = n.selection,
      o = r.blockRange(s);
    if (!o) return !1;
    let a = i ? n.tr : null;
    return KS1(a, o, t, e) ? (i && i(a.scrollIntoView()), !0) : !1;
  };
}
function KS1(t, e, n, i = null) {
  let r = !1,
    s = e,
    o = e.$from.doc;
  if (e.depth >= 2 && e.$from.node(e.depth - 1).type.compatibleContent(n) && e.startIndex == 0) {
    if (e.$from.index(e.depth - 1) == 0) return !1;
    let l = o.resolve(e.start - 2);
    s = new Vui(l, l, e.depth), e.endIndex < e.parent.childCount && (e = new Vui(e.$from, o.resolve(e.$to.end(e.depth)), e.depth)), r = !0;
  }
  let a = tra(s, n, i, e);
  return a ? (t && YS1(t, e, a, r, n), !0) : !1;
}
function YS1(t, e, n, i, r) {
  let s = xp.empty;
  for (let u = n.length - 1; u >= 0; u--) s = xp.from(n[u].type.create(n[u].attrs, s));
  t.step(new _he(e.start - (i ? 2 : 0), e.end, e.start, e.end, new Eg(s, 0, 0), n.length, !0));
  let o = 0;
  for (let u = 0; u < n.length; u++) n[u].type == r && (o = u + 1);
  let a = n.length - o,
    l = e.start + n.length - (i ? 2 : 0),
    c = e.parent;
  for (let u = e.startIndex, d = e.endIndex, h = !0; u < d; u++, h = !1) !h && dit(t.doc, l, a) && (t.split(l, a), l += 2 * a), l += c.child(u).nodeSize;
  return t;
}
function XS1(t) {
  return function (e, n) {
    let {
        $from: i,
        $to: r
      } = e.selection,
      s = i.blockRange(r, o => o.childCount > 0 && o.firstChild.type == t);
    return s ? n ? i.node(s.depth - 1).type == t ? QS1(e, n, t, s) : ZS1(e, n, s) : !0 : !1;
  };
}
function QS1(t, e, n, i) {
  let r = t.tr,
    s = i.end,
    o = i.$to.end(i.depth);
  s < o && (r.step(new _he(s - 1, o, s, o, new Eg(xp.from(n.create(null, i.parent.copy())), 1, 0), 1, !0)), i = new Vui(r.doc.resolve(i.$from.pos), r.doc.resolve(o), i.depth));
  const a = Iyn(i);
  if (a == null) return !1;
  r.lift(i, a);
  let l = r.doc.resolve(r.mapping.map(s, -1) - 1);
  return bSt(r.doc, l.pos) && l.nodeBefore.type == l.nodeAfter.type && r.join(l.pos), e(r.scrollIntoView()), !0;
}
function ZS1(t, e, n) {
  let i = t.tr,
    r = n.parent;
  for (let p = n.end, f = n.endIndex - 1, g = n.startIndex; f > g; f--) p -= r.child(f).nodeSize, i.delete(p - 1, p + 1);
  let s = i.doc.resolve(n.start),
    o = s.nodeAfter;
  if (i.mapping.map(n.end) != n.start + s.nodeAfter.nodeSize) return !1;
  let a = n.startIndex == 0,
    l = n.endIndex == r.childCount,
    c = s.node(-1),
    u = s.index(-1);
  if (!c.canReplace(u + (a ? 0 : 1), u + 1, o.content.append(l ? xp.empty : xp.from(r)))) return !1;
  let d = s.pos,
    h = d + o.nodeSize;
  return i.step(new _he(d - (a ? 1 : 0), h + (l ? 1 : 0), d + 1, h - 1, new Eg((a ? xp.empty : xp.from(r.copy(xp.empty))).append(l ? xp.empty : xp.from(r.copy(xp.empty))), a ? 0 : 1, l ? 0 : 1), a ? 0 : 1)), e(i.scrollIntoView()), !0;
}
function JS1(t) {
  return function (e, n) {
    let {
        $from: i,
        $to: r
      } = e.selection,
      s = i.blockRange(r, c => c.childCount > 0 && c.firstChild.type == t);
    if (!s) return !1;
    let o = s.startIndex;
    if (o == 0) return !1;
    let a = s.parent,
      l = a.child(o - 1);
    if (l.type != t) return !1;
    if (n) {
      let c = l.lastChild && l.lastChild.type == a.type,
        u = xp.from(c ? t.create() : null),
        d = new Eg(xp.from(t.create(null, xp.from(a.type.create(null, u)))), c ? 3 : 1, 0),
        h = s.start,
        p = s.end;
      n(e.tr.step(new _he(h - (c ? 3 : 1), p, h, p, d, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
var ek1 = L({
    "index.js"() {
      E(), hit(), ORe();
    }
  }),
  tk1 = L({
    "index.js"() {
      E();
    }
  });
function ryh(t, e, n, i, r) {
  for (var s;;) {
    if (t == n && e == i) return !0;
    if (e == (r < 0 ? 0 : BRe(t))) {
      let o = t.parentNode;
      if (!o || o.nodeType != 1 || wdi(t) || e1h.test(t.nodeName) || t.contentEditable == "false") return !1;
      e = DZ(t) + (r < 0 ? 0 : 1), t = o;
    } else if (t.nodeType == 1) {
      let o = t.childNodes[e + (r < 0 ? -1 : 0)];
      if (o.nodeType == 1 && o.contentEditable == "false") {
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection) e += r;else return !1;
      } else t = o, e = r < 0 ? BRe(t) : 0;
    } else return !1;
  }
}
function BRe(t) {
  return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length;
}
function nk1(t, e) {
  for (;;) {
    if (t.nodeType == 3 && e) return t;
    if (t.nodeType == 1 && e > 0) {
      if (t.contentEditable == "false") return null;
      t = t.childNodes[e - 1], e = BRe(t);
    } else if (t.parentNode && !wdi(t)) e = DZ(t), t = t.parentNode;else return null;
  }
}
function ik1(t, e) {
  for (;;) {
    if (t.nodeType == 3 && e < t.nodeValue.length) return t;
    if (t.nodeType == 1 && e < t.childNodes.length) {
      if (t.contentEditable == "false") return null;
      t = t.childNodes[e], e = 0;
    } else if (t.parentNode && !wdi(t)) e = DZ(t) + 1, t = t.parentNode;else return null;
  }
}
function rk1(t, e, n) {
  for (let i = e == 0, r = e == BRe(t); i || r;) {
    if (t == n) return !0;
    let s = DZ(t);
    if (t = t.parentNode, !t) return !1;
    i = i && s == 0, r = r && s == BRe(t);
  }
}
function wdi(t) {
  let e;
  for (let n = t; n && !(e = n.pmViewDesc); n = n.parentNode);
  return e && e.node && e.node.isBlock && (e.dom == t || e.contentDOM == t);
}
function SUt(t, e) {
  let n = document.createEvent("Event");
  return n.initEvent("keydown", !0, !0), n.keyCode = t, n.key = n.code = e, n;
}
function sk1(t) {
  let e = t.activeElement;
  for (; e && e.shadowRoot;) e = e.shadowRoot.activeElement;
  return e;
}
function ok1(t, e, n) {
  if (t.caretPositionFromPoint) try {
    let i = t.caretPositionFromPoint(e, n);
    if (i) return {
      node: i.offsetNode,
      offset: Math.min(BRe(i.offsetNode), i.offset)
    };
  } catch {}
  if (t.caretRangeFromPoint) {
    let i = t.caretRangeFromPoint(e, n);
    if (i) return {
      node: i.startContainer,
      offset: Math.min(BRe(i.startContainer), i.startOffset)
    };
  }
}
function ak1(t) {
  let e = t.defaultView && t.defaultView.visualViewport;
  return e ? {
    left: 0,
    right: e.width,
    top: 0,
    bottom: e.height
  } : {
    left: 0,
    right: t.documentElement.clientWidth,
    top: 0,
    bottom: t.documentElement.clientHeight
  };
}
function git(t, e) {
  return typeof t == "number" ? t : t[e];
}
function lk1(t) {
  let e = t.getBoundingClientRect(),
    n = e.width / t.offsetWidth || 1,
    i = e.height / t.offsetHeight || 1;
  return {
    left: e.left,
    right: e.left + t.clientWidth * n,
    top: e.top,
    bottom: e.top + t.clientHeight * i
  };
}
function syh(t, e, n) {
  if (!Psa(e) && e.left == 0) return;
  let i = t.someProp("scrollThreshold") || 0,
    r = t.someProp("scrollMargin") || 5,
    s = t.dom.ownerDocument;
  for (let o = n || t.dom; o;) {
    if (o.nodeType != 1) {
      o = wUt(o);
      continue;
    }
    let a = o,
      l = a == s.body,
      c = l ? ak1(s) : lk1(a),
      u = 0,
      d = 0;
    if (e.top < c.top + git(i, "top") ? d = -(c.top - e.top + git(r, "top")) : e.bottom > c.bottom - git(i, "bottom") && (d = e.bottom - e.top > c.bottom - c.top ? e.top + git(r, "top") - c.top : e.bottom - c.bottom + git(r, "bottom")), e.left < c.left + git(i, "left") ? u = -(c.left - e.left + git(r, "left")) : e.right > c.right - git(i, "right") && (u = e.right - c.right + git(r, "right")), u || d) if (l) s.defaultView.scrollBy(u, d);else {
      let p = a.scrollLeft,
        f = a.scrollTop;
      d && (a.scrollTop += d), u && (a.scrollLeft += u);
      let g = a.scrollLeft - p,
        _ = a.scrollTop - f;
      e = {
        left: e.left - g,
        top: e.top - _,
        right: e.right - g,
        bottom: e.bottom - _
      };
    }
    let h = l ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(h)) break;
    o = h == "absolute" ? o.offsetParent : wUt(o);
  }
}
function ck1(t) {
  let e = t.dom.getBoundingClientRect(),
    n = Math.max(0, e.top),
    i,
    r;
  for (let s = (e.left + e.right) / 2, o = n + 1; o < Math.min(innerHeight, e.bottom); o += 5) {
    let a = t.root.elementFromPoint(s, o);
    if (!a || a == t.dom || !t.dom.contains(a)) continue;
    let l = a.getBoundingClientRect();
    if (l.top >= n - 20) {
      i = a, r = l.top;
      break;
    }
  }
  return {
    refDOM: i,
    refTop: r,
    stack: oyh(t.dom)
  };
}
function oyh(t) {
  let e = [],
    n = t.ownerDocument;
  for (let i = t; i && (e.push({
    dom: i,
    top: i.scrollTop,
    left: i.scrollLeft
  }), t != n); i = wUt(i));
  return e;
}
function uk1({
  refDOM: t,
  refTop: e,
  stack: n
}) {
  let i = t ? t.getBoundingClientRect().top : 0;
  ayh(n, i == 0 ? 0 : i - e);
}
function ayh(t, e) {
  for (let n = 0; n < t.length; n++) {
    let {
      dom: i,
      top: r,
      left: s
    } = t[n];
    i.scrollTop != r + e && (i.scrollTop = r + e), i.scrollLeft != s && (i.scrollLeft = s);
  }
}
function dk1(t) {
  if (t.setActive) return t.setActive();
  if (TUt) return t.focus(TUt);
  let e = oyh(t);
  t.focus(TUt == null ? {
    get preventScroll() {
      return TUt = {
        preventScroll: !0
      }, !0;
    }
  } : void 0), TUt || (TUt = !1, ayh(e, 0));
}
function lyh(t, e) {
  let n,
    i = 2e8,
    r,
    s = 0,
    o = e.top,
    a = e.top,
    l,
    c;
  for (let u = t.firstChild, d = 0; u; u = u.nextSibling, d++) {
    let h;
    if (u.nodeType == 1) h = u.getClientRects();else if (u.nodeType == 3) h = qHe(u).getClientRects();else continue;
    for (let p = 0; p < h.length; p++) {
      let f = h[p];
      if (f.top <= o && f.bottom >= a) {
        o = Math.max(f.bottom, o), a = Math.min(f.top, a);
        let g = f.left > e.left ? f.left - e.left : f.right < e.left ? e.left - f.right : 0;
        if (g < i) {
          n = u, i = g, r = g && n.nodeType == 3 ? {
            left: f.right < e.left ? f.right : f.left,
            top: e.top
          } : e, u.nodeType == 1 && g && (s = d + (e.left >= (f.left + f.right) / 2 ? 1 : 0));
          continue;
        }
      } else f.top > e.top && !l && f.left <= e.left && f.right >= e.left && (l = u, c = {
        left: Math.max(f.left, Math.min(f.right, e.left)),
        top: f.top
      });
      !n && (e.left >= f.right && e.top >= f.top || e.left >= f.left && e.top >= f.bottom) && (s = d + 1);
    }
  }
  return !n && l && (n = l, r = c, i = 0), n && n.nodeType == 3 ? hk1(n, r) : !n || i && n.nodeType == 1 ? {
    node: t,
    offset: s
  } : lyh(n, r);
}
function hk1(t, e) {
  let n = t.nodeValue.length,
    i = document.createRange(),
    r;
  for (let s = 0; s < n; s++) {
    i.setEnd(t, s + 1), i.setStart(t, s);
    let o = ESt(i, 1);
    if (o.top != o.bottom && Rsa(e, o)) {
      r = {
        node: t,
        offset: s + (e.left >= (o.left + o.right) / 2 ? 1 : 0)
      };
      break;
    }
  }
  return i.detach(), r || {
    node: t,
    offset: 0
  };
}
function Rsa(t, e) {
  return t.left >= e.left - 1 && t.left <= e.right + 1 && t.top >= e.top - 1 && t.top <= e.bottom + 1;
}
function pk1(t, e) {
  let n = t.parentNode;
  return n && /^li$/i.test(n.nodeName) && e.left < t.getBoundingClientRect().left ? n : t;
}
function mk1(t, e, n) {
  let {
      node: i,
      offset: r
    } = lyh(e, n),
    s = -1;
  if (i.nodeType == 1 && !i.firstChild) {
    let o = i.getBoundingClientRect();
    s = o.left != o.right && n.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return t.docView.posFromDOM(i, r, s);
}
function fk1(t, e, n, i) {
  let r = -1;
  for (let s = e, o = !1; s != t.dom;) {
    let a = t.docView.nearestDesc(s, !0),
      l;
    if (!a) return null;
    if (a.dom.nodeType == 1 && (a.node.isBlock && a.parent || !a.contentDOM) && ((l = a.dom.getBoundingClientRect()).width || l.height) && (a.node.isBlock && a.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(a.dom.nodeName) && (!o && l.left > i.left || l.top > i.top ? r = a.posBefore : (!o && l.right < i.left || l.bottom < i.top) && (r = a.posAfter), o = !0), !a.contentDOM && r < 0 && !a.node.isText)) return (a.node.isBlock ? i.top < (l.top + l.bottom) / 2 : i.left < (l.left + l.right) / 2) ? a.posBefore : a.posAfter;
    s = a.dom.parentNode;
  }
  return r > -1 ? r : t.docView.posFromDOM(e, n, -1);
}
function cyh(t, e, n) {
  let i = t.childNodes.length;
  if (i && n.top < n.bottom) for (let r = Math.max(0, Math.min(i - 1, Math.floor(i * (e.top - n.top) / (n.bottom - n.top)) - 2)), s = r;;) {
    let o = t.childNodes[s];
    if (o.nodeType == 1) {
      let a = o.getClientRects();
      for (let l = 0; l < a.length; l++) {
        let c = a[l];
        if (Rsa(e, c)) return cyh(o, e, c);
      }
    }
    if ((s = (s + 1) % i) == r) break;
  }
  return t;
}
function gk1(t, e) {
  let n = t.dom.ownerDocument,
    i,
    r = 0,
    s = ok1(n, e.left, e.top);
  s && ({
    node: i,
    offset: r
  } = s);
  let o = (t.root.elementFromPoint ? t.root : n).elementFromPoint(e.left, e.top),
    a;
  if (!o || !t.dom.contains(o.nodeType != 1 ? o.parentNode : o)) {
    let c = t.dom.getBoundingClientRect();
    if (!Rsa(e, c) || (o = cyh(t.dom, e, c), !o)) return null;
  }
  if (dne) for (let c = o; i && c; c = wUt(c)) c.draggable && (i = void 0);
  if (o = pk1(o, e), i) {
    if (O0e && i.nodeType == 1 && (r = Math.min(r, i.childNodes.length), r < i.childNodes.length)) {
      let u = i.childNodes[r],
        d;
      u.nodeName == "IMG" && (d = u.getBoundingClientRect()).right <= e.left && d.bottom > e.top && r++;
    }
    let c;
    Kyn && r && i.nodeType == 1 && (c = i.childNodes[r - 1]).nodeType == 1 && c.contentEditable == "false" && c.getBoundingClientRect().top >= e.top && r--, i == t.dom && r == i.childNodes.length - 1 && i.lastChild.nodeType == 1 && e.top > i.lastChild.getBoundingClientRect().bottom ? a = t.state.doc.content.size : (r == 0 || i.nodeType != 1 || i.childNodes[r - 1].nodeName != "BR") && (a = fk1(t, i, r, e));
  }
  a == null && (a = mk1(t, o, e));
  let l = t.docView.nearestDesc(o, !0);
  return {
    pos: a,
    inside: l ? l.posAtStart - l.border : -1
  };
}
function Psa(t) {
  return t.top < t.bottom || t.left < t.right;
}
function ESt(t, e) {
  let n = t.getClientRects();
  if (n.length) {
    let i = n[e < 0 ? 0 : n.length - 1];
    if (Psa(i)) return i;
  }
  return Array.prototype.find.call(n, Psa) || t.getBoundingClientRect();
}
function uyh(t, e, n) {
  let {
      node: i,
      offset: r,
      atom: s
    } = t.docView.domFromPos(e, n < 0 ? -1 : 1),
    o = Kyn || O0e;
  if (i.nodeType == 3) if (o && (n1h.test(i.nodeValue) || (n < 0 ? !r : r == i.nodeValue.length))) {
    let l = ESt(qHe(i, r, r), n);
    if (O0e && r && /\s/.test(i.nodeValue[r - 1]) && r < i.nodeValue.length) {
      let c = ESt(qHe(i, r - 1, r - 1), -1);
      if (c.top == l.top) {
        let u = ESt(qHe(i, r, r + 1), -1);
        if (u.top != l.top) return Cdi(u, u.left < c.left);
      }
    }
    return l;
  } else {
    let l = r,
      c = r,
      u = n < 0 ? 1 : -1;
    return n < 0 && !r ? (c++, u = -1) : n >= 0 && r == i.nodeValue.length ? (l--, u = 1) : n < 0 ? l-- : c++, Cdi(ESt(qHe(i, l, c), u), u < 0);
  }
  if (!t.state.doc.resolve(e - (s || 0)).parent.inlineContent) {
    if (s == null && r && (n < 0 || r == BRe(i))) {
      let l = i.childNodes[r - 1];
      if (l.nodeType == 1) return Msa(l.getBoundingClientRect(), !1);
    }
    if (s == null && r < BRe(i)) {
      let l = i.childNodes[r];
      if (l.nodeType == 1) return Msa(l.getBoundingClientRect(), !0);
    }
    return Msa(i.getBoundingClientRect(), n >= 0);
  }
  if (s == null && r && (n < 0 || r == BRe(i))) {
    let l = i.childNodes[r - 1],
      c = l.nodeType == 3 ? qHe(l, BRe(l) - (o ? 0 : 1)) : l.nodeType == 1 && (l.nodeName != "BR" || !l.nextSibling) ? l : null;
    if (c) return Cdi(ESt(c, 1), !1);
  }
  if (s == null && r < BRe(i)) {
    let l = i.childNodes[r];
    for (; l.pmViewDesc && l.pmViewDesc.ignoreForCoords;) l = l.nextSibling;
    let c = l ? l.nodeType == 3 ? qHe(l, 0, o ? 0 : 1) : l.nodeType == 1 ? l : null : null;
    if (c) return Cdi(ESt(c, -1), !0);
  }
  return Cdi(ESt(i.nodeType == 3 ? qHe(i) : i, -n), n >= 0);
}
function Cdi(t, e) {
  if (t.width == 0) return t;
  let n = e ? t.left : t.right;
  return {
    top: t.top,
    bottom: t.bottom,
    left: n,
    right: n
  };
}
function Msa(t, e) {
  if (t.height == 0) return t;
  let n = e ? t.top : t.bottom;
  return {
    top: n,
    bottom: n,
    left: t.left,
    right: t.right
  };
}
function dyh(t, e, n) {
  let i = t.state,
    r = t.root.activeElement;
  i != e && t.updateState(e), r != t.dom && t.focus();
  try {
    return n();
  } finally {
    i != e && t.updateState(i), r != t.dom && r && r.focus();
  }
}
function vk1(t, e, n) {
  let i = e.selection,
    r = n == "up" ? i.$from : i.$to;
  return dyh(t, e, () => {
    let {
      node: s
    } = t.docView.domFromPos(r.pos, n == "up" ? -1 : 1);
    for (;;) {
      let a = t.docView.nearestDesc(s, !0);
      if (!a) break;
      if (a.node.isBlock) {
        s = a.contentDOM || a.dom;
        break;
      }
      s = a.dom.parentNode;
    }
    let o = uyh(t, r.pos, 1);
    for (let a = s.firstChild; a; a = a.nextSibling) {
      let l;
      if (a.nodeType == 1) l = a.getClientRects();else if (a.nodeType == 3) l = qHe(a, 0, a.nodeValue.length).getClientRects();else continue;
      for (let c = 0; c < l.length; c++) {
        let u = l[c];
        if (u.bottom > u.top + 1 && (n == "up" ? o.top - u.top > (u.bottom - o.top) * 2 : u.bottom - o.bottom > (o.bottom - u.top) * 2)) return !1;
      }
    }
    return !0;
  });
}
function _k1(t, e, n) {
  let {
    $head: i
  } = e.selection;
  if (!i.parent.isTextblock) return !1;
  let r = i.parentOffset,
    s = !r,
    o = r == i.parent.content.size,
    a = t.domSelection();
  return a ? !i1h.test(i.parent.textContent) || !a.modify ? n == "left" || n == "backward" ? s : o : dyh(t, e, () => {
    let {
        focusNode: l,
        focusOffset: c,
        anchorNode: u,
        anchorOffset: d
      } = t.domSelectionRange(),
      h = a.caretBidiLevel;
    a.modify("move", n, "character");
    let p = i.depth ? t.docView.domAfterPos(i.before()) : t.dom,
      {
        focusNode: f,
        focusOffset: g
      } = t.domSelectionRange(),
      _ = f && !p.contains(f.nodeType == 1 ? f : f.parentNode) || l == f && c == g;
    try {
      a.collapse(u, d), l && (l != u || c != d) && a.extend && a.extend(l, c);
    } catch {}
    return h != null && (a.caretBidiLevel = h), _;
  }) : i.pos == i.start() || i.pos == i.end();
}
function bk1(t, e, n) {
  return Jsa == e && eoa == n ? toa : (Jsa = e, eoa = n, toa = n == "up" || n == "down" ? vk1(t, e, n) : _k1(t, e, n));
}
function hyh(t, e, n, i, r) {
  fyh(i, e, t);
  let s = new EUt(void 0, t, e, n, i, i, i);
  return s.contentDOM && s.updateChildren(r, 0), s;
}
function pyh(t, e, n) {
  let i = t.firstChild,
    r = !1;
  for (let s = 0; s < e.length; s++) {
    let o = e[s],
      a = o.dom;
    if (a.parentNode == t) {
      for (; a != i;) i = gyh(i), r = !0;
      i = i.nextSibling;
    } else r = !0, t.insertBefore(a, i);
    if (o instanceof Xyn) {
      let l = i ? i.previousSibling : t.lastChild;
      pyh(o.contentDOM, o.children, n), i = l ? l.nextSibling : t.firstChild;
    }
  }
  for (; i;) i = gyh(i), r = !0;
  r && n.trackWrites == t && (n.trackWrites = null);
}
function Dsa(t, e, n) {
  if (t.length == 0) return RSt;
  let i = n ? RSt[0] : new Qyn(),
    r = [i];
  for (let s = 0; s < t.length; s++) {
    let o = t[s].type.attrs;
    if (o) {
      o.nodeName && r.push(i = new Qyn(o.nodeName));
      for (let a in o) {
        let l = o[a];
        l != null && (n && r.length == 1 && r.push(i = new Qyn(e.isInline ? "span" : "div")), a == "class" ? i.class = (i.class ? i.class + " " : "") + l : a == "style" ? i.style = (i.style ? i.style + ";" : "") + l : a != "nodeName" && (i[a] = l));
      }
    }
  }
  return r;
}
function myh(t, e, n, i) {
  if (n == RSt && i == RSt) return e;
  let r = e;
  for (let s = 0; s < i.length; s++) {
    let o = i[s],
      a = n[s];
    if (s) {
      let l;
      a && a.nodeName == o.nodeName && r != t && (l = r.parentNode) && l.nodeName.toLowerCase() == o.nodeName || (l = document.createElement(o.nodeName), l.pmIsDeco = !0, l.appendChild(r), a = RSt[0]), r = l;
    }
    yk1(r, a || RSt[0], o);
  }
  return r;
}
function yk1(t, e, n) {
  for (let i in e) i != "class" && i != "style" && i != "nodeName" && !(i in n) && t.removeAttribute(i);
  for (let i in n) i != "class" && i != "style" && i != "nodeName" && n[i] != e[i] && t.setAttribute(i, n[i]);
  if (e.class != n.class) {
    let i = e.class ? e.class.split(" ").filter(Boolean) : [],
      r = n.class ? n.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < i.length; s++) r.indexOf(i[s]) == -1 && t.classList.remove(i[s]);
    for (let s = 0; s < r.length; s++) i.indexOf(r[s]) == -1 && t.classList.add(r[s]);
    t.classList.length == 0 && t.removeAttribute("class");
  }
  if (e.style != n.style) {
    if (e.style) {
      let i = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,
        r;
      for (; r = i.exec(e.style);) t.style.removeProperty(r[1]);
    }
    n.style && (t.style.cssText += n.style);
  }
}
function fyh(t, e, n) {
  return myh(t, t, RSt, Dsa(e, n, t.nodeType != 1));
}
function l3r(t, e) {
  if (t.length != e.length) return !1;
  for (let n = 0; n < t.length; n++) if (!t[n].type.eq(e[n].type)) return !1;
  return !0;
}
function gyh(t) {
  let e = t.nextSibling;
  return t.parentNode.removeChild(t), e;
}
function Sk1(t, e) {
  let n = e,
    i = n.children.length,
    r = t.childCount,
    s = new Map(),
    o = [];
  e: for (; r > 0;) {
    let a;
    for (;;) if (i) {
      let c = n.children[i - 1];
      if (c instanceof Xyn) n = c, i = c.children.length;else {
        a = c, i--;
        break;
      }
    } else {
      if (n == e) break e;
      i = n.parent.children.indexOf(n), n = n.parent;
    }
    let l = a.node;
    if (l) {
      if (l != t.child(r - 1)) break;
      --r, s.set(a, r), o.push(a);
    }
  }
  return {
    index: r,
    matched: s,
    matches: o.reverse()
  };
}
function kk1(t, e) {
  return t.type.side - e.type.side;
}
function wk1(t, e, n, i) {
  let r = e.locals(t),
    s = 0;
  if (r.length == 0) {
    for (let c = 0; c < t.childCount; c++) {
      let u = t.child(c);
      i(u, r, e.forChild(s, u), c), s += u.nodeSize;
    }
    return;
  }
  let o = 0,
    a = [],
    l = null;
  for (let c = 0;;) {
    let u, d;
    for (; o < r.length && r[o].to == s;) {
      let _ = r[o++];
      _.widget && (u ? (d || (d = [u])).push(_) : u = _);
    }
    if (u) if (d) {
      d.sort(kk1);
      for (let _ = 0; _ < d.length; _++) n(d[_], c, !!l);
    } else n(u, c, !!l);
    let h, p;
    if (l) p = -1, h = l, l = null;else if (c < t.childCount) p = c, h = t.child(c++);else break;
    for (let _ = 0; _ < a.length; _++) a[_].to <= s && a.splice(_--, 1);
    for (; o < r.length && r[o].from <= s && r[o].to > s;) a.push(r[o++]);
    let f = s + h.nodeSize;
    if (h.isText) {
      let _ = f;
      o < r.length && r[o].from < _ && (_ = r[o].from);
      for (let b = 0; b < a.length; b++) a[b].to < _ && (_ = a[b].to);
      _ < f && (l = h.cut(_ - s), h = h.cut(0, _ - s), f = _, p = -1);
    } else for (; o < r.length && r[o].to < f;) o++;
    let g = h.isInline && !h.isLeaf ? a.filter(_ => !_.inline) : a.slice();
    i(h, g, e.forChild(s, h), p), s = f;
  }
}
function Ck1(t) {
  if (t.nodeName == "UL" || t.nodeName == "OL") {
    let e = t.style.cssText;
    t.style.cssText = e + "; list-style: square !important", window.getComputedStyle(t).listStyle, t.style.cssText = e;
  }
}
function Tk1(t, e, n, i) {
  for (let r = 0, s = 0; r < t.childCount && s <= i;) {
    let o = t.child(r++),
      a = s;
    if (s += o.nodeSize, !o.isText) continue;
    let l = o.text;
    for (; r < t.childCount;) {
      let c = t.child(r++);
      if (s += c.nodeSize, !c.isText) break;
      l += c.text;
    }
    if (s >= n) {
      if (s >= i && l.slice(i - e.length - a, i - a) == e) return i - e.length;
      let c = a < i ? l.lastIndexOf(e, i - a - 1) : -1;
      if (c >= 0 && c + e.length + a >= n) return a + c;
      if (n == i && l.length >= i + e.length - a && l.slice(i - a, i - a + e.length) == e) return i;
    }
  }
  return -1;
}
function Nsa(t, e, n, i, r) {
  let s = [];
  for (let o = 0, a = 0; o < t.length; o++) {
    let l = t[o],
      c = a,
      u = a += l.size;
    c >= n || u <= e ? s.push(l) : (c < e && s.push(l.slice(0, e - c, i)), r && (s.push(r), r = void 0), u > n && s.push(l.slice(n - c, l.size, i)));
  }
  return s;
}
function Lsa(t, e = null) {
  let n = t.domSelectionRange(),
    i = t.state.doc;
  if (!n.focusNode) return null;
  let r = t.docView.nearestDesc(n.focusNode),
    s = r && r.size == 0,
    o = t.docView.posFromDOM(n.focusNode, n.focusOffset, 1);
  if (o < 0) return null;
  let a = i.resolve(o),
    l,
    c;
  if (Rdi(n)) {
    for (l = o; r && !r.node;) r = r.parent;
    let d = r.node;
    if (r && d.isAtom && O1.isSelectable(d) && r.parent && !(d.isInline && rk1(n.focusNode, n.focusOffset, r.dom))) {
      let h = r.posBefore;
      c = new O1(o == h ? a : i.resolve(h));
    }
  } else {
    if (n instanceof t.dom.ownerDocument.defaultView.Selection && n.rangeCount > 1) {
      let d = o,
        h = o;
      for (let p = 0; p < n.rangeCount; p++) {
        let f = n.getRangeAt(p);
        d = Math.min(d, t.docView.posFromDOM(f.startContainer, f.startOffset, 1)), h = Math.max(h, t.docView.posFromDOM(f.endContainer, f.endOffset, -1));
      }
      if (d < 0) return null;
      [l, o] = h == t.state.selection.anchor ? [h, d] : [d, h], a = i.resolve(o);
    } else l = t.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1);
    if (l < 0) return null;
  }
  let u = i.resolve(l);
  if (!c) {
    let d = e == "pointer" || t.state.selection.head < a.pos && !s ? 1 : -1;
    c = Fsa(t, u, a, d);
  }
  return c;
}
function vyh(t) {
  return t.editable ? t.hasFocus() : wyh(t) && document.activeElement && document.activeElement.contains(t.dom);
}
function vit(t, e = !1) {
  let n = t.state.selection;
  if (yyh(t, n), !vyh(t)) return;
  let i = t.input.mouseDown;
  if (!e && NZ && i) {
    let r = t.domSelectionRange(),
      s = t.domObserver.currentSelection;
    if (r.anchorNode && s.anchorNode && xSt(r.anchorNode, r.anchorOffset, s.anchorNode, s.anchorOffset) && i.delaySelUpdate()) {
      t.domObserver.setCurSelection();
      return;
    }
  }
  if (t.domObserver.disconnectSelection(), t.cursorWrapper) Ik1(t);else {
    let {
        anchor: r,
        head: s
      } = n,
      o,
      a;
    ooa && !(n instanceof r_) && (n.$from.parent.inlineContent || (o = _yh(t, n.from)), !n.empty && !n.$from.parent.inlineContent && (a = _yh(t, n.to))), t.docView.setSelection(r, s, t, e), ooa && (o && byh(o), a && byh(a)), n.visible ? t.dom.classList.remove("ProseMirror-hideselection") : (t.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && Ek1(t));
  }
  t.domObserver.setCurSelection(), t.domObserver.connectSelection();
}
function _yh(t, e) {
  let {
      node: n,
      offset: i
    } = t.docView.domFromPos(e, 0),
    r = i < n.childNodes.length ? n.childNodes[i] : null,
    s = i ? n.childNodes[i - 1] : null;
  if (dne && r && r.contentEditable == "false") return Osa(r);
  if ((!r || r.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (r) return Osa(r);
    if (s) return Osa(s);
  }
}
function Osa(t) {
  return t.contentEditable = "true", dne && t.draggable && (t.draggable = !1, t.wasDraggable = !0), t;
}
function byh(t) {
  t.contentEditable = "false", t.wasDraggable && (t.draggable = !0, t.wasDraggable = null);
}
function Ek1(t) {
  let e = t.dom.ownerDocument;
  e.removeEventListener("selectionchange", t.input.hideSelectionGuard);
  let n = t.domSelectionRange(),
    i = n.anchorNode,
    r = n.anchorOffset;
  e.addEventListener("selectionchange", t.input.hideSelectionGuard = () => {
    (n.anchorNode != i || n.anchorOffset != r) && (e.removeEventListener("selectionchange", t.input.hideSelectionGuard), setTimeout(() => {
      (!vyh(t) || t.state.selection.visible) && t.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function Ik1(t) {
  let e = t.domSelection();
  if (!e) return;
  let n = t.cursorWrapper.dom,
    i = n.nodeName == "IMG";
  i ? e.collapse(n.parentNode, DZ(n) + 1) : e.collapse(n, 0), !i && !t.state.selection.visible && yhe && yit <= 11 && (n.disabled = !0, n.disabled = !1);
}
function yyh(t, e) {
  if (e instanceof O1) {
    let n = t.docView.descAt(e.from);
    n != t.lastSelectedViewDesc && (Syh(t), n && n.selectNode(), t.lastSelectedViewDesc = n);
  } else Syh(t);
}
function Syh(t) {
  t.lastSelectedViewDesc && (t.lastSelectedViewDesc.parent && t.lastSelectedViewDesc.deselectNode(), t.lastSelectedViewDesc = void 0);
}
function Fsa(t, e, n, i) {
  return t.someProp("createSelectionBetween", r => r(t, e, n)) || r_.between(e, n, i);
}
function kyh(t) {
  return t.editable && !t.hasFocus() ? !1 : wyh(t);
}