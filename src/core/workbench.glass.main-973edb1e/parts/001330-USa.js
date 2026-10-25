function USa(t) {
  const e = sae(67),
    {
      leftChildren: n,
      rightChildren: i,
      className: r,
      style: s,
      fontSizePx: o,
      gutterFontSizePx: a,
      lineHeightPx: l,
      showScrollbar: c,
      tabSize: u,
      minHeight: d,
      scrollableRef: h,
      wordWrap: p,
      splitOverlayPane: f,
      splitOverlayContentClassName: g,
      splitOverlayChildren: _,
      stylexStyles: b
    } = t,
    y = Rrt(null),
    S = Rrt(null);
  let k;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (k = () => {
    y.current && S.current && (S.current.scrollLeft = y.current.scrollLeft);
  }, e[0] = k) : k = e[0];
  const w = k;
  let T;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (T = () => {
    y.current && S.current && (y.current.scrollLeft = S.current.scrollLeft);
  }, e[1] = T) : T = e[1];
  const I = T;
  let A;
  e[2] !== r || e[3] !== o || e[4] !== a || e[5] !== l || e[6] !== d || e[7] !== c || e[8] !== s || e[9] !== b?.root || e[10] !== u ? (A = yr({
    rootClass: "ui-default-diff",
    stylexStyles: [yQh({
      split: !0,
      hideScrollbar: !c
    }), b?.root],
    className: r,
    style: rZh({
      tabSize: u,
      minHeight: d,
      style: s,
      fontSizePx: o,
      gutterFontSizePx: a,
      lineHeightPx: l
    })
  }), e[2] = r, e[3] = o, e[4] = a, e[5] = l, e[6] = d, e[7] = c, e[8] = s, e[9] = b?.root, e[10] = u, e[11] = A) : A = e[11];
  const P = A;
  let M, N, O, U, j, $, H, W, z, K, G, Y;
  if (e[12] !== n || e[13] !== P.className || e[14] !== P.style || e[15] !== h || e[16] !== c || e[17] !== _ || e[18] !== g || e[19] !== f || e[20] !== b?.content || e[21] !== p) {
    const re = yn(cQ1()),
      se = yn(AQh({
        second: !1
      }));
    O = yn(AQh({
      second: !0
    }));
    let oe, le;
    e[34] !== g || e[35] !== f || e[36] !== b?.content || e[37] !== p ? (M = yn(SQh({
      wordWrap: !!p,
      inSplitPane: !0
    }), b?.content), oe = pi("ui-default-diff__content", M.className, f === "left" ? g : void 0), le = pi("ui-default-diff__content", M.className, f === "right" ? g : void 0), e[34] = g, e[35] = f, e[36] = b?.content, e[37] = p, e[38] = M, e[39] = oe, e[40] = le) : (M = e[38], oe = e[39], le = e[40]), N = le, G = h, Y = P.className, U = c ? void 0 : "", j = c ? void 0 : "none", $ = P.style, W = pi("ui-default-diff__split-panes", re.className), z = re.style;
    const ce = f === "left" ? _ : null;
    e[41] !== M.style || e[42] !== n || e[43] !== oe || e[44] !== ce ? (K = qS("div", {
      className: pi("ui-default-diff__split-pane", se.className),
      ref: y,
      onScroll: w,
      style: se.style,
      children: X8("div", {
        className: oe,
        style: M.style,
        children: [n, ce]
      })
    }), e[41] = M.style, e[42] = n, e[43] = oe, e[44] = ce, e[45] = K) : K = e[45], H = pi("ui-default-diff__split-pane", O.className), e[12] = n, e[13] = P.className, e[14] = P.style, e[15] = h, e[16] = c, e[17] = _, e[18] = g, e[19] = f, e[20] = b?.content, e[21] = p, e[22] = M, e[23] = N, e[24] = O, e[25] = U, e[26] = j, e[27] = $, e[28] = H, e[29] = W, e[30] = z, e[31] = K, e[32] = G, e[33] = Y;
  } else M = e[22], N = e[23], O = e[24], U = e[25], j = e[26], $ = e[27], H = e[28], W = e[29], z = e[30], K = e[31], G = e[32], Y = e[33];
  const Q = f === "right" ? _ : null;
  let X;
  e[46] !== M.style || e[47] !== i || e[48] !== N || e[49] !== Q ? (X = X8("div", {
    className: N,
    style: M.style,
    children: [i, Q]
  }), e[46] = M.style, e[47] = i, e[48] = N, e[49] = Q, e[50] = X) : X = e[50];
  let ee;
  e[51] !== O.style || e[52] !== X || e[53] !== H ? (ee = qS("div", {
    className: H,
    ref: S,
    onScroll: I,
    style: O.style,
    children: X
  }), e[51] = O.style, e[52] = X, e[53] = H, e[54] = ee) : ee = e[54];
  let te;
  e[55] !== ee || e[56] !== W || e[57] !== z || e[58] !== K ? (te = X8("div", {
    className: W,
    style: z,
    children: [K, ee]
  }), e[55] = ee, e[56] = W, e[57] = z, e[58] = K, e[59] = te) : te = e[59];
  let ie;
  return e[60] !== U || e[61] !== j || e[62] !== $ || e[63] !== te || e[64] !== G || e[65] !== Y ? (ie = qS("div", {
    ref: G,
    className: Y,
    "data-hide-scrollbar": U,
    "data-native-scrollbar": j,
    style: $,
    children: te
  }), e[60] = U, e[61] = j, e[62] = $, e[63] = te, e[64] = G, e[65] = Y, e[66] = ie) : ie = e[66], ie;
}
function sZh(t, e) {
  const n = [...e].sort((r, s) => r.startColumn - s.startColumn),
    i = [];
  for (const r of t) {
    const s = r.col,
      o = r.col + r.content.length,
      a = n.filter(c => c.startColumn - 1 < o && c.endColumn - 1 > s);
    if (a.length === 0) {
      i.push({
        ...r,
        highlighted: !1
      });
      continue;
    }
    let l = s;
    for (const c of a) {
      const u = c.startColumn - 1,
        d = c.endColumn - 1;
      u > l && i.push({
        content: r.content.slice(l - s, u - s),
        color: r.color,
        className: r.className,
        fontStyle: r.fontStyle,
        col: l,
        highlighted: !1
      });
      const h = Math.max(u, l),
        p = Math.min(d, o);
      p > h && i.push({
        content: r.content.slice(h - s, p - s),
        color: r.color,
        className: r.className,
        fontStyle: r.fontStyle,
        col: h,
        highlighted: !0
      }), l = Math.max(l, p);
    }
    l < o && i.push({
      content: r.content.slice(l - s),
      color: r.color,
      className: r.className,
      fontStyle: r.fontStyle,
      col: l,
      highlighted: !1
    });
  }
  return jSa(i), i;
}
function jSa(t) {
  for (let e = 0; e < t.length; e++) {
    const n = t[e];
    if (!n.highlighted) {
      n.runStart = !1, n.runEnd = !1;
      continue;
    }
    n.runStart = e === 0 || !t[e - 1].highlighted, n.runEnd = e === t.length - 1 || !t[e + 1].highlighted;
  }
}
function oZh(t) {
  switch (t) {
    case "added":
      return "ui-default-diff__inline--added";
    case "removed":
      return "ui-default-diff__inline--removed";
    case "unchanged":
      return "";
    default:
      {
        const e = t;
        return "";
      }
  }
}
function aZh(t) {
  return {
    base: yn(z9r({
      type: t
    })),
    runStart: yn(z9r({
      type: t,
      runStart: !0
    })),
    runEnd: yn(z9r({
      type: t,
      runEnd: !0
    })),
    runStartEnd: yn(z9r({
      type: t,
      runStart: !0,
      runEnd: !0
    }))
  };
}
function YQ1(t, e) {
  return e.runStart && e.runEnd ? t.runStartEnd : e.runStart ? t.runStart : e.runEnd ? t.runEnd : t.base;
}
function lZh(t, e, n) {
  const i = t.highlighted && n ? YQ1(n, t) : null;
  return qS("span", {
    className: pi(t.className, t.highlighted && e, i?.className),
    style: {
      color: t.color,
      ...x5r(t.fontStyle),
      ...(i ? i.style : void 0)
    },
    children: t.content
  }, t.col);
}
function $Sa(t, e, n, i) {
  if (!i) return t.map(a => lZh(a, e, n));
  const r = kSa.splitTokensAtBreakOffsets(t, i.breakOffsets);
  jSa(r.flat());
  const s = yn(eQ1()),
    o = i.indentColumns > 0 ? {
      ...s.style,
      paddingLeft: `${i.indentColumns}ch`
    } : s.style;
  return r.map((a, l) => qS("span", {
    className: pi("ui-default-diff__wrap-row", s.className),
    style: l > 0 ? o : s.style,
    children: a.map(c => lZh(c, e, n))
  }, l));
}
function cZh(t) {
  const e = sae(11),
    {
      plusDragActive: n,
      onMouseDown: i,
      placement: r
    } = t;
  let s, o, a;
  e[0] !== r || e[1] !== n ? (s = yn(ZX1({
    placement: r,
    dragActive: n
  })), o = "Select line range", a = pi("ui-default-diff__add-line", n && "ui-default-diff__add-line--drag-active", s.className), e[0] = r, e[1] = n, e[2] = s, e[3] = o, e[4] = a) : (s = e[2], o = e[3], a = e[4]);
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = qS($t, {
    "aria-hidden": !0,
    name: "plus",
    size: 11,
    rootStyle: vZh.icon
  }), e[5] = l) : l = e[5];
  let c;
  return e[6] !== i || e[7] !== s.style || e[8] !== o || e[9] !== a ? (c = qS("button", {
    "aria-label": o,
    className: a,
    onMouseDown: i,
    style: s.style,
    type: "button",
    children: l
  }), e[6] = i, e[7] = s.style, e[8] = o, e[9] = a, e[10] = c) : c = e[10], c;
}
function uZh(t) {
  return `
[${t} ${t === 1 ? "line" : "lines"} collapsed]

`;
}
function XQ1(t) {
  switch (t) {
    case "idle":
      return "More unmodified lines";
    case "loading":
      return "Loading unmodified lines\u2026";
    case "failed":
      return "Couldn't load unmodified lines. Click to retry.";
    case "unavailable":
      return "Unmodified lines aren't available";
  }
}
function dZh(t) {
  return t !== void 0 && t > 1 ? {
    minHeight: `calc(var(--ui-default-diff-line-height) * ${t})`
  } : void 0;
}
function HSa(t, e, n, i, r) {
  const s = t.originalTokenLineNumber ?? t.originalLineNumber,
    o = t.modifiedTokenLineNumber ?? t.modifiedLineNumber,
    a = e === "left" ? `orig:${s}` : `mod:${o}`;
  return n?.has(a) ? n.get(a) : r?.has(a) ? r.get(a) : i?.has(a) ? i.get(a) : [{
    content: t.content,
    col: 0
  }];
}
function WSa(t, e, n, i) {
  const r = t.originalTokenLineNumber ?? t.originalLineNumber,
    s = t.modifiedTokenLineNumber ?? t.modifiedLineNumber,
    o = e === "left" && t.type !== "added" || e === "unified" && t.type === "removed",
    a = e === "right" && t.type !== "removed" || e === "unified" && t.type !== "removed";
  o && r !== void 0 && n.set(r, t.content), a && s !== void 0 && i.set(s, t.content);
}
function QQ1(t) {
  const e = new Map(),
    n = new Map();
  for (const i of t) {
    const r = i.item;
    if (!kw(r)) if ("left" in r) {
      const s = r;
      s.left && WSa(s.left, "left", e, n), s.right && WSa(s.right, "right", e, n);
    } else WSa(r, "unified", e, n);
  }
  return {
    original: [...e.keys()].sort((i, r) => i - r),
    modified: [...n.keys()].sort((i, r) => i - r),
    originalText: e,
    modifiedText: n
  };
}
function hZh(t) {
  const e = I_a();
  return t ?? e.lineTokenizer;
}
function tBr(t) {
  const e = sae(24),
    {
      lineTokenizer: n,
      entries: i,
      original: r,
      modified: s,
      language: o,
      existingLineTokens: a,
      enabled: l
    } = t,
    c = l === void 0 ? !0 : l,
    u = hZh(n),
    [d, h] = P$t(null);
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = new Map(), e[0] = p) : p = e[0];
  const f = Rrt(p);
  let g;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (g = new Set(), e[1] = g) : g = e[1];
  const _ = Rrt(g),
    b = Rrt(0);
  let y;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (y = new Map(), e[2] = y) : y = e[2];
  const S = Rrt(y);
  let k;
  e[3] !== o || e[4] !== u ? (k = {
    lineTokenizer: u,
    language: o
  }, e[3] = o, e[4] = u, e[5] = k) : k = e[5];
  const w = Rrt(k);
  let T;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (T = () => {
    h(O => O !== null && O.size === f.current.size ? O : new Map(f.current));
  }, e[6] = T) : T = e[6];
  const I = T;
  let A;
  e[7] !== o || e[8] !== u ? (A = () => {
    b.current = b.current + 1;
    const O = w.current;
    w.current = {
      lineTokenizer: u,
      language: o
    };
    const U = new Map();
    if (O.lineTokenizer === u && O.language === o) for (const j of f.current.values()) U.set(j.map(ZQ1).join(""), j);
    S.current = U, f.current = new Map(), _.current = new Set(), h(null);
  }, e[7] = o, e[8] = u, e[9] = A) : A = e[9];
  let P;
  e[10] !== o || e[11] !== u || e[12] !== s || e[13] !== r ? (P = [u, r, s, o], e[10] = o, e[11] = u, e[12] = s, e[13] = r, e[14] = P) : P = e[14], J9r(A, P);
  let M, N;
  return e[15] !== c || e[16] !== i || e[17] !== a || e[18] !== o || e[19] !== u || e[20] !== s || e[21] !== r ? (N = () => {
    if (!c || !u) return;
    const O = QQ1(i),
      U = S.current;
    let j = !1;
    const $ = (X, ee) => {
        if (a?.has(X) || _.current.has(X)) return !1;
        const te = U.get(ee);
        return te === void 0 ? !0 : (f.current.set(X, te), _.current.add(X), j = !0, !1);
      },
      H = O.original.filter(X => $(`orig:${X}`, O.originalText.get(X))),
      W = O.modified.filter(X => $(`mod:${X}`, O.modifiedText.get(X)));
    if (H.length === 0 && W.length === 0) {
      f.current.size > 0 && I();
      return;
    }
    j && I();
    for (const X of H) _.current.add(`orig:${X}`);
    for (const X of W) _.current.add(`mod:${X}`);
    let z = !1,
      K = !1;
    const G = b.current,
      Y = () => {
        if (G === b.current) {
          for (const X of H) _.current.delete(`orig:${X}`);
          for (const X of W) _.current.delete(`mod:${X}`);
        }
      },
      Q = (X, ee) => {
        if (G === b.current) {
          for (const te of H) X.has(te) || _.current.delete(`orig:${te}`);
          for (const te of W) ee.has(te) || _.current.delete(`mod:${te}`);
        }
      };
    return Promise.all([H.length > 0 ? u({
      language: o,
      text: r,
      lineNumbers: H
    }) : Promise.resolve(new Map()), W.length > 0 ? u({
      language: o,
      text: s,
      lineNumbers: W
    }) : Promise.resolve(new Map())]).then(X => {
      const [ee, te] = X;
      if (K = !0, !(z || G !== b.current)) {
        for (const [ie, re] of ee) f.current.set(`orig:${ie}`, re);
        for (const [ie, re] of te) f.current.set(`mod:${ie}`, re);
        Q(ee, te), I();
      }
    }).catch(() => {
      K = !0, Y();
    }), () => {
      z = !0, K || Y();
    };
  }, M = [c, u, i, r, s, o, a, I], e[15] = c, e[16] = i, e[17] = a, e[18] = o, e[19] = u, e[20] = s, e[21] = r, e[22] = M, e[23] = N) : (M = e[22], N = e[23]), J9r(N, M), d;
}
function ZQ1(t) {
  return t.content;
}
function nBr(t) {
  const e = sae(56),
    {
      original: n,
      modified: i,
      language: r,
      contextLines: s,
      showLineNumbers: o,
      showPlusMinus: a,
      coloredLineNumbers: l,
      precomputedDiff: c,
      precomputedLineTokens: u,
      lineTokenizer: d,
      showAccentStrip: h,
      tabSize: p,
      maxLines: f,
      className: g,
      style: _,
      showScrollbar: b,
      sync: y,
      expandableUnchanged: S,
      onRequestExpandUnchanged: k,
      unloadedUnchangedEdges: w,
      unloadedUnchangedFetchState: T,
      wordWrap: I,
      viewMode: A,
      minSplitViewWidth: P,
      ignoreWhitespace: M
    } = t,
    N = s === void 0 ? 3 : s,
    O = o === void 0 ? !1 : o,
    U = a === void 0 ? !0 : a,
    j = l === void 0 ? !1 : l,
    $ = h === void 0 ? !0 : h,
    H = p === void 0 ? 4 : p,
    W = b === void 0 ? !1 : b,
    z = y === void 0 ? !1 : y,
    K = S === void 0 ? !1 : S,
    G = T === void 0 ? "idle" : T,
    Y = I === void 0 ? !1 : I,
    Q = A === void 0 ? "unified" : A,
    X = M === void 0 ? !1 : M,
    ee = K || k !== void 0,
    te = I_a(),
    ie = d ?? te.lineTokenizer,
    re = !z && !u && ie === void 0 ? te.offThread : void 0,
    se = oWh(te, r, z);
  let oe;
  e[0] !== X || e[1] !== i || e[2] !== n || e[3] !== c ? (oe = c ? null : p2e(n, i, {
    ignoreWhitespace: X
  }), e[0] = X, e[1] = i, e[2] = n, e[3] = c, e[4] = oe) : oe = e[4];
  const ce = c ?? oe;
  let ae;
  e: {
    if (!X || !c) {
      ae = ce;
      break e;
    }
    let qe;
    e[5] !== ce.lines ? (qe = O9r(ce.lines), e[5] = ce.lines, e[6] = qe) : qe = e[6], ae = qe;
  }
  const de = ae;
  let ue;
  e[7] !== de.lines ? (ue = KQ1(de.lines), e[7] = de.lines, e[8] = ue) : ue = e[8];
  const pe = `${ue}ch`;
  let me;
  e[9] !== _ || e[10] !== pe ? (me = {
    ..._,
    "--ui-default-diff-line-number-width": pe
  }, e[9] = _, e[10] = pe, e[11] = me) : me = e[11];
  const fe = me;
  let be;
  e[12] !== N || e[13] !== de.lines ? (be = Ckn(de.lines, N), e[12] = N, e[13] = de.lines, e[14] = be) : be = e[14];
  const ge = be;
  let _e;
  e: {
    if (f !== void 0 && f < ge.length) {
      let qe;
      e[15] !== ge || e[16] !== f ? (qe = ge.slice(0, f), e[15] = ge, e[16] = f, e[17] = qe) : qe = e[17], _e = qe;
      break e;
    }
    _e = ge;
  }
  const Ee = _e;
  let ye;
  e: {
    if (!z) {
      ye = null;
      break e;
    }
    let qe;
    if (e[18] !== Ee || e[19] !== i || e[20] !== n || e[21] !== se) {
      qe = new Map();
      const Ue = [];
      let Pe = [];
      for (const Oe of Ee) kw(Oe) ? Pe.length > 0 && (Ue.push(Pe), Pe = []) : Pe.push(Oe);
      Pe.length > 0 && Ue.push(Pe);
      for (const Oe of Ue) {
        let Je = 1 / 0,
          it = 0,
          rt = 1 / 0,
          Ke = 0;
        for (const ct of Oe) {
          const ht = ct.originalTokenLineNumber ?? ct.originalLineNumber,
            xe = ct.modifiedTokenLineNumber ?? ct.modifiedLineNumber;
          ct.type !== "added" && ht !== void 0 && (ht < Je && (Je = ht), ht > it && (it = ht)), ct.type !== "removed" && xe !== void 0 && (xe < rt && (rt = xe), xe > Ke && (Ke = xe));
        }
        const nt = it > 0 ? se(iZh(n, Je, it)) : null,
          ze = Ke > 0 ? se(iZh(i, rt, Ke)) : null;
        for (const ct of Oe) if (ct.type === "removed") {
          const ht = ct.originalTokenLineNumber ?? ct.originalLineNumber;
          if (ht === void 0 || !nt) continue;
          const xe = `orig:${ht}`;
          qe.has(xe) || qe.set(xe, nt[ht - Je] ?? [{
            content: ct.content,
            col: 0
          }]);
        } else {
          const ht = ct.modifiedTokenLineNumber ?? ct.modifiedLineNumber;
          if (ht === void 0 || !ze) continue;
          const xe = `mod:${ht}`;
          qe.has(xe) || qe.set(xe, ze[ht - rt] ?? [{
            content: ct.content,
            col: 0
          }]);
        }
      }
      e[18] = Ee, e[19] = i, e[20] = n, e[21] = se, e[22] = qe;
    } else qe = e[22];
    ye = qe;
  }
  const Te = ye,
    [Ce, De] = P$t(null);
  let Re, Me;
  e[23] !== r || e[24] !== ie || e[25] !== i || e[26] !== re || e[27] !== n || e[28] !== u || e[29] !== z ? (Re = () => {
    if (z || u || ie) {
      De(null);
      return;
    }
    let qe = !1;
    if (De(null), re !== void 0) return Promise.all([re.tokenize(n, r), re.tokenize(i, r)]).then(Ue => {
      const [Pe, Oe] = Ue;
      if (qe) return;
      const Je = new Map();
      for (let it = 0; it < Pe.length; it++) Je.set(`orig:${it + 1}`, Pe[it] ?? [{
        content: "",
        col: 0
      }]);
      for (let it = 0; it < Oe.length; it++) Je.set(`mod:${it + 1}`, Oe[it] ?? [{
        content: "",
        col: 0
      }]);
      De(Je);
    }).catch(() => {
      qe || De(null);
    }), () => {
      qe = !0;
    };
  }, Me = [z, n, i, r, u, ie, re], e[23] = r, e[24] = ie, e[25] = i, e[26] = re, e[27] = n, e[28] = u, e[29] = z, e[30] = Re, e[31] = Me) : (Re = e[30], Me = e[31]), J9r(Re, Me);
  let Fe;
  if (e[32] !== ee || e[33] !== Ee || e[34] !== w) {
    if (Fe = [], w === "before" || w === "both") {
      let qe;
      e[36] === Symbol.for("react.memo_cache_sentinel") ? (qe = {
        key: "collapsed-unloaded-before",
        item: {
          type: "collapsed",
          lineCount: 0,
          originalStartLine: 1,
          modifiedStartLine: 1,
          linesStartIndex: -1,
          linesEndIndex: -1,
          unloadedEdge: "before"
        }
      }, e[36] = qe) : qe = e[36], Fe.push(qe);
    }
    for (let qe = 0; qe < Ee.length; qe++) {
      const Ue = Ee[qe];
      if (kw(Ue)) {
        if ((qe === 0 || qe === Ee.length - 1) && !ee) continue;
        Fe.push({
          key: `collapsed-${Ue.originalStartLine}-${Ue.modifiedStartLine}-${Ue.lineCount}`,
          item: Ue
        });
        continue;
      }
      const Pe = Ue;
      Fe.push({
        key: `${qe}-${Pe.type}-${Pe.originalLineNumber ?? "x"}-${Pe.modifiedLineNumber ?? "x"}`,
        item: Pe
      });
    }
    if (w === "after" || w === "both") {
      let qe;
      e[37] === Symbol.for("react.memo_cache_sentinel") ? (qe = {
        key: "collapsed-unloaded-after",
        item: {
          type: "collapsed",
          lineCount: 0,
          originalStartLine: 1,
          modifiedStartLine: 1,
          linesStartIndex: -1,
          linesEndIndex: -1,
          unloadedEdge: "after"
        }
      }, e[37] = qe) : qe = e[37], Fe.push(qe);
    }
    e[32] = ee, e[33] = Ee, e[34] = w, e[35] = Fe;
  } else Fe = e[35];
  const we = Fe,
    $e = k ? G : "unavailable";
  let Le;
  return e[38] !== Ce || e[39] !== g || e[40] !== j || e[41] !== de.lines || e[42] !== P || e[43] !== u || e[44] !== we || e[45] !== fe || e[46] !== $ || e[47] !== O || e[48] !== U || e[49] !== W || e[50] !== $e || e[51] !== H || e[52] !== Q || e[53] !== Te || e[54] !== Y ? (Le = {
    renderItems: we,
    diffLines: de.lines,
    visibleLineTokens: Te,
    asyncLineTokens: Ce,
    precomputedLineTokens: u,
    showLineNumbers: O,
    showPlusMinus: U,
    coloredLineNumbers: j,
    showAccentStrip: $,
    tabSize: H,
    className: g,
    style: fe,
    showScrollbar: W,
    wordWrap: Y,
    viewMode: Q,
    minSplitViewWidth: P,
    unloadedUnchangedFetchState: $e
  }, e[38] = Ce, e[39] = g, e[40] = j, e[41] = de.lines, e[42] = P, e[43] = u, e[44] = we, e[45] = fe, e[46] = $, e[47] = O, e[48] = U, e[49] = W, e[50] = $e, e[51] = H, e[52] = Q, e[53] = Te, e[54] = Y, e[55] = Le) : Le = e[55], Le;
}
function GSa(t, e, n) {
  if (e.size === 0) return t;
  const i = [];
  for (const r of t) {
    const s = e.get(r.key);
    if (!s || !kw(r.item)) {
      i.push(r);
      continue;
    }
    const o = r.item;
    if (o.linesStartIndex < 0 || o.linesEndIndex > n.length) {
      i.push(r);
      continue;
    }
    const a = Math.min(o.linesStartIndex + s.fromTop, o.linesEndIndex),
      l = Math.max(o.linesEndIndex - s.fromBottom, a),
      c = l - a;
    for (let u = o.linesStartIndex; u < a; u++) {
      const d = n[u];
      i.push({
        key: `exp-top-${u}-${d.originalLineNumber ?? "x"}-${d.modifiedLineNumber ?? "x"}`,
        item: d,
        rowIndex: -1
      });
    }
    c > 0 && i.push({
      key: r.key,
      item: {
        ...o,
        lineCount: c,
        linesStartIndex: a,
        linesEndIndex: l
      },
      rowIndex: -1
    });
    for (let u = l; u < o.linesEndIndex; u++) {
      const d = n[u];
      i.push({
        key: `exp-bot-${u}-${d.originalLineNumber ?? "x"}-${d.modifiedLineNumber ?? "x"}`,
        item: d,
        rowIndex: -1
      });
    }
  }
  return i;
}
function JQ1(t, e) {
  const n = e === "before" ? t[0] : t[t.length - 1];
  return n && kw(n.item) && n.item.unloadedEdge === void 0 ? n : void 0;
}
function qSa(t, e, n, i, r) {
  const s = sae(57);
  let o;
  s[0] !== i ? (o = () => new D5e(i), s[0] = i, s[1] = o) : o = s[1];
  const [a, l] = P$t(o),
    [c, u] = P$t();
  let d;
  s[2] !== n || s[3] !== t ? (d = n ? Kkt.autoRevealRanges(t) : D5e.empty(), s[2] = n, s[3] = t, s[4] = d) : d = s[4];
  const h = d;
  let p;
  e: {
    if (!n) {
      let le;
      s[5] === Symbol.for("react.memo_cache_sentinel") ? (le = D5e.empty(), s[5] = le) : le = s[5], p = le;
      break e;
    }
    let re, se;
    if (s[6] !== e || s[7] !== re) {
      for (const le of e) le.originalLineNumber !== void 0 && (re === void 0 && (re = le.originalLineNumber), se = le.originalLineNumber);
      s[6] = e, s[7] = re, s[8] = re, s[9] = se;
    } else re = s[8], se = s[9];
    if (re === void 0 || se === void 0) {
      p = h;
      break e;
    }
    let oe;
    s[10] !== h || s[11] !== re || s[12] !== se ? (oe = h.union(new D5e([[re, re], [se, se]])), s[10] = h, s[11] = re, s[12] = se, s[13] = oe) : oe = s[13], p = oe;
  }
  const f = p;
  let g;
  e: {
    if (!n) {
      g = a;
      break e;
    }
    let re;
    if (s[14] !== e || s[15] !== c || s[16] !== t || s[17] !== a) {
      re = c ? a.union(c.ranges) : a;
      for (const oe of c?.edges ?? []) if (!t.some(ce => kw(ce.item) && ce.item.unloadedEdge === oe)) {
        const ce = JQ1(t, oe);
        if (ce && kw(ce.item)) {
          const ae = Kkt.revealedRangeForExpand(ce.item, e, re, oe === "before" ? "down" : "up", M$t);
          ae && (re = re.withRange(ae));
        }
      }
      s[14] = e, s[15] = c, s[16] = t, s[17] = a, s[18] = re;
    } else re = s[18];
    let se;
    s[19] !== re || s[20] !== f ? (se = Kkt.pruneToConnected(re, f), s[19] = re, s[20] = f, s[21] = se) : se = s[21], g = se;
  }
  const _ = g;
  let b;
  s[22] !== c || s[23] !== t ? (b = c !== void 0 && [...c.edges].some(re => t.some(se => kw(se.item) && se.item.unloadedEdge === re)), s[22] = c, s[23] = t, s[24] = b) : b = s[24];
  const S = n && c !== void 0 && !b;
  let k, w;
  s[25] !== _ || s[26] !== S ? (k = () => {
    S && (l(_), u(void 0));
  }, w = [_, S], s[25] = _, s[26] = S, s[27] = k, s[28] = w) : (k = s[27], w = s[28]), J9r(k, w);
  const T = jo(t),
    I = jo(e),
    A = jo(_),
    P = jo(n),
    M = jo(r);
  let N;
  s[29] !== I || s[30] !== P || s[31] !== M || s[32] !== T || s[33] !== A ? (N = (re, se, oe) => {
    const le = T.current.find(de => de.key === re);
    if (!le || !kw(le.item)) return;
    const ce = le.item.unloadedEdge;
    if (ce !== void 0) {
      u(de => ({
        ranges: de?.ranges ?? D5e.empty(),
        edges: new Set(de?.edges).add(ce)
      })), M.current?.();
      return;
    }
    const ae = Kkt.revealedRangeForExpand(le.item, I.current, A.current, se, oe);
    if (ae) {
      if (!P.current) {
        u(de => ({
          ranges: (de?.ranges ?? D5e.empty()).withRange(ae),
          edges: de?.edges ?? new Set()
        })), M.current?.();
        return;
      }
      l(A.current.withRange(ae));
    }
  }, s[29] = I, s[30] = P, s[31] = M, s[32] = T, s[33] = A, s[34] = N) : N = s[34];
  const O = N;
  let U;
  s[35] !== O ? (U = re => O(re, "up", M$t), s[35] = O, s[36] = U) : U = s[36];
  const j = U;
  let $;
  s[37] !== O ? ($ = re => O(re, "down", M$t), s[37] = O, s[38] = $) : $ = s[38];
  const H = $;
  let W;
  s[39] !== O ? (W = re => O(re, "up", Number.MAX_SAFE_INTEGER), s[39] = O, s[40] = W) : W = s[40];
  const z = W;
  let K;
  s[41] !== e || s[42] !== _ || s[43] !== n || s[44] !== t ? (K = n ? Kkt.toExpansionOffsets(t, _, e) : new Map(), s[41] = e, s[42] = _, s[43] = n, s[44] = t, s[45] = K) : K = s[45];
  const G = K;
  let Y;
  s[46] !== e || s[47] !== n || s[48] !== G || s[49] !== t ? (Y = n && G.size > 0 ? GSa(t, G, e) : t, s[46] = e, s[47] = n, s[48] = G, s[49] = t, s[50] = Y) : Y = s[50];
  const Q = Y,
    X = n || r ? j : void 0,
    ee = n || r ? H : void 0,
    te = n || r ? z : void 0;
  let ie;
  return s[51] !== _.ranges || s[52] !== Q || s[53] !== X || s[54] !== ee || s[55] !== te ? (ie = {
    expandedRenderItems: Q,
    revealedRanges: _.ranges,
    handleExpandUp: X,
    handleExpandDown: ee,
    handleExpandAll: te
  }, s[51] = _.ranges, s[52] = Q, s[53] = X, s[54] = ee, s[55] = te, s[56] = ie) : ie = s[56], ie;
}
function pZh(t) {
  const e = sae(54);
  let n, i;
  e[0] !== t ? ({
    previewLineCount: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const r = Math.max(0, Math.floor(n)),
    s = hZh(i.lineTokenizer),
    o = !i.sync && s === void 0 && i.precomputedLineTokens === void 0,
    a = Math.max(r + 2, r * 2),
    l = i.sync || o;
  let c;
  e[3] !== i || e[4] !== a || e[5] !== l ? (c = {
    ...i,
    expandableUnchanged: !1,
    maxLines: a,
    sync: l
  }, e[3] = i, e[4] = a, e[5] = l, e[6] = c) : c = e[6];
  const u = nBr(c),
    {
      renderItems: d,
      visibleLineTokens: h,
      asyncLineTokens: p,
      precomputedLineTokens: f,
      showLineNumbers: g,
      showPlusMinus: _,
      coloredLineNumbers: b,
      showAccentStrip: y,
      tabSize: S,
      className: k,
      style: w,
      wordWrap: T
    } = u;
  let I;
  e[7] !== d || e[8] !== r ? (I = Ikn(d.filter(eZ1).slice(0, r)), e[7] = d, e[8] = r, e[9] = I) : I = e[9];
  const A = I;
  let P;
  e[10] !== y || e[11] !== g || e[12] !== _ || e[13] !== S || e[14] !== T ? (P = {
    enabled: T,
    tabSize: S,
    viewMode: "unified",
    showLineNumbers: g,
    showPlusMinus: _,
    showAccentStrip: y,
    interactionEnabled: !1
  }, e[10] = y, e[11] = g, e[12] = _, e[13] = S, e[14] = T, e[15] = P) : P = e[15];
  const {
      wrapLayout: M,
      measureRow: N
    } = CSa(P),
    O = !u.visibleLineTokens && !i.sync;
  let U;
  e[16] !== A || e[17] !== i.language || e[18] !== i.lineTokenizer || e[19] !== i.modified || e[20] !== i.original || e[21] !== i.precomputedLineTokens || e[22] !== O ? (U = {
    lineTokenizer: i.lineTokenizer,
    entries: A,
    original: i.original,
    modified: i.modified,
    language: i.language,
    existingLineTokens: i.precomputedLineTokens,
    enabled: O
  }, e[16] = A, e[17] = i.language, e[18] = i.lineTokenizer, e[19] = i.modified, e[20] = i.original, e[21] = i.precomputedLineTokens, e[22] = O, e[23] = U) : U = e[23];
  const $ = tBr(U) ?? p,
    H = i.fontSizePx,
    W = i.gutterFontSizePx,
    z = i.lineHeightPx,
    K = i.stylexStyles;
  let G;
  if (e[24] !== b || e[25] !== f || e[26] !== A || e[27] !== $ || e[28] !== y || e[29] !== g || e[30] !== _ || e[31] !== h || e[32] !== M) {
    let Q;
    e[34] !== b || e[35] !== f || e[36] !== $ || e[37] !== y || e[38] !== g || e[39] !== _ || e[40] !== h || e[41] !== M ? (Q = X => qS(Agi, {
      entry: X,
      visibleLineTokens: h,
      asyncLineTokens: $,
      precomputedLineTokens: f,
      showLineNumbers: g,
      showPlusMinus: _,
      coloredLineNumbers: b,
      showAccentStrip: y,
      wrapLayout: M
    }, X.key), e[34] = b, e[35] = f, e[36] = $, e[37] = y, e[38] = g, e[39] = _, e[40] = h, e[41] = M, e[42] = Q) : Q = e[42], G = A.map(Q), e[24] = b, e[25] = f, e[26] = A, e[27] = $, e[28] = y, e[29] = g, e[30] = _, e[31] = h, e[32] = M, e[33] = G;
  } else G = e[33];
  let Y;
  return e[43] !== k || e[44] !== N || e[45] !== i.fontSizePx || e[46] !== i.gutterFontSizePx || e[47] !== i.lineHeightPx || e[48] !== i.stylexStyles || e[49] !== w || e[50] !== G || e[51] !== S || e[52] !== T ? (Y = X8(eBr, {
    className: k,
    style: w,
    fontSizePx: H,
    gutterFontSizePx: W,
    lineHeightPx: z,
    showScrollbar: !1,
    tabSize: S,
    wordWrap: T,
    stylexStyles: K,
    children: [N, G]
  }), e[43] = k, e[44] = N, e[45] = i.fontSizePx, e[46] = i.gutterFontSizePx, e[47] = i.lineHeightPx, e[48] = i.stylexStyles, e[49] = w, e[50] = G, e[51] = S, e[52] = T, e[53] = Y) : Y = e[53], Y;
}
function eZ1(t) {
  return !kw(t.item);
}