function Vvk(t, e) {
  if (GEn = t.timeStamp, Mja = t.keyCode, e.isComposing()) return;
  const {
    keyCode: n,
    shiftKey: i,
    ctrlKey: r,
    metaKey: s,
    altKey: o
  } = t;
  if (Pu(e, ACt, t)) return;
  const a = () => {
    t.stopPropagation(), t.preventDefault();
  };
  if (n === 90 && !r && !s && !i) t.stopPropagation();else if (n === 13 && (r || s)) Pu(e, RCt, t) && a();else if (n === 8 && (r || s) && !i) t.stopPropagation(), Pu(e, Qja, t) && t.preventDefault();else if (vr && n === 67 && r) Pu(e, ktm, t) && a();else if (n === 67 && r) Pu(e, vtm, t) && a();else if (n === 87 && (r || s)) Pu(e, Ytm, t) && a();else if (n === 190 && (r || s)) Pu(e, Xja, t) && a();else if (n === 191 && (r || s) && !i) Pu(e, Xtm, t) && a();else if (n === 191 && (r || s) && i) Pu(e, Qtm, t) && a();else if (n === 16) Pu(e, lnm, t) && a();else if (n === 75 && (r || s) && i) Pu(e, Ntm, t) && a();else if (n === 68 && (r || s) && i) Pu(e, Ltm, t) && a();else if (n === 83 && (r || s) && i) Pu(e, Otm, t) && a();else if (n === 83 && (r || s)) Pu(e, Ftm, t) && a();else if (n === 75 && (r || s)) Pu(e, _tm, t) && a();else if (n === 89 && (r || s)) Pu(e, btm, t) && a();else if (n === 68 && (r || s)) Pu(e, ytm, t) && a();else if (n === 69 && (r || s)) Pu(e, Stm, t) && a();else if (n === 72 && (r || s)) Pu(e, wtm, t) && a();else if (n === 49 && (r || s)) Pu(e, Ctm, t) && a();else if (n === 50 && (r || s)) Pu(e, Ttm, t) && a();else if (n === 51 && (r || s)) Pu(e, Etm, t) && a();else if (n === 52 && (r || s)) Pu(e, Itm, t) && a();else if (n === 53 && (r || s)) Pu(e, xtm, t) && a();else if (n === 54 && (r || s)) Pu(e, Atm, t) && a();else if (n === 55 && (r || s)) Pu(e, Rtm, t) && a();else if (n === 56 && (r || s)) Pu(e, Ptm, t) && a();else if (n === 57 && (r || s)) Pu(e, Mtm, t) && a();else if (n === 48 && (r || s)) Pu(e, Dtm, t) && a();else if (n === 74 && (r || s)) Pu(e, Btm, t) && a();else if (n === 76 && (r || s)) Pu(e, Htm, t) && a();else if (n === 89 && (r && i || s)) Pu(e, Utm, t) && a();else if (n === 85 && (r || s)) Pu(e, jtm, t) && a();else if (n === 84 && (r || s)) Pu(e, Wtm, t) && a();else if (n === 80 && (r || s)) Pu(e, Gtm, t) && a();else if (n === 66 && (r || s)) Pu(e, qtm, t) && a();else if (n === 65 && (r || s)) Pu(e, ztm, t) && a();else if (n === 73 && (r || s)) Pu(e, $tm, t) && a();else if (n === 78 && (r || s)) Pu(e, Vja, t) && a();else if (n === 82 && (r || s)) Pu(e, Kja, t) && a();else if (n === 77 && (r || s)) Pu(e, Vtm, t) && a();else if (n === 86 && (r || s)) Pu(e, Yja, t) && a();else if (n === 71 && (r || s)) Pu(e, Ktm, t) && a();else if (n === 219 && (r || s)) Pu(e, Ztm, t) && a();else if (n === 221 && (r || s)) Pu(e, Jtm, t) && a();else if (Sja(n) && o) t.stopPropagation(), Pu(e, qja, t);else if (kja(n) && o) t.stopPropagation(), Pu(e, zja, t);else if (abk(n, r, o, s)) t.stopPropagation(), Pu(e, V0i, t);else if (lbk(n, r, i, o, s)) t.stopPropagation(), Pu(e, Hja, t);else if (sbk(n, r, o, s)) t.stopPropagation(), Pu(e, K0i, t);else if (obk(n, r, i, o, s)) t.stopPropagation(), Pu(e, Wja, t);else if (cbk(n, r, s)) t.stopPropagation(), Pu(e, Iot, t);else if (kja(n) && (r || s)) t.stopPropagation(), Pu(e, ptm, t);else if (Sja(n) && (r || s)) t.stopPropagation(), Pu(e, mtm, t);else if (bja(n) && (r || s)) t.stopPropagation(), Pu(e, ftm, t);else if (yja(n) && (r || s)) t.stopPropagation(), Pu(e, gtm, t);else if (ubk(n, r, s)) t.stopPropagation(), Pu(e, xot, t);else if (K_k(n, i)) t.stopPropagation(), zEn = !0, Pu(e, mqe, t);else if (hbk(n)) t.stopPropagation(), Pu(e, Gja, t);else if (Y_k(n, r)) a(), zEn = !0, Pu(e, Cot, !0);else if (V_k(n, i)) t.stopPropagation(), zEn = !1, Pu(e, mqe, t);else if (ebk(n, o, s, r)) N0i(n) ? (t.stopPropagation(), Pu(e, YEn, t)) : (a(), Pu(e, rPe, !0));else if (pbk(n)) t.stopPropagation(), Pu(e, fqe, t);else if (tbk(n, r, i, o, s)) L0i(n) ? (t.stopPropagation(), Pu(e, Y0i, t)) : (a(), Pu(e, rPe, !1));else if (X_k(n, o, r)) a(), Pu(e, Tot, !0);else if (Q_k(n, o, r)) a(), Pu(e, Tot, !1);else if (Z_k(n, s)) t.preventDefault(), Pu(e, ECt, !0);else if (J_k(n, s)) a(), Pu(e, ECt, !1);else if (G_k(n, o, s, r)) a(), Pu(e, Eot, "bold");else if (z_k(n, o, s, r)) a(), Pu(e, Eot, "underline");else if (q_k(n, o, s, r)) a(), Pu(e, Eot, "italic");else if (W_k(n, o, r, s)) Pu(e, Aot, t);else if (nbk(n, i, s, r)) a(), Pu(e, ICt, void 0);else if (ibk(n, i, s, r)) a(), Pu(e, xCt, void 0);else if (n === 49 && o) Pu(e, inm, t) && a();else if (n === 50 && o) Pu(e, rnm, t) && a();else if (n === 51 && o) Pu(e, snm, t) && a();else if (n === 52 && o) Pu(e, onm, t) && a();else if (n === 53 && o) Pu(e, anm, t) && a();else if (n === 18 && o) Pu(e, enm, t) && a();else if (vr ? n === 91 && s : n === 17 && r) Pu(e, tnm, t) && a();else if (Xem(n, i, s, r)) Pu(e, Sqt, t) && t.stopPropagation();else {
    const l = e._editorState._selection;
    upe(l) && (rbk(n, i, s, r) ? (a(), Pu(e, yqt, t)) : Xem(n, i, s, r) ? (a(), Pu(e, Sqt, t)) : mbk(n, s, r) && (a(), e.update(() => {
      const c = fg();
      c.select(0, c.getChildrenSize());
    })));
  }
  dbk(r, i, o, s) && Pu(e, hnm, t);
}
function nem(t) {
  let e = t.__lexicalEventHandles;
  return e === void 0 && (e = [], t.__lexicalEventHandles = e), e;
}
function iem(t) {
  const e = al(),
    n = xja(e);
  if (n === null) return;
  const i = Uem(n.anchorNode);
  if (i === null) return;
  bQr && (bQr = !1, nCe(i, () => {
    const c = oQr(),
      u = n.anchorNode;
    if (u === null) return;
    const d = u.nodeType;
    if (d !== QEn && d !== gqe) return;
    const h = dja(c, n, i);
    rbe(h);
  }));
  const r = gja(i),
    s = r[r.length - 1],
    o = s._key,
    a = vqt.get(o),
    l = a || s;
  l !== i && eem(n, l, !1), eem(n, i, !0), i !== s ? vqt.set(o, i) : a && vqt.delete(o);
}
function rem(t) {
  t._lexicalHandled = !0;
}
function sem(t) {
  return t._lexicalHandled === !0;
}
function Kvk(t, e) {
  const n = t.ownerDocument;
  vQr.set(t, n);
  const i = qEn.get(n) ?? 0;
  i === 0 && n.addEventListener("selectionchange", iem), qEn.set(n, i + 1), t.__lexicalEditor = e;
  const r = nem(t);
  for (let s = 0; s < gQr.length; s++) {
    const [o, a] = gQr[s],
      l = typeof a == "function" ? c => {
        sem(c) || (rem(c), e.isEditable() && a(c, e));
      } : c => {
        if (!sem(c) && (rem(c), e.isEditable())) switch (o) {
          case "cut":
            return Pu(e, Sqt, c);
          case "copy":
            return Pu(e, yqt, c);
          case "paste":
            return Pu(e, TCt, c);
          case "dragstart":
            return Pu(e, EQr, c);
          case "dragover":
            return Pu(e, IQr, c);
          case "dragend":
            return Pu(e, dnm, c);
          case "focus":
            return Pu(e, Q0i, c);
          case "blur":
            return Pu(e, AQr, c);
          case "drop":
            return Pu(e, XEn, c);
        }
      };
    t.addEventListener(o, l), r.push(() => {
      t.removeEventListener(o, l);
    });
  }
}
function Yvk(t) {
  const e = vQr.get(t) ?? t.ownerDocument;
  vQr.delete(t);
  const n = qEn.get(e);
  if (n !== void 0) {
    const s = n - 1;
    s <= 0 ? (e.removeEventListener("selectionchange", iem), qEn.delete(e)) : qEn.set(e, s);
  }
  const i = t.__lexicalEditor;
  i != null && (Xvk(i), t.__lexicalEditor = null);
  const r = nem(t);
  for (let s = 0; s < r.length; s++) r[s]();
  t.__lexicalEventHandles = [];
}
function Xvk(t) {
  if (t._parentEditor !== null) {
    const e = gja(t),
      i = e[e.length - 1]._key;
    vqt.get(i) === t && vqt.delete(i);
  } else vqt.delete(t._key);
}
function Qvk() {
  _Qr = !0;
}
function Zvk(t, e, n, i, r) {
  Nja = [t, e, n, i, r];
}
function Jvk(t, e) {
  const n = t._decorators;
  let r = t._pendingDecorators || n;
  const s = e._nodeMap;
  let o;
  for (o in r) s.has(o) || (r === n && (r = Wem(t)), delete r[o]);
}
function oem(t, e, n, i, r, s) {
  let o = t.getFirstChild();
  for (; o !== null;) {
    const a = o.__key;
    o.__parent === e && (Kc(o) && oem(o, a, n, i, r, s), n.has(a) || s.delete(a), r.push(a)), o = o.getNextSibling();
  }
}
function e_k(t, e, n, i) {
  const r = t._nodeMap,
    s = e._nodeMap,
    o = [];
  for (const [a] of i) {
    const l = s.get(a);
    l !== void 0 && (l.isAttached() || (Kc(l) && oem(l, a, r, s, o, i), r.has(a) || i.delete(a), o.push(a)));
  }
  for (const a of o) s.delete(a);
  for (const a of n) {
    const l = s.get(a);
    l !== void 0 && !l.isAttached() && (r.has(a) || n.delete(a), s.delete(a));
  }
}
function t_k() {
  return yQr;
}
function n_k(t) {
  SQr = t.timeStamp;
}
function i_k(t) {
  SQr === 0 && B0i(t).addEventListener("textInput", n_k, !0);
}
function eja(t, e, n) {
  return e.__lexicalLineBreak === t || t[`__lexicalKey_${n._key}`] !== void 0;
}
function r_k(t) {
  return t.getEditorState().read(() => {
    const e = ku();
    return e !== null ? e.clone() : null;
  });
}
function s_k(t, e, n) {
  const i = kot(n);
  let r = null,
    s = null;
  i !== null && i.anchorNode === t && (r = i.anchorOffset, s = i.focusOffset);
  const o = t.nodeValue;
  o !== null && _ja(e, o, r, s, !1);
}
function o_k(t, e, n) {
  if (Pc(t)) {
    const i = t.anchor.getNode();
    if (i.is(n) && t.format !== i.getFormat()) return !1;
  }
  return e.nodeType === gqe && n.isAttached();
}
function aem(t, e, n) {
  yQr = !0;
  const i = performance.now() - SQr > ltm;
  try {
    nCe(t, () => {
      const r = ku() || r_k(t),
        s = new Map(),
        o = t.getRootElement(),
        a = t._editorState,
        l = t._blockCursorElement;
      let c = !1,
        u = "";
      for (let h = 0; h < e.length; h++) {
        const p = e[h],
          f = p.type,
          g = p.target;
        let _ = uqe(g, a);
        if (!(_ === null && g !== o || CM(_))) {
          if (f === "characterData") i && Au(_) && o_k(r, g, _) && s_k(g, _, t);else if (f === "childList") {
            c = !0;
            const b = p.addedNodes;
            for (let k = 0; k < b.length; k++) {
              const w = b[k],
                T = Hem(w),
                I = w.parentNode;
              if (I != null && w !== l && T === null && (w.nodeName !== "BR" || !eja(w, I, t))) {
                if (vCt) {
                  const A = w.innerText || w.nodeValue;
                  A && (u += A);
                }
                I.removeChild(w);
              }
            }
            const y = p.removedNodes,
              S = y.length;
            if (S > 0) {
              let k = 0;
              for (let w = 0; w < S; w++) {
                const T = y[w];
                (T.nodeName === "BR" && eja(T, g, t) || l === T) && (g.appendChild(T), k++);
              }
              S !== k && (g === o && (_ = qem(a)), s.set(g, _));
            }
          }
        }
      }
      if (s.size > 0) for (const [h, p] of s) if (Kc(p)) {
        const f = p.getChildrenKeys();
        let g = h.firstChild;
        for (let _ = 0; _ < f.length; _++) {
          const b = f[_],
            y = t.getElementByKey(b);
          y !== null && (g == null ? (h.appendChild(y), g = y) : g !== y && h.replaceChild(y, g), g = g.nextSibling);
        }
      } else Au(p) && p.markDirty();
      const d = n.takeRecords();
      if (d.length > 0) {
        for (let h = 0; h < d.length; h++) {
          const p = d[h],
            f = p.addedNodes,
            g = p.target;
          for (let _ = 0; _ < f.length; _++) {
            const b = f[_],
              y = b.parentNode;
            y != null && b.nodeName === "BR" && !eja(b, g, t) && y.removeChild(b);
          }
        }
        n.takeRecords();
      }
      r !== null && (c && (r.dirty = !0, rbe(r)), vCt && Jem(t) && r.insertRawText(u));
    });
  } finally {
    yQr = !1;
  }
}
function lem(t) {
  const e = t._observer;
  if (e !== null) {
    const n = e.takeRecords();
    aem(t, n, e);
  }
}
function cem(t) {
  i_k(t), t._observer = new MutationObserver((e, n) => {
    aem(t, e, n);
  });
}
function tja(t, e, n) {
  dpe();
  const i = t.__key,
    r = t.getParent();
  if (r === null) return;
  const s = vbk(t);
  let o = !1;
  if (Pc(s) && e) {
    const a = s.anchor,
      l = s.focus;
    a.key === i && (lQr(a, t, r, t.getPreviousSibling(), t.getNextSibling()), o = !0), l.key === i && (lQr(l, t, r, t.getPreviousSibling(), t.getNextSibling()), o = !0);
  }
  if (Pc(s) && e && !o) {
    const a = t.getIndexWithinParent();
    mqt(t), aQr(s, r, a, -1);
  } else mqt(t);
  !n && !hpe(r) && !r.canBeEmpty() && r.isEmpty() && tja(r, e), e && Lae(r) && r.isEmpty() && r.selectEnd();
}
function uem(t, e) {
  const n = t.__mode,
    i = t.__format,
    r = t.__style,
    s = e.__mode,
    o = e.__format,
    a = e.__style;
  return (n === null || n === s) && (i === null || i === o) && (r === null || r === a);
}
function dem(t, e) {
  const n = t.mergeWithSibling(e),
    i = h$()._normalizedNodes;
  return i.add(t.__key), i.add(e.__key), n;
}
function hem(t) {
  let e = t;
  if (e.__text === "" && e.isSimpleText() && !e.isUnmergeable()) {
    e.remove();
    return;
  }
  let n;
  for (; (n = e.getPreviousSibling()) !== null && Au(n) && n.isSimpleText() && !n.isUnmergeable();) if (n.__text === "") n.remove();else if (uem(n, e)) {
    e = dem(n, e);
    break;
  } else break;
  let i;
  for (; (i = e.getNextSibling()) !== null && Au(i) && i.isSimpleText() && !i.isUnmergeable();) if (i.__text === "") i.remove();else if (uem(e, i)) {
    e = dem(e, i);
    break;
  } else break;
}
function nja(t) {
  return pem(t.anchor), pem(t.focus), t;
}
function pem(t) {
  for (; t.type === "element";) {
    const e = t.getNode(),
      n = t.offset;
    let i, r;
    if (n === e.getChildrenSize() ? (i = e.getChildAtIndex(n - 1), r = !0) : (i = e.getChildAtIndex(n), r = !1), Au(i)) {
      t.set(i.__key, r ? i.getTextContentSize() : 0, "text");
      break;
    } else if (!Kc(i)) break;
    t.set(i.__key, r ? i.getChildrenSize() : 0, "element");
  }
}
function nQr(t, e) {
  const n = _qt.get(t);
  if (e !== null) {
    const i = oja(t);
    i.parentNode === e && e.removeChild(i);
  }
  if (wCt.has(t) || mpe._keyToDOMMap.delete(t), Kc(n)) {
    const i = rQr(n, _qt);
    ija(i, 0, i.length - 1, null);
  }
  n !== void 0 && wja(W0i, $0i, wQr, n, "destroyed");
}
function ija(t, e, n, i) {
  let r = e;
  for (; r <= n; ++r) {
    const s = t[r];
    s !== void 0 && nQr(s, i);
  }
}
function dqt(t, e) {
  t.setProperty("text-align", e);
}
function mem(t, e) {
  const n = kCt.theme.indent;
  if (typeof n == "string") {
    const r = t.classList.contains(n);
    e > 0 && !r ? t.classList.add(n) : e < 1 && r && t.classList.remove(n);
  }
  const i = getComputedStyle(t).getPropertyValue("--lexical-indent-base-value") || ctm;
  t.style.setProperty("padding-inline-start", e === 0 ? "" : `calc(${e} * ${i})`);
}
function fem(t, e) {
  const n = t.style;
  e === 0 ? dqt(n, "") : e === UQr ? dqt(n, "left") : e === jQr ? dqt(n, "center") : e === $Qr ? dqt(n, "right") : e === HQr ? dqt(n, "justify") : e === WQr ? dqt(n, "start") : e === GQr && dqt(n, "end");
}
function iQr(t, e, n) {
  const i = wCt.get(t);
  i === void 0 && Tf(!1, "createNode: node does not exist in nodeMap");
  const r = i.createDOM(kCt, mpe);
  if (p_k(t, r, mpe), Au(i) ? r.setAttribute("data-lexical-text", "true") : CM(i) && r.setAttribute("data-lexical-decorator", "true"), Kc(i)) {
    const s = i.__indent,
      o = i.__size;
    if (s !== 0 && mem(r, s), o !== 0) {
      const l = o - 1,
        c = rQr(i, wCt);
      a_k(c, l, i, r);
    }
    const a = i.__format;
    a !== 0 && fem(r, a), i.isInline() || vem(null, i, r), dQr(i) && (tV += vqe, pqe += vqe);
  } else {
    const s = i.getTextContent();
    if (CM(i)) {
      const o = i.decorate(mpe, kCt);
      o !== null && bem(t, o), r.contentEditable = "false";
    } else Au(i) && (i.isDirectionless() || (Oae += s));
    tV += s, pqe += s;
  }
  if (e !== null) if (n != null) e.insertBefore(r, n);else {
    const s = e.__lexicalLineBreak;
    s != null ? e.insertBefore(r, s) : e.appendChild(r);
  }
  return wja(W0i, $0i, wQr, i, "created"), r;
}
function a_k(t, e, n, i) {
  const r = Oae;
  Oae = "", rja(t, n, 0, e, i, null), _em(n, i), Oae = r;
}
function rja(t, e, n, i, r, s) {
  const o = tV;
  tV = "";
  let a = n;
  for (; a <= i; ++a) iQr(t[a], r, s);
  dQr(e) && (tV += vqe), r.__lexicalTextContent = tV, tV = o + tV;
}
function gem(t, e) {
  const n = e.get(t);
  return iU(n) || CM(n) && n.isInline();
}
function vem(t, e, n) {
  const i = t !== null && (t.__size === 0 || gem(t.__last, _qt)),
    r = e.__size === 0 || gem(e.__last, wCt);
  if (i) {
    if (!r) {
      const s = n.__lexicalLineBreak;
      s != null && n.removeChild(s), n.__lexicalLineBreak = null;
    }
  } else if (r) {
    const s = Ut.document.createElement("br");
    n.__lexicalLineBreak = s, n.appendChild(s);
  }
}
function _em(t, e) {
  const n = e.__lexicalDirTextContent,
    i = e.__lexicalDir;
  if (n !== Oae || i !== H0i) {
    const r = Oae === "",
      s = r ? H0i : N_k(Oae);
    if (s !== i) {
      const o = e.classList,
        a = kCt.theme;
      let l = i !== null ? a[i] : void 0,
        c = s !== null ? a[s] : void 0;
      if (l !== void 0) {
        if (typeof l == "string") {
          const u = l.split(" ");
          l = a[i] = u;
        }
        o.remove(...l);
      }
      if (s === null || r && s === "ltr") e.removeAttribute("dir");else {
        if (c !== void 0) {
          if (typeof c == "string") {
            const u = c.split(" ");
            c = a[s] = u;
          }
          c !== void 0 && o.add(...c);
        }
        e.dir = s;
      }
      if (!kQr) {
        const u = t.getWritable();
        u.__dir = s;
      }
    }
    H0i = s, e.__lexicalDirTextContent = Oae, e.__lexicalDir = s;
  }
}
function l_k(t, e, n) {
  const i = Oae;
  Oae = "", c_k(t, e, n), _em(e, n), Oae = i;
}
function rQr(t, e) {
  const n = [];
  let i = t.__first;
  for (; i !== null;) {
    const r = e.get(i);
    r === void 0 && Tf(!1, "createChildrenArray: node does not exist in nodeMap"), n.push(i), i = r.__next;
  }
  return n;
}
function c_k(t, e, n) {
  const i = tV,
    r = t.__size,
    s = e.__size;
  if (tV = "", r === 1 && s === 1) {
    const o = t.__first,
      a = e.__first;
    if (o === a) R0i(o, n);else {
      const l = oja(o),
        c = iQr(a, null, null);
      n.replaceChild(c, l), nQr(o, null);
    }
  } else {
    const o = rQr(t, _qt),
      a = rQr(e, wCt);
    if (r === 0) s !== 0 && rja(a, e, 0, s - 1, n, null);else if (s === 0) {
      if (r !== 0) {
        const c = n.__lexicalLineBreak == null;
        ija(o, 0, r - 1, c ? null : n), c && (n.textContent = "");
      }
    } else d_k(e, o, a, r, s, n);
  }
  dQr(e) && (tV += vqe), n.__lexicalTextContent = tV, tV = i + tV;
}
function R0i(t, e) {
  const n = _qt.get(t);
  let i = wCt.get(t);
  (n === void 0 || i === void 0) && Tf(!1, "reconcileNode: prevNode or nextNode does not exist in nodeMap");
  const r = Lja || Fja.has(t) || Oja.has(t),
    s = hQr(mpe, t);
  if (n === i && !r) {
    if (Kc(n)) {
      const o = s.__lexicalTextContent;
      o !== void 0 && (tV += o, pqe += o);
      const a = s.__lexicalDirTextContent;
      a !== void 0 && (Oae += a);
    } else {
      const o = n.getTextContent();
      Au(n) && !n.isDirectionless() && (Oae += o), pqe += o, tV += o;
    }
    return s;
  }
  if (n !== i && r && wja(W0i, $0i, wQr, i, "updated"), i.updateDOM(n, s, kCt)) {
    const o = iQr(t, null, null);
    return e === null && Tf(!1, "reconcileNode: parentDOM is null"), e.replaceChild(o, s), nQr(t, null), o;
  }
  if (Kc(n) && Kc(i)) {
    const o = i.__indent;
    o !== n.__indent && mem(s, o);
    const a = i.__format;
    a !== n.__format && fem(s, a), r && (l_k(n, i, s), !Lae(i) && !i.isInline() && vem(n, i, s)), dQr(i) && (tV += vqe, pqe += vqe);
  } else {
    const o = i.getTextContent();
    if (CM(i)) {
      const a = i.decorate(mpe, kCt);
      a !== null && bem(t, a);
    } else Au(i) && !i.isDirectionless() && (Oae += o);
    tV += o, pqe += o;
  }
  return !kQr && Lae(i) && i.__cachedText !== pqe && (i = i.getWritable(), i.__cachedText = pqe), s;
}
function bem(t, e) {
  let n = mpe._pendingDecorators;
  const i = mpe._decorators;
  if (n === null) {
    if (i[t] === e) return;
    n = Wem(mpe);
  }
  n[t] = e;
}
function u_k(t) {
  return t.firstChild;
}
function sja(t) {
  let e = t.nextSibling;
  return e !== null && e === mpe._blockCursorElement && (e = e.nextSibling), e;
}
function d_k(t, e, n, i, r, s) {
  const o = i - 1,
    a = r - 1;
  let l,
    c,
    u = u_k(s),
    d = 0,
    h = 0;
  for (; d <= o && h <= a;) {
    const g = e[d],
      _ = n[h];
    if (g === _) u = sja(R0i(_, s)), d++, h++;else {
      l === void 0 && (l = new Set(e)), c === void 0 && (c = new Set(n));
      const b = c.has(g),
        y = l.has(_);
      if (!b) u = sja(oja(g)), nQr(g, s), d++;else if (!y) iQr(_, s, u), h++;else {
        const S = hQr(mpe, _);
        S === u ? u = sja(R0i(_, s)) : (u != null ? s.insertBefore(S, u) : s.appendChild(S), R0i(_, s)), d++, h++;
      }
    }
  }
  const p = d > o,
    f = h > a;
  if (p && !f) {
    const g = n[a + 1],
      _ = g === void 0 ? null : mpe.getElementByKey(g);
    rja(n, t, h, a, s, _);
  } else f && !p && ija(e, d, o, s);
}
function h_k(t, e, n, i, r, s) {
  tV = "", pqe = "", Oae = "", Lja = i === Cqt, H0i = null, mpe = n, kCt = n._config, $0i = n._nodes, wQr = mpe._listeners.mutation, Oja = r, Fja = s, _qt = t._nodeMap, wCt = e._nodeMap, kQr = e._readOnly, Bja = new Map(n._keyToDOMMap);
  const o = new Map();
  return W0i = o, R0i("root", null), mpe = void 0, $0i = void 0, Oja = void 0, Fja = void 0, _qt = void 0, wCt = void 0, kCt = void 0, Bja = void 0, W0i = void 0, o;
}
function p_k(t, e, n) {
  const i = n._keyToDOMMap;
  e["__lexicalKey_" + n._key] = t, i.set(t, e);
}
function oja(t) {
  const e = Bja.get(t);
  return e === void 0 && Tf(!1, "Reconciliation: could not find DOM element for node key %s", t), e;
}
function cqe(t, e, n) {
  return new utm(t, e, n);
}
function aja(t, e) {
  let n = e.__key,
    i = t.offset,
    r = "element";
  if (Au(e)) {
    r = "text";
    const s = e.getTextContentSize();
    i > s && (i = s);
  } else if (!Kc(e)) {
    const s = e.getNextSibling();
    if (Au(s)) n = s.__key, i = 0, r = "text";else {
      const o = e.getParent();
      o && (n = o.__key, i = e.getIndexWithinParent() + 1);
    }
  }
  t.set(n, i, r);
}
function yem(t, e) {
  if (Kc(e)) {
    const n = e.getLastDescendant();
    Kc(n) || Au(n) ? aja(t, n) : aja(t, e);
  } else aja(t, e);
}
function Sem(t, e, n, i) {
  const r = t.getNode(),
    s = r.getChildAtIndex(t.offset),
    o = tS(),
    a = Lae(r) ? TM().append(o) : o;
  o.setFormat(n), o.setStyle(i), s === null ? r.append(a) : s.insertBefore(a), t.is(e) && e.set(o.__key, 0, "text"), t.set(o.__key, 0, "text");
}
function _Ct(t, e, n, i) {
  t.key = e, t.offset = n, t.type = i;
}
function Pc(t) {
  return t instanceof KEn;
}
function hqt(t) {
  return t instanceof jja;
}
function upe(t) {
  return t instanceof Uja;
}
function kem(t) {
  const e = t.offset;
  if (t.type === "text") return e;
  const n = t.getNode();
  return e === n.getChildrenSize() ? n.getTextContent().length : 0;
}
function sQr(t) {
  const e = t.anchor,
    n = t.focus;
  return e.type === "element" && n.type === "element" && e.key === n.key && e.offset === n.offset ? [0, 0] : [kem(e), kem(n)];
}
function m_k(t) {
  const e = t.focus,
    n = t.anchor,
    i = n.key,
    r = n.offset,
    s = n.type;
  _Ct(n, e.key, e.offset, e.type), _Ct(e, i, r, s), t._cachedNodes = null;
}
function f_k(t, e, n, i) {
  t.modify(e, n, i);
}
function g_k(t, e) {
  const n = t.anchor,
    i = t.focus,
    r = n.getNode(),
    s = i.getNode();
  if (r === s && n.type === "text" && i.type === "text") {
    const o = n.offset,
      a = i.offset,
      l = o < a,
      c = l ? o : a,
      u = l ? a : o,
      d = u - 1;
    if (c !== d) {
      const h = r.getTextContent().slice(c, u);
      Vem(h) || (e ? i.offset = d : n.offset = d);
    }
  }
}
function wem(t, e, n) {
  const i = t,
    s = i.getTextContent().split(/(?=\s)/g),
    o = s.length;
  let a = 0,
    l = 0;
  for (let u = 0; u < o; u++) {
    const d = s[u],
      h = u === o - 1;
    if (l = a, a += d.length, e && a === n || a > n || h) {
      s.splice(u, 1), h && (l = void 0);
      break;
    }
  }
  const c = s.join("").trim();
  c === "" ? i.remove() : (i.setTextContent(c), i.select(l, l));
}
function v_k(t, e, n) {
  const i = t.getParent();
  return n === null || i === null || !i.canBeEmpty() || i !== n.getNode();
}
function Cem(t, e, n, i) {
  let r = e,
    s;
  if (t.nodeType === QEn) {
    let o = !1;
    const a = t.childNodes,
      l = a.length;
    r === l && (o = !0, r = l - 1);
    let c = a[r],
      u = !1;
    if (c === i._blockCursorElement ? (c = a[r + 1], u = !0) : i._blockCursorElement !== null && r--, s = WEn(c), Au(s)) r = zem(s, o);else {
      let d = WEn(t);
      if (d === null) return null;
      if (Kc(d)) {
        let h = d.getChildAtIndex(r);
        if (Kc(h) && v_k(h, r, n)) {
          const p = o ? h.getLastDescendant() : h.getFirstDescendant();
          p === null ? (d = h, r = 0) : (h = p, d = Kc(h) ? h : h.getParentOrThrow());
        }
        Au(h) ? (s = h, d = null, r = zem(h, o)) : h !== d && o && !u && r++;
      } else {
        const h = d.getIndexWithinParent();
        e === 0 && CM(d) && WEn(t) === d ? r = h : r = h + 1, d = d.getParentOrThrow();
      }
      if (Kc(d)) return cqe(d.__key, r, "element");
    }
  } else s = WEn(t);
  return Au(s) ? cqe(s.__key, r, "text") : null;
}
function Tem(t, e, n) {
  const i = t.offset,
    r = t.getNode();
  if (i === 0) {
    const s = r.getPreviousSibling(),
      o = r.getParent();
    if (!e) Kc(s) && !n && s.isInline() ? (t.key = s.__key, t.offset = s.getChildrenSize(), t.type = "element") : Au(s) && (t.key = s.__key, t.offset = s.getTextContent().length);else if ((n || !e) && s === null && Kc(o) && o.isInline()) {
      const a = o.getPreviousSibling();
      Au(a) && (t.key = a.__key, t.offset = a.getTextContent().length);
    }
  } else if (i === r.getTextContent().length) {
    const s = r.getNextSibling(),
      o = r.getParent();
    if (e && Kc(s) && s.isInline()) t.key = s.__key, t.offset = 0, t.type = "element";else if ((n || e) && s === null && Kc(o) && o.isInline() && !o.canInsertTextAfter()) {
      const a = o.getNextSibling();
      Au(a) && (t.key = a.__key, t.offset = 0);
    }
  }
}
function Eem(t, e, n) {
  if (t.type === "text" && e.type === "text") {
    const i = t.isBefore(e),
      r = t.is(e);
    Tem(t, i, r), Tem(e, !i, r), r && (e.key = t.key, e.offset = t.offset, e.type = t.type);
    const s = h$();
    if (s.isComposing() && s._compositionKey !== t.key && Pc(n)) {
      const o = n.anchor,
        a = n.focus;
      _Ct(t, o.key, o.offset, o.type), _Ct(e, a.key, a.offset, a.type);
    }
  }
}
function Iem(t, e, n, i, r, s) {
  if (t === null || n === null || !M0i(r, t, n)) return null;
  const o = Cem(t, e, Pc(s) ? s.anchor : null, r);
  if (o === null) return null;
  const a = Cem(n, i, Pc(s) ? s.focus : null, r);
  if (a === null) return null;
  if (o.type === "element" && a.type === "element") {
    const l = WEn(t),
      c = WEn(n);
    if (CM(l) && CM(c)) return null;
  }
  return Eem(o, a, s), [o, a];
}
function lja(t) {
  return Kc(t) && !t.isInline();
}
function xem(t, e, n, i, r, s) {
  const o = Sot(),
    a = new KEn(cqe(t, e, r), cqe(n, i, s), 0, "");
  return a.dirty = !0, o._selection = a, a;
}
function cja() {
  const t = cqe("root", 0, "element"),
    e = cqe("root", 0, "element");
  return new KEn(t, e, 0, "");
}
function uja() {
  return new Uja(new Set());
}
function __k() {
  const t = cqe("root", 0, "element"),
    e = cqe("root", 0, "element");
  return new jja("root", t, e);
}
function b_k(t) {
  const n = t.getEditorState()._selection,
    i = kot(t);
  return upe(n) || hqt(n) ? n.clone() : dja(n, i, t);
}
function dja(t, e, n) {
  const i = n._window;
  if (i === null) return null;
  const r = i.event,
    s = r ? r.type : void 0,
    o = s === "selectionchange",
    a = !t_k() && (o || s === "beforeinput" || s === "compositionstart" || s === "compositionend" || s === "click" && r && r.detail === 3 || s === "drop" || s === void 0);
  let l, c, u, d;
  if (!Pc(t) || a) {
    if (e === null) return null;
    if (l = e.anchorNode, c = e.focusNode, u = e.anchorOffset, d = e.focusOffset, o && Pc(t) && !M0i(n, l, c)) return t.clone();
  } else return t.clone();
  const h = Iem(l, u, c, d, n, t);
  if (h === null) return null;
  const [p, f] = h;
  return new KEn(p, f, Pc(t) ? t.format : 0, Pc(t) ? t.style : "");
}
function ku() {
  return Sot()._selection;
}
function oQr() {
  return h$()._editorState._selection;
}
function aQr(t, e, n, i = 1) {
  const r = t.anchor,
    s = t.focus,
    o = r.getNode(),
    a = s.getNode();
  if (!e.is(o) && !e.is(a)) return;
  const l = e.__key;
  if (t.isCollapsed()) {
    const c = r.offset;
    if (n <= c && i > 0 || n < c && i < 0) {
      const u = Math.max(0, c + i);
      r.set(l, u, "element"), s.set(l, u, "element"), Aem(t);
    }
  } else {
    const c = t.isBackward(),
      u = c ? s : r,
      d = u.getNode(),
      h = c ? r : s,
      p = h.getNode();
    if (e.is(d)) {
      const f = u.offset;
      (n <= f && i > 0 || n < f && i < 0) && u.set(l, Math.max(0, f + i), "element");
    }
    if (e.is(p)) {
      const f = h.offset;
      (n <= f && i > 0 || n < f && i < 0) && h.set(l, Math.max(0, f + i), "element");
    }
  }
  Aem(t);
}
function Aem(t) {
  const e = t.anchor,
    n = e.offset,
    i = t.focus,
    r = i.offset,
    s = e.getNode(),
    o = i.getNode();
  if (t.isCollapsed()) {
    if (!Kc(s)) return;
    const a = s.getChildrenSize(),
      l = n >= a,
      c = l ? s.getChildAtIndex(a - 1) : s.getChildAtIndex(n);
    if (Au(c)) {
      let u = 0;
      l && (u = c.getTextContentSize()), e.set(c.__key, u, "text"), i.set(c.__key, u, "text");
    }
    return;
  }
  if (Kc(s)) {
    const a = s.getChildrenSize(),
      l = n >= a,
      c = l ? s.getChildAtIndex(a - 1) : s.getChildAtIndex(n);
    if (Au(c)) {
      let u = 0;
      l && (u = c.getTextContentSize()), e.set(c.__key, u, "text");
    }
  }
  if (Kc(o)) {
    const a = o.getChildrenSize(),
      l = r >= a,
      c = l ? o.getChildAtIndex(a - 1) : o.getChildAtIndex(r);
    if (Au(c)) {
      let u = 0;
      l && (u = c.getTextContentSize()), i.set(c.__key, u, "text");
    }
  }
}
function y_k(t, e) {
  const i = e.getEditorState()._selection,
    r = t._selection;
  if (Pc(r)) {
    const s = r.anchor,
      o = r.focus;
    let a;
    if (s.type === "text" && (a = s.getNode(), a.selectionTransform(i, r)), o.type === "text") {
      const l = o.getNode();
      a !== l && l.selectionTransform(i, r);
    }
  }
}
function lQr(t, e, n, i, r) {
  let s = null,
    o = 0,
    a = null;
  i !== null ? (s = i.__key, Au(i) ? (o = i.getTextContentSize(), a = "text") : Kc(i) && (o = i.getChildrenSize(), a = "element")) : r !== null && (s = r.__key, Au(r) ? a = "text" : Kc(r) && (a = "element")), s !== null && a !== null ? t.set(s, o, a) : (o = e.getIndexWithinParent(), o === -1 && (o = n.getChildrenSize()), t.set(n.__key, o, "element"));
}
function Rem(t, e, n, i, r) {
  t.type === "text" ? (t.key = n, e || (t.offset += r)) : t.offset > i.getIndexWithinParent() && (t.offset -= 1);
}
function S_k(t, e, n, i, r, s, o) {
  const a = i.anchorNode,
    l = i.focusNode,
    c = i.anchorOffset,
    u = i.focusOffset,
    d = document.activeElement;
  if (r.has("collaboration") && d !== s || d !== null && pja(d) || r.has("preserve-focus") || d !== null && !s.contains(d) && (d.tagName === "INPUT" || d.tagName === "TEXTAREA" || d.isContentEditable === !0 || d.closest('[contenteditable="true"]') !== null)) return;
  if (!Pc(e)) {
    t !== null && M0i(n, a, l) && i.removeAllRanges();
    return;
  }
  const h = e.anchor,
    p = e.focus,
    f = h.key,
    g = p.key,
    _ = hQr(n, f),
    b = hQr(n, g),
    y = h.offset,
    S = p.offset,
    k = e.format,
    w = e.style,
    T = e.isCollapsed();
  let I = _,
    A = b,
    P = !1;
  if (h.type === "text") {
    I = cQr(_);
    const M = h.getNode();
    P = M.getFormat() !== k || M.getStyle() !== w;
  } else Pc(t) && t.anchor.type === "text" && (P = !0);
  if (p.type === "text" && (A = cQr(b)), !(I === null || A === null) && (T && (t === null || P || Pc(t) && (t.format !== k || t.style !== w)) && Zvk(k, w, y, f, performance.now()), !(c === y && u === S && a === I && l === A && !(i.type === "Range" && T) && ((d === null || !s.contains(d)) && s.focus({
    preventScroll: !0
  }), h.type !== "element")))) {
    try {
      i.setBaseAndExtent(I, y, A, S);
    } catch {}
    if (!r.has("skip-scroll-into-view") && e.isCollapsed() && s !== null && s === document.activeElement) {
      const M = e instanceof KEn && e.anchor.type === "element" ? I.childNodes[y] || null : i.rangeCount > 0 ? i.getRangeAt(0) : null;
      if (M !== null) {
        let N;
        if (M instanceof Text) {
          const O = document.createRange();
          O.selectNode(M), N = O.getBoundingClientRect();
        } else N = M.getBoundingClientRect();
        fbk(n, N, s);
      }
    }
    Qvk();
  }
}
function $En(t, e) {
  let n = ku();
  return n === null && (n = fg().selectEnd()), n.insertNodes(t, e);
}
function k_k(t, e, n) {
  const i = [];
  let r = null,
    s = null;
  function o(c, u, d) {
    const h = {
        cell: d,
        startColumn: u,
        startRow: c
      },
      p = d.__rowSpan,
      f = d.__colSpan;
    for (let g = 0; g < p; g++) {
      i[c + g] === void 0 && (i[c + g] = []);
      for (let _ = 0; _ < f; _++) i[c + g][u + _] = h;
    }
    e.is(d) && (r = h), n.is(d) && (s = h);
  }
  function a(c, u) {
    return i[c] === void 0 || i[c][u] === void 0;
  }
  const l = t.getChildren();
  for (let c = 0; c < l.length; c++) {
    const u = l[c];
    Tf(fqt(u), "Expected GridNode children to be GridRowNode");
    const d = u.getChildren();
    let h = 0;
    for (const p of d) {
      for (Tf(iPe(p), "Expected GridRowNode children to be GridCellNode"); !a(c, h);) h++;
      o(c, h, p), h += p.__colSpan;
    }
  }
  return Tf(r !== null, "Anchor not found in Grid"), Tf(s !== null, "Focus not found in Grid"), [i, r, s];
}
function HEn() {
  return fpe || aX !== null && aX._readOnly;
}
function dpe() {
  fpe && Tf(!1, "Cannot use method in read-only mode.");
}
function Pem() {
  G0i > 99 && Tf(!1, "One or more transforms are endlessly triggering additional transforms. May have encountered infinite recursion caused by transforms that have their preconditions too lose and/or conflict with each other.");
}
function Sot() {
  return aX === null && Tf(!1, "Unable to find an active editor state. State helpers or node methods can only be used synchronously during the callback of editor.update() or editorState.read()."), aX;
}
function h$() {
  return lX === null && Tf(!1, "Unable to find an active editor. This method can only be used synchronously during the callback of editor.update()."), lX;
}
function Mem() {
  return lX;
}
function Dem(t, e, n) {
  const i = e.__type,
    r = M_k(t, i);
  let s = n.get(i);
  s === void 0 && (s = Array.from(r.transforms), n.set(i, s));
  const o = s.length;
  for (let a = 0; a < o && (s[a](e), !!e.isAttached()); a++);
}
function Nem(t, e) {
  return t !== void 0 && t.__key !== e && t.isAttached();
}
function w_k(t, e) {
  const n = e._dirtyLeaves,
    i = t._nodeMap;
  for (const r of n) {
    const s = i.get(r);
    Au(s) && s.isAttached() && s.isSimpleText() && !s.isUnmergeable() && hem(s);
  }
}
function C_k(t, e) {
  const n = e._dirtyLeaves,
    i = e._dirtyElements,
    r = t._nodeMap,
    s = bCt(),
    o = new Map();
  let a = n,
    l = a.size,
    c = i,
    u = c.size;
  for (; l > 0 || u > 0;) {
    if (l > 0) {
      e._dirtyLeaves = new Set();
      for (const d of a) {
        const h = r.get(d);
        Au(h) && h.isAttached() && h.isSimpleText() && !h.isUnmergeable() && hem(h), h !== void 0 && Nem(h, s) && Dem(e, h, o), n.add(d);
      }
      if (a = e._dirtyLeaves, l = a.size, l > 0) {
        G0i++;
        continue;
      }
    }
    e._dirtyLeaves = new Set(), e._dirtyElements = new Map();
    for (const d of c) {
      const h = d[0],
        p = d[1];
      if (h !== "root" && !p) continue;
      const f = r.get(h);
      f !== void 0 && Nem(f, s) && Dem(e, f, o), i.set(h, p);
    }
    a = e._dirtyLeaves, l = a.size, c = e._dirtyElements, u = c.size, G0i++;
  }
  e._dirtyLeaves = n, e._dirtyElements = i;
}
function T_k(t) {
  return hja(t, h$()._nodes);
}