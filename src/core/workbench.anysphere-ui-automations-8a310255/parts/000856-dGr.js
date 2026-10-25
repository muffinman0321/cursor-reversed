function dGr(r) {
  const e = Um(14);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: _,
      className: k,
      node: x,
      style: C,
      ...E
    } = r;
    a = _, s = k, u = C, l = E, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("sup");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__sup",
    stylexStyles: [Eqr(), p],
    className: oYt(s),
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  return e[9] !== b.className || e[10] !== b.style || e[11] !== a || e[12] !== l ? (g = ko("sup", {
    ...l,
    className: b.className,
    style: b.style,
    children: a
  }), e[9] = b.className, e[10] = b.style, e[11] = a, e[12] = l, e[13] = g) : g = e[13], g;
}
i(dGr, "SuperscriptComponent");
function pGr(r) {
  const e = Um(14);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: _,
      className: k,
      node: x,
      style: C,
      ...E
    } = r;
    a = _, s = k, u = C, l = E, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("sub");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__sub",
    stylexStyles: [Aqr(), p],
    className: oYt(s),
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  return e[9] !== b.className || e[10] !== b.style || e[11] !== a || e[12] !== l ? (g = ko("sub", {
    ...l,
    className: b.className,
    style: b.style,
    children: a
  }), e[9] = b.className, e[10] = b.style, e[11] = a, e[12] = l, e[13] = g) : g = e[13], g;
}
i(pGr, "SubscriptComponent");
function mGr(r) {
  const e = Um(15),
    {
      type: a,
      checked: s,
      disabled: l,
      ...u
    } = r,
    {
      size: p,
      taskMarkerIconColor: m
    } = Bk(E3);
  if (a === "checkbox") {
    const g = !!s,
      _ = Ne({
        rootClass: "ui-markdown__task-marker",
        stylexStyles: mqr(p),
        className: u.className,
        style: u.style
      });
    let k;
    e[0] !== g ? (k = HBr(g), e[0] = g, e[1] = k) : k = e[1];
    const x = m ?? "tertiary",
      C = g ? "check-circle" : "circle";
    let E;
    e[2] !== x || e[3] !== C ? (E = ko(Mn, {
      "aria-hidden": !0,
      color: x,
      name: C,
      size: "base"
    }), e[2] = x, e[3] = C, e[4] = E) : E = e[4];
    let A;
    return e[5] !== _.className || e[6] !== _.style || e[7] !== k || e[8] !== E ? (A = ko("span", {
      "aria-label": k,
      className: _.className,
      role: "img",
      style: _.style,
      children: E
    }), e[5] = _.className, e[6] = _.style, e[7] = k, e[8] = E, e[9] = A) : A = e[9], A;
  }
  let b;
  return e[10] !== s || e[11] !== l || e[12] !== u || e[13] !== a ? (b = ko("input", {
    type: a,
    checked: s,
    disabled: l,
    ...u
  }), e[10] = s, e[11] = l, e[12] = u, e[13] = a, e[14] = b) : b = e[14], b;
}
i(mGr, "InputComponent");
function fGr(r) {
  const e = Um(20);
  let a, s, l, u, p;
  e[0] !== r ? ({
    children: a,
    className: s,
    node: l,
    style: p,
    ...u
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5]);
  const m = s?.split(/\s+/).includes("task-list-item") ?? !1;
  let b;
  e[6] !== l ? (b = sGr(l), e[6] = l, e[7] = b) : b = e[7];
  const g = b,
    _ = F0("li"),
    k = Ne({
      rootClass: "ui-markdown__list-item",
      stylexStyles: [pqr({
        task: m
      }), _],
      className: s,
      style: p
    }),
    x = m ? "" : void 0;
  let C;
  e[8] !== k.className || e[9] !== k.style || e[10] !== a || e[11] !== u || e[12] !== x ? (C = ko("li", {
    ...u,
    className: k.className,
    style: k.style,
    "data-md-list-item": "",
    "data-md-task-item": x,
    children: a
  }), e[8] = k.className, e[9] = k.style, e[10] = a, e[11] = u, e[12] = x, e[13] = C) : C = e[13];
  let E;
  e[14] !== g || e[15] !== C ? (E = ko(Fqr.Provider, {
    value: g,
    children: C
  }), e[14] = g, e[15] = C, e[16] = E) : E = e[16];
  let A;
  return e[17] !== E || e[18] !== m ? (A = ko(WIi.Provider, {
    value: m,
    children: E
  }), e[17] = E, e[18] = m, e[19] = A) : A = e[19], A;
}
i(fGr, "ListItemComponent");
function hGr({
  className: r,
  style: e,
  stylexStyles: a
}) {
  return Ne({
    rootClass: "ui-markdown__image",
    stylexStyles: [Tqr(r), a],
    className: r,
    style: e
  });
}
i(hGr, "markdownImageAttrs");
var MNi = "Image unavailable";
function gGr(r) {
  const e = Um(41);
  let a, s, l, u, p, m, b;
  if (e[0] !== r) {
    const {
      src: Z,
      alt: V,
      className: K,
      style: X,
      onError: J,
      onLoad: te,
      node: ne,
      ...ie
    } = r;
    m = Z, a = V, s = K, b = X, l = J, u = te, p = ie, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m, e[7] = b;
  } else a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6], b = e[7];
  const [g, _] = ZTe(null),
    k = g !== null && g === m,
    {
      onRichContentRenderStateChange: x
    } = Bk(E3),
    C = F0("img");
  let E;
  e[8] !== s || e[9] !== C || e[10] !== b ? (E = hGr({
    className: s,
    style: b,
    stylexStyles: C
  }), e[8] = s, e[9] = C, e[10] = b, e[11] = E) : E = e[11];
  const A = E;
  let $;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? ($ = Ne({
    rootClass: "ui-markdown__broken-image",
    stylexStyles: $qr(),
    className: "md-broken-image"
  }), e[12] = $) : $ = e[12];
  const I = $;
  let R;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (R = Ne({
    rootClass: "ui-markdown__broken-image-label",
    stylexStyles: Iqr()
  }), e[13] = R) : R = e[13];
  const M = R;
  let P, j;
  e[14] !== x ? (P = i(() => {
    x?.({
      contentType: "image",
      state: "attempt"
    });
  }, "t4"), j = [x], e[14] = x, e[15] = P, e[16] = j) : (P = e[15], j = e[16]), Upe(P, j);
  let L;
  e[17] !== l || e[18] !== x || e[19] !== m ? (L = i(Z => {
    typeof m != "string" && m != null && console.warn("[Markdown] ImageComponent received a non-string src", m), _(typeof m == "string" ? m : null), x?.({
      contentType: "image",
      state: "error"
    }), l?.(Z);
  }, "t6"), e[17] = l, e[18] = x, e[19] = m, e[20] = L) : L = e[20];
  const z = L;
  let B;
  e[21] !== u || e[22] !== x ? (B = i(Z => {
    x?.({
      contentType: "image",
      state: "success"
    }), u?.(Z);
  }, "t7"), e[21] = u, e[22] = x, e[23] = B) : B = e[23];
  const F = B;
  if (k) {
    let Z;
    e[24] !== a ? (Z = a?.trim(), e[24] = a, e[25] = Z) : Z = e[25];
    const V = Z,
      K = V && V.length > 0 ? V : MNi,
      X = typeof m == "string" ? m : void 0;
    let J;
    e[26] === Symbol.for("react.memo_cache_sentinel") ? (J = ko(Mn, {
      name: "image-square",
      size: "base",
      color: "tertiary",
      "aria-hidden": !0
    }), e[26] = J) : J = e[26];
    let te;
    e[27] !== K ? (te = ko("span", {
      className: M.className,
      style: M.style,
      children: K
    }), e[27] = K, e[28] = te) : te = e[28];
    let ne;
    return e[29] !== K || e[30] !== X || e[31] !== te ? (ne = KTe("span", {
      className: I.className,
      style: I.style,
      role: "img",
      "aria-label": K,
      title: X,
      children: [J, te]
    }), e[29] = K, e[30] = X, e[31] = te, e[32] = ne) : ne = e[32], ne;
  }
  const q = a ?? "";
  let H;
  return e[33] !== z || e[34] !== F || e[35] !== A.className || e[36] !== A.style || e[37] !== p || e[38] !== m || e[39] !== q ? (H = ko("img", {
    src: m,
    alt: q,
    onError: z,
    onLoad: F,
    ...p,
    className: A.className,
    style: A.style
  }), e[33] = z, e[34] = F, e[35] = A.className, e[36] = A.style, e[37] = p, e[38] = m, e[39] = q, e[40] = H) : H = e[40], H;
}
i(gGr, "ImageComponent");
var PNi = 60,
  jNi = 15,
  LNi = 80;
function bGr(r) {
  const e = Um(31);
  let a, s, l, u, p, m;
  e[0] !== r ? ({
    children: a,
    className: s,
    node: l,
    onContextMenu: u,
    style: m,
    ...p
  } = r, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u, e[5] = p, e[6] = m) : (a = e[1], s = e[2], l = e[3], u = e[4], p = e[5], m = e[6]);
  const b = Gpe(null),
    {
      getSourceText: g,
      isStreaming: _,
      onRichContentRenderStateChange: k,
      onTableContextMenu: x
    } = Bk(E3);
  let C;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (C = _n(_qr()), e[7] = C) : C = e[7];
  const E = C,
    A = F0("table");
  let $;
  e[8] !== s || e[9] !== A || e[10] !== m ? ($ = Ne({
    rootClass: "ui-markdown__table",
    stylexStyles: [vqr(), A],
    className: s,
    style: m
  }), e[8] = s, e[9] = A, e[10] = m, e[11] = $) : $ = e[11];
  const I = $;
  let R, M;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (R = i(() => {
    const H = b.current;
    if (!H) return;
    const Z = H.querySelector("tr");
    if (!Z) return;
    const V = Z.children.length;
    if (V > 0) {
      const K = Math.max(jNi, Math.min(PNi, Math.round(LNi / V)));
      H.style.setProperty("--markdown-table-prose-cell-inline-size", `${K}ch`);
    }
  }, "t3"), M = [], e[12] = R, e[13] = M) : (R = e[12], M = e[13]), NEt(R, M);
  let P, j;
  e[14] !== k ? (P = i(() => {
    k?.({
      contentType: "table",
      state: "attempt"
    }), k?.({
      contentType: "table",
      state: "success"
    });
  }, "t5"), j = [k], e[14] = k, e[15] = P, e[16] = j) : (P = e[15], j = e[16]), Upe(P, j);
  let L, z;
  e[17] !== g || e[18] !== _ || e[19] !== l ? (L = i(() => {
    const H = b.current;
    if (H) return bUr(H, () => hUr({
      table: H,
      node: l,
      sourceText: g(),
      isStreaming: _
    }));
  }, "t7"), z = [g, _, l], e[17] = g, e[18] = _, e[19] = l, e[20] = L, e[21] = z) : (L = e[20], z = e[21]), NEt(L, z);
  let B;
  e[22] !== u || e[23] !== x ? (B = i(H => {
    if (u?.(H), H.defaultPrevented || H.nativeEvent.defaultPrevented || gUr(H) || !x) return;
    const Z = yUr(H.currentTarget);
    Z && (H.preventDefault(), H.stopPropagation(), x(H, Z));
  }, "t9"), e[22] = u, e[23] = x, e[24] = B) : B = e[24];
  const F = B;
  let q;
  return e[25] !== a || e[26] !== F || e[27] !== p || e[28] !== I.className || e[29] !== I.style ? (q = ko(z4, {
    direction: "horizontal",
    scrollbarVisibility: "hover",
    className: E.className,
    style: E.style,
    children: ko("table", {
      ref: b,
      ...p,
      className: I.className,
      onContextMenu: F,
      style: I.style,
      children: a
    })
  }), e[25] = a, e[26] = F, e[27] = p, e[28] = I.className, e[29] = I.style, e[30] = q) : q = e[30], q;
}
i(bGr, "TableComponent");
function yGr(r) {
  const e = Um(14);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: _,
      className: k,
      node: x,
      style: C,
      ...E
    } = r;
    a = _, s = k, u = C, l = E, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("thead");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__thead",
    stylexStyles: [kqr(), p],
    className: s,
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  return e[9] !== b.className || e[10] !== b.style || e[11] !== a || e[12] !== l ? (g = ko("thead", {
    ...l,
    className: b.className,
    style: b.style,
    children: a
  }), e[9] = b.className, e[10] = b.style, e[11] = a, e[12] = l, e[13] = g) : g = e[13], g;
}
i(yGr, "TableHeadComponent");
function wGr(r) {
  const e = Um(14);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: _,
      className: k,
      node: x,
      style: C,
      ...E
    } = r;
    a = _, s = k, u = C, l = E, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("tr");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__tr",
    stylexStyles: [xqr(), p],
    className: s,
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  return e[9] !== b.className || e[10] !== b.style || e[11] !== a || e[12] !== l ? (g = ko("tr", {
    ...l,
    className: b.className,
    style: b.style,
    children: a
  }), e[9] = b.className, e[10] = b.style, e[11] = a, e[12] = l, e[13] = g) : g = e[13], g;
}
i(wGr, "TableRowComponent");
function _Gr(r) {
  const e = Um(14);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: _,
      className: k,
      node: x,
      style: C,
      ...E
    } = r;
    a = _, s = k, u = C, l = E, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("th");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__th",
    stylexStyles: [vXt(!0), p],
    className: s,
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  return e[9] !== b.className || e[10] !== b.style || e[11] !== a || e[12] !== l ? (g = ko("th", {
    ...l,
    className: b.className,
    style: b.style,
    children: a
  }), e[9] = b.className, e[10] = b.style, e[11] = a, e[12] = l, e[13] = g) : g = e[13], g;
}
i(_Gr, "ThComponent");
function vGr(r) {
  const e = Um(17);
  let a, s, l, u;
  if (e[0] !== r) {
    const {
      children: C,
      className: E,
      node: A,
      style: $,
      ...I
    } = r;
    a = C, s = E, u = $, l = I, e[0] = r, e[1] = a, e[2] = s, e[3] = l, e[4] = u;
  } else a = e[1], s = e[2], l = e[3], u = e[4];
  const p = F0("td");
  let m;
  e[5] !== s || e[6] !== p || e[7] !== u ? (m = Ne({
    rootClass: "ui-markdown__td",
    stylexStyles: [vXt(!1), p],
    className: s,
    style: u
  }), e[5] = s, e[6] = p, e[7] = u, e[8] = m) : m = e[8];
  const b = m;
  let g;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (g = Ne({
    rootClass: "ui-markdown__table-cell-content",
    stylexStyles: Cqr(),
    className: "md-table-cell-content"
  }), e[9] = g) : g = e[9];
  const _ = g;
  let k;
  e[10] !== a ? (k = ko("div", {
    className: _.className,
    style: _.style,
    children: a
  }), e[10] = a, e[11] = k) : k = e[11];
  let x;
  return e[12] !== l || e[13] !== k || e[14] !== b.className || e[15] !== b.style ? (x = ko("td", {
    ...l,
    className: b.className,
    style: b.style,
    children: k
  }), e[12] = l, e[13] = k, e[14] = b.className, e[15] = b.style, e[16] = x) : x = e[16], x;
}
i(vGr, "TdComponent");
function kGr(r) {
  const e = Um(6);
  let a, s;
  if (e[0] !== r) {
    const {
      children: u,
      node: p,
      ...m
    } = r;
    a = u, s = m, e[0] = r, e[1] = a, e[2] = s;
  } else a = e[1], s = e[2];
  let l;
  return e[3] !== a || e[4] !== s ? (l = ko("span", {
    ...s,
    "data-streamdown": "strong",
    children: a
  }), e[3] = a, e[4] = s, e[5] = l) : l = e[5], l;
}
i(kGr, "StrongComponent");
function xGr(r) {
  const e = Um(6);
  let a, s;
  if (e[0] !== r) {
    const {
      children: u,
      node: p,
      ...m
    } = r;
    a = u, s = m, e[0] = r, e[1] = a, e[2] = s;
  } else a = e[1], s = e[2];
  let l;
  return e[3] !== a || e[4] !== s ? (l = ko("tbody", {
    ...s,
    "data-streamdown": "table-body",
    children: a
  }), e[3] = a, e[4] = s, e[5] = l) : l = e[5], l;
}
i(xGr, "TableBodyComponent");
function CGr(r) {
  const e = Um(6);
  let a, s;
  if (e[0] !== r) {
    const {
      children: p,
      node: m,
      ...b
    } = r;
    a = p, s = b, e[0] = r, e[1] = a, e[2] = s;
  } else a = e[1], s = e[2];
  const {
    isStreaming: l
  } = Bk(E3);
  if (l && "data-footnotes" in s) return null;
  let u;
  return e[3] !== a || e[4] !== s ? (u = ko("section", {
    ...s,
    children: a
  }), e[3] = a, e[4] = s, e[5] = u) : u = e[5], u;
}
i(CGr, "SectionComponent");
var SGr = {
  blockquote: cGr,
  code: nGr,
  strong: kGr,
  tbody: xGr,
  section: CGr,
  del: uGr,
  sub: pGr,
  sup: dGr,
  h1: i(r => ko(Dq, {
    ...r,
    level: 1
  }), "h1"),
  h2: i(r => ko(Dq, {
    ...r,
    level: 2
  }), "h2"),
  h3: i(r => ko(Dq, {
    ...r,
    level: 3
  }), "h3"),
  h4: i(r => ko(Dq, {
    ...r,
    level: 4
  }), "h4"),
  h5: i(r => ko(Dq, {
    ...r,
    level: 5
  }), "h5"),
  h6: i(r => ko(Dq, {
    ...r,
    level: 6
  }), "h6"),
  hr: lGr,
  a: Uqr,
  input: mGr,
  img: gGr,
  li: fGr,
  ol: i(r => ko(aYt, {
    ...r,
    ordered: !0
  }), "ol"),
  p: aGr,
  table: bGr,
  thead: yGr,
  th: _Gr,
  tr: wGr,
  td: vGr,
  ul: i(r => ko(aYt, {
    ...r,
    ordered: !1
  }), "ul"),
  cite: Wqr
};
function EGr(r) {
  const e = Um(1),
    a = nYt(r),
    s = GKn(GUr, KXt, KXt);
  if (r) {
    if (!a) {
      let l;
      return e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = $Fe(), e[0] = l) : l = e[0], z1i(l);
    }
    return s === void 0 && $Fe(), s;
  }
}
i(EGr, "useMathRehypePlugins");
var DNi = O1i(i(function (e) {
  const a = Um(13),
    {
      components: s,
      isStreaming: l,
      mode: u,
      needsMathRehype: p,
      parseMarkdownIntoBlocks: m,
      pluginOptions: b,
      renderedChildren: g,
      streamingBlocks: _
    } = e,
    k = EGr(p);
  let x;
  a[0] !== k || a[1] !== b ? (x = BUr({
    ...b,
    mathRehypePlugins: k
  }), a[0] = k, a[1] = b, a[2] = x) : x = a[2];
  const {
      remarkPlugins: C,
      rehypePlugins: E
    } = x,
    $ = p && k === void 0 ? "ui-markdown__body--math-unexpanded" : void 0;
  let I;
  return a[3] !== s || a[4] !== l || a[5] !== u || a[6] !== m || a[7] !== E || a[8] !== C || a[9] !== g || a[10] !== _.BlockComponent || a[11] !== $ ? (I = ko(XLt, {
    className: $,
    mode: u,
    isAnimating: l,
    BlockComponent: _.BlockComponent,
    parseIncompleteMarkdown: !1,
    parseMarkdownIntoBlocksFn: m,
    remarkPlugins: C,
    rehypePlugins: E,
    urlTransform: YUr,
    components: s,
    controls: !1,
    linkSafety: ANi,
    children: g
  }), a[3] = s, a[4] = l, a[5] = u, a[6] = m, a[7] = E, a[8] = C, a[9] = g, a[10] = _.BlockComponent, a[11] = $, a[12] = I) : I = a[12], I;
}, "MarkdownStreamdown"));
function AGr(r) {
  return typeof r != "string" ? r : r.replace(/(^|\n)`{1,2}$/, "$1");
}
i(AGr, "stripDanglingStreamingFence");
function sYt({
  children: r,
  size: e,
  normalized: a = !1,
  normalizedHeadingSpacing: s = "default",
  singleLine: l = !1,
  gfm: u = !0,
  plugins: p,
  allowHtml: m = !1,
  sanitizeSchema: b,
  allowIcons: g = !1,
  dangerouslySkipSanitization: _ = !1,
  codeBlockWordWrap: k = !1,
  lineTokenizer: x,
  allowMermaid: C = !1,
  onRichContentRenderStateChange: E,
  allowMath: A = !1,
  isStreaming: $ = !1,
  onCodeBlockClick: I,
  onFinish: R,
  shouldFade: M,
  onInlineCodeClick: P,
  onInlineCodeClickResolved: j,
  decorateInlineCode: L,
  resolveInlineCodeTarget: z,
  getInlineCodeLanguage: B,
  onLinkClick: F,
  onLinkIntent: q,
  onLinkContextMenu: H,
  onTableContextMenu: Z,
  onInlineCodeContextMenu: V,
  onCodeBlockHeaderContextMenu: K,
  onCitationContextMenu: X,
  renderLinkContent: J,
  onCitationClick: te,
  renderCodeBlock: ne,
  copyText: ie,
  customComponents: W,
  generatedChildStyles: oe,
  allowColorTokens: le = !1,
  stylexStyles: Q,
  className: ce,
  ref: de,
  ...pe
}) {
  const ye = WBr(),
    {
      size: ue,
      plugins: ge,
      renderLinkContent: we,
      onLinkContextMenu: Ce,
      generatedChildStyles: Ae,
      taskMarkerIconColor: Se
    } = jqr(),
    je = e ?? ue ?? "md",
    He = ST(() => ye ? (Hn, Gt) => ye(Hn, GBr(Gt)) : void 0, [ye]),
    Ue = F ?? He,
    et = J ?? we,
    ut = H ?? Ce,
    nt = oe ?? Ae,
    Ve = ST(() => QUr(p ?? [], ge ?? [], Hqr()), [ge, p]),
    Ie = ST(() => {
      const Hn = W ? Object.keys(W) : [];
      return m && !Hn.includes("div") && Hn.push("div"), Hn;
    }, [W, m]),
    De = ST(() => ({
      gfm: u,
      plugins: Ve,
      allowHtml: m,
      allowIcons: g,
      allowMath: A,
      allowColorTokens: le,
      dangerouslySkipSanitization: _,
      allowedHtmlElements: Ie,
      sanitizeSchema: b
    }), [u, Ve, m, g, A, le, _, Ie, b]),
    Ze = q1i(r),
    Ge = ($ ? AGr(Ze) : r) ?? "",
    at = ST(() => qUr(Ge, {
      isStreaming: $,
      plugins: Ve
    }), [Ge, $, Ve]),
    Me = Gpe(at);
  NEt(() => {
    Me.current = at;
  }, [at]);
  const We = B1i(() => Me.current, []),
    re = ST(() => XUr(), []);
  re.setFadeTail($ && M === !0);
  const Je = $ ? re.parseIncompleteMarkdownIntoBlocks : re.parseMarkdownIntoBlocks,
    rt = Gpe($);
  $ && (rt.current = !0);
  const lt = rt.current ? "streaming" : "static",
    Fe = ST(() => ({
      allowMath: A,
      allowMermaid: C,
      isStreaming: $,
      normalized: a,
      normalizedHeadingSpacing: s,
      singleLine: l,
      size: je,
      taskMarkerIconColor: Se,
      generatedChildStyles: nt,
      onRichContentRenderStateChange: E,
      codeBlockWordWrap: k,
      lineTokenizer: x,
      onCodeBlockClick: I,
      onInlineCodeClick: P,
      onInlineCodeClickResolved: j,
      decorateInlineCode: L,
      resolveInlineCodeTarget: z,
      getInlineCodeLanguage: B,
      onLinkClick: Ue,
      onLinkIntent: q,
      onLinkContextMenu: ut,
      onTableContextMenu: Z,
      onInlineCodeContextMenu: V,
      onCodeBlockHeaderContextMenu: K,
      onCitationContextMenu: X,
      renderLinkContent: et,
      onCitationClick: te,
      renderCodeBlock: ne,
      copyText: ie,
      getSourceText: We
    }), [A, C, $, a, s, l, je, Se, nt, E, k, x, I, P, j, L, z, B, Ue, q, ut, Z, V, K, X, et, te, ne, ie, We]),
    ze = ST(() => W ? {
      ...SGr,
      ...W
    } : SGr, [W]),
    Re = ST(() => A && WUr(at), [A, at]),
    vt = Gpe($);
  Upe(() => {
    vt.current && !$ && R?.(), vt.current = $;
  }, [$, R]);
  const Rt = VXt({
      allowHtml: m,
      allowIcons: g,
      plugins: Ve
    }),
    ht = nYt(Rt),
    [wt] = ZTe(Rt && ht),
    dn = ko(DNi, {
      components: ze,
      isStreaming: $,
      mode: lt,
      needsMathRehype: Re,
      parseMarkdownIntoBlocks: Je,
      pluginOptions: De,
      renderedChildren: at,
      streamingBlocks: re
    }),
    Vt = Ne({
      rootClass: "ui-markdown",
      stylexStyles: [cqr(je, l), Q],
      className: Wr("markdown-root", a && "markdown-normalized", ce),
      style: pe.style
    }),
    {
      style: bn,
      onCopy: St,
      ...qt
    } = pe,
    fn = Zqr(),
    Rn = ev([de, fn]);
  return ko(E3.Provider, {
    value: Fe,
    children: ko(BCr, {
      value: "markdown-flow",
      children: ko("div", {
        ref: Rn,
        className: Vt.className,
        style: Vt.style,
        "data-size": je,
        ...qt,
        onCopy: Lq(St, cUr),
        children: wt ? ko(IEt, {
          fallback: null,
          children: dn
        }) : dn
      })
    })
  });
}
i(sYt, "Markdown");
var l6 = {
  description: {
    kGuDYH: "ui-fc7y3v",
    kLWn49: "ui-1yxxptd",
    kb6lSQ: "ui-1xte0cv",
    keoZOQ: "ui-1om1abp",
    kHjlTd: "ui-j0a0fe",
    kTgw9: "ui-13faqbe",
    khDVqt: "ui-1fj9vlw",
    $$css: !0
  },
  instructionBody: {
    kAzted: "ui-2lwn1j",
    kfSwDN: "ui-1hx0egp",
    $$css: !0
  },
  instructionDescription: {
    kMwMTN: "ui-1wd3ewq",
    khDVqt: "ui-126k92a",
    kfSwDN: "ui-1hx0egp",
    $$css: !0
  },
  markdownInheritColor: {
    kMwMTN: "ui-1heor9g",
    $$css: !0
  },
  actionLoading: {
    kVAEAm: "ui-j97n3o",
    $$css: !0
  },
  footer: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-ehausa",
    $$css: !0
  },
  trailingActions: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kOIVth: "ui-pkkfsy",
    $$css: !0
  },
  doubleConfirm: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kLKAdn: "ui-1t8xvyj",
    kpe85a: "ui-10cfkro",
    kGO01o: "ui-usxwy5",
    kE3dHu: "ui-193t4r6",
    kOIVth: "ui-ehausa",
    $$css: !0
  },
  doubleConfirmHint: {
    kMwMTN: "ui-19aaqeu",
    $$css: !0
  },
  doubleConfirmKeyword: {
    kMwMTN: "ui-1wd3ewq",
    k63SB2: "ui-1yl5bsf",
    $$css: !0
  }
};
function TGr({
  instruction: r
}) {
  return r ? [l6.description, l6.instructionDescription] : l6.description;
}
i(TGr, "alertDialogDescriptionStyleForProps");
function $Gr() {
  return l6.instructionBody;
}
i($Gr, "alertDialogInstructionBodyStyleForProps");
function IGr() {
  return l6.footer;
}
i(IGr, "alertDialogFooterStyleForProps");
function NGr() {
  return l6.trailingActions;
}
i(NGr, "alertDialogTrailingActionsStyleForProps");
function RGr() {
  return l6.doubleConfirm;
}
i(RGr, "alertDialogDoubleConfirmStyleForProps");
function MGr() {
  return l6.doubleConfirmHint;
}
i(MGr, "alertDialogDoubleConfirmHintStyleForProps");
function PGr() {
  return l6.doubleConfirmKeyword;
}
i(PGr, "alertDialogDoubleConfirmKeywordStyleForProps");
function jGr(r) {
  return r?.variant === "secondary" ? {
    tone: r.tone,
    variant: "secondary"
  } : {
    tone: r?.tone ?? "accent",
    variant: "primary"
  };
}
i(jGr, "suggestedActionButtonProps");
function v1e(r) {
  const e = zKn(25),
    {
      action: a,
      actionType: s,
      buttonProps: l,
      buttonRef: u,
      helpers: p,
      doubleConfirmText: m,
      doubleConfirmInput: b,
      isAnyLoading: g,
      isSelfLoading: _,
      kbs: k
    } = r;
  if (!a) return null;
  const C = m != null && m !== "" && s === "destructive" && b !== m;
  let E;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (E = Ne({
    rootClass: "ui-alert-dialog-action",
    stylexStyles: l6.actionLoading
  }), e[0] = E) : E = e[0];
  const A = E;
  let $;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? ($ = {
    className: "ui-10l6tqk ui-wa60dl ui-1nrll8i ui-11lhmoz"
  }, e[1] = $) : $ = e[1];
  const I = $;
  let R;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (R = {
    0: {},
    1: {
      className: "ui-g01cxk"
    }
  }, e[2] = R) : R = e[2];
  const M = R[!!_ << 0],
    P = _ || void 0,
    j = _ || void 0,
    L = C || g;
  let z;
  e[3] !== a || e[4] !== p || e[5] !== C ? (z = i(async () => {
    if (!C) {
      if (!a.action) {
        p.dismiss();
        return;
      }
      try {
        const H = a.action(p);
        H instanceof Promise && (await H);
      } catch (H) {
        const Z = H;
        throw p.setIsLoading(!1), Z;
      }
    }
  }, "t7"), e[3] = a, e[4] = p, e[5] = C, e[6] = z) : z = e[6];
  let B;
  e[7] !== _ ? (B = _ && Py(Mn, {
    className: I.className,
    style: I.style,
    name: "loading"
  }), e[7] = _, e[8] = B) : B = e[8];
  let F;
  e[9] !== a.label || e[10] !== M.className || e[11] !== M.style ? (F = Py("span", {
    className: M.className,
    style: M.style,
    children: a.label
  }), e[9] = a.label, e[10] = M.className, e[11] = M.style, e[12] = F) : F = e[12];
  let q;
  return e[13] !== A.className || e[14] !== A.style || e[15] !== l || e[16] !== u || e[17] !== k || e[18] !== P || e[19] !== j || e[20] !== L || e[21] !== z || e[22] !== B || e[23] !== F ? (q = Hz($a, {
    ...l,
    className: A.className,
    style: A.style,
    "data-loading": P,
    "aria-busy": j,
    disabled: L,
    kbs: k,
    ref: u,
    onClick: z,
    size: "md",
    children: [B, F]
  }), e[13] = A.className, e[14] = A.style, e[15] = l, e[16] = u, e[17] = k, e[18] = P, e[19] = j, e[20] = L, e[21] = z, e[22] = B, e[23] = F, e[24] = q) : q = e[24], q;
}
i(v1e, "AlertDialogAction");
function LGr() {
  return null;
}
i(LGr, "AlertDialogMarkdownImage");
var FNi = {
    img: LGr
  },
  ONi = {
    p: l6.markdownInheritColor
  },
  zNi = "summary, [role='tab'], [role='checkbox'], [role='switch'], [role='option']";