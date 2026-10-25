function Y7v(e, t) {
  if (eGt = e.timeStamp, RZs = e.keyCode, t.isComposing()) return;
  const {
    keyCode: n,
    shiftKey: i,
    ctrlKey: r,
    metaKey: s,
    altKey: o
  } = e;
  if (kl(t, g8e, e)) return;
  const a = () => {
    e.stopPropagation(), e.preventDefault();
  };
  if (n === 90 && !r && !s && !i) e.stopPropagation();else if (n === 13 && (r || s)) kl(t, _8e, e) && a();else if (n === 8 && (r || s) && !i) e.stopPropagation(), kl(t, fWi, e) && e.preventDefault();else if (Di && n === 67 && r) kl(t, c4u, e) && a();else if (n === 67 && r) kl(t, i4u, e) && a();else if (n === 87 && (r || s)) kl(t, N4u, e) && a();else if (n === 190 && (r || s)) kl(t, KZs, e) && a();else if (n === 191 && (r || s) && !i) kl(t, O4u, e) && a();else if (n === 191 && (r || s) && i) kl(t, F4u, e) && a();else if (n === 16) kl(t, K4u, e) && a();else if (n === 75 && (r || s) && i) kl(t, y4u, e) && a();else if (n === 68 && (r || s) && i) kl(t, S4u, e) && a();else if (n === 83 && (r || s) && i) kl(t, k4u, e) && a();else if (n === 83 && (r || s)) kl(t, w4u, e) && a();else if (n === 75 && (r || s)) kl(t, r4u, e) && a();else if (n === 89 && (r || s)) kl(t, s4u, e) && a();else if (n === 68 && (r || s)) kl(t, o4u, e) && a();else if (n === 69 && (r || s)) kl(t, a4u, e) && a();else if (n === 72 && (r || s)) kl(t, l4u, e) && a();else if (n === 49 && (r || s)) kl(t, u4u, e) && a();else if (n === 50 && (r || s)) kl(t, d4u, e) && a();else if (n === 51 && (r || s)) kl(t, h4u, e) && a();else if (n === 52 && (r || s)) kl(t, p4u, e) && a();else if (n === 53 && (r || s)) kl(t, m4u, e) && a();else if (n === 54 && (r || s)) kl(t, g4u, e) && a();else if (n === 55 && (r || s)) kl(t, f4u, e) && a();else if (n === 56 && (r || s)) kl(t, v4u, e) && a();else if (n === 57 && (r || s)) kl(t, _4u, e) && a();else if (n === 48 && (r || s)) kl(t, b4u, e) && a();else if (n === 74 && (r || s)) kl(t, C4u, e) && a();else if (n === 76 && (r || s)) kl(t, x4u, e) && a();else if (n === 89 && (r && i || s)) kl(t, T4u, e) && a();else if (n === 85 && (r || s)) kl(t, E4u, e) && a();else if (n === 84 && (r || s)) kl(t, A4u, e) && a();else if (n === 80 && (r || s)) kl(t, R4u, e) && a();else if (n === 66 && (r || s)) kl(t, M4u, e) && a();else if (n === 65 && (r || s)) kl(t, D4u, e) && a();else if (n === 73 && (r || s)) kl(t, I4u, e) && a();else if (n === 78 && (r || s)) kl(t, VZs, e) && a();else if (n === 82 && (r || s)) kl(t, qZs, e) && a();else if (n === 77 && (r || s)) kl(t, P4u, e) && a();else if (n === 86 && (r || s)) kl(t, zZs, e) && a();else if (n === 71 && (r || s)) kl(t, L4u, e) && a();else if (n === 219 && (r || s)) kl(t, B4u, e) && a();else if (n === 221 && (r || s)) kl(t, U4u, e) && a();else if (bZs(n) && o) e.stopPropagation(), kl(t, GZs, e);else if (yZs(n) && o) e.stopPropagation(), kl(t, jZs, e);else if (lHv(n, r, o, s)) e.stopPropagation(), kl(t, ZLn, e);else if (uHv(n, r, i, o, s)) e.stopPropagation(), kl(t, $Zs, e);else if (aHv(n, r, o, s)) e.stopPropagation(), kl(t, QLn, e);else if (cHv(n, r, i, o, s)) e.stopPropagation(), kl(t, HZs, e);else if (dHv(n, r, s)) e.stopPropagation(), kl(t, f8e, e);else if (yZs(n) && (r || s)) e.stopPropagation(), kl(t, J6u, e);else if (bZs(n) && (r || s)) e.stopPropagation(), kl(t, e4u, e);else if (vZs(n) && (r || s)) e.stopPropagation(), kl(t, t4u, e);else if (_Zs(n) && (r || s)) e.stopPropagation(), kl(t, n4u, e);else if (hHv(n, r, s)) e.stopPropagation(), kl(t, v8e, e);else if (X$v(n, i)) e.stopPropagation(), nGt = !0, kl(t, pLe, e);else if (mHv(n)) e.stopPropagation(), kl(t, WZs, e);else if (Z$v(n, r)) a(), nGt = !0, kl(t, h8e, !0);else if (Y$v(n, i)) e.stopPropagation(), nGt = !1, kl(t, pLe, e);else if (nHv(n, o, s, r)) BLn(n) ? (e.stopPropagation(), kl(t, sGt, e)) : (a(), kl(t, ube, !0));else if (gHv(n)) e.stopPropagation(), kl(t, Q1e, e);else if (iHv(n, r, i, o, s)) ULn(n) ? (e.stopPropagation(), kl(t, JLn, e)) : (a(), kl(t, ube, !1));else if (Q$v(n, o, r)) a(), kl(t, p8e, !0);else if (J$v(n, o, r)) a(), kl(t, p8e, !1);else if (eHv(n, s)) e.preventDefault(), kl(t, zet, !0);else if (tHv(n, s)) a(), kl(t, zet, !1);else if (q$v(n, o, s, r)) a(), kl(t, m8e, "bold");else if (K$v(n, o, s, r)) a(), kl(t, m8e, "underline");else if (z$v(n, o, s, r)) a(), kl(t, m8e, "italic");else if (V$v(n, o, r, s)) kl(t, b8e, e);else if (rHv(n, i, s, r)) a(), kl(t, Ket, void 0);else if (sHv(n, i, s, r)) a(), kl(t, Yet, void 0);else if (n === 49 && o) kl(t, G4u, e) && a();else if (n === 50 && o) kl(t, j4u, e) && a();else if (n === 51 && o) kl(t, V4u, e) && a();else if (n === 52 && o) kl(t, q4u, e) && a();else if (n === 53 && o) kl(t, z4u, e) && a();else if (n === 18 && o) kl(t, $4u, e) && a();else if (Di ? n === 91 && s : n === 17 && r) kl(t, H4u, e) && a();else if (O6u(n, i, s, r)) kl(t, fwt, e) && e.stopPropagation();else {
    const c = t._editorState._selection;
    mte(c) && (oHv(n, i, s, r) ? (a(), kl(t, gwt, e)) : O6u(n, i, s, r) ? (a(), kl(t, fwt, e)) : fHv(n, s, r) && (a(), t.update(() => {
      const l = Qp();
      l.select(0, l.getChildrenSize());
    })));
  }
  pHv(r, i, o, s) && kl(t, Q4u, e);
}
function W9u(e) {
  let t = e.__lexicalEventHandles;
  return t === void 0 && (t = [], e.__lexicalEventHandles = t), t;
}
function G9u(e) {
  const t = ua(),
    n = EZs(t);
  if (n === null) return;
  const i = T6u(n.anchorNode);
  if (i === null) return;
  lWi && (lWi = !1, dhe(i, () => {
    const l = XHi(),
      u = n.anchorNode;
    if (u === null) return;
    const h = u.nodeType;
    if (h !== aGt && h !== mLe) return;
    const p = lZs(l, n, i);
    yoe(p);
  }));
  const r = mZs(i),
    s = r[r.length - 1],
    o = s._key,
    a = hwt.get(o),
    c = a || s;
  c !== i && $9u(n, c, !1), $9u(n, i, !0), i !== s ? hwt.set(o, i) : a && hwt.delete(o);
}
function j9u(e) {
  e._lexicalHandled = !0;
}
function V9u(e) {
  return e._lexicalHandled === !0;
}
function X7v(e, t) {
  const n = e.ownerDocument;
  aWi.set(e, n);
  const i = tGt.get(n) ?? 0;
  i === 0 && n.addEventListener("selectionchange", G9u), tGt.set(n, i + 1), e.__lexicalEditor = t;
  const r = W9u(e);
  for (let s = 0; s < oWi.length; s++) {
    const [o, a] = oWi[s],
      c = typeof a == "function" ? l => {
        V9u(l) || (j9u(l), t.isEditable() && a(l, t));
      } : l => {
        if (!V9u(l) && (j9u(l), t.isEditable())) switch (o) {
          case "cut":
            return kl(t, fwt, l);
          case "copy":
            return kl(t, gwt, l);
          case "paste":
            return kl(t, qet, l);
          case "dragstart":
            return kl(t, vWi, l);
          case "dragover":
            return kl(t, _Wi, l);
          case "dragend":
            return kl(t, Z4u, l);
          case "focus":
            return kl(t, tNn, l);
          case "blur":
            return kl(t, yWi, l);
          case "drop":
            return kl(t, oGt, l);
        }
      };
    e.addEventListener(o, c), r.push(() => {
      e.removeEventListener(o, c);
    });
  }
}
function Z7v(e) {
  const t = aWi.get(e) ?? e.ownerDocument;
  aWi.delete(e);
  const n = tGt.get(t);
  if (n !== void 0) {
    const s = n - 1;
    s <= 0 ? (t.removeEventListener("selectionchange", G9u), tGt.delete(t)) : tGt.set(t, s);
  }
  const i = e.__lexicalEditor;
  i != null && (Q7v(i), e.__lexicalEditor = null);
  const r = W9u(e);
  for (let s = 0; s < r.length; s++) r[s]();
  e.__lexicalEventHandles = [];
}
function Q7v(e) {
  if (e._parentEditor !== null) {
    const t = mZs(e),
      i = t[t.length - 1]._key;
    hwt.get(i) === e && hwt.delete(i);
  } else hwt.delete(e._key);
}
function J7v() {
  cWi = !0;
}
function e$v(e, t, n, i, r) {
  DZs = [e, t, n, i, r];
}
function t$v(e, t) {
  const n = e._decorators;
  let r = e._pendingDecorators || n;
  const s = t._nodeMap;
  let o;
  for (o in r) s.has(o) || (r === n && (r = A6u(e)), delete r[o]);
}
function q9u(e, t, n, i, r, s) {
  let o = e.getFirstChild();
  for (; o !== null;) {
    const a = o.__key;
    o.__parent === t && (Yc(o) && q9u(o, a, n, i, r, s), n.has(a) || s.delete(a), r.push(a)), o = o.getNextSibling();
  }
}
function n$v(e, t, n, i) {
  const r = e._nodeMap,
    s = t._nodeMap,
    o = [];
  for (const [a] of i) {
    const c = s.get(a);
    c !== void 0 && (c.isAttached() || (Yc(c) && q9u(c, a, r, s, o, i), r.has(a) || i.delete(a), o.push(a)));
  }
  for (const a of o) s.delete(a);
  for (const a of n) {
    const c = s.get(a);
    c !== void 0 && !c.isAttached() && (r.has(a) || n.delete(a), s.delete(a));
  }
}
function i$v() {
  return uWi;
}
function r$v(e) {
  dWi = e.timeStamp;
}
function s$v(e) {
  dWi === 0 && WLn(e).addEventListener("textInput", r$v, !0);
}
function QXs(e, t, n) {
  return t.__lexicalLineBreak === e || e[`__lexicalKey_${n._key}`] !== void 0;
}
function o$v(e) {
  return e.getEditorState().read(() => {
    const t = dl();
    return t !== null ? t.clone() : null;
  });
}
function a$v(e, t, n) {
  const i = u8e(n);
  let r = null,
    s = null;
  i !== null && i.anchorNode === e && (r = i.anchorOffset, s = i.focusOffset);
  const o = e.nodeValue;
  o !== null && fZs(t, o, r, s, !1);
}
function c$v(e, t, n) {
  if (kc(e)) {
    const i = e.anchor.getNode();
    if (i.is(n) && e.format !== i.getFormat()) return !1;
  }
  return t.nodeType === mLe && n.isAttached();
}
function z9u(e, t, n) {
  uWi = !0;
  const i = performance.now() - dWi > K6u;
  try {
    dhe(e, () => {
      const r = dl() || o$v(e),
        s = new Map(),
        o = e.getRootElement(),
        a = e._editorState,
        c = e._blockCursorElement;
      let l = !1,
        u = "";
      for (let p = 0; p < t.length; p++) {
        const g = t[p],
          f = g.type,
          v = g.target;
        let b = lLe(v, a);
        if (!(b === null && v !== o || Px(b))) {
          if (f === "characterData") i && _l(b) && c$v(r, v, b) && a$v(v, b, e);else if (f === "childList") {
            l = !0;
            const y = g.addedNodes;
            for (let x = 0; x < y.length; x++) {
              const A = y[x],
                M = x6u(A),
                D = A.parentNode;
              if (D != null && A !== c && M === null && (A.nodeName !== "BR" || !QXs(A, D, e))) {
                if (Bet) {
                  const L = A.innerText || A.nodeValue;
                  L && (u += L);
                }
                D.removeChild(A);
              }
            }
            const w = g.removedNodes,
              E = w.length;
            if (E > 0) {
              let x = 0;
              for (let A = 0; A < E; A++) {
                const M = w[A];
                (M.nodeName === "BR" && QXs(M, v, e) || c === M) && (v.appendChild(M), x++);
              }
              E !== x && (v === o && (b = M6u(a)), s.set(v, b));
            }
          }
        }
      }
      if (s.size > 0) for (const [p, g] of s) if (Yc(g)) {
        const f = g.getChildrenKeys();
        let v = p.firstChild;
        for (let b = 0; b < f.length; b++) {
          const y = f[b],
            w = e.getElementByKey(y);
          w !== null && (v == null ? (p.appendChild(w), v = w) : v !== w && p.replaceChild(w, v), v = v.nextSibling);
        }
      } else _l(g) && g.markDirty();
      const h = n.takeRecords();
      if (h.length > 0) {
        for (let p = 0; p < h.length; p++) {
          const g = h[p],
            f = g.addedNodes,
            v = g.target;
          for (let b = 0; b < f.length; b++) {
            const y = f[b],
              w = y.parentNode;
            w != null && y.nodeName === "BR" && !QXs(y, v, e) && w.removeChild(y);
          }
        }
        n.takeRecords();
      }
      r !== null && (l && (r.dirty = !0, yoe(r)), Bet && U6u(e) && r.insertRawText(u));
    });
  } finally {
    uWi = !1;
  }
}
function K9u(e) {
  const t = e._observer;
  if (t !== null) {
    const n = t.takeRecords();
    z9u(e, n, t);
  }
}
function Y9u(e) {
  s$v(e), e._observer = new MutationObserver((t, n) => {
    z9u(e, t, n);
  });
}
function JXs(e, t, n) {
  gte();
  const i = e.__key,
    r = e.getParent();
  if (r === null) return;
  const s = bHv(e);
  let o = !1;
  if (kc(s) && t) {
    const a = s.anchor,
      c = s.focus;
    a.key === i && (QHi(a, e, r, e.getPreviousSibling(), e.getNextSibling()), o = !0), c.key === i && (QHi(c, e, r, e.getPreviousSibling(), e.getNextSibling()), o = !0);
  }
  if (kc(s) && t && !o) {
    const a = e.getIndexWithinParent();
    lwt(e), ZHi(s, r, a, -1);
  } else lwt(e);
  !n && !fte(r) && !r.canBeEmpty() && r.isEmpty() && JXs(r, t), t && sZ(r) && r.isEmpty() && r.selectEnd();
}
function X9u(e, t) {
  const n = e.__mode,
    i = e.__format,
    r = e.__style,
    s = t.__mode,
    o = t.__format,
    a = t.__style;
  return (n === null || n === s) && (i === null || i === o) && (r === null || r === a);
}
function Z9u(e, t) {
  const n = e.mergeWithSibling(t),
    i = X5()._normalizedNodes;
  return i.add(e.__key), i.add(t.__key), n;
}
function Q9u(e) {
  let t = e;
  if (t.__text === "" && t.isSimpleText() && !t.isUnmergeable()) {
    t.remove();
    return;
  }
  let n;
  for (; (n = t.getPreviousSibling()) !== null && _l(n) && n.isSimpleText() && !n.isUnmergeable();) if (n.__text === "") n.remove();else if (X9u(n, t)) {
    t = Z9u(n, t);
    break;
  } else break;
  let i;
  for (; (i = t.getNextSibling()) !== null && _l(i) && i.isSimpleText() && !i.isUnmergeable();) if (i.__text === "") i.remove();else if (X9u(t, i)) {
    t = Z9u(t, i);
    break;
  } else break;
}
function eZs(e) {
  return J9u(e.anchor), J9u(e.focus), e;
}
function J9u(e) {
  for (; e.type === "element";) {
    const t = e.getNode(),
      n = e.offset;
    let i, r;
    if (n === t.getChildrenSize() ? (i = t.getChildAtIndex(n - 1), r = !0) : (i = t.getChildAtIndex(n), r = !1), _l(i)) {
      e.set(i.__key, r ? i.getTextContentSize() : 0, "text");
      break;
    } else if (!Yc(i)) break;
    e.set(i.__key, r ? i.getChildrenSize() : 0, "element");
  }
}
function qHi(e, t) {
  const n = pwt.get(e);
  if (t !== null) {
    const i = rZs(e);
    i.parentNode === t && t.removeChild(i);
  }
  if (jet.has(e) || _te._keyToDOMMap.delete(e), Yc(n)) {
    const i = KHi(n, pwt);
    tZs(i, 0, i.length - 1, null);
  }
  n !== void 0 && SZs(zLn, VLn, pWi, n, "destroyed");
}
function tZs(e, t, n, i) {
  let r = t;
  for (; r <= n; ++r) {
    const s = e[r];
    s !== void 0 && qHi(s, i);
  }
}
function owt(e, t) {
  e.setProperty("text-align", t);
}
function e6u(e, t) {
  const n = Get.theme.indent;
  if (typeof n == "string") {
    const r = e.classList.contains(n);
    t > 0 && !r ? e.classList.add(n) : t < 1 && r && e.classList.remove(n);
  }
  const i = getComputedStyle(e).getPropertyValue("--lexical-indent-base-value") || Y6u;
  e.style.setProperty("padding-inline-start", t === 0 ? "" : `calc(${t} * ${i})`);
}
function t6u(e, t) {
  const n = e.style;
  t === 0 ? owt(n, "") : t === RWi ? owt(n, "left") : t === MWi ? owt(n, "center") : t === DWi ? owt(n, "right") : t === PWi ? owt(n, "justify") : t === LWi ? owt(n, "start") : t === NWi && owt(n, "end");
}
function zHi(e, t, n) {
  const i = jet.get(e);
  i === void 0 && Sp(!1, "createNode: node does not exist in nodeMap");
  const r = i.createDOM(Get, _te);
  if (g$v(e, r, _te), _l(i) ? r.setAttribute("data-lexical-text", "true") : Px(i) && r.setAttribute("data-lexical-decorator", "true"), Yc(i)) {
    const s = i.__indent,
      o = i.__size;
    if (s !== 0 && e6u(r, s), o !== 0) {
      const c = o - 1,
        l = KHi(i, jet);
      l$v(l, c, i, r);
    }
    const a = i.__format;
    a !== 0 && t6u(r, a), i.isInline() || i6u(null, i, r), tWi(i) && (m8 += gLe, hLe += gLe);
  } else {
    const s = i.getTextContent();
    if (Px(i)) {
      const o = i.decorate(_te, Get);
      o !== null && s6u(e, o), r.contentEditable = "false";
    } else _l(i) && (i.isDirectionless() || (oZ += s));
    m8 += s, hLe += s;
  }
  if (t !== null) if (n != null) t.insertBefore(r, n);else {
    const s = t.__lexicalLineBreak;
    s != null ? t.insertBefore(r, s) : t.appendChild(r);
  }
  return SZs(zLn, VLn, pWi, i, "created"), r;
}
function l$v(e, t, n, i) {
  const r = oZ;
  oZ = "", nZs(e, n, 0, t, i, null), r6u(n, i), oZ = r;
}
function nZs(e, t, n, i, r, s) {
  const o = m8;
  m8 = "";
  let a = n;
  for (; a <= i; ++a) zHi(e[a], r, s);
  tWi(t) && (m8 += gLe), r.__lexicalTextContent = m8, m8 = o + m8;
}
function n6u(e, t) {
  const n = t.get(e);
  return oB(n) || Px(n) && n.isInline();
}
function i6u(e, t, n) {
  const i = e !== null && (e.__size === 0 || n6u(e.__last, pwt)),
    r = t.__size === 0 || n6u(t.__last, jet);
  if (i) {
    if (!r) {
      const s = n.__lexicalLineBreak;
      s != null && n.removeChild(s), n.__lexicalLineBreak = null;
    }
  } else if (r) {
    const s = rn.document.createElement("br");
    n.__lexicalLineBreak = s, n.appendChild(s);
  }
}
function r6u(e, t) {
  const n = t.__lexicalDirTextContent,
    i = t.__lexicalDir;
  if (n !== oZ || i !== qLn) {
    const r = oZ === "",
      s = r ? qLn : O$v(oZ);
    if (s !== i) {
      const o = t.classList,
        a = Get.theme;
      let c = i !== null ? a[i] : void 0,
        l = s !== null ? a[s] : void 0;
      if (c !== void 0) {
        if (typeof c == "string") {
          const u = c.split(" ");
          c = a[i] = u;
        }
        o.remove(...c);
      }
      if (s === null || r && s === "ltr") t.removeAttribute("dir");else {
        if (l !== void 0) {
          if (typeof l == "string") {
            const u = l.split(" ");
            l = a[s] = u;
          }
          l !== void 0 && o.add(...l);
        }
        t.dir = s;
      }
      if (!hWi) {
        const u = e.getWritable();
        u.__dir = s;
      }
    }
    qLn = s, t.__lexicalDirTextContent = oZ, t.__lexicalDir = s;
  }
}
function u$v(e, t, n) {
  const i = oZ;
  oZ = "", d$v(e, t, n), r6u(t, n), oZ = i;
}
function KHi(e, t) {
  const n = [];
  let i = e.__first;
  for (; i !== null;) {
    const r = t.get(i);
    r === void 0 && Sp(!1, "createChildrenArray: node does not exist in nodeMap"), n.push(i), i = r.__next;
  }
  return n;
}
function d$v(e, t, n) {
  const i = m8,
    r = e.__size,
    s = t.__size;
  if (m8 = "", r === 1 && s === 1) {
    const o = e.__first,
      a = t.__first;
    if (o === a) LLn(o, n);else {
      const c = rZs(o),
        l = zHi(a, null, null);
      n.replaceChild(l, c), qHi(o, null);
    }
  } else {
    const o = KHi(e, pwt),
      a = KHi(t, jet);
    if (r === 0) s !== 0 && nZs(a, t, 0, s - 1, n, null);else if (s === 0) {
      if (r !== 0) {
        const l = n.__lexicalLineBreak == null;
        tZs(o, 0, r - 1, l ? null : n), l && (n.textContent = "");
      }
    } else p$v(t, o, a, r, s, n);
  }
  tWi(t) && (m8 += gLe), n.__lexicalTextContent = m8, m8 = i + m8;
}
function LLn(e, t) {
  const n = pwt.get(e);
  let i = jet.get(e);
  (n === void 0 || i === void 0) && Sp(!1, "reconcileNode: prevNode or nextNode does not exist in nodeMap");
  const r = PZs || NZs.has(e) || LZs.has(e),
    s = nWi(_te, e);
  if (n === i && !r) {
    if (Yc(n)) {
      const o = s.__lexicalTextContent;
      o !== void 0 && (m8 += o, hLe += o);
      const a = s.__lexicalDirTextContent;
      a !== void 0 && (oZ += a);
    } else {
      const o = n.getTextContent();
      _l(n) && !n.isDirectionless() && (oZ += o), hLe += o, m8 += o;
    }
    return s;
  }
  if (n !== i && r && SZs(zLn, VLn, pWi, i, "updated"), i.updateDOM(n, s, Get)) {
    const o = zHi(e, null, null);
    return t === null && Sp(!1, "reconcileNode: parentDOM is null"), t.replaceChild(o, s), qHi(e, null), o;
  }
  if (Yc(n) && Yc(i)) {
    const o = i.__indent;
    o !== n.__indent && e6u(s, o);
    const a = i.__format;
    a !== n.__format && t6u(s, a), r && (u$v(n, i, s), !sZ(i) && !i.isInline() && i6u(n, i, s)), tWi(i) && (m8 += gLe, hLe += gLe);
  } else {
    const o = i.getTextContent();
    if (Px(i)) {
      const a = i.decorate(_te, Get);
      a !== null && s6u(e, a);
    } else _l(i) && !i.isDirectionless() && (oZ += o);
    m8 += o, hLe += o;
  }
  return !hWi && sZ(i) && i.__cachedText !== hLe && (i = i.getWritable(), i.__cachedText = hLe), s;
}
function s6u(e, t) {
  let n = _te._pendingDecorators;
  const i = _te._decorators;
  if (n === null) {
    if (i[e] === t) return;
    n = A6u(_te);
  }
  n[e] = t;
}
function h$v(e) {
  return e.firstChild;
}
function iZs(e) {
  let t = e.nextSibling;
  return t !== null && t === _te._blockCursorElement && (t = t.nextSibling), t;
}
function p$v(e, t, n, i, r, s) {
  const o = i - 1,
    a = r - 1;
  let c,
    l,
    u = h$v(s),
    h = 0,
    p = 0;
  for (; h <= o && p <= a;) {
    const v = t[h],
      b = n[p];
    if (v === b) u = iZs(LLn(b, s)), h++, p++;else {
      c === void 0 && (c = new Set(t)), l === void 0 && (l = new Set(n));
      const y = l.has(v),
        w = c.has(b);
      if (!y) u = iZs(rZs(v)), qHi(v, s), h++;else if (!w) zHi(b, s, u), p++;else {
        const E = nWi(_te, b);
        E === u ? u = iZs(LLn(b, s)) : (u != null ? s.insertBefore(E, u) : s.appendChild(E), LLn(b, s)), h++, p++;
      }
    }
  }
  const g = h > o,
    f = p > a;
  if (g && !f) {
    const v = n[a + 1],
      b = v === void 0 ? null : _te.getElementByKey(v);
    nZs(n, e, p, a, s, b);
  } else f && !g && tZs(t, h, o, s);
}
function m$v(e, t, n, i, r, s) {
  m8 = "", hLe = "", oZ = "", PZs = i === bwt, qLn = null, _te = n, Get = n._config, VLn = n._nodes, pWi = _te._listeners.mutation, LZs = r, NZs = s, pwt = e._nodeMap, jet = t._nodeMap, hWi = t._readOnly, OZs = new Map(n._keyToDOMMap);
  const o = new Map();
  return zLn = o, LLn("root", null), _te = void 0, VLn = void 0, LZs = void 0, NZs = void 0, pwt = void 0, jet = void 0, Get = void 0, OZs = void 0, zLn = void 0, o;
}
function g$v(e, t, n) {
  const i = n._keyToDOMMap;
  t["__lexicalKey_" + n._key] = e, i.set(e, t);
}
function rZs(e) {
  const t = OZs.get(e);
  return t === void 0 && Sp(!1, "Reconciliation: could not find DOM element for node key %s", e), t;
}
function cLe(e, t, n) {
  return new X6u(e, t, n);
}
function sZs(e, t) {
  let n = t.__key,
    i = e.offset,
    r = "element";
  if (_l(t)) {
    r = "text";
    const s = t.getTextContentSize();
    i > s && (i = s);
  } else if (!Yc(t)) {
    const s = t.getNextSibling();
    if (_l(s)) n = s.__key, i = 0, r = "text";else {
      const o = t.getParent();
      o && (n = o.__key, i = t.getIndexWithinParent() + 1);
    }
  }
  e.set(n, i, r);
}
function o6u(e, t) {
  if (Yc(t)) {
    const n = t.getLastDescendant();
    Yc(n) || _l(n) ? sZs(e, n) : sZs(e, t);
  } else sZs(e, t);
}
function a6u(e, t, n, i) {
  const r = e.getNode(),
    s = r.getChildAtIndex(e.offset),
    o = q_(),
    a = sZ(r) ? Lx().append(o) : o;
  o.setFormat(n), o.setStyle(i), s === null ? r.append(a) : s.insertBefore(a), e.is(t) && t.set(o.__key, 0, "text"), e.set(o.__key, 0, "text");
}
function Uet(e, t, n, i) {
  e.key = t, e.offset = n, e.type = i;
}
function kc(e) {
  return e instanceof rGt;
}
function awt(e) {
  return e instanceof BZs;
}
function mte(e) {
  return e instanceof FZs;
}
function c6u(e) {
  const t = e.offset;
  if (e.type === "text") return t;
  const n = e.getNode();
  return t === n.getChildrenSize() ? n.getTextContent().length : 0;
}
function YHi(e) {
  const t = e.anchor,
    n = e.focus;
  return t.type === "element" && n.type === "element" && t.key === n.key && t.offset === n.offset ? [0, 0] : [c6u(t), c6u(n)];
}
function f$v(e) {
  const t = e.focus,
    n = e.anchor,
    i = n.key,
    r = n.offset,
    s = n.type;
  Uet(n, t.key, t.offset, t.type), Uet(t, i, r, s), e._cachedNodes = null;
}
function v$v(e, t, n, i) {
  e.modify(t, n, i);
}
function _$v(e, t) {
  const n = e.anchor,
    i = e.focus,
    r = n.getNode(),
    s = i.getNode();
  if (r === s && n.type === "text" && i.type === "text") {
    const o = n.offset,
      a = i.offset,
      c = o < a,
      l = c ? o : a,
      u = c ? a : o,
      h = u - 1;
    if (l !== h) {
      const p = r.getTextContent().slice(l, u);
      P6u(p) || (t ? i.offset = h : n.offset = h);
    }
  }
}
function l6u(e, t, n) {
  const i = e,
    s = i.getTextContent().split(/(?=\s)/g),
    o = s.length;
  let a = 0,
    c = 0;
  for (let u = 0; u < o; u++) {
    const h = s[u],
      p = u === o - 1;
    if (c = a, a += h.length, t && a === n || a > n || p) {
      s.splice(u, 1), p && (c = void 0);
      break;
    }
  }
  const l = s.join("").trim();
  l === "" ? i.remove() : (i.setTextContent(l), i.select(c, c));
}
function b$v(e, t, n) {
  const i = e.getParent();
  return n === null || i === null || !i.canBeEmpty() || i !== n.getNode();
}
function u6u(e, t, n, i) {
  let r = t,
    s;
  if (e.nodeType === aGt) {
    let o = !1;
    const a = e.childNodes,
      c = a.length;
    r === c && (o = !0, r = c - 1);
    let l = a[r],
      u = !1;
    if (l === i._blockCursorElement ? (l = a[r + 1], u = !0) : i._blockCursorElement !== null && r--, s = JWt(l), _l(s)) r = D6u(s, o);else {
      let h = JWt(e);
      if (h === null) return null;
      if (Yc(h)) {
        let p = h.getChildAtIndex(r);
        if (Yc(p) && b$v(p, r, n)) {
          const g = o ? p.getLastDescendant() : p.getFirstDescendant();
          g === null ? (h = p, r = 0) : (p = g, h = Yc(p) ? p : p.getParentOrThrow());
        }
        _l(p) ? (s = p, h = null, r = D6u(p, o)) : p !== h && o && !u && r++;
      } else {
        const p = h.getIndexWithinParent();
        t === 0 && Px(h) && JWt(e) === h ? r = p : r = p + 1, h = h.getParentOrThrow();
      }
      if (Yc(h)) return cLe(h.__key, r, "element");
    }
  } else s = JWt(e);
  return _l(s) ? cLe(s.__key, r, "text") : null;
}
function d6u(e, t, n) {
  const i = e.offset,
    r = e.getNode();
  if (i === 0) {
    const s = r.getPreviousSibling(),
      o = r.getParent();
    if (!t) Yc(s) && !n && s.isInline() ? (e.key = s.__key, e.offset = s.getChildrenSize(), e.type = "element") : _l(s) && (e.key = s.__key, e.offset = s.getTextContent().length);else if ((n || !t) && s === null && Yc(o) && o.isInline()) {
      const a = o.getPreviousSibling();
      _l(a) && (e.key = a.__key, e.offset = a.getTextContent().length);
    }
  } else if (i === r.getTextContent().length) {
    const s = r.getNextSibling(),
      o = r.getParent();
    if (t && Yc(s) && s.isInline()) e.key = s.__key, e.offset = 0, e.type = "element";else if ((n || t) && s === null && Yc(o) && o.isInline() && !o.canInsertTextAfter()) {
      const a = o.getNextSibling();
      _l(a) && (e.key = a.__key, e.offset = 0);
    }
  }
}
function h6u(e, t, n) {
  if (e.type === "text" && t.type === "text") {
    const i = e.isBefore(t),
      r = e.is(t);
    d6u(e, i, r), d6u(t, !i, r), r && (t.key = e.key, t.offset = e.offset, t.type = e.type);
    const s = X5();
    if (s.isComposing() && s._compositionKey !== e.key && kc(n)) {
      const o = n.anchor,
        a = n.focus;
      Uet(e, o.key, o.offset, o.type), Uet(t, a.key, a.offset, a.type);
    }
  }
}
function p6u(e, t, n, i, r, s) {
  if (e === null || n === null || !OLn(r, e, n)) return null;
  const o = u6u(e, t, kc(s) ? s.anchor : null, r);
  if (o === null) return null;
  const a = u6u(n, i, kc(s) ? s.focus : null, r);
  if (a === null) return null;
  if (o.type === "element" && a.type === "element") {
    const c = JWt(e),
      l = JWt(n);
    if (Px(c) && Px(l)) return null;
  }
  return h6u(o, a, s), [o, a];
}
function oZs(e) {
  return Yc(e) && !e.isInline();
}
function m6u(e, t, n, i, r, s) {
  const o = l8e(),
    a = new rGt(cLe(e, t, r), cLe(n, i, s), 0, "");
  return a.dirty = !0, o._selection = a, a;
}
function aZs() {
  const e = cLe("root", 0, "element"),
    t = cLe("root", 0, "element");
  return new rGt(e, t, 0, "");
}
function cZs() {
  return new FZs(new Set());
}
function y$v() {
  const e = cLe("root", 0, "element"),
    t = cLe("root", 0, "element");
  return new BZs("root", e, t);
}
function S$v(e) {
  const n = e.getEditorState()._selection,
    i = u8e(e);
  return mte(n) || awt(n) ? n.clone() : lZs(n, i, e);
}
function lZs(e, t, n) {
  const i = n._window;
  if (i === null) return null;
  const r = i.event,
    s = r ? r.type : void 0,
    o = s === "selectionchange",
    a = !i$v() && (o || s === "beforeinput" || s === "compositionstart" || s === "compositionend" || s === "click" && r && r.detail === 3 || s === "drop" || s === void 0);
  let c, l, u, h;
  if (!kc(e) || a) {
    if (t === null) return null;
    if (c = t.anchorNode, l = t.focusNode, u = t.anchorOffset, h = t.focusOffset, o && kc(e) && !OLn(n, c, l)) return e.clone();
  } else return e.clone();
  const p = p6u(c, u, l, h, n, e);
  if (p === null) return null;
  const [g, f] = p;
  return new rGt(g, f, kc(e) ? e.format : 0, kc(e) ? e.style : "");
}
function dl() {
  return l8e()._selection;
}
function XHi() {
  return X5()._editorState._selection;
}
function ZHi(e, t, n, i = 1) {
  const r = e.anchor,
    s = e.focus,
    o = r.getNode(),
    a = s.getNode();
  if (!t.is(o) && !t.is(a)) return;
  const c = t.__key;
  if (e.isCollapsed()) {
    const l = r.offset;
    if (n <= l && i > 0 || n < l && i < 0) {
      const u = Math.max(0, l + i);
      r.set(c, u, "element"), s.set(c, u, "element"), g6u(e);
    }
  } else {
    const l = e.isBackward(),
      u = l ? s : r,
      h = u.getNode(),
      p = l ? r : s,
      g = p.getNode();
    if (t.is(h)) {
      const f = u.offset;
      (n <= f && i > 0 || n < f && i < 0) && u.set(c, Math.max(0, f + i), "element");
    }
    if (t.is(g)) {
      const f = p.offset;
      (n <= f && i > 0 || n < f && i < 0) && p.set(c, Math.max(0, f + i), "element");
    }
  }
  g6u(e);
}
function g6u(e) {
  const t = e.anchor,
    n = t.offset,
    i = e.focus,
    r = i.offset,
    s = t.getNode(),
    o = i.getNode();
  if (e.isCollapsed()) {
    if (!Yc(s)) return;
    const a = s.getChildrenSize(),
      c = n >= a,
      l = c ? s.getChildAtIndex(a - 1) : s.getChildAtIndex(n);
    if (_l(l)) {
      let u = 0;
      c && (u = l.getTextContentSize()), t.set(l.__key, u, "text"), i.set(l.__key, u, "text");
    }
    return;
  }
  if (Yc(s)) {
    const a = s.getChildrenSize(),
      c = n >= a,
      l = c ? s.getChildAtIndex(a - 1) : s.getChildAtIndex(n);
    if (_l(l)) {
      let u = 0;
      c && (u = l.getTextContentSize()), t.set(l.__key, u, "text");
    }
  }
  if (Yc(o)) {
    const a = o.getChildrenSize(),
      c = r >= a,
      l = c ? o.getChildAtIndex(a - 1) : o.getChildAtIndex(r);
    if (_l(l)) {
      let u = 0;
      c && (u = l.getTextContentSize()), i.set(l.__key, u, "text");
    }
  }
}
function k$v(e, t) {
  const i = t.getEditorState()._selection,
    r = e._selection;
  if (kc(r)) {
    const s = r.anchor,
      o = r.focus;
    let a;
    if (s.type === "text" && (a = s.getNode(), a.selectionTransform(i, r)), o.type === "text") {
      const c = o.getNode();
      a !== c && c.selectionTransform(i, r);
    }
  }
}
function QHi(e, t, n, i, r) {
  let s = null,
    o = 0,
    a = null;
  i !== null ? (s = i.__key, _l(i) ? (o = i.getTextContentSize(), a = "text") : Yc(i) && (o = i.getChildrenSize(), a = "element")) : r !== null && (s = r.__key, _l(r) ? a = "text" : Yc(r) && (a = "element")), s !== null && a !== null ? e.set(s, o, a) : (o = t.getIndexWithinParent(), o === -1 && (o = n.getChildrenSize()), e.set(n.__key, o, "element"));
}
function f6u(e, t, n, i, r) {
  e.type === "text" ? (e.key = n, t || (e.offset += r)) : e.offset > i.getIndexWithinParent() && (e.offset -= 1);
}
function w$v(e, t, n, i, r, s, o) {
  const a = i.anchorNode,
    c = i.focusNode,
    l = i.anchorOffset,
    u = i.focusOffset,
    h = document.activeElement;
  if (r.has("collaboration") && h !== s || h !== null && dZs(h) || r.has("preserve-focus") || h !== null && !s.contains(h) && (h.tagName === "INPUT" || h.tagName === "TEXTAREA" || h.isContentEditable === !0 || h.closest('[contenteditable="true"]') !== null)) return;
  if (!kc(t)) {
    e !== null && OLn(n, a, c) && i.removeAllRanges();
    return;
  }
  const p = t.anchor,
    g = t.focus,
    f = p.key,
    v = g.key,
    b = nWi(n, f),
    y = nWi(n, v),
    w = p.offset,
    E = g.offset,
    x = t.format,
    A = t.style,
    M = t.isCollapsed();
  let D = b,
    L = y,
    O = !1;
  if (p.type === "text") {
    D = JHi(b);
    const F = p.getNode();
    O = F.getFormat() !== x || F.getStyle() !== A;
  } else kc(e) && e.anchor.type === "text" && (O = !0);
  if (g.type === "text" && (L = JHi(y)), !(D === null || L === null) && (M && (e === null || O || kc(e) && (e.format !== x || e.style !== A)) && e$v(x, A, w, f, performance.now()), !(l === w && u === E && a === D && c === L && !(i.type === "Range" && M) && ((h === null || !s.contains(h)) && s.focus({
    preventScroll: !0
  }), p.type !== "element")))) {
    try {
      i.setBaseAndExtent(D, w, L, E);
    } catch {}
    if (!r.has("skip-scroll-into-view") && t.isCollapsed() && s !== null && s === document.activeElement) {
      const F = t instanceof rGt && t.anchor.type === "element" ? D.childNodes[w] || null : i.rangeCount > 0 ? i.getRangeAt(0) : null;
      if (F !== null) {
        let H;
        if (F instanceof Text) {
          const B = document.createRange();
          B.selectNode(F), H = B.getBoundingClientRect();
        } else H = F.getBoundingClientRect();
        vHv(n, H, s);
      }
    }
    J7v();
  }
}
function ZWt(e, t) {
  let n = dl();
  return n === null && (n = Qp().selectEnd()), n.insertNodes(e, t);
}
function C$v(e, t, n) {
  const i = [];
  let r = null,
    s = null;
  function o(l, u, h) {
    const p = {
        cell: h,
        startColumn: u,
        startRow: l
      },
      g = h.__rowSpan,
      f = h.__colSpan;
    for (let v = 0; v < g; v++) {
      i[l + v] === void 0 && (i[l + v] = []);
      for (let b = 0; b < f; b++) i[l + v][u + b] = p;
    }
    t.is(h) && (r = p), n.is(h) && (s = p);
  }
  function a(l, u) {
    return i[l] === void 0 || i[l][u] === void 0;
  }
  const c = e.getChildren();
  for (let l = 0; l < c.length; l++) {
    const u = c[l];
    Sp(uwt(u), "Expected GridNode children to be GridRowNode");
    const h = u.getChildren();
    let p = 0;
    for (const g of h) {
      for (Sp(lbe(g), "Expected GridRowNode children to be GridCellNode"); !a(l, p);) p++;
      o(l, p, g), p += g.__colSpan;
    }
  }
  return Sp(r !== null, "Anchor not found in Grid"), Sp(s !== null, "Focus not found in Grid"), [i, r, s];
}
function QWt() {
  return bte || Y$ !== null && Y$._readOnly;
}
function gte() {
  bte && Sp(!1, "Cannot use method in read-only mode.");
}
function v6u() {
  KLn > 99 && Sp(!1, "One or more transforms are endlessly triggering additional transforms. May have encountered infinite recursion caused by transforms that have their preconditions too lose and/or conflict with each other.");
}
function l8e() {
  return Y$ === null && Sp(!1, "Unable to find an active editor state. State helpers or node methods can only be used synchronously during the callback of editor.update() or editorState.read()."), Y$;
}
function X5() {
  return X$ === null && Sp(!1, "Unable to find an active editor. This method can only be used synchronously during the callback of editor.update()."), X$;
}
function _6u() {
  return X$;
}
function b6u(e, t, n) {
  const i = t.__type,
    r = L$v(e, i);
  let s = n.get(i);
  s === void 0 && (s = Array.from(r.transforms), n.set(i, s));
  const o = s.length;
  for (let a = 0; a < o && (s[a](t), !!t.isAttached()); a++);
}
function y6u(e, t) {
  return e !== void 0 && e.__key !== t && e.isAttached();
}
function T$v(e, t) {
  const n = t._dirtyLeaves,
    i = e._nodeMap;
  for (const r of n) {
    const s = i.get(r);
    _l(s) && s.isAttached() && s.isSimpleText() && !s.isUnmergeable() && Q9u(s);
  }
}
function E$v(e, t) {
  const n = t._dirtyLeaves,
    i = t._dirtyElements,
    r = e._nodeMap,
    s = $et(),
    o = new Map();
  let a = n,
    c = a.size,
    l = i,
    u = l.size;
  for (; c > 0 || u > 0;) {
    if (c > 0) {
      t._dirtyLeaves = new Set();
      for (const h of a) {
        const p = r.get(h);
        _l(p) && p.isAttached() && p.isSimpleText() && !p.isUnmergeable() && Q9u(p), p !== void 0 && y6u(p, s) && b6u(t, p, o), n.add(h);
      }
      if (a = t._dirtyLeaves, c = a.size, c > 0) {
        KLn++;
        continue;
      }
    }
    t._dirtyLeaves = new Set(), t._dirtyElements = new Map();
    for (const h of l) {
      const p = h[0],
        g = h[1];
      if (p !== "root" && !g) continue;
      const f = r.get(p);
      f !== void 0 && y6u(f, s) && b6u(t, f, o), i.set(p, g);
    }
    a = t._dirtyLeaves, c = a.size, l = t._dirtyElements, u = l.size, KLn++;
  }
  t._dirtyLeaves = n, t._dirtyElements = i;
}
function I$v(e) {
  return uZs(e, X5()._nodes);
}