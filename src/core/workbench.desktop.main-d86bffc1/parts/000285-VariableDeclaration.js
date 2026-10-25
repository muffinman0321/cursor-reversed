var wxi,
  s_s,
  bgl,
  ygl,
  o_s,
  a_s,
  c_s,
  Sgl,
  kgl,
  wgl,
  l_s,
  u_s,
  d_s,
  h_s,
  p_s,
  Cgl,
  m_s,
  g_s,
  f_s,
  Cxi,
  v_s,
  B6e,
  Tgl,
  oif,
  __s = W({
    "index.js"() {
      I(), N6e(), Kve(), fk(), wxi = (e, t) => e.selection.empty ? !1 : (t && t(e.tr.deleteSelection().scrollIntoView()), !0), s_s = (e, t, n) => {
        let i = pgl(e, n);
        if (!i) return !1;
        let r = t_s(i);
        if (!r) {
          let o = i.blockRange(),
            a = o && b6t(o);
          return a == null ? !1 : (t && t(e.tr.lift(o, a).scrollIntoView()), !0);
        }
        let s = r.nodeBefore;
        if (fgl(e, r, t, -1)) return !0;
        if (i.parent.content.size == 0 && (O6t(s, "end") || M_.isSelectable(s))) for (let o = i.depth;; o--) {
          let a = DIi(e.doc, i.before(o), i.after(o), gm.empty);
          if (a && a.slice.size < a.to - a.from) {
            if (t) {
              let c = e.tr.step(a);
              c.setSelection(O6t(s, "end") ? lb.findFrom(c.doc.resolve(c.mapping.map(r.pos, -1)), -1) : M_.create(c.doc, r.pos - s.nodeSize)), t(c.scrollIntoView());
            }
            return !0;
          }
          if (o == 1 || i.node(o - 1).childCount > 1) break;
        }
        return s.isAtom && r.depth == i.depth - 1 ? (t && t(e.tr.delete(r.pos - s.nodeSize, r.pos).scrollIntoView()), !0) : !1;
      }, bgl = (e, t, n) => {
        let i = pgl(e, n);
        if (!i) return !1;
        let r = t_s(i);
        return r ? mgl(e, r, t) : !1;
      }, ygl = (e, t, n) => {
        let i = ggl(e, n);
        if (!i) return !1;
        let r = n_s(i);
        return r ? mgl(e, r, t) : !1;
      }, o_s = (e, t, n) => {
        let {
            $head: i,
            empty: r
          } = e.selection,
          s = i;
        if (!r) return !1;
        if (i.parent.isTextblock) {
          if (n ? !n.endOfTextblock("backward", e) : i.parentOffset > 0) return !1;
          s = t_s(i);
        }
        let o = s && s.nodeBefore;
        return !o || !M_.isSelectable(o) ? !1 : (t && t(e.tr.setSelection(M_.create(e.doc, s.pos - o.nodeSize)).scrollIntoView()), !0);
      }, a_s = (e, t, n) => {
        let i = ggl(e, n);
        if (!i) return !1;
        let r = n_s(i);
        if (!r) return !1;
        let s = r.nodeAfter;
        if (fgl(e, r, t, 1)) return !0;
        if (i.parent.content.size == 0 && (O6t(s, "start") || M_.isSelectable(s))) {
          let o = DIi(e.doc, i.before(), i.after(), gm.empty);
          if (o && o.slice.size < o.to - o.from) {
            if (t) {
              let a = e.tr.step(o);
              a.setSelection(O6t(s, "start") ? lb.findFrom(a.doc.resolve(a.mapping.map(r.pos)), 1) : M_.create(a.doc, a.mapping.map(r.pos))), t(a.scrollIntoView());
            }
            return !0;
          }
        }
        return s.isAtom && r.depth == i.depth - 1 ? (t && t(e.tr.delete(r.pos, r.pos + s.nodeSize).scrollIntoView()), !0) : !1;
      }, c_s = (e, t, n) => {
        let {
            $head: i,
            empty: r
          } = e.selection,
          s = i;
        if (!r) return !1;
        if (i.parent.isTextblock) {
          if (n ? !n.endOfTextblock("forward", e) : i.parentOffset < i.parent.content.size) return !1;
          s = n_s(i);
        }
        let o = s && s.nodeAfter;
        return !o || !M_.isSelectable(o) ? !1 : (t && t(e.tr.setSelection(M_.create(e.doc, s.pos)).scrollIntoView()), !0);
      }, Sgl = (e, t) => {
        let n = e.selection,
          i = n instanceof M_,
          r;
        if (i) {
          if (n.node.isTextblock || !iZe(e.doc, n.from)) return !1;
          r = n.from;
        } else if (r = MIi(e.doc, n.from, -1), r == null) return !1;
        if (t) {
          let s = e.tr.join(r);
          i && s.setSelection(M_.create(s.doc, r - e.doc.resolve(r).nodeBefore.nodeSize)), t(s.scrollIntoView());
        }
        return !0;
      }, kgl = (e, t) => {
        let n = e.selection,
          i;
        if (n instanceof M_) {
          if (n.node.isTextblock || !iZe(e.doc, n.to)) return !1;
          i = n.to;
        } else if (i = MIi(e.doc, n.to, 1), i == null) return !1;
        return t && t(e.tr.join(i).scrollIntoView()), !0;
      }, wgl = (e, t) => {
        let {
            $from: n,
            $to: i
          } = e.selection,
          r = n.blockRange(i),
          s = r && b6t(r);
        return s == null ? !1 : (t && t(e.tr.lift(r, s).scrollIntoView()), !0);
      }, l_s = (e, t) => {
        let {
          $head: n,
          $anchor: i
        } = e.selection;
        return !n.parent.type.spec.code || !n.sameParent(i) ? !1 : (t && t(e.tr.insertText(`
`).scrollIntoView()), !0);
      }, u_s = (e, t) => {
        let {
          $head: n,
          $anchor: i
        } = e.selection;
        if (!n.parent.type.spec.code || !n.sameParent(i)) return !1;
        let r = n.node(-1),
          s = n.indexAfter(-1),
          o = i_s(r.contentMatchAt(s));
        if (!o || !r.canReplaceWith(s, s, o)) return !1;
        if (t) {
          let a = n.after(),
            c = e.tr.replaceWith(a, a, o.createAndFill());
          c.setSelection(lb.near(c.doc.resolve(a), 1)), t(c.scrollIntoView());
        }
        return !0;
      }, d_s = (e, t) => {
        let n = e.selection,
          {
            $from: i,
            $to: r
          } = n;
        if (n instanceof E0e || i.parent.inlineContent || r.parent.inlineContent) return !1;
        let s = i_s(r.parent.contentMatchAt(r.indexAfter()));
        if (!s || !s.isTextblock) return !1;
        if (t) {
          let o = (!i.parentOffset && r.index() < r.parent.childCount ? i : r).pos,
            a = e.tr.insert(o, s.createAndFill());
          a.setSelection(Vg.create(a.doc, o + 1)), t(a.scrollIntoView());
        }
        return !0;
      }, h_s = (e, t) => {
        let {
          $cursor: n
        } = e.selection;
        if (!n || n.parent.content.size) return !1;
        if (n.depth > 1 && n.after() != n.end(-1)) {
          let s = n.before();
          if (L6e(e.doc, s)) return t && t(e.tr.split(s).scrollIntoView()), !0;
        }
        let i = n.blockRange(),
          r = i && b6t(i);
        return r == null ? !1 : (t && t(e.tr.lift(i, r).scrollIntoView()), !0);
      }, p_s = iif(), Cgl = (e, t) => {
        let {
            $from: n,
            to: i
          } = e.selection,
          r,
          s = n.sharedDepth(i);
        return s == 0 ? !1 : (r = n.before(s), t && t(e.tr.setSelection(M_.create(e.doc, r))), !0);
      }, m_s = (e, t) => (t && t(e.tr.setSelection(new E0e(e.doc))), !0), g_s = vgl(-1), f_s = vgl(1), Cxi = r_s(wxi, s_s, o_s), v_s = r_s(wxi, a_s, c_s), B6e = {
        Enter: r_s(l_s, d_s, h_s, p_s),
        "Mod-Enter": u_s,
        Backspace: Cxi,
        "Mod-Backspace": Cxi,
        "Shift-Backspace": Cxi,
        Delete: v_s,
        "Mod-Delete": v_s,
        "Mod-a": m_s
      }, Tgl = {
        "Ctrl-h": B6e.Backspace,
        "Alt-Backspace": B6e["Mod-Backspace"],
        "Ctrl-d": B6e.Delete,
        "Ctrl-Alt-Backspace": B6e["Mod-Delete"],
        "Alt-Delete": B6e["Mod-Delete"],
        "Alt-d": B6e["Mod-Delete"],
        "Ctrl-a": g_s,
        "Ctrl-e": f_s
      };
      for (let e in B6e) Tgl[e] = B6e[e];
      oif = typeof navigator < "u" ? /Mac|iP(hone|[oa]d)/.test(navigator.platform) : typeof os < "u" && os.platform ? os.platform() == "darwin" : !1;
    }
  }),
  b_s = W({
    "index.js"() {
      I();
    }
  }),
  KCn = W({
    "index.js"() {
      I();
    }
  });
function aif(e, t = null) {
  return function (n, i) {
    let {
        $from: r,
        $to: s
      } = n.selection,
      o = r.blockRange(s);
    if (!o) return !1;
    let a = i ? n.tr : null;
    return cif(a, o, e, t) ? (i && i(a.scrollIntoView()), !0) : !1;
  };
}
function cif(e, t, n, i = null) {
  let r = !1,
    s = t,
    o = t.$from.doc;
  if (t.depth >= 2 && t.$from.node(t.depth - 1).type.compatibleContent(n) && t.startIndex == 0) {
    if (t.$from.index(t.depth - 1) == 0) return !1;
    let c = o.resolve(t.start - 2);
    s = new vCn(c, c, t.depth), t.endIndex < t.parent.childCount && (t = new vCn(t.$from, o.resolve(t.$to.end(t.depth)), t.depth)), r = !0;
  }
  let a = jfs(s, n, i, t);
  return a ? (e && lif(e, t, a, r, n), !0) : !1;
}
function lif(e, t, n, i, r) {
  let s = jd.empty;
  for (let u = n.length - 1; u >= 0; u--) s = jd.from(n[u].type.create(n[u].attrs, s));
  e.step(new Ree(t.start - (i ? 2 : 0), t.end, t.start, t.end, new gm(s, 0, 0), n.length, !0));
  let o = 0;
  for (let u = 0; u < n.length; u++) n[u].type == r && (o = u + 1);
  let a = n.length - o,
    c = t.start + n.length - (i ? 2 : 0),
    l = t.parent;
  for (let u = t.startIndex, h = t.endIndex, p = !0; u < h; u++, p = !1) !p && L6e(e.doc, c, a) && (e.split(c, a), c += 2 * a), c += l.child(u).nodeSize;
  return e;
}
function uif(e) {
  return function (t, n) {
    let {
        $from: i,
        $to: r
      } = t.selection,
      s = i.blockRange(r, o => o.childCount > 0 && o.firstChild.type == e);
    return s ? n ? i.node(s.depth - 1).type == e ? dif(t, n, e, s) : hif(t, n, s) : !0 : !1;
  };
}
function dif(e, t, n, i) {
  let r = e.tr,
    s = i.end,
    o = i.$to.end(i.depth);
  s < o && (r.step(new Ree(s - 1, o, s, o, new gm(jd.from(n.create(null, i.parent.copy())), 1, 0), 1, !0)), i = new vCn(r.doc.resolve(i.$from.pos), r.doc.resolve(o), i.depth));
  const a = b6t(i);
  if (a == null) return !1;
  r.lift(i, a);
  let c = r.doc.resolve(r.mapping.map(s, -1) - 1);
  return iZe(r.doc, c.pos) && c.nodeBefore.type == c.nodeAfter.type && r.join(c.pos), t(r.scrollIntoView()), !0;
}
function hif(e, t, n) {
  let i = e.tr,
    r = n.parent;
  for (let g = n.end, f = n.endIndex - 1, v = n.startIndex; f > v; f--) g -= r.child(f).nodeSize, i.delete(g - 1, g + 1);
  let s = i.doc.resolve(n.start),
    o = s.nodeAfter;
  if (i.mapping.map(n.end) != n.start + s.nodeAfter.nodeSize) return !1;
  let a = n.startIndex == 0,
    c = n.endIndex == r.childCount,
    l = s.node(-1),
    u = s.index(-1);
  if (!l.canReplace(u + (a ? 0 : 1), u + 1, o.content.append(c ? jd.empty : jd.from(r)))) return !1;
  let h = s.pos,
    p = h + o.nodeSize;
  return i.step(new Ree(h - (a ? 1 : 0), p + (c ? 1 : 0), h + 1, p - 1, new gm((a ? jd.empty : jd.from(r.copy(jd.empty))).append(c ? jd.empty : jd.from(r.copy(jd.empty))), a ? 0 : 1, c ? 0 : 1), a ? 0 : 1)), t(i.scrollIntoView()), !0;
}
function pif(e) {
  return function (t, n) {
    let {
        $from: i,
        $to: r
      } = t.selection,
      s = i.blockRange(r, l => l.childCount > 0 && l.firstChild.type == e);
    if (!s) return !1;
    let o = s.startIndex;
    if (o == 0) return !1;
    let a = s.parent,
      c = a.child(o - 1);
    if (c.type != e) return !1;
    if (n) {
      let l = c.lastChild && c.lastChild.type == a.type,
        u = jd.from(l ? e.create() : null),
        h = new gm(jd.from(e.create(null, jd.from(a.type.create(null, u)))), l ? 3 : 1, 0),
        p = s.start,
        g = s.end;
      n(t.tr.step(new Ree(p - (l ? 3 : 1), g, p, g, h, 1, !0)).scrollIntoView());
    }
    return !0;
  };
}
var mif = W({
    "index.js"() {
      I(), N6e(), Kve();
    }
  }),
  gif = W({
    "index.js"() {
      I();
    }
  });
function Egl(e, t, n, i, r) {
  for (var s;;) {
    if (e == n && t == i) return !0;
    if (t == (r < 0 ? 0 : Xve(e))) {
      let o = e.parentNode;
      if (!o || o.nodeType != 1 || YCn(e) || kfl.test(e.nodeName) || e.contentEditable == "false") return !1;
      t = lG(e) + (r < 0 ? 0 : 1), e = o;
    } else if (e.nodeType == 1) {
      let o = e.childNodes[t + (r < 0 ? -1 : 0)];
      if (o.nodeType == 1 && o.contentEditable == "false") {
        if (!((s = o.pmViewDesc) === null || s === void 0) && s.ignoreForSelection) t += r;else return !1;
      } else e = o, t = r < 0 ? Xve(e) : 0;
    } else return !1;
  }
}
function Xve(e) {
  return e.nodeType == 3 ? e.nodeValue.length : e.childNodes.length;
}
function fif(e, t) {
  for (;;) {
    if (e.nodeType == 3 && t) return e;
    if (e.nodeType == 1 && t > 0) {
      if (e.contentEditable == "false") return null;
      e = e.childNodes[t - 1], t = Xve(e);
    } else if (e.parentNode && !YCn(e)) t = lG(e), e = e.parentNode;else return null;
  }
}
function vif(e, t) {
  for (;;) {
    if (e.nodeType == 3 && t < e.nodeValue.length) return e;
    if (e.nodeType == 1 && t < e.childNodes.length) {
      if (e.contentEditable == "false") return null;
      e = e.childNodes[t], t = 0;
    } else if (e.parentNode && !YCn(e)) t = lG(e) + 1, e = e.parentNode;else return null;
  }
}
function _if(e, t, n) {
  for (let i = t == 0, r = t == Xve(e); i || r;) {
    if (e == n) return !0;
    let s = lG(e);
    if (e = e.parentNode, !e) return !1;
    i = i && s == 0, r = r && s == Xve(e);
  }
}
function YCn(e) {
  let t;
  for (let n = e; n && !(t = n.pmViewDesc); n = n.parentNode);
  return t && t.node && t.node.isBlock && (t.dom == e || t.contentDOM == e);
}
function i_t(e, t) {
  let n = document.createEvent("Event");
  return n.initEvent("keydown", !0, !0), n.keyCode = e, n.key = n.code = t, n;
}
function bif(e) {
  let t = e.activeElement;
  for (; t && t.shadowRoot;) t = t.shadowRoot.activeElement;
  return t;
}
function yif(e, t, n) {
  if (e.caretPositionFromPoint) try {
    let i = e.caretPositionFromPoint(t, n);
    if (i) return {
      node: i.offsetNode,
      offset: Math.min(Xve(i.offsetNode), i.offset)
    };
  } catch {}
  if (e.caretRangeFromPoint) {
    let i = e.caretRangeFromPoint(t, n);
    if (i) return {
      node: i.startContainer,
      offset: Math.min(Xve(i.startContainer), i.startOffset)
    };
  }
}
function Sif(e) {
  let t = e.defaultView && e.defaultView.visualViewport;
  return t ? {
    left: 0,
    right: t.width,
    top: 0,
    bottom: t.height
  } : {
    left: 0,
    right: e.documentElement.clientWidth,
    top: 0,
    bottom: e.documentElement.clientHeight
  };
}
function U6e(e, t) {
  return typeof e == "number" ? e : e[t];
}
function kif(e) {
  let t = e.getBoundingClientRect(),
    n = t.width / e.offsetWidth || 1,
    i = t.height / e.offsetHeight || 1;
  return {
    left: t.left,
    right: t.left + e.clientWidth * n,
    top: t.top,
    bottom: t.top + e.clientHeight * i
  };
}
function Igl(e, t, n) {
  if (!S_s(t) && t.left == 0) return;
  let i = e.someProp("scrollThreshold") || 0,
    r = e.someProp("scrollMargin") || 5,
    s = e.dom.ownerDocument;
  for (let o = n || e.dom; o;) {
    if (o.nodeType != 1) {
      o = s_t(o);
      continue;
    }
    let a = o,
      c = a == s.body,
      l = c ? Sif(s) : kif(a),
      u = 0,
      h = 0;
    if (t.top < l.top + U6e(i, "top") ? h = -(l.top - t.top + U6e(r, "top")) : t.bottom > l.bottom - U6e(i, "bottom") && (h = t.bottom - t.top > l.bottom - l.top ? t.top + U6e(r, "top") - l.top : t.bottom - l.bottom + U6e(r, "bottom")), t.left < l.left + U6e(i, "left") ? u = -(l.left - t.left + U6e(r, "left")) : t.right > l.right - U6e(i, "right") && (u = t.right - l.right + U6e(r, "right")), u || h) if (c) s.defaultView.scrollBy(u, h);else {
      let g = a.scrollLeft,
        f = a.scrollTop;
      h && (a.scrollTop += h), u && (a.scrollLeft += u);
      let v = a.scrollLeft - g,
        b = a.scrollTop - f;
      t = {
        left: t.left - v,
        top: t.top - b,
        right: t.right - v,
        bottom: t.bottom - b
      };
    }
    let p = c ? "fixed" : getComputedStyle(o).position;
    if (/^(fixed|sticky)$/.test(p)) break;
    o = p == "absolute" ? o.offsetParent : s_t(o);
  }
}
function wif(e) {
  let t = e.dom.getBoundingClientRect(),
    n = Math.max(0, t.top),
    i,
    r;
  for (let s = (t.left + t.right) / 2, o = n + 1; o < Math.min(innerHeight, t.bottom); o += 5) {
    let a = e.root.elementFromPoint(s, o);
    if (!a || a == e.dom || !e.dom.contains(a)) continue;
    let c = a.getBoundingClientRect();
    if (c.top >= n - 20) {
      i = a, r = c.top;
      break;
    }
  }
  return {
    refDOM: i,
    refTop: r,
    stack: xgl(e.dom)
  };
}
function xgl(e) {
  let t = [],
    n = e.ownerDocument;
  for (let i = e; i && (t.push({
    dom: i,
    top: i.scrollTop,
    left: i.scrollLeft
  }), e != n); i = s_t(i));
  return t;
}
function Cif({
  refDOM: e,
  refTop: t,
  stack: n
}) {
  let i = e ? e.getBoundingClientRect().top : 0;
  Agl(n, i == 0 ? 0 : i - t);
}
function Agl(e, t) {
  for (let n = 0; n < e.length; n++) {
    let {
      dom: i,
      top: r,
      left: s
    } = e[n];
    i.scrollTop != r + t && (i.scrollTop = r + t), i.scrollLeft != s && (i.scrollLeft = s);
  }
}
function Tif(e) {
  if (e.setActive) return e.setActive();
  if (a_t) return e.focus(a_t);
  let t = xgl(e);
  e.focus(a_t == null ? {
    get preventScroll() {
      return a_t = {
        preventScroll: !0
      }, !0;
    }
  } : void 0), a_t || (a_t = !1, Agl(t, 0));
}
function Rgl(e, t) {
  let n,
    i = 2e8,
    r,
    s = 0,
    o = t.top,
    a = t.top,
    c,
    l;
  for (let u = e.firstChild, h = 0; u; u = u.nextSibling, h++) {
    let p;
    if (u.nodeType == 1) p = u.getClientRects();else if (u.nodeType == 3) p = gDe(u).getClientRects();else continue;
    for (let g = 0; g < p.length; g++) {
      let f = p[g];
      if (f.top <= o && f.bottom >= a) {
        o = Math.max(f.bottom, o), a = Math.min(f.top, a);
        let v = f.left > t.left ? f.left - t.left : f.right < t.left ? t.left - f.right : 0;
        if (v < i) {
          n = u, i = v, r = v && n.nodeType == 3 ? {
            left: f.right < t.left ? f.right : f.left,
            top: t.top
          } : t, u.nodeType == 1 && v && (s = h + (t.left >= (f.left + f.right) / 2 ? 1 : 0));
          continue;
        }
      } else f.top > t.top && !c && f.left <= t.left && f.right >= t.left && (c = u, l = {
        left: Math.max(f.left, Math.min(f.right, t.left)),
        top: f.top
      });
      !n && (t.left >= f.right && t.top >= f.top || t.left >= f.left && t.top >= f.bottom) && (s = h + 1);
    }
  }
  return !n && c && (n = c, r = l, i = 0), n && n.nodeType == 3 ? Eif(n, r) : !n || i && n.nodeType == 1 ? {
    node: e,
    offset: s
  } : Rgl(n, r);
}
function Eif(e, t) {
  let n = e.nodeValue.length,
    i = document.createRange(),
    r;
  for (let s = 0; s < n; s++) {
    i.setEnd(e, s + 1), i.setStart(e, s);
    let o = cZe(i, 1);
    if (o.top != o.bottom && y_s(t, o)) {
      r = {
        node: e,
        offset: s + (t.left >= (o.left + o.right) / 2 ? 1 : 0)
      };
      break;
    }
  }
  return i.detach(), r || {
    node: e,
    offset: 0
  };
}
function y_s(e, t) {
  return e.left >= t.left - 1 && e.left <= t.right + 1 && e.top >= t.top - 1 && e.top <= t.bottom + 1;
}
function Iif(e, t) {
  let n = e.parentNode;
  return n && /^li$/i.test(n.nodeName) && t.left < e.getBoundingClientRect().left ? n : e;
}
function xif(e, t, n) {
  let {
      node: i,
      offset: r
    } = Rgl(t, n),
    s = -1;
  if (i.nodeType == 1 && !i.firstChild) {
    let o = i.getBoundingClientRect();
    s = o.left != o.right && n.left > (o.left + o.right) / 2 ? 1 : -1;
  }
  return e.docView.posFromDOM(i, r, s);
}
function Aif(e, t, n, i) {
  let r = -1;
  for (let s = t, o = !1; s != e.dom;) {
    let a = e.docView.nearestDesc(s, !0),
      c;
    if (!a) return null;
    if (a.dom.nodeType == 1 && (a.node.isBlock && a.parent || !a.contentDOM) && ((c = a.dom.getBoundingClientRect()).width || c.height) && (a.node.isBlock && a.parent && !/^T(R|BODY|HEAD|FOOT)$/.test(a.dom.nodeName) && (!o && c.left > i.left || c.top > i.top ? r = a.posBefore : (!o && c.right < i.left || c.bottom < i.top) && (r = a.posAfter), o = !0), !a.contentDOM && r < 0 && !a.node.isText)) return (a.node.isBlock ? i.top < (c.top + c.bottom) / 2 : i.left < (c.left + c.right) / 2) ? a.posBefore : a.posAfter;
    s = a.dom.parentNode;
  }
  return r > -1 ? r : e.docView.posFromDOM(t, n, -1);
}
function Mgl(e, t, n) {
  let i = e.childNodes.length;
  if (i && n.top < n.bottom) for (let r = Math.max(0, Math.min(i - 1, Math.floor(i * (t.top - n.top) / (n.bottom - n.top)) - 2)), s = r;;) {
    let o = e.childNodes[s];
    if (o.nodeType == 1) {
      let a = o.getClientRects();
      for (let c = 0; c < a.length; c++) {
        let l = a[c];
        if (y_s(t, l)) return Mgl(o, t, l);
      }
    }
    if ((s = (s + 1) % i) == r) break;
  }
  return e;
}
function Rif(e, t) {
  let n = e.dom.ownerDocument,
    i,
    r = 0,
    s = yif(n, t.left, t.top);
  s && ({
    node: i,
    offset: r
  } = s);
  let o = (e.root.elementFromPoint ? e.root : n).elementFromPoint(t.left, t.top),
    a;
  if (!o || !e.dom.contains(o.nodeType != 1 ? o.parentNode : o)) {
    let l = e.dom.getBoundingClientRect();
    if (!y_s(t, l) || (o = Mgl(e.dom, t, l), !o)) return null;
  }
  if (ZV) for (let l = o; i && l; l = s_t(l)) l.draggable && (i = void 0);
  if (o = Iif(o, t), i) {
    if (Yue && i.nodeType == 1 && (r = Math.min(r, i.childNodes.length), r < i.childNodes.length)) {
      let u = i.childNodes[r],
        h;
      u.nodeName == "IMG" && (h = u.getBoundingClientRect()).right <= t.left && h.bottom > t.top && r++;
    }
    let l;
    B6t && r && i.nodeType == 1 && (l = i.childNodes[r - 1]).nodeType == 1 && l.contentEditable == "false" && l.getBoundingClientRect().top >= t.top && r--, i == e.dom && r == i.childNodes.length - 1 && i.lastChild.nodeType == 1 && t.top > i.lastChild.getBoundingClientRect().bottom ? a = e.state.doc.content.size : (r == 0 || i.nodeType != 1 || i.childNodes[r - 1].nodeName != "BR") && (a = Aif(e, i, r, t));
  }
  a == null && (a = xif(e, o, t));
  let c = e.docView.nearestDesc(o, !0);
  return {
    pos: a,
    inside: c ? c.posAtStart - c.border : -1
  };
}
function S_s(e) {
  return e.top < e.bottom || e.left < e.right;
}
function cZe(e, t) {
  let n = e.getClientRects();
  if (n.length) {
    let i = n[t < 0 ? 0 : n.length - 1];
    if (S_s(i)) return i;
  }
  return Array.prototype.find.call(n, S_s) || e.getBoundingClientRect();
}
function Dgl(e, t, n) {
  let {
      node: i,
      offset: r,
      atom: s
    } = e.docView.domFromPos(t, n < 0 ? -1 : 1),
    o = B6t || Yue;
  if (i.nodeType == 3) if (o && (Cfl.test(i.nodeValue) || (n < 0 ? !r : r == i.nodeValue.length))) {
    let c = cZe(gDe(i, r, r), n);
    if (Yue && r && /\s/.test(i.nodeValue[r - 1]) && r < i.nodeValue.length) {
      let l = cZe(gDe(i, r - 1, r - 1), -1);
      if (l.top == c.top) {
        let u = cZe(gDe(i, r, r + 1), -1);
        if (u.top != c.top) return XCn(u, u.left < l.left);
      }
    }
    return c;
  } else {
    let c = r,
      l = r,
      u = n < 0 ? 1 : -1;
    return n < 0 && !r ? (l++, u = -1) : n >= 0 && r == i.nodeValue.length ? (c--, u = 1) : n < 0 ? c-- : l++, XCn(cZe(gDe(i, c, l), u), u < 0);
  }
  if (!e.state.doc.resolve(t - (s || 0)).parent.inlineContent) {
    if (s == null && r && (n < 0 || r == Xve(i))) {
      let c = i.childNodes[r - 1];
      if (c.nodeType == 1) return k_s(c.getBoundingClientRect(), !1);
    }
    if (s == null && r < Xve(i)) {
      let c = i.childNodes[r];
      if (c.nodeType == 1) return k_s(c.getBoundingClientRect(), !0);
    }
    return k_s(i.getBoundingClientRect(), n >= 0);
  }
  if (s == null && r && (n < 0 || r == Xve(i))) {
    let c = i.childNodes[r - 1],
      l = c.nodeType == 3 ? gDe(c, Xve(c) - (o ? 0 : 1)) : c.nodeType == 1 && (c.nodeName != "BR" || !c.nextSibling) ? c : null;
    if (l) return XCn(cZe(l, 1), !1);
  }
  if (s == null && r < Xve(i)) {
    let c = i.childNodes[r];
    for (; c.pmViewDesc && c.pmViewDesc.ignoreForCoords;) c = c.nextSibling;
    let l = c ? c.nodeType == 3 ? gDe(c, 0, o ? 0 : 1) : c.nodeType == 1 ? c : null : null;
    if (l) return XCn(cZe(l, -1), !0);
  }
  return XCn(cZe(i.nodeType == 3 ? gDe(i) : i, -n), n >= 0);
}
function XCn(e, t) {
  if (e.width == 0) return e;
  let n = t ? e.left : e.right;
  return {
    top: e.top,
    bottom: e.bottom,
    left: n,
    right: n
  };
}
function k_s(e, t) {
  if (e.height == 0) return e;
  let n = t ? e.top : e.bottom;
  return {
    top: n,
    bottom: n,
    left: e.left,
    right: e.right
  };
}
function Pgl(e, t, n) {
  let i = e.state,
    r = e.root.activeElement;
  i != t && e.updateState(t), r != e.dom && e.focus();
  try {
    return n();
  } finally {
    i != t && e.updateState(i), r != e.dom && r && r.focus();
  }
}
function Mif(e, t, n) {
  let i = t.selection,
    r = n == "up" ? i.$from : i.$to;
  return Pgl(e, t, () => {
    let {
      node: s
    } = e.docView.domFromPos(r.pos, n == "up" ? -1 : 1);
    for (;;) {
      let a = e.docView.nearestDesc(s, !0);
      if (!a) break;
      if (a.node.isBlock) {
        s = a.contentDOM || a.dom;
        break;
      }
      s = a.dom.parentNode;
    }
    let o = Dgl(e, r.pos, 1);
    for (let a = s.firstChild; a; a = a.nextSibling) {
      let c;
      if (a.nodeType == 1) c = a.getClientRects();else if (a.nodeType == 3) c = gDe(a, 0, a.nodeValue.length).getClientRects();else continue;
      for (let l = 0; l < c.length; l++) {
        let u = c[l];
        if (u.bottom > u.top + 1 && (n == "up" ? o.top - u.top > (u.bottom - o.top) * 2 : u.bottom - o.bottom > (o.bottom - u.top) * 2)) return !1;
      }
    }
    return !0;
  });
}
function Dif(e, t, n) {
  let {
    $head: i
  } = t.selection;
  if (!i.parent.isTextblock) return !1;
  let r = i.parentOffset,
    s = !r,
    o = r == i.parent.content.size,
    a = e.domSelection();
  return a ? !Tfl.test(i.parent.textContent) || !a.modify ? n == "left" || n == "backward" ? s : o : Pgl(e, t, () => {
    let {
        focusNode: c,
        focusOffset: l,
        anchorNode: u,
        anchorOffset: h
      } = e.domSelectionRange(),
      p = a.caretBidiLevel;
    a.modify("move", n, "character");
    let g = i.depth ? e.docView.domAfterPos(i.before()) : e.dom,
      {
        focusNode: f,
        focusOffset: v
      } = e.domSelectionRange(),
      b = f && !g.contains(f.nodeType == 1 ? f : f.parentNode) || c == f && l == v;
    try {
      a.collapse(u, h), c && (c != u || l != h) && a.extend && a.extend(c, l);
    } catch {}
    return p != null && (a.caretBidiLevel = p), b;
  }) : i.pos == i.start() || i.pos == i.end();
}
function Pif(e, t, n) {
  return G_s == t && j_s == n ? V_s : (G_s = t, j_s = n, V_s = n == "up" || n == "down" ? Mif(e, t, n) : Dif(e, t, n));
}
function Lgl(e, t, n, i, r) {
  Fgl(i, t, e);
  let s = new c_t(void 0, e, t, n, i, i, i);
  return s.contentDOM && s.updateChildren(r, 0), s;
}
function Ngl(e, t, n) {
  let i = e.firstChild,
    r = !1;
  for (let s = 0; s < t.length; s++) {
    let o = t[s],
      a = o.dom;
    if (a.parentNode == e) {
      for (; a != i;) i = Bgl(i), r = !0;
      i = i.nextSibling;
    } else r = !0, e.insertBefore(a, i);
    if (o instanceof $6t) {
      let c = i ? i.previousSibling : e.lastChild;
      Ngl(o.contentDOM, o.children, n), i = c ? c.nextSibling : e.firstChild;
    }
  }
  for (; i;) i = Bgl(i), r = !0;
  r && n.trackWrites == e && (n.trackWrites = null);
}
function w_s(e, t, n) {
  if (e.length == 0) return hZe;
  let i = n ? hZe[0] : new H6t(),
    r = [i];
  for (let s = 0; s < e.length; s++) {
    let o = e[s].type.attrs;
    if (o) {
      o.nodeName && r.push(i = new H6t(o.nodeName));
      for (let a in o) {
        let c = o[a];
        c != null && (n && r.length == 1 && r.push(i = new H6t(t.isInline ? "span" : "div")), a == "class" ? i.class = (i.class ? i.class + " " : "") + c : a == "style" ? i.style = (i.style ? i.style + ";" : "") + c : a != "nodeName" && (i[a] = c));
      }
    }
  }
  return r;
}
function Ogl(e, t, n, i) {
  if (n == hZe && i == hZe) return t;
  let r = t;
  for (let s = 0; s < i.length; s++) {
    let o = i[s],
      a = n[s];
    if (s) {
      let c;
      a && a.nodeName == o.nodeName && r != e && (c = r.parentNode) && c.nodeName.toLowerCase() == o.nodeName || (c = document.createElement(o.nodeName), c.pmIsDeco = !0, c.appendChild(r), a = hZe[0]), r = c;
    }
    Lif(r, a || hZe[0], o);
  }
  return r;
}
function Lif(e, t, n) {
  for (let i in t) i != "class" && i != "style" && i != "nodeName" && !(i in n) && e.removeAttribute(i);
  for (let i in n) i != "class" && i != "style" && i != "nodeName" && n[i] != t[i] && e.setAttribute(i, n[i]);
  if (t.class != n.class) {
    let i = t.class ? t.class.split(" ").filter(Boolean) : [],
      r = n.class ? n.class.split(" ").filter(Boolean) : [];
    for (let s = 0; s < i.length; s++) r.indexOf(i[s]) == -1 && e.classList.remove(i[s]);
    for (let s = 0; s < r.length; s++) i.indexOf(r[s]) == -1 && e.classList.add(r[s]);
    e.classList.length == 0 && e.removeAttribute("class");
  }
  if (t.style != n.style) {
    if (t.style) {
      let i = /\s*([\w\-\xa1-\uffff]+)\s*:(?:"(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\(.*?\)|[^;])*/g,
        r;
      for (; r = i.exec(t.style);) e.style.removeProperty(r[1]);
    }
    n.style && (e.style.cssText += n.style);
  }
}
function Fgl(e, t, n) {
  return Ogl(e, e, hZe, w_s(t, n, e.nodeType != 1));
}
function Txi(e, t) {
  if (e.length != t.length) return !1;
  for (let n = 0; n < e.length; n++) if (!e[n].type.eq(t[n].type)) return !1;
  return !0;
}
function Bgl(e) {
  let t = e.nextSibling;
  return e.parentNode.removeChild(e), t;
}
function Nif(e, t) {
  let n = t,
    i = n.children.length,
    r = e.childCount,
    s = new Map(),
    o = [];
  e: for (; r > 0;) {
    let a;
    for (;;) if (i) {
      let l = n.children[i - 1];
      if (l instanceof $6t) n = l, i = l.children.length;else {
        a = l, i--;
        break;
      }
    } else {
      if (n == t) break e;
      i = n.parent.children.indexOf(n), n = n.parent;
    }
    let c = a.node;
    if (c) {
      if (c != e.child(r - 1)) break;
      --r, s.set(a, r), o.push(a);
    }
  }
  return {
    index: r,
    matched: s,
    matches: o.reverse()
  };
}
function Oif(e, t) {
  return e.type.side - t.type.side;
}
function Fif(e, t, n, i) {
  let r = t.locals(e),
    s = 0;
  if (r.length == 0) {
    for (let l = 0; l < e.childCount; l++) {
      let u = e.child(l);
      i(u, r, t.forChild(s, u), l), s += u.nodeSize;
    }
    return;
  }
  let o = 0,
    a = [],
    c = null;
  for (let l = 0;;) {
    let u, h;
    for (; o < r.length && r[o].to == s;) {
      let b = r[o++];
      b.widget && (u ? (h || (h = [u])).push(b) : u = b);
    }
    if (u) if (h) {
      h.sort(Oif);
      for (let b = 0; b < h.length; b++) n(h[b], l, !!c);
    } else n(u, l, !!c);
    let p, g;
    if (c) g = -1, p = c, c = null;else if (l < e.childCount) g = l, p = e.child(l++);else break;
    for (let b = 0; b < a.length; b++) a[b].to <= s && a.splice(b--, 1);
    for (; o < r.length && r[o].from <= s && r[o].to > s;) a.push(r[o++]);
    let f = s + p.nodeSize;
    if (p.isText) {
      let b = f;
      o < r.length && r[o].from < b && (b = r[o].from);
      for (let y = 0; y < a.length; y++) a[y].to < b && (b = a[y].to);
      b < f && (c = p.cut(b - s), p = p.cut(0, b - s), f = b, g = -1);
    } else for (; o < r.length && r[o].to < f;) o++;
    let v = p.isInline && !p.isLeaf ? a.filter(b => !b.inline) : a.slice();
    i(p, v, t.forChild(s, p), g), s = f;
  }
}
function Bif(e) {
  if (e.nodeName == "UL" || e.nodeName == "OL") {
    let t = e.style.cssText;
    e.style.cssText = t + "; list-style: square !important", window.getComputedStyle(e).listStyle, e.style.cssText = t;
  }
}
function Uif(e, t, n, i) {
  for (let r = 0, s = 0; r < e.childCount && s <= i;) {
    let o = e.child(r++),
      a = s;
    if (s += o.nodeSize, !o.isText) continue;
    let c = o.text;
    for (; r < e.childCount;) {
      let l = e.child(r++);
      if (s += l.nodeSize, !l.isText) break;
      c += l.text;
    }
    if (s >= n) {
      if (s >= i && c.slice(i - t.length - a, i - a) == t) return i - t.length;
      let l = a < i ? c.lastIndexOf(t, i - a - 1) : -1;
      if (l >= 0 && l + t.length + a >= n) return a + l;
      if (n == i && c.length >= i + t.length - a && c.slice(i - a, i - a + t.length) == t) return i;
    }
  }
  return -1;
}
function C_s(e, t, n, i, r) {
  let s = [];
  for (let o = 0, a = 0; o < e.length; o++) {
    let c = e[o],
      l = a,
      u = a += c.size;
    l >= n || u <= t ? s.push(c) : (l < t && s.push(c.slice(0, t - l, i)), r && (s.push(r), r = void 0), u > n && s.push(c.slice(n - l, c.size, i)));
  }
  return s;
}
function T_s(e, t = null) {
  let n = e.domSelectionRange(),
    i = e.state.doc;
  if (!n.focusNode) return null;
  let r = e.docView.nearestDesc(n.focusNode),
    s = r && r.size == 0,
    o = e.docView.posFromDOM(n.focusNode, n.focusOffset, 1);
  if (o < 0) return null;
  let a = i.resolve(o),
    c,
    l;
  if (n0n(n)) {
    for (c = o; r && !r.node;) r = r.parent;
    let h = r.node;
    if (r && h.isAtom && M_.isSelectable(h) && r.parent && !(h.isInline && _if(n.focusNode, n.focusOffset, r.dom))) {
      let p = r.posBefore;
      l = new M_(o == p ? a : i.resolve(p));
    }
  } else {
    if (n instanceof e.dom.ownerDocument.defaultView.Selection && n.rangeCount > 1) {
      let h = o,
        p = o;
      for (let g = 0; g < n.rangeCount; g++) {
        let f = n.getRangeAt(g);
        h = Math.min(h, e.docView.posFromDOM(f.startContainer, f.startOffset, 1)), p = Math.max(p, e.docView.posFromDOM(f.endContainer, f.endOffset, -1));
      }
      if (h < 0) return null;
      [c, o] = p == e.state.selection.anchor ? [p, h] : [h, p], a = i.resolve(o);
    } else c = e.docView.posFromDOM(n.anchorNode, n.anchorOffset, 1);
    if (c < 0) return null;
  }
  let u = i.resolve(c);
  if (!l) {
    let h = t == "pointer" || e.state.selection.head < a.pos && !s ? 1 : -1;
    l = I_s(e, u, a, h);
  }
  return l;
}
function Ugl(e) {
  return e.editable ? e.hasFocus() : Vgl(e) && document.activeElement && document.activeElement.contains(e.dom);
}
function $6e(e, t = !1) {
  let n = e.state.selection;
  if (Wgl(e, n), !Ugl(e)) return;
  let i = e.input.mouseDown;
  if (!t && uG && i) {
    let r = e.domSelectionRange(),
      s = e.domObserver.currentSelection;
    if (r.anchorNode && s.anchorNode && uZe(r.anchorNode, r.anchorOffset, s.anchorNode, s.anchorOffset) && i.delaySelUpdate()) {
      e.domObserver.setCurSelection();
      return;
    }
  }
  if (e.domObserver.disconnectSelection(), e.cursorWrapper) Hif(e);else {
    let {
        anchor: r,
        head: s
      } = n,
      o,
      a;
    X_s && !(n instanceof Vg) && (n.$from.parent.inlineContent || (o = $gl(e, n.from)), !n.empty && !n.$from.parent.inlineContent && (a = $gl(e, n.to))), e.docView.setSelection(r, s, e, t), X_s && (o && Hgl(o), a && Hgl(a)), n.visible ? e.dom.classList.remove("ProseMirror-hideselection") : (e.dom.classList.add("ProseMirror-hideselection"), "onselectionchange" in document && $if(e));
  }
  e.domObserver.setCurSelection(), e.domObserver.connectSelection();
}
function $gl(e, t) {
  let {
      node: n,
      offset: i
    } = e.docView.domFromPos(t, 0),
    r = i < n.childNodes.length ? n.childNodes[i] : null,
    s = i ? n.childNodes[i - 1] : null;
  if (ZV && r && r.contentEditable == "false") return E_s(r);
  if ((!r || r.contentEditable == "false") && (!s || s.contentEditable == "false")) {
    if (r) return E_s(r);
    if (s) return E_s(s);
  }
}
function E_s(e) {
  return e.contentEditable = "true", ZV && e.draggable && (e.draggable = !1, e.wasDraggable = !0), e;
}
function Hgl(e) {
  e.contentEditable = "false", e.wasDraggable && (e.draggable = !0, e.wasDraggable = null);
}
function $if(e) {
  let t = e.dom.ownerDocument;
  t.removeEventListener("selectionchange", e.input.hideSelectionGuard);
  let n = e.domSelectionRange(),
    i = n.anchorNode,
    r = n.anchorOffset;
  t.addEventListener("selectionchange", e.input.hideSelectionGuard = () => {
    (n.anchorNode != i || n.anchorOffset != r) && (t.removeEventListener("selectionchange", e.input.hideSelectionGuard), setTimeout(() => {
      (!Ugl(e) || e.state.selection.visible) && e.dom.classList.remove("ProseMirror-hideselection");
    }, 20));
  });
}
function Hif(e) {
  let t = e.domSelection();
  if (!t) return;
  let n = e.cursorWrapper.dom,
    i = n.nodeName == "IMG";
  i ? t.collapse(n.parentNode, lG(n) + 1) : t.collapse(n, 0), !i && !e.state.selection.visible && Dee && G6e <= 11 && (n.disabled = !0, n.disabled = !1);
}
function Wgl(e, t) {
  if (t instanceof M_) {
    let n = e.docView.descAt(t.from);
    n != e.lastSelectedViewDesc && (Ggl(e), n && n.selectNode(), e.lastSelectedViewDesc = n);
  } else Ggl(e);
}
function Ggl(e) {
  e.lastSelectedViewDesc && (e.lastSelectedViewDesc.parent && e.lastSelectedViewDesc.deselectNode(), e.lastSelectedViewDesc = void 0);
}
function I_s(e, t, n, i) {
  return e.someProp("createSelectionBetween", r => r(e, t, n)) || Vg.between(t, n, i);
}
function jgl(e) {
  return e.editable && !e.hasFocus() ? !1 : Vgl(e);
}