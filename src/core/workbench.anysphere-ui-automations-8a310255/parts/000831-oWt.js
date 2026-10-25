function oWt(r, e) {
  const a = [...e].sort((l, u) => l.startColumn - u.startColumn),
    s = [];
  for (const l of r) {
    const u = l.col,
      p = l.col + l.content.length,
      m = a.filter(g => g.startColumn - 1 < p && g.endColumn - 1 > u);
    if (m.length === 0) {
      s.push({
        ...l,
        highlighted: !1
      });
      continue;
    }
    let b = u;
    for (const g of m) {
      const _ = g.startColumn - 1,
        k = g.endColumn - 1;
      _ > b && s.push({
        content: l.content.slice(b - u, _ - u),
        color: l.color,
        className: l.className,
        fontStyle: l.fontStyle,
        col: b,
        highlighted: !1
      });
      const x = Math.max(_, b),
        C = Math.min(k, p);
      C > x && s.push({
        content: l.content.slice(x - u, C - u),
        color: l.color,
        className: l.className,
        fontStyle: l.fontStyle,
        col: x,
        highlighted: !0
      }), b = Math.max(b, C);
    }
    b < p && s.push({
      content: l.content.slice(b - u),
      color: l.color,
      className: l.className,
      fontStyle: l.fontStyle,
      col: b,
      highlighted: !1
    });
  }
  return wLe(s), s;
}
function wLe(r) {
  for (let e = 0; e < r.length; e++) {
    const a = r[e];
    if (!a.highlighted) {
      a.runStart = !1, a.runEnd = !1;
      continue;
    }
    a.runStart = e === 0 || !r[e - 1].highlighted, a.runEnd = e === r.length - 1 || !r[e + 1].highlighted;
  }
}
function sWt(r) {
  switch (r) {
    case "added":
      return "ui-default-diff__inline--added";
    case "removed":
      return "ui-default-diff__inline--removed";
    case "unchanged":
      return "";
    default:
      {
        const e = r;
        return "";
      }
  }
}
function cWt(r) {
  return {
    base: _n(lbe({
      type: r
    })),
    runStart: _n(lbe({
      type: r,
      runStart: !0
    })),
    runEnd: _n(lbe({
      type: r,
      runEnd: !0
    })),
    runStartEnd: _n(lbe({
      type: r,
      runStart: !0,
      runEnd: !0
    }))
  };
}
function PIr(r, e) {
  return e.runStart && e.runEnd ? r.runStartEnd : e.runStart ? r.runStart : e.runEnd ? r.runEnd : r.base;
}
function lWt(r, e, a) {
  const s = r.highlighted && a ? PIr(a, r) : null;
  return vs("span", {
    className: Wr(r.className, r.highlighted && e, s?.className),
    style: {
      color: r.color,
      ...gMe(r.fontStyle),
      ...(s ? s.style : void 0)
    },
    children: r.content
  }, r.col);
}
function _Le(r, e, a, s) {
  if (!s) return r.map(m => lWt(m, e, a));
  const l = jGt.splitTokensAtBreakOffsets(r, s.breakOffsets);
  wLe(l.flat());
  const u = _n(q$r()),
    p = s.indentColumns > 0 ? {
      ...u.style,
      paddingLeft: `${s.indentColumns}ch`
    } : u.style;
  return l.map((m, b) => vs("span", {
    className: Wr("ui-default-diff__wrap-row", u.className),
    style: b > 0 ? p : u.style,
    children: m.map(g => lWt(g, e, a))
  }, b));
}
function uWt(r) {
  const e = Ay(11),
    {
      plusDragActive: a,
      onMouseDown: s,
      placement: l
    } = r;
  let u, p, m;
  e[0] !== l || e[1] !== a ? (u = _n(z$r({
    placement: l,
    dragActive: a
  })), p = "Select line range", m = Wr("ui-default-diff__add-line", a && "ui-default-diff__add-line--drag-active", u.className), e[0] = l, e[1] = a, e[2] = u, e[3] = p, e[4] = m) : (u = e[2], p = e[3], m = e[4]);
  let b;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (b = vs(Mn, {
    "aria-hidden": !0,
    name: "plus",
    size: 11,
    rootStyle: VIr.icon
  }), e[5] = b) : b = e[5];
  let g;
  return e[6] !== s || e[7] !== u.style || e[8] !== p || e[9] !== m ? (g = vs("button", {
    "aria-label": p,
    className: m,
    onMouseDown: s,
    style: u.style,
    type: "button",
    children: b
  }), e[6] = s, e[7] = u.style, e[8] = p, e[9] = m, e[10] = g) : g = e[10], g;
}
function dWt(r) {
  return `
[${r} ${r === 1 ? "line" : "lines"} collapsed]

`;
}
function jIr(r) {
  switch (r) {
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
function pWt(r) {
  return r !== void 0 && r > 1 ? {
    minHeight: `calc(var(--ui-default-diff-line-height) * ${r})`
  } : void 0;
}
function vLe(r, e, a, s, l) {
  const u = r.originalTokenLineNumber ?? r.originalLineNumber,
    p = r.modifiedTokenLineNumber ?? r.modifiedLineNumber,
    m = e === "left" ? `orig:${u}` : `mod:${p}`;
  return a?.has(m) ? a.get(m) : l?.has(m) ? l.get(m) : s?.has(m) ? s.get(m) : [{
    content: r.content,
    col: 0
  }];
}
function kLe(r, e, a, s) {
  const l = r.originalTokenLineNumber ?? r.originalLineNumber,
    u = r.modifiedTokenLineNumber ?? r.modifiedLineNumber,
    p = e === "left" && r.type !== "added" || e === "unified" && r.type === "removed",
    m = e === "right" && r.type !== "removed" || e === "unified" && r.type !== "removed";
  p && l !== void 0 && a.set(l, r.content), m && u !== void 0 && s.set(u, r.content);
}
function LIr(r) {
  const e = new Map(),
    a = new Map();
  for (const s of r) {
    const l = s.item;
    if (!ad(l)) if ("left" in l) {
      const u = l;
      u.left && kLe(u.left, "left", e, a), u.right && kLe(u.right, "right", e, a);
    } else kLe(l, "unified", e, a);
  }
  return {
    original: [...e.keys()].sort((s, l) => s - l),
    modified: [...a.keys()].sort((s, l) => s - l),
    originalText: e,
    modifiedText: a
  };
}
function mWt(r) {
  const e = PPe();
  return r ?? e.lineTokenizer;
}
function xLe(r) {
  const e = Ay(24),
    {
      lineTokenizer: a,
      entries: s,
      original: l,
      modified: u,
      language: p,
      existingLineTokens: m,
      enabled: b
    } = r,
    g = b === void 0 ? !0 : b,
    _ = mWt(a),
    [k, x] = Pz(null);
  let C;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (C = new Map(), e[0] = C) : C = e[0];
  const E = vT(C);
  let A;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (A = new Set(), e[1] = A) : A = e[1];
  const $ = vT(A),
    I = vT(0);
  let R;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (R = new Map(), e[2] = R) : R = e[2];
  const M = vT(R);
  let P;
  e[3] !== p || e[4] !== _ ? (P = {
    lineTokenizer: _,
    language: p
  }, e[3] = p, e[4] = _, e[5] = P) : P = e[5];
  const j = vT(P);
  let L;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (L = i(() => {
    x(Z => Z !== null && Z.size === E.current.size ? Z : new Map(E.current));
  }, "t6"), e[6] = L) : L = e[6];
  const z = L;
  let B;
  e[7] !== p || e[8] !== _ ? (B = i(() => {
    I.current = I.current + 1;
    const Z = j.current;
    j.current = {
      lineTokenizer: _,
      language: p
    };
    const V = new Map();
    if (Z.lineTokenizer === _ && Z.language === p) for (const K of E.current.values()) V.set(K.map(DIr).join(""), K);
    M.current = V, E.current = new Map(), $.current = new Set(), x(null);
  }, "t7"), e[7] = p, e[8] = _, e[9] = B) : B = e[9];
  let F;
  e[10] !== p || e[11] !== _ || e[12] !== u || e[13] !== l ? (F = [_, l, u, p], e[10] = p, e[11] = _, e[12] = u, e[13] = l, e[14] = F) : F = e[14], xTe(B, F);
  let q, H;
  return e[15] !== g || e[16] !== s || e[17] !== m || e[18] !== p || e[19] !== _ || e[20] !== u || e[21] !== l ? (H = i(() => {
    if (!g || !_) return;
    const Z = LIr(s),
      V = M.current;
    let K = !1;
    const X = i((Q, ce) => {
        if (m?.has(Q) || $.current.has(Q)) return !1;
        const de = V.get(ce);
        return de === void 0 ? !0 : (E.current.set(Q, de), $.current.add(Q), K = !0, !1);
      }, "needsRequest"),
      J = Z.original.filter(Q => X(`orig:${Q}`, Z.originalText.get(Q))),
      te = Z.modified.filter(Q => X(`mod:${Q}`, Z.modifiedText.get(Q)));
    if (J.length === 0 && te.length === 0) {
      E.current.size > 0 && z();
      return;
    }
    K && z();
    for (const Q of J) $.current.add(`orig:${Q}`);
    for (const Q of te) $.current.add(`mod:${Q}`);
    let ne = !1,
      ie = !1;
    const W = I.current,
      oe = i(() => {
        if (W === I.current) {
          for (const Q of J) $.current.delete(`orig:${Q}`);
          for (const Q of te) $.current.delete(`mod:${Q}`);
        }
      }, "clearRequestedLineKeys"),
      le = i((Q, ce) => {
        if (W === I.current) {
          for (const de of J) Q.has(de) || $.current.delete(`orig:${de}`);
          for (const de of te) ce.has(de) || $.current.delete(`mod:${de}`);
        }
      }, "clearMissingRequestedLineKeys");
    return Promise.all([J.length > 0 ? _({
      language: p,
      text: l,
      lineNumbers: J
    }) : Promise.resolve(new Map()), te.length > 0 ? _({
      language: p,
      text: u,
      lineNumbers: te
    }) : Promise.resolve(new Map())]).then(Q => {
      const [ce, de] = Q;
      if (ie = !0, !(ne || W !== I.current)) {
        for (const [pe, ye] of ce) E.current.set(`orig:${pe}`, ye);
        for (const [pe, ye] of de) E.current.set(`mod:${pe}`, ye);
        le(ce, de), z();
      }
    }).catch(() => {
      ie = !0, oe();
    }), () => {
      ne = !0, ie || oe();
    };
  }, "t9"), q = [g, _, s, l, u, p, m, z], e[15] = g, e[16] = s, e[17] = m, e[18] = p, e[19] = _, e[20] = u, e[21] = l, e[22] = q, e[23] = H) : (q = e[22], H = e[23]), xTe(H, q), k;
}
function DIr(r) {
  return r.content;
}
function CLe(r) {
  const e = Ay(56),
    {
      original: a,
      modified: s,
      language: l,
      contextLines: u,
      showLineNumbers: p,
      showPlusMinus: m,
      coloredLineNumbers: b,
      precomputedDiff: g,
      precomputedLineTokens: _,
      lineTokenizer: k,
      showAccentStrip: x,
      tabSize: C,
      maxLines: E,
      className: A,
      style: $,
      showScrollbar: I,
      sync: R,
      expandableUnchanged: M,
      onRequestExpandUnchanged: P,
      unloadedUnchangedEdges: j,
      unloadedUnchangedFetchState: L,
      wordWrap: z,
      viewMode: B,
      minSplitViewWidth: F,
      ignoreWhitespace: q
    } = r,
    H = u === void 0 ? 3 : u,
    Z = p === void 0 ? !1 : p,
    V = m === void 0 ? !0 : m,
    K = b === void 0 ? !1 : b,
    X = x === void 0 ? !0 : x,
    J = C === void 0 ? 4 : C,
    te = I === void 0 ? !1 : I,
    ne = R === void 0 ? !1 : R,
    ie = M === void 0 ? !1 : M,
    W = L === void 0 ? "idle" : L,
    oe = z === void 0 ? !1 : z,
    le = B === void 0 ? "unified" : B,
    Q = q === void 0 ? !1 : q,
    ce = ie || P !== void 0,
    de = PPe(),
    pe = k ?? de.lineTokenizer,
    ye = !ne && !_ && pe === void 0 ? de.offThread : void 0,
    ue = dzt(de, l, ne);
  let ge;
  e[0] !== Q || e[1] !== s || e[2] !== a || e[3] !== g ? (ge = g ? null : $$r(a, s, {
    ignoreWhitespace: Q
  }), e[0] = Q, e[1] = s, e[2] = a, e[3] = g, e[4] = ge) : ge = e[4];
  const Ce = g ?? ge;
  let Ae;
  e: {
    if (!Q || !g) {
      Ae = Ce;
      break e;
    }
    let Fe;
    e[5] !== Ce.lines ? (Fe = I$r(Ce.lines), e[5] = Ce.lines, e[6] = Fe) : Fe = e[6], Ae = Fe;
  }
  const Se = Ae;
  let je;
  e[7] !== Se.lines ? (je = MIr(Se.lines), e[7] = Se.lines, e[8] = je) : je = e[8];
  const He = `${je}ch`;
  let Ue;
  e[9] !== $ || e[10] !== He ? (Ue = {
    ...$,
    "--ui-default-diff-line-number-width": He
  }, e[9] = $, e[10] = He, e[11] = Ue) : Ue = e[11];
  const et = Ue;
  let ut;
  e[12] !== H || e[13] !== Se.lines ? (ut = R$r(Se.lines, H), e[12] = H, e[13] = Se.lines, e[14] = ut) : ut = e[14];
  const nt = ut;
  let Ve;
  e: {
    if (E !== void 0 && E < nt.length) {
      let Fe;
      e[15] !== nt || e[16] !== E ? (Fe = nt.slice(0, E), e[15] = nt, e[16] = E, e[17] = Fe) : Fe = e[17], Ve = Fe;
      break e;
    }
    Ve = nt;
  }
  const Ie = Ve;
  let De;
  e: {
    if (!ne) {
      De = null;
      break e;
    }
    let Fe;
    if (e[18] !== Ie || e[19] !== s || e[20] !== a || e[21] !== ue) {
      Fe = new Map();
      const ze = [];
      let Re = [];
      for (const vt of Ie) ad(vt) ? Re.length > 0 && (ze.push(Re), Re = []) : Re.push(vt);
      Re.length > 0 && ze.push(Re);
      for (const vt of ze) {
        let Rt = 1 / 0,
          ht = 0,
          wt = 1 / 0,
          dn = 0;
        for (const St of vt) {
          const qt = St.originalTokenLineNumber ?? St.originalLineNumber,
            fn = St.modifiedTokenLineNumber ?? St.modifiedLineNumber;
          St.type !== "added" && qt !== void 0 && (qt < Rt && (Rt = qt), qt > ht && (ht = qt)), St.type !== "removed" && fn !== void 0 && (fn < wt && (wt = fn), fn > dn && (dn = fn));
        }
        const Vt = ht > 0 ? ue(rWt(a, Rt, ht)) : null,
          bn = dn > 0 ? ue(rWt(s, wt, dn)) : null;
        for (const St of vt) if (St.type === "removed") {
          const qt = St.originalTokenLineNumber ?? St.originalLineNumber;
          if (qt === void 0 || !Vt) continue;
          const fn = `orig:${qt}`;
          Fe.has(fn) || Fe.set(fn, Vt[qt - Rt] ?? [{
            content: St.content,
            col: 0
          }]);
        } else {
          const qt = St.modifiedTokenLineNumber ?? St.modifiedLineNumber;
          if (qt === void 0 || !bn) continue;
          const fn = `mod:${qt}`;
          Fe.has(fn) || Fe.set(fn, bn[qt - wt] ?? [{
            content: St.content,
            col: 0
          }]);
        }
      }
      e[18] = Ie, e[19] = s, e[20] = a, e[21] = ue, e[22] = Fe;
    } else Fe = e[22];
    De = Fe;
  }
  const Ze = De,
    [Ge, at] = Pz(null);
  let Me, We;
  e[23] !== l || e[24] !== pe || e[25] !== s || e[26] !== ye || e[27] !== a || e[28] !== _ || e[29] !== ne ? (Me = i(() => {
    if (ne || _ || pe) {
      at(null);
      return;
    }
    let Fe = !1;
    if (at(null), ye !== void 0) return Promise.all([ye.tokenize(a, l), ye.tokenize(s, l)]).then(ze => {
      const [Re, vt] = ze;
      if (Fe) return;
      const Rt = new Map();
      for (let ht = 0; ht < Re.length; ht++) Rt.set(`orig:${ht + 1}`, Re[ht] ?? [{
        content: "",
        col: 0
      }]);
      for (let ht = 0; ht < vt.length; ht++) Rt.set(`mod:${ht + 1}`, vt[ht] ?? [{
        content: "",
        col: 0
      }]);
      at(Rt);
    }).catch(() => {
      Fe || at(null);
    }), () => {
      Fe = !0;
    };
  }, "t22"), We = [ne, a, s, l, _, pe, ye], e[23] = l, e[24] = pe, e[25] = s, e[26] = ye, e[27] = a, e[28] = _, e[29] = ne, e[30] = Me, e[31] = We) : (Me = e[30], We = e[31]), xTe(Me, We);
  let re;
  if (e[32] !== ce || e[33] !== Ie || e[34] !== j) {
    if (re = [], j === "before" || j === "both") {
      let Fe;
      e[36] === Symbol.for("react.memo_cache_sentinel") ? (Fe = {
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
      }, e[36] = Fe) : Fe = e[36], re.push(Fe);
    }
    for (let Fe = 0; Fe < Ie.length; Fe++) {
      const ze = Ie[Fe];
      if (ad(ze)) {
        if ((Fe === 0 || Fe === Ie.length - 1) && !ce) continue;
        re.push({
          key: `collapsed-${ze.originalStartLine}-${ze.modifiedStartLine}-${ze.lineCount}`,
          item: ze
        });
        continue;
      }
      const Re = ze;
      re.push({
        key: `${Fe}-${Re.type}-${Re.originalLineNumber ?? "x"}-${Re.modifiedLineNumber ?? "x"}`,
        item: Re
      });
    }
    if (j === "after" || j === "both") {
      let Fe;
      e[37] === Symbol.for("react.memo_cache_sentinel") ? (Fe = {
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
      }, e[37] = Fe) : Fe = e[37], re.push(Fe);
    }
    e[32] = ce, e[33] = Ie, e[34] = j, e[35] = re;
  } else re = e[35];
  const Je = re,
    rt = P ? W : "unavailable";
  let lt;
  return e[38] !== Ge || e[39] !== A || e[40] !== K || e[41] !== Se.lines || e[42] !== F || e[43] !== _ || e[44] !== Je || e[45] !== et || e[46] !== X || e[47] !== Z || e[48] !== V || e[49] !== te || e[50] !== rt || e[51] !== J || e[52] !== le || e[53] !== Ze || e[54] !== oe ? (lt = {
    renderItems: Je,
    diffLines: Se.lines,
    visibleLineTokens: Ze,
    asyncLineTokens: Ge,
    precomputedLineTokens: _,
    showLineNumbers: Z,
    showPlusMinus: V,
    coloredLineNumbers: K,
    showAccentStrip: X,
    tabSize: J,
    className: A,
    style: et,
    showScrollbar: te,
    wordWrap: oe,
    viewMode: le,
    minSplitViewWidth: F,
    unloadedUnchangedFetchState: rt
  }, e[38] = Ge, e[39] = A, e[40] = K, e[41] = Se.lines, e[42] = F, e[43] = _, e[44] = Je, e[45] = et, e[46] = X, e[47] = Z, e[48] = V, e[49] = te, e[50] = rt, e[51] = J, e[52] = le, e[53] = Ze, e[54] = oe, e[55] = lt) : lt = e[55], lt;
}
function fWt(r, e, a) {
  if (e.size === 0) return r;
  const s = [];
  for (const l of r) {
    const u = e.get(l.key);
    if (!u || !ad(l.item)) {
      s.push(l);
      continue;
    }
    const p = l.item;
    if (p.linesStartIndex < 0 || p.linesEndIndex > a.length) {
      s.push(l);
      continue;
    }
    const m = Math.min(p.linesStartIndex + u.fromTop, p.linesEndIndex),
      b = Math.max(p.linesEndIndex - u.fromBottom, m),
      g = b - m;
    for (let _ = p.linesStartIndex; _ < m; _++) {
      const k = a[_];
      s.push({
        key: `exp-top-${_}-${k.originalLineNumber ?? "x"}-${k.modifiedLineNumber ?? "x"}`,
        item: k,
        rowIndex: -1
      });
    }
    g > 0 && s.push({
      key: l.key,
      item: {
        ...p,
        lineCount: g,
        linesStartIndex: m,
        linesEndIndex: b
      },
      rowIndex: -1
    });
    for (let _ = b; _ < p.linesEndIndex; _++) {
      const k = a[_];
      s.push({
        key: `exp-bot-${_}-${k.originalLineNumber ?? "x"}-${k.modifiedLineNumber ?? "x"}`,
        item: k,
        rowIndex: -1
      });
    }
  }
  return s;
}
function FIr(r, e) {
  const a = e === "before" ? r[0] : r[r.length - 1];
  return a && ad(a.item) && a.item.unloadedEdge === void 0 ? a : void 0;
}
function hWt(r, e, a, s, l) {
  const u = Ay(57);
  let p;
  u[0] !== s ? (p = i(() => new E$(s), "t0"), u[0] = s, u[1] = p) : p = u[1];
  const [m, b] = Pz(p),
    [g, _] = Pz();
  let k;
  u[2] !== a || u[3] !== r ? (k = a ? IQ.autoRevealRanges(r) : E$.empty(), u[2] = a, u[3] = r, u[4] = k) : k = u[4];
  const x = k;
  let C;
  e: {
    if (!a) {
      let we;
      u[5] === Symbol.for("react.memo_cache_sentinel") ? (we = E$.empty(), u[5] = we) : we = u[5], C = we;
      break e;
    }
    let ye, ue;
    if (u[6] !== e || u[7] !== ye) {
      for (const we of e) we.originalLineNumber !== void 0 && (ye === void 0 && (ye = we.originalLineNumber), ue = we.originalLineNumber);
      u[6] = e, u[7] = ye, u[8] = ye, u[9] = ue;
    } else ye = u[8], ue = u[9];
    if (ye === void 0 || ue === void 0) {
      C = x;
      break e;
    }
    let ge;
    u[10] !== x || u[11] !== ye || u[12] !== ue ? (ge = x.union(new E$([[ye, ye], [ue, ue]])), u[10] = x, u[11] = ye, u[12] = ue, u[13] = ge) : ge = u[13], C = ge;
  }
  const E = C;
  let A;
  e: {
    if (!a) {
      A = m;
      break e;
    }
    let ye;
    if (u[14] !== e || u[15] !== g || u[16] !== r || u[17] !== m) {
      ye = g ? m.union(g.ranges) : m;
      for (const ge of g?.edges ?? []) if (!r.some(Ce => ad(Ce.item) && Ce.item.unloadedEdge === ge)) {
        const Ce = FIr(r, ge);
        if (Ce && ad(Ce.item)) {
          const Ae = IQ.revealedRangeForExpand(Ce.item, e, ye, ge === "before" ? "down" : "up", wq);
          Ae && (ye = ye.withRange(Ae));
        }
      }
      u[14] = e, u[15] = g, u[16] = r, u[17] = m, u[18] = ye;
    } else ye = u[18];
    let ue;
    u[19] !== ye || u[20] !== E ? (ue = IQ.pruneToConnected(ye, E), u[19] = ye, u[20] = E, u[21] = ue) : ue = u[21], A = ue;
  }
  const $ = A;
  let I;
  u[22] !== g || u[23] !== r ? (I = g !== void 0 && [...g.edges].some(ye => r.some(ue => ad(ue.item) && ue.item.unloadedEdge === ye)), u[22] = g, u[23] = r, u[24] = I) : I = u[24];
  const M = a && g !== void 0 && !I;
  let P, j;
  u[25] !== $ || u[26] !== M ? (P = i(() => {
    M && (b($), _(void 0));
  }, "t5"), j = [$, M], u[25] = $, u[26] = M, u[27] = P, u[28] = j) : (P = u[27], j = u[28]), xTe(P, j);
  const L = i3(r),
    z = i3(e),
    B = i3($),
    F = i3(a),
    q = i3(l);
  let H;
  u[29] !== z || u[30] !== F || u[31] !== q || u[32] !== L || u[33] !== B ? (H = i((ye, ue, ge) => {
    const we = L.current.find(Se => Se.key === ye);
    if (!we || !ad(we.item)) return;
    const Ce = we.item.unloadedEdge;
    if (Ce !== void 0) {
      _(Se => ({
        ranges: Se?.ranges ?? E$.empty(),
        edges: new Set(Se?.edges).add(Ce)
      })), q.current?.();
      return;
    }
    const Ae = IQ.revealedRangeForExpand(we.item, z.current, B.current, ue, ge);
    if (Ae) {
      if (!F.current) {
        _(Se => ({
          ranges: (Se?.ranges ?? E$.empty()).withRange(Ae),
          edges: Se?.edges ?? new Set()
        })), q.current?.();
        return;
      }
      b(B.current.withRange(Ae));
    }
  }, "t7"), u[29] = z, u[30] = F, u[31] = q, u[32] = L, u[33] = B, u[34] = H) : H = u[34];
  const Z = H;
  let V;
  u[35] !== Z ? (V = i(ye => Z(ye, "up", wq), "t8"), u[35] = Z, u[36] = V) : V = u[36];
  const K = V;
  let X;
  u[37] !== Z ? (X = i(ye => Z(ye, "down", wq), "t9"), u[37] = Z, u[38] = X) : X = u[38];
  const J = X;
  let te;
  u[39] !== Z ? (te = i(ye => Z(ye, "up", Number.MAX_SAFE_INTEGER), "t10"), u[39] = Z, u[40] = te) : te = u[40];
  const ne = te;
  let ie;
  u[41] !== e || u[42] !== $ || u[43] !== a || u[44] !== r ? (ie = a ? IQ.toExpansionOffsets(r, $, e) : new Map(), u[41] = e, u[42] = $, u[43] = a, u[44] = r, u[45] = ie) : ie = u[45];
  const W = ie;
  let oe;
  u[46] !== e || u[47] !== a || u[48] !== W || u[49] !== r ? (oe = a && W.size > 0 ? fWt(r, W, e) : r, u[46] = e, u[47] = a, u[48] = W, u[49] = r, u[50] = oe) : oe = u[50];
  const le = oe,
    Q = a || l ? K : void 0,
    ce = a || l ? J : void 0,
    de = a || l ? ne : void 0;
  let pe;
  return u[51] !== $.ranges || u[52] !== le || u[53] !== Q || u[54] !== ce || u[55] !== de ? (pe = {
    expandedRenderItems: le,
    revealedRanges: $.ranges,
    handleExpandUp: Q,
    handleExpandDown: ce,
    handleExpandAll: de
  }, u[51] = $.ranges, u[52] = le, u[53] = Q, u[54] = ce, u[55] = de, u[56] = pe) : pe = u[56], pe;
}
function OIr(r) {
  const e = Ay(54);
  let a, s;
  e[0] !== r ? ({
    previewLineCount: a,
    ...s
  } = r, e[0] = r, e[1] = a, e[2] = s) : (a = e[1], s = e[2]);
  const l = Math.max(0, Math.floor(a)),
    u = mWt(s.lineTokenizer),
    p = !s.sync && u === void 0 && s.precomputedLineTokens === void 0,
    m = Math.max(l + 2, l * 2),
    b = s.sync || p;
  let g;
  e[3] !== s || e[4] !== m || e[5] !== b ? (g = {
    ...s,
    expandableUnchanged: !1,
    maxLines: m,
    sync: b
  }, e[3] = s, e[4] = m, e[5] = b, e[6] = g) : g = e[6];
  const _ = CLe(g),
    {
      renderItems: k,
      visibleLineTokens: x,
      asyncLineTokens: C,
      precomputedLineTokens: E,
      showLineNumbers: A,
      showPlusMinus: $,
      coloredLineNumbers: I,
      showAccentStrip: R,
      tabSize: M,
      className: P,
      style: j,
      wordWrap: L
    } = _;
  let z;
  e[7] !== k || e[8] !== l ? (z = JGt(k.filter(zIr).slice(0, l)), e[7] = k, e[8] = l, e[9] = z) : z = e[9];
  const B = z;
  let F;
  e[10] !== R || e[11] !== A || e[12] !== $ || e[13] !== M || e[14] !== L ? (F = {
    enabled: L,
    tabSize: M,
    viewMode: "unified",
    showLineNumbers: A,
    showPlusMinus: $,
    showAccentStrip: R,
    interactionEnabled: !1
  }, e[10] = R, e[11] = A, e[12] = $, e[13] = M, e[14] = L, e[15] = F) : F = e[15];
  const {
      wrapLayout: q,
      measureRow: H
    } = ZGt(F),
    Z = !_.visibleLineTokens && !s.sync;
  let V;
  e[16] !== B || e[17] !== s.language || e[18] !== s.lineTokenizer || e[19] !== s.modified || e[20] !== s.original || e[21] !== s.precomputedLineTokens || e[22] !== Z ? (V = {
    lineTokenizer: s.lineTokenizer,
    entries: B,
    original: s.original,
    modified: s.modified,
    language: s.language,
    existingLineTokens: s.precomputedLineTokens,
    enabled: Z
  }, e[16] = B, e[17] = s.language, e[18] = s.lineTokenizer, e[19] = s.modified, e[20] = s.original, e[21] = s.precomputedLineTokens, e[22] = Z, e[23] = V) : V = e[23];
  const X = xLe(V) ?? C,
    J = s.fontSizePx,
    te = s.gutterFontSizePx,
    ne = s.lineHeightPx,
    ie = s.stylexStyles;
  let W;
  if (e[24] !== I || e[25] !== E || e[26] !== B || e[27] !== X || e[28] !== R || e[29] !== A || e[30] !== $ || e[31] !== x || e[32] !== q) {
    let le;
    e[34] !== I || e[35] !== E || e[36] !== X || e[37] !== R || e[38] !== A || e[39] !== $ || e[40] !== x || e[41] !== q ? (le = i(Q => vs(TLe, {
      entry: Q,
      visibleLineTokens: x,
      asyncLineTokens: X,
      precomputedLineTokens: E,
      showLineNumbers: A,
      showPlusMinus: $,
      coloredLineNumbers: I,
      showAccentStrip: R,
      wrapLayout: q
    }, Q.key), "t13"), e[34] = I, e[35] = E, e[36] = X, e[37] = R, e[38] = A, e[39] = $, e[40] = x, e[41] = q, e[42] = le) : le = e[42], W = B.map(le), e[24] = I, e[25] = E, e[26] = B, e[27] = X, e[28] = R, e[29] = A, e[30] = $, e[31] = x, e[32] = q, e[33] = W;
  } else W = e[33];
  let oe;
  return e[43] !== P || e[44] !== H || e[45] !== s.fontSizePx || e[46] !== s.gutterFontSizePx || e[47] !== s.lineHeightPx || e[48] !== s.stylexStyles || e[49] !== j || e[50] !== W || e[51] !== M || e[52] !== L ? (oe = Af(yLe, {
    className: P,
    style: j,
    fontSizePx: J,
    gutterFontSizePx: te,
    lineHeightPx: ne,
    showScrollbar: !1,
    tabSize: M,
    wordWrap: L,
    stylexStyles: ie,
    children: [H, W]
  }), e[43] = P, e[44] = H, e[45] = s.fontSizePx, e[46] = s.gutterFontSizePx, e[47] = s.lineHeightPx, e[48] = s.stylexStyles, e[49] = j, e[50] = W, e[51] = M, e[52] = L, e[53] = oe) : oe = e[53], oe;
}
function zIr(r) {
  return !ad(r.item);
}
function BIr(r) {
  const e = Ay(132),
    {
      renderItems: a,
      diffLines: s,
      visibleLineTokens: l,
      asyncLineTokens: u,
      precomputedLineTokens: p,
      showLineNumbers: m,
      showPlusMinus: b,
      coloredLineNumbers: g,
      showAccentStrip: _,
      tabSize: k,
      className: x,
      style: C,
      showScrollbar: E,
      wordWrap: A,
      viewMode: $,
      minSplitViewWidth: I,
      unloadedUnchangedFetchState: R
    } = CLe(r);
  let M;
  e[0] !== R ? (M = i(Ze => vs(sIr, {
    state: R,
    children: Ze
  }), "t0"), e[0] = R, e[1] = M) : M = e[1];
  const P = M,
    [j, L] = nWt($, I),
    {
      expandedRenderItems: z,
      handleExpandUp: B,
      handleExpandDown: F,
      handleExpandAll: q
    } = hWt(a, s, r.expandableUnchanged ?? !1, void 0, r.onRequestExpandUnchanged);
  let H;
  e[2] !== z ? (H = JGt(z), e[2] = z, e[3] = H) : H = e[3];
  const Z = H,
    V = kIr(Z, r, j);
  let K;
  e[4] !== V.enabled || e[5] !== _ || e[6] !== m || e[7] !== b || e[8] !== k || e[9] !== j || e[10] !== A ? (K = {
    enabled: A,
    tabSize: k,
    viewMode: j,
    showLineNumbers: m,
    showPlusMinus: b,
    showAccentStrip: _,
    interactionEnabled: V.enabled
  }, e[4] = V.enabled, e[5] = _, e[6] = m, e[7] = b, e[8] = k, e[9] = j, e[10] = A, e[11] = K) : K = e[11];
  const {
    wrapLayout: X,
    measureRow: J
  } = ZGt(K);
  let te;
  e[12] !== Z || e[13] !== j ? (te = j === "split" ? lIr(AGt(Z)) : [], e[12] = Z, e[13] = j, e[14] = te) : te = e[14];
  const ne = te,
    ie = j === "split" ? ne : Z,
    W = !r.sync;
  let oe;
  e[15] !== r.language || e[16] !== r.lineTokenizer || e[17] !== r.modified || e[18] !== r.original || e[19] !== r.precomputedLineTokens || e[20] !== ie || e[21] !== W ? (oe = {
    lineTokenizer: r.lineTokenizer,
    entries: ie,
    original: r.original,
    modified: r.modified,
    language: r.language,
    existingLineTokens: r.precomputedLineTokens,
    enabled: W
  }, e[15] = r.language, e[16] = r.lineTokenizer, e[17] = r.modified, e[18] = r.original, e[19] = r.precomputedLineTokens, e[20] = ie, e[21] = W, e[22] = oe) : oe = e[22];
  const Q = xLe(oe) ?? u,
    ce = V.selectionBounds != null ? `${V.selectionBounds.a}-${V.selectionBounds.b}` : null;
  let de;
  e[23] !== V.overlaySelectionActionsVisible || e[24] !== V.rowCount || e[25] !== V.selectionOverlaySplitPane || e[26] !== ce || e[27] !== j ? (de = {
    overlaySelectionActionsVisible: V.overlaySelectionActionsVisible,
    selectionRangeKey: ce,
    rowCount: V.rowCount,
    viewMode: j,
    selectionOverlaySplitPane: V.selectionOverlaySplitPane
  }, e[23] = V.overlaySelectionActionsVisible, e[24] = V.rowCount, e[25] = V.selectionOverlaySplitPane, e[26] = ce, e[27] = j, e[28] = de) : de = e[28];
  const {
      scrollRootRef: pe,
      overlayDockContentClass: ye,
      renderOverlayDock: ue
    } = IIr(de),
    ge = i3(r.scrollableRef);
  let we;
  e[29] !== L || e[30] !== pe || e[31] !== ge ? (we = i(Ze => {
    pe.current = Ze, L(Ze), ge.current?.(Ze);
  }, "t8"), e[29] = L, e[30] = pe, e[31] = ge, e[32] = we) : we = e[32];
  const Ce = we,
    Ae = j === "split" && V.overlaySelectionActionsVisible ? V.selectionOverlaySplitPane ?? "right" : null;
  if (j === "split") {
    let Ze;
    e[33] !== g || e[34] !== q || e[35] !== F || e[36] !== B || e[37] !== V.enabled || e[38] !== V.splitPaneInteraction || e[39] !== p || e[40] !== Q || e[41] !== _ || e[42] !== m || e[43] !== ne || e[44] !== l || e[45] !== X ? (Ze = i(ht => ne.map(wt => vs(yWt, {
      entry: wt,
      side: ht,
      visibleLineTokens: l,
      asyncLineTokens: Q,
      precomputedLineTokens: p,
      showLineNumbers: m,
      coloredLineNumbers: g,
      showAccentStrip: _,
      onExpandUp: B,
      onExpandDown: F,
      onExpandAll: q,
      splitPaneInteraction: V.enabled ? V.splitPaneInteraction : void 0,
      wrapLayout: X
    }, wt.key)), "t9"), e[33] = g, e[34] = q, e[35] = F, e[36] = B, e[37] = V.enabled, e[38] = V.splitPaneInteraction, e[39] = p, e[40] = Q, e[41] = _, e[42] = m, e[43] = ne, e[44] = l, e[45] = X, e[46] = Ze) : Ze = e[46];
    const Ge = Ze,
      at = V.enabled && "ui-default-diff--interaction";
    let Me;
    e[47] !== x || e[48] !== at ? (Me = Wr(x, at), e[47] = x, e[48] = at, e[49] = Me) : Me = e[49];
    const We = r.fontSizePx,
      re = r.gutterFontSizePx,
      Je = r.lineHeightPx,
      rt = r.stylexStyles;
    let lt;
    e[50] !== Ge ? (lt = Ge("left"), e[50] = Ge, e[51] = lt) : lt = e[51];
    let Fe;
    e[52] !== J || e[53] !== lt ? (Fe = Af(F8t, {
      children: [J, lt]
    }), e[52] = J, e[53] = lt, e[54] = Fe) : Fe = e[54];
    let ze;
    e[55] !== Ge ? (ze = Ge("right"), e[55] = Ge, e[56] = ze) : ze = e[56];
    let Re;
    e[57] !== V.overlaySelectionActions || e[58] !== ue ? (Re = ue(V.overlaySelectionActions), e[57] = V.overlaySelectionActions, e[58] = ue, e[59] = Re) : Re = e[59];
    let vt;
    e[60] !== ye || e[61] !== r.fontSizePx || e[62] !== r.gutterFontSizePx || e[63] !== r.lineHeightPx || e[64] !== r.stylexStyles || e[65] !== Ce || e[66] !== E || e[67] !== Ae || e[68] !== C || e[69] !== Me || e[70] !== Fe || e[71] !== ze || e[72] !== Re || e[73] !== k || e[74] !== A ? (vt = vs(aWt, {
      className: Me,
      style: C,
      fontSizePx: We,
      gutterFontSizePx: re,
      lineHeightPx: Je,
      showScrollbar: E,
      tabSize: k,
      wordWrap: A,
      stylexStyles: rt,
      scrollableRef: Ce,
      leftChildren: Fe,
      rightChildren: ze,
      splitOverlayPane: Ae,
      splitOverlayContentClassName: ye,
      splitOverlayChildren: Re
    }), e[60] = ye, e[61] = r.fontSizePx, e[62] = r.gutterFontSizePx, e[63] = r.lineHeightPx, e[64] = r.stylexStyles, e[65] = Ce, e[66] = E, e[67] = Ae, e[68] = C, e[69] = Me, e[70] = Fe, e[71] = ze, e[72] = Re, e[73] = k, e[74] = A, e[75] = vt) : vt = e[75];
    let Rt;
    return e[76] !== vt || e[77] !== P ? (Rt = P(vt), e[76] = vt, e[77] = P, e[78] = Rt) : Rt = e[78], Rt;
  }
  const Se = V.enabled && "ui-default-diff--interaction";
  let je;
  e[79] !== x || e[80] !== Se ? (je = Wr(x, Se), e[79] = x, e[80] = Se, e[81] = je) : je = e[81];
  const He = r.fontSizePx,
    Ue = r.gutterFontSizePx,
    et = r.lineHeightPx,
    ut = r.stylexStyles;
  let nt;
  if (e[82] !== g || e[83] !== q || e[84] !== F || e[85] !== B || e[86] !== Z || e[87] !== V.enabled || e[88] !== V.lineInteractionForEntry || e[89] !== p || e[90] !== Q || e[91] !== _ || e[92] !== m || e[93] !== b || e[94] !== l || e[95] !== X) {
    let Ze;
    e[97] !== g || e[98] !== q || e[99] !== F || e[100] !== B || e[101] !== V.enabled || e[102] !== V.lineInteractionForEntry || e[103] !== p || e[104] !== Q || e[105] !== _ || e[106] !== m || e[107] !== b || e[108] !== l || e[109] !== X ? (Ze = i(Ge => vs(TLe, {
      entry: Ge,
      visibleLineTokens: l,
      asyncLineTokens: Q,
      precomputedLineTokens: p,
      showLineNumbers: m,
      showPlusMinus: b,
      coloredLineNumbers: g,
      showAccentStrip: _,
      onExpandUp: B,
      onExpandDown: F,
      onExpandAll: q,
      lineInteraction: V.enabled ? V.lineInteractionForEntry : void 0,
      wrapLayout: X
    }, Ge.key), "t16"), e[97] = g, e[98] = q, e[99] = F, e[100] = B, e[101] = V.enabled, e[102] = V.lineInteractionForEntry, e[103] = p, e[104] = Q, e[105] = _, e[106] = m, e[107] = b, e[108] = l, e[109] = X, e[110] = Ze) : Ze = e[110], nt = Z.map(Ze), e[82] = g, e[83] = q, e[84] = F, e[85] = B, e[86] = Z, e[87] = V.enabled, e[88] = V.lineInteractionForEntry, e[89] = p, e[90] = Q, e[91] = _, e[92] = m, e[93] = b, e[94] = l, e[95] = X, e[96] = nt;
  } else nt = e[96];
  let Ve;
  e[111] !== V.overlaySelectionActions || e[112] !== ue ? (Ve = ue(V.overlaySelectionActions), e[111] = V.overlaySelectionActions, e[112] = ue, e[113] = Ve) : Ve = e[113];
  let Ie;
  e[114] !== J || e[115] !== ye || e[116] !== r.fontSizePx || e[117] !== r.gutterFontSizePx || e[118] !== r.lineHeightPx || e[119] !== r.stylexStyles || e[120] !== Ce || e[121] !== E || e[122] !== C || e[123] !== je || e[124] !== nt || e[125] !== Ve || e[126] !== k || e[127] !== A ? (Ie = Af(yLe, {
    className: je,
    style: C,
    fontSizePx: He,
    gutterFontSizePx: Ue,
    lineHeightPx: et,
    showScrollbar: E,
    tabSize: k,
    wordWrap: A,
    stylexStyles: ut,
    scrollableRef: Ce,
    contentClassName: ye,
    children: [J, nt, Ve]
  }), e[114] = J, e[115] = ye, e[116] = r.fontSizePx, e[117] = r.gutterFontSizePx, e[118] = r.lineHeightPx, e[119] = r.stylexStyles, e[120] = Ce, e[121] = E, e[122] = C, e[123] = je, e[124] = nt, e[125] = Ve, e[126] = k, e[127] = A, e[128] = Ie) : Ie = e[128];
  let De;
  return e[129] !== Ie || e[130] !== P ? (De = P(Ie), e[129] = Ie, e[130] = P, e[131] = De) : De = e[131], De;
}
function qIr(r) {
  return {
    ...r,
    highlighted: !1
  };
}
function UIr(r) {
  return {
    ...r,
    highlighted: !1
  };
}