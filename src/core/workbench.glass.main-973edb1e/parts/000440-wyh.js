function wyh(t) {
  let e = t.domSelectionRange();
  if (!e.anchorNode) return !1;
  try {
    return t.dom.contains(e.anchorNode.nodeType == 3 ? e.anchorNode.parentNode : e.anchorNode) && (t.editable || t.dom.contains(e.focusNode.nodeType == 3 ? e.focusNode.parentNode : e.focusNode));
  } catch {
    return !1;
  }
}
function xk1(t) {
  let e = t.docView.domFromPos(t.state.selection.anchor, 0),
    n = t.domSelectionRange();
  return xSt(e.node, e.offset, n.anchorNode, n.anchorOffset);
}
function Bsa(t, e) {
  let {
      $anchor: n,
      $head: i
    } = t.selection,
    r = e > 0 ? n.max(i) : n.min(i),
    s = r.parent.inlineContent ? r.depth ? t.doc.resolve(e > 0 ? r.after() : r.before()) : null : r;
  return s && kS.findFrom(s, e);
}
function ISt(t, e) {
  return t.dispatch(t.state.tr.setSelection(e).scrollIntoView()), !0;
}
function Cyh(t, e, n) {
  let i = t.state.selection;
  if (i instanceof r_) {
    if (n.indexOf("s") > -1) {
      let {
          $head: r
        } = i,
        s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter;
      if (!s || s.isText || !s.isLeaf) return !1;
      let o = t.state.doc.resolve(r.pos + s.nodeSize * (e < 0 ? -1 : 1));
      return ISt(t, new r_(i.$anchor, o));
    } else if (i.empty) {
      if (t.endOfTextblock(e > 0 ? "forward" : "backward")) {
        let r = Bsa(t.state, e);
        return r && r instanceof O1 ? ISt(t, r) : !1;
      } else if (!(F0e && n.indexOf("m") > -1)) {
        let r = i.$head,
          s = r.textOffset ? null : e < 0 ? r.nodeBefore : r.nodeAfter,
          o;
        if (!s || s.isText) return !1;
        let a = e < 0 ? r.pos - s.nodeSize : r.pos;
        return s.isAtom || (o = t.docView.descAt(a)) && !o.contentDOM ? O1.isSelectable(s) ? ISt(t, new O1(e < 0 ? t.state.doc.resolve(r.pos - s.nodeSize) : r)) : Kyn ? ISt(t, new r_(t.state.doc.resolve(e < 0 ? a : a + s.nodeSize))) : !1 : !1;
      }
    } else return !1;
  } else {
    if (i instanceof O1 && i.node.isInline) return ISt(t, new r_(e > 0 ? i.$to : i.$from));
    {
      let r = Bsa(t.state, e);
      return r ? ISt(t, r) : !1;
    }
  }
}
function c3r(t) {
  return t.nodeType == 3 ? t.nodeValue.length : t.childNodes.length;
}
function Tdi(t, e) {
  let n = t.pmViewDesc;
  return n && n.size == 0 && (e < 0 || t.nextSibling || t.nodeName != "BR");
}
function Vyn(t, e) {
  return e < 0 ? Ak1(t) : Rk1(t);
}
function Ak1(t) {
  let e = t.domSelectionRange(),
    n = e.focusNode,
    i = e.focusOffset;
  if (!n) return;
  let r,
    s,
    o = !1;
  for (O0e && n.nodeType == 1 && i < c3r(n) && Tdi(n.childNodes[i], -1) && (o = !0);;) if (i > 0) {
    if (n.nodeType != 1) break;
    {
      let a = n.childNodes[i - 1];
      if (Tdi(a, -1)) r = n, s = --i;else if (a.nodeType == 3) n = a, i = n.nodeValue.length;else break;
    }
  } else {
    if (Tyh(n)) break;
    {
      let a = n.previousSibling;
      for (; a && Tdi(a, -1);) r = n.parentNode, s = DZ(a), a = a.previousSibling;
      if (a) n = a, i = c3r(n);else {
        if (n = n.parentNode, n == t.dom) break;
        i = 0;
      }
    }
  }
  o ? Usa(t, n, i) : r && Usa(t, r, s);
}
function Rk1(t) {
  let e = t.domSelectionRange(),
    n = e.focusNode,
    i = e.focusOffset;
  if (!n) return;
  let r = c3r(n),
    s,
    o;
  for (;;) if (i < r) {
    if (n.nodeType != 1) break;
    let a = n.childNodes[i];
    if (Tdi(a, 1)) s = n, o = ++i;else break;
  } else {
    if (Tyh(n)) break;
    {
      let a = n.nextSibling;
      for (; a && Tdi(a, 1);) s = a.parentNode, o = DZ(a) + 1, a = a.nextSibling;
      if (a) n = a, i = 0, r = c3r(n);else {
        if (n = n.parentNode, n == t.dom) break;
        i = r = 0;
      }
    }
  }
  s && Usa(t, s, o);
}
function Tyh(t) {
  let e = t.pmViewDesc;
  return e && e.node && e.node.isBlock;
}
function Pk1(t, e) {
  for (; t && e == t.childNodes.length && !wdi(t);) e = DZ(t) + 1, t = t.parentNode;
  for (; t && e < t.childNodes.length;) {
    let n = t.childNodes[e];
    if (n.nodeType == 3) return n;
    if (n.nodeType == 1 && n.contentEditable == "false") break;
    t = n, e = 0;
  }
}
function Mk1(t, e) {
  for (; t && !e && !wdi(t);) e = DZ(t), t = t.parentNode;
  for (; t && e;) {
    let n = t.childNodes[e - 1];
    if (n.nodeType == 3) return n;
    if (n.nodeType == 1 && n.contentEditable == "false") break;
    t = n, e = t.childNodes.length;
  }
}
function Usa(t, e, n) {
  if (e.nodeType != 3) {
    let s, o;
    (o = Pk1(e, n)) ? (e = o, n = 0) : (s = Mk1(e, n)) && (e = s, n = s.nodeValue.length);
  }
  let i = t.domSelection();
  if (!i) return;
  if (Rdi(i)) {
    let s = document.createRange();
    s.setEnd(e, n), s.setStart(e, n), i.removeAllRanges(), i.addRange(s);
  } else i.extend && i.extend(e, n);
  t.domObserver.setCurSelection();
  let {
    state: r
  } = t;
  setTimeout(() => {
    t.state == r && vit(t);
  }, 50);
}
function Eyh(t, e) {
  let n = t.state.doc.resolve(e);
  if (!(NZ || Zsa) && n.parent.inlineContent) {
    let r = t.coordsAtPos(e);
    if (e > n.start()) {
      let s = t.coordsAtPos(e - 1),
        o = (s.top + s.bottom) / 2;
      if (o > r.top && o < r.bottom && Math.abs(s.left - r.left) > 1) return s.left < r.left ? "ltr" : "rtl";
    }
    if (e < n.end()) {
      let s = t.coordsAtPos(e + 1),
        o = (s.top + s.bottom) / 2;
      if (o > r.top && o < r.bottom && Math.abs(s.left - r.left) > 1) return s.left > r.left ? "ltr" : "rtl";
    }
  }
  return getComputedStyle(t.dom).direction == "rtl" ? "rtl" : "ltr";
}
function Iyh(t, e, n) {
  let i = t.state.selection;
  if (i instanceof r_ && !i.empty || n.indexOf("s") > -1 || F0e && n.indexOf("m") > -1) return !1;
  let {
    $from: r,
    $to: s
  } = i;
  if (!r.parent.inlineContent || t.endOfTextblock(e < 0 ? "up" : "down")) {
    let o = Bsa(t.state, e);
    if (o && o instanceof O1) return ISt(t, o);
  }
  if (!r.parent.inlineContent) {
    let o = e < 0 ? r : s,
      a = i instanceof W6e ? kS.near(o, e) : kS.findFrom(o, e);
    return a ? ISt(t, a) : !1;
  }
  return !1;
}
function xyh(t, e) {
  if (!(t.state.selection instanceof r_)) return !0;
  let {
    $head: n,
    $anchor: i,
    empty: r
  } = t.state.selection;
  if (!n.sameParent(i)) return !0;
  if (!r) return !1;
  if (t.endOfTextblock(e > 0 ? "forward" : "backward")) return !0;
  let s = !n.textOffset && (e < 0 ? n.nodeBefore : n.nodeAfter);
  if (s && !s.isText) {
    let o = t.state.tr;
    return e < 0 ? o.delete(n.pos - s.nodeSize, n.pos) : o.delete(n.pos, n.pos + s.nodeSize), t.dispatch(o), !0;
  }
  return !1;
}
function Ayh(t, e, n) {
  t.domObserver.stop(), e.contentEditable = n, t.domObserver.start();
}
function Dk1(t) {
  if (!dne || t.state.selection.$head.parentOffset > 0) return !1;
  let {
    focusNode: e,
    focusOffset: n
  } = t.domSelectionRange();
  if (e && e.nodeType == 1 && n == 0 && e.firstChild && e.firstChild.contentEditable == "false") {
    let i = e.firstChild;
    Ayh(t, i, "true"), setTimeout(() => Ayh(t, i, "false"), 20);
  }
  return !1;
}
function Nk1(t) {
  let e = "";
  return t.ctrlKey && (e += "c"), t.metaKey && (e += "m"), t.altKey && (e += "a"), t.shiftKey && (e += "s"), e;
}
function Lk1(t, e) {
  let n = e.keyCode,
    i = Nk1(e);
  if (n == 8 || F0e && n == 72 && i == "c") return xyh(t, -1) || Vyn(t, -1);
  if (n == 46 && !e.shiftKey || F0e && n == 68 && i == "c") return xyh(t, 1) || Vyn(t, 1);
  if (n == 13 || n == 27) return !0;
  if (n == 37 || F0e && n == 66 && i == "c") {
    let r = n == 37 ? Eyh(t, t.state.selection.from) == "ltr" ? -1 : 1 : -1;
    return Cyh(t, r, i) || Vyn(t, r);
  } else if (n == 39 || F0e && n == 70 && i == "c") {
    let r = n == 39 ? Eyh(t, t.state.selection.from) == "ltr" ? 1 : -1 : 1;
    return Cyh(t, r, i) || Vyn(t, r);
  } else {
    if (n == 38 || F0e && n == 80 && i == "c") return Iyh(t, -1, i) || Vyn(t, -1);
    if (n == 40 || F0e && n == 78 && i == "c") return Dk1(t) || Iyh(t, 1, i) || Vyn(t, 1);
    if (i == (F0e ? "m" : "c") && (n == 66 || n == 73 || n == 89 || n == 90)) return !0;
  }
  return !1;
}
function jsa(t, e) {
  t.someProp("transformCopied", p => {
    e = p(e, t);
  });
  let n = [],
    {
      content: i,
      openStart: r,
      openEnd: s
    } = e;
  for (; r > 1 && s > 1 && i.childCount == 1 && i.firstChild.childCount == 1;) {
    r--, s--;
    let p = i.firstChild;
    n.push(p.type.name, p.attrs != p.type.defaultAttrs ? p.attrs : null), i = p.content;
  }
  let o = t.someProp("clipboardSerializer") || Eyn.fromSchema(t.state.schema),
    a = Lyh(),
    l = a.createElement("div");
  l.appendChild(o.serializeFragment(i, {
    document: a
  }));
  let c = l.firstChild,
    u,
    d = 0;
  for (; c && c.nodeType == 1 && (u = aoa[c.nodeName.toLowerCase()]);) {
    for (let p = u.length - 1; p >= 0; p--) {
      let f = a.createElement(u[p]);
      for (; l.firstChild;) f.appendChild(l.firstChild);
      l.appendChild(f), d++;
    }
    c = l.firstChild;
  }
  c && c.nodeType == 1 && c.setAttribute("data-pm-slice", `${r} ${s}${d ? ` -${d}` : ""} ${JSON.stringify(n)}`);
  let h = t.someProp("clipboardTextSerializer", p => p(e, t)) || e.content.textBetween(0, e.content.size, `

`);
  return {
    dom: l,
    text: h,
    slice: e
  };
}
function Ryh(t, e, n, i, r) {
  let s = r.parent.type.spec.code,
    o,
    a;
  if (!n && !e) return null;
  let l = !!e && (i || s || !n);
  if (l) {
    if (t.someProp("transformPastedText", h => {
      e = h(e, s || i, t);
    }), s) return a = new Eg(xp.from(t.state.schema.text(e.replace(/\r\n?/g, `
`))), 0, 0), t.someProp("transformPasted", h => {
      a = h(a, t, !0);
    }), a;
    let d = t.someProp("clipboardTextParser", h => h(e, r, i, t));
    if (d) a = d;else {
      let h = r.marks(),
        {
          schema: p
        } = t.state,
        f = Eyn.fromSchema(p);
      o = document.createElement("div"), e.split(/(?:\r\n?|\n)+/).forEach(g => {
        let _ = o.appendChild(document.createElement("p"));
        g && _.appendChild(f.serializeNode(p.text(g, h)));
      });
    }
  } else t.someProp("transformPastedHTML", d => {
    n = d(n, t);
  }), o = Bk1(n), Kyn && Uk1(o);
  let c = o && o.querySelector("[data-pm-slice]"),
    u = c && /^(\d+) (\d+)(?: -(\d+))? (.*)/.exec(c.getAttribute("data-pm-slice") || "");
  if (u && u[3]) for (let d = +u[3]; d > 0; d--) {
    let h = o.firstChild;
    for (; h && h.nodeType != 1;) h = h.nextSibling;
    if (!h) break;
    o = h;
  }
  if (a || (a = (t.someProp("clipboardParser") || t.someProp("domParser") || lUt.fromSchema(t.state.schema)).parseSlice(o, {
    preserveWhitespace: !!(l || u),
    context: r,
    ruleFromNode(h) {
      return h.nodeName == "BR" && !h.nextSibling && h.parentNode && !a1h.test(h.parentNode.nodeName) ? {
        ignore: !0
      } : null;
    }
  })), u) a = jk1(Nyh(a, +u[1], +u[2]), u[4]);else if (a = Eg.maxOpen(Ok1(a.content, r), !0), a.openStart || a.openEnd) {
    let d = 0,
      h = 0;
    for (let p = a.content.firstChild; d < a.openStart && !p.type.spec.isolating; d++, p = p.firstChild);
    for (let p = a.content.lastChild; h < a.openEnd && !p.type.spec.isolating; h++, p = p.lastChild);
    a = Nyh(a, d, h);
  }
  return t.someProp("transformPasted", d => {
    a = d(a, t, l);
  }), a;
}
function Ok1(t, e) {
  if (t.childCount < 2) return t;
  for (let n = e.depth; n >= 0; n--) {
    let r = e.node(n).contentMatchAt(e.index(n)),
      s,
      o = [];
    if (t.forEach(a => {
      if (!o) return;
      let l = r.findWrapping(a.type),
        c;
      if (!l) return o = null;
      if (c = o.length && s.length && Myh(l, s, a, o[o.length - 1], 0)) o[o.length - 1] = c;else {
        o.length && (o[o.length - 1] = Dyh(o[o.length - 1], s.length));
        let u = Pyh(a, l);
        o.push(u), r = r.matchType(u.type), s = l;
      }
    }), o) return xp.from(o);
  }
  return t;
}
function Pyh(t, e, n = 0) {
  for (let i = e.length - 1; i >= n; i--) t = e[i].create(null, xp.from(t));
  return t;
}
function Myh(t, e, n, i, r) {
  if (r < t.length && r < e.length && t[r] == e[r]) {
    let s = Myh(t, e, n, i.lastChild, r + 1);
    if (s) return i.copy(i.content.replaceChild(i.childCount - 1, s));
    if (i.contentMatchAt(i.childCount).matchType(r == t.length - 1 ? n.type : t[r + 1])) return i.copy(i.content.append(xp.from(Pyh(n, t, r + 1))));
  }
}
function Dyh(t, e) {
  if (e == 0) return t;
  let n = t.content.replaceChild(t.childCount - 1, Dyh(t.lastChild, e - 1)),
    i = t.contentMatchAt(t.childCount).fillBefore(xp.empty, !0);
  return t.copy(n.append(i));
}
function $sa(t, e, n, i, r, s) {
  let o = e < 0 ? t.firstChild : t.lastChild,
    a = o.content;
  return t.childCount > 1 && (s = 0), r < i - 1 && (a = $sa(a, e, n, i, r + 1, s)), r >= n && (a = e < 0 ? o.contentMatchAt(0).fillBefore(a, s <= r).append(a) : a.append(o.contentMatchAt(o.childCount).fillBefore(xp.empty, !0))), t.replaceChild(e < 0 ? 0 : t.childCount - 1, o.copy(a));
}
function Nyh(t, e, n) {
  return e < t.openStart && (t = new Eg($sa(t.content, -1, e, t.openStart, 0, t.openEnd), e, t.openEnd)), n < t.openEnd && (t = new Eg($sa(t.content, 1, n, t.openEnd, 0, 0), t.openStart, n)), t;
}
function Lyh() {
  return document.implementation.createHTMLDocument("title");
}
function Fk1(t) {
  let e = window.trustedTypes;
  if (!e) return t;
  if (!Zyn) {
    if (Zyn = e.defaultPolicy) try {
      return Zyn.createHTML(t);
    } catch {}
    Zyn = e.createPolicy("ProseMirrorClipboard", {
      createHTML: n => n
    });
  }
  return Zyn.createHTML(t);
}
function Bk1(t) {
  let e = /^(\s*<meta [^>]*>)*/.exec(t);
  e && (t = t.slice(e[0].length));
  let n = Lyh(),
    i = n.body,
    r = /<([a-z][^>\s]+)/i.exec(t),
    s;
  if ((s = r && aoa[r[1].toLowerCase()]) && (t = s.map(o => "<" + o + ">").join("") + t + s.map(o => "</" + o + ">").reverse().join("")), i.innerHTML = Fk1(t), s) for (let o = 0; o < s.length; o++) i = i.querySelector(s[o]) || i;
  for (let o = 0; o < n.styleSheets.length; o++) {
    let a = n.styleSheets[o];
    for (let l = 0; l < a.rules.length; l++) {
      let c = a.rules[l];
      if (c instanceof CSSStyleRule) {
        let u = i.querySelectorAll(c.selectorText);
        for (let d = 0; d < u.length; d++) u[d].style.cssText += c.style.cssText;
      }
    }
  }
  return i;
}
function Uk1(t) {
  let e = t.querySelectorAll(NZ ? "span:not([class]):not([style])" : "span.Apple-converted-space");
  for (let n = 0; n < e.length; n++) {
    let i = e[n];
    i.childNodes.length == 1 && i.textContent == "\xA0" && i.parentNode && i.parentNode.replaceChild(t.ownerDocument.createTextNode(" "), i);
  }
}
function jk1(t, e) {
  if (!t.size) return t;
  let n = t.content.firstChild.type.schema,
    i;
  try {
    i = JSON.parse(e);
  } catch {
    return t;
  }
  let {
    content: r,
    openStart: s,
    openEnd: o
  } = t;
  for (let a = i.length - 2; a >= 0; a -= 2) {
    let l = n.nodes[i[a]];
    if (!l || l.hasRequiredAttrs()) break;
    try {
      l.checkAttrs(i[a + 1]);
    } catch {
      break;
    }
    r = xp.from(l.create(i[a + 1], r)), s++, o++;
  }
  return new Eg(r, s, o);
}
function $k1(t) {
  for (let e in Moe) {
    let n = Moe[e];
    t.dom.addEventListener(e, t.input.eventHandlers[e] = i => {
      Wk1(t, i) && !Wsa(t, i) && (t.editable || !(i.type in Doe)) && n(t, i);
    }, l1h[e] ? {
      passive: !0
    } : void 0);
  }
  dne && t.dom.addEventListener("input", () => null), Hsa(t);
}
function _it(t, e) {
  t.input.lastSelectionOrigin = e, t.input.lastSelectionTime = Date.now();
}
function Hk1(t) {
  t.input.mouseDown && t.input.mouseDown.done(), t.domObserver.stop();
  for (let e in t.input.eventHandlers) t.dom.removeEventListener(e, t.input.eventHandlers[e]);
  clearTimeout(t.input.composingTimeout), clearTimeout(t.input.lastIOSEnterFallbackTimeout);
}
function Hsa(t) {
  t.someProp("handleDOMEvents", e => {
    for (let n in e) t.input.eventHandlers[n] || t.dom.addEventListener(n, t.input.eventHandlers[n] = i => Wsa(t, i));
  });
}
function Wsa(t, e) {
  return t.someProp("handleDOMEvents", n => {
    let i = n[e.type];
    return i ? i(t, e) || e.defaultPrevented : !1;
  });
}
function Wk1(t, e) {
  if (!e.bubbles) return !0;
  if (e.defaultPrevented) return !1;
  for (let n = e.target; n != t.dom; n = n.parentNode) if (!n || n.nodeType == 11 || n.pmViewDesc && n.pmViewDesc.stopEvent(e)) return !1;
  return !0;
}
function Gk1(t, e) {
  !Wsa(t, e) && Moe[e.type] && (t.editable || !(e.type in Doe)) && Moe[e.type](t, e);
}
function Edi(t) {
  return {
    left: t.clientX,
    top: t.clientY
  };
}
function qk1(t, e) {
  let n = e.x - t.clientX,
    i = e.y - t.clientY;
  return n * n + i * i < 100;
}
function Gsa(t, e, n, i, r) {
  if (i == -1) return !1;
  let s = t.state.doc.resolve(i);
  for (let o = s.depth + 1; o > 0; o--) if (t.someProp(e, a => o > s.depth ? a(t, n, s.nodeAfter, s.before(o), r, !0) : a(t, n, s.node(o), s.before(o), r, !1))) return !0;
  return !1;
}
function Idi(t, e, n) {
  if (t.focused || t.focus(), t.state.selection.eq(e)) return;
  let i = t.state.tr.setSelection(e);
  n == "pointer" && i.setMeta("pointer", !0), t.dispatch(i);
}
function zk1(t, e) {
  if (e == -1) return !1;
  let n = t.state.doc.resolve(e),
    i = n.nodeAfter;
  return i && i.isAtom && O1.isSelectable(i) ? (Idi(t, new O1(n), "pointer"), !0) : !1;
}
function Vk1(t, e) {
  if (e == -1) return !1;
  let n = t.state.selection,
    i,
    r;
  n instanceof O1 && (i = n.node);
  let s = t.state.doc.resolve(e);
  for (let o = s.depth + 1; o > 0; o--) {
    let a = o > s.depth ? s.nodeAfter : s.node(o);
    if (O1.isSelectable(a)) {
      i && n.$from.depth > 0 && o >= n.$from.depth && s.before(n.$from.depth + 1) == n.$from.pos ? r = s.before(n.$from.depth) : r = s.before(o);
      break;
    }
  }
  return r != null ? (Idi(t, O1.create(t.state.doc, r), "pointer"), !0) : !1;
}
function Kk1(t, e, n, i, r) {
  return Gsa(t, "handleClickOn", e, n, i) || t.someProp("handleClick", s => s(t, e, i)) || (r ? Vk1(t, n) : zk1(t, n));
}
function Yk1(t, e, n, i) {
  return Gsa(t, "handleDoubleClickOn", e, n, i) || t.someProp("handleDoubleClick", r => r(t, e, i));
}
function Xk1(t, e, n, i) {
  return Gsa(t, "handleTripleClickOn", e, n, i) || t.someProp("handleTripleClick", r => r(t, e, i)) || Qk1(t, n, i);
}
function Qk1(t, e, n) {
  if (n.button != 0) return !1;
  let i = Oyh(t, e, !0),
    r = t.state.doc;
  return i ? (Idi(t, i, "pointer"), i instanceof r_ && r.eq(t.state.doc) && (t.input.mouseDown = new d1h(t, i)), !0) : !1;
}
function Oyh(t, e, n) {
  let i = t.state.doc;
  if (e == -1) return i.inlineContent ? r_.create(i, 0, i.content.size) : null;
  let r = i.resolve(e);
  for (let s = r.depth + 1; s > 0; s--) {
    let o = s > r.depth ? r.nodeAfter : r.node(s),
      a = r.before(s);
    if (o.inlineContent) return r_.create(i, a + 1, a + 1 + o.content.size);
    if (n && O1.isSelectable(o)) return O1.create(i, a);
  }
  return null;
}
function qsa(t) {
  return u3r(t);
}
function Fyh(t, e) {
  return t.composing ? !0 : dne && Math.abs(Date.now() - t.input.compositionEndedAt) < 500 ? (t.input.compositionEndedAt = -2e8, !0) : !1;
}
function Zk1(t) {
  let {
    focusNode: e,
    focusOffset: n
  } = t.domSelectionRange();
  if (!e || e.nodeType != 1 || n >= e.childNodes.length) return !1;
  let i = e.childNodes[n];
  return i.nodeType == 1 && i.contentEditable == "false";
}
function Byh(t, e) {
  clearTimeout(t.input.composingTimeout), e > -1 && (t.input.composingTimeout = setTimeout(() => u3r(t), e));
}
function Uyh(t) {
  for (t.composing && (t.input.composing = !1, t.input.compositionEndedAt = Date.now()); t.input.compositionNodes.length > 0;) t.input.compositionNodes.pop().markParentsDirty();
}
function Jk1(t) {
  let e = t.domSelectionRange();
  if (!e.focusNode) return null;
  let n = nk1(e.focusNode, e.focusOffset),
    i = ik1(e.focusNode, e.focusOffset);
  if (n && i && n != i) {
    let r = i.pmViewDesc,
      s = t.domObserver.lastChangedTextNode;
    if (n == s || i == s) return s;
    if (!r || !r.isText(i.nodeValue)) return i;
    if (t.input.compositionNode == i) {
      let o = n.pmViewDesc;
      if (!(!o || !o.isText(n.nodeValue))) return i;
    }
  }
  return n || i;
}
function u3r(t, e = !1) {
  if (!(zHe && t.domObserver.flushingSoon >= 0)) {
    if (t.domObserver.forceFlush(), Uyh(t), e || t.docView && t.docView.dirty) {
      let n = Lsa(t),
        i = t.state.selection;
      return n && !n.eq(i) ? t.dispatch(t.state.tr.setSelection(n)) : (t.markCursor || e) && !i.$from.node(i.$from.sharedDepth(i.to)).inlineContent ? t.dispatch(t.state.tr.deleteSelection()) : t.updateState(t.state), !0;
    }
    return !1;
  }
}
function e01(t, e) {
  if (!t.dom.parentNode) return;
  let n = t.dom.parentNode.appendChild(document.createElement("div"));
  n.appendChild(e), n.style.cssText = "position: fixed; left: -10000px; top: 10px";
  let i = getSelection(),
    r = document.createRange();
  r.selectNodeContents(e), t.dom.blur(), i.removeAllRanges(), i.addRange(r), setTimeout(() => {
    n.parentNode && n.parentNode.removeChild(n), t.focus();
  }, 50);
}
function t01(t) {
  return t.openStart == 0 && t.openEnd == 0 && t.content.childCount == 1 ? t.content.firstChild : null;
}
function n01(t, e) {
  if (!t.dom.parentNode) return;
  let n = t.input.shiftKey || t.state.selection.$from.parent.type.spec.code,
    i = t.dom.parentNode.appendChild(document.createElement(n ? "textarea" : "div"));
  n || (i.contentEditable = "true"), i.style.cssText = "position: fixed; left: -10000px; top: 10px", i.focus();
  let r = t.input.shiftKey && t.input.lastKeyCode != 45;
  setTimeout(() => {
    t.focus(), i.parentNode && i.parentNode.removeChild(i), n ? xdi(t, i.value, null, r, e) : xdi(t, i.textContent, i.innerHTML, r, e);
  }, 50);
}
function xdi(t, e, n, i, r) {
  let s = Ryh(t, e, n, i, t.state.selection.$from);
  if (t.someProp("handlePaste", l => l(t, r, s || Eg.empty))) return !0;
  if (!s) return !1;
  let o = t01(s),
    a = o ? t.state.tr.replaceSelectionWith(o, i) : t.state.tr.replaceSelection(s);
  return t.dispatch(a.scrollIntoView().setMeta("paste", !0).setMeta("uiEvent", "paste")), !0;
}
function jyh(t) {
  let e = t.getData("text/plain") || t.getData("Text");
  if (e) return e;
  let n = t.getData("text/uri-list");
  return n ? n.replace(/\r?\n/g, " ") : "";
}
function $yh(t, e) {
  let n;
  return t.someProp("dragCopies", i => {
    n = n || i(e);
  }), n != null ? !n : !e[p1h];
}
function i01(t, e, n) {
  if (!e.dataTransfer) return;
  let i = t.posAtCoords(Edi(e));
  if (!i) return;
  let r = t.state.doc.resolve(i.pos),
    s = n && n.slice;
  s ? t.someProp("transformPasted", p => {
    s = p(s, t, !1);
  }) : s = Ryh(t, jyh(e.dataTransfer), Jyn ? null : e.dataTransfer.getData("text/html"), !1, r);
  let o = !!(n && $yh(t, e));
  if (t.someProp("handleDrop", p => p(t, e, s || Eg.empty, o))) {
    e.preventDefault();
    return;
  }
  if (!s) return;
  e.preventDefault();
  let a = s ? i_h(t.state.doc, r.pos, s) : r.pos;
  a == null && (a = r.pos);
  let l = t.state.tr;
  if (o) {
    let {
      node: p
    } = n;
    p ? p.replace(l) : l.deleteSelection();
  }
  let c = l.mapping.map(a),
    u = s.openStart == 0 && s.openEnd == 0 && s.content.childCount == 1,
    d = l.doc;
  if (u ? l.replaceRangeWith(c, c, s.content.firstChild) : l.replaceRange(c, c, s), l.doc.eq(d)) return;
  let h = l.doc.resolve(c);
  if (u && O1.isSelectable(s.content.firstChild) && h.nodeAfter && h.nodeAfter.sameMarkup(s.content.firstChild)) l.setSelection(new O1(h));else {
    let p = l.mapping.map(a);
    l.mapping.maps[l.mapping.maps.length - 1].forEach((f, g, _, b) => p = b), l.setSelection(Fsa(t, h, l.doc.resolve(p)));
  }
  t.focus(), t.dispatch(l.setMeta("uiEvent", "drop"));
}
function Adi(t, e) {
  if (t == e) return !0;
  for (let n in t) if (t[n] !== e[n]) return !1;
  for (let n in e) if (!(n in t)) return !1;
  return !0;
}
function r01(t, e, n, i, r, s, o) {
  let a = t.slice();
  for (let c = 0, u = s; c < n.maps.length; c++) {
    let d = 0;
    n.maps[c].forEach((h, p, f, g) => {
      let _ = g - f - (p - h);
      for (let b = 0; b < a.length; b += 3) {
        let y = a[b + 1];
        if (y < 0 || h > y + u - d) continue;
        let S = a[b] + u - d;
        p >= S ? a[b + 1] = h <= S ? -2 : -1 : h >= u && _ && (a[b] += _, a[b + 1] += _);
      }
      d += _;
    }), u = n.maps[c].map(u, -1);
  }
  let l = !1;
  for (let c = 0; c < a.length; c += 3) if (a[c + 1] < 0) {
    if (a[c + 1] == -2) {
      l = !0, a[c + 1] = -1;
      continue;
    }
    let u = n.map(t[c] + s),
      d = u - r;
    if (d < 0 || d >= i.content.size) {
      l = !0;
      continue;
    }
    let h = n.map(t[c + 1] + s, -1),
      p = h - r,
      {
        index: f,
        offset: g
      } = i.content.findIndex(d),
      _ = i.maybeChild(f);
    if (_ && g == d && g + _.nodeSize == p) {
      let b = a[c + 2].mapInner(n, _, u + 1, t[c] + s + 1, o);
      b != hne ? (a[c] = d, a[c + 1] = p, a[c + 2] = b) : (a[c + 1] = -2, l = !0);
    } else l = !0;
  }
  if (l) {
    let c = s01(a, t, e, n, r, s, o),
      u = d3r(c, i, 0, o);
    e = u.local;
    for (let d = 0; d < a.length; d += 3) a[d + 1] < 0 && (a.splice(d, 3), d -= 3);
    for (let d = 0, h = 0; d < u.children.length; d += 3) {
      let p = u.children[d];
      for (; h < a.length && a[h] < p;) h += 3;
      a.splice(h, 0, u.children[d], u.children[d + 1], u.children[d + 2]);
    }
  }
  return new mM(e.sort(kUt), a);
}
function Hyh(t, e) {
  if (!e || !t.length) return t;
  let n = [];
  for (let i = 0; i < t.length; i++) {
    let r = t[i];
    n.push(new kA(r.from + e, r.to + e, r.type));
  }
  return n;
}
function s01(t, e, n, i, r, s, o) {
  function a(l, c) {
    for (let u = 0; u < l.local.length; u++) {
      let d = l.local[u].map(i, r, c);
      d ? n.push(d) : o.onRemove && o.onRemove(l.local[u].spec);
    }
    for (let u = 0; u < l.children.length; u += 3) a(l.children[u + 2], l.children[u] + c + 1);
  }
  for (let l = 0; l < t.length; l += 3) t[l + 1] == -1 && a(t[l + 2], e[l] + s + 1);
  return n;
}
function Wyh(t, e, n) {
  if (e.isLeaf) return null;
  let i = n + e.nodeSize,
    r = null;
  for (let s = 0, o; s < t.length; s++) (o = t[s]) && o.from > n && o.to < i && ((r || (r = [])).push(o), t[s] = null);
  return r;
}
function Gyh(t) {
  let e = [];
  for (let n = 0; n < t.length; n++) t[n] != null && e.push(t[n]);
  return e;
}
function d3r(t, e, n, i) {
  let r = [],
    s = !1;
  e.forEach((a, l) => {
    let c = Wyh(t, a, l + n);
    if (c) {
      s = !0;
      let u = d3r(c, a, n + l + 1, i);
      u != hne && r.push(l, l + a.nodeSize, u);
    }
  });
  let o = Hyh(s ? Gyh(t) : t, -n).sort(kUt);
  for (let a = 0; a < o.length; a++) o[a].type.valid(e, o[a]) || (i.onRemove && i.onRemove(o[a].spec), o.splice(a--, 1));
  return o.length || r.length ? new mM(o, r) : hne;
}
function kUt(t, e) {
  return t.from - e.from || t.to - e.to;
}
function zsa(t) {
  let e = t;
  for (let n = 0; n < e.length - 1; n++) {
    let i = e[n];
    if (i.from != i.to) for (let r = n + 1; r < e.length; r++) {
      let s = e[r];
      if (s.from == i.from) {
        s.to != i.to && (e == t && (e = t.slice()), e[r] = s.copy(s.from, i.to), qyh(e, r + 1, s.copy(i.to, s.to)));
        continue;
      } else {
        s.from < i.to && (e == t && (e = t.slice()), e[n] = i.copy(i.from, s.from), qyh(e, r, i.copy(s.from, i.to)));
        break;
      }
    }
  }
  return e;
}
function qyh(t, e, n) {
  for (; e < t.length && kUt(n, t[e]) > 0;) e++;
  t.splice(e, 0, n);
}
function Vsa(t) {
  let e = [];
  return t.someProp("decorations", n => {
    let i = n(t.state);
    i && i != hne && e.push(i);
  }), t.cursorWrapper && e.push(mM.create(t.state.doc, [t.cursorWrapper.deco])), hoa.from(e);
}
function o01(t) {
  if (!poa.has(t) && (poa.set(t, null), ["normal", "nowrap", "pre-line"].indexOf(getComputedStyle(t.dom).whiteSpace) !== -1)) {
    if (t.requiresGeckoHackNode = O0e, moa) return;
    console.warn("ProseMirror expects the CSS white-space property to be set, preferably to 'pre-wrap'. It is recommended to load style/prosemirror.css from the prosemirror-view package."), moa = !0;
  }
}
function zyh(t, e) {
  let n = e.startContainer,
    i = e.startOffset,
    r = e.endContainer,
    s = e.endOffset,
    o = t.domAtPos(t.state.selection.anchor);
  return xSt(o.node, o.offset, r, s) && ([n, i, r, s] = [r, s, n, i]), {
    anchorNode: n,
    anchorOffset: i,
    focusNode: r,
    focusOffset: s
  };
}
function a01(t, e) {
  if (e.getComposedRanges) {
    let r = e.getComposedRanges(t.root)[0];
    if (r) return zyh(t, r);
  }
  let n;
  function i(r) {
    r.preventDefault(), r.stopImmediatePropagation(), n = r.getTargetRanges()[0];
  }
  return t.dom.addEventListener("beforeinput", i, !0), document.execCommand("indent"), t.dom.removeEventListener("beforeinput", i, !0), n ? zyh(t, n) : null;
}
function l01(t, e) {
  for (let n = e.parentNode; n && n != t.dom; n = n.parentNode) {
    let i = t.docView.nearestDesc(n, !0);
    if (i && i.node.isBlock) return n;
  }
  return null;
}
function c01(t, e) {
  var n;
  let {
    focusNode: i,
    focusOffset: r
  } = t.domSelectionRange();
  for (let s of e) if (((n = s.parentNode) === null || n === void 0 ? void 0 : n.nodeName) == "TR") {
    let o = s.nextSibling;
    for (; o && o.nodeName != "TD" && o.nodeName != "TH";) o = o.nextSibling;
    if (o) {
      let a = o;
      for (;;) {
        let l = a.firstChild;
        if (!l || l.nodeType != 1 || l.contentEditable == "false" || /^(BR|IMG)$/.test(l.nodeName)) break;
        a = l;
      }
      a.insertBefore(s, a.firstChild), i == s && t.domSelection().collapse(s, r);
    } else s.parentNode.removeChild(s);
  }
}
function u01(t, e, n, i) {
  let {
      node: r,
      fromOffset: s,
      toOffset: o,
      from: a,
      to: l
    } = t.docView.parseRange(e, n),
    c = t.domSelectionRange(),
    u,
    d = c.anchorNode;
  if (d && t.dom.contains(d.nodeType == 1 ? d : d.parentNode) && (u = [{
    node: d,
    offset: c.anchorOffset
  }], Rdi(c) || u.push({
    node: c.focusNode,
    offset: c.focusOffset
  })), NZ && t.input.lastKeyCode === 8) for (let b = o; b > s; b--) {
    let y = r.childNodes[b - 1],
      S = y.pmViewDesc;
    if (y.nodeName == "BR" && !S) {
      o = b;
      break;
    }
    if (!S || S.size) break;
  }
  let h = t.state.doc,
    p = t.someProp("domParser") || lUt.fromSchema(t.state.schema),
    f = h.resolve(a),
    g = null,
    _ = p.parse(r, {
      topNode: f.parent,
      topMatch: f.parent.contentMatchAt(f.index()),
      topOpen: !0,
      from: s,
      to: o,
      preserveWhitespace: f.parent.type.whitespace == "pre" ? "full" : !0,
      findPositions: u,
      ruleFromNode: b1h(i),
      context: f
    });
  if (u && u[0].pos != null) {
    let b = u[0].pos,
      y = u[1] && u[1].pos;
    y == null && (y = b), g = {
      anchor: b + a,
      head: y + a
    };
  }
  return {
    doc: _,
    sel: g,
    from: a,
    to: l
  };
}
function d01(t, e, n, i, r) {
  let s = t.input.compositionPendingChanges || (t.composing ? t.input.compositionID : 0);
  if (t.input.compositionPendingChanges = 0, e < 0) {
    let I = t.input.lastSelectionTime > Date.now() - 50 ? t.input.lastSelectionOrigin : null,
      A = Lsa(t, I);
    if (A && !t.state.selection.eq(A)) {
      if (NZ && zHe && t.input.lastKeyCode === 13 && Date.now() - 100 < t.input.lastKeyCodeTime && t.someProp("handleKeyDown", M => M(t, SUt(13, "Enter")))) return;
      let P = t.state.tr.setSelection(A);
      I == "pointer" ? P.setMeta("pointer", !0) : I == "key" && P.scrollIntoView(), s && P.setMeta("composition", s), t.dispatch(P);
    }
    return;
  }
  let o = t.state.doc.resolve(e),
    a = o.sharedDepth(n);
  e = o.before(a + 1), n = t.state.doc.resolve(n).after(a + 1);
  let l = t.state.selection,
    c = u01(t, e, n, r),
    u = t.state.doc,
    d = u.slice(c.from, c.to),
    h,
    p;
  t.input.lastKeyCode === 8 && Date.now() - 100 < t.input.lastKeyCodeTime ? (h = t.state.selection.to, p = "end") : (h = t.state.selection.from, p = "start"), t.input.lastKeyCode = null;
  let f = m01(d.content, c.doc.content, c.from, h, p);
  if (f && t.input.domChangeCount++, (CUt && t.input.lastIOSEnter > Date.now() - 225 || zHe) && r.some(I => I.nodeType == 1 && !y1h.test(I.nodeName)) && (!f || f.endA >= f.endB) && t.someProp("handleKeyDown", I => I(t, SUt(13, "Enter")))) {
    t.input.lastIOSEnter = 0;
    return;
  }
  if (!f) if (i && l instanceof r_ && !l.empty && l.$head.sameParent(l.$anchor) && !t.composing && !(c.sel && c.sel.anchor != c.sel.head)) f = {
    start: l.from,
    endA: l.to,
    endB: l.to
  };else {
    if (c.sel) {
      let I = Vyh(t, t.state.doc, c.sel);
      if (I && !I.eq(t.state.selection)) {
        let A = t.state.tr.setSelection(I);
        s && A.setMeta("composition", s), t.dispatch(A);
      }
    }
    return;
  }
  t.state.selection.from < t.state.selection.to && f.start == f.endB && t.state.selection instanceof r_ && (f.start > t.state.selection.from && f.start <= t.state.selection.from + 2 && t.state.selection.from >= c.from ? f.start = t.state.selection.from : f.endA < t.state.selection.to && f.endA >= t.state.selection.to - 2 && t.state.selection.to <= c.to && (f.endB += t.state.selection.to - f.endA, f.endA = t.state.selection.to)), yhe && yit <= 11 && f.endB == f.start + 1 && f.endA == f.start && f.start > c.from && c.doc.textBetween(f.start - c.from - 1, f.start - c.from + 1) == " \xA0" && (f.start--, f.endA--, f.endB--);
  let g = c.doc.resolveNoCache(f.start - c.from),
    _ = c.doc.resolveNoCache(f.endB - c.from),
    b = u.resolve(f.start),
    y = g.sameParent(_) && g.parent.inlineContent && b.end() >= f.endA;
  if ((CUt && t.input.lastIOSEnter > Date.now() - 225 && (!y || r.some(I => I.nodeName == "DIV" || I.nodeName == "P")) || !y && g.pos < c.doc.content.size && (!g.sameParent(_) || !g.parent.inlineContent) && g.pos < _.pos && !/\S/.test(c.doc.textBetween(g.pos, _.pos, "", ""))) && t.someProp("handleKeyDown", I => I(t, SUt(13, "Enter")))) {
    t.input.lastIOSEnter = 0;
    return;
  }
  if (t.state.selection.anchor > f.start && p01(u, f.start, f.endA, g, _) && t.someProp("handleKeyDown", I => I(t, SUt(8, "Backspace")))) {
    zHe && NZ && t.domObserver.suppressSelectionUpdates();
    return;
  }
  NZ && f.endB == f.start && (t.input.lastChromeDelete = Date.now()), zHe && !y && g.start() != _.start() && _.parentOffset == 0 && g.depth == _.depth && c.sel && c.sel.anchor == c.sel.head && c.sel.head == f.endA && (f.endB -= 2, _ = c.doc.resolveNoCache(f.endB - c.from), setTimeout(() => {
    t.someProp("handleKeyDown", function (I) {
      return I(t, SUt(13, "Enter"));
    });
  }, 20));
  let S = f.start,
    k = f.endA,
    w = I => {
      let A = I || t.state.tr.replace(S, k, c.doc.slice(f.start - c.from, f.endB - c.from));
      if (c.sel) {
        let P = Vyh(t, A.doc, c.sel);
        P && !(NZ && t.composing && P.empty && (f.start != f.endB || t.input.lastChromeDelete < Date.now() - 100) && (P.head == S || P.head == A.mapping.map(k) - 1) || yhe && P.empty && P.head == S) && A.setSelection(P);
      }
      return s && A.setMeta("composition", s), A.scrollIntoView();
    },
    T;
  if (y) {
    if (g.pos == _.pos) {
      yhe && yit <= 11 && g.parentOffset == 0 && (t.domObserver.suppressSelectionUpdates(), setTimeout(() => vit(t), 20));
      let I = w(t.state.tr.delete(S, k)),
        A = u.resolve(f.start).marksAcross(u.resolve(f.endA));
      A && I.ensureMarks(A), t.dispatch(I);
    } else if (f.endA == f.endB && (T = h01(g.parent.content.cut(g.parentOffset, _.parentOffset), b.parent.content.cut(b.parentOffset, f.endA - b.start())))) {
      let I = w(t.state.tr);
      T.type == "add" ? I.addMark(S, k, T.mark) : I.removeMark(S, k, T.mark), t.dispatch(I);
    } else if (g.parent.child(g.index()).isText && g.index() == _.index() - (_.textOffset ? 0 : 1)) {
      let I = g.parent.textBetween(g.parentOffset, _.parentOffset),
        A = () => w(t.state.tr.insertText(I, S, k));
      t.someProp("handleTextInput", P => P(t, S, k, I, A)) || t.dispatch(A());
    } else t.dispatch(w());
  } else t.dispatch(w());
}
function Vyh(t, e, n) {
  return Math.max(n.anchor, n.head) > e.content.size ? null : Fsa(t, e.resolve(n.anchor), e.resolve(n.head));
}