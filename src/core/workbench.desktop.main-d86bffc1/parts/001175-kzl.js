function kzl(e, t) {
  const n = [...t].sort((r, s) => r.startColumn - s.startColumn),
    i = [];
  for (const r of e) {
    const s = r.col,
      o = r.col + r.content.length,
      a = n.filter(l => l.startColumn - 1 < o && l.endColumn - 1 > s);
    if (a.length === 0) {
      i.push({
        ...r,
        highlighted: !1
      });
      continue;
    }
    let c = s;
    for (const l of a) {
      const u = l.startColumn - 1,
        h = l.endColumn - 1;
      u > c && i.push({
        content: r.content.slice(c - s, u - s),
        color: r.color,
        className: r.className,
        fontStyle: r.fontStyle,
        col: c,
        highlighted: !1
      });
      const p = Math.max(u, c),
        g = Math.min(h, o);
      g > p && i.push({
        content: r.content.slice(p - s, g - s),
        color: r.color,
        className: r.className,
        fontStyle: r.fontStyle,
        col: p,
        highlighted: !0
      }), c = Math.max(c, g);
    }
    c < o && i.push({
      content: r.content.slice(c - s),
      color: r.color,
      className: r.className,
      fontStyle: r.fontStyle,
      col: c,
      highlighted: !1
    });
  }
  return FDs(i), i;
}
function FDs(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (!n.highlighted) {
      n.runStart = !1, n.runEnd = !1;
      continue;
    }
    n.runStart = t === 0 || !e[t - 1].highlighted, n.runEnd = t === e.length - 1 || !e[t + 1].highlighted;
  }
}
function wzl(e) {
  switch (e) {
    case "added":
      return "ui-default-diff__inline--added";
    case "removed":
      return "ui-default-diff__inline--removed";
    case "unchanged":
      return "";
    default:
      {
        const t = e;
        return "";
      }
  }
}
function Czl(e) {
  return {
    base: Pn(rOi({
      type: e
    })),
    runStart: Pn(rOi({
      type: e,
      runStart: !0
    })),
    runEnd: Pn(rOi({
      type: e,
      runEnd: !0
    })),
    runStartEnd: Pn(rOi({
      type: e,
      runStart: !0,
      runEnd: !0
    }))
  };
}
function F5f(e, t) {
  return t.runStart && t.runEnd ? e.runStartEnd : t.runStart ? e.runStart : t.runEnd ? e.runEnd : e.base;
}
function Tzl(e, t, n) {
  const i = e.highlighted && n ? F5f(n, e) : null;
  return Lb("span", {
    className: ri(e.className, e.highlighted && t, i?.className),
    style: {
      color: e.color,
      ...jEs(e.fontStyle),
      ...(i ? i.style : void 0)
    },
    children: e.content
  }, e.col);
}
function BDs(e, t, n, i) {
  if (!i) return e.map(a => Tzl(a, t, n));
  const r = kDs.splitTokensAtBreakOffsets(e, i.breakOffsets);
  FDs(r.flat());
  const s = Pn(HBf()),
    o = i.indentColumns > 0 ? {
      ...s.style,
      paddingLeft: `${i.indentColumns}ch`
    } : s.style;
  return r.map((a, c) => Lb("span", {
    className: ri("ui-default-diff__wrap-row", s.className),
    style: c > 0 ? o : s.style,
    children: a.map(l => Tzl(l, t, n))
  }, c));
}
function Ezl(e) {
  const t = EX(11),
    {
      plusDragActive: n,
      onMouseDown: i,
      placement: r
    } = e;
  let s, o, a;
  t[0] !== r || t[1] !== n ? (s = Pn(UBf({
    placement: r,
    dragActive: n
  })), o = "Select line range", a = ri("ui-default-diff__add-line", n && "ui-default-diff__add-line--drag-active", s.className), t[0] = r, t[1] = n, t[2] = s, t[3] = o, t[4] = a) : (s = t[2], o = t[3], a = t[4]);
  let c;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (c = Lb(ki, {
    "aria-hidden": !0,
    name: "plus",
    size: 11,
    rootStyle: Lzl.icon
  }), t[5] = c) : c = t[5];
  let l;
  return t[6] !== i || t[7] !== s.style || t[8] !== o || t[9] !== a ? (l = Lb("button", {
    "aria-label": o,
    className: a,
    onMouseDown: i,
    style: s.style,
    type: "button",
    children: c
  }), t[6] = i, t[7] = s.style, t[8] = o, t[9] = a, t[10] = l) : l = t[10], l;
}
function Izl(e) {
  return `
[${e} ${e === 1 ? "line" : "lines"} collapsed]

`;
}
function B5f(e) {
  switch (e) {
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
function xzl(e) {
  return e !== void 0 && e > 1 ? {
    minHeight: `calc(var(--ui-default-diff-line-height) * ${e})`
  } : void 0;
}
function UDs(e, t, n, i, r) {
  const s = e.originalTokenLineNumber ?? e.originalLineNumber,
    o = e.modifiedTokenLineNumber ?? e.modifiedLineNumber,
    a = t === "left" ? `orig:${s}` : `mod:${o}`;
  return n?.has(a) ? n.get(a) : r?.has(a) ? r.get(a) : i?.has(a) ? i.get(a) : [{
    content: e.content,
    col: 0
  }];
}
function $Ds(e, t, n, i) {
  const r = e.originalTokenLineNumber ?? e.originalLineNumber,
    s = e.modifiedTokenLineNumber ?? e.modifiedLineNumber,
    o = t === "left" && e.type !== "added" || t === "unified" && e.type === "removed",
    a = t === "right" && e.type !== "removed" || t === "unified" && e.type !== "removed";
  o && r !== void 0 && n.set(r, e.content), a && s !== void 0 && i.set(s, e.content);
}
function U5f(e) {
  const t = new Map(),
    n = new Map();
  for (const i of e) {
    const r = i.item;
    if (!$E(r)) if ("left" in r) {
      const s = r;
      s.left && $Ds(s.left, "left", t, n), s.right && $Ds(s.right, "right", t, n);
    } else $Ds(r, "unified", t, n);
  }
  return {
    original: [...t.keys()].sort((i, r) => i - r),
    modified: [...n.keys()].sort((i, r) => i - r),
    originalText: t,
    modifiedText: n
  };
}
function Azl(e) {
  const t = Fxs();
  return e ?? t.lineTokenizer;
}
function uOi(e) {
  const t = EX(24),
    {
      lineTokenizer: n,
      entries: i,
      original: r,
      modified: s,
      language: o,
      existingLineTokens: a,
      enabled: c
    } = e,
    l = c === void 0 ? !0 : c,
    u = Azl(n),
    [h, p] = ryt(null);
  let g;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (g = new Map(), t[0] = g) : g = t[0];
  const f = q4e(g);
  let v;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (v = new Set(), t[1] = v) : v = t[1];
  const b = q4e(v),
    y = q4e(0);
  let w;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (w = new Map(), t[2] = w) : w = t[2];
  const E = q4e(w);
  let x;
  t[3] !== o || t[4] !== u ? (x = {
    lineTokenizer: u,
    language: o
  }, t[3] = o, t[4] = u, t[5] = x) : x = t[5];
  const A = q4e(x);
  let M;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (M = () => {
    p(B => B !== null && B.size === f.current.size ? B : new Map(f.current));
  }, t[6] = M) : M = t[6];
  const D = M;
  let L;
  t[7] !== o || t[8] !== u ? (L = () => {
    y.current = y.current + 1;
    const B = A.current;
    A.current = {
      lineTokenizer: u,
      language: o
    };
    const G = new Map();
    if (B.lineTokenizer === u && B.language === o) for (const j of f.current.values()) G.set(j.map($5f).join(""), j);
    E.current = G, f.current = new Map(), b.current = new Set(), p(null);
  }, t[7] = o, t[8] = u, t[9] = L) : L = t[9];
  let O;
  t[10] !== o || t[11] !== u || t[12] !== s || t[13] !== r ? (O = [u, r, s, o], t[10] = o, t[11] = u, t[12] = s, t[13] = r, t[14] = O) : O = t[14], cOi(L, O);
  let F, H;
  return t[15] !== l || t[16] !== i || t[17] !== a || t[18] !== o || t[19] !== u || t[20] !== s || t[21] !== r ? (H = () => {
    if (!l || !u) return;
    const B = U5f(i),
      G = E.current;
    let j = !1;
    const q = (ee, ne) => {
        if (a?.has(ee) || b.current.has(ee)) return !1;
        const oe = G.get(ne);
        return oe === void 0 ? !0 : (f.current.set(ee, oe), b.current.add(ee), j = !0, !1);
      },
      z = B.original.filter(ee => q(`orig:${ee}`, B.originalText.get(ee))),
      Y = B.modified.filter(ee => q(`mod:${ee}`, B.modifiedText.get(ee)));
    if (z.length === 0 && Y.length === 0) {
      f.current.size > 0 && D();
      return;
    }
    j && D();
    for (const ee of z) b.current.add(`orig:${ee}`);
    for (const ee of Y) b.current.add(`mod:${ee}`);
    let Z = !1,
      X = !1;
    const K = y.current,
      Q = () => {
        if (K === y.current) {
          for (const ee of z) b.current.delete(`orig:${ee}`);
          for (const ee of Y) b.current.delete(`mod:${ee}`);
        }
      },
      te = (ee, ne) => {
        if (K === y.current) {
          for (const oe of z) ee.has(oe) || b.current.delete(`orig:${oe}`);
          for (const oe of Y) ne.has(oe) || b.current.delete(`mod:${oe}`);
        }
      };
    return Promise.all([z.length > 0 ? u({
      language: o,
      text: r,
      lineNumbers: z
    }) : Promise.resolve(new Map()), Y.length > 0 ? u({
      language: o,
      text: s,
      lineNumbers: Y
    }) : Promise.resolve(new Map())]).then(ee => {
      const [ne, oe] = ee;
      if (X = !0, !(Z || K !== y.current)) {
        for (const [ce, le] of ne) f.current.set(`orig:${ce}`, le);
        for (const [ce, le] of oe) f.current.set(`mod:${ce}`, le);
        te(ne, oe), D();
      }
    }).catch(() => {
      X = !0, Q();
    }), () => {
      Z = !0, X || Q();
    };
  }, F = [l, u, i, r, s, o, a, D], t[15] = l, t[16] = i, t[17] = a, t[18] = o, t[19] = u, t[20] = s, t[21] = r, t[22] = F, t[23] = H) : (F = t[22], H = t[23]), cOi(H, F), h;
}
function $5f(e) {
  return e.content;
}
function dOi(e) {
  const t = EX(56),
    {
      original: n,
      modified: i,
      language: r,
      contextLines: s,
      showLineNumbers: o,
      showPlusMinus: a,
      coloredLineNumbers: c,
      precomputedDiff: l,
      precomputedLineTokens: u,
      lineTokenizer: h,
      showAccentStrip: p,
      tabSize: g,
      maxLines: f,
      className: v,
      style: b,
      showScrollbar: y,
      sync: w,
      expandableUnchanged: E,
      onRequestExpandUnchanged: x,
      unloadedUnchangedEdges: A,
      unloadedUnchangedFetchState: M,
      wordWrap: D,
      viewMode: L,
      minSplitViewWidth: O,
      ignoreWhitespace: F
    } = e,
    H = s === void 0 ? 3 : s,
    B = o === void 0 ? !1 : o,
    G = a === void 0 ? !0 : a,
    j = c === void 0 ? !1 : c,
    q = p === void 0 ? !0 : p,
    z = g === void 0 ? 4 : g,
    Y = y === void 0 ? !1 : y,
    Z = w === void 0 ? !1 : w,
    X = E === void 0 ? !1 : E,
    K = M === void 0 ? "idle" : M,
    Q = D === void 0 ? !1 : D,
    te = L === void 0 ? "unified" : L,
    ee = F === void 0 ? !1 : F,
    ne = X || x !== void 0,
    oe = Fxs(),
    ce = h ?? oe.lineTokenizer,
    le = !Z && !u && ce === void 0 ? oe.offThread : void 0,
    ue = F8l(oe, r, Z);
  let de;
  t[0] !== ee || t[1] !== i || t[2] !== n || t[3] !== l ? (de = l ? null : pDs(n, i, {
    ignoreWhitespace: ee
  }), t[0] = ee, t[1] = i, t[2] = n, t[3] = l, t[4] = de) : de = t[4];
  const fe = l ?? de;
  let me;
  e: {
    if (!ee || !l) {
      me = fe;
      break e;
    }
    let mt;
    t[5] !== fe.lines ? (mt = LBf(fe.lines), t[5] = fe.lines, t[6] = mt) : mt = t[6], me = mt;
  }
  const Ce = me;
  let ye;
  t[7] !== Ce.lines ? (ye = O5f(Ce.lines), t[7] = Ce.lines, t[8] = ye) : ye = t[8];
  const ke = `${ye}ch`;
  let Re;
  t[9] !== b || t[10] !== ke ? (Re = {
    ...b,
    "--ui-default-diff-line-number-width": ke
  }, t[9] = b, t[10] = ke, t[11] = Re) : Re = t[11];
  const Ne = Re;
  let Ke;
  t[12] !== H || t[13] !== Ce.lines ? (Ke = gDs(Ce.lines, H), t[12] = H, t[13] = Ce.lines, t[14] = Ke) : Ke = t[14];
  const qe = Ke;
  let je;
  e: {
    if (f !== void 0 && f < qe.length) {
      let mt;
      t[15] !== qe || t[16] !== f ? (mt = qe.slice(0, f), t[15] = qe, t[16] = f, t[17] = mt) : mt = t[17], je = mt;
      break e;
    }
    je = qe;
  }
  const it = je;
  let Ge;
  e: {
    if (!Z) {
      Ge = null;
      break e;
    }
    let mt;
    if (t[18] !== it || t[19] !== i || t[20] !== n || t[21] !== ue) {
      mt = new Map();
      const at = [];
      let Je = [];
      for (const ht of it) $E(ht) ? Je.length > 0 && (at.push(Je), Je = []) : Je.push(ht);
      Je.length > 0 && at.push(Je);
      for (const ht of at) {
        let Ot = 1 / 0,
          Tt = 0,
          Wt = 1 / 0,
          Ht = 0;
        for (const gt of ht) {
          const st = gt.originalTokenLineNumber ?? gt.originalLineNumber,
            tt = gt.modifiedTokenLineNumber ?? gt.modifiedLineNumber;
          gt.type !== "added" && st !== void 0 && (st < Ot && (Ot = st), st > Tt && (Tt = st)), gt.type !== "removed" && tt !== void 0 && (tt < Wt && (Wt = tt), tt > Ht && (Ht = tt));
        }
        const Pt = Tt > 0 ? ue(yzl(n, Ot, Tt)) : null,
          Kt = Ht > 0 ? ue(yzl(i, Wt, Ht)) : null;
        for (const gt of ht) if (gt.type === "removed") {
          const st = gt.originalTokenLineNumber ?? gt.originalLineNumber;
          if (st === void 0 || !Pt) continue;
          const tt = `orig:${st}`;
          mt.has(tt) || mt.set(tt, Pt[st - Ot] ?? [{
            content: gt.content,
            col: 0
          }]);
        } else {
          const st = gt.modifiedTokenLineNumber ?? gt.modifiedLineNumber;
          if (st === void 0 || !Kt) continue;
          const tt = `mod:${st}`;
          mt.has(tt) || mt.set(tt, Kt[st - Wt] ?? [{
            content: gt.content,
            col: 0
          }]);
        }
      }
      t[18] = it, t[19] = i, t[20] = n, t[21] = ue, t[22] = mt;
    } else mt = t[22];
    Ge = mt;
  }
  const Xe = Ge,
    [Be, dt] = ryt(null);
  let et, Qe;
  t[23] !== r || t[24] !== ce || t[25] !== i || t[26] !== le || t[27] !== n || t[28] !== u || t[29] !== Z ? (et = () => {
    if (Z || u || ce) {
      dt(null);
      return;
    }
    let mt = !1;
    if (dt(null), le !== void 0) return Promise.all([le.tokenize(n, r), le.tokenize(i, r)]).then(at => {
      const [Je, ht] = at;
      if (mt) return;
      const Ot = new Map();
      for (let Tt = 0; Tt < Je.length; Tt++) Ot.set(`orig:${Tt + 1}`, Je[Tt] ?? [{
        content: "",
        col: 0
      }]);
      for (let Tt = 0; Tt < ht.length; Tt++) Ot.set(`mod:${Tt + 1}`, ht[Tt] ?? [{
        content: "",
        col: 0
      }]);
      dt(Ot);
    }).catch(() => {
      mt || dt(null);
    }), () => {
      mt = !0;
    };
  }, Qe = [Z, n, i, r, u, ce, le], t[23] = r, t[24] = ce, t[25] = i, t[26] = le, t[27] = n, t[28] = u, t[29] = Z, t[30] = et, t[31] = Qe) : (et = t[30], Qe = t[31]), cOi(et, Qe);
  let lt;
  if (t[32] !== ne || t[33] !== it || t[34] !== A) {
    if (lt = [], A === "before" || A === "both") {
      let mt;
      t[36] === Symbol.for("react.memo_cache_sentinel") ? (mt = {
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
      }, t[36] = mt) : mt = t[36], lt.push(mt);
    }
    for (let mt = 0; mt < it.length; mt++) {
      const at = it[mt];
      if ($E(at)) {
        if ((mt === 0 || mt === it.length - 1) && !ne) continue;
        lt.push({
          key: `collapsed-${at.originalStartLine}-${at.modifiedStartLine}-${at.lineCount}`,
          item: at
        });
        continue;
      }
      const Je = at;
      lt.push({
        key: `${mt}-${Je.type}-${Je.originalLineNumber ?? "x"}-${Je.modifiedLineNumber ?? "x"}`,
        item: Je
      });
    }
    if (A === "after" || A === "both") {
      let mt;
      t[37] === Symbol.for("react.memo_cache_sentinel") ? (mt = {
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
      }, t[37] = mt) : mt = t[37], lt.push(mt);
    }
    t[32] = ne, t[33] = it, t[34] = A, t[35] = lt;
  } else lt = t[35];
  const xe = lt,
    rt = x ? K : "unavailable";
  let Ue;
  return t[38] !== Be || t[39] !== v || t[40] !== j || t[41] !== Ce.lines || t[42] !== O || t[43] !== u || t[44] !== xe || t[45] !== Ne || t[46] !== q || t[47] !== B || t[48] !== G || t[49] !== Y || t[50] !== rt || t[51] !== z || t[52] !== te || t[53] !== Xe || t[54] !== Q ? (Ue = {
    renderItems: xe,
    diffLines: Ce.lines,
    visibleLineTokens: Xe,
    asyncLineTokens: Be,
    precomputedLineTokens: u,
    showLineNumbers: B,
    showPlusMinus: G,
    coloredLineNumbers: j,
    showAccentStrip: q,
    tabSize: z,
    className: v,
    style: Ne,
    showScrollbar: Y,
    wordWrap: Q,
    viewMode: te,
    minSplitViewWidth: O,
    unloadedUnchangedFetchState: rt
  }, t[38] = Be, t[39] = v, t[40] = j, t[41] = Ce.lines, t[42] = O, t[43] = u, t[44] = xe, t[45] = Ne, t[46] = q, t[47] = B, t[48] = G, t[49] = Y, t[50] = rt, t[51] = z, t[52] = te, t[53] = Xe, t[54] = Q, t[55] = Ue) : Ue = t[55], Ue;
}
function Rzl(e, t, n) {
  if (t.size === 0) return e;
  const i = [];
  for (const r of e) {
    const s = t.get(r.key);
    if (!s || !$E(r.item)) {
      i.push(r);
      continue;
    }
    const o = r.item;
    if (o.linesStartIndex < 0 || o.linesEndIndex > n.length) {
      i.push(r);
      continue;
    }
    const a = Math.min(o.linesStartIndex + s.fromTop, o.linesEndIndex),
      c = Math.max(o.linesEndIndex - s.fromBottom, a),
      l = c - a;
    for (let u = o.linesStartIndex; u < a; u++) {
      const h = n[u];
      i.push({
        key: `exp-top-${u}-${h.originalLineNumber ?? "x"}-${h.modifiedLineNumber ?? "x"}`,
        item: h,
        rowIndex: -1
      });
    }
    l > 0 && i.push({
      key: r.key,
      item: {
        ...o,
        lineCount: l,
        linesStartIndex: a,
        linesEndIndex: c
      },
      rowIndex: -1
    });
    for (let u = c; u < o.linesEndIndex; u++) {
      const h = n[u];
      i.push({
        key: `exp-bot-${u}-${h.originalLineNumber ?? "x"}-${h.modifiedLineNumber ?? "x"}`,
        item: h,
        rowIndex: -1
      });
    }
  }
  return i;
}
function H5f(e, t) {
  const n = t === "before" ? e[0] : e[e.length - 1];
  return n && $E(n.item) && n.item.unloadedEdge === void 0 ? n : void 0;
}
function HDs(e, t, n, i, r) {
  const s = EX(57);
  let o;
  s[0] !== i ? (o = () => new V4e(i), s[0] = i, s[1] = o) : o = s[1];
  const [a, c] = ryt(o),
    [l, u] = ryt();
  let h;
  s[2] !== n || s[3] !== e ? (h = n ? _8t.autoRevealRanges(e) : V4e.empty(), s[2] = n, s[3] = e, s[4] = h) : h = s[4];
  const p = h;
  let g;
  e: {
    if (!n) {
      let pe;
      s[5] === Symbol.for("react.memo_cache_sentinel") ? (pe = V4e.empty(), s[5] = pe) : pe = s[5], g = pe;
      break e;
    }
    let le, ue;
    if (s[6] !== t || s[7] !== le) {
      for (const pe of t) pe.originalLineNumber !== void 0 && (le === void 0 && (le = pe.originalLineNumber), ue = pe.originalLineNumber);
      s[6] = t, s[7] = le, s[8] = le, s[9] = ue;
    } else le = s[8], ue = s[9];
    if (le === void 0 || ue === void 0) {
      g = p;
      break e;
    }
    let de;
    s[10] !== p || s[11] !== le || s[12] !== ue ? (de = p.union(new V4e([[le, le], [ue, ue]])), s[10] = p, s[11] = le, s[12] = ue, s[13] = de) : de = s[13], g = de;
  }
  const f = g;
  let v;
  e: {
    if (!n) {
      v = a;
      break e;
    }
    let le;
    if (s[14] !== t || s[15] !== l || s[16] !== e || s[17] !== a) {
      le = l ? a.union(l.ranges) : a;
      for (const de of l?.edges ?? []) if (!e.some(fe => $E(fe.item) && fe.item.unloadedEdge === de)) {
        const fe = H5f(e, de);
        if (fe && $E(fe.item)) {
          const me = _8t.revealedRangeForExpand(fe.item, t, le, de === "before" ? "down" : "up", syt);
          me && (le = le.withRange(me));
        }
      }
      s[14] = t, s[15] = l, s[16] = e, s[17] = a, s[18] = le;
    } else le = s[18];
    let ue;
    s[19] !== le || s[20] !== f ? (ue = _8t.pruneToConnected(le, f), s[19] = le, s[20] = f, s[21] = ue) : ue = s[21], v = ue;
  }
  const b = v;
  let y;
  s[22] !== l || s[23] !== e ? (y = l !== void 0 && [...l.edges].some(le => e.some(ue => $E(ue.item) && ue.item.unloadedEdge === le)), s[22] = l, s[23] = e, s[24] = y) : y = s[24];
  const E = n && l !== void 0 && !y;
  let x, A;
  s[25] !== b || s[26] !== E ? (x = () => {
    E && (c(b), u(void 0));
  }, A = [b, E], s[25] = b, s[26] = E, s[27] = x, s[28] = A) : (x = s[27], A = s[28]), cOi(x, A);
  const M = pu(e),
    D = pu(t),
    L = pu(b),
    O = pu(n),
    F = pu(r);
  let H;
  s[29] !== D || s[30] !== O || s[31] !== F || s[32] !== M || s[33] !== L ? (H = (le, ue, de) => {
    const pe = M.current.find(Ce => Ce.key === le);
    if (!pe || !$E(pe.item)) return;
    const fe = pe.item.unloadedEdge;
    if (fe !== void 0) {
      u(Ce => ({
        ranges: Ce?.ranges ?? V4e.empty(),
        edges: new Set(Ce?.edges).add(fe)
      })), F.current?.();
      return;
    }
    const me = _8t.revealedRangeForExpand(pe.item, D.current, L.current, ue, de);
    if (me) {
      if (!O.current) {
        u(Ce => ({
          ranges: (Ce?.ranges ?? V4e.empty()).withRange(me),
          edges: Ce?.edges ?? new Set()
        })), F.current?.();
        return;
      }
      c(L.current.withRange(me));
    }
  }, s[29] = D, s[30] = O, s[31] = F, s[32] = M, s[33] = L, s[34] = H) : H = s[34];
  const B = H;
  let G;
  s[35] !== B ? (G = le => B(le, "up", syt), s[35] = B, s[36] = G) : G = s[36];
  const j = G;
  let q;
  s[37] !== B ? (q = le => B(le, "down", syt), s[37] = B, s[38] = q) : q = s[38];
  const z = q;
  let Y;
  s[39] !== B ? (Y = le => B(le, "up", Number.MAX_SAFE_INTEGER), s[39] = B, s[40] = Y) : Y = s[40];
  const Z = Y;
  let X;
  s[41] !== t || s[42] !== b || s[43] !== n || s[44] !== e ? (X = n ? _8t.toExpansionOffsets(e, b, t) : new Map(), s[41] = t, s[42] = b, s[43] = n, s[44] = e, s[45] = X) : X = s[45];
  const K = X;
  let Q;
  s[46] !== t || s[47] !== n || s[48] !== K || s[49] !== e ? (Q = n && K.size > 0 ? Rzl(e, K, t) : e, s[46] = t, s[47] = n, s[48] = K, s[49] = e, s[50] = Q) : Q = s[50];
  const te = Q,
    ee = n || r ? j : void 0,
    ne = n || r ? z : void 0,
    oe = n || r ? Z : void 0;
  let ce;
  return s[51] !== b.ranges || s[52] !== te || s[53] !== ee || s[54] !== ne || s[55] !== oe ? (ce = {
    expandedRenderItems: te,
    revealedRanges: b.ranges,
    handleExpandUp: ee,
    handleExpandDown: ne,
    handleExpandAll: oe
  }, s[51] = b.ranges, s[52] = te, s[53] = ee, s[54] = ne, s[55] = oe, s[56] = ce) : ce = s[56], ce;
}
function W5f(e) {
  const t = EX(54);
  let n, i;
  t[0] !== e ? ({
    previewLineCount: n,
    ...i
  } = e, t[0] = e, t[1] = n, t[2] = i) : (n = t[1], i = t[2]);
  const r = Math.max(0, Math.floor(n)),
    s = Azl(i.lineTokenizer),
    o = !i.sync && s === void 0 && i.precomputedLineTokens === void 0,
    a = Math.max(r + 2, r * 2),
    c = i.sync || o;
  let l;
  t[3] !== i || t[4] !== a || t[5] !== c ? (l = {
    ...i,
    expandableUnchanged: !1,
    maxLines: a,
    sync: c
  }, t[3] = i, t[4] = a, t[5] = c, t[6] = l) : l = t[6];
  const u = dOi(l),
    {
      renderItems: h,
      visibleLineTokens: p,
      asyncLineTokens: g,
      precomputedLineTokens: f,
      showLineNumbers: v,
      showPlusMinus: b,
      coloredLineNumbers: y,
      showAccentStrip: w,
      tabSize: E,
      className: x,
      style: A,
      wordWrap: M
    } = u;
  let D;
  t[7] !== h || t[8] !== r ? (D = ADs(h.filter(G5f).slice(0, r)), t[7] = h, t[8] = r, t[9] = D) : D = t[9];
  const L = D;
  let O;
  t[10] !== w || t[11] !== v || t[12] !== b || t[13] !== E || t[14] !== M ? (O = {
    enabled: M,
    tabSize: E,
    viewMode: "unified",
    showLineNumbers: v,
    showPlusMinus: b,
    showAccentStrip: w,
    interactionEnabled: !1
  }, t[10] = w, t[11] = v, t[12] = b, t[13] = E, t[14] = M, t[15] = O) : O = t[15];
  const {
      wrapLayout: F,
      measureRow: H
    } = TDs(O),
    B = !u.visibleLineTokens && !i.sync;
  let G;
  t[16] !== L || t[17] !== i.language || t[18] !== i.lineTokenizer || t[19] !== i.modified || t[20] !== i.original || t[21] !== i.precomputedLineTokens || t[22] !== B ? (G = {
    lineTokenizer: i.lineTokenizer,
    entries: L,
    original: i.original,
    modified: i.modified,
    language: i.language,
    existingLineTokens: i.precomputedLineTokens,
    enabled: B
  }, t[16] = L, t[17] = i.language, t[18] = i.lineTokenizer, t[19] = i.modified, t[20] = i.original, t[21] = i.precomputedLineTokens, t[22] = B, t[23] = G) : G = t[23];
  const q = uOi(G) ?? g,
    z = i.fontSizePx,
    Y = i.gutterFontSizePx,
    Z = i.lineHeightPx,
    X = i.stylexStyles;
  let K;
  if (t[24] !== y || t[25] !== f || t[26] !== L || t[27] !== q || t[28] !== w || t[29] !== v || t[30] !== b || t[31] !== p || t[32] !== F) {
    let te;
    t[34] !== y || t[35] !== f || t[36] !== q || t[37] !== w || t[38] !== v || t[39] !== b || t[40] !== p || t[41] !== F ? (te = ee => Lb(BIn, {
      entry: ee,
      visibleLineTokens: p,
      asyncLineTokens: q,
      precomputedLineTokens: f,
      showLineNumbers: v,
      showPlusMinus: b,
      coloredLineNumbers: y,
      showAccentStrip: w,
      wrapLayout: F
    }, ee.key), t[34] = y, t[35] = f, t[36] = q, t[37] = w, t[38] = v, t[39] = b, t[40] = p, t[41] = F, t[42] = te) : te = t[42], K = L.map(te), t[24] = y, t[25] = f, t[26] = L, t[27] = q, t[28] = w, t[29] = v, t[30] = b, t[31] = p, t[32] = F, t[33] = K;
  } else K = t[33];
  let Q;
  return t[43] !== x || t[44] !== H || t[45] !== i.fontSizePx || t[46] !== i.gutterFontSizePx || t[47] !== i.lineHeightPx || t[48] !== i.stylexStyles || t[49] !== A || t[50] !== K || t[51] !== E || t[52] !== M ? (Q = tB(lOi, {
    className: x,
    style: A,
    fontSizePx: z,
    gutterFontSizePx: Y,
    lineHeightPx: Z,
    showScrollbar: !1,
    tabSize: E,
    wordWrap: M,
    stylexStyles: X,
    children: [H, K]
  }), t[43] = x, t[44] = H, t[45] = i.fontSizePx, t[46] = i.gutterFontSizePx, t[47] = i.lineHeightPx, t[48] = i.stylexStyles, t[49] = A, t[50] = K, t[51] = E, t[52] = M, t[53] = Q) : Q = t[53], Q;
}
function G5f(e) {
  return !$E(e.item);
}
function j5f(e) {
  const t = EX(132),
    {
      renderItems: n,
      diffLines: i,
      visibleLineTokens: r,
      asyncLineTokens: s,
      precomputedLineTokens: o,
      showLineNumbers: a,
      showPlusMinus: c,
      coloredLineNumbers: l,
      showAccentStrip: u,
      tabSize: h,
      className: p,
      style: g,
      showScrollbar: f,
      wordWrap: v,
      viewMode: b,
      minSplitViewWidth: y,
      unloadedUnchangedFetchState: w
    } = dOi(e);
  let E;
  t[0] !== w ? (E = Xe => Lb(ozl, {
    state: w,
    children: Xe
  }), t[0] = w, t[1] = E) : E = t[1];
  const x = E,
    [A, M] = NDs(b, y),
    {
      expandedRenderItems: D,
      handleExpandUp: L,
      handleExpandDown: O,
      handleExpandAll: F
    } = HDs(n, i, e.expandableUnchanged ?? !1, void 0, e.onRequestExpandUnchanged);
  let H;
  t[2] !== D ? (H = ADs(D), t[2] = D, t[3] = H) : H = t[3];
  const B = H,
    G = pzl(B, e, A);
  let j;
  t[4] !== G.enabled || t[5] !== u || t[6] !== a || t[7] !== c || t[8] !== h || t[9] !== A || t[10] !== v ? (j = {
    enabled: v,
    tabSize: h,
    viewMode: A,
    showLineNumbers: a,
    showPlusMinus: c,
    showAccentStrip: u,
    interactionEnabled: G.enabled
  }, t[4] = G.enabled, t[5] = u, t[6] = a, t[7] = c, t[8] = h, t[9] = A, t[10] = v, t[11] = j) : j = t[11];
  const {
    wrapLayout: q,
    measureRow: z
  } = TDs(j);
  let Y;
  t[12] !== B || t[13] !== A ? (Y = A === "split" ? lzl(mDs(B)) : [], t[12] = B, t[13] = A, t[14] = Y) : Y = t[14];
  const Z = Y,
    X = A === "split" ? Z : B,
    K = !e.sync;
  let Q;
  t[15] !== e.language || t[16] !== e.lineTokenizer || t[17] !== e.modified || t[18] !== e.original || t[19] !== e.precomputedLineTokens || t[20] !== X || t[21] !== K ? (Q = {
    lineTokenizer: e.lineTokenizer,
    entries: X,
    original: e.original,
    modified: e.modified,
    language: e.language,
    existingLineTokens: e.precomputedLineTokens,
    enabled: K
  }, t[15] = e.language, t[16] = e.lineTokenizer, t[17] = e.modified, t[18] = e.original, t[19] = e.precomputedLineTokens, t[20] = X, t[21] = K, t[22] = Q) : Q = t[22];
  const ee = uOi(Q) ?? s,
    ne = G.selectionBounds != null ? `${G.selectionBounds.a}-${G.selectionBounds.b}` : null;
  let oe;
  t[23] !== G.overlaySelectionActionsVisible || t[24] !== G.rowCount || t[25] !== G.selectionOverlaySplitPane || t[26] !== ne || t[27] !== A ? (oe = {
    overlaySelectionActionsVisible: G.overlaySelectionActionsVisible,
    selectionRangeKey: ne,
    rowCount: G.rowCount,
    viewMode: A,
    selectionOverlaySplitPane: G.selectionOverlaySplitPane
  }, t[23] = G.overlaySelectionActionsVisible, t[24] = G.rowCount, t[25] = G.selectionOverlaySplitPane, t[26] = ne, t[27] = A, t[28] = oe) : oe = t[28];
  const {
      scrollRootRef: ce,
      overlayDockContentClass: le,
      renderOverlayDock: ue
    } = vzl(oe),
    de = pu(e.scrollableRef);
  let pe;
  t[29] !== M || t[30] !== ce || t[31] !== de ? (pe = Xe => {
    ce.current = Xe, M(Xe), de.current?.(Xe);
  }, t[29] = M, t[30] = ce, t[31] = de, t[32] = pe) : pe = t[32];
  const fe = pe,
    me = A === "split" && G.overlaySelectionActionsVisible ? G.selectionOverlaySplitPane ?? "right" : null;
  if (A === "split") {
    let Xe;
    t[33] !== l || t[34] !== F || t[35] !== O || t[36] !== L || t[37] !== G.enabled || t[38] !== G.splitPaneInteraction || t[39] !== o || t[40] !== ee || t[41] !== u || t[42] !== a || t[43] !== Z || t[44] !== r || t[45] !== q ? (Xe = Tt => Z.map(Wt => Lb(FIn, {
      entry: Wt,
      side: Tt,
      visibleLineTokens: r,
      asyncLineTokens: ee,
      precomputedLineTokens: o,
      showLineNumbers: a,
      coloredLineNumbers: l,
      showAccentStrip: u,
      onExpandUp: L,
      onExpandDown: O,
      onExpandAll: F,
      splitPaneInteraction: G.enabled ? G.splitPaneInteraction : void 0,
      wrapLayout: q
    }, Wt.key)), t[33] = l, t[34] = F, t[35] = O, t[36] = L, t[37] = G.enabled, t[38] = G.splitPaneInteraction, t[39] = o, t[40] = ee, t[41] = u, t[42] = a, t[43] = Z, t[44] = r, t[45] = q, t[46] = Xe) : Xe = t[46];
    const Be = Xe,
      dt = G.enabled && "ui-default-diff--interaction";
    let et;
    t[47] !== p || t[48] !== dt ? (et = ri(p, dt), t[47] = p, t[48] = dt, t[49] = et) : et = t[49];
    const Qe = e.fontSizePx,
      lt = e.gutterFontSizePx,
      xe = e.lineHeightPx,
      rt = e.stylexStyles;
    let Ue;
    t[50] !== Be ? (Ue = Be("left"), t[50] = Be, t[51] = Ue) : Ue = t[51];
    let mt;
    t[52] !== z || t[53] !== Ue ? (mt = tB(LDs, {
      children: [z, Ue]
    }), t[52] = z, t[53] = Ue, t[54] = mt) : mt = t[54];
    let at;
    t[55] !== Be ? (at = Be("right"), t[55] = Be, t[56] = at) : at = t[56];
    let Je;
    t[57] !== G.overlaySelectionActions || t[58] !== ue ? (Je = ue(G.overlaySelectionActions), t[57] = G.overlaySelectionActions, t[58] = ue, t[59] = Je) : Je = t[59];
    let ht;
    t[60] !== le || t[61] !== e.fontSizePx || t[62] !== e.gutterFontSizePx || t[63] !== e.lineHeightPx || t[64] !== e.stylexStyles || t[65] !== fe || t[66] !== f || t[67] !== me || t[68] !== g || t[69] !== et || t[70] !== mt || t[71] !== at || t[72] !== Je || t[73] !== h || t[74] !== v ? (ht = Lb(ODs, {
      className: et,
      style: g,
      fontSizePx: Qe,
      gutterFontSizePx: lt,
      lineHeightPx: xe,
      showScrollbar: f,
      tabSize: h,
      wordWrap: v,
      stylexStyles: rt,
      scrollableRef: fe,
      leftChildren: mt,
      rightChildren: at,
      splitOverlayPane: me,
      splitOverlayContentClassName: le,
      splitOverlayChildren: Je
    }), t[60] = le, t[61] = e.fontSizePx, t[62] = e.gutterFontSizePx, t[63] = e.lineHeightPx, t[64] = e.stylexStyles, t[65] = fe, t[66] = f, t[67] = me, t[68] = g, t[69] = et, t[70] = mt, t[71] = at, t[72] = Je, t[73] = h, t[74] = v, t[75] = ht) : ht = t[75];
    let Ot;
    return t[76] !== ht || t[77] !== x ? (Ot = x(ht), t[76] = ht, t[77] = x, t[78] = Ot) : Ot = t[78], Ot;
  }
  const Ce = G.enabled && "ui-default-diff--interaction";
  let ye;
  t[79] !== p || t[80] !== Ce ? (ye = ri(p, Ce), t[79] = p, t[80] = Ce, t[81] = ye) : ye = t[81];
  const ke = e.fontSizePx,
    Re = e.gutterFontSizePx,
    Ne = e.lineHeightPx,
    Ke = e.stylexStyles;
  let qe;
  if (t[82] !== l || t[83] !== F || t[84] !== O || t[85] !== L || t[86] !== B || t[87] !== G.enabled || t[88] !== G.lineInteractionForEntry || t[89] !== o || t[90] !== ee || t[91] !== u || t[92] !== a || t[93] !== c || t[94] !== r || t[95] !== q) {
    let Xe;
    t[97] !== l || t[98] !== F || t[99] !== O || t[100] !== L || t[101] !== G.enabled || t[102] !== G.lineInteractionForEntry || t[103] !== o || t[104] !== ee || t[105] !== u || t[106] !== a || t[107] !== c || t[108] !== r || t[109] !== q ? (Xe = Be => Lb(BIn, {
      entry: Be,
      visibleLineTokens: r,
      asyncLineTokens: ee,
      precomputedLineTokens: o,
      showLineNumbers: a,
      showPlusMinus: c,
      coloredLineNumbers: l,
      showAccentStrip: u,
      onExpandUp: L,
      onExpandDown: O,
      onExpandAll: F,
      lineInteraction: G.enabled ? G.lineInteractionForEntry : void 0,
      wrapLayout: q
    }, Be.key), t[97] = l, t[98] = F, t[99] = O, t[100] = L, t[101] = G.enabled, t[102] = G.lineInteractionForEntry, t[103] = o, t[104] = ee, t[105] = u, t[106] = a, t[107] = c, t[108] = r, t[109] = q, t[110] = Xe) : Xe = t[110], qe = B.map(Xe), t[82] = l, t[83] = F, t[84] = O, t[85] = L, t[86] = B, t[87] = G.enabled, t[88] = G.lineInteractionForEntry, t[89] = o, t[90] = ee, t[91] = u, t[92] = a, t[93] = c, t[94] = r, t[95] = q, t[96] = qe;
  } else qe = t[96];
  let je;
  t[111] !== G.overlaySelectionActions || t[112] !== ue ? (je = ue(G.overlaySelectionActions), t[111] = G.overlaySelectionActions, t[112] = ue, t[113] = je) : je = t[113];
  let it;
  t[114] !== z || t[115] !== le || t[116] !== e.fontSizePx || t[117] !== e.gutterFontSizePx || t[118] !== e.lineHeightPx || t[119] !== e.stylexStyles || t[120] !== fe || t[121] !== f || t[122] !== g || t[123] !== ye || t[124] !== qe || t[125] !== je || t[126] !== h || t[127] !== v ? (it = tB(lOi, {
    className: ye,
    style: g,
    fontSizePx: ke,
    gutterFontSizePx: Re,
    lineHeightPx: Ne,
    showScrollbar: f,
    tabSize: h,
    wordWrap: v,
    stylexStyles: Ke,
    scrollableRef: fe,
    contentClassName: le,
    children: [z, qe, je]
  }), t[114] = z, t[115] = le, t[116] = e.fontSizePx, t[117] = e.gutterFontSizePx, t[118] = e.lineHeightPx, t[119] = e.stylexStyles, t[120] = fe, t[121] = f, t[122] = g, t[123] = ye, t[124] = qe, t[125] = je, t[126] = h, t[127] = v, t[128] = it) : it = t[128];
  let Ge;
  return t[129] !== it || t[130] !== x ? (Ge = x(it), t[129] = it, t[130] = x, t[131] = Ge) : Ge = t[131], Ge;
}
function V5f(e) {
  return {
    ...e,
    highlighted: !1
  };
}
function q5f(e) {
  return {
    ...e,
    highlighted: !1
  };
}