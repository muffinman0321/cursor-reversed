function hZ1(t) {
  const e = kB(65),
    {
      children: n,
      className: i,
      node: r
    } = t,
    {
      allowMath: s,
      allowMermaid: o,
      isStreaming: a,
      onCodeBlockClick: l,
      onInlineCodeClick: c,
      onInlineCodeClickResolved: u,
      decorateInlineCode: d,
      resolveInlineCodeTarget: h,
      onInlineCodeContextMenu: p,
      onCodeBlockHeaderContextMenu: f,
      renderCodeBlock: g,
      copyText: _,
      codeBlockWordWrap: b,
      lineTokenizer: y,
      onRichContentRenderStateChange: S
    } = ewe(g_e),
    k = r?.position != null && r.position.start.line !== r.position.end.line,
    w = i?.startsWith("language-") || k,
    T = i === "language-mermaid";
  let I;
  if (e[0] !== s || e[1] !== n || e[2] !== i || e[3] !== r) {
    I = Symbol.for("react.early_return_sentinel");
    e: {
      const P = i?.split(/\s+/) ?? [];
      if (s && P.includes("language-math")) {
        let M;
        e[5] !== n || e[6] !== r ? (M = typeof n == "string" ? n : IZh(r), e[5] = n, e[6] = r, e[7] = M) : M = e[7], I = Yb(dZ1, {
          display: P.includes("math-display"),
          tex: M
        });
        break e;
      }
    }
    e[0] = s, e[1] = n, e[2] = i, e[3] = r, e[4] = I;
  } else I = e[4];
  if (I !== Symbol.for("react.early_return_sentinel")) return I;
  if (T && o && typeof n == "string") {
    let P, M;
    e[8] !== n || e[9] !== a || e[10] !== r ? (P = EZh(r, n), M = LFh(n, a, P), e[8] = n, e[9] = a, e[10] = r, e[11] = P, e[12] = M) : (P = e[11], M = e[12]);
    const N = M,
      O = a && !P;
    let U;
    e[13] !== b || e[14] !== _ || e[15] !== O || e[16] !== N ? (U = Yb(Pkt, {
      className: "language-mermaid",
      copyText: _,
      showIndentGuides: !1,
      streaming: O,
      wordWrap: b,
      children: N
    }), e[13] = b, e[14] = _, e[15] = O, e[16] = N, e[17] = U) : U = e[17];
    const j = b ? "contain" : "scroll";
    let $;
    e[18] !== _ || e[19] !== O || e[20] !== S || e[21] !== j || e[22] !== N ? ($ = Yb(DZh, {
      content: N,
      isStreaming: O,
      copyText: _,
      fit: j,
      onRenderStateChange: S
    }), e[18] = _, e[19] = O, e[20] = S, e[21] = j, e[22] = N, e[23] = $) : $ = e[23];
    let H;
    return e[24] !== U || e[25] !== $ ? (H = Yb(zSa, {
      fallback: U,
      children: $
    }), e[24] = U, e[25] = $, e[26] = H) : H = e[26], H;
  }
  if (w && typeof n == "string") {
    let P, M, N, O;
    if (e[27] !== n || e[28] !== i || e[29] !== b || e[30] !== _ || e[31] !== a || e[32] !== y || e[33] !== r || e[34] !== f || e[35] !== g) {
      N = Symbol.for("react.early_return_sentinel");
      e: {
        const z = EZh(r, n);
        O = LFh(n, a, z);
        const K = i ? i.replace("language-", "") : "";
        if (M = Z_a(K), M.language === "diff") {
          const G = xFh(O),
            Y = RFh(O);
          N = Yb(mZ1, {
            rawDiffText: O,
            copyText: _,
            children: Yb(zSa, {
              fallback: Yb("code", {
                className: "language-diff",
                children: O
              }),
              children: Yb(NZh, {
                original: G.original,
                modified: G.modified,
                language: Y,
                lineTokenizer: y,
                contextLines: 3
              })
            })
          });
          break e;
        }
        if (P = M.filePath && f ? G => {
          G.preventDefault(), G.stopPropagation(), f(G, {
            filePath: M.filePath,
            startLine: M.startLine,
            endLine: M.endLine
          });
        } : void 0, g) {
          const G = {
            language: M.language || "text",
            children: O,
            filePath: M.filePath ?? void 0,
            startLine: M.startLine,
            endLine: M.endLine,
            copyText: _,
            onHeaderContextMenu: P,
            wordWrap: b,
            streaming: a
          };
          N = Yb(SZh, {
            children: g(G)
          });
          break e;
        }
      }
      e[27] = n, e[28] = i, e[29] = b, e[30] = _, e[31] = a, e[32] = y, e[33] = r, e[34] = f, e[35] = g, e[36] = P, e[37] = M, e[38] = N, e[39] = O;
    } else P = e[36], M = e[37], N = e[38], O = e[39];
    if (N !== Symbol.for("react.early_return_sentinel")) return N;
    let U;
    e[40] !== l || e[41] !== M.endLine || e[42] !== M.filePath || e[43] !== M.startLine ? (U = M.filePath && l ? () => l({
      filePath: M.filePath,
      startLine: M.startLine,
      endLine: M.endLine
    }) : void 0, e[40] = l, e[41] = M.endLine, e[42] = M.filePath, e[43] = M.startLine, e[44] = U) : U = e[44];
    const j = U,
      $ = `language-${M.language || "text"}`,
      H = M.filePath ?? void 0;
    let W;
    return e[45] !== b || e[46] !== _ || e[47] !== j || e[48] !== P || e[49] !== a || e[50] !== M.endLine || e[51] !== M.startLine || e[52] !== $ || e[53] !== H || e[54] !== O ? (W = Yb(Pkt, {
      className: $,
      filePath: H,
      startLine: M.startLine,
      endLine: M.endLine,
      onHeaderClick: j,
      onHeaderContextMenu: P,
      copyText: _,
      showIndentGuides: !1,
      streaming: a,
      wordWrap: b,
      children: O
    }), e[45] = b, e[46] = _, e[47] = j, e[48] = P, e[49] = a, e[50] = M.endLine, e[51] = M.startLine, e[52] = $, e[53] = H, e[54] = O, e[55] = W) : W = e[55], W;
  }
  let A;
  return e[56] !== n || e[57] !== i || e[58] !== d || e[59] !== a || e[60] !== c || e[61] !== u || e[62] !== p || e[63] !== h ? (A = Yb(pZ1, {
    className: i,
    isStreaming: a,
    decorateInlineCode: d,
    onInlineCodeClick: c,
    onInlineCodeClickResolved: u,
    onInlineCodeContextMenu: p,
    resolveInlineCodeTarget: h,
    children: n
  }), e[56] = n, e[57] = i, e[58] = d, e[59] = a, e[60] = c, e[61] = u, e[62] = p, e[63] = h, e[64] = A) : A = e[64], A;
}
function pZ1(t) {
  const e = kB(57),
    {
      className: n,
      children: i,
      isStreaming: r,
      decorateInlineCode: s,
      onInlineCodeClick: o,
      onInlineCodeClickResolved: a,
      onInlineCodeContextMenu: l,
      resolveInlineCodeTarget: c
    } = t,
    u = typeof i == "string" ? i : "",
    [d, h] = aBr(),
    p = d?.target;
  let f;
  e[0] !== s || e[1] !== u ? (f = s?.(u), e[0] = s, e[1] = u, e[2] = f) : f = e[2];
  const g = f;
  let _;
  e[3] !== d || e[4] !== g ? (_ = d?.decoration !== void 0 ? {
    ...g,
    ...d.decoration
  } : g, e[3] = d, e[4] = g, e[5] = _) : _ = e[5];
  const b = _,
    y = b?.displayText ?? u;
  let S;
  e[6] !== r || e[7] !== c || e[8] !== g?.clickable || e[9] !== u ? (S = !!c && !r && !g?.clickable && i4r(u), e[6] = r, e[7] = c, e[8] = g?.clickable, e[9] = u, e[10] = S) : S = e[10];
  const k = S;
  let w;
  e[11] !== y ? (w = CH1(y), e[11] = y, e[12] = w) : w = e[12];
  const T = w,
    I = !!(b?.clickable && o),
    A = !!(p && a),
    P = I || A;
  let M;
  e[13] !== A || e[14] !== I || e[15] !== u ? (M = i4r(u) || A || I, e[13] = A, e[14] = I, e[15] = u, e[16] = M) : M = e[16];
  const N = M,
    O = oae("code");
  let U;
  e[17] !== n || e[18] !== O || e[19] !== P || e[20] !== u ? (U = yr({
    rootClass: "ui-markdown__inline-code",
    stylexStyles: [nba(P), O],
    className: pi(n, P && "md-clickable-code", i4r(u) && "md-inline-path-filename-like", wH1(u) && "md-inline-variable-like")
  }), e[17] = n, e[18] = O, e[19] = P, e[20] = u, e[21] = U) : U = e[21];
  const j = U;
  let $;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? ($ = yr({
    rootClass: "ui-markdown__inline-path-prefix",
    stylexStyles: HH1(),
    className: "md-inline-path-prefix"
  }), e[22] = $) : $ = e[22];
  const H = $;
  let W;
  e[23] === Symbol.for("react.memo_cache_sentinel") ? (W = yr({
    rootClass: "ui-markdown__inline-path-filename",
    stylexStyles: WH1(),
    className: "md-inline-path-filename"
  }), e[23] = W) : W = e[23];
  const z = W;
  let K, G;
  e[24] !== c || e[25] !== k || e[26] !== u ? (G = () => {
    if (!k || !c) {
      h(void 0);
      return;
    }
    h(void 0);
    const de = new AbortController();
    return c(u, de.signal).then(ue => {
      if (de.signal.aborted) return;
      const pe = typeof ue == "string" ? {
          target: ue
        } : ue,
        me = pe?.target.trim();
      h(me ? {
        target: me,
        decoration: pe?.decoration
      } : void 0);
    }).catch(() => {
      de.signal.aborted || h(void 0);
    }), () => {
      de.abort();
    };
  }, K = [c, k, u], e[24] = c, e[25] = k, e[26] = u, e[27] = K, e[28] = G) : (K = e[27], G = e[28]), Pgi(G, K);
  let Y;
  e[29] !== I || e[30] !== o || e[31] !== a || e[32] !== p || e[33] !== u ? (Y = () => {
    if (p && a) {
      a(p);
      return;
    }
    I && o && o(u);
  }, e[29] = I, e[30] = o, e[31] = a, e[32] = p, e[33] = u, e[34] = Y) : Y = e[34];
  const Q = Y;
  let X;
  e[35] !== N || e[36] !== l || e[37] !== p || e[38] !== u ? (X = de => {
    !l || !N || (de.preventDefault(), de.stopPropagation(), l(de, p ?? u));
  }, e[35] = N, e[36] = l, e[37] = p, e[38] = u, e[39] = X) : X = e[39];
  const ee = X,
    te = P ? "button" : void 0,
    ie = P ? 0 : void 0,
    re = P ? Q : void 0,
    se = N ? ee : void 0;
  let oe;
  e[40] !== Q || e[41] !== P ? (oe = P ? de => {
    (de.key === "Enter" || de.key === " ") && (de.preventDefault(), Q());
  } : void 0, e[40] = Q, e[41] = P, e[42] = oe) : oe = e[42];
  const le = b?.icon;
  let ce;
  e[43] !== i || e[44] !== b || e[45] !== T ? (ce = T ? oBr(SZh, {
    children: [T.prefix.length > 0 && Yb("span", {
      className: H.className,
      style: H.style,
      children: T.prefix
    }), T.filename.length > 0 && Yb("span", {
      className: z.className,
      style: z.style,
      children: T.filename
    })]
  }) : b?.displayText !== void 0 ? b.displayText : i, e[43] = i, e[44] = b, e[45] = T, e[46] = ce) : ce = e[46];
  let ae;
  return e[47] !== j.className || e[48] !== j.style || e[49] !== te || e[50] !== ie || e[51] !== re || e[52] !== se || e[53] !== oe || e[54] !== le || e[55] !== ce ? (ae = oBr("code", {
    className: j.className,
    style: j.style,
    role: te,
    tabIndex: ie,
    onClick: re,
    onContextMenu: se,
    onKeyDown: oe,
    children: [le, ce]
  }), e[47] = j.className, e[48] = j.style, e[49] = te, e[50] = ie, e[51] = re, e[52] = se, e[53] = oe, e[54] = le, e[55] = ce, e[56] = ae) : ae = e[56], ae;
}
function mZ1(t) {
  const e = kB(21),
    {
      rawDiffText: n,
      copyText: i,
      children: r
    } = t,
    [s, o] = aBr(!1),
    a = Mgi(void 0);
  let l, c;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = () => () => clearTimeout(a.current), c = [], e[0] = l, e[1] = c) : (l = e[0], c = e[1]), Pgi(l, c);
  let u;
  e[2] !== i || e[3] !== n ? (u = () => {
    clearTimeout(a.current), o(!0), i?.(n), a.current = setTimeout(() => o(!1), 2e3);
  }, e[2] = i, e[3] = n, e[4] = u) : u = e[4];
  const d = u;
  let h;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (h = yr({
    rootClass: "ui-code-block ui-code-block--diff",
    stylexStyles: q_a()
  }), e[5] = h) : h = e[5];
  const p = h;
  let f;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (f = yr({
    rootClass: "ui-code-block-content",
    stylexStyles: z_a()
  }), e[6] = f) : f = e[6];
  const g = f;
  let _;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (_ = yr({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: V_a()
  }), e[7] = _) : _ = e[7];
  const b = _;
  let y;
  e[8] !== s ? (y = yr({
    rootClass: "ui-code-block-copy",
    stylexStyles: K_a(s)
  }), e[8] = s, e[9] = y) : y = e[9];
  const S = y,
    k = p.className,
    w = p.style,
    T = g.className,
    I = g.style;
  let A;
  e[10] !== s || e[11] !== S || e[12] !== i || e[13] !== d ? (A = i && Yb("div", {
    className: b.className,
    style: b.style,
    children: Yb("div", {
      className: S.className,
      "data-copied": s || void 0,
      style: S.style,
      children: Yb(s2e, {
        "aria-label": s ? "Copied" : "Copy code",
        tone: s ? "success" : void 0,
        icon: "copy",
        onPressedChange: O => {
          O && d();
        },
        pressed: s,
        pressedIcon: "check",
        rootStyle: XFr(),
        size: "sm",
        variant: "outline"
      })
    })
  }), e[10] = s, e[11] = S, e[12] = i, e[13] = d, e[14] = A) : A = e[14];
  let P;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (P = AWh(), e[15] = P) : P = e[15];
  let M;
  e[16] !== r ? (M = Yb(Uf, {
    contentStyle: P,
    direction: "horizontal",
    scrollbarVisibility: "hover",
    children: r
  }), e[16] = r, e[17] = M) : M = e[17];
  let N;
  return e[18] !== A || e[19] !== M ? (N = Yb("div", {
    className: k,
    "data-ui-code-block-diff": "",
    style: w,
    children: oBr("div", {
      className: T,
      style: I,
      children: [A, M]
    })
  }), e[18] = A, e[19] = M, e[20] = N) : N = e[20], N;
}
function Pkn(t) {
  const {
      children: e,
      className: n,
      level: i,
      node: r,
      style: s,
      ...o
    } = t,
    {
      normalized: a,
      normalizedHeadingSpacing: l,
      size: c
    } = ewe(g_e),
    u = LZh[i],
    d = oae(u),
    h = yr({
      rootClass: "ui-markdown__heading",
      stylexStyles: [IH1(i, a, l, c), d],
      className: n,
      style: s
    });
  return CZh(u, {
    ...o,
    className: h.className,
    style: h.style
  }, e);
}
function lBr(t) {
  const e = kB(19);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: g,
      className: _,
      node: b,
      style: y,
      ...S
    } = t;
    n = g, i = _, s = y, r = S, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const {
      normalized: o,
      normalizedHeadingSpacing: a,
      size: l,
      singleLine: c
    } = ewe(g_e),
    u = ewe(pba),
    d = oae("p");
  let h;
  e[5] !== i || e[6] !== u || e[7] !== d || e[8] !== o || e[9] !== a || e[10] !== c || e[11] !== l || e[12] !== s ? (h = yr({
    rootClass: "ui-markdown__paragraph",
    stylexStyles: [xH1({
      size: l,
      flush: u,
      singleLine: c,
      normalized: o,
      normalizedHeadingSpacing: a
    }), d],
    className: i,
    style: s
  }), e[5] = i, e[6] = u, e[7] = d, e[8] = o, e[9] = a, e[10] = c, e[11] = l, e[12] = s, e[13] = h) : h = e[13];
  const p = h;
  let f;
  return e[14] !== p.className || e[15] !== p.style || e[16] !== n || e[17] !== r ? (f = Yb("p", {
    ...r,
    className: p.className,
    style: p.style,
    children: n
  }), e[14] = p.className, e[15] = p.style, e[16] = n, e[17] = r, e[18] = f) : f = e[18], f;
}
function fZ1(t, e) {
  const n = t ?? 1,
    i = iZ1.toArray(e).filter(rZ1).length,
    r = n + Math.max(i - 1, 0);
  return Math.max(String(n).length, String(r).length);
}
function gZ1(t) {
  if (typeof t != "object" || t === null || !("children" in t) || !Array.isArray(t.children)) return;
  const e = t.children.find(n => !(typeof n == "object" && n !== null && "type" in n && n.type === "text" && "value" in n && typeof n.value == "string" && n.value.trim() === ""));
  if (!(typeof e != "object" || e === null)) return "tagName" in e && e.tagName === "ol" ? e : void 0;
}
function xZh(t) {
  const e = kB(4),
    {
      children: n,
      className: i,
      node: r,
      ordered: s,
      style: o,
      ...a
    } = t,
    {
      normalized: l
    } = ewe(g_e),
    c = ewe(mba),
    u = ewe(fba),
    d = s && r !== void 0 && r === u,
    h = i?.split(/\s+/).includes("contains-task-list") ?? !1,
    p = s ? "ol" : "ul",
    f = s ? fZ1(a.start, n) : 0,
    g = oae(p),
    _ = yr({
      rootClass: "ui-markdown__list",
      stylexStyles: [AH1({
        normalized: l,
        ordered: s,
        task: h,
        depth: c,
        markerDigits: f,
        leadsItem: d
      }), g],
      className: i,
      style: o
    }),
    b = mba,
    y = c + 1,
    S = CZh(p, {
      ...a,
      className: _.className,
      style: _.style
    }, n);
  let k;
  return e[0] !== b.Provider || e[1] !== y || e[2] !== S ? (k = Yb(b.Provider, {
    value: y,
    children: S
  }), e[0] = b.Provider, e[1] = y, e[2] = S, e[3] = k) : k = e[3], k;
}
function vZ1(t) {
  const e = kB(15);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: d,
      className: h,
      node: p,
      style: f,
      ...g
    } = t;
    n = d, i = h, s = f, r = g, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const {
      normalized: o
    } = ewe(g_e),
    a = oae("blockquote");
  let l;
  e[5] !== i || e[6] !== a || e[7] !== o || e[8] !== s ? (l = yr({
    rootClass: "ui-markdown__blockquote",
    stylexStyles: [NH1(o), a],
    className: i,
    style: s
  }), e[5] = i, e[6] = a, e[7] = o, e[8] = s, e[9] = l) : l = e[9];
  const c = l;
  let u;
  return e[10] !== c.className || e[11] !== c.style || e[12] !== n || e[13] !== r ? (u = Yb(pba.Provider, {
    value: !0,
    children: Yb("blockquote", {
      ...r,
      className: c.className,
      style: c.style,
      children: n
    })
  }), e[10] = c.className, e[11] = c.style, e[12] = n, e[13] = r, e[14] = u) : u = e[14], u;
}
function _Z1(t) {
  const e = kB(12);
  let n, i, r;
  if (e[0] !== t) {
    const {
      className: c,
      node: u,
      style: d,
      ...h
    } = t;
    n = c, r = d, i = h, e[0] = t, e[1] = n, e[2] = i, e[3] = r;
  } else n = e[1], i = e[2], r = e[3];
  const s = oae("hr");
  let o;
  e[4] !== n || e[5] !== s || e[6] !== r ? (o = yr({
    rootClass: "ui-markdown__hr",
    stylexStyles: [LH1(), s],
    className: n,
    style: r
  }), e[4] = n, e[5] = s, e[6] = r, e[7] = o) : o = e[7];
  const a = o;
  let l;
  return e[8] !== a.className || e[9] !== a.style || e[10] !== i ? (l = Yb("hr", {
    ...i,
    className: a.className,
    style: a.style
  }), e[8] = a.className, e[9] = a.style, e[10] = i, e[11] = l) : l = e[11], l;
}
function bZ1(t) {
  const e = kB(14);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: u,
      className: d,
      node: h,
      style: p,
      ...f
    } = t;
    n = u, i = d, s = p, r = f, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("del");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__del",
    stylexStyles: [OH1(), o],
    className: i,
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== n || e[12] !== r ? (c = Yb("del", {
    ...r,
    className: l.className,
    style: l.style,
    children: n
  }), e[9] = l.className, e[10] = l.style, e[11] = n, e[12] = r, e[13] = c) : c = e[13], c;
}
function AZh(t) {
  if (!t) return t;
  const e = t.split(/\s+/).filter(n => n.length > 0 && n !== "text-sm").join(" ");
  return e.length > 0 ? e : void 0;
}
function yZ1(t) {
  const e = kB(14);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: u,
      className: d,
      node: h,
      style: p,
      ...f
    } = t;
    n = u, i = d, s = p, r = f, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("sup");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__sup",
    stylexStyles: [FH1(), o],
    className: AZh(i),
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== n || e[12] !== r ? (c = Yb("sup", {
    ...r,
    className: l.className,
    style: l.style,
    children: n
  }), e[9] = l.className, e[10] = l.style, e[11] = n, e[12] = r, e[13] = c) : c = e[13], c;
}
function SZ1(t) {
  const e = kB(14);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: u,
      className: d,
      node: h,
      style: p,
      ...f
    } = t;
    n = u, i = d, s = p, r = f, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("sub");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__sub",
    stylexStyles: [BH1(), o],
    className: AZh(i),
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== n || e[12] !== r ? (c = Yb("sub", {
    ...r,
    className: l.className,
    style: l.style,
    children: n
  }), e[9] = l.className, e[10] = l.style, e[11] = n, e[12] = r, e[13] = c) : c = e[13], c;
}
function kZ1(t) {
  const e = kB(15),
    {
      type: n,
      checked: i,
      disabled: r,
      ...s
    } = t,
    {
      size: o,
      taskMarkerIconColor: a
    } = ewe(g_e);
  if (n === "checkbox") {
    const c = !!i,
      u = yr({
        rootClass: "ui-markdown__task-marker",
        stylexStyles: PH1(o),
        className: s.className,
        style: s.style
      });
    let d;
    e[0] !== c ? (d = $Wh(c), e[0] = c, e[1] = d) : d = e[1];
    const h = a ?? "tertiary",
      p = c ? "check-circle" : "circle";
    let f;
    e[2] !== h || e[3] !== p ? (f = Yb($t, {
      "aria-hidden": !0,
      color: h,
      name: p,
      size: "base"
    }), e[2] = h, e[3] = p, e[4] = f) : f = e[4];
    let g;
    return e[5] !== u.className || e[6] !== u.style || e[7] !== d || e[8] !== f ? (g = Yb("span", {
      "aria-label": d,
      className: u.className,
      role: "img",
      style: u.style,
      children: f
    }), e[5] = u.className, e[6] = u.style, e[7] = d, e[8] = f, e[9] = g) : g = e[9], g;
  }
  let l;
  return e[10] !== i || e[11] !== r || e[12] !== s || e[13] !== n ? (l = Yb("input", {
    type: n,
    checked: i,
    disabled: r,
    ...s
  }), e[10] = i, e[11] = r, e[12] = s, e[13] = n, e[14] = l) : l = e[14], l;
}
function wZ1(t) {
  const e = kB(20);
  let n, i, r, s, o;
  e[0] !== t ? ({
    children: n,
    className: i,
    node: r,
    style: o,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5]);
  const a = i?.split(/\s+/).includes("task-list-item") ?? !1;
  let l;
  e[6] !== r ? (l = gZ1(r), e[6] = r, e[7] = l) : l = e[7];
  const c = l,
    u = oae("li"),
    d = yr({
      rootClass: "ui-markdown__list-item",
      stylexStyles: [RH1({
        task: a
      }), u],
      className: i,
      style: o
    }),
    h = a ? "" : void 0;
  let p;
  e[8] !== d.className || e[9] !== d.style || e[10] !== n || e[11] !== s || e[12] !== h ? (p = Yb("li", {
    ...s,
    className: d.className,
    style: d.style,
    "data-md-list-item": "",
    "data-md-task-item": h,
    children: n
  }), e[8] = d.className, e[9] = d.style, e[10] = n, e[11] = s, e[12] = h, e[13] = p) : p = e[13];
  let f;
  e[14] !== c || e[15] !== p ? (f = Yb(fba.Provider, {
    value: c,
    children: p
  }), e[14] = c, e[15] = p, e[16] = f) : f = e[16];
  let g;
  return e[17] !== f || e[18] !== a ? (g = Yb(gba.Provider, {
    value: a,
    children: f
  }), e[17] = f, e[18] = a, e[19] = g) : g = e[19], g;
}
function Mkn({
  className: t,
  style: e,
  stylexStyles: n
}) {
  return yr({
    rootClass: "ui-markdown__image",
    stylexStyles: [UH1(t), n],
    className: t,
    style: e
  });
}
function CZ1(t) {
  const e = kB(41);
  let n, i, r, s, o, a, l;
  if (e[0] !== t) {
    const {
      src: O,
      alt: U,
      className: j,
      style: $,
      onError: H,
      onLoad: W,
      node: z,
      ...K
    } = t;
    a = O, n = U, i = j, l = $, r = H, s = W, o = K, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l;
  } else n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7];
  const [c, u] = aBr(null),
    d = c !== null && c === a,
    {
      onRichContentRenderStateChange: h
    } = ewe(g_e),
    p = oae("img");
  let f;
  e[8] !== i || e[9] !== p || e[10] !== l ? (f = Mkn({
    className: i,
    style: l,
    stylexStyles: p
  }), e[8] = i, e[9] = p, e[10] = l, e[11] = f) : f = e[11];
  const g = f;
  let _;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (_ = yr({
    rootClass: "ui-markdown__broken-image",
    stylexStyles: jH1(),
    className: "md-broken-image"
  }), e[12] = _) : _ = e[12];
  const b = _;
  let y;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (y = yr({
    rootClass: "ui-markdown__broken-image-label",
    stylexStyles: $H1()
  }), e[13] = y) : y = e[13];
  const S = y;
  let k, w;
  e[14] !== h ? (k = () => {
    h?.({
      contentType: "image",
      state: "attempt"
    });
  }, w = [h], e[14] = h, e[15] = k, e[16] = w) : (k = e[15], w = e[16]), Pgi(k, w);
  let T;
  e[17] !== r || e[18] !== h || e[19] !== a ? (T = O => {
    typeof a != "string" && a != null && console.warn("[Markdown] ImageComponent received a non-string src", a), u(typeof a == "string" ? a : null), h?.({
      contentType: "image",
      state: "error"
    }), r?.(O);
  }, e[17] = r, e[18] = h, e[19] = a, e[20] = T) : T = e[20];
  const I = T;
  let A;
  e[21] !== s || e[22] !== h ? (A = O => {
    h?.({
      contentType: "image",
      state: "success"
    }), s?.(O);
  }, e[21] = s, e[22] = h, e[23] = A) : A = e[23];
  const P = A;
  if (d) {
    let O;
    e[24] !== n ? (O = n?.trim(), e[24] = n, e[25] = O) : O = e[25];
    const U = O,
      j = U && U.length > 0 ? U : OZh,
      $ = typeof a == "string" ? a : void 0;
    let H;
    e[26] === Symbol.for("react.memo_cache_sentinel") ? (H = Yb($t, {
      name: "image-square",
      size: "base",
      color: "tertiary",
      "aria-hidden": !0
    }), e[26] = H) : H = e[26];
    let W;
    e[27] !== j ? (W = Yb("span", {
      className: S.className,
      style: S.style,
      children: j
    }), e[27] = j, e[28] = W) : W = e[28];
    let z;
    return e[29] !== j || e[30] !== $ || e[31] !== W ? (z = oBr("span", {
      className: b.className,
      style: b.style,
      role: "img",
      "aria-label": j,
      title: $,
      children: [H, W]
    }), e[29] = j, e[30] = $, e[31] = W, e[32] = z) : z = e[32], z;
  }
  const M = n ?? "";
  let N;
  return e[33] !== I || e[34] !== P || e[35] !== g.className || e[36] !== g.style || e[37] !== o || e[38] !== a || e[39] !== M ? (N = Yb("img", {
    src: a,
    alt: M,
    onError: I,
    onLoad: P,
    ...o,
    className: g.className,
    style: g.style
  }), e[33] = I, e[34] = P, e[35] = g.className, e[36] = g.style, e[37] = o, e[38] = a, e[39] = M, e[40] = N) : N = e[40], N;
}
function TZ1(t) {
  const e = kB(31);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    children: n,
    className: i,
    node: r,
    onContextMenu: s,
    style: a,
    ...o
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = Mgi(null),
    {
      getSourceText: c,
      isStreaming: u,
      onRichContentRenderStateChange: d,
      onTableContextMenu: h
    } = ewe(g_e);
  let p;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (p = yn(nGh()), e[7] = p) : p = e[7];
  const f = p,
    g = oae("table");
  let _;
  e[8] !== i || e[9] !== g || e[10] !== a ? (_ = yr({
    rootClass: "ui-markdown__table",
    stylexStyles: [iGh(), g],
    className: i,
    style: a
  }), e[8] = i, e[9] = g, e[10] = a, e[11] = _) : _ = e[11];
  const b = _;
  let y, S;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (y = () => {
    const N = l.current;
    if (!N) return;
    const O = N.querySelector("tr");
    if (!O) return;
    const U = O.children.length;
    if (U > 0) {
      const j = Math.max(BZh, Math.min(FZh, Math.round(UZh / U)));
      N.style.setProperty("--markdown-table-prose-cell-inline-size", `${j}ch`);
    }
  }, S = [], e[12] = y, e[13] = S) : (y = e[12], S = e[13]), VSa(y, S);
  let k, w;
  e[14] !== d ? (k = () => {
    d?.({
      contentType: "table",
      state: "attempt"
    }), d?.({
      contentType: "table",
      state: "success"
    });
  }, w = [d], e[14] = d, e[15] = k, e[16] = w) : (k = e[15], w = e[16]), Pgi(k, w);
  let T, I;
  e[17] !== c || e[18] !== u || e[19] !== r ? (T = () => {
    const N = l.current;
    if (N) return FW1(N, () => LW1({
      table: N,
      node: r,
      sourceText: c(),
      isStreaming: u
    }));
  }, I = [c, u, r], e[17] = c, e[18] = u, e[19] = r, e[20] = T, e[21] = I) : (T = e[20], I = e[21]), VSa(T, I);
  let A;
  e[22] !== s || e[23] !== h ? (A = N => {
    if (s?.(N), N.defaultPrevented || N.nativeEvent.defaultPrevented || OW1(N) || !h) return;
    const O = Tba(N.currentTarget);
    O && (N.preventDefault(), N.stopPropagation(), h(N, O));
  }, e[22] = s, e[23] = h, e[24] = A) : A = e[24];
  const P = A;
  let M;
  return e[25] !== n || e[26] !== P || e[27] !== o || e[28] !== b.className || e[29] !== b.style ? (M = Yb(Uf, {
    direction: "horizontal",
    scrollbarVisibility: "hover",
    className: f.className,
    style: f.style,
    children: Yb("table", {
      ref: l,
      ...o,
      className: b.className,
      onContextMenu: P,
      style: b.style,
      children: n
    })
  }), e[25] = n, e[26] = P, e[27] = o, e[28] = b.className, e[29] = b.style, e[30] = M) : M = e[30], M;
}
function EZ1(t) {
  const e = kB(14);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: u,
      className: d,
      node: h,
      style: p,
      ...f
    } = t;
    n = u, i = d, s = p, r = f, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("thead");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__thead",
    stylexStyles: [rGh(), o],
    className: i,
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== n || e[12] !== r ? (c = Yb("thead", {
    ...r,
    className: l.className,
    style: l.style,
    children: n
  }), e[9] = l.className, e[10] = l.style, e[11] = n, e[12] = r, e[13] = c) : c = e[13], c;
}
function IZ1(t) {
  const e = kB(14);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: u,
      className: d,
      node: h,
      style: p,
      ...f
    } = t;
    n = u, i = d, s = p, r = f, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("tr");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__tr",
    stylexStyles: [sGh(), o],
    className: i,
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== n || e[12] !== r ? (c = Yb("tr", {
    ...r,
    className: l.className,
    style: l.style,
    children: n
  }), e[9] = l.className, e[10] = l.style, e[11] = n, e[12] = r, e[13] = c) : c = e[13], c;
}
function xZ1(t) {
  const e = kB(14);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: u,
      className: d,
      node: h,
      style: p,
      ...f
    } = t;
    n = u, i = d, s = p, r = f, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("th");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__th",
    stylexStyles: [r4r(!0), o],
    className: i,
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  return e[9] !== l.className || e[10] !== l.style || e[11] !== n || e[12] !== r ? (c = Yb("th", {
    ...r,
    className: l.className,
    style: l.style,
    children: n
  }), e[9] = l.className, e[10] = l.style, e[11] = n, e[12] = r, e[13] = c) : c = e[13], c;
}
function AZ1(t) {
  const e = kB(17);
  let n, i, r, s;
  if (e[0] !== t) {
    const {
      children: p,
      className: f,
      node: g,
      style: _,
      ...b
    } = t;
    n = p, i = f, s = _, r = b, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s;
  } else n = e[1], i = e[2], r = e[3], s = e[4];
  const o = oae("td");
  let a;
  e[5] !== i || e[6] !== o || e[7] !== s ? (a = yr({
    rootClass: "ui-markdown__td",
    stylexStyles: [r4r(!1), o],
    className: i,
    style: s
  }), e[5] = i, e[6] = o, e[7] = s, e[8] = a) : a = e[8];
  const l = a;
  let c;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (c = yr({
    rootClass: "ui-markdown__table-cell-content",
    stylexStyles: oGh(),
    className: "md-table-cell-content"
  }), e[9] = c) : c = e[9];
  const u = c;
  let d;
  e[10] !== n ? (d = Yb("div", {
    className: u.className,
    style: u.style,
    children: n
  }), e[10] = n, e[11] = d) : d = e[11];
  let h;
  return e[12] !== r || e[13] !== d || e[14] !== l.className || e[15] !== l.style ? (h = Yb("td", {
    ...r,
    className: l.className,
    style: l.style,
    children: d
  }), e[12] = r, e[13] = d, e[14] = l.className, e[15] = l.style, e[16] = h) : h = e[16], h;
}
function RZ1(t) {
  const e = kB(6);
  let n, i;
  if (e[0] !== t) {
    const {
      children: s,
      node: o,
      ...a
    } = t;
    n = s, i = a, e[0] = t, e[1] = n, e[2] = i;
  } else n = e[1], i = e[2];
  let r;
  return e[3] !== n || e[4] !== i ? (r = Yb("span", {
    ...i,
    "data-streamdown": "strong",
    children: n
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function PZ1(t) {
  const e = kB(6);
  let n, i;
  if (e[0] !== t) {
    const {
      children: s,
      node: o,
      ...a
    } = t;
    n = s, i = a, e[0] = t, e[1] = n, e[2] = i;
  } else n = e[1], i = e[2];
  let r;
  return e[3] !== n || e[4] !== i ? (r = Yb("tbody", {
    ...i,
    "data-streamdown": "table-body",
    children: n
  }), e[3] = n, e[4] = i, e[5] = r) : r = e[5], r;
}
function MZ1(t) {
  const e = kB(6);
  let n, i;
  if (e[0] !== t) {
    const {
      children: o,
      node: a,
      ...l
    } = t;
    n = o, i = l, e[0] = t, e[1] = n, e[2] = i;
  } else n = e[1], i = e[2];
  const {
    isStreaming: r
  } = ewe(g_e);
  if (r && "data-footnotes" in i) return null;
  let s;
  return e[3] !== n || e[4] !== i ? (s = Yb("section", {
    ...i,
    children: n
  }), e[3] = n, e[4] = i, e[5] = s) : s = e[5], s;
}
function DZ1(t) {
  const e = kB(1),
    n = TZh(t),
    i = kZh(iq1, CVh, CVh);
  if (t) {
    if (!n) {
      let r;
      return e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = e9r(), e[0] = r) : r = e[0], sZ1(r);
    }
    return i === void 0 && e9r(), i;
  }
}
function NZ1(t) {
  return typeof t != "string" ? t : t.replace(/(^|\n)`{1,2}$/, "$1");
}