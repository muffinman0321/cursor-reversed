function Vgl(e) {
  let t = e.domSelectionRange();
  if (!t.anchorNode) return !1;
  try {
    return e.dom.contains(t.anchorNode.nodeType == 3 ? t.anchorNode.parentNode : t.anchorNode) && (e.editable || e.dom.contains(t.focusNode.nodeType == 3 ? t.focusNode.parentNode : t.focusNode));
  } catch {
    return !1;
  }
}
function Wif(e) {
  let t = e.docView.domFromPos(e.state.selection.anchor, 0),
    n = e.domSelectionRange();
  return uZe(t.node, t.offset, n.anchorNode, n.anchorOffset);
}
function x_s(e, t) {
  let {
      $anchor: n,
      $head: i
    } = e.selection,
    r = t > 0 ? n.max(i) : n.min(i),
    s = r.parent.inlineContent ? r.depth ? e.doc.resolve(t > 0 ? r.after() : r.before()) : null : r;
  return s && lb.findFrom(s, t);
}
function lZe(e, t) {
  return e.dispatch(e.state.tr.setSelection(t).scrollIntoView()), !0;
}
function qgl(e, t, n) {
  let i = e.state.selection;
  if (i instanceof Vg) {
    if (n.indexOf("s") > -1) {
      let {
          $head: r
        } = i,
        s = r.textOffset ? null : t < 0 ? r.nodeBefore : r.nodeAfter;
      if (!s || s.isText || !s.isLeaf) return !1;
      let o = e.state.doc.resolve(r.pos + s.nodeSize * (t < 0 ? -1 : 1));
      return lZe(e, new Vg(i.$anchor, o));
    } else if (i.empty) {
      if (e.endOfTextblock(t > 0 ? "forward" : "backward")) {
        let r = x_s(e.state, t);
        return r && r instanceof M_ ? lZe(e, r) : !1;
      } else if (!(Xue && n.indexOf("m") > -1)) {
        let r = i.$head,
          s = r.textOffset ? null : t < 0 ? r.nodeBefore : r.nodeAfter,
          o;
        if (!s || s.isText) return !1;
        let a = t < 0 ? r.pos - s.nodeSize : r.pos;
        return s.isAtom || (o = e.docView.descAt(a)) && !o.contentDOM ? M_.isSelectable(s) ? lZe(e, new M_(t < 0 ? e.state.doc.resolve(r.pos - s.nodeSize) : r)) : B6t ? lZe(e, new Vg(e.state.doc.resolve(t < 0 ? a : a + s.nodeSize))) : !1 : !1;
      }
    } else return !1;
  } else {
    if (i instanceof M_ && i.node.isInline) return lZe(e, new Vg(t > 0 ? i.$to : i.$from));
    {
      let r = x_s(e.state, t);
      return r ? lZe(e, r) : !1;
    }
  }
}
function Exi(e) {
  return e.nodeType == 3 ? e.nodeValue.length : e.childNodes.length;
}
function ZCn(e, t) {
  let n = e.pmViewDesc;
  return n && n.size == 0 && (t < 0 || e.nextSibling || e.nodeName != "BR");
}
function F6t(e, t) {
  return t < 0 ? Gif(e) : jif(e);
}
function Gif(e) {
  let t = e.domSelectionRange(),
    n = t.focusNode,
    i = t.focusOffset;
  if (!n) return;
  let r,
    s,
    o = !1;
  for (Yue && n.nodeType == 1 && i < Exi(n) && ZCn(n.childNodes[i], -1) && (o = !0);;) if (i > 0) {
    if (n.nodeType != 1) break;
    {
      let a = n.childNodes[i - 1];
      if (ZCn(a, -1)) r = n, s = --i;else if (a.nodeType == 3) n = a, i = n.nodeValue.length;else break;
    }
  } else {
    if (zgl(n)) break;
    {
      let a = n.previousSibling;
      for (; a && ZCn(a, -1);) r = n.parentNode, s = lG(a), a = a.previousSibling;
      if (a) n = a, i = Exi(n);else {
        if (n = n.parentNode, n == e.dom) break;
        i = 0;
      }
    }
  }
  o ? A_s(e, n, i) : r && A_s(e, r, s);
}
function jif(e) {
  let t = e.domSelectionRange(),
    n = t.focusNode,
    i = t.focusOffset;
  if (!n) return;
  let r = Exi(n),
    s,
    o;
  for (;;) if (i < r) {
    if (n.nodeType != 1) break;
    let a = n.childNodes[i];
    if (ZCn(a, 1)) s = n, o = ++i;else break;
  } else {
    if (zgl(n)) break;
    {
      let a = n.nextSibling;
      for (; a && ZCn(a, 1);) s = a.parentNode, o = lG(a) + 1, a = a.nextSibling;
      if (a) n = a, i = 0, r = Exi(n);else {
        if (n = n.parentNode, n == e.dom) break;
        i = r = 0;
      }
    }
  }
  s && A_s(e, s, o);
}
function zgl(e) {
  let t = e.pmViewDesc;
  return t && t.node && t.node.isBlock;
}
function Vif(e, t) {
  for (; e && t == e.childNodes.length && !YCn(e);) t = lG(e) + 1, e = e.parentNode;
  for (; e && t < e.childNodes.length;) {
    let n = e.childNodes[t];
    if (n.nodeType == 3) return n;
    if (n.nodeType == 1 && n.contentEditable == "false") break;
    e = n, t = 0;
  }
}
function qif(e, t) {
  for (; e && !t && !YCn(e);) t = lG(e), e = e.parentNode;
  for (; e && t;) {
    let n = e.childNodes[t - 1];
    if (n.nodeType == 3) return n;
    if (n.nodeType == 1 && n.contentEditable == "false") break;
    e = n, t = e.childNodes.length;
  }
}
function A_s(e, t, n) {
  if (t.nodeType != 3) {
    let s, o;
    (o = Vif(t, n)) ? (t = o, n = 0) : (s = qif(t, n)) && (t = s, n = s.nodeValue.length);
  }
  let i = e.domSelection();
  if (!i) return;
  if (n0n(i)) {
    let s = document.createRange();
    s.setEnd(t, n), s.setStart(t, n), i.removeAllRanges(), i.addRange(s);
  } else i.extend && i.extend(t, n);
  e.domObserver.setCurSelection();
  let {
    state: r
  } = e;
  setTimeout(() => {
    e.state == r && $6e(e);
  }, 50);
}
function Kgl(e, t) {
  let n = e.state.doc.resolve(t);
  if (!(uG || W_s) && n.parent.inlineContent) {
    let r = e.coordsAtPos(t);
    if (t > n.start()) {
      let s = e.coordsAtPos(t - 1),
        o = (s.top + s.bottom) / 2;
      if (o > r.top && o < r.bottom && Math.abs(s.left - r.left) > 1) return s.left < r.left ? "ltr" : "rtl";
    }
    if (t < n.end()) {
      let s = e.coordsAtPos(t + 1),
        o = (s.top + s.bottom) / 2;
      if (o > r.top && o < r.bottom && Math.abs(s.left - r.left) > 1) return s.left > r.left ? "ltr" : "rtl";
    }
  }
  return getComputedStyle(e.dom).direction == "rtl" ? "rtl" : "ltr";
}
function Ygl(e, t, n) {
  let i = e.state.selection;
  if (i instanceof Vg && !i.empty || n.indexOf("s") > -1 || Xue && n.indexOf("m") > -1) return !1;
  let {
    $from: r,
    $to: s
  } = i;
  if (!r.parent.inlineContent || e.endOfTextblock(t < 0 ? "up" : "down")) {
    let o = x_s(e.state, t);
    if (o && o instanceof M_) return lZe(e, o);
  }
  if (!r.parent.inlineContent) {
    let o = t < 0 ? r : s,
      a = i instanceof E0e ? lb.near(o, t) : lb.findFrom(o, t);
    return a ? lZe(e, a) : !1;
  }
  return !1;
}
function Xgl(e, t) {
  if (!(e.state.selection instanceof Vg)) return !0;
  let {
    $head: n,
    $anchor: i,
    empty: r
  } = e.state.selection;
  if (!n.sameParent(i)) return !0;
  if (!r) return !1;
  if (e.endOfTextblock(t > 0 ? "forward" : "backward")) return !0;
  let s = !n.textOffset && (t < 0 ? n.nodeBefore : n.nodeAfter);
  if (s && !s.isText) {
    let o = e.state.tr;
    return t < 0 ? o.delete(n.pos - s.nodeSize, n.pos) : o.delete(n.pos, n.pos + s.nodeSize), e.dispatch(o), !0;
  }
  return !1;
}
function Zgl(e, t, n) {
  e.domObserver.stop(), t.contentEditable = n, e.domObserver.start();
}
function zif(e) {
  if (!ZV || e.state.selection.$head.parentOffset > 0) return !1;
  let {
    focusNode: t,
    focusOffset: n
  } = e.domSelectionRange();
  if (t && t.nodeType == 1 && n == 0 && t.firstChild && t.firstChild.contentEditable == "false") {
    let i = t.firstChild;
    Zgl(e, i, "true"), setTimeout(() => Zgl(e, i, "false"), 20);
  }
  return !1;
}
function Kif(e) {
  let t = "";
  return e.ctrlKey && (t += "c"), e.metaKey && (t += "m"), e.altKey && (t += "a"), e.shiftKey && (t += "s"), t;
}
function Yif(e, t) {
  let n = t.keyCode,
    i = Kif(t);
  if (n == 8 || Xue && n == 72 && i == "c") return Xgl(e, -1) || F6t(e, -1);
  if (n == 46 && !t.shiftKey || Xue && n == 68 && i == "c") return Xgl(e, 1) || F6t(e, 1);
  if (n == 13 || n == 27) return !0;
  if (n == 37 || Xue && n == 66 && i == "c") {
    let r = n == 37 ? Kgl(e, e.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return qgl(e, r, i) || F6t(e, r);
  } else if (n == 39 || Xue && n == 70 && i == "c") {
    let r = n == 39 ? Kgl(e, e.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return qgl(e, r, i) || F6t(e, r);
  } else {
    if (n == 38 || Xue && n == 80 && i == "c") return Ygl(e, -1, i) || F6t(e, -1);
    if (n == 40 || Xue && n == 78 && i == "c") return zif(e) || Ygl(e, 1, i) || F6t(e, 1);
    if (i == (Xue ? "m" : "c") && (n == 66 || n == 73 || n == 89 || n == 90)) return !0;
  }
  return !1;
}
function R_s(e, t) {
  e.someProp("transformCopied", g => {
    t = g(t, e);
  });
  let n = [],
    {
      content: i,
      openStart: r,
      openEnd: s
    } = t;
  for (; r > 1 && s > 1 && i.childCount == 1 && i.firstChild.childCount == 1;) {
    r--, s--;
    let g = i.firstChild;
    n.push(g.type.name, g.attrs != g.type.defaultAttrs ? g.attrs : null), i = g.content;
  }
  let o = e.someProp("clipboardSerializer") || _6t.fromSchema(e.state.schema),
    a = ifl(),
    c = a.createElement("div");
  c.appendChild(o.serializeFragment(i, {
    document: a
  }));
  let l = c.firstChild,
    u,
    h = 0;
  for (; l && l.nodeType == 1 && (u = Z_s[l.nodeName.toLowerCase()]);) {
    for (let g = u.length - 1; g >= 0; g--) {
      let f = a.createElement(u[g]);
      for (; c.firstChild;) f.appendChild(c.firstChild);
      c.appendChild(f), h++;
    }
    l = c.firstChild;
  }
  l && l.nodeType == 1 && l.setAttribute("data-pm-slice", `${r} ${s}${h ? ` -${h}` : ""} ${JSON.stringify(n)}`);
  let p = e.someProp("clipboardTextSerializer", g => g(t, e)) || t.content.textBetween(0, t.content.size, `

`);
  return {
    dom: c,
    text: p,
    slice: t
  };
}
function Qgl(e, t, n, i, r) {
  let s = r.parent.type.spec.code,
    o,
    a;
  if (!n && !t) return null;
  let c = !!t && (i || s || !n);
  if (c) {
    if (e.someProp("transformPastedText", p => {
      t = p(t, s || i, e);
    }), s) return a = new gm(jd.from(e.state.schema.text(t.replace(/\r\n?/g, `
`))), 0, 0), e.someProp("transformPasted", p => {
      a = p(a, e, !0);
    }), a;
    let h = e.someProp("clipboardTextParser", p => p(t, r, i, e));
    if (h) a = h;else {
      let p = r.marks(),
        {
          schema: g
        } = e.state,
        f = _6t.fromSchema(g);
      o = document.createElement("div"), t.split(/(?:\r\n?|\n)+/).forEach(v => {
        let b = o.appendChild(document.createElement("p"));
        v && b.appendChild(f.serializeNode(g.text(v, p)));
      });
    }
  } else e.someProp("transformPastedHTML", h => {
    n = h(n, e);
  }), o = Qif(n), B6t && Jif(o);
  let l = o && o.querySelector("[data-pm-slice]"),
    u = l && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(l.getAttribute("data-pm-slice") || "");
  if (u && u[3]) for (let h = +u[3]; h > 0; h--) {
    let p = o.firstChild;
    for (; p && p.nodeType != 1;) p = p.nextSibling;
    if (!p) break;
    o = p;
  }
  if (a || (a = (e.someProp("clipboardParser") || e.someProp("domParser") || Wvt.fromSchema(e.state.schema)).parseSlice(o, {
    preserveWhitespace: !!(c || u),
    context: r,
    ruleFromNode(p) {
      return p.nodeName == "BR" && !p.nextSibling && p.parentNode && !Afl.test(p.parentNode.nodeName) ? {
        ignore: !0
      } : null;
    }
  })), u) a = erf(nfl(a, +u[1], +u[2]), u[4]);else if (a = gm.maxOpen(Xif(a.content, r), !0), a.openStart || a.openEnd) {
    let h = 0,
      p = 0;
    for (let g = a.content.firstChild; h < a.openStart && !g.type.spec.isolating; h++, g = g.firstChild);
    for (let g = a.content.lastChild; p < a.openEnd && !g.type.spec.isolating; p++, g = g.lastChild);
    a = nfl(a, h, p);
  }
  return e.someProp("transformPasted", h => {
    a = h(a, e, c);
  }), a;
}
function Xif(e, t) {
  if (e.childCount < 2) return e;
  for (let n = t.depth; n >= 0; n--) {
    let r = t.node(n).contentMatchAt(t.index(n)),
      s,
      o = [];
    if (e.forEach(a => {
      if (!o) return;
      let c = r.findWrapping(a.type),
        l;
      if (!c) return o = null;
      if (l = o.length && s.length && efl(c, s, a, o[o.length - 1], 0)) o[o.length - 1] = l;else {
        o.length && (o[o.length - 1] = tfl(o[o.length - 1], s.length));
        let u = Jgl(a, c);
        o.push(u), r = r.matchType(u.type), s = c;
      }
    }), o) return jd.from(o);
  }
  return e;
}
function Jgl(e, t, n = 0) {
  for (let i = t.length - 1; i >= n; i--) e = t[i].create(null, jd.from(e));
  return e;
}
function efl(e, t, n, i, r) {
  if (r < e.length && r < t.length && e[r] == t[r]) {
    let s = efl(e, t, n, i.lastChild, r + 1);
    if (s) return i.copy(i.content.replaceChild(i.childCount - 1, s));
    if (i.contentMatchAt(i.childCount).matchType(r == e.length - 1 ? n.type : e[r + 1])) return i.copy(i.content.append(jd.from(Jgl(n, e, r + 1))));
  }
}
function tfl(e, t) {
  if (t == 0) return e;
  let n = e.content.replaceChild(e.childCount - 1, tfl(e.lastChild, t - 1)),
    i = e.contentMatchAt(e.childCount).fillBefore(jd.empty, !0);
  return e.copy(n.append(i));
}
function M_s(e, t, n, i, r, s) {
  let o = t < 0 ? e.firstChild : e.lastChild,
    a = o.content;
  return e.childCount > 1 && (s = 0), r < i - 1 && (a = M_s(a, t, n, i, r + 1, s)), r >= n && (a = t < 0 ? o.contentMatchAt(0).fillBefore(a, s <= r).append(a) : a.append(o.contentMatchAt(o.childCount).fillBefore(jd.empty, !0))), e.replaceChild(t < 0 ? 0 : e.childCount - 1, o.copy(a));
}
function nfl(e, t, n) {
  return t < e.openStart && (e = new gm(M_s(e.content, -1, t, e.openStart, 0, e.openEnd), t, e.openEnd)), n < e.openEnd && (e = new gm(M_s(e.content, 1, n, e.openEnd, 0, 0), e.openStart, n)), e;
}
function ifl() {
  return document.implementation.createHTMLDocument("title");
}
function Zif(e) {
  let t = window.trustedTypes;
  if (!t) return e;
  if (!W6t) {
    if (W6t = t.defaultPolicy) try {
      return W6t.createHTML(e);
    } catch {}
    W6t = t.createPolicy("ProseMirrorClipboard", {
      createHTML: n => n
    });
  }
  return W6t.createHTML(e);
}
function Qif(e) {
  let t = /^(\s*<meta [^>]*>)*/.exec(e);
  t && (e = e.slice(t[0].length));
  let n = ifl(),
    i = n.body,
    r = /<([a-z][^>\s]+)/i.exec(e),
    s;
  if ((s = r && Z_s[r[1].toLowerCase()]) && (e = s.map(o => "<" + o + ">").join("") + e + s.map(o => "</" + o + ">").reverse().join("")), i.innerHTML = Zif(e), s) for (let o = 0; o < s.length; o++) i = i.querySelector(s[o]) || i;
  for (let o = 0; o < n.styleSheets.length; o++) {
    let a = n.styleSheets[o];
    for (let c = 0; c < a.rules.length; c++) {
      let l = a.rules[c];
      if (l instanceof CSSStyleRule) {
        let u = i.querySelectorAll(l.selectorText);
        for (let h = 0; h < u.length; h++) u[h].style.cssText += l.style.cssText;
      }
    }
  }
  return i;
}
function Jif(e) {
  let t = e.querySelectorAll(uG ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let n = 0; n < t.length; n++) {
    let i = t[n];
    i.childNodes.length == 1 && i.textContent == "\xA0" && i.parentNode && i.parentNode.replaceChild(e.ownerDocument.createTextNode(" "), i);
  }
}
function erf(e, t) {
  if (!e.size) return e;
  let n = e.content.firstChild.type.schema,
    i;
  try {
    i = JSON.parse(t);
  } catch {
    return e;
  }
  let {
    content: r,
    openStart: s,
    openEnd: o
  } = e;
  for (let a = i.length - 2; a >= 0; a -= 2) {
    let c = n.nodes[i[a]];
    if (!c || c.hasRequiredAttrs()) break;
    try {
      c.checkAttrs(i[a + 1]);
    } catch {
      break;
    }
    r = jd.from(c.create(i[a + 1], r)), s++, o++;
  }
  return new gm(r, s, o);
}
function trf(e) {
  for (let t in YY) {
    let n = YY[t];
    e.dom.addEventListener(t, e.input.eventHandlers[t] = i => {
      irf(e, i) && !P_s(e, i) && (e.editable || !(i.type in XY)) && n(e, i);
    }, Rfl[t] ? {
      passive: !0
    } : void 0);
  }
  ZV && e.dom.addEventListener("input", () => null), D_s(e);
}
function H6e(e, t) {
  e.input.lastSelectionOrigin = t, e.input.lastSelectionTime = Date.now();
}
function nrf(e) {
  e.input.mouseDown && e.input.mouseDown.done(), e.domObserver.stop();
  for (let t in e.input.eventHandlers) e.dom.removeEventListener(t, e.input.eventHandlers[t]);
  clearTimeout(e.input.composingTimeout), clearTimeout(e.input.lastIOSEnterFallbackTimeout);
}
function D_s(e) {
  e.someProp("handleDOMEvents", t => {
    for (let n in t) e.input.eventHandlers[n] || e.dom.addEventListener(n, e.input.eventHandlers[n] = i => P_s(e, i));
  });
}
function P_s(e, t) {
  return e.someProp("handleDOMEvents", n => {
    let i = n[t.type];
    return i ? i(e, t) || t.defaultPrevented : !1;
  });
}
function irf(e, t) {
  if (!t.bubbles) return !0;
  if (t.defaultPrevented) return !1;
  for (let n = t.target; n != e.dom; n = n.parentNode) if (!n || n.nodeType == 11 || n.pmViewDesc && n.pmViewDesc.stopEvent(t)) return !1;
  return !0;
}
function rrf(e, t) {
  !P_s(e, t) && YY[t.type] && (e.editable || !(t.type in XY)) && YY[t.type](e, t);
}
function QCn(e) {
  return {
    left: e.clientX,
    top: e.clientY
  };
}
function srf(e, t) {
  let n = t.x - e.clientX,
    i = t.y - e.clientY;
  return n * n + i * i < 100;
}
function L_s(e, t, n, i, r) {
  if (i == -1) return !1;
  let s = e.state.doc.resolve(i);
  for (let o = s.depth + 1; o > 0; o--) if (e.someProp(t, a => o > s.depth ? a(e, n, s.nodeAfter, s.before(o), r, !0) : a(e, n, s.node(o), s.before(o), r, !1))) return !0;
  return !1;
}
function JCn(e, t, n) {
  if (e.focused || e.focus(), e.state.selection.eq(t)) return;
  let i = e.state.tr.setSelection(t);
  n == "pointer" && i.setMeta("pointer", !0), e.dispatch(i);
}
function orf(e, t) {
  if (t == -1) return !1;
  let n = e.state.doc.resolve(t),
    i = n.nodeAfter;
  return i && i.isAtom && M_.isSelectable(i) ? (JCn(e, new M_(n), "pointer"), !0) : !1;
}
function arf(e, t) {
  if (t == -1) return !1;
  let n = e.state.selection,
    i,
    r;
  n instanceof M_ && (i = n.node);
  let s = e.state.doc.resolve(t);
  for (let o = s.depth + 1; o > 0; o--) {
    let a = o > s.depth ? s.nodeAfter : s.node(o);
    if (M_.isSelectable(a)) {
      i && n.$from.depth > 0 && o >= n.$from.depth && s.before(n.$from.depth + 1) == n.$from.pos ? r = s.before(n.$from.depth) : r = s.before(o);
      break;
    }
  }
  return r != null ? (JCn(e, M_.create(e.state.doc, r), "pointer"), !0) : !1;
}
function crf(e, t, n, i, r) {
  return L_s(e, "handleClickOn", t, n, i) || e.someProp("handleClick", s => s(e, t, i)) || (r ? arf(e, n) : orf(e, n));
}
function lrf(e, t, n, i) {
  return L_s(e, "handleDoubleClickOn", t, n, i) || e.someProp("handleDoubleClick", r => r(e, t, i));
}
function urf(e, t, n, i) {
  return L_s(e, "handleTripleClickOn", t, n, i) || e.someProp("handleTripleClick", r => r(e, t, i)) || drf(e, n, i);
}
function drf(e, t, n) {
  if (n.button != 0) return !1;
  let i = rfl(e, t, !0),
    r = e.state.doc;
  return i ? (JCn(e, i, "pointer"), i instanceof Vg && r.eq(e.state.doc) && (e.input.mouseDown = new Pfl(e, i)), !0) : !1;
}
function rfl(e, t, n) {
  let i = e.state.doc;
  if (t == -1) return i.inlineContent ? Vg.create(i, 0, i.content.size) : null;
  let r = i.resolve(t);
  for (let s = r.depth + 1; s > 0; s--) {
    let o = s > r.depth ? r.nodeAfter : r.node(s),
      a = r.before(s);
    if (o.inlineContent) return Vg.create(i, a + 1, a + 1 + o.content.size);
    if (n && M_.isSelectable(o)) return M_.create(i, a);
  }
  return null;
}
function N_s(e) {
  return Ixi(e);
}
function sfl(e, t) {
  return e.composing ? !0 : ZV && Math.abs(Date.now() - e.input.compositionEndedAt) < 500 ? (e.input.compositionEndedAt = -2e8, !0) : !1;
}
function hrf(e) {
  let {
    focusNode: t,
    focusOffset: n
  } = e.domSelectionRange();
  if (!t || t.nodeType != 1 || n >= t.childNodes.length) return !1;
  let i = t.childNodes[n];
  return i.nodeType == 1 && i.contentEditable == "false";
}
function ofl(e, t) {
  clearTimeout(e.input.composingTimeout), t > -1 && (e.input.composingTimeout = setTimeout(() => Ixi(e), t));
}
function afl(e) {
  for (e.composing && (e.input.composing = !1, e.input.compositionEndedAt = Date.now()); e.input.compositionNodes.length > 0;) e.input.compositionNodes.pop().markParentsDirty();
}
function prf(e) {
  let t = e.domSelectionRange();
  if (!t.focusNode) return null;
  let n = fif(t.focusNode, t.focusOffset),
    i = vif(t.focusNode, t.focusOffset);
  if (n && i && n != i) {
    let r = i.pmViewDesc,
      s = e.domObserver.lastChangedTextNode;
    if (n == s || i == s) return s;
    if (!r || !r.isText(i.nodeValue)) return i;
    if (e.input.compositionNode == i) {
      let o = n.pmViewDesc;
      if (!(!o || !o.isText(n.nodeValue))) return i;
    }
  }
  return n || i;
}
function Ixi(e, t = !1) {
  if (!(fDe && e.domObserver.flushingSoon >= 0)) {
    if (e.domObserver.forceFlush(), afl(e), t || e.docView && e.docView.dirty) {
      let n = T_s(e),
        i = e.state.selection;
      return n && !n.eq(i) ? e.dispatch(e.state.tr.setSelection(n)) : (e.markCursor || t) && !i.$from.node(i.$from.sharedDepth(i.to)).inlineContent ? e.dispatch(e.state.tr.deleteSelection()) : e.updateState(e.state), !0;
    }
    return !1;
  }
}
function mrf(e, t) {
  if (!e.dom.parentNode) return;
  let n = e.dom.parentNode.appendChild(document.createElement("div"));
  n.appendChild(t), n.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let i = getSelection(),
    r = document.createRange();
  r.selectNodeContents(t), e.dom.blur(), i.removeAllRanges(), i.addRange(r), setTimeout(() => {
    n.parentNode && n.parentNode.removeChild(n), e.focus();
  }, 50);
}
function grf(e) {
  return e.openStart == 0 && e.openEnd == 0 && e.content.childCount == 1 ? e.content.firstChild : null;
}
function frf(e, t) {
  if (!e.dom.parentNode) return;
  let n = e.input.shiftKey || e.state.selection.$from.parent.type.spec.code,
    i = e.dom.parentNode.appendChild(document.createElement(n ? "textarea" : "div"));
  n || (i.contentEditable = "true"), i.style.cssText = "position: fixed; left: -10000px; top: 10px", i.focus();
  let r = e.input.shiftKey && e.input.lastKeyCode != 45;
  setTimeout(() => {
    e.focus(), i.parentNode && i.parentNode.removeChild(i), n ? e0n(e, i.value, null, r, t) : e0n(e, i.textContent, i.innerHTML, r, t);
  }, 50);
}
function e0n(e, t, n, i, r) {
  let s = Qgl(e, t, n, i, e.state.selection.$from);
  if (e.someProp("handlePaste", c => c(e, r, s || gm.empty))) return !0;
  if (!s) return !1;
  let o = grf(s),
    a = o ? e.state.tr.replaceSelectionWith(o, i) : e.state.tr.replaceSelection(s);
  return e.dispatch(a.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function cfl(e) {
  let t = e.getData("text/plain") || e.getData("Text");
  if (t) return t;
  let n = e.getData("text/uri-list");
  return n ? n.replace(/\r?\n/g, " ") : "";
}
function lfl(e, t) {
  let n;
  return e.someProp("dragCopies", i => {
    n = n || i(t);
  }), n != null ? !n : !t[Nfl];
}
function vrf(e, t, n) {
  if (!t.dataTransfer) return;
  let i = e.posAtCoords(QCn(t));
  if (!i) return;
  let r = e.state.doc.resolve(i.pos),
    s = n && n.slice;
  s ? e.someProp("transformPasted", g => {
    s = g(s, e, !1);
  }) : s = Qgl(e, cfl(t.dataTransfer), G6t ? null : t.dataTransfer.getData("text/html"), !1, r);
  let o = !!(n && lfl(e, t));
  if (e.someProp("handleDrop", g => g(e, t, s || gm.empty, o))) {
    t.preventDefault();
    return;
  }
  if (!s) return;
  t.preventDefault();
  let a = s ? Epl(e.state.doc, r.pos, s) : r.pos;
  a == null && (a = r.pos);
  let c = e.state.tr;
  if (o) {
    let {
      node: g
    } = n;
    g ? g.replace(c) : c.deleteSelection();
  }
  let l = c.mapping.map(a),
    u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1,
    h = c.doc;
  if (u ? c.replaceRangeWith(l, l, s.content.firstChild) : c.replaceRange(l, l, s), c.doc.eq(h)) return;
  let p = c.doc.resolve(l);
  if (u && M_.isSelectable(s.content.firstChild) && p.nodeAfter && p.nodeAfter.sameMarkup(s.content.firstChild)) c.setSelection(new M_(p));else {
    let g = c.mapping.map(a);
    c.mapping.maps[c.mapping.maps.length - 1].forEach((f, v, b, y) => g = y), c.setSelection(I_s(e, p, c.doc.resolve(g)));
  }
  e.focus(), e.dispatch(c.setMeta("uiEvent", "drop"));
}
function t0n(e, t) {
  if (e == t) return !0;
  for (let n in e) if (e[n] !== t[n]) return !1;
  for (let n in t) if (!(n in e)) return !1;
  return !0;
}
function _rf(e, t, n, i, r, s, o) {
  let a = e.slice();
  for (let l = 0, u = s; l < n.maps.length; l++) {
    let h = 0;
    n.maps[l].forEach((p, g, f, v) => {
      let b = v - f - (g - p);
      for (let y = 0; y < a.length; y += 3) {
        let w = a[y + 1];
        if (w < 0 || p > w + u - h) continue;
        let E = a[y] + u - h;
        g >= E ? a[y + 1] = p <= E ? -2 : -1 : p >= u && b && (a[y] += b, a[y + 1] += b);
      }
      h += b;
    }), u = n.maps[l].map(u, -1);
  }
  let c = !1;
  for (let l = 0; l < a.length; l += 3) if (a[l + 1] < 0) {
    if (a[l + 1] == -2) {
      c = !0, a[l + 1] = -1;
      continue;
    }
    let u = n.map(e[l] + s),
      h = u - r;
    if (h < 0 || h >= i.content.size) {
      c = !0;
      continue;
    }
    let p = n.map(e[l + 1] + s, -1),
      g = p - r,
      {
        index: f,
        offset: v
      } = i.content.findIndex(h),
      b = i.maybeChild(f);
    if (b && v == h && v + b.nodeSize == g) {
      let y = a[l + 2].mapInner(n, b, u + 1, e[l] + s + 1, o);
      y != QV ? (a[l] = h, a[l + 1] = g, a[l + 2] = y) : (a[l + 1] = -2, c = !0);
    } else c = !0;
  }
  if (c) {
    let l = brf(a, e, t, n, r, s, o),
      u = xxi(l, i, 0, o);
    t = u.local;
    for (let h = 0; h < a.length; h += 3) a[h + 1] < 0 && (a.splice(h, 3), h -= 3);
    for (let h = 0, p = 0; h < u.children.length; h += 3) {
      let g = u.children[h];
      for (; p < a.length && a[p] < g;) p += 3;
      a.splice(p, 0, u.children[h], u.children[h + 1], u.children[h + 2]);
    }
  }
  return new wx(t.sort(r_t), a);
}
function ufl(e, t) {
  if (!t || !e.length) return e;
  let n = [];
  for (let i = 0; i < e.length; i++) {
    let r = e[i];
    n.push(new rT(r.from + t, r.to + t, r.type));
  }
  return n;
}
function brf(e, t, n, i, r, s, o) {
  function a(c, l) {
    for (let u = 0; u < c.local.length; u++) {
      let h = c.local[u].map(i, r, l);
      h ? n.push(h) : o.onRemove && o.onRemove(c.local[u].spec);
    }
    for (let u = 0; u < c.children.length; u += 3) a(c.children[u + 2], c.children[u] + l + 1);
  }
  for (let c = 0; c < e.length; c += 3) e[c + 1] == -1 && a(e[c + 2], t[c] + s + 1);
  return n;
}
function dfl(e, t, n) {
  if (t.isLeaf) return null;
  let i = n + t.nodeSize,
    r = null;
  for (let s = 0, o; s < e.length; s++) (o = e[s]) && o.from > n && o.to < i && ((r || (r = [])).push(o), e[s] = null);
  return r;
}
function hfl(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) e[n] != null && t.push(e[n]);
  return t;
}
function xxi(e, t, n, i) {
  let r = [],
    s = !1;
  t.forEach((a, c) => {
    let l = dfl(e, a, c + n);
    if (l) {
      s = !0;
      let u = xxi(l, a, n + c + 1, i);
      u != QV && r.push(c, c + a.nodeSize, u);
    }
  });
  let o = ufl(s ? hfl(e) : e, -n).sort(r_t);
  for (let a = 0; a < o.length; a++) o[a].type.valid(t, o[a]) || (i.onRemove && i.onRemove(o[a].spec), o.splice(a--, 1));
  return o.length || r.length ? new wx(o, r) : QV;
}
function r_t(e, t) {
  return e.from - t.from || e.to - t.to;
}
function O_s(e) {
  let t = e;
  for (let n = 0; n < t.length - 1; n++) {
    let i = t[n];
    if (i.from != i.to) for (let r = n + 1; r < t.length; r++) {
      let s = t[r];
      if (s.from == i.from) {
        s.to != i.to && (t == e && (t = e.slice()), t[r] = s.copy(s.from, i.to), pfl(t, r + 1, s.copy(i.to, s.to)));
        continue;
      } else {
        s.from < i.to && (t == e && (t = e.slice()), t[n] = i.copy(i.from, s.from), pfl(t, r, i.copy(s.from, i.to)));
        break;
      }
    }
  }
  return t;
}
function pfl(e, t, n) {
  for (; t < e.length && r_t(n, e[t]) > 0;) t++;
  e.splice(t, 0, n);
}
function F_s(e) {
  let t = [];
  return e.someProp("decorations", n => {
    let i = n(e.state);
    i && i != QV && t.push(i);
  }), e.cursorWrapper && t.push(wx.create(e.state.doc, [e.cursorWrapper.deco])), nbs.from(t);
}
function yrf(e) {
  if (!ibs.has(e) && (ibs.set(e, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(e.dom).whiteSpace) !== -1)) {
    if (e.requiresGeckoHackNode = Yue, rbs) return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), rbs = !0;
  }
}
function mfl(e, t) {
  let n = t.startContainer,
    i = t.startOffset,
    r = t.endContainer,
    s = t.endOffset,
    o = e.domAtPos(e.state.selection.anchor);
  return uZe(o.node, o.offset, r, s) && ([n, i, r, s] = [r, s, n, i]), {
    anchorNode: n,
    anchorOffset: i,
    focusNode: r,
    focusOffset: s
  };
}
function Srf(e, t) {
  if (t.getComposedRanges) {
    let r = t.getComposedRanges(e.root)[0];
    if (r) return mfl(e, r);
  }
  let n;
  function i(r) {
    r.preventDefault(), r.stopImmediatePropagation(), n = r.getTargetRanges()[0];
  }
  return e.dom.addEventListener("beforeinput", i, !0), document.execCommand("indent"), e.dom.removeEventListener("beforeinput", i, !0), n ? mfl(e, n) : null;
}
function krf(e, t) {
  for (let n = t.parentNode; n && n != e.dom; n = n.parentNode) {
    let i = e.docView.nearestDesc(n, !0);
    if (i && i.node.isBlock) return n;
  }
  return null;
}
function wrf(e, t) {
  var n;
  let {
    focusNode: i,
    focusOffset: r
  } = e.domSelectionRange();
  for (let s of t) if (((n = s.parentNode) === null || n === void 0 ? void 0 : n.nodeName) == "TR") {
    let o = s.nextSibling;
    for (; o && o.nodeName != "TD" && o.nodeName != "TH";) o = o.nextSibling;
    if (o) {
      let a = o;
      for (;;) {
        let c = a.firstChild;
        if (!c || c.nodeType != 1 || c.contentEditable == "false" || /^(BR|IMG)$/.test(c.nodeName)) break;
        a = c;
      }
      a.insertBefore(s, a.firstChild), i == s && e.domSelection().collapse(s, r);
    } else s.parentNode.removeChild(s);
  }
}
function Crf(e, t, n, i) {
  let {
      node: r,
      fromOffset: s,
      toOffset: o,
      from: a,
      to: c
    } = e.docView.parseRange(t, n),
    l = e.domSelectionRange(),
    u,
    h = l.anchorNode;
  if (h && e.dom.contains(h.nodeType == 1 ? h : h.parentNode) && (u = [{
    node: h,
    offset: l.anchorOffset
  }], n0n(l) || u.push({
    node: l.focusNode,
    offset: l.focusOffset
  })), uG && e.input.lastKeyCode === 8) for (let y = o; y > s; y--) {
    let w = r.childNodes[y - 1],
      E = w.pmViewDesc;
    if (w.nodeName == "BR" && !E) {
      o = y;
      break;
    }
    if (!E || E.size) break;
  }
  let p = e.state.doc,
    g = e.someProp("domParser") || Wvt.fromSchema(e.state.schema),
    f = p.resolve(a),
    v = null,
    b = g.parse(r, {
      topNode: f.parent,
      topMatch: f.parent.contentMatchAt(f.index()),
      topOpen: !0,
      from: s,
      to: o,
      preserveWhitespace: f.parent.type.whitespace == "pre" ? "full" : !0,
      findPositions: u,
      ruleFromNode: Hfl(i),
      context: f
    });
  if (u && u[0].pos != null) {
    let y = u[0].pos,
      w = u[1] && u[1].pos;
    w == null && (w = y), v = {
      anchor: y + a,
      head: w + a
    };
  }
  return {
    doc: b,
    sel: v,
    from: a,
    to: c
  };
}
function Trf(e, t, n, i, r) {
  let s = e.input.compositionPendingChanges || (e.composing ? e.input.compositionID : 0);
  if (e.input.compositionPendingChanges = 0, t < 0) {
    let D = e.input.lastSelectionTime > Date.now() - 50 ? e.input.lastSelectionOrigin : null,
      L = T_s(e, D);
    if (L && !e.state.selection.eq(L)) {
      if (uG && fDe && e.input.lastKeyCode === 13 && Date.now() - 100 < e.input.lastKeyCodeTime && e.someProp("handleKeyDown", F => F(e, i_t(13, "Enter")))) return;
      let O = e.state.tr.setSelection(L);
      D == "pointer" ? O.setMeta("pointer", !0) : D == "key" && O.scrollIntoView(), s && O.setMeta("composition", s), e.dispatch(O);
    }
    return;
  }
  let o = e.state.doc.resolve(t),
    a = o.sharedDepth(n);
  t = o.before(a + 1), n = e.state.doc.resolve(n).after(a + 1);
  let c = e.state.selection,
    l = Crf(e, t, n, r),
    u = e.state.doc,
    h = u.slice(l.from, l.to),
    p,
    g;
  e.input.lastKeyCode === 8 && Date.now() - 100 < e.input.lastKeyCodeTime ? (p = e.state.selection.to, g = "end") : (p = e.state.selection.from, g = "start"), e.input.lastKeyCode = null;
  let f = xrf(h.content, l.doc.content, l.from, p, g);
  if (f && e.input.domChangeCount++, (o_t && e.input.lastIOSEnter > Date.now() - 225 || fDe) && r.some(D => D.nodeType == 1 && !Wfl.test(D.nodeName)) && (!f || f.endA >= f.endB) && e.someProp("handleKeyDown", D => D(e, i_t(13, "Enter")))) {
    e.input.lastIOSEnter = 0;
    return;
  }
  if (!f) if (i && c instanceof Vg && !c.empty && c.$head.sameParent(c.$anchor) && !e.composing && !(l.sel && l.sel.anchor != l.sel.head)) f = {
    start: c.from,
    endA: c.to,
    endB: c.to
  };else {
    if (l.sel) {
      let D = gfl(e, e.state.doc, l.sel);
      if (D && !D.eq(e.state.selection)) {
        let L = e.state.tr.setSelection(D);
        s && L.setMeta("composition", s), e.dispatch(L);
      }
    }
    return;
  }
  e.state.selection.from < e.state.selection.to && f.start == f.endB && e.state.selection instanceof Vg && (f.start > e.state.selection.from && f.start <= e.state.selection.from + 2 && e.state.selection.from >= l.from ? f.start = e.state.selection.from : f.endA < e.state.selection.to && f.endA >= e.state.selection.to - 2 && e.state.selection.to <= l.to && (f.endB += e.state.selection.to - f.endA, f.endA = e.state.selection.to)), Dee && G6e <= 11 && f.endB == f.start + 1 && f.endA == f.start && f.start > l.from && l.doc.textBetween(f.start - l.from - 1, f.start - l.from + 1) == " \xA0" && (f.start--, f.endA--, f.endB--);
  let v = l.doc.resolveNoCache(f.start - l.from),
    b = l.doc.resolveNoCache(f.endB - l.from),
    y = u.resolve(f.start),
    w = v.sameParent(b) && v.parent.inlineContent && y.end() >= f.endA;
  if ((o_t && e.input.lastIOSEnter > Date.now() - 225 && (!w || r.some(D => D.nodeName == "DIV" || D.nodeName == "P")) || !w && v.pos < l.doc.content.size && (!v.sameParent(b) || !v.parent.inlineContent) && v.pos < b.pos && !/\S/.test(l.doc.textBetween(v.pos, b.pos, "", ""))) && e.someProp("handleKeyDown", D => D(e, i_t(13, "Enter")))) {
    e.input.lastIOSEnter = 0;
    return;
  }
  if (e.state.selection.anchor > f.start && Irf(u, f.start, f.endA, v, b) && e.someProp("handleKeyDown", D => D(e, i_t(8, "Backspace")))) {
    fDe && uG && e.domObserver.suppressSelectionUpdates();
    return;
  }
  uG && f.endB == f.start && (e.input.lastChromeDelete = Date.now()), fDe && !w && v.start() != b.start() && b.parentOffset == 0 && v.depth == b.depth && l.sel && l.sel.anchor == l.sel.head && l.sel.head == f.endA && (f.endB -= 2, b = l.doc.resolveNoCache(f.endB - l.from), setTimeout(() => {
    e.someProp("handleKeyDown", function (D) {
      return D(e, i_t(13, "Enter"));
    });
  }, 20));
  let E = f.start,
    x = f.endA,
    A = D => {
      let L = D || e.state.tr.replace(E, x, l.doc.slice(f.start - l.from, f.endB - l.from));
      if (l.sel) {
        let O = gfl(e, L.doc, l.sel);
        O && !(uG && e.composing && O.empty && (f.start != f.endB || e.input.lastChromeDelete < Date.now() - 100) && (O.head == E || O.head == L.mapping.map(x) - 1) || Dee && O.empty && O.head == E) && L.setSelection(O);
      }
      return s && L.setMeta("composition", s), L.scrollIntoView();
    },
    M;
  if (w) {
    if (v.pos == b.pos) {
      Dee && G6e <= 11 && v.parentOffset == 0 && (e.domObserver.suppressSelectionUpdates(), setTimeout(() => $6e(e), 20));
      let D = A(e.state.tr.delete(E, x)),
        L = u.resolve(f.start).marksAcross(u.resolve(f.endA));
      L && D.ensureMarks(L), e.dispatch(D);
    } else if (f.endA == f.endB && (M = Erf(v.parent.content.cut(v.parentOffset, b.parentOffset), y.parent.content.cut(y.parentOffset, f.endA - y.start())))) {
      let D = A(e.state.tr);
      M.type == "add" ? D.addMark(E, x, M.mark) : D.removeMark(E, x, M.mark), e.dispatch(D);
    } else if (v.parent.child(v.index()).isText && v.index() == b.index() - (b.textOffset ? 0 : 1)) {
      let D = v.parent.textBetween(v.parentOffset, b.parentOffset),
        L = () => A(e.state.tr.insertText(D, E, x));
      e.someProp("handleTextInput", O => O(e, E, x, D, L)) || e.dispatch(L());
    } else e.dispatch(A());
  } else e.dispatch(A());
}
function gfl(e, t, n) {
  return Math.max(n.anchor, n.head) > t.content.size ? null : I_s(e, t.resolve(n.anchor), t.resolve(n.head));
}