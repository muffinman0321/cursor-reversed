function CeS(e, t, n) {
  const i = UJy();
  let r = 0;
  const s = [],
    o = [],
    a = [],
    c = [];
  let l = !1,
    u = 0,
    h = 0,
    p = !1,
    g = "text",
    f = null,
    v = !1,
    b = !1,
    y = !1,
    w = !1,
    E = !1;
  for (const O of i.segment(e)) for (const F of ueS(O.segment, O.isWordLike ?? !1, O.index, n)) {
    const H = F.kind === "text",
      B = seS(F.text, F.isWordLike, F.kind),
      G = dme(F.text),
      j = Qnm(F.text),
      q = AVn(F.text),
      z = ica(F.text),
      Y = oeS(F.text),
      Z = F.start + F.text.length,
      X = zWe(e, F.start, t) ?? (v || G ? null : swr(e, F.text, t, F.start));
    let K = !1;
    if (t.carryCJKAfterClosingQuote && H && l && g === "text" && G && v && y) K = !0;else if (H && l && g === "text" && ZJy(F.text) && v) K = !0;else if (H && l && g === "text" && w) K = !0;else if (H && l && g === "text" && F.isWordLike && j && E) K = !0;else if (B !== null && l && g === "text" && f === B && X !== !1) {
      h = Z;
      continue;
    } else H && !F.isWordLike && l && g === "text" && !v && (XJy(F.text) || F.text === "-" && p) && (K = !0);
    H && l && g === "text" && X !== null && (K = X), K ? (h = Z, p = p || F.isWordLike, f = null, v = v || G, b = b || j, y = z, w = Y, E = eim(b, q)) : (l && (s[r] = e.slice(u, h), o[r] = p, a[r] = g, c[r] = u, r++), l = !0, u = F.start, h = Z, p = F.isWordLike, g = F.kind, f = B, v = G, b = j, y = z, w = Y, E = eim(j, q));
  }
  l && (s[r] = e.slice(u, h), o[r] = p, a[r] = g, c[r] = u, r++);
  for (let O = 1; O < r; O++) a[O] === "text" && !o[O] && tca(s[O]) && a[O - 1] === "text" && !dme(s[O - 1]) && (zWe(e, c[O], t) ?? swr(e, s[O], t, c[O])) !== !1 && (s[O - 1] += s[O], o[O - 1] = o[O - 1] || o[O], s[O] = "");
  let x = -1,
    A = null;
  for (let O = r - 1; O >= 0; O--) {
    const F = s[O];
    if (F.length === 0) continue;
    const H = A?.at(-1) ?? (x >= 0 ? s[x] : null);
    if (a[O] === "text" && !o[O] && H !== null && a[x] === "text" && ((zWe(e, c[O] + F.length, t) ?? (QJy(F) && swr(F, H, t) !== !1)) || F === "-" && ieS(H))) {
      A === null && (A = []), A.push(F), c[x] = c[O], s[O] = "";
      continue;
    }
    A !== null && (s[x] = tim(A, s[x]), A = null), x = O;
  }
  A !== null && (s[x] = tim(A, s[x]));
  let M = 0;
  for (let O = 0; O < r; O++) {
    const F = s[O];
    F.length !== 0 && (M !== O && (s[M] = F, o[M] = o[O], a[M] = a[O], c[M] = c[O]), M++);
  }
  s.length = M, o.length = M, a.length = M, c.length = M;
  const D = keS({
      len: M,
      texts: s,
      isWordLike: o,
      kinds: a,
      starts: c
    }),
    L = SeS(yeS(peS(D, e, t), e, t), e, t);
  weS(L);
  for (let O = 0; O < L.len - 1; O++) {
    const F = aeS(L.texts[O]);
    F !== null && (L.kinds[O] !== "space" && L.kinds[O] !== "preserved-space" || L.kinds[O + 1] !== "text" || !Qnm(L.texts[O + 1]) || (L.texts[O] = F.space, L.isWordLike[O] = !1, L.kinds[O] = L.kinds[O] === "preserved-space" ? "preserved-space" : "space", L.texts[O + 1] = F.marks + L.texts[O + 1], L.starts[O + 1] = L.starts[O] + F.space.length));
  }
  return L;
}
function TeS(e, t, n) {
  if (t.len <= 1) return t;
  const i = [],
    r = [],
    s = [],
    o = [];
  let a = -1,
    c = !1;
  function l(p) {
    i.push(t.texts[p]), r.push(t.isWordLike[p]), s.push("text"), o.push(t.starts[p]);
  }
  function u(p, g) {
    let f = !1;
    for (let y = p; y < g; y++) f = f || t.isWordLike[y];
    const v = t.starts[p],
      b = g < t.len ? t.starts[g] : e.length;
    i.push(e.slice(v, b)), r.push(f), s.push("text"), o.push(v);
  }
  function h(p) {
    if (!(a < 0)) {
      if (c) a + 1 === p ? l(a) : u(a, p);else for (let g = a; g < p; g++) l(g);
      a = -1, c = !1;
    }
  }
  for (let p = 0; p < t.len; p++) {
    const g = t.texts[p],
      f = t.kinds[p];
    if (f === "text") {
      a >= 0 && (!Jnm(t.texts[p - 1], n.breakKeepAllAfterPunctuation) || zWe(e, t.starts[p], n) === !1) && h(p), a < 0 && (a = p), c = c || dme(g);
      continue;
    }
    h(p), i.push(g), r.push(t.isWordLike[p]), s.push(f), o.push(t.starts[p]);
  }
  return h(t.len), {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function cim(e, t) {
  const n = e.charCodeAt(t + 1);
  if (n < 128) {
    if (n < 48 || n > 57) return !1;
  } else {
    const i = e.codePointAt(t + 1);
    if (i === void 0 || !xVn.test(String.fromCodePoint(i))) return !1;
  }
  for (let i = t; i > 0;) {
    const r = Zen(e, i),
      s = e.slice(r, i);
    if (!qWe.test(s)) return dme(s) || !/[\p{L}\p{N}]/u.test(s);
    i = r;
  }
  return !0;
}
function EeS(e, t) {
  const n = [];
  let i = 0,
    r = 0,
    s = !1,
    o = !1,
    a = !1,
    c = !1,
    l = !1;
  function u() {
    r !== i && (n.push({
      text: e.slice(i, r),
      start: i,
      overflow: s ? c ? "grapheme" : "none" : "word-like"
    }), i = r, s = !1, o = !1, a = !1, c = !1, l = !1);
  }
  function h(g, f, v) {
    i = f, r = f + g.length, s = v, c = g === "-", o = ica(g), a = rwr.has(g);
  }
  function p(g, f) {
    r += g.length, s = s || f, c = c || g === "-";
    const v = ica(g);
    g.length === 1 && IAt.has(g) ? o = o || v : o = v, a = !1;
  }
  for (const g of Xen().segment(e)) {
    const f = g.segment,
      v = dme(f);
    if (r === i) {
      h(f, g.index, v);
      continue;
    }
    const b = f === "-" && s;
    if (b && cim(e, g.index) && (l = !0), a || Jaa.has(f) || IAt.has(f) || b || l && !v || t.carryCJKAfterClosingQuote && v && o) {
      p(f, v);
      continue;
    }
    if (!s && !v) {
      p(f, v);
      continue;
    }
    u(), h(f, g.index, v);
  }
  return u(), n;
}
function IeS(e, t, n) {
  if (t.length <= 1) return t;
  const i = [];
  let r = -1,
    s = !1;
  function o(c, l) {
    const u = t[c].start,
      h = l < t.length ? t[l].start : e.length;
    i.push({
      text: e.slice(u, h),
      start: u,
      overflow: "word-like"
    });
  }
  function a(c) {
    if (!(r < 0)) {
      if (s) r + 1 === c ? i.push(t[r]) : o(r, c);else for (let l = r; l < c; l++) i.push(t[l]);
      r = -1, s = !1;
    }
  }
  for (let c = 0; c < t.length; c++) {
    const l = t[c];
    r >= 0 && (!Jnm(t[c - 1].text, n.breakKeepAllAfterPunctuation) || zWe(e, l.start, n) === !1) && a(c), r < 0 && (r = c), s = s || dme(l.text);
  }
  return a(t.length), i;
}
function xeS(e, t, n) {
  const i = EeS(e, t);
  return n === "keep-all" ? IeS(e, i, t) : i;
}
function AeS(e) {
  return e === "-" || e === "\u058A" || e === "\u2010" || e === "\u2012" || e === "\u2013" || e === "\u2014";
}
function ReS(e) {
  if (e.length === 0 || /\p{Cf}/u.test(e)) return !1;
  for (const {
    segment: t
  } of Xen().segment(e)) {
    const n = String.fromCodePoint(t.codePointAt(0));
    if (!/[\p{P}\p{S}]/u.test(n) || iim.test(n) || t.includes("\uFE0F") || /\p{Emoji_Modifier}/u.test(n)) return !1;
  }
  return !0;
}
function MeS(e) {
  if (!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(e)) return null;
  const t = [];
  let n = 0;
  for (const i of Xen().segment(e)) {
    n++;
    const r = i.segment === "-" && cim(e, i.index);
    AeS(i.segment) && !r && t.push(n);
  }
  return t.length === 0 ? null : t;
}
function DeS(e, t, n = "normal", i = "normal") {
  const r = n === "pre-wrap" ? FJy(e) : OJy(e);
  if (r.length === 0) return {
    normalized: r,
    len: 0,
    texts: [],
    isWordLike: [],
    kinds: [],
    starts: []
  };
  const s = CeS(r, t, n),
    o = i === "keep-all" ? TeS(r, s, t) : s;
  return {
    normalized: r,
    ...o
  };
}
I();
var Qen = null,
  lim = new Map(),
  Jen = null,
  PeS = 96,
  LeS = /\p{Emoji_Presentation}/u,
  NeS = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u,
  uim = new Map();
function oca() {
  if (Qen !== null) return Qen;
  if (typeof OffscreenCanvas < "u") return Qen = new OffscreenCanvas(1, 1).getContext("2d"), Qen;
  if (typeof document < "u") return Qen = document.createElement("canvas").getContext("2d"), Qen;
  throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
}
function OeS(e) {
  let t = lim.get(e);
  return t || (t = new Map(), lim.set(e, t)), t;
}
function vat(e, t) {
  let n = t.get(e);
  return n === void 0 && (n = {
    width: oca().measureText(e).width
  }, t.set(e, n)), n;
}
function awr() {
  if (Jen !== null) return Jen;
  if (typeof navigator > "u") return Jen = {
    geckoAsciiLineBreaks: !1,
    lineFitEpsilon: .005,
    carryCJKAfterClosingQuote: !1,
    breakKeepAllAfterPunctuation: !0,
    preferPrefixWidthsForBreakableRuns: !1
  }, Jen;
  const e = navigator.userAgent,
    n = navigator.vendor === "Apple Computer, Inc." && e.includes("Safari/") && !e.includes("Chrome/") && !e.includes("Chromium/") && !e.includes("CriOS/") && !e.includes("FxiOS/") && !e.includes("EdgiOS/"),
    i = e.includes("Chrome/") || e.includes("Chromium/") || e.includes("CriOS/") || e.includes("Edg/");
  return Jen = {
    geckoAsciiLineBreaks: e.includes("Firefox/") && !e.includes("FxiOS/"),
    lineFitEpsilon: n ? 1 / 64 : .005,
    carryCJKAfterClosingQuote: i,
    breakKeepAllAfterPunctuation: !n,
    preferPrefixWidthsForBreakableRuns: n
  }, Jen;
}
function FeS(e) {
  const t = e.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);
  return t ? parseFloat(t[1]) : 16;
}
function BeS(e) {
  return LeS.test(e) || e.includes("\uFE0F");
}
function UeS(e) {
  return NeS.test(e);
}
function $eS(e) {
  let t = uim.get(e);
  if (t !== void 0) return t;
  const n = FeS(e),
    i = oca();
  i.font = e;
  const r = i.measureText("\u{1F600}").width;
  if (t = 0, r > n + .5 && typeof document < "u" && document.body !== null) {
    const s = document.createElement("span");
    s.style.font = e, s.style.display = "inline-block", s.style.visibility = "hidden", s.style.position = "absolute", s.textContent = "\u{1F600}", document.body.appendChild(s);
    const o = s.getBoundingClientRect().width;
    document.body.removeChild(s), r - o > .5 && (t = r - o);
  }
  return uim.set(e, t), t;
}
function HeS(e) {
  let t = 0;
  const n = Xen();
  for (const i of n.segment(e)) BeS(i.segment) && t++;
  return t;
}
function WeS(e, t) {
  return t.emojiCount === void 0 && (t.emojiCount = HeS(e)), t.emojiCount;
}
function AAt(e, t, n) {
  return n === 0 ? t.width : t.width - WeS(e, t) * n;
}
function GeS(e, t, n, i, r) {
  if (t.breakableFitAdvances !== void 0 && t.breakableFitMode === r) return t.breakableFitAdvances;
  t.breakableFitMode = r;
  const s = Xen(),
    o = [];
  for (const u of s.segment(e)) o.push(u.segment);
  if (o.length <= 1) return t.breakableFitAdvances = null, t.breakableFitAdvances;
  if (r === "sum-graphemes") {
    const u = [];
    for (const h of o) {
      const p = vat(h, n);
      u.push(AAt(h, p, i));
    }
    return t.breakableFitAdvances = u, t.breakableFitAdvances;
  }
  if (r === "pair-context" || o.length > PeS) {
    const u = [];
    let h = null,
      p = 0;
    for (const g of o) {
      const f = vat(g, n),
        v = AAt(g, f, i);
      if (h === null) u.push(v);else {
        const b = h + g,
          y = vat(b, n);
        u.push(AAt(b, y, i) - p);
      }
      h = g, p = v;
    }
    return t.breakableFitAdvances = u, t.breakableFitAdvances;
  }
  const a = [];
  let c = "",
    l = 0;
  for (const u of o) {
    c += u;
    const h = vat(c, n),
      p = AAt(c, h, i);
    a.push(p - l), l = p;
  }
  return t.breakableFitAdvances = a, t.breakableFitAdvances;
}
function jeS(e, t) {
  const n = oca();
  n.font = e;
  const i = OeS(e),
    r = t ? $eS(e) : 0;
  return {
    cache: i,
    emojiCorrection: r
  };
}
I();
function VeS(e, t, n) {
  return n === 0 && t > 0 && t < e.length && e[t - 1] === "soft-hyphen";
}
function qeS(e) {
  return e === "space" || e === "zero-width-break" || e === "soft-hyphen";
}
function dim(e) {
  return e === "space" || e === "preserved-space" || e === "tab" || e === "zero-width-break" || e === "soft-hyphen";
}
function him(e, t, n = e.widths.length) {
  for (; t < n;) {
    const i = e.kinds[t];
    if (!qeS(i)) break;
    t++;
  }
  return t;
}
function zeS(e, t) {
  if (t <= 0) return 0;
  const n = e % t;
  return Math.abs(n) <= 1e-6 ? t : t - n;
}
function KeS(e, t, n) {
  return e.letterSpacing !== 0 && t && e.spacingGraphemeCounts[n] > 0 ? e.letterSpacing : 0;
}
function aca(e, t) {
  return t === 0 ? 0 : e + t;
}
function YeS(e, t) {
  return e.letterSpacing !== 0 && e.spacingGraphemeCounts[t] > 0 ? e.letterSpacing : 0;
}
function XeS(e, t, n, i, r) {
  const s = t === "tab" ? r + YeS(e, n) : e.lineEndFitAdvances[n];
  return aca(i, s);
}
function pim(e, t, n, i) {
  const r = t === "tab" ? 0 : e.lineEndFitAdvances[n];
  return aca(i, r);
}
function mim(e, t, n, i, r) {
  const s = t === "tab" ? r : e.lineEndPaintAdvances[n];
  return aca(i, s);
}
function ZeS(e, t, n) {
  return e.letterSpacing !== 0 && t ? n + e.letterSpacing : n;
}
function QeS(e, t) {
  return e.letterSpacing === 0 ? t : t + e.letterSpacing;
}
function cca(e, t, n) {
  let i = t;
  if (i >= e.length || e[i] >= n) return i;
  let r = e.length;
  for (i++; i < r;) {
    const s = Math.floor((i + r) / 2);
    e[s] < n ? i = s + 1 : r = s;
  }
  return i;
}
function JeS(e, t, n, i, r) {
  if (e.letterSpacing === 0) return 0;
  if (r > 0) return e.spacingGraphemeCounts[i] > 0 ? e.letterSpacing : 0;
  if (VeS(e.kinds, i, r)) return 0;
  for (let s = i - 1; s >= t; s--) {
    const o = e.kinds[s];
    if (!(o === "space" || o === "zero-width-break" || o === "hard-break" || o === "soft-hyphen")) return s === t && n > 0 || e.spacingGraphemeCounts[s] > 0 ? e.letterSpacing : 0;
  }
  return 0;
}
function etS(e, t, n, i, r, s) {
  return t + JeS(e, n, i, r, s);
}
function ttS(e, t) {
  let n = 0,
    i = e.chunks.length;
  for (; n < i;) {
    const r = Math.floor((n + i) / 2);
    t < e.chunks[r].consumedEndSegmentIndex ? i = r : n = r + 1;
  }
  return n < e.chunks.length ? n : -1;
}
function gim(e, t, n) {
  let i = n.segmentIndex;
  if (n.graphemeIndex > 0) return t;
  for (let r = t; r < e.chunks.length; r++) {
    const s = e.chunks[r];
    if (s.startSegmentIndex === s.endSegmentIndex && i === s.startSegmentIndex || (i < s.startSegmentIndex && (i = s.startSegmentIndex), i = him(e, i, s.endSegmentIndex), i < s.endSegmentIndex)) return n.segmentIndex = i, n.graphemeIndex = 0, r;
    if (s.consumedEndSegmentIndex >= e.widths.length) return -1;
    i = s.consumedEndSegmentIndex, n.segmentIndex = i, n.graphemeIndex = 0;
  }
  return -1;
}
function ntS(e, t) {
  if (t.segmentIndex >= e.widths.length) return -1;
  const n = ttS(e, t.segmentIndex);
  return n < 0 ? -1 : gim(e, n, t);
}
function itS(e, t, n) {
  if (n.segmentIndex >= e.widths.length) return -1;
  let i = t;
  for (; i < e.chunks.length && n.segmentIndex >= e.chunks[i].consumedEndSegmentIndex;) i++;
  return i >= e.chunks.length ? -1 : gim(e, i, n);
}
function rtS(e, t) {
  return otS(e, t);
}
function stS(e, t, n) {
  const {
    widths: i,
    kinds: r,
    breakableFitAdvances: s,
    breakablePreferredBreaks: o
  } = e;
  if (i.length === 0) return 0;
  const c = awr().lineFitEpsilon,
    l = t + c;
  let u = 0,
    h = 0,
    p = !1,
    g = 0,
    f = 0,
    v = 0,
    b = 0,
    y = -1,
    w = 0;
  function E() {
    y = -1, w = 0;
  }
  function x(F = v, H = b, B = h) {
    u++, n?.(B, g, f, F, H), h = 0, p = !1, E();
  }
  function A(F, H) {
    p = !0, g = F, f = 0, v = F + 1, b = 0, h = H;
  }
  function M(F, H, B) {
    p = !0, g = F, f = H, v = F, b = H + 1, h = B;
  }
  function D(F, H) {
    if (!p) {
      A(F, H);
      return;
    }
    h += H, v = F + 1, b = 0;
  }
  function L(F, H) {
    const B = s[F],
      G = o[F] ?? null;
    let j = G === null ? -1 : cca(G, 0, H + 1),
      q = -1,
      z = 0,
      Y = H;
    for (; Y < B.length;) {
      const Z = B[Y];
      if (!p) M(F, Y, Z);else if (h + Z > l) {
        if (G !== null && q > H) {
          x(F, q, z), Y = q, j = cca(G, j, Y + 1), q = -1, z = 0;
          continue;
        }
        x(), M(F, Y, Z);
      } else h += Z, v = F, b = Y + 1;
      const X = Y + 1;
      G !== null && G[j] === X && (q = X, z = h, j++), Y++;
    }
    p && v === F && b === B.length && (v = F + 1, b = 0);
  }
  let O = 0;
  for (; O < i.length && !(!p && (O = him(e, O), O >= i.length));) {
    const F = i[O],
      H = r[O],
      B = dim(H);
    if (!p) {
      F > l && s[O] !== null ? L(O, 0) : A(O, F), B && (y = O + 1, w = h - F), O++;
      continue;
    }
    if (h + F > l) {
      if (B) {
        D(O, F), x(O + 1, 0, h - F), O++;
        continue;
      }
      if (y >= 0) {
        if (v > y || v === y && b > 0) {
          x();
          continue;
        }
        x(y, 0, w);
        continue;
      }
      if (F > l && s[O] !== null) {
        x(), L(O, 0), O++;
        continue;
      }
      x();
      continue;
    }
    D(O, F), B && (y = O + 1, w = h - F), O++;
  }
  return p && x(), u;
}
function otS(e, t, n) {
  if (e.simpleLineWalkFastPath) return stS(e, t, n);
  const i = {
      segmentIndex: 0,
      graphemeIndex: 0
    },
    r = ntS(e, i);
  return atS(e, i, r, t, n).lineCount;
}
function atS(e, t, n, i, r, s = Number.POSITIVE_INFINITY) {
  const {
      widths: o,
      kinds: a,
      breakableFitAdvances: c,
      breakablePreferredBreaks: l,
      discretionaryHyphenWidth: u
    } = e,
    p = awr().lineFitEpsilon,
    g = i + p;
  let f, v, b, y, w, E, x, A, M, D;
  function L() {
    return D === "soft-hyphen" && x === w && E === 0 ? M : b;
  }
  function O(Y = w, Z = E, X = L()) {
    return y ? (t.segmentIndex = Y, t.graphemeIndex = Z, etS(e, X, f, v, Y, Z)) : null;
  }
  function F(Y, Z) {
    y = !0, w = Y + 1, E = 0, b = Z;
  }
  function H(Y, Z, X) {
    y = !0, w = Y, E = Z + 1, b = X;
  }
  function B(Y, Z) {
    if (!y) {
      F(Y, Z);
      return;
    }
    b += Z, w = Y + 1, E = 0;
  }
  function G(Y, Z, X, K, Q, te) {
    if (!Z) return;
    const ee = pim(e, Y, X, Q),
      ne = mim(e, Y, X, Q, K);
    x = X + 1, A = b - te + ee, M = b - te + ne, D = Y;
  }
  function j(Y, Z) {
    const X = c[Y],
      K = l[Y] ?? null;
    let Q = K === null ? -1 : cca(K, 0, Z + 1),
      te = -1,
      ee = 0;
    for (let ne = Z; ne < X.length; ne++) {
      const oe = X[ne];
      if (!y) H(Y, ne, oe);else {
        const le = ZeS(e, !0, oe),
          ue = b + le;
        if (QeS(e, ue) > g) return K !== null && te > Z ? O(Y, te, ee) : O();
        b = ue, w = Y, E = ne + 1;
      }
      const ce = ne + 1;
      K !== null && K[Q] === ce && (te = ce, ee = b, Q++);
    }
    return y && w === Y && E === X.length && (w = Y + 1, E = 0), null;
  }
  let q = 0,
    z = null;
  for (; n >= 0 && q < s;) {
    f = t.segmentIndex, v = t.graphemeIndex, b = 0, y = !1, w = t.segmentIndex, E = t.graphemeIndex, x = -1, A = 0, M = 0, D = null;
    const Y = e.chunks[n];
    let Z = null;
    if (Y.startSegmentIndex === Y.endSegmentIndex) t.segmentIndex = Y.consumedEndSegmentIndex, t.graphemeIndex = 0, Z = 0;else {
      e: for (let X = t.segmentIndex; X < Y.endSegmentIndex; X++) {
        const K = a[X],
          Q = dim(K),
          te = X === t.segmentIndex ? t.graphemeIndex : 0,
          ee = KeS(e, y, X),
          ne = K === "tab" ? zeS(b + ee, e.tabStopAdvance) : o[X],
          oe = ee + ne,
          ce = XeS(e, K, X, ee, ne);
        if (K === "soft-hyphen" && te === 0) {
          y && (w = X + 1, E = 0, X + 1 < Y.endSegmentIndex && (x = X + 1, A = b + u, M = b + u, D = K));
          continue;
        }
        if (!y) {
          if (te > 0) {
            const ue = j(X, te);
            if (ue !== null) {
              Z = ue;
              break e;
            }
          } else if (ce > g && c[X] !== null) {
            const ue = j(X, 0);
            if (ue !== null) {
              Z = ue;
              break e;
            }
          } else F(X, ne);
          G(K, Q, X, ne, ee, oe);
          continue;
        }
        if (b + ce > g) {
          const ue = b + pim(e, K, X, ee),
            de = b + mim(e, K, X, ee, ne);
          if (Q && ue <= g) {
            B(X, oe), Z = O(X + 1, 0, de);
            break e;
          }
          if (x >= 0 && A <= g) {
            if (w > x || w === x && E > 0) {
              Z = O();
              break e;
            }
            Z = O(x, 0, M);
            break e;
          }
          Z = O();
          break e;
        }
        B(X, oe), G(K, Q, X, ne, ee, oe);
      }
      Z === null && (Z = x === Y.consumedEndSegmentIndex && E === 0 ? O(Y.consumedEndSegmentIndex, 0, M) : O(Y.consumedEndSegmentIndex, 0, b));
    }
    if (Z === null) break;
    z = Z, q++, r?.(Z, f, v, t.segmentIndex, t.graphemeIndex), q < s && (n = itS(e, n, t));
  }
  return {
    lineCount: q,
    lastLineWidth: z
  };
}
function ctS(e) {
  return e ? {
    widths: [],
    lineEndFitAdvances: [],
    lineEndPaintAdvances: [],
    kinds: [],
    simpleLineWalkFastPath: !0,
    segLevels: null,
    breakableFitAdvances: [],
    breakablePreferredBreaks: [],
    letterSpacing: 0,
    spacingGraphemeCounts: [],
    discretionaryHyphenWidth: 0,
    tabStopAdvance: 0,
    chunks: [],
    segments: []
  } : {
    widths: [],
    lineEndFitAdvances: [],
    lineEndPaintAdvances: [],
    kinds: [],
    simpleLineWalkFastPath: !0,
    segLevels: null,
    breakableFitAdvances: [],
    breakablePreferredBreaks: [],
    letterSpacing: 0,
    spacingGraphemeCounts: [],
    discretionaryHyphenWidth: 0,
    tabStopAdvance: 0,
    chunks: []
  };
}
function fim(e, t) {
  if (t === "zero-width-break" || t === "soft-hyphen" || t === "hard-break") return 0;
  if (t === "tab") return 1;
  let n = 0;
  const i = Xen();
  for (const r of i.segment(e)) n++;
  return n;
}
function ltS(e, t, n) {
  return t > 1 ? e + (t - 1) * n : e;
}
function utS(e, t, n, i, r) {
  const s = awr(),
    {
      cache: o,
      emojiCorrection: a
    } = jeS(t, UeS(e.normalized)),
    c = AAt("-", vat("-", o), a) + (r === 0 ? 0 : r * 2),
    u = AAt(" ", vat(" ", o), a) * 8,
    h = r !== 0;
  if (e.len === 0) return ctS(n);
  const p = [],
    g = [],
    f = [],
    v = [];
  let b = !h;
  const y = n ? [] : null,
    w = [],
    E = [],
    x = [],
    A = n ? [] : null,
    M = [];
  let D = 0;
  function L(H, B, G, j, q, z, Y, Z, X) {
    q !== "text" && q !== "space" && q !== "zero-width-break" && (b = !1), p.push(B), g.push(G), f.push(j), v.push(q), y?.push(z), w.push(Y), E.push(Z), h && x.push(X), A !== null && A.push(H);
  }
  function O(H, B, G, j, q) {
    const z = h ? fim(H, G) : 0,
      Y = ltS(AAt(H, B, a), z, r),
      Z = G === "space" || G === "preserved-space" || G === "zero-width-break" ? 0 : Y,
      X = Z === 0 ? 0 : Z + (z > 0 ? r : 0),
      K = G === "space" || G === "zero-width-break" ? 0 : Y;
    if (q && H.length > 1) {
      let Q = "sum-graphemes";
      r !== 0 ? Q = "segment-prefixes" : owr(H) ? Q = "pair-context" : s.preferPrefixWidthsForBreakableRuns && (Q = "segment-prefixes");
      const te = GeS(H, B, o, a, Q),
        ee = te === null || i === "keep-all" ? null : MeS(H);
      L(H, Y, X, K, G, j, te, ee, z);
      return;
    }
    L(H, Y, X, K, G, j, null, null, z);
  }
  for (let H = 0; H < e.len; H++) {
    const B = e.texts[H],
      G = e.kinds[H],
      j = e.starts[H];
    if (G === "soft-hyphen") {
      L(B, 0, c, c, G, j, null, null, 0);
      continue;
    }
    if (G === "hard-break") {
      const q = p.length;
      L(B, 0, 0, 0, G, j, null, null, 0), M.push({
        startSegmentIndex: D,
        endSegmentIndex: q,
        consumedEndSegmentIndex: p.length
      }), D = p.length;
      continue;
    }
    if (G === "tab") {
      L(B, 0, 0, 0, G, j, null, null, h ? fim(B, G) : 0);
      continue;
    }
    if (G === "text" && dme(B)) {
      const q = xeS(B, s, i);
      for (let z = 0; z < q.length; z++) {
        const Y = q[z],
          Z = vat(Y.text, o);
        O(Y.text, Z, "text", j + Y.start, Y.overflow === "grapheme" || e.isWordLike[H] && (i === "keep-all" || Y.overflow === "word-like"));
      }
      continue;
    }
    O(B, vat(B, o), G, j, G === "text" && (e.isWordLike[H] || ReS(B)));
  }
  D < p.length && M.push({
    startSegmentIndex: D,
    endSegmentIndex: p.length,
    consumedEndSegmentIndex: p.length
  });
  const F = y === null ? null : PJy(e.normalized, y);
  return A !== null ? {
    widths: p,
    lineEndFitAdvances: g,
    lineEndPaintAdvances: f,
    kinds: v,
    simpleLineWalkFastPath: b,
    segLevels: F,
    breakableFitAdvances: w,
    breakablePreferredBreaks: E,
    letterSpacing: r,
    spacingGraphemeCounts: x,
    discretionaryHyphenWidth: c,
    tabStopAdvance: u,
    chunks: M,
    segments: A
  } : {
    widths: p,
    lineEndFitAdvances: g,
    lineEndPaintAdvances: f,
    kinds: v,
    simpleLineWalkFastPath: b,
    segLevels: F,
    breakableFitAdvances: w,
    breakablePreferredBreaks: E,
    letterSpacing: r,
    spacingGraphemeCounts: x,
    discretionaryHyphenWidth: c,
    tabStopAdvance: u,
    chunks: M
  };
}
function dtS(e, t, n, i) {
  const r = i?.wordBreak ?? "normal",
    s = i?.letterSpacing ?? 0,
    o = DeS(e, awr(), i?.whiteSpace, r);
  return utS(o, t, n, r, s);
}
function vim(e, t, n) {
  return dtS(e, t, !1, n);
}
function GSC(e) {
  return e;
}
function _im(e, t, n) {
  const i = rtS(e, t);
  return {
    lineCount: i,
    height: i * n
  };
}
var htS = /[\u1100-\u11FF\u2E80-\u303F\u3040-\u30FF\u3130-\u318F\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA4CF\uAC00-\uD7AF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]/u;
function lca(e, t, n) {
  const i = vim(e, n.font, {
      whiteSpace: n.whiteSpace
    }),
    r = _im(i, t, n.lineHeightPx);
  let s = !1;
  for (const a of e.split(/[^\S\u00A0\u202F\uFEFF]+/)) {
    for (const c of a.split(htS)) {
      if (c.length < 30) continue;
      if (_im(vim(c, n.font, {
        whiteSpace: n.whiteSpace
      }), t, n.lineHeightPx).lineCount > 1) {
        s = !0;
        break;
      }
    }
    if (s) break;
  }
  const o = Math.max(1, r.lineCount);
  return {
    lineCount: o,
    heightPx: o * n.lineHeightPx,
    hasOverflowRun: s
  };
}
I(), I(), Jt(), Tg();
var ptS = e => `${e.style.font}|${e.style.lineHeightPx}|${e.fullWidthPx}|${e.chromePx}`,
  bim = 8,
  NOe = new Map();
function mtS(e, t) {
  NOe.set(e, t);
  for (const [n, i] of NOe) {
    if (NOe.size <= bim) break;
    i.size === 0 && n !== e && NOe.delete(n);
  }
  for (const n of NOe.keys()) {
    if (NOe.size <= bim) break;
    NOe.delete(n);
  }
}
var gtS = class extends Map {
  constructor(e) {
    super(), this.identityEpochKey = e, this.admitted = !1;
  }
  set(e, t) {
    return super.set(e, t), this.admitted || (this.admitted = !0, mtS(this.identityEpochKey, this)), this;
  }
};
function ftS(e) {
  const t = NOe.get(e);
  return t !== void 0 ? (NOe.delete(e), NOe.set(e, t), t) : new gtS(e);
}
var vtS = ".composer-human-message-content",
  _tS = ".aislash-editor-input-readonly",
  btS = 64;
function yim(e, t) {
  return Math.min(e, t * aHi);
}
var Sim = 34,
  kim = 24;
function ytS(e) {
  const t = e.querySelectorAll("p"),
    n = t[0];
  if (t.length !== 1 || n === void 0) return !1;
  const i = Array.from(n.childNodes);
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    if (s.nodeType !== Node.TEXT_NODE) {
      if (!cu(s)) return !1;
      if (!(s.tagName === "BR" && r === i.length - 1) && !(s.tagName === "SPAN" && s.hasAttribute("data-lexical-text") && Array.from(s.childNodes).every(o => o.nodeType === Node.TEXT_NODE))) return !1;
    }
  }
  return !0;
}
function StS(e) {
  const t = e.querySelector(".stop-button, .restore-button");
  if (!cu(t)) return !1;
  const n = t.getBoundingClientRect();
  return n.width > 0 && n.height > 0;
}
function ktS(e, t, n) {
  if (!ytS(t)) return;
  const i = e.closest(".virtualized-composer-messages-row");
  if (!cu(i)) return;
  const r = t.textContent ?? "";
  if (r.trim().length === 0) return;
  const s = n.getComputedStyle(e),
    o = e.clientWidth - Number.parseFloat(s.paddingLeft) - Number.parseFloat(s.paddingRight);
  if (!(o <= Sim)) return {
    rowEl: i,
    contentEl: e,
    readonlyEl: t,
    text: r,
    fullWidthPx: o,
    narrowWidthPx: o - Sim,
    hasColumn: StS(e)
  };
}
function wtS(e) {
  return ($Ky(e.rowEl) ?? Saa(e.rowEl)).getBoundingClientRect().height;
}
function CtS(e, t, n) {
  for (const a of [e.lineHeight, t.lineHeight]) if (a !== "normal") {
    const c = Number.parseFloat(a);
    if (c > 0) return c;
  }
  const i = n.ownerDocument,
    s = i.createTreeWalker(n, NodeFilter.SHOW_TEXT).nextNode();
  if (s?.textContent && s.textContent.length > 0) {
    const a = i.createRange();
    a.setStart(s, 0), a.setEnd(s, 1);
    const c = a.getBoundingClientRect().height;
    if (c > 0) return c;
  }
  const o = Number.parseFloat(t.fontSize);
  return o > 0 ? o * 1.2 : 22;
}
function TtS(e, t) {
  const n = t.getComputedStyle(e.contentEl),
    i = t.getComputedStyle(e.readonlyEl),
    s = {
      font: `${i.fontWeight !== "normal" ? `${i.fontWeight} ` : ""}${i.fontSize} ${i.fontFamily}`,
      lineHeightPx: CtS(n, i, e.readonlyEl),
      whiteSpace: "pre-wrap"
    };
  let o;
  try {
    o = lca(e.text, e.hasColumn ? e.narrowWidthPx : e.fullWidthPx, s);
  } catch {
    return;
  }
  if (o.hasOverflowRun) return;
  const a = yim(o.heightPx, s.lineHeightPx);
  if (!(e.hasColumn && a < kim)) return {
    style: s,
    bodyPx: a
  };
}
function EtS(e) {
  let t,
    n = !0;
  const i = e.cache ?? new Map(),
    r = new Set(),
    s = {
      computedRows: 0,
      paritySamples: 0,
      exactMatches: 0,
      mismatchPxSum: 0,
      mismatchPxMax: 0,
      rejectedNotHuman: 0,
      rejectedNoBubbleText: 0,
      rejectedNonTextContent: 0,
      rejectedNoTypography: 0,
      rejectedOverflowRun: 0,
      rejectedWidthSensitive: 0,
      rejectedActionFloorSensitive: 0
    },
    o = v => Ii(v),
    a = v => e.getEpochKey?.() ?? `${e.getIdentityKey()}:${v.clientWidth}:${o(v)?.devicePixelRatio ?? 1}`,
    c = (v, b) => {
      const y = `${v.key}:${b}`;
      r.has(y) || (r.add(y), s[b] += 1);
    },
    l = () => {
      const v = e.getScrollContainer();
      if (v === void 0) return;
      const b = o(v),
        y = a(v),
        w = e.getLastConversationHumanId?.(),
        E = [];
      for (const x of Array.from(v.querySelectorAll(vtS))) {
        if (!cu(x)) continue;
        const A = x.querySelector(_tS);
        if (!cu(A)) continue;
        const M = ktS(x, A, b),
          D = M?.contentEl.closest('[data-message-kind="human"]')?.getAttribute("data-message-id");
        M !== void 0 && !M.hasColumn && (w === void 0 || w === "" || D !== w) && E.push(M);
      }
      E.sort((x, A) => A.fullWidthPx - x.fullWidthPx);
      for (const x of E) {
        const A = TtS(x, b);
        if (A === void 0) continue;
        const M = Math.round(wtS(x) - A.bodyPx);
        if (M < 0 || M > btS) continue;
        const D = {
          style: A.style,
          chromePx: M,
          fullWidthPx: x.fullWidthPx,
          narrowWidthPx: x.narrowWidthPx,
          epochKey: y
        };
        return {
          ...D,
          key: ptS(D)
        };
      }
    },
    u = (v, b) => {
      if (!e.isEnabled()) return;
      if (v.kind !== "human") return c(v, "rejectedNotHuman");
      const y = v.bubbleIds[0],
        w = y === void 0 ? void 0 : e.getBubbleText(y);
      if (w === void 0) return c(v, "rejectedNoBubbleText");
      if (w.hasNonTextContent) return c(v, "rejectedNonTextContent");
      if (b === void 0) return c(v, "rejectedNoTypography");
      const E = `${v.key}@${b.epochKey}`,
        x = i.get(E);
      if (x !== void 0 && x.text === w.text && x.typographyKey === b.key) return x.heightPx;
      const A = h(v, w.text, b);
      return i.set(E, {
        text: w.text,
        typographyKey: b.key,
        heightPx: A
      }), A !== void 0 && (s.computedRows += 1), A;
    },
    h = (v, b, y) => {
      let w, E;
      try {
        w = lca(b, y.fullWidthPx, y.style), E = lca(b, y.narrowWidthPx, y.style);
      } catch {
        return c(v, "rejectedNoTypography");
      }
      if (w.hasOverflowRun || E.hasOverflowRun) return c(v, "rejectedOverflowRun");
      if (w.lineCount !== E.lineCount) return c(v, "rejectedWidthSensitive");
      const x = yim(w.heightPx, y.style.lineHeightPx);
      return x < kim ? c(v, "rejectedActionFloorSensitive") : Math.round(x + y.chromePx);
    },
    p = (v, b) => v === void 0 || b === void 0 ? b ?? v : b.epochKey === v.epochKey && b.style.font === v.style.font && b.style.lineHeightPx === v.style.lineHeightPx ? b.fullWidthPx > v.fullWidthPx ? b : v : b;
  return {
    computeRowHeights: v => {
      if (n) {
        const y = l();
        (y !== void 0 || t !== void 0) && (n = !1, t = p(t, y));
      }
      const b = t;
      return v.map(y => u(y, b));
    },
    recordParitySample: (v, b) => {
      if (t === void 0) return;
      const y = i.get(`${v.key}@${t.epochKey}`);
      if (y?.heightPx === void 0 || y.typographyKey !== t.key) return;
      const w = v.bubbleIds[0],
        E = w === void 0 ? void 0 : e.getBubbleText(w);
      if (E === void 0 || E.hasNonTextContent || E.text !== y.text) return;
      const x = Math.abs(b - y.heightPx);
      s.paritySamples += 1, x === 0 ? s.exactMatches += 1 : (s.mismatchPxSum += x, s.mismatchPxMax = Math.max(s.mismatchPxMax, x));
    },
    getParityCounters: () => ({
      ...s
    }),
    resetForIdentity: () => {
      t = void 0, n = !0, i.clear(), r.clear();
    },
    invalidateTypography: () => {
      n = !0;
    }
  };
}
I();
var ItS = "data-keep-alive-hidden";
function wim(e) {
  return e instanceof Element && e.closest(`[${ItS}]`) !== null;
}
function cwr(e) {
  return !wim(e);
}
var Cim = _Jy(void 0);
function xtS() {
  const e = bJy(Cim),
    t = iwr(e);
  return t.current = e, IVn(() => {
    t.current?.republishSeeds();
  }, []);
}
function AtS(e) {
  const t = LMn(s => e.recordCommittedHeights(s)),
    n = LMn(() => e.getParityCounters()),
    i = LMn(() => e.republishSeeds()),
    r = iwr(void 0);
  return r.current ??= {
    recordCommittedHeights: t,
    getParityCounters: n,
    republishSeeds: i
  }, r.current;
}
var lwr = ".composer-human-message-content",
  RtS = 80;
function MtS(e) {
  const t = e.querySelector(".stop-button, .restore-button");
  if (!cu(t)) return !1;
  const n = t.getBoundingClientRect();
  return n.width > 0 && n.height > 0;
}
function Tim(e) {
  for (let t = e.length - 1; t >= 0; t -= 1) {
    const n = e[t];
    if (n.content.kind === "transcript" && n.content.row.kind === "human") return {
      rowId: n.rowId,
      bubbleId: n.bubbleIds[0]
    };
  }
}
function DtS(e, t) {
  return Array.from(e.querySelectorAll('[data-message-kind="human"]')).some(i => {
    if (!cu(i) || t !== void 0 && i.getAttribute("data-message-id") === t) return !1;
    const r = i.querySelector(lwr);
    if (!cu(r) || MtS(r)) return !1;
    const s = r.querySelector(".aislash-editor-input-readonly");
    return cu(s) ? (s.textContent ?? "").length >= RtS : !1;
  });
}
var PtS = {
  computedRows: 0,
  paritySamples: 0,
  exactMatches: 0,
  mismatchPxSum: 0,
  mismatchPxMax: 0,
  rejectedNotHuman: 0,
  rejectedNoBubbleText: 0,
  rejectedNonTextContent: 0,
  rejectedNoTypography: 0,
  rejectedOverflowRun: 0,
  rejectedWidthSensitive: 0,
  rejectedActionFloorSensitive: 0
};