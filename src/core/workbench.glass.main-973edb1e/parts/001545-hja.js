function hja(t, e) {
  const n = t.type,
    i = e.get(n);
  i === void 0 && Tf(!1, 'parseEditorState: type "%s" + not found', n);
  const r = i.klass;
  t.type !== r.getType() && Tf(!1, "LexicalNode: Node %s does not implement .importJSON().", r.name);
  const s = r.importJSON(t),
    o = t.children;
  if (Kc(s) && Array.isArray(o)) for (let a = 0; a < o.length; a++) {
    const l = o[a],
      c = hja(l, e);
    s.append(c);
  }
  return s;
}
function E_k(t, e, n) {
  const i = ZUa(),
    r = aX,
    s = fpe,
    o = lX,
    a = e._dirtyElements,
    l = e._dirtyLeaves,
    c = e._cloneNotNeeded,
    u = e._dirtyType;
  e._dirtyElements = new Map(), e._dirtyLeaves = new Set(), e._cloneNotNeeded = new Set(), e._dirtyType = 0, aX = i, fpe = !1, lX = e;
  try {
    const d = e._nodes,
      h = t.root;
    hja(h, d), n && n(), i._readOnly = !0;
  } catch (d) {
    d instanceof Error && e._onError(d);
  } finally {
    e._dirtyElements = a, e._dirtyLeaves = l, e._cloneNotNeeded = c, e._dirtyType = u, aX = r, fpe = s, lX = o;
  }
  return i;
}
function Lem(t, e) {
  const n = aX,
    i = fpe,
    r = lX;
  aX = t, fpe = !0, lX = null;
  try {
    return e();
  } finally {
    aX = n, fpe = i, lX = r;
  }
}
function pqt(t) {
  const e = t._pendingEditorState,
    n = t._rootElement,
    i = t._headless || n === null;
  if (e === null) return;
  const r = t._editorState,
    s = r._selection,
    o = e._selection,
    a = t._dirtyType !== MCt,
    l = aX,
    c = fpe,
    u = lX,
    d = t._updating,
    h = t._observer;
  let p = null;
  if (t._pendingEditorState = null, t._editorState = e, !i && a && h !== null) {
    lX = t, aX = e, fpe = !1, t._updating = !0;
    try {
      const T = t._dirtyType,
        I = t._dirtyElements,
        A = t._dirtyLeaves;
      h.disconnect(), p = h_k(r, e, t, T, I, A);
    } catch (T) {
      if (T instanceof Error && t._onError(T), !CQr) YJp(t, null, n, e), cem(t), t._dirtyType = Cqt, CQr = !0, pqt(t), CQr = !1;else throw T;
      return;
    } finally {
      h.observe(n, $ja), t._updating = d, aX = l, fpe = c, lX = u;
    }
  }
  e._readOnly || (e._readOnly = !0);
  const f = t._dirtyLeaves,
    g = t._dirtyElements,
    _ = t._normalizedNodes,
    b = t._updateTags,
    y = t._deferred,
    S = e._nodeMap.size;
  a && (t._dirtyType = MCt, t._cloneNotNeeded.clear(), t._dirtyLeaves = new Set(), t._dirtyElements = new Map(), t._normalizedNodes = new Set(), t._updateTags = new Set()), Jvk(t, e);
  const k = i ? null : kot(t);
  if (t._editable && k !== null && (a || o === null || o.dirty)) {
    lX = t, aX = e;
    try {
      if (h !== null && h.disconnect(), a || o === null || o.dirty) {
        const T = t._blockCursorElement;
        T !== null && Ija(T, t, n), S_k(s, o, t, k, b, n, S);
      }
      kbk(t, n, o), h !== null && h.observe(n, $ja);
    } finally {
      lX = u, aX = l;
    }
  }
  p !== null && x_k(t, r, e, p, b, f), !Pc(o) && o !== null && (s === null || !s.is(o)) && t.dispatchCommand(q0i, void 0);
  const w = t._pendingDecorators;
  w !== null && (t._decorators = w, t._pendingDecorators = null, P0i("decorator", t, !0, w)), I_k(t, r, e), P0i("update", t, !0, {
    dirtyElements: g,
    dirtyLeaves: f,
    editorState: e,
    normalizedNodes: _,
    prevEditorState: r,
    tags: b
  }), R_k(t, y), A_k(t);
}
function I_k(t, e, n) {
  const i = Gem(e),
    r = Gem(n);
  i !== r && P0i("textcontent", t, !0, r);
}
function x_k(t, e, n, i, r, s) {
  const o = Array.from(t._listeners.mutation),
    a = o.length;
  for (let l = 0; l < a; l++) {
    const [c, u] = o[l],
      d = i.get(u);
    d !== void 0 && c(d, {
      dirtyLeaves: s,
      updateTags: r
    });
  }
}
function P0i(t, e, n, ...i) {
  const r = e._updating;
  e._updating = n;
  try {
    const s = Array.from(e._listeners[t]);
    for (let o = 0; o < s.length; o++) s[o].apply(null, i);
  } finally {
    e._updating = r;
  }
}
function Oem(t, e, n) {
  if (t._updating === !1 || lX !== t) {
    let r = !1;
    return t.update(() => {
      r = Oem(t, e, n);
    }), r;
  }
  const i = gja(t);
  for (let r = 4; r >= 0; r--) for (let s = 0; s < i.length; s++) {
    const l = i[s]._commands.get(e);
    if (l !== void 0) {
      const c = l[r];
      if (c !== void 0) {
        const u = Array.from(c),
          d = u.length;
        for (let h = 0; h < d; h++) if (u[h](n, t) === !0) return !0;
      }
    }
  }
  return !1;
}
function A_k(t) {
  const e = t._updates;
  if (e.length !== 0) {
    const n = e.shift();
    if (n) {
      const [i, r] = n;
      Bem(t, i, r);
    }
  }
}
function R_k(t, e) {
  if (t._deferred = [], e.length !== 0) {
    const n = t._updating;
    t._updating = !0;
    try {
      for (let i = 0; i < e.length; i++) e[i]();
    } finally {
      t._updating = n;
    }
  }
}
function Fem(t, e) {
  const n = t._updates;
  let i = e || !1;
  for (; n.length !== 0;) {
    const r = n.shift();
    if (r) {
      const [s, o] = r;
      let a, l;
      o !== void 0 && (a = o.onUpdate, l = o.tag, o.skipTransforms && (i = !0), a && t._deferred.push(a), l && t._updateTags.add(l)), s();
    }
  }
  return i;
}
function Bem(t, e, n) {
  const i = t._updateTags;
  let r,
    s,
    o = !1,
    a = !1;
  n !== void 0 && (r = n.onUpdate, s = n.tag, s != null && i.add(s), o = n.skipTransforms || !1, a = n.discrete || !1), r && t._deferred.push(r);
  const l = t._editorState;
  let c = t._pendingEditorState,
    u = !1;
  (c === null || c._readOnly) && (c = t._pendingEditorState = Fvk(c || l), u = !0), c._flushSync = a;
  const d = aX,
    h = fpe,
    p = lX,
    f = t._updating;
  aX = c, fpe = !1, t._updating = !0, lX = t;
  try {
    u && (t._headless ? l._selection != null && (c._selection = l._selection.clone()) : c._selection = b_k(t));
    const _ = t._compositionKey;
    e(), o = Fem(t, o), y_k(c, t), t._dirtyType !== MCt && (o ? w_k(c, t) : C_k(c, t), Fem(t), e_k(l, c, t._dirtyLeaves, t._dirtyElements));
    const b = t._compositionKey;
    _ !== b && (c._flushSync = !0);
    const y = c._selection;
    if (Pc(y)) {
      const S = c._nodeMap,
        k = y.anchor.key,
        w = y.focus.key;
      (S.get(k) === void 0 || S.get(w) === void 0) && Tf(!1, "updateEditor: selection has been lost because the previously selected nodes have been removed and selection wasn't moved to another node. Ensure selection changes after removing/replacing a selected node.");
    } else upe(y) && y._nodes.size === 0 && (c._selection = null);
  } catch (_) {
    _ instanceof Error && t._onError(_), t._pendingEditorState = l, t._dirtyType = Cqt, t._cloneNotNeeded.clear(), t._dirtyLeaves = new Set(), t._dirtyElements.clear(), pqt(t);
    return;
  } finally {
    aX = d, fpe = h, lX = p, t._updating = f, G0i = 0;
  }
  t._dirtyType !== MCt || Ovk(c, t) ? c._flushSync ? (c._flushSync = !1, pqt(t)) : u && htm(() => {
    pqt(t);
  }) : (c._flushSync = !1, u && (i.clear(), t._deferred = [], t._pendingEditorState = null));
}
function nCe(t, e, n) {
  t._updating ? t._updates.push([e, n]) : Bem(t, e, n);
}
function P_k() {
  return "" + dtm++;
}
function M_k(t, e) {
  const n = t._nodes.get(e);
  return n === void 0 && Tf(!1, "registeredNode: Type %s not found", e), n;
}
function D_k(t) {
  return CM(uqe(t));
}
function pja(t) {
  const e = document.activeElement;
  if (e === null) return !1;
  const n = e.nodeName;
  return CM(uqe(t)) && (n === "INPUT" || n === "TEXTAREA" || e.contentEditable === "true" && e.__lexicalEditor == null);
}
function M0i(t, e, n) {
  const i = t.getRootElement();
  try {
    return i !== null && i.contains(e) && i.contains(n) && e !== null && !pja(e) && Uem(e) === t;
  } catch {
    return !1;
  }
}
function Uem(t) {
  let e = t;
  for (; e != null;) {
    const n = e.__lexicalEditor;
    if (n != null) return n;
    e = pQr(e);
  }
  return null;
}
function N_k(t) {
  return gnm.test(t) ? "rtl" : vnm.test(t) ? "ltr" : null;
}
function mja(t) {
  return t.isToken() || t.isSegmented();
}
function L_k(t) {
  return t.nodeType === gqe;
}
function cQr(t) {
  let e = t;
  for (; e != null;) {
    if (L_k(e)) return e;
    e = e.firstChild;
  }
  return null;
}
function jem(t, e, n) {
  const i = DCt[e];
  return t & i && (n === null || (n & i) === 0) ? t ^ i : n === null || n & i ? t | i : t;
}
function fja(t) {
  return Au(t) || iU(t) || CM(t);
}
function $em(t, e) {
  if (e != null) {
    t.__key = e;
    return;
  }
  dpe(), Pem();
  const n = h$(),
    i = Sot(),
    r = P_k();
  i._nodeMap.set(r, t), Kc(t) ? n._dirtyElements.set(r, !0) : n._dirtyLeaves.add(r), n._cloneNotNeeded.add(r), n._dirtyType = e$a, t.__key = r;
}
function O_k(t, e, n) {
  let i = t;
  for (; i !== null;) {
    if (n.has(i)) return;
    const r = e.get(i);
    if (r === void 0) break;
    n.set(i, !1), i = r.__parent;
  }
}
function mqt(t) {
  const e = t.getParent();
  if (e !== null) {
    const n = t.getWritable(),
      i = e.getWritable(),
      r = t.getPreviousSibling(),
      s = t.getNextSibling();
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
function uQr(t) {
  Pem();
  const e = t.getLatest(),
    n = e.__parent,
    i = Sot(),
    r = h$(),
    s = i._nodeMap,
    o = r._dirtyElements;
  n !== null && O_k(n, s, o);
  const a = e.__key;
  r._dirtyType = e$a, Kc(t) ? o.set(a, !0) : r._dirtyLeaves.add(a);
}
function F_k(t) {
  const e = t.getPreviousSibling(),
    n = t.getNextSibling();
  e !== null && uQr(e), n !== null && uQr(n);
}
function Nae(t) {
  dpe();
  const e = h$(),
    n = e._compositionKey;
  if (t !== n) {
    if (e._compositionKey = t, n !== null) {
      const i = wP(n);
      i !== null && i.getWritable();
    }
    if (t !== null) {
      const i = wP(t);
      i !== null && i.getWritable();
    }
  }
}
function bCt() {
  return HEn() ? null : h$()._compositionKey;
}
function wP(t, e) {
  const i = (e || Sot())._nodeMap.get(t);
  return i === void 0 ? null : i;
}
function Hem(t, e) {
  const n = h$(),
    i = t[`__lexicalKey_${n._key}`];
  return i !== void 0 ? wP(i, e) : null;
}
function uqe(t, e) {
  let n = t;
  for (; n != null;) {
    const i = Hem(n, e);
    if (i !== null) return i;
    n = pQr(n);
  }
  return null;
}
function Wem(t) {
  const e = t._decorators,
    n = Object.assign({}, e);
  return t._pendingDecorators = n, n;
}
function Gem(t) {
  return t.read(() => fg().getTextContent());
}
function B_k(t, e) {
  nCe(t, () => {
    const n = Sot();
    if (n.isEmpty()) return;
    if (e === "root") {
      fg().markDirty();
      return;
    }
    const i = n._nodeMap;
    for (const [, r] of i) r.markDirty();
  }, t._pendingEditorState === null ? {
    tag: "history-merge"
  } : void 0);
}
function fg() {
  return qem(Sot());
}
function qem(t) {
  return t._nodeMap.get("root");
}
function rbe(t) {
  dpe();
  const e = Sot();
  t !== null && (t.dirty = !0, t._cachedNodes = null), e._selection = t;
}
function U_k() {
  dpe();
  const t = h$();
  lem(t);
}
function WEn(t) {
  const e = h$(),
    n = j_k(t, e);
  if (n === null) {
    const i = e.getRootElement();
    return t === i ? wP("root") : null;
  }
  return wP(n);
}
function zem(t, e) {
  return e ? t.getTextContentSize() : 0;
}
function j_k(t, e) {
  let n = t;
  for (; n != null;) {
    const i = n[`__lexicalKey_${e._key}`];
    if (i !== void 0) return i;
    n = pQr(n);
  }
  return null;
}
function Vem(t) {
  return /[\uD800-\uDBFF][\uDC00-\uDFFF]/g.test(t);
}
function gja(t) {
  const e = [];
  let n = t;
  for (; n !== null;) e.push(n), n = n._parentEditor;
  return e;
}
function Kem() {
  return Math.random().toString(36).replace(/[^a-z]+/g, "").substr(0, 5);
}
function Yem(t) {
  return t.nodeType === gqe ? t.nodeValue : null;
}
function vja(t, e, n) {
  const i = kot(e);
  if (i === null) return;
  const r = i.anchorNode;
  let {
    anchorOffset: s,
    focusOffset: o
  } = i;
  if (r !== null) {
    let a = Yem(r);
    const l = uqe(r);
    if (a !== null && Au(l)) {
      if (a === twi && n) {
        const c = n.length;
        a = n, s = c, o = c;
      }
      a !== null && _ja(l, a, s, o, t);
    }
  }
}
function _ja(t, e, n, i, r) {
  let s = t;
  if (s.isAttached() && (r || !s.isDirty())) {
    const o = s.isComposing();
    let a = e;
    (o || r) && e[e.length - 1] === twi && (a = e.slice(0, -1));
    const l = s.getTextContent();
    if (r || a !== l) {
      if (a === "") {
        if (Nae(null), !BEn && !UEn && !jEn) {
          const g = h$();
          setTimeout(() => {
            g.update(() => {
              s.isAttached() && s.remove();
            });
          }, 20);
        } else s.remove();
        return;
      }
      const c = s.getParent(),
        u = oQr(),
        d = s.getTextContentSize(),
        h = bCt(),
        p = s.getKey();
      if (s.isToken() || h !== null && p === h && !o || Pc(u) && (c !== null && !c.canInsertTextBefore() && u.anchor.offset === 0 || u.anchor.key === t.__key && u.anchor.offset === 0 && !s.canInsertTextBefore() || u.focus.key === t.__key && u.focus.offset === d && !s.canInsertTextAfter())) {
        s.markDirty();
        return;
      }
      const f = ku();
      if (!Pc(f) || n === null || i === null) {
        s.setTextContent(a);
        return;
      }
      if (f.setTextNodeRange(s, n, s, i), s.isSegmented()) {
        const g = s.getTextContent(),
          _ = tS(g);
        s.replace(_), s = _;
      }
      s.setTextContent(a);
    }
  }
}
function $_k(t) {
  const e = t.getPreviousSibling();
  return (Au(e) || Kc(e) && e.isInline()) && !e.canInsertTextAfter();
}
function H_k(t, e) {
  if (e.isSegmented()) return !0;
  if (!t.isCollapsed()) return !1;
  const n = t.anchor.offset,
    i = e.getParentOrThrow(),
    r = e.isToken();
  return n === 0 ? !e.canInsertTextBefore() || !i.canInsertTextBefore() || r || $_k(e) : n === e.getTextContentSize() ? !e.canInsertTextAfter() || !i.canInsertTextAfter() || r : !1;
}
function W_k(t, e, n, i) {
  return t === 9 && !e && !n && !i;
}
function G_k(t, e, n, i) {
  return t === 66 && !e && D0i(n, i);
}
function q_k(t, e, n, i) {
  return t === 73 && !e && D0i(n, i);
}
function z_k(t, e, n, i) {
  return t === 85 && !e && D0i(n, i);
}
function V_k(t, e) {
  return Qem(t) && !e;
}
function K_k(t, e) {
  return Qem(t) && e;
}
function Y_k(t, e) {
  return ibe && e && t === 79;
}
function X_k(t, e, n) {
  return N0i(t) && (ibe ? e : n);
}
function Q_k(t, e, n) {
  return L0i(t) && (ibe ? e : n);
}
function Z_k(t, e) {
  return ibe && e && N0i(t);
}
function J_k(t, e) {
  return ibe && e && L0i(t);
}
function ebk(t, e, n, i) {
  return ibe ? e || n ? !1 : N0i(t) || t === 72 && i : i || e || n ? !1 : N0i(t);
}
function tbk(t, e, n, i, r) {
  return ibe ? n || i || r ? !1 : L0i(t) || t === 68 && e : e || i || r ? !1 : L0i(t);
}
function nbk(t, e, n, i) {
  return t === 90 && !e && D0i(n, i);
}
function ibk(t, e, n, i) {
  return ibe ? t === 90 && n && e : t === 89 && i || t === 90 && i && e;
}
function rbk(t, e, n, i) {
  return e ? !1 : t === 67 ? ibe ? n : i : !1;
}
function Xem(t, e, n, i) {
  return e ? !1 : t === 88 ? ibe ? n : i : !1;
}
function bja(t) {
  return t === 37;
}
function yja(t) {
  return t === 39;
}
function Sja(t) {
  return t === 38;
}
function kja(t) {
  return t === 40;
}
function sbk(t, e, n, i) {
  return bja(t) && !e && !i && !n;
}
function obk(t, e, n, i, r) {
  return bja(t) && !i && !n && (e || r);
}
function abk(t, e, n, i) {
  return yja(t) && !e && !i && !n;
}
function lbk(t, e, n, i, r) {
  return yja(t) && !i && !n && (e || r);
}
function cbk(t, e, n) {
  return Sja(t) && !e && !n;
}
function ubk(t, e, n) {
  return kja(t) && !e && !n;
}
function dbk(t, e, n, i) {
  return t || e || n || i;
}
function hbk(t) {
  return t === 32;
}
function D0i(t, e) {
  return ibe ? t : e;
}
function Qem(t) {
  return t === 13;
}
function N0i(t) {
  return t === 8;
}
function pbk(t) {
  return t === 27;
}
function L0i(t) {
  return t === 46;
}
function mbk(t, e, n) {
  return t === 65 && D0i(e, n);
}
function O0i(t, e) {
  const n = t[e];
  if (typeof n == "string") {
    const i = n.split(" ");
    return t[e] = i, i;
  }
  return n;
}
function wja(t, e, n, i, r) {
  if (n.size === 0) return;
  const s = i.__type,
    o = i.__key,
    a = e.get(s);
  a === void 0 && Tf(!1, "Type %s not in registeredNodes", s);
  const l = a.klass;
  let c = t.get(l);
  c === void 0 && (c = new Map(), t.set(l, c));
  const u = c.get(o),
    d = u === "destroyed" && r === "created";
  (u === void 0 || d) && c.set(o, d ? "updated" : r);
}
function Zem(t, e, n) {
  const i = t.getParent();
  let r = n,
    s = t;
  return i !== null && (e && n === 0 ? (r = s.getIndexWithinParent(), s = i) : !e && n === s.getChildrenSize() && (r = s.getIndexWithinParent() + 1, s = i)), s.getChildAtIndex(e ? r - 1 : r);
}
function F0i(t, e) {
  const n = t.offset;
  if (t.type === "element") {
    const i = t.getNode();
    return Zem(i, e, n);
  } else {
    const i = t.getNode();
    if (e && n === 0 || !e && n === i.getTextContentSize()) {
      const r = e ? i.getPreviousSibling() : i.getNextSibling();
      return r === null ? Zem(i.getParentOrThrow(), e, i.getIndexWithinParent() + (e ? 0 : 1)) : r;
    }
  }
  return null;
}
function Jem(t) {
  const e = B0i(t).event,
    n = e && e.inputType;
  return n === "insertFromPaste" || n === "insertFromPasteAsQuotation";
}
function Pu(t, e, n) {
  return Oem(t, e, n);
}
function dQr(t) {
  return !Lae(t) && !t.isLastChild() && !t.isInline();
}
function hQr(t, e) {
  const n = t._keyToDOMMap.get(e);
  return n === void 0 && Tf(!1, "Reconciliation: could not find DOM element for node key %s", e), n;
}
function pQr(t) {
  const e = t.assignedSlot || t.parentElement;
  return e !== null && e.nodeType === 11 ? e.host : e;
}
function fbk(t, e, n) {
  const i = bE(),
    r = i.defaultView;
  if (r === null) return;
  let {
      top: s,
      bottom: o
    } = e,
    a = 0,
    l = 0,
    c = n;
  for (; c !== null;) {
    const u = c === i.body;
    if (u) a = 0, l = B0i(t).innerHeight;else {
      const h = c.getBoundingClientRect();
      a = h.top, l = h.bottom;
    }
    let d = 0;
    if (s < a ? d = -(a - s) : o > l && (d = o - l), d !== 0) if (u) r.scrollBy(0, d);else {
      const h = c.scrollTop;
      c.scrollTop += d;
      const p = c.scrollTop - h;
      s -= p, o -= p;
    }
    if (u) break;
    c = pQr(c);
  }
}
function gbk(t) {
  dpe(), h$()._updateTags.add(t);
}
function vbk(t, e = 0) {
  e !== 0 && Tf(!1, "TODO");
  const n = ku();
  if (!Pc(n) || !Kc(t)) return n;
  const {
      anchor: i,
      focus: r
    } = n,
    s = i.getNode(),
    o = r.getNode();
  return Cja(s, t) && i.set(t.__key, 0, "element"), Cja(o, t) && r.set(t.__key, 0, "element"), n;
}
function Cja(t, e) {
  let n = t.getParent();
  for (; n !== null;) {
    if (n.is(e)) return !0;
    n = n.getParent();
  }
  return !1;
}
function _bk(t) {
  return t.ownerDocument.defaultView ?? null;
}
function B0i(t) {
  const e = t._window,
    n = t.getRootElement();
  if (e !== null) {
    if (n !== null) {
      const i = n.ownerDocument;
      if (e.document !== i) {
        const r = i.defaultView;
        if (r !== null) return r;
      }
    }
    return e;
  }
  if (n !== null) {
    const i = n.ownerDocument.defaultView;
    if (i !== null) return i;
  }
  Tf(!1, "window object not found");
}
function bbk(t) {
  let e = t.getParentOrThrow();
  for (; e !== null;) {
    if (hpe(e)) return e;
    e = e.getParentOrThrow();
  }
  return e;
}
function hpe(t) {
  return Lae(t) || Kc(t) && t.isShadowRoot();
}
function ybk(t) {
  const e = t.constructor.clone(t);
  return $em(e, null), e;
}
function nPe(t) {
  const e = h$(),
    n = t.constructor.getType(),
    i = e._nodes.get(n);
  i === void 0 && Tf(!1, '$initializeNode failed. Ensure node has been registered to the editor. You can do this by passing the node class via the "nodes" array in the editor config.');
  const r = i.replace;
  if (r !== null) {
    const s = r(t);
    return s instanceof t.constructor || Tf(!1, "$initializeNode failed. Ensure replacement node is a subclass of the original node."), s;
  }
  return t;
}
function Tja(t, e) {
  const n = t.getParent();
  Lae(n) && !Kc(e) && !CM(e) && Tf(!1, "Only element or decorator nodes can be inserted in to the root node");
}
function Sbk(t) {
  const e = t.theme,
    n = Ut.document.createElement("div");
  n.contentEditable = "false", n.setAttribute("data-lexical-cursor", "true");
  let i = e.blockCursor;
  if (i !== void 0) {
    if (typeof i == "string") {
      const r = i.split(" ");
      i = e.blockCursor = r;
    }
    i !== void 0 && n.classList.add(...i);
  }
  return n;
}
function Eja(t) {
  return (CM(t) || Kc(t) && !t.canBeEmpty()) && !t.isInline();
}
function Ija(t, e, n) {
  n.style.removeProperty("caret-color"), e._blockCursorElement = null;
  const i = t.parentElement;
  i !== null && i.removeChild(t);
}
function kbk(t, e, n) {
  let i = t._blockCursorElement;
  if (Pc(n) && n.isCollapsed() && n.anchor.type === "element" && e.contains(document.activeElement)) {
    const r = n.anchor,
      s = r.getNode(),
      o = r.offset,
      a = s.getChildrenSize();
    let l = !1,
      c = null;
    if (o === a) {
      const u = s.getChildAtIndex(o - 1);
      Eja(u) && (l = !0);
    } else {
      const u = s.getChildAtIndex(o);
      if (Eja(u)) {
        const d = u.getPreviousSibling();
        (d === null || Eja(d)) && (l = !0, c = t.getElementByKey(u.__key));
      }
    }
    if (l) {
      const u = t.getElementByKey(s.__key);
      i === null && (t._blockCursorElement = i = Sbk(t._config)), e.style.caretColor = "transparent", c === null ? u.appendChild(i) : u.insertBefore(i, c);
      return;
    }
  }
  i !== null && Ija(i, t, e);
}
function xja(t) {
  return lqe ? (t || window).getSelection() : null;
}
function kot(t) {
  const e = t._window,
    n = t.getRootElement();
  return xja(e === null && n === null ? null : B0i(t));
}
function etm(t, e) {
  let n = t.getChildAtIndex(e);
  n == null && (n = t), Tf(!hpe(t), "Can not call $splitNode() on root element");
  const i = o => {
      const a = o.getParentOrThrow(),
        l = hpe(a),
        c = o === n && !l ? o : ybk(o);
      if (l) return o.insertAfter(c), [o, c, c];
      {
        const [u, d, h] = i(a),
          p = o.getNextSiblings();
        return h.append(c, ...p), [u, d, c];
      }
    },
    [r, s] = i(n);
  return [r, s];
}
function ttm(t, e) {
  let n = t;
  for (; n !== fg() && n != null;) {
    if (e(n)) return n;
    n = n.getParent();
  }
  return null;
}
function wbk(t) {
  const e = [],
    n = [t];
  for (; n.length > 0;) {
    const i = n.pop();
    Tf(i !== void 0, "Stack.length > 0; can't be undefined"), Kc(i) && n.unshift(...i.getChildren()), i !== t && e.push(i);
  }
  return e;
}
function Ud(t) {
  return {};
}
function Aja(t, e) {
  return e & NQr ? "code" : e & FQr ? "mark" : e & LQr ? "sub" : e & OQr ? "sup" : null;
}
function Rja(t, e) {
  return e & MQr ? "strong" : e & DQr ? "em" : "span";
}
function ntm(t, e, n, i, r) {
  const s = i.classList;
  let o = O0i(r, "base");
  o !== void 0 && s.add(...o), o = O0i(r, "underlineStrikethrough");
  let a = !1;
  const l = e & J0i && e & Z0i,
    c = n & J0i && n & Z0i;
  o !== void 0 && (c ? (a = !0, l || s.add(...o)) : l && s.remove(...o));
  for (const u in DCt) {
    const h = DCt[u];
    if (o = O0i(r, u), o !== void 0) if (n & h) {
      if (a && (u === "underline" || u === "strikethrough")) {
        e & h && s.remove(...o);
        continue;
      }
      ((e & h) === 0 || l && u === "underline" || u === "strikethrough") && s.add(...o);
    } else e & h && s.remove(...o);
  }
}
function Cbk(t, e) {
  const n = t.length,
    i = e.length;
  let r = 0,
    s = 0;
  for (; r < n && r < i && t[r] === e[r];) r++;
  for (; s + r < n && s + r < i && t[n - s - 1] === e[i - s - 1];) s++;
  return [r, n - r - s, e.slice(r, i - s)];
}
function itm(t, e, n) {
  const i = e.firstChild,
    r = n.isComposing(),
    o = t + (r ? twi : "");
  if (i == null) e.textContent = o;else {
    const a = i.nodeValue;
    if (a !== o) if (r || vCt) {
      const [l, c, u] = Cbk(a, o);
      c !== 0 && i.deleteData(l, c), i.insertData(l, u);
    } else i.nodeValue = o;
  }
}
function rtm(t, e, n, i, r, s) {
  itm(r, t, e);
  const a = s.theme.text;
  a !== void 0 && ntm(n, 0, i, t, a);
}
function mQr(t, e) {
  const n = Ut.document.createElement(e);
  return n.appendChild(t), n;
}
function Tbk(t) {
  const e = t,
    n = e.style.fontWeight === "700",
    i = e.style.textDecoration === "line-through",
    r = e.style.fontStyle === "italic",
    s = e.style.textDecoration === "underline",
    o = e.style.verticalAlign;
  return {
    forChild: a => (Au(a) && (n && a.toggleFormat("bold"), i && a.toggleFormat("strikethrough"), r && a.toggleFormat("italic"), s && a.toggleFormat("underline"), o === "sub" && a.toggleFormat("subscript"), o === "super" && a.toggleFormat("superscript")), a),
    node: null
  };
}
function Ebk(t) {
  const n = t.style.fontWeight === "normal";
  return {
    forChild: i => (Au(i) && !n && i.toggleFormat("bold"), i),
    node: null
  };
}
function Ibk(t) {
  return t.nodeName === "PRE" || t.nodeType === QEn && t.style.whiteSpace.startsWith("pre");
}
function xbk(t) {
  let e,
    n = t.parentNode;
  const i = [t];
  for (; n !== null && (e = o$a.get(n)) === void 0 && !Ibk(n);) i.push(n), n = n.parentNode;
  const r = e === void 0 ? n : e;
  for (let s = 0; s < i.length; s++) o$a.set(i[s], r);
  return r;
}
function Abk(t) {
  const e = t,
    n = t.parentElement;
  Tf(n !== null, "Expected parentElement of Text not to be null");
  let i = e.textContent || "";
  if (xbk(e) !== null) {
    const r = i.split(/(\r?\n|\t)/),
      s = [],
      o = r.length;
    for (let a = 0; a < o; a++) {
      const l = r[a];
      l === `
` || l === `\r
` ? s.push(iCe()) : l === "	" ? s.push(ppe()) : l !== "" && s.push(tS(l));
    }
    return {
      node: s
    };
  }
  if (i = i.replace(/\r?\n|\t/gm, " ").replace("\r", "").replace(/\s+/g, " "), i === "") return {
    node: null
  };
  if (i[0] === " ") {
    let r = e,
      s = !0;
    for (; r !== null && (r = stm(r, !1)) !== null;) {
      const o = r.textContent || "";
      if (o.length > 0) {
        o.match(/(?:\s|\r?\n|\t)$/) && (i = i.slice(1)), s = !1;
        break;
      }
    }
    s && (i = i.slice(1));
  }
  if (i[i.length - 1] === " ") {
    let r = e,
      s = !0;
    for (; r !== null && (r = stm(r, !0)) !== null;) if ((r.textContent || "").replace(/^[\s|\r?\n|\t]+/, "").length > 0) {
      s = !1;
      break;
    }
    s && (i = i.slice(0, i.length - 1));
  }
  return i === "" ? {
    node: null
  } : {
    node: tS(i)
  };
}
function stm(t, e) {
  let n = t;
  for (;;) {
    let i;
    for (; (i = e ? n.nextSibling : n.previousSibling) === null;) {
      const s = n.parentElement;
      if (s === null) return null;
      n = s;
    }
    if (n = i, n.nodeType === QEn) {
      const s = n.style.display;
      if (s === "" && n.nodeName.match(knm) === null || s !== "" && !s.startsWith("inline")) return null;
    }
    let r = n;
    for (; (r = e ? n.firstChild : n.lastChild) !== null;) n = r;
    if (n.nodeType === gqe) return n;
    if (n.nodeName === "BR") return null;
  }
}
function yCt(t) {
  const e = wnm[t.nodeName.toLowerCase()];
  return e === void 0 ? {
    node: null
  } : {
    forChild: n => (Au(n) && !n.hasFormat(e) && n.toggleFormat(e), n),
    node: null
  };
}
function tS(t = "") {
  return nPe(new _qe(t));
}
function Au(t) {
  return t instanceof _qe;
}
function ppe() {
  return nPe(new nwi());
}
function wot(t) {
  return t instanceof nwi;
}
function Kc(t) {
  return t instanceof sPe;
}
function otm(t, e, n) {
  let i = t.getNode();
  for (; i;) {
    const r = i.__key;
    if (e.has(r) && !n.has(r)) return !0;
    i = i.getParent();
  }
  return !1;
}
function Rbk(t) {
  return {
    node: iCe()
  };
}
function iCe() {
  return nPe(new iwi());
}
function iU(t) {
  return t instanceof iwi;
}
function fqt(t) {
  return t instanceof Cnm;
}
function iPe(t) {
  return t instanceof Tnm;
}
function U0i(t) {
  return t instanceof Enm;
}
function CM(t) {
  return t instanceof qQr;
}
function Pbk() {
  return new zQr();
}
function Lae(t) {
  return t instanceof zQr;
}
function Mbk(t) {
  const e = TM();
  if (t.style) {
    e.setFormat(t.style.textAlign);
    const n = parseInt(t.style.textIndent, 10) / 20;
    n > 0 && e.setIndent(n);
  }
  return {
    node: e
  };
}
function TM() {
  return nPe(new Pot());
}
function SCt(t) {
  return t instanceof Pot;
}