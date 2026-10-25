function n9f(e) {
  const t = gF(65),
    {
      children: n,
      className: i,
      node: r
    } = e,
    {
      allowMath: s,
      allowMermaid: o,
      isStreaming: a,
      onCodeBlockClick: c,
      onInlineCodeClick: l,
      onInlineCodeClickResolved: u,
      decorateInlineCode: h,
      resolveInlineCodeTarget: p,
      onInlineCodeContextMenu: g,
      onCodeBlockHeaderContextMenu: f,
      renderCodeBlock: v,
      copyText: b,
      codeBlockWordWrap: y,
      lineTokenizer: w,
      onRichContentRenderStateChange: E
    } = fde(Use),
    x = r?.position != null && r.position.start.line !== r.position.end.line,
    A = i?.startsWith("language-") || x,
    M = i === "language-mermaid";
  let D;
  if (t[0] !== s || t[1] !== n || t[2] !== i || t[3] !== r) {
    D = Symbol.for("react.early_return_sentinel");
    e: {
      const O = i?.split(/\s+/) ?? [];
      if (s && O.includes("language-math")) {
        let F;
        t[5] !== n || t[6] !== r ? (F = typeof n == "string" ? n : jzl(r), t[5] = n, t[6] = r, t[7] = F) : F = t[7], D = ov(t9f, {
          display: O.includes("math-display"),
          tex: F
        });
        break e;
      }
    }
    t[0] = s, t[1] = n, t[2] = i, t[3] = r, t[4] = D;
  } else D = t[4];
  if (D !== Symbol.for("react.early_return_sentinel")) return D;
  if (M && o && typeof n == "string") {
    let O, F;
    t[8] !== n || t[9] !== a || t[10] !== r ? (O = Gzl(r, n), F = cOl(n, a, O), t[8] = n, t[9] = a, t[10] = r, t[11] = O, t[12] = F) : (O = t[11], F = t[12]);
    const H = F,
      B = a && !O;
    let G;
    t[13] !== y || t[14] !== b || t[15] !== B || t[16] !== H ? (G = ov(LEn, {
      className: "language-mermaid",
      copyText: b,
      showIndentGuides: !1,
      streaming: B,
      wordWrap: y,
      children: H
    }), t[13] = y, t[14] = b, t[15] = B, t[16] = H, t[17] = G) : G = t[17];
    const j = y ? "contain" : "scroll";
    let q;
    t[18] !== b || t[19] !== B || t[20] !== E || t[21] !== j || t[22] !== H ? (q = ov(Xzl, {
      content: H,
      isStreaming: B,
      copyText: b,
      fit: j,
      onRenderStateChange: E
    }), t[18] = b, t[19] = B, t[20] = E, t[21] = j, t[22] = H, t[23] = q) : q = t[23];
    let z;
    return t[24] !== G || t[25] !== q ? (z = ov(GDs, {
      fallback: G,
      children: q
    }), t[24] = G, t[25] = q, t[26] = z) : z = t[26], z;
  }
  if (A && typeof n == "string") {
    let O, F, H, B;
    if (t[27] !== n || t[28] !== i || t[29] !== y || t[30] !== b || t[31] !== a || t[32] !== w || t[33] !== r || t[34] !== f || t[35] !== v) {
      H = Symbol.for("react.early_return_sentinel");
      e: {
        const Z = Gzl(r, n);
        B = cOl(n, a, Z);
        const X = i ? i.replace("language-", "") : "";
        if (F = _7l(X), F.language === "diff") {
          const K = x0f(B),
            Q = A0f(B);
          H = ov(r9f, {
            rawDiffText: B,
            copyText: b,
            children: ov(GDs, {
              fallback: ov("code", {
                className: "language-diff",
                children: B
              }),
              children: ov(Zzl, {
                original: K.original,
                modified: K.modified,
                language: Q,
                lineTokenizer: w,
                contextLines: 3
              })
            })
          });
          break e;
        }
        if (O = F.filePath && f ? K => {
          K.preventDefault(), K.stopPropagation(), f(K, {
            filePath: F.filePath,
            startLine: F.startLine,
            endLine: F.endLine
          });
        } : void 0, v) {
          const K = {
            language: F.language || "text",
            children: B,
            filePath: F.filePath ?? void 0,
            startLine: F.startLine,
            endLine: F.endLine,
            copyText: b,
            onHeaderContextMenu: O,
            wordWrap: y,
            streaming: a
          };
          H = ov(Bzl, {
            children: v(K)
          });
          break e;
        }
      }
      t[27] = n, t[28] = i, t[29] = y, t[30] = b, t[31] = a, t[32] = w, t[33] = r, t[34] = f, t[35] = v, t[36] = O, t[37] = F, t[38] = H, t[39] = B;
    } else O = t[36], F = t[37], H = t[38], B = t[39];
    if (H !== Symbol.for("react.early_return_sentinel")) return H;
    let G;
    t[40] !== c || t[41] !== F.endLine || t[42] !== F.filePath || t[43] !== F.startLine ? (G = F.filePath && c ? () => c({
      filePath: F.filePath,
      startLine: F.startLine,
      endLine: F.endLine
    }) : void 0, t[40] = c, t[41] = F.endLine, t[42] = F.filePath, t[43] = F.startLine, t[44] = G) : G = t[44];
    const j = G,
      q = `language-${F.language || "text"}`,
      z = F.filePath ?? void 0;
    let Y;
    return t[45] !== y || t[46] !== b || t[47] !== j || t[48] !== O || t[49] !== a || t[50] !== F.endLine || t[51] !== F.startLine || t[52] !== q || t[53] !== z || t[54] !== B ? (Y = ov(LEn, {
      className: q,
      filePath: z,
      startLine: F.startLine,
      endLine: F.endLine,
      onHeaderClick: j,
      onHeaderContextMenu: O,
      copyText: b,
      showIndentGuides: !1,
      streaming: a,
      wordWrap: y,
      children: B
    }), t[45] = y, t[46] = b, t[47] = j, t[48] = O, t[49] = a, t[50] = F.endLine, t[51] = F.startLine, t[52] = q, t[53] = z, t[54] = B, t[55] = Y) : Y = t[55], Y;
  }
  let L;
  return t[56] !== n || t[57] !== i || t[58] !== h || t[59] !== a || t[60] !== l || t[61] !== u || t[62] !== g || t[63] !== p ? (L = ov(i9f, {
    className: i,
    isStreaming: a,
    decorateInlineCode: h,
    onInlineCodeClick: l,
    onInlineCodeClickResolved: u,
    onInlineCodeContextMenu: g,
    resolveInlineCodeTarget: p,
    children: n
  }), t[56] = n, t[57] = i, t[58] = h, t[59] = a, t[60] = l, t[61] = u, t[62] = g, t[63] = p, t[64] = L) : L = t[64], L;
}
function i9f(e) {
  const t = gF(57),
    {
      className: n,
      children: i,
      isStreaming: r,
      decorateInlineCode: s,
      onInlineCodeClick: o,
      onInlineCodeClickResolved: a,
      onInlineCodeContextMenu: c,
      resolveInlineCodeTarget: l
    } = e,
    u = typeof i == "string" ? i : "",
    [h, p] = _Oi(),
    g = h?.target;
  let f;
  t[0] !== s || t[1] !== u ? (f = s?.(u), t[0] = s, t[1] = u, t[2] = f) : f = t[2];
  const v = f;
  let b;
  t[3] !== h || t[4] !== v ? (b = h?.decoration !== void 0 ? {
    ...v,
    ...h.decoration
  } : v, t[3] = h, t[4] = v, t[5] = b) : b = t[5];
  const y = b,
    w = y?.displayText ?? u;
  let E;
  t[6] !== r || t[7] !== l || t[8] !== v?.clickable || t[9] !== u ? (E = !!l && !r && !v?.clickable && vNi(u), t[6] = r, t[7] = l, t[8] = v?.clickable, t[9] = u, t[10] = E) : E = t[10];
  const x = E;
  let A;
  t[11] !== w ? (A = OMf(w), t[11] = w, t[12] = A) : A = t[12];
  const M = A,
    D = !!(y?.clickable && o),
    L = !!(g && a),
    O = D || L;
  let F;
  t[13] !== L || t[14] !== D || t[15] !== u ? (F = vNi(u) || L || D, t[13] = L, t[14] = D, t[15] = u, t[16] = F) : F = t[16];
  const H = F,
    B = IX("code");
  let G;
  t[17] !== n || t[18] !== B || t[19] !== O || t[20] !== u ? (G = qr({
    rootClass: "ui-markdown__inline-code",
    stylexStyles: [F7l(O), B],
    className: ri(n, O && "md-clickable-code", vNi(u) && "md-inline-path-filename-like", NMf(u) && "md-inline-variable-like")
  }), t[17] = n, t[18] = B, t[19] = O, t[20] = u, t[21] = G) : G = t[21];
  const j = G;
  let q;
  t[22] === Symbol.for("react.memo_cache_sentinel") ? (q = qr({
    rootClass: "ui-markdown__inline-path-prefix",
    stylexStyles: sDf(),
    className: "md-inline-path-prefix"
  }), t[22] = q) : q = t[22];
  const z = q;
  let Y;
  t[23] === Symbol.for("react.memo_cache_sentinel") ? (Y = qr({
    rootClass: "ui-markdown__inline-path-filename",
    stylexStyles: oDf(),
    className: "md-inline-path-filename"
  }), t[23] = Y) : Y = t[23];
  const Z = Y;
  let X, K;
  t[24] !== l || t[25] !== x || t[26] !== u ? (K = () => {
    if (!x || !l) {
      p(void 0);
      return;
    }
    p(void 0);
    const Ce = new AbortController();
    return l(u, Ce.signal).then(ye => {
      if (Ce.signal.aborted) return;
      const ke = typeof ye == "string" ? {
          target: ye
        } : ye,
        Re = ke?.target.trim();
      p(Re ? {
        target: Re,
        decoration: ke?.decoration
      } : void 0);
    }).catch(() => {
      Ce.signal.aborted || p(void 0);
    }), () => {
      Ce.abort();
    };
  }, X = [l, x, u], t[24] = l, t[25] = x, t[26] = u, t[27] = X, t[28] = K) : (X = t[27], K = t[28]), UIn(K, X);
  let Q;
  t[29] !== D || t[30] !== o || t[31] !== a || t[32] !== g || t[33] !== u ? (Q = () => {
    if (g && a) {
      a(g);
      return;
    }
    D && o && o(u);
  }, t[29] = D, t[30] = o, t[31] = a, t[32] = g, t[33] = u, t[34] = Q) : Q = t[34];
  const te = Q;
  let ee;
  t[35] !== H || t[36] !== c || t[37] !== g || t[38] !== u ? (ee = Ce => {
    !c || !H || (Ce.preventDefault(), Ce.stopPropagation(), c(Ce, g ?? u));
  }, t[35] = H, t[36] = c, t[37] = g, t[38] = u, t[39] = ee) : ee = t[39];
  const ne = ee,
    oe = O ? "button" : void 0,
    ce = O ? 0 : void 0,
    le = O ? te : void 0,
    ue = H ? ne : void 0;
  let de;
  t[40] !== te || t[41] !== O ? (de = O ? Ce => {
    (Ce.key === "Enter" || Ce.key === " ") && (Ce.preventDefault(), te());
  } : void 0, t[40] = te, t[41] = O, t[42] = de) : de = t[42];
  const pe = y?.icon;
  let fe;
  t[43] !== i || t[44] !== y || t[45] !== M ? (fe = M ? vOi(Bzl, {
    children: [M.prefix.length > 0 && ov("span", {
      className: z.className,
      style: z.style,
      children: M.prefix
    }), M.filename.length > 0 && ov("span", {
      className: Z.className,
      style: Z.style,
      children: M.filename
    })]
  }) : y?.displayText !== void 0 ? y.displayText : i, t[43] = i, t[44] = y, t[45] = M, t[46] = fe) : fe = t[46];
  let me;
  return t[47] !== j.className || t[48] !== j.style || t[49] !== oe || t[50] !== ce || t[51] !== le || t[52] !== ue || t[53] !== de || t[54] !== pe || t[55] !== fe ? (me = vOi("code", {
    className: j.className,
    style: j.style,
    role: oe,
    tabIndex: ce,
    onClick: le,
    onContextMenu: ue,
    onKeyDown: de,
    children: [pe, fe]
  }), t[47] = j.className, t[48] = j.style, t[49] = oe, t[50] = ce, t[51] = le, t[52] = ue, t[53] = de, t[54] = pe, t[55] = fe, t[56] = me) : me = t[56], me;
}
function r9f(e) {
  const t = gF(21),
    {
      rawDiffText: n,
      copyText: i,
      children: r
    } = e,
    [s, o] = _Oi(!1),
    a = $In(void 0);
  let c, l;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = () => () => clearTimeout(a.current), l = [], t[0] = c, t[1] = l) : (c = t[0], l = t[1]), UIn(c, l);
  let u;
  t[2] !== i || t[3] !== n ? (u = () => {
    clearTimeout(a.current), o(!0), i?.(n), a.current = setTimeout(() => o(!1), 2e3);
  }, t[2] = i, t[3] = n, t[4] = u) : u = t[4];
  const h = u;
  let p;
  t[5] === Symbol.for("react.memo_cache_sentinel") ? (p = qr({
    rootClass: "ui-code-block ui-code-block--diff",
    stylexStyles: Jxs()
  }), t[5] = p) : p = t[5];
  const g = p;
  let f;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (f = qr({
    rootClass: "ui-code-block-content",
    stylexStyles: eAs()
  }), t[6] = f) : f = t[6];
  const v = f;
  let b;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (b = qr({
    rootClass: "ui-code-block-copy-overlay",
    stylexStyles: tAs()
  }), t[7] = b) : b = t[7];
  const y = b;
  let w;
  t[8] !== s ? (w = qr({
    rootClass: "ui-code-block-copy",
    stylexStyles: nAs(s)
  }), t[8] = s, t[9] = w) : w = t[9];
  const E = w,
    x = g.className,
    A = g.style,
    M = v.className,
    D = v.style;
  let L;
  t[10] !== s || t[11] !== E || t[12] !== i || t[13] !== h ? (L = i && ov("div", {
    className: y.className,
    style: y.style,
    children: ov("div", {
      className: E.className,
      "data-copied": s || void 0,
      style: E.style,
      children: ov(SUt, {
        "aria-label": s ? "Copied" : "Copy code",
        tone: s ? "success" : void 0,
        icon: "copy",
        onPressedChange: B => {
          B && h();
        },
        pressed: s,
        pressedIcon: "check",
        rootStyle: uNi(),
        size: "sm",
        variant: "outline"
      })
    })
  }), t[10] = s, t[11] = E, t[12] = i, t[13] = h, t[14] = L) : L = t[14];
  let O;
  t[15] === Symbol.for("react.memo_cache_sentinel") ? (O = a7l(), t[15] = O) : O = t[15];
  let F;
  t[16] !== r ? (F = ov(n0, {
    contentStyle: O,
    direction: "horizontal",
    scrollbarVisibility: "hover",
    children: r
  }), t[16] = r, t[17] = F) : F = t[17];
  let H;
  return t[18] !== L || t[19] !== F ? (H = ov("div", {
    className: x,
    "data-ui-code-block-diff": "",
    style: A,
    children: vOi("div", {
      className: M,
      style: D,
      children: [L, F]
    })
  }), t[18] = L, t[19] = F, t[20] = H) : H = t[20], H;
}
function k8t(e) {
  const {
      children: t,
      className: n,
      level: i,
      node: r,
      style: s,
      ...o
    } = e,
    {
      normalized: a,
      normalizedHeadingSpacing: c,
      size: l
    } = fde(Use),
    u = Qzl[i],
    h = IX(u),
    p = qr({
      rootClass: "ui-markdown__heading",
      stylexStyles: [UMf(i, a, c, l), h],
      className: n,
      style: s
    });
  return Hzl(u, {
    ...o,
    className: p.className,
    style: p.style
  }, t);
}
function VDs(e) {
  const t = gF(19);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: v,
      className: b,
      node: y,
      style: w,
      ...E
    } = e;
    n = v, i = b, s = w, r = E, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const {
      normalized: o,
      normalizedHeadingSpacing: a,
      size: c,
      singleLine: l
    } = fde(Use),
    u = fde(fAs),
    h = IX("p");
  let p;
  t[5] !== i || t[6] !== u || t[7] !== h || t[8] !== o || t[9] !== a || t[10] !== l || t[11] !== c || t[12] !== s ? (p = qr({
    rootClass: "ui-markdown__paragraph",
    stylexStyles: [$Mf({
      size: c,
      flush: u,
      singleLine: l,
      normalized: o,
      normalizedHeadingSpacing: a
    }), h],
    className: i,
    style: s
  }), t[5] = i, t[6] = u, t[7] = h, t[8] = o, t[9] = a, t[10] = l, t[11] = c, t[12] = s, t[13] = p) : p = t[13];
  const g = p;
  let f;
  return t[14] !== g.className || t[15] !== g.style || t[16] !== n || t[17] !== r ? (f = ov("p", {
    ...r,
    className: g.className,
    style: g.style,
    children: n
  }), t[14] = g.className, t[15] = g.style, t[16] = n, t[17] = r, t[18] = f) : f = t[18], f;
}
function s9f(e, t) {
  const n = e ?? 1,
    i = z5f.toArray(t).filter(K5f).length,
    r = n + Math.max(i - 1, 0);
  return Math.max(String(n).length, String(r).length);
}
function o9f(e) {
  if (typeof e != "object" || e === null || !("children" in e) || !Array.isArray(e.children)) return;
  const t = e.children.find(n => !(typeof n == "object" && n !== null && "type" in n && n.type === "text" && "value" in n && typeof n.value == "string" && n.value.trim() === ""));
  if (!(typeof t != "object" || t === null)) return "tagName" in t && t.tagName === "ol" ? t : void 0;
}
function Vzl(e) {
  const t = gF(4),
    {
      children: n,
      className: i,
      node: r,
      ordered: s,
      style: o,
      ...a
    } = e,
    {
      normalized: c
    } = fde(Use),
    l = fde(vAs),
    u = fde(_As),
    h = s && r !== void 0 && r === u,
    p = i?.split(/\s+/).includes("contains-task-list") ?? !1,
    g = s ? "ol" : "ul",
    f = s ? s9f(a.start, n) : 0,
    v = IX(g),
    b = qr({
      rootClass: "ui-markdown__list",
      stylexStyles: [HMf({
        normalized: c,
        ordered: s,
        task: p,
        depth: l,
        markerDigits: f,
        leadsItem: h
      }), v],
      className: i,
      style: o
    }),
    y = vAs,
    w = l + 1,
    E = Hzl(g, {
      ...a,
      className: b.className,
      style: b.style
    }, n);
  let x;
  return t[0] !== y.Provider || t[1] !== w || t[2] !== E ? (x = ov(y.Provider, {
    value: w,
    children: E
  }), t[0] = y.Provider, t[1] = w, t[2] = E, t[3] = x) : x = t[3], x;
}
function a9f(e) {
  const t = gF(15);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: h,
      className: p,
      node: g,
      style: f,
      ...v
    } = e;
    n = h, i = p, s = f, r = v, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const {
      normalized: o
    } = fde(Use),
    a = IX("blockquote");
  let c;
  t[5] !== i || t[6] !== a || t[7] !== o || t[8] !== s ? (c = qr({
    rootClass: "ui-markdown__blockquote",
    stylexStyles: [qMf(o), a],
    className: i,
    style: s
  }), t[5] = i, t[6] = a, t[7] = o, t[8] = s, t[9] = c) : c = t[9];
  const l = c;
  let u;
  return t[10] !== l.className || t[11] !== l.style || t[12] !== n || t[13] !== r ? (u = ov(fAs.Provider, {
    value: !0,
    children: ov("blockquote", {
      ...r,
      className: l.className,
      style: l.style,
      children: n
    })
  }), t[10] = l.className, t[11] = l.style, t[12] = n, t[13] = r, t[14] = u) : u = t[14], u;
}
function c9f(e) {
  const t = gF(12);
  let n, i, r;
  if (t[0] !== e) {
    const {
      className: l,
      node: u,
      style: h,
      ...p
    } = e;
    n = l, r = h, i = p, t[0] = e, t[1] = n, t[2] = i, t[3] = r;
  } else n = t[1], i = t[2], r = t[3];
  const s = IX("hr");
  let o;
  t[4] !== n || t[5] !== s || t[6] !== r ? (o = qr({
    rootClass: "ui-markdown__hr",
    stylexStyles: [zMf(), s],
    className: n,
    style: r
  }), t[4] = n, t[5] = s, t[6] = r, t[7] = o) : o = t[7];
  const a = o;
  let c;
  return t[8] !== a.className || t[9] !== a.style || t[10] !== i ? (c = ov("hr", {
    ...i,
    className: a.className,
    style: a.style
  }), t[8] = a.className, t[9] = a.style, t[10] = i, t[11] = c) : c = t[11], c;
}
function l9f(e) {
  const t = gF(14);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: u,
      className: h,
      node: p,
      style: g,
      ...f
    } = e;
    n = u, i = h, s = g, r = f, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("del");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__del",
    stylexStyles: [JMf(), o],
    className: i,
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  return t[9] !== c.className || t[10] !== c.style || t[11] !== n || t[12] !== r ? (l = ov("del", {
    ...r,
    className: c.className,
    style: c.style,
    children: n
  }), t[9] = c.className, t[10] = c.style, t[11] = n, t[12] = r, t[13] = l) : l = t[13], l;
}
function qzl(e) {
  if (!e) return e;
  const t = e.split(/\s+/).filter(n => n.length > 0 && n !== "text-sm").join(" ");
  return t.length > 0 ? t : void 0;
}
function u9f(e) {
  const t = gF(14);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: u,
      className: h,
      node: p,
      style: g,
      ...f
    } = e;
    n = u, i = h, s = g, r = f, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("sup");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__sup",
    stylexStyles: [eDf(), o],
    className: qzl(i),
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  return t[9] !== c.className || t[10] !== c.style || t[11] !== n || t[12] !== r ? (l = ov("sup", {
    ...r,
    className: c.className,
    style: c.style,
    children: n
  }), t[9] = c.className, t[10] = c.style, t[11] = n, t[12] = r, t[13] = l) : l = t[13], l;
}
function d9f(e) {
  const t = gF(14);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: u,
      className: h,
      node: p,
      style: g,
      ...f
    } = e;
    n = u, i = h, s = g, r = f, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("sub");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__sub",
    stylexStyles: [tDf(), o],
    className: qzl(i),
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  return t[9] !== c.className || t[10] !== c.style || t[11] !== n || t[12] !== r ? (l = ov("sub", {
    ...r,
    className: c.className,
    style: c.style,
    children: n
  }), t[9] = c.className, t[10] = c.style, t[11] = n, t[12] = r, t[13] = l) : l = t[13], l;
}
function h9f(e) {
  const t = gF(15),
    {
      type: n,
      checked: i,
      disabled: r,
      ...s
    } = e,
    {
      size: o,
      taskMarkerIconColor: a
    } = fde(Use);
  if (n === "checkbox") {
    const l = !!i,
      u = qr({
        rootClass: "ui-markdown__task-marker",
        stylexStyles: GMf(o),
        className: s.className,
        style: s.style
      });
    let h;
    t[0] !== l ? (h = k7l(l), t[0] = l, t[1] = h) : h = t[1];
    const p = a ?? "tertiary",
      g = l ? "check-circle" : "circle";
    let f;
    t[2] !== p || t[3] !== g ? (f = ov(ki, {
      "aria-hidden": !0,
      color: p,
      name: g,
      size: "base"
    }), t[2] = p, t[3] = g, t[4] = f) : f = t[4];
    let v;
    return t[5] !== u.className || t[6] !== u.style || t[7] !== h || t[8] !== f ? (v = ov("span", {
      "aria-label": h,
      className: u.className,
      role: "img",
      style: u.style,
      children: f
    }), t[5] = u.className, t[6] = u.style, t[7] = h, t[8] = f, t[9] = v) : v = t[9], v;
  }
  let c;
  return t[10] !== i || t[11] !== r || t[12] !== s || t[13] !== n ? (c = ov("input", {
    type: n,
    checked: i,
    disabled: r,
    ...s
  }), t[10] = i, t[11] = r, t[12] = s, t[13] = n, t[14] = c) : c = t[14], c;
}
function p9f(e) {
  const t = gF(20);
  let n, i, r, s, o;
  t[0] !== e ? ({
    children: n,
    className: i,
    node: r,
    style: o,
    ...s
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5]);
  const a = i?.split(/\s+/).includes("task-list-item") ?? !1;
  let c;
  t[6] !== r ? (c = o9f(r), t[6] = r, t[7] = c) : c = t[7];
  const l = c,
    u = IX("li"),
    h = qr({
      rootClass: "ui-markdown__list-item",
      stylexStyles: [WMf({
        task: a
      }), u],
      className: i,
      style: o
    }),
    p = a ? "" : void 0;
  let g;
  t[8] !== h.className || t[9] !== h.style || t[10] !== n || t[11] !== s || t[12] !== p ? (g = ov("li", {
    ...s,
    className: h.className,
    style: h.style,
    "data-md-list-item": "",
    "data-md-task-item": p,
    children: n
  }), t[8] = h.className, t[9] = h.style, t[10] = n, t[11] = s, t[12] = p, t[13] = g) : g = t[13];
  let f;
  t[14] !== l || t[15] !== g ? (f = ov(_As.Provider, {
    value: l,
    children: g
  }), t[14] = l, t[15] = g, t[16] = f) : f = t[16];
  let v;
  return t[17] !== f || t[18] !== a ? (v = ov(t$l.Provider, {
    value: a,
    children: f
  }), t[17] = f, t[18] = a, t[19] = v) : v = t[19], v;
}
function HIn({
  className: e,
  style: t,
  stylexStyles: n
}) {
  return qr({
    rootClass: "ui-markdown__image",
    stylexStyles: [nDf(e), n],
    className: e,
    style: t
  });
}
function m9f(e) {
  const t = gF(41);
  let n, i, r, s, o, a, c;
  if (t[0] !== e) {
    const {
      src: B,
      alt: G,
      className: j,
      style: q,
      onError: z,
      onLoad: Y,
      node: Z,
      ...X
    } = e;
    a = B, n = G, i = j, c = q, r = z, s = Y, o = X, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a, t[7] = c;
  } else n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6], c = t[7];
  const [l, u] = _Oi(null),
    h = l !== null && l === a,
    {
      onRichContentRenderStateChange: p
    } = fde(Use),
    g = IX("img");
  let f;
  t[8] !== i || t[9] !== g || t[10] !== c ? (f = HIn({
    className: i,
    style: c,
    stylexStyles: g
  }), t[8] = i, t[9] = g, t[10] = c, t[11] = f) : f = t[11];
  const v = f;
  let b;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (b = qr({
    rootClass: "ui-markdown__broken-image",
    stylexStyles: iDf(),
    className: "md-broken-image"
  }), t[12] = b) : b = t[12];
  const y = b;
  let w;
  t[13] === Symbol.for("react.memo_cache_sentinel") ? (w = qr({
    rootClass: "ui-markdown__broken-image-label",
    stylexStyles: rDf()
  }), t[13] = w) : w = t[13];
  const E = w;
  let x, A;
  t[14] !== p ? (x = () => {
    p?.({
      contentType: "image",
      state: "attempt"
    });
  }, A = [p], t[14] = p, t[15] = x, t[16] = A) : (x = t[15], A = t[16]), UIn(x, A);
  let M;
  t[17] !== r || t[18] !== p || t[19] !== a ? (M = B => {
    typeof a != "string" && a != null && console.warn("[Markdown] ImageComponent received a non-string src", a), u(typeof a == "string" ? a : null), p?.({
      contentType: "image",
      state: "error"
    }), r?.(B);
  }, t[17] = r, t[18] = p, t[19] = a, t[20] = M) : M = t[20];
  const D = M;
  let L;
  t[21] !== s || t[22] !== p ? (L = B => {
    p?.({
      contentType: "image",
      state: "success"
    }), s?.(B);
  }, t[21] = s, t[22] = p, t[23] = L) : L = t[23];
  const O = L;
  if (h) {
    let B;
    t[24] !== n ? (B = n?.trim(), t[24] = n, t[25] = B) : B = t[25];
    const G = B,
      j = G && G.length > 0 ? G : Jzl,
      q = typeof a == "string" ? a : void 0;
    let z;
    t[26] === Symbol.for("react.memo_cache_sentinel") ? (z = ov(ki, {
      name: "image-square",
      size: "base",
      color: "tertiary",
      "aria-hidden": !0
    }), t[26] = z) : z = t[26];
    let Y;
    t[27] !== j ? (Y = ov("span", {
      className: E.className,
      style: E.style,
      children: j
    }), t[27] = j, t[28] = Y) : Y = t[28];
    let Z;
    return t[29] !== j || t[30] !== q || t[31] !== Y ? (Z = vOi("span", {
      className: y.className,
      style: y.style,
      role: "img",
      "aria-label": j,
      title: q,
      children: [z, Y]
    }), t[29] = j, t[30] = q, t[31] = Y, t[32] = Z) : Z = t[32], Z;
  }
  const F = n ?? "";
  let H;
  return t[33] !== D || t[34] !== O || t[35] !== v.className || t[36] !== v.style || t[37] !== o || t[38] !== a || t[39] !== F ? (H = ov("img", {
    src: a,
    alt: F,
    onError: D,
    onLoad: O,
    ...o,
    className: v.className,
    style: v.style
  }), t[33] = D, t[34] = O, t[35] = v.className, t[36] = v.style, t[37] = o, t[38] = a, t[39] = F, t[40] = H) : H = t[40], H;
}
function g9f(e) {
  const t = gF(31);
  let n, i, r, s, o, a;
  t[0] !== e ? ({
    children: n,
    className: i,
    node: r,
    onContextMenu: s,
    style: a,
    ...o
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s, t[5] = o, t[6] = a) : (n = t[1], i = t[2], r = t[3], s = t[4], o = t[5], a = t[6]);
  const c = $In(null),
    {
      getSourceText: l,
      isStreaming: u,
      onRichContentRenderStateChange: h,
      onTableContextMenu: p
    } = fde(Use);
  let g;
  t[7] === Symbol.for("react.memo_cache_sentinel") ? (g = Pn(KMf()), t[7] = g) : g = t[7];
  const f = g,
    v = IX("table");
  let b;
  t[8] !== i || t[9] !== v || t[10] !== a ? (b = qr({
    rootClass: "ui-markdown__table",
    stylexStyles: [YMf(), v],
    className: i,
    style: a
  }), t[8] = i, t[9] = v, t[10] = a, t[11] = b) : b = t[11];
  const y = b;
  let w, E;
  t[12] === Symbol.for("react.memo_cache_sentinel") ? (w = () => {
    const H = c.current;
    if (!H) return;
    const B = H.querySelector("tr");
    if (!B) return;
    const G = B.children.length;
    if (G > 0) {
      const j = Math.max(tKl, Math.min(eKl, Math.round(nKl / G)));
      H.style.setProperty("--markdown-table-prose-cell-inline-size", `${j}ch`);
    }
  }, E = [], t[12] = w, t[13] = E) : (w = t[12], E = t[13]), jDs(w, E);
  let x, A;
  t[14] !== h ? (x = () => {
    h?.({
      contentType: "table",
      state: "attempt"
    }), h?.({
      contentType: "table",
      state: "success"
    });
  }, A = [h], t[14] = h, t[15] = x, t[16] = A) : (x = t[15], A = t[16]), UIn(x, A);
  let M, D;
  t[17] !== l || t[18] !== u || t[19] !== r ? (M = () => {
    const H = c.current;
    if (H) return QDf(H, () => XDf({
      table: H,
      node: r,
      sourceText: l(),
      isStreaming: u
    }));
  }, D = [l, u, r], t[17] = l, t[18] = u, t[19] = r, t[20] = M, t[21] = D) : (M = t[20], D = t[21]), jDs(M, D);
  let L;
  t[22] !== s || t[23] !== p ? (L = H => {
    if (s?.(H), H.defaultPrevented || H.nativeEvent.defaultPrevented || ZDf(H) || !p) return;
    const B = JDf(H.currentTarget);
    B && (H.preventDefault(), H.stopPropagation(), p(H, B));
  }, t[22] = s, t[23] = p, t[24] = L) : L = t[24];
  const O = L;
  let F;
  return t[25] !== n || t[26] !== O || t[27] !== o || t[28] !== y.className || t[29] !== y.style ? (F = ov(n0, {
    direction: "horizontal",
    scrollbarVisibility: "hover",
    className: f.className,
    style: f.style,
    children: ov("table", {
      ref: c,
      ...o,
      className: y.className,
      onContextMenu: O,
      style: y.style,
      children: n
    })
  }), t[25] = n, t[26] = O, t[27] = o, t[28] = y.className, t[29] = y.style, t[30] = F) : F = t[30], F;
}
function f9f(e) {
  const t = gF(14);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: u,
      className: h,
      node: p,
      style: g,
      ...f
    } = e;
    n = u, i = h, s = g, r = f, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("thead");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__thead",
    stylexStyles: [XMf(), o],
    className: i,
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  return t[9] !== c.className || t[10] !== c.style || t[11] !== n || t[12] !== r ? (l = ov("thead", {
    ...r,
    className: c.className,
    style: c.style,
    children: n
  }), t[9] = c.className, t[10] = c.style, t[11] = n, t[12] = r, t[13] = l) : l = t[13], l;
}
function v9f(e) {
  const t = gF(14);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: u,
      className: h,
      node: p,
      style: g,
      ...f
    } = e;
    n = u, i = h, s = g, r = f, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("tr");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__tr",
    stylexStyles: [ZMf(), o],
    className: i,
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  return t[9] !== c.className || t[10] !== c.style || t[11] !== n || t[12] !== r ? (l = ov("tr", {
    ...r,
    className: c.className,
    style: c.style,
    children: n
  }), t[9] = c.className, t[10] = c.style, t[11] = n, t[12] = r, t[13] = l) : l = t[13], l;
}
function _9f(e) {
  const t = gF(14);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: u,
      className: h,
      node: p,
      style: g,
      ...f
    } = e;
    n = u, i = h, s = g, r = f, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("th");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__th",
    stylexStyles: [B7l(!0), o],
    className: i,
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  return t[9] !== c.className || t[10] !== c.style || t[11] !== n || t[12] !== r ? (l = ov("th", {
    ...r,
    className: c.className,
    style: c.style,
    children: n
  }), t[9] = c.className, t[10] = c.style, t[11] = n, t[12] = r, t[13] = l) : l = t[13], l;
}
function b9f(e) {
  const t = gF(17);
  let n, i, r, s;
  if (t[0] !== e) {
    const {
      children: g,
      className: f,
      node: v,
      style: b,
      ...y
    } = e;
    n = g, i = f, s = b, r = y, t[0] = e, t[1] = n, t[2] = i, t[3] = r, t[4] = s;
  } else n = t[1], i = t[2], r = t[3], s = t[4];
  const o = IX("td");
  let a;
  t[5] !== i || t[6] !== o || t[7] !== s ? (a = qr({
    rootClass: "ui-markdown__td",
    stylexStyles: [B7l(!1), o],
    className: i,
    style: s
  }), t[5] = i, t[6] = o, t[7] = s, t[8] = a) : a = t[8];
  const c = a;
  let l;
  t[9] === Symbol.for("react.memo_cache_sentinel") ? (l = qr({
    rootClass: "ui-markdown__table-cell-content",
    stylexStyles: QMf(),
    className: "md-table-cell-content"
  }), t[9] = l) : l = t[9];
  const u = l;
  let h;
  t[10] !== n ? (h = ov("div", {
    className: u.className,
    style: u.style,
    children: n
  }), t[10] = n, t[11] = h) : h = t[11];
  let p;
  return t[12] !== r || t[13] !== h || t[14] !== c.className || t[15] !== c.style ? (p = ov("td", {
    ...r,
    className: c.className,
    style: c.style,
    children: h
  }), t[12] = r, t[13] = h, t[14] = c.className, t[15] = c.style, t[16] = p) : p = t[16], p;
}
function y9f(e) {
  const t = gF(6);
  let n, i;
  if (t[0] !== e) {
    const {
      children: s,
      node: o,
      ...a
    } = e;
    n = s, i = a, t[0] = e, t[1] = n, t[2] = i;
  } else n = t[1], i = t[2];
  let r;
  return t[3] !== n || t[4] !== i ? (r = ov("span", {
    ...i,
    "data-streamdown": "strong",
    children: n
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function S9f(e) {
  const t = gF(6);
  let n, i;
  if (t[0] !== e) {
    const {
      children: s,
      node: o,
      ...a
    } = e;
    n = s, i = a, t[0] = e, t[1] = n, t[2] = i;
  } else n = t[1], i = t[2];
  let r;
  return t[3] !== n || t[4] !== i ? (r = ov("tbody", {
    ...i,
    "data-streamdown": "table-body",
    children: n
  }), t[3] = n, t[4] = i, t[5] = r) : r = t[5], r;
}
function k9f(e) {
  const t = gF(6);
  let n, i;
  if (t[0] !== e) {
    const {
      children: o,
      node: a,
      ...c
    } = e;
    n = o, i = c, t[0] = e, t[1] = n, t[2] = i;
  } else n = t[1], i = t[2];
  const {
    isStreaming: r
  } = fde(Use);
  if (r && "data-footnotes" in i) return null;
  let s;
  return t[3] !== n || t[4] !== i ? (s = ov("section", {
    ...i,
    children: n
  }), t[3] = n, t[4] = i, t[5] = s) : s = t[5], s;
}
function w9f(e) {
  const t = gF(1),
    n = Wzl(e),
    i = Uzl(yLf, oGl, oGl);
  if (e) {
    if (!n) {
      let r;
      return t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = m2i(), t[0] = r) : r = t[0], Y5f(r);
    }
    return i === void 0 && m2i(), i;
  }
}
function C9f(e) {
  return typeof e != "string" ? e : e.replace(/(^|\n)`{1,2}$/, "$1");
}