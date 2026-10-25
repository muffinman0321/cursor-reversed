function uZs(e, t) {
  const n = e.type,
    i = t.get(n);
  i === void 0 && Sp(!1, 'parseEditorState: type "%s" + not found', n);
  const r = i.klass;
  e.type !== r.getType() && Sp(!1, "LexicalNode: Node %s does not implement .importJSON().", r.name);
  const s = r.importJSON(e),
    o = e.children;
  if (Yc(s) && Array.isArray(o)) for (let a = 0; a < o.length; a++) {
    const c = o[a],
      l = uZs(c, t);
    s.append(l);
  }
  return s;
}
function x$v(e, t, n) {
  const i = XXs(),
    r = Y$,
    s = bte,
    o = X$,
    a = t._dirtyElements,
    c = t._dirtyLeaves,
    l = t._cloneNotNeeded,
    u = t._dirtyType;
  t._dirtyElements = new Map(), t._dirtyLeaves = new Set(), t._cloneNotNeeded = new Set(), t._dirtyType = 0, Y$ = i, bte = !1, X$ = t;
  try {
    const h = t._nodes,
      p = e.root;
    uZs(p, h), n && n(), i._readOnly = !0;
  } catch (h) {
    h instanceof Error && t._onError(h);
  } finally {
    t._dirtyElements = a, t._dirtyLeaves = c, t._cloneNotNeeded = l, t._dirtyType = u, Y$ = r, bte = s, X$ = o;
  }
  return i;
}
function S6u(e, t) {
  const n = Y$,
    i = bte,
    r = X$;
  Y$ = e, bte = !0, X$ = null;
  try {
    return t();
  } finally {
    Y$ = n, bte = i, X$ = r;
  }
}
function cwt(e) {
  const t = e._pendingEditorState,
    n = e._rootElement,
    i = e._headless || n === null;
  if (t === null) return;
  const r = e._editorState,
    s = r._selection,
    o = t._selection,
    a = e._dirtyType !== Zet,
    c = Y$,
    l = bte,
    u = X$,
    h = e._updating,
    p = e._observer;
  let g = null;
  if (e._pendingEditorState = null, e._editorState = t, !i && a && p !== null) {
    X$ = e, Y$ = t, bte = !1, e._updating = !0;
    try {
      const M = e._dirtyType,
        D = e._dirtyElements,
        L = e._dirtyLeaves;
      p.disconnect(), g = m$v(r, t, e, M, D, L);
    } catch (M) {
      if (M instanceof Error && e._onError(M), !mWi) N9u(e, null, n, t), Y9u(e), e._dirtyType = bwt, mWi = !0, cwt(e), mWi = !1;else throw M;
      return;
    } finally {
      p.observe(n, UZs), e._updating = h, Y$ = c, bte = l, X$ = u;
    }
  }
  t._readOnly || (t._readOnly = !0);
  const f = e._dirtyLeaves,
    v = e._dirtyElements,
    b = e._normalizedNodes,
    y = e._updateTags,
    w = e._deferred,
    E = t._nodeMap.size;
  a && (e._dirtyType = Zet, e._cloneNotNeeded.clear(), e._dirtyLeaves = new Set(), e._dirtyElements = new Map(), e._normalizedNodes = new Set(), e._updateTags = new Set()), t$v(e, t);
  const x = i ? null : u8e(e);
  if (e._editable && x !== null && (a || o === null || o.dirty)) {
    X$ = e, Y$ = t;
    try {
      if (p !== null && p.disconnect(), a || o === null || o.dirty) {
        const M = e._blockCursorElement;
        M !== null && TZs(M, e, n), w$v(s, o, e, x, y, n, E);
      }
      CHv(e, n, o), p !== null && p.observe(n, UZs);
    } finally {
      X$ = u, Y$ = c;
    }
  }
  g !== null && R$v(e, r, t, g, y, f), !kc(o) && o !== null && (s === null || !s.is(o)) && e.dispatchCommand(YLn, void 0);
  const A = e._pendingDecorators;
  A !== null && (e._decorators = A, e._pendingDecorators = null, NLn("decorator", e, !0, A)), A$v(e, r, t), NLn("update", e, !0, {
    dirtyElements: v,
    dirtyLeaves: f,
    editorState: t,
    normalizedNodes: b,
    prevEditorState: r,
    tags: y
  }), D$v(e, w), M$v(e);
}
function A$v(e, t, n) {
  const i = R6u(t),
    r = R6u(n);
  i !== r && NLn("textcontent", e, !0, r);
}
function R$v(e, t, n, i, r, s) {
  const o = Array.from(e._listeners.mutation),
    a = o.length;
  for (let c = 0; c < a; c++) {
    const [l, u] = o[c],
      h = i.get(u);
    h !== void 0 && l(h, {
      dirtyLeaves: s,
      updateTags: r
    });
  }
}
function NLn(e, t, n, ...i) {
  const r = t._updating;
  t._updating = n;
  try {
    const s = Array.from(t._listeners[e]);
    for (let o = 0; o < s.length; o++) s[o].apply(null, i);
  } finally {
    t._updating = r;
  }
}
function k6u(e, t, n) {
  if (e._updating === !1 || X$ !== e) {
    let r = !1;
    return e.update(() => {
      r = k6u(e, t, n);
    }), r;
  }
  const i = mZs(e);
  for (let r = 4; r >= 0; r--) for (let s = 0; s < i.length; s++) {
    const c = i[s]._commands.get(t);
    if (c !== void 0) {
      const l = c[r];
      if (l !== void 0) {
        const u = Array.from(l),
          h = u.length;
        for (let p = 0; p < h; p++) if (u[p](n, e) === !0) return !0;
      }
    }
  }
  return !1;
}
function M$v(e) {
  const t = e._updates;
  if (t.length !== 0) {
    const n = t.shift();
    if (n) {
      const [i, r] = n;
      C6u(e, i, r);
    }
  }
}
function D$v(e, t) {
  if (e._deferred = [], t.length !== 0) {
    const n = e._updating;
    e._updating = !0;
    try {
      for (let i = 0; i < t.length; i++) t[i]();
    } finally {
      e._updating = n;
    }
  }
}
function w6u(e, t) {
  const n = e._updates;
  let i = t || !1;
  for (; n.length !== 0;) {
    const r = n.shift();
    if (r) {
      const [s, o] = r;
      let a, c;
      o !== void 0 && (a = o.onUpdate, c = o.tag, o.skipTransforms && (i = !0), a && e._deferred.push(a), c && e._updateTags.add(c)), s();
    }
  }
  return i;
}
function C6u(e, t, n) {
  const i = e._updateTags;
  let r,
    s,
    o = !1,
    a = !1;
  n !== void 0 && (r = n.onUpdate, s = n.tag, s != null && i.add(s), o = n.skipTransforms || !1, a = n.discrete || !1), r && e._deferred.push(r);
  const c = e._editorState;
  let l = e._pendingEditorState,
    u = !1;
  (l === null || l._readOnly) && (l = e._pendingEditorState = U7v(l || c), u = !0), l._flushSync = a;
  const h = Y$,
    p = bte,
    g = X$,
    f = e._updating;
  Y$ = l, bte = !1, e._updating = !0, X$ = e;
  try {
    u && (e._headless ? c._selection != null && (l._selection = c._selection.clone()) : l._selection = S$v(e));
    const b = e._compositionKey;
    t(), o = w6u(e, o), k$v(l, e), e._dirtyType !== Zet && (o ? T$v(l, e) : E$v(l, e), w6u(e), n$v(c, l, e._dirtyLeaves, e._dirtyElements));
    const y = e._compositionKey;
    b !== y && (l._flushSync = !0);
    const w = l._selection;
    if (kc(w)) {
      const E = l._nodeMap,
        x = w.anchor.key,
        A = w.focus.key;
      (E.get(x) === void 0 || E.get(A) === void 0) && Sp(!1, "updateEditor: selection has been lost because the previously selected nodes have been removed and selection wasn't moved to another node. Ensure selection changes after removing/replacing a selected node.");
    } else mte(w) && w._nodes.size === 0 && (l._selection = null);
  } catch (b) {
    b instanceof Error && e._onError(b), e._pendingEditorState = c, e._dirtyType = bwt, e._cloneNotNeeded.clear(), e._dirtyLeaves = new Set(), e._dirtyElements.clear(), cwt(e);
    return;
  } finally {
    Y$ = h, bte = p, X$ = g, e._updating = f, KLn = 0;
  }
  e._dirtyType !== Zet || B7v(l, e) ? l._flushSync ? (l._flushSync = !1, cwt(e)) : u && Q6u(() => {
    cwt(e);
  }) : (l._flushSync = !1, u && (i.clear(), e._deferred = [], e._pendingEditorState = null));
}
function dhe(e, t, n) {
  e._updating ? e._updates.push([t, n]) : C6u(e, t, n);
}
function P$v() {
  return "" + Z6u++;
}
function L$v(e, t) {
  const n = e._nodes.get(t);
  return n === void 0 && Sp(!1, "registeredNode: Type %s not found", t), n;
}
function N$v(e) {
  return Px(lLe(e));
}
function dZs(e) {
  const t = document.activeElement;
  if (t === null) return !1;
  const n = t.nodeName;
  return Px(lLe(e)) && (n === "INPUT" || n === "TEXTAREA" || t.contentEditable === "true" && t.__lexicalEditor == null);
}
function OLn(e, t, n) {
  const i = e.getRootElement();
  try {
    return i !== null && i.contains(t) && i.contains(n) && t !== null && !dZs(t) && T6u(t) === e;
  } catch {
    return !1;
  }
}
function T6u(e) {
  let t = e;
  for (; t != null;) {
    const n = t.__lexicalEditor;
    if (n != null) return n;
    t = iWi(t);
  }
  return null;
}
function O$v(e) {
  return nUu.test(e) ? "rtl" : iUu.test(e) ? "ltr" : null;
}
function hZs(e) {
  return e.isToken() || e.isSegmented();
}
function F$v(e) {
  return e.nodeType === mLe;
}
function JHi(e) {
  let t = e;
  for (; t != null;) {
    if (F$v(t)) return t;
    t = t.firstChild;
  }
  return null;
}
function E6u(e, t, n) {
  const i = Qet[t];
  return e & i && (n === null || (n & i) === 0) ? e ^ i : n === null || n & i ? e | i : e;
}
function pZs(e) {
  return _l(e) || oB(e) || Px(e);
}
function I6u(e, t) {
  if (t != null) {
    e.__key = t;
    return;
  }
  gte(), v6u();
  const n = X5(),
    i = l8e(),
    r = P$v();
  i._nodeMap.set(r, e), Yc(e) ? n._dirtyElements.set(r, !0) : n._dirtyLeaves.add(r), n._cloneNotNeeded.add(r), n._dirtyType = ZZs, e.__key = r;
}
function B$v(e, t, n) {
  let i = e;
  for (; i !== null;) {
    if (n.has(i)) return;
    const r = t.get(i);
    if (r === void 0) break;
    n.set(i, !1), i = r.__parent;
  }
}
function lwt(e) {
  const t = e.getParent();
  if (t !== null) {
    const n = e.getWritable(),
      i = t.getWritable(),
      r = e.getPreviousSibling(),
      s = e.getNextSibling();
    if (r === null) {
      if (s !== null) {
        const o = s.getWritable();
        i.__first = s.__key, o.__prev = null;
      } else i.__first = null;
    } else {
      const o = r.getWritable();
      if (s !== null) {
        const a = s.getWritable();
        a.__prev = o.__key, o.__next = a.__key;
      } else o.__next = null;
      n.__prev = null;
    }
    if (s === null) {
      if (r !== null) {
        const o = r.getWritable();
        i.__last = r.__key, o.__next = null;
      } else i.__last = null;
    } else {
      const o = s.getWritable();
      if (r !== null) {
        const a = r.getWritable();
        a.__next = o.__key, o.__prev = a.__key;
      } else o.__prev = null;
      n.__next = null;
    }
    i.__size--, n.__parent = null;
  }
}
function eWi(e) {
  v6u();
  const t = e.getLatest(),
    n = t.__parent,
    i = l8e(),
    r = X5(),
    s = i._nodeMap,
    o = r._dirtyElements;
  n !== null && B$v(n, s, o);
  const a = t.__key;
  r._dirtyType = ZZs, Yc(e) ? o.set(a, !0) : r._dirtyLeaves.add(a);
}
function U$v(e) {
  const t = e.getPreviousSibling(),
    n = e.getNextSibling();
  t !== null && eWi(t), n !== null && eWi(n);
}
function rZ(e) {
  gte();
  const t = X5(),
    n = t._compositionKey;
  if (e !== n) {
    if (t._compositionKey = e, n !== null) {
      const i = BI(n);
      i !== null && i.getWritable();
    }
    if (e !== null) {
      const i = BI(e);
      i !== null && i.getWritable();
    }
  }
}
function $et() {
  return QWt() ? null : X5()._compositionKey;
}
function BI(e, t) {
  const i = (t || l8e())._nodeMap.get(e);
  return i === void 0 ? null : i;
}
function x6u(e, t) {
  const n = X5(),
    i = e[`__lexicalKey_${n._key}`];
  return i !== void 0 ? BI(i, t) : null;
}
function lLe(e, t) {
  let n = e;
  for (; n != null;) {
    const i = x6u(n, t);
    if (i !== null) return i;
    n = iWi(n);
  }
  return null;
}
function A6u(e) {
  const t = e._decorators,
    n = Object.assign({}, t);
  return e._pendingDecorators = n, n;
}
function R6u(e) {
  return e.read(() => Qp().getTextContent());
}
function $$v(e, t) {
  dhe(e, () => {
    const n = l8e();
    if (n.isEmpty()) return;
    if (t === "root") {
      Qp().markDirty();
      return;
    }
    const i = n._nodeMap;
    for (const [, r] of i) r.markDirty();
  }, e._pendingEditorState === null ? {
    tag: "history-merge"
  } : void 0);
}
function Qp() {
  return M6u(l8e());
}
function M6u(e) {
  return e._nodeMap.get("root");
}
function yoe(e) {
  gte();
  const t = l8e();
  e !== null && (e.dirty = !0, e._cachedNodes = null), t._selection = e;
}
function H$v() {
  gte();
  const e = X5();
  K9u(e);
}
function JWt(e) {
  const t = X5(),
    n = W$v(e, t);
  if (n === null) {
    const i = t.getRootElement();
    return e === i ? BI("root") : null;
  }
  return BI(n);
}
function D6u(e, t) {
  return t ? e.getTextContentSize() : 0;
}
function W$v(e, t) {
  let n = e;
  for (; n != null;) {
    const i = n[`__lexicalKey_${t._key}`];
    if (i !== void 0) return i;
    n = iWi(n);
  }
  return null;
}
function P6u(e) {
  return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(e);
}
function mZs(e) {
  const t = [];
  let n = e;
  for (; n !== null;) t.push(n), n = n._parentEditor;
  return t;
}
function L6u() {
  return Math.random().toString(36).replace(/[^a-z]+/g, "").substr(0, 5);
}
function N6u(e) {
  return e.nodeType === mLe ? e.nodeValue : null;
}
function gZs(e, t, n) {
  const i = u8e(t);
  if (i === null) return;
  const r = i.anchorNode;
  let {
    anchorOffset: s,
    focusOffset: o
  } = i;
  if (r !== null) {
    let a = N6u(r);
    const c = lLe(r);
    if (a !== null && _l(c)) {
      if (a === sNn && n) {
        const l = n.length;
        a = n, s = l, o = l;
      }
      a !== null && fZs(c, a, s, o, e);
    }
  }
}
function fZs(e, t, n, i, r) {
  let s = e;
  if (s.isAttached() && (r || !s.isDirty())) {
    const o = s.isComposing();
    let a = t;
    (o || r) && t[t.length - 1] === sNn && (a = t.slice(0, -1));
    const c = s.getTextContent();
    if (r || a !== c) {
      if (a === "") {
        if (rZ(null), !KWt && !YWt && !XWt) {
          const v = X5();
          setTimeout(() => {
            v.update(() => {
              s.isAttached() && s.remove();
            });
          }, 20);
        } else s.remove();
        return;
      }
      const l = s.getParent(),
        u = XHi(),
        h = s.getTextContentSize(),
        p = $et(),
        g = s.getKey();
      if (s.isToken() || p !== null && g === p && !o || kc(u) && (l !== null && !l.canInsertTextBefore() && u.anchor.offset === 0 || u.anchor.key === e.__key && u.anchor.offset === 0 && !s.canInsertTextBefore() || u.focus.key === e.__key && u.focus.offset === h && !s.canInsertTextAfter())) {
        s.markDirty();
        return;
      }
      const f = dl();
      if (!kc(f) || n === null || i === null) {
        s.setTextContent(a);
        return;
      }
      if (f.setTextNodeRange(s, n, s, i), s.isSegmented()) {
        const v = s.getTextContent(),
          b = q_(v);
        s.replace(b), s = b;
      }
      s.setTextContent(a);
    }
  }
}
function G$v(e) {
  const t = e.getPreviousSibling();
  return (_l(t) || Yc(t) && t.isInline()) && !t.canInsertTextAfter();
}
function j$v(e, t) {
  if (t.isSegmented()) return !0;
  if (!e.isCollapsed()) return !1;
  const n = e.anchor.offset,
    i = t.getParentOrThrow(),
    r = t.isToken();
  return n === 0 ? !t.canInsertTextBefore() || !i.canInsertTextBefore() || r || G$v(t) : n === t.getTextContentSize() ? !t.canInsertTextAfter() || !i.canInsertTextAfter() || r : !1;
}
function V$v(e, t, n, i) {
  return e === 9 && !t && !n && !i;
}
function q$v(e, t, n, i) {
  return e === 66 && !t && FLn(n, i);
}
function z$v(e, t, n, i) {
  return e === 73 && !t && FLn(n, i);
}
function K$v(e, t, n, i) {
  return e === 85 && !t && FLn(n, i);
}
function Y$v(e, t) {
  return F6u(e) && !t;
}
function X$v(e, t) {
  return F6u(e) && t;
}
function Z$v(e, t) {
  return boe && t && e === 79;
}
function Q$v(e, t, n) {
  return BLn(e) && (boe ? t : n);
}
function J$v(e, t, n) {
  return ULn(e) && (boe ? t : n);
}
function eHv(e, t) {
  return boe && t && BLn(e);
}
function tHv(e, t) {
  return boe && t && ULn(e);
}
function nHv(e, t, n, i) {
  return boe ? t || n ? !1 : BLn(e) || e === 72 && i : i || t || n ? !1 : BLn(e);
}
function iHv(e, t, n, i, r) {
  return boe ? n || i || r ? !1 : ULn(e) || e === 68 && t : t || i || r ? !1 : ULn(e);
}
function rHv(e, t, n, i) {
  return e === 90 && !t && FLn(n, i);
}
function sHv(e, t, n, i) {
  return boe ? e === 90 && n && t : e === 89 && i || e === 90 && i && t;
}
function oHv(e, t, n, i) {
  return t ? !1 : e === 67 ? boe ? n : i : !1;
}
function O6u(e, t, n, i) {
  return t ? !1 : e === 88 ? boe ? n : i : !1;
}
function vZs(e) {
  return e === 37;
}
function _Zs(e) {
  return e === 39;
}
function bZs(e) {
  return e === 38;
}
function yZs(e) {
  return e === 40;
}
function aHv(e, t, n, i) {
  return vZs(e) && !t && !i && !n;
}
function cHv(e, t, n, i, r) {
  return vZs(e) && !i && !n && (t || r);
}
function lHv(e, t, n, i) {
  return _Zs(e) && !t && !i && !n;
}
function uHv(e, t, n, i, r) {
  return _Zs(e) && !i && !n && (t || r);
}
function dHv(e, t, n) {
  return bZs(e) && !t && !n;
}
function hHv(e, t, n) {
  return yZs(e) && !t && !n;
}
function pHv(e, t, n, i) {
  return e || t || n || i;
}
function mHv(e) {
  return e === 32;
}
function FLn(e, t) {
  return boe ? e : t;
}
function F6u(e) {
  return e === 13;
}
function BLn(e) {
  return e === 8;
}
function gHv(e) {
  return e === 27;
}
function ULn(e) {
  return e === 46;
}
function fHv(e, t, n) {
  return e === 65 && FLn(t, n);
}
function $Ln(e, t) {
  const n = e[t];
  if (typeof n == "string") {
    const i = n.split(" ");
    return e[t] = i, i;
  }
  return n;
}
function SZs(e, t, n, i, r) {
  if (n.size === 0) return;
  const s = i.__type,
    o = i.__key,
    a = t.get(s);
  a === void 0 && Sp(!1, "Type %s not in registeredNodes", s);
  const c = a.klass;
  let l = e.get(c);
  l === void 0 && (l = new Map(), e.set(c, l));
  const u = l.get(o),
    h = u === "destroyed" && r === "created";
  (u === void 0 || h) && l.set(o, h ? "updated" : r);
}
function B6u(e, t, n) {
  const i = e.getParent();
  let r = n,
    s = e;
  return i !== null && (t && n === 0 ? (r = s.getIndexWithinParent(), s = i) : !t && n === s.getChildrenSize() && (r = s.getIndexWithinParent() + 1, s = i)), s.getChildAtIndex(t ? r - 1 : r);
}
function HLn(e, t) {
  const n = e.offset;
  if (e.type === "element") {
    const i = e.getNode();
    return B6u(i, t, n);
  } else {
    const i = e.getNode();
    if (t && n === 0 || !t && n === i.getTextContentSize()) {
      const r = t ? i.getPreviousSibling() : i.getNextSibling();
      return r === null ? B6u(i.getParentOrThrow(), t, i.getIndexWithinParent() + (t ? 0 : 1)) : r;
    }
  }
  return null;
}
function U6u(e) {
  const t = WLn(e).event,
    n = t && t.inputType;
  return n === "insertFromPaste" || n === "insertFromPasteAsQuotation";
}
function kl(e, t, n) {
  return k6u(e, t, n);
}
function tWi(e) {
  return !sZ(e) && !e.isLastChild() && !e.isInline();
}
function nWi(e, t) {
  const n = e._keyToDOMMap.get(t);
  return n === void 0 && Sp(!1, "Reconciliation: could not find DOM element for node key %s", t), n;
}
function iWi(e) {
  const t = e.assignedSlot || e.parentElement;
  return t !== null && t.nodeType === 11 ? t.host : t;
}
function vHv(e, t, n) {
  const i = _C(),
    r = i.defaultView;
  if (r === null) return;
  let {
      top: s,
      bottom: o
    } = t,
    a = 0,
    c = 0,
    l = n;
  for (; l !== null;) {
    const u = l === i.body;
    if (u) a = 0, c = WLn(e).innerHeight;else {
      const p = l.getBoundingClientRect();
      a = p.top, c = p.bottom;
    }
    let h = 0;
    if (s < a ? h = -(a - s) : o > c && (h = o - c), h !== 0) if (u) r.scrollBy(0, h);else {
      const p = l.scrollTop;
      l.scrollTop += h;
      const g = l.scrollTop - p;
      s -= g, o -= g;
    }
    if (u) break;
    l = iWi(l);
  }
}
function _Hv(e) {
  gte(), X5()._updateTags.add(e);
}
function bHv(e, t = 0) {
  t !== 0 && Sp(!1, "TODO");
  const n = dl();
  if (!kc(n) || !Yc(e)) return n;
  const {
      anchor: i,
      focus: r
    } = n,
    s = i.getNode(),
    o = r.getNode();
  return kZs(s, e) && i.set(e.__key, 0, "element"), kZs(o, e) && r.set(e.__key, 0, "element"), n;
}
function kZs(e, t) {
  let n = e.getParent();
  for (; n !== null;) {
    if (n.is(t)) return !0;
    n = n.getParent();
  }
  return !1;
}
function yHv(e) {
  return e.ownerDocument.defaultView ?? null;
}
function WLn(e) {
  const t = e._window,
    n = e.getRootElement();
  if (t !== null) {
    if (n !== null) {
      const i = n.ownerDocument;
      if (t.document !== i) {
        const r = i.defaultView;
        if (r !== null) return r;
      }
    }
    return t;
  }
  if (n !== null) {
    const i = n.ownerDocument.defaultView;
    if (i !== null) return i;
  }
  Sp(!1, "window object not found");
}
function SHv(e) {
  let t = e.getParentOrThrow();
  for (; t !== null;) {
    if (fte(t)) return t;
    t = t.getParentOrThrow();
  }
  return t;
}
function fte(e) {
  return sZ(e) || Yc(e) && e.isShadowRoot();
}
function kHv(e) {
  const t = e.constructor.clone(e);
  return I6u(t, null), t;
}
function cbe(e) {
  const t = X5(),
    n = e.constructor.getType(),
    i = t._nodes.get(n);
  i === void 0 && Sp(!1, '$initializeNode failed. Ensure node has been registered to the editor. You can do this by passing the node class via the "nodes" array in the editor config.');
  const r = i.replace;
  if (r !== null) {
    const s = r(e);
    return s instanceof e.constructor || Sp(!1, "$initializeNode failed. Ensure replacement node is a subclass of the original node."), s;
  }
  return e;
}
function wZs(e, t) {
  const n = e.getParent();
  sZ(n) && !Yc(t) && !Px(t) && Sp(!1, "Only element or decorator nodes can be inserted in to the root node");
}
function wHv(e) {
  const t = e.theme,
    n = rn.document.createElement("div");
  n.contentEditable = "false", n.setAttribute("data-lexical-cursor", "true");
  let i = t.blockCursor;
  if (i !== void 0) {
    if (typeof i == "string") {
      const r = i.split(" ");
      i = t.blockCursor = r;
    }
    i !== void 0 && n.classList.add(...i);
  }
  return n;
}
function CZs(e) {
  return (Px(e) || Yc(e) && !e.canBeEmpty()) && !e.isInline();
}
function TZs(e, t, n) {
  n.style.removeProperty("caret-color"), t._blockCursorElement = null;
  const i = e.parentElement;
  i !== null && i.removeChild(e);
}
function CHv(e, t, n) {
  let i = e._blockCursorElement;
  if (kc(n) && n.isCollapsed() && n.anchor.type === "element" && t.contains(document.activeElement)) {
    const r = n.anchor,
      s = r.getNode(),
      o = r.offset,
      a = s.getChildrenSize();
    let c = !1,
      l = null;
    if (o === a) {
      const u = s.getChildAtIndex(o - 1);
      CZs(u) && (c = !0);
    } else {
      const u = s.getChildAtIndex(o);
      if (CZs(u)) {
        const h = u.getPreviousSibling();
        (h === null || CZs(h)) && (c = !0, l = e.getElementByKey(u.__key));
      }
    }
    if (c) {
      const u = e.getElementByKey(s.__key);
      i === null && (e._blockCursorElement = i = wHv(e._config)), t.style.caretColor = "transparent", l === null ? u.appendChild(i) : u.insertBefore(i, l);
      return;
    }
  }
  i !== null && TZs(i, e, t);
}
function EZs(e) {
  return aLe ? (e || window).getSelection() : null;
}
function u8e(e) {
  const t = e._window,
    n = e.getRootElement();
  return EZs(t === null && n === null ? null : WLn(e));
}
function $6u(e, t) {
  let n = e.getChildAtIndex(t);
  n == null && (n = e), Sp(!fte(e), "Can not call $splitNode() on root element");
  const i = o => {
      const a = o.getParentOrThrow(),
        c = fte(a),
        l = o === n && !c ? o : kHv(o);
      if (c) return o.insertAfter(l), [o, l, l];
      {
        const [u, h, p] = i(a),
          g = o.getNextSiblings();
        return p.append(l, ...g), [u, h, l];
      }
    },
    [r, s] = i(n);
  return [r, s];
}
function H6u(e, t) {
  let n = e;
  for (; n !== Qp() && n != null;) {
    if (t(n)) return n;
    n = n.getParent();
  }
  return null;
}
function THv(e) {
  const t = [],
    n = [e];
  for (; n.length > 0;) {
    const i = n.pop();
    Sp(i !== void 0, "Stack.length > 0; can't be undefined"), Yc(i) && n.unshift(...i.getChildren()), i !== e && t.push(i);
  }
  return t;
}
function ku(e) {
  return {};
}
function IZs(e, t) {
  return t & TWi ? "code" : t & xWi ? "mark" : t & EWi ? "sub" : t & IWi ? "sup" : null;
}
function xZs(e, t) {
  return t & wWi ? "strong" : t & CWi ? "em" : "span";
}
function W6u(e, t, n, i, r) {
  const s = i.classList;
  let o = $Ln(r, "base");
  o !== void 0 && s.add(...o), o = $Ln(r, "underlineStrikethrough");
  let a = !1;
  const c = t & iNn && t & nNn,
    l = n & iNn && n & nNn;
  o !== void 0 && (l ? (a = !0, c || s.add(...o)) : c && s.remove(...o));
  for (const u in Qet) {
    const p = Qet[u];
    if (o = $Ln(r, u), o !== void 0) if (n & p) {
      if (a && (u === "underline" || u === "strikethrough")) {
        t & p && s.remove(...o);
        continue;
      }
      ((t & p) === 0 || c && u === "underline" || u === "strikethrough") && s.add(...o);
    } else t & p && s.remove(...o);
  }
}
function EHv(e, t) {
  const n = e.length,
    i = t.length;
  let r = 0,
    s = 0;
  for (; r < n && r < i && e[r] === t[r];) r++;
  for (; s + r < n && s + r < i && e[n - s - 1] === t[i - s - 1];) s++;
  return [r, n - r - s, t.slice(r, i - s)];
}
function G6u(e, t, n) {
  const i = t.firstChild,
    r = n.isComposing(),
    o = e + (r ? sNn : "");
  if (i == null) t.textContent = o;else {
    const a = i.nodeValue;
    if (a !== o) if (r || Bet) {
      const [c, l, u] = EHv(a, o);
      l !== 0 && i.deleteData(c, l), i.insertData(c, u);
    } else i.nodeValue = o;
  }
}
function j6u(e, t, n, i, r, s) {
  G6u(r, e, t);
  const a = s.theme.text;
  a !== void 0 && W6u(n, 0, i, e, a);
}
function rWi(e, t) {
  const n = rn.document.createElement(t);
  return n.appendChild(e), n;
}
function IHv(e) {
  const t = e,
    n = t.style.fontWeight === "700",
    i = t.style.textDecoration === "line-through",
    r = t.style.fontStyle === "italic",
    s = t.style.textDecoration === "underline",
    o = t.style.verticalAlign;
  return {
    forChild: a => (_l(a) && (n && a.toggleFormat("bold"), i && a.toggleFormat("strikethrough"), r && a.toggleFormat("italic"), s && a.toggleFormat("underline"), o === "sub" && a.toggleFormat("subscript"), o === "super" && a.toggleFormat("superscript")), a),
    node: null
  };
}
function xHv(e) {
  const n = e.style.fontWeight === "normal";
  return {
    forChild: i => (_l(i) && !n && i.toggleFormat("bold"), i),
    node: null
  };
}
function AHv(e) {
  return e.nodeName === "PRE" || e.nodeType === aGt && e.style.whiteSpace.startsWith("pre");
}
function RHv(e) {
  let t,
    n = e.parentNode;
  const i = [e];
  for (; n !== null && (t = iQs.get(n)) === void 0 && !AHv(n);) i.push(n), n = n.parentNode;
  const r = t === void 0 ? n : t;
  for (let s = 0; s < i.length; s++) iQs.set(i[s], r);
  return r;
}
function MHv(e) {
  const t = e,
    n = e.parentElement;
  Sp(n !== null, "Expected parentElement of Text not to be null");
  let i = t.textContent || "";
  if (RHv(t) !== null) {
    const r = i.split(/(\r?\n|\t)/),
      s = [],
      o = r.length;
    for (let a = 0; a < o; a++) {
      const c = r[a];
      c === `
` || c === `\r
` ? s.push(hhe()) : c === "	" ? s.push(vte()) : c !== "" && s.push(q_(c));
    }
    return {
      node: s
    };
  }
  if (i = i.replace(/\r?\n|\t/gm, " ").replace("\r", "").replace(/\s+/g, " "), i === "") return {
    node: null
  };
  if (i[0] === " ") {
    let r = t,
      s = !0;
    for (; r !== null && (r = V6u(r, !1)) !== null;) {
      const o = r.textContent || "";
      if (o.length > 0) {
        o.match(/(?:\s|\r?\n|\t)$/) && (i = i.slice(1)), s = !1;
        break;
      }
    }
    s && (i = i.slice(1));
  }
  if (i[i.length - 1] === " ") {
    let r = t,
      s = !0;
    for (; r !== null && (r = V6u(r, !0)) !== null;) if ((r.textContent || "").replace(/^[\s|\r?\n|\t]+/, "").length > 0) {
      s = !1;
      break;
    }
    s && (i = i.slice(0, i.length - 1));
  }
  return i === "" ? {
    node: null
  } : {
    node: q_(i)
  };
}
function V6u(e, t) {
  let n = e;
  for (;;) {
    let i;
    for (; (i = t ? n.nextSibling : n.previousSibling) === null;) {
      const s = n.parentElement;
      if (s === null) return null;
      n = s;
    }
    if (n = i, n.nodeType === aGt) {
      const s = n.style.display;
      if (s === "" && n.nodeName.match(cUu) === null || s !== "" && !s.startsWith("inline")) return null;
    }
    let r = n;
    for (; (r = t ? n.firstChild : n.lastChild) !== null;) n = r;
    if (n.nodeType === mLe) return n;
    if (n.nodeName === "BR") return null;
  }
}
function Het(e) {
  const t = lUu[e.nodeName.toLowerCase()];
  return t === void 0 ? {
    node: null
  } : {
    forChild: n => (_l(n) && !n.hasFormat(t) && n.toggleFormat(t), n),
    node: null
  };
}
function q_(e = "") {
  return cbe(new fLe(e));
}
function _l(e) {
  return e instanceof fLe;
}
function vte() {
  return cbe(new oNn());
}
function d8e(e) {
  return e instanceof oNn;
}
function Yc(e) {
  return e instanceof dbe;
}
function q6u(e, t, n) {
  let i = e.getNode();
  for (; i;) {
    const r = i.__key;
    if (t.has(r) && !n.has(r)) return !0;
    i = i.getParent();
  }
  return !1;
}
function DHv(e) {
  return {
    node: hhe()
  };
}
function hhe() {
  return cbe(new aNn());
}
function oB(e) {
  return e instanceof aNn;
}
function uwt(e) {
  return e instanceof uUu;
}
function lbe(e) {
  return e instanceof dUu;
}
function GLn(e) {
  return e instanceof hUu;
}
function Px(e) {
  return e instanceof OWi;
}
function PHv() {
  return new FWi();
}
function sZ(e) {
  return e instanceof FWi;
}
function LHv(e) {
  const t = Lx();
  if (e.style) {
    t.setFormat(e.style.textAlign);
    const n = parseInt(e.style.textIndent, 10) / 20;
    n > 0 && t.setIndent(n);
  }
  return {
    node: t
  };
}
function Lx() {
  return cbe(new S8e());
}
function Wet(e) {
  return e instanceof S8e;
}