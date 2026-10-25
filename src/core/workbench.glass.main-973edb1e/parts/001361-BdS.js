function BdS(t, e, n) {
  if (e.len <= 1) return e;
  const i = [],
    r = [],
    s = [],
    o = [];
  let a = -1,
    l = !1;
  function c(h) {
    i.push(e.texts[h]), r.push(e.isWordLike[h]), s.push("text"), o.push(e.starts[h]);
  }
  function u(h, p) {
    let f = !1;
    for (let b = h; b < p; b++) f = f || e.isWordLike[b];
    const g = e.starts[h],
      _ = p < e.len ? e.starts[p] : t.length;
    i.push(t.slice(g, _)), r.push(f), s.push("text"), o.push(g);
  }
  function d(h) {
    if (!(a < 0)) {
      if (l) a + 1 === h ? c(a) : u(a, h);else for (let p = a; p < h; p++) c(p);
      a = -1, l = !1;
    }
  }
  for (let h = 0; h < e.len; h++) {
    const p = e.texts[h],
      f = e.kinds[h];
    if (f === "text") {
      a >= 0 && (!_lp(e.texts[h - 1], n.breakKeepAllAfterPunctuation) || Krt(t, e.starts[h], n) === !1) && d(h), a < 0 && (a = h), l = l || gwe(p);
      continue;
    }
    d(h), i.push(p), r.push(e.isWordLike[h]), s.push(f), o.push(e.starts[h]);
  }
  return d(e.len), {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function Elp(t, e) {
  const n = t.charCodeAt(e + 1);
  if (n < 128) {
    if (n < 48 || n > 57) return !1;
  } else {
    const i = t.codePointAt(e + 1);
    if (i === void 0 || !f0n.test(String.fromCodePoint(i))) return !1;
  }
  for (let i = e; i > 0;) {
    const r = m0n(t, i),
      s = t.slice(r, i);
    if (!iGe.test(s)) return gwe(s) || !/[\p{L}\p{N}]/u.test(s);
    i = r;
  }
  return !0;
}
function UdS(t, e) {
  const n = [];
  let i = 0,
    r = 0,
    s = !1,
    o = !1,
    a = !1,
    l = !1,
    c = !1;
  function u() {
    r !== i && (n.push({
      text: t.slice(i, r),
      start: i,
      overflow: s ? l ? "grapheme" : "none" : "word-like"
    }), i = r, s = !1, o = !1, a = !1, l = !1, c = !1);
  }
  function d(p, f, g) {
    i = f, r = f + p.length, s = g, l = p === "-", o = jTa(p), a = zvi.has(p);
  }
  function h(p, f) {
    r += p.length, s = s || f, l = l || p === "-";
    const g = jTa(p);
    p.length === 1 && A0t.has(p) ? o = o || g : o = g, a = !1;
  }
  for (const p of p0n().segment(t)) {
    const f = p.segment,
      g = gwe(f);
    if (r === i) {
      d(f, p.index, g);
      continue;
    }
    const _ = f === "-" && s;
    if (_ && Elp(t, p.index) && (c = !0), a || G8r.has(f) || A0t.has(f) || _ || c && !g || e.carryCJKAfterClosingQuote && g && o) {
      h(f, g);
      continue;
    }
    if (!s && !g) {
      h(f, g);
      continue;
    }
    u(), d(f, p.index, g);
  }
  return u(), n;
}
function jdS(t, e, n) {
  if (e.length <= 1) return e;
  const i = [];
  let r = -1,
    s = !1;
  function o(l, c) {
    const u = e[l].start,
      d = c < e.length ? e[c].start : t.length;
    i.push({
      text: t.slice(u, d),
      start: u,
      overflow: "word-like"
    });
  }
  function a(l) {
    if (!(r < 0)) {
      if (s) r + 1 === l ? i.push(e[r]) : o(r, l);else for (let c = r; c < l; c++) i.push(e[c]);
      r = -1, s = !1;
    }
  }
  for (let l = 0; l < e.length; l++) {
    const c = e[l];
    r >= 0 && (!_lp(e[l - 1].text, n.breakKeepAllAfterPunctuation) || Krt(t, c.start, n) === !1) && a(l), r < 0 && (r = l), s = s || gwe(c.text);
  }
  return a(e.length), i;
}
function $dS(t, e, n) {
  const i = UdS(t, e);
  return n === "keep-all" ? jdS(t, i, e) : i;
}
function HdS(t) {
  return t === "-" || t === "\u058A" || t === "\u2010" || t === "\u2012" || t === "\u2013" || t === "\u2014";
}
function WdS(t) {
  if (t.length === 0 || /\p{Cf}/u.test(t)) return !1;
  for (const {
    segment: e
  } of p0n().segment(t)) {
    const n = String.fromCodePoint(e.codePointAt(0));
    if (!/[\p{P}\p{S}]/u.test(n) || HTa.test(n) || e.includes("\uFE0F") || /\p{Emoji_Modifier}/u.test(n)) return !1;
  }
  return !0;
}
function GdS(t) {
  if (!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(t)) return null;
  const e = [];
  let n = 0;
  for (const i of p0n().segment(t)) {
    n++;
    const r = i.segment === "-" && Elp(t, i.index);
    HdS(i.segment) && !r && e.push(n);
  }
  return e.length === 0 ? null : e;
}
function qdS(t, e, n = "normal", i = "normal") {
  const r = n === "pre-wrap" ? udS(t) : cdS(t);
  if (r.length === 0) return {
    normalized: r,
    len: 0,
    texts: [],
    isWordLike: [],
    kinds: [],
    starts: []
  };
  const s = FdS(r, e, n),
    o = i === "keep-all" ? BdS(r, s, e) : s;
  return {
    normalized: r,
    ...o
  };
}
var Ilp,
  xlp,
  H8r,
  W8r,
  zdS,
  Alp,
  iGe,
  f0n,
  Rlp,
  Plp,
  Mlp,
  G8r,
  zvi,
  q8r,
  A0t,
  Dlp,
  Nlp,
  Llp,
  Olp,
  Flp,
  Blp,
  Ulp,
  jlp,
  HTa,
  $lp,
  z8r,
  Hlp = L({
    "analysis.js"() {
      E(), Ilp = /[ \t\n\r\f]+/g, xlp = /[\t\n\r\f]| {2,}|^ | $/, H8r = null, W8r = null, Alp = /\p{Script=Arabic}/u, iGe = /\p{M}/u, f0n = /\p{Nd}/u, Rlp = /[\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u{20000}-\u{2A6DF}\u{2A700}-\u{2EE5D}\u{2F800}-\u{2FA1F}\u{30000}-\u{33479}]/u, Plp = new Set(["\xA0", "\u202F", "\u2060", "\uFEFF"]), Mlp = new Set(["-", "\u2010", "\u2013", "\u2014"]), G8r = new Set(["\uFF0C", "\uFF0E", "\uFF01", "\uFF1A", "\uFF1B", "\uFF1F", "\u3001", "\u3002", "\u30FB", "\uFF09", "\u3015", "\u3009", "\u300B", "\u300D", "\u300F", "\u3011", "\u3017", "\u3019", "\u301B", "\u30FC", "\u3005", "\u303B", "\u309D", "\u309E", "\u30FD", "\u30FE"]), zvi = new Set(['"', "(", "[", "{", "\xA1", "\xBF", "\u201C", "\u2018", "\u201A", "\u201E", "\xAB", "\u2039", "\u2E18", "\uFF08", "\u3014", "\u3008", "\u300A", "\u300C", "\u300E", "\u3010", "\u3016", "\u3018", "\u301A"]), q8r = new Set(["'", "\u2019"]), A0t = new Set([".", ",", "!", "?", ":", ";", "\u060C", "\u061B", "\u061F", "\u0964", "\u0965", "\u104A", "\u104B", "\u104C", "\u104D", "\u104F", ")", "]", "}", "%", '"', "\u201D", "\u2019", "\xBB", "\u203A", "\u2026"]), Dlp = new Set([":", ".", "\u060C", "\u061B"]), Nlp = new Set(["\u104F"]), Llp = new Set(["\u201D", "\u2019", "\xBB", "\u203A", "\u300D", "\u300F", "\u3011", "\u300B", "\u3009", "\u3015", "\uFF09"]), Olp = [36, 37, 43, 43, 92, 92, 162, 165, 176, 177, 1423, 1423, 1545, 1547, 1642, 1642, 2046, 2047, 2546, 2547, 2553, 2555, 2801, 2801, 3065, 3065, 3449, 3449, 3647, 3647, 6107, 6107, 8240, 8247, 8279, 8279, 8352, 8399, 8451, 8451, 8457, 8457, 8470, 8470, 8722, 8723, 43064, 43064, 65020, 65020, 65129, 65130, 65284, 65285, 65504, 65505, 65509, 65510, 73693, 73696, 123647, 123647, 126124, 126124, 126128, 126128], Flp = /[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/, Blp = /^[A-Za-z][A-Za-z0-9+.-]*:$/, Ulp = new Set([":", "-", "/", "\xD7", ",", ".", "+", "\u2013", "\u2014"]), jlp = /[\p{P}\p{S}\p{Co}]/u, HTa = /\p{Emoji_Presentation}/u, $lp = new Set(["?", "\u058A", "-", "\u2010", "\u2012", "\u2013", "\u2014", "\u2026", "\u203C", "\u203D", "\u2049"]), z8r = /[A-Za-z#&*<=>@^_`~]/;
    }
  });
function WTa() {
  if (THt !== null) return THt;
  if (typeof OffscreenCanvas < "u") return THt = new OffscreenCanvas(1, 1).getContext("2d"), THt;
  if (typeof document < "u") return THt = document.createElement("canvas").getContext("2d"), THt;
  throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
}
function VdS(t) {
  let e = GTa.get(t);
  return e || (e = new Map(), GTa.set(t, e)), e;
}
function Yrt(t, e) {
  let n = e.get(t);
  return n === void 0 && (n = {
    width: WTa().measureText(t).width
  }, e.set(t, n)), n;
}
function Vvi() {
  if (EHt !== null) return EHt;
  if (typeof navigator > "u") return EHt = {
    geckoAsciiLineBreaks: !1,
    lineFitEpsilon: .005,
    carryCJKAfterClosingQuote: !1,
    breakKeepAllAfterPunctuation: !0,
    preferPrefixWidthsForBreakableRuns: !1
  }, EHt;
  const t = navigator.userAgent,
    n = navigator.vendor === "Apple Computer, Inc." && t.includes("Safari/") && !t.includes("Chrome/") && !t.includes("Chromium/") && !t.includes("CriOS/") && !t.includes("FxiOS/") && !t.includes("EdgiOS/"),
    i = t.includes("Chrome/") || t.includes("Chromium/") || t.includes("CriOS/") || t.includes("Edg/");
  return EHt = {
    geckoAsciiLineBreaks: t.includes("Firefox/") && !t.includes("FxiOS/"),
    lineFitEpsilon: n ? 1 / 64 : .005,
    carryCJKAfterClosingQuote: i,
    breakKeepAllAfterPunctuation: !n,
    preferPrefixWidthsForBreakableRuns: n
  }, EHt;
}
function KdS(t) {
  const e = t.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);
  return e ? parseFloat(e[1]) : 16;
}
function YdS(t) {
  return qlp.test(t) || t.includes("\uFE0F");
}
function XdS(t) {
  return zlp.test(t);
}
function QdS(t) {
  let e = qTa.get(t);
  if (e !== void 0) return e;
  const n = KdS(t),
    i = WTa();
  i.font = t;
  const r = i.measureText("\u{1F600}").width;
  if (e = 0, r > n + .5 && typeof document < "u" && document.body !== null) {
    const s = document.createElement("span");
    s.style.font = t, s.style.display = "inline-block", s.style.visibility = "hidden", s.style.position = "absolute", s.textContent = "\u{1F600}", document.body.appendChild(s);
    const o = s.getBoundingClientRect().width;
    document.body.removeChild(s), r - o > .5 && (e = r - o);
  }
  return qTa.set(t, e), e;
}
function ZdS(t) {
  let e = 0;
  const n = p0n();
  for (const i of n.segment(t)) YdS(i.segment) && e++;
  return e;
}
function JdS(t, e) {
  return e.emojiCount === void 0 && (e.emojiCount = ZdS(t)), e.emojiCount;
}
function CHt(t, e, n) {
  return n === 0 ? e.width : e.width - JdS(t, e) * n;
}
function ehS(t, e, n, i, r) {
  if (e.breakableFitAdvances !== void 0 && e.breakableFitMode === r) return e.breakableFitAdvances;
  e.breakableFitMode = r;
  const s = p0n(),
    o = [];
  for (const u of s.segment(t)) o.push(u.segment);
  if (o.length <= 1) return e.breakableFitAdvances = null, e.breakableFitAdvances;
  if (r === "sum-graphemes") {
    const u = [];
    for (const d of o) {
      const h = Yrt(d, n);
      u.push(CHt(d, h, i));
    }
    return e.breakableFitAdvances = u, e.breakableFitAdvances;
  }
  if (r === "pair-context" || o.length > Glp) {
    const u = [];
    let d = null,
      h = 0;
    for (const p of o) {
      const f = Yrt(p, n),
        g = CHt(p, f, i);
      if (d === null) u.push(g);else {
        const _ = d + p,
          b = Yrt(_, n);
        u.push(CHt(_, b, i) - h);
      }
      d = p, h = g;
    }
    return e.breakableFitAdvances = u, e.breakableFitAdvances;
  }
  const a = [];
  let l = "",
    c = 0;
  for (const u of o) {
    l += u;
    const d = Yrt(l, n),
      h = CHt(l, d, i);
    a.push(h - c), c = h;
  }
  return e.breakableFitAdvances = a, e.breakableFitAdvances;
}
function Wlp(t, e) {
  const n = WTa();
  n.font = t;
  const i = VdS(t),
    r = e ? QdS(t) : 0;
  return {
    cache: i,
    emojiCorrection: r
  };
}
var THt,
  GTa,
  EHt,
  Glp,
  qlp,
  zlp,
  qTa,
  zTa = L({
    "measurement.js"() {
      E(), Hlp(), THt = null, GTa = new Map(), EHt = null, Glp = 96, qlp = /\p{Emoji_Presentation}/u, zlp = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u, qTa = new Map();
    }
  });
function thS(t, e, n) {
  return n === 0 && e > 0 && e < t.length && t[e - 1] === "soft-hyphen";
}
function nhS(t) {
  return t === "space" || t === "zero-width-break" || t === "soft-hyphen";
}
function VTa(t) {
  return t === "space" || t === "preserved-space" || t === "tab" || t === "zero-width-break" || t === "soft-hyphen";
}
function Vlp(t, e, n = t.widths.length) {
  for (; e < n;) {
    const i = t.kinds[e];
    if (!nhS(i)) break;
    e++;
  }
  return e;
}
function ihS(t, e) {
  if (e <= 0) return 0;
  const n = t % e;
  return Math.abs(n) <= 1e-6 ? e : e - n;
}
function rhS(t, e, n) {
  return t.letterSpacing !== 0 && e && t.spacingGraphemeCounts[n] > 0 ? t.letterSpacing : 0;
}
function KTa(t, e) {
  return e === 0 ? 0 : t + e;
}
function shS(t, e) {
  return t.letterSpacing !== 0 && t.spacingGraphemeCounts[e] > 0 ? t.letterSpacing : 0;
}
function ohS(t, e, n, i, r) {
  const s = e === "tab" ? r + shS(t, n) : t.lineEndFitAdvances[n];
  return KTa(i, s);
}
function Klp(t, e, n, i) {
  const r = e === "tab" ? 0 : t.lineEndFitAdvances[n];
  return KTa(i, r);
}
function Ylp(t, e, n, i, r) {
  const s = e === "tab" ? r : t.lineEndPaintAdvances[n];
  return KTa(i, s);
}
function ahS(t, e, n) {
  return t.letterSpacing !== 0 && e ? n + t.letterSpacing : n;
}
function lhS(t, e) {
  return t.letterSpacing === 0 ? e : e + t.letterSpacing;
}
function V8r(t, e, n) {
  let i = e;
  if (i >= t.length || t[i] >= n) return i;
  let r = t.length;
  for (i++; i < r;) {
    const s = Math.floor((i + r) / 2);
    t[s] < n ? i = s + 1 : r = s;
  }
  return i;
}
function chS(t, e, n, i, r) {
  if (t.letterSpacing === 0) return 0;
  if (r > 0) return t.spacingGraphemeCounts[i] > 0 ? t.letterSpacing : 0;
  if (thS(t.kinds, i, r)) return 0;
  for (let s = i - 1; s >= e; s--) {
    const o = t.kinds[s];
    if (!(o === "space" || o === "zero-width-break" || o === "hard-break" || o === "soft-hyphen")) return s === e && n > 0 || t.spacingGraphemeCounts[s] > 0 ? t.letterSpacing : 0;
  }
  return 0;
}
function uhS(t, e, n, i, r, s) {
  return e + chS(t, n, i, r, s);
}
function dhS(t, e) {
  let n = 0,
    i = t.chunks.length;
  for (; n < i;) {
    const r = Math.floor((n + i) / 2);
    e < t.chunks[r].consumedEndSegmentIndex ? i = r : n = r + 1;
  }
  return n < t.chunks.length ? n : -1;
}
function Xlp(t, e, n) {
  let i = n.segmentIndex;
  if (n.graphemeIndex > 0) return e;
  for (let r = e; r < t.chunks.length; r++) {
    const s = t.chunks[r];
    if (s.startSegmentIndex === s.endSegmentIndex && i === s.startSegmentIndex || (i < s.startSegmentIndex && (i = s.startSegmentIndex), i = Vlp(t, i, s.endSegmentIndex), i < s.endSegmentIndex)) return n.segmentIndex = i, n.graphemeIndex = 0, r;
    if (s.consumedEndSegmentIndex >= t.widths.length) return -1;
    i = s.consumedEndSegmentIndex, n.segmentIndex = i, n.graphemeIndex = 0;
  }
  return -1;
}
function Qlp(t, e) {
  if (e.segmentIndex >= t.widths.length) return -1;
  const n = dhS(t, e.segmentIndex);
  return n < 0 ? -1 : Xlp(t, n, e);
}
function hhS(t, e, n) {
  if (n.segmentIndex >= t.widths.length) return -1;
  let i = e;
  for (; i < t.chunks.length && n.segmentIndex >= t.chunks[i].consumedEndSegmentIndex;) i++;
  return i >= t.chunks.length ? -1 : Xlp(t, i, n);
}
function phS(t, e) {
  return YTa(t, e);
}
function mhS(t, e, n) {
  const {
    widths: i,
    kinds: r,
    breakableFitAdvances: s,
    breakablePreferredBreaks: o
  } = t;
  if (i.length === 0) return 0;
  const l = Vvi().lineFitEpsilon,
    c = e + l;
  let u = 0,
    d = 0,
    h = !1,
    p = 0,
    f = 0,
    g = 0,
    _ = 0,
    b = -1,
    y = 0;
  function S() {
    b = -1, y = 0;
  }
  function k(M = g, N = _, O = d) {
    u++, n?.(O, p, f, M, N), d = 0, h = !1, S();
  }
  function w(M, N) {
    h = !0, p = M, f = 0, g = M + 1, _ = 0, d = N;
  }
  function T(M, N, O) {
    h = !0, p = M, f = N, g = M, _ = N + 1, d = O;
  }
  function I(M, N) {
    if (!h) {
      w(M, N);
      return;
    }
    d += N, g = M + 1, _ = 0;
  }
  function A(M, N) {
    const O = s[M],
      U = o[M] ?? null;
    let j = U === null ? -1 : V8r(U, 0, N + 1),
      $ = -1,
      H = 0,
      W = N;
    for (; W < O.length;) {
      const z = O[W];
      if (!h) T(M, W, z);else if (d + z > c) {
        if (U !== null && $ > N) {
          k(M, $, H), W = $, j = V8r(U, j, W + 1), $ = -1, H = 0;
          continue;
        }
        k(), T(M, W, z);
      } else d += z, g = M, _ = W + 1;
      const K = W + 1;
      U !== null && U[j] === K && ($ = K, H = d, j++), W++;
    }
    h && g === M && _ === O.length && (g = M + 1, _ = 0);
  }
  let P = 0;
  for (; P < i.length && !(!h && (P = Vlp(t, P), P >= i.length));) {
    const M = i[P],
      N = r[P],
      O = VTa(N);
    if (!h) {
      M > c && s[P] !== null ? A(P, 0) : w(P, M), O && (b = P + 1, y = d - M), P++;
      continue;
    }
    if (d + M > c) {
      if (O) {
        I(P, M), k(P + 1, 0, d - M), P++;
        continue;
      }
      if (b >= 0) {
        if (g > b || g === b && _ > 0) {
          k();
          continue;
        }
        k(b, 0, y);
        continue;
      }
      if (M > c && s[P] !== null) {
        k(), A(P, 0), P++;
        continue;
      }
      k();
      continue;
    }
    I(P, M), O && (b = P + 1, y = d - M), P++;
  }
  return h && k(), u;
}
function YTa(t, e, n) {
  if (t.simpleLineWalkFastPath) return mhS(t, e, n);
  const i = {
      segmentIndex: 0,
      graphemeIndex: 0
    },
    r = Qlp(t, i);
  return Zlp(t, i, r, e, n).lineCount;
}
function fhS(t, e, n, i) {
  return Zlp(t, e, n, i, void 0, 1).lastLineWidth;
}
function Zlp(t, e, n, i, r, s = Number.POSITIVE_INFINITY) {
  const {
      widths: o,
      kinds: a,
      breakableFitAdvances: l,
      breakablePreferredBreaks: c,
      discretionaryHyphenWidth: u
    } = t,
    h = Vvi().lineFitEpsilon,
    p = i + h;
  let f, g, _, b, y, S, k, w, T, I;
  function A() {
    return I === "soft-hyphen" && k === y && S === 0 ? T : _;
  }
  function P(W = y, z = S, K = A()) {
    return b ? (e.segmentIndex = W, e.graphemeIndex = z, uhS(t, K, f, g, W, z)) : null;
  }
  function M(W, z) {
    b = !0, y = W + 1, S = 0, _ = z;
  }
  function N(W, z, K) {
    b = !0, y = W, S = z + 1, _ = K;
  }
  function O(W, z) {
    if (!b) {
      M(W, z);
      return;
    }
    _ += z, y = W + 1, S = 0;
  }
  function U(W, z, K, G, Y, Q) {
    if (!z) return;
    const X = Klp(t, W, K, Y),
      ee = Ylp(t, W, K, Y, G);
    k = K + 1, w = _ - Q + X, T = _ - Q + ee, I = W;
  }
  function j(W, z) {
    const K = l[W],
      G = c[W] ?? null;
    let Y = G === null ? -1 : V8r(G, 0, z + 1),
      Q = -1,
      X = 0;
    for (let ee = z; ee < K.length; ee++) {
      const te = K[ee];
      if (!b) N(W, ee, te);else {
        const re = ahS(t, !0, te),
          se = _ + re;
        if (lhS(t, se) > p) return G !== null && Q > z ? P(W, Q, X) : P();
        _ = se, y = W, S = ee + 1;
      }
      const ie = ee + 1;
      G !== null && G[Y] === ie && (Q = ie, X = _, Y++);
    }
    return b && y === W && S === K.length && (y = W + 1, S = 0), null;
  }
  let $ = 0,
    H = null;
  for (; n >= 0 && $ < s;) {
    f = e.segmentIndex, g = e.graphemeIndex, _ = 0, b = !1, y = e.segmentIndex, S = e.graphemeIndex, k = -1, w = 0, T = 0, I = null;
    const W = t.chunks[n];
    let z = null;
    if (W.startSegmentIndex === W.endSegmentIndex) e.segmentIndex = W.consumedEndSegmentIndex, e.graphemeIndex = 0, z = 0;else {
      e: for (let K = e.segmentIndex; K < W.endSegmentIndex; K++) {
        const G = a[K],
          Y = VTa(G),
          Q = K === e.segmentIndex ? e.graphemeIndex : 0,
          X = rhS(t, b, K),
          ee = G === "tab" ? ihS(_ + X, t.tabStopAdvance) : o[K],
          te = X + ee,
          ie = ohS(t, G, K, X, ee);
        if (G === "soft-hyphen" && Q === 0) {
          b && (y = K + 1, S = 0, K + 1 < W.endSegmentIndex && (k = K + 1, w = _ + u, T = _ + u, I = G));
          continue;
        }
        if (!b) {
          if (Q > 0) {
            const se = j(K, Q);
            if (se !== null) {
              z = se;
              break e;
            }
          } else if (ie > p && l[K] !== null) {
            const se = j(K, 0);
            if (se !== null) {
              z = se;
              break e;
            }
          } else M(K, ee);
          U(G, Y, K, ee, X, te);
          continue;
        }
        if (_ + ie > p) {
          const se = _ + Klp(t, G, K, X),
            oe = _ + Ylp(t, G, K, X, ee);
          if (Y && se <= p) {
            O(K, te), z = P(K + 1, 0, oe);
            break e;
          }
          if (k >= 0 && w <= p) {
            if (y > k || y === k && S > 0) {
              z = P();
              break e;
            }
            z = P(k, 0, T);
            break e;
          }
          z = P();
          break e;
        }
        O(K, te), U(G, Y, K, ee, X, te);
      }
      z === null && (z = k === W.consumedEndSegmentIndex && S === 0 ? P(W.consumedEndSegmentIndex, 0, T) : P(W.consumedEndSegmentIndex, 0, _));
    }
    if (z === null) break;
    H = z, $++, r?.(z, f, g, e.segmentIndex, e.graphemeIndex), $ < s && (n = hhS(t, n, e));
  }
  return {
    lineCount: $,
    lastLineWidth: H
  };
}
function ghS(t, e, n) {
  const {
      widths: i,
      kinds: r,
      breakableFitAdvances: s,
      breakablePreferredBreaks: o
    } = t,
    l = Vvi().lineFitEpsilon,
    c = n + l;
  let u = 0,
    d = !1,
    h = e.segmentIndex,
    p = e.graphemeIndex,
    f = -1,
    g = 0;
  for (let _ = e.segmentIndex; _ < i.length; _++) {
    const b = r[_],
      y = VTa(b),
      S = _ === e.segmentIndex ? e.graphemeIndex : 0,
      k = s[_],
      w = i[_];
    if (!d) {
      if (S > 0 || w > c && k !== null) {
        const T = k,
          I = o[_] ?? null;
        let A = I === null ? -1 : V8r(I, 0, S + 1),
          P = -1,
          M = 0;
        const N = T[S];
        d = !0, u = N, h = _, p = S + 1, I !== null && I[A] === p && (P = p, M = u, A++);
        for (let O = S + 1; O < T.length; O++) {
          const U = T[O];
          if (u + U > c) return I !== null && P > S ? (e.segmentIndex = _, e.graphemeIndex = P, M) : (e.segmentIndex = h, e.graphemeIndex = p, u);
          u += U, h = _, p = O + 1, I !== null && I[A] === p && (P = p, M = u, A++);
        }
        h === _ && p === T.length && (h = _ + 1, p = 0);
      } else d = !0, u = w, h = _ + 1, p = 0;
      y && (f = _ + 1, g = u - w);
      continue;
    }
    if (u + w > c) return y ? (e.segmentIndex = _ + 1, e.graphemeIndex = 0, u) : f >= 0 ? h > f || h === f && p > 0 ? (e.segmentIndex = h, e.graphemeIndex = p, u) : (e.segmentIndex = f, e.graphemeIndex = 0, g) : (e.segmentIndex = h, e.graphemeIndex = p, u);
    u += w, h = _ + 1, p = 0, y && (f = _ + 1, g = u - w);
  }
  return d ? (e.segmentIndex = h, e.graphemeIndex = p, u) : null;
}
function vhS(t, e, n, i) {
  return t.simpleLineWalkFastPath ? ghS(t, e, i) : fhS(t, e, n, i);
}
function Jlp(t, e, n) {
  const i = Qlp(t, e);
  return i < 0 ? null : vhS(t, e, i, n);
}
var ecp = L({
  "line-break.js"() {
    E(), zTa();
  }
});
function _hS(t) {
  return t ? {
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
function tcp(t, e) {
  if (e === "zero-width-break" || e === "soft-hyphen" || e === "hard-break") return 0;
  if (e === "tab") return 1;
  let n = 0;
  const i = p0n();
  for (const r of i.segment(t)) n++;
  return n;
}
function bhS(t, e, n) {
  return e > 1 ? t + (e - 1) * n : t;
}
function yhS(t, e, n, i, r) {
  const s = Vvi(),
    {
      cache: o,
      emojiCorrection: a
    } = Wlp(e, XdS(t.normalized)),
    l = CHt("-", Yrt("-", o), a) + (r === 0 ? 0 : r * 2),
    u = CHt(" ", Yrt(" ", o), a) * 8,
    d = r !== 0;
  if (t.len === 0) return _hS(n);
  const h = [],
    p = [],
    f = [],
    g = [];
  let _ = !d;
  const b = n ? [] : null,
    y = [],
    S = [],
    k = [],
    w = n ? [] : null,
    T = [];
  let I = 0;
  function A(N, O, U, j, $, H, W, z, K) {
    $ !== "text" && $ !== "space" && $ !== "zero-width-break" && (_ = !1), h.push(O), p.push(U), f.push(j), g.push($), b?.push(H), y.push(W), S.push(z), d && k.push(K), w !== null && w.push(N);
  }
  function P(N, O, U, j, $) {
    const H = d ? tcp(N, U) : 0,
      W = bhS(CHt(N, O, a), H, r),
      z = U === "space" || U === "preserved-space" || U === "zero-width-break" ? 0 : W,
      K = z === 0 ? 0 : z + (H > 0 ? r : 0),
      G = U === "space" || U === "zero-width-break" ? 0 : W;
    if ($ && N.length > 1) {
      let Y = "sum-graphemes";
      r !== 0 ? Y = "segment-prefixes" : $8r(N) ? Y = "pair-context" : s.preferPrefixWidthsForBreakableRuns && (Y = "segment-prefixes");
      const Q = ehS(N, O, o, a, Y),
        X = Q === null || i === "keep-all" ? null : GdS(N);
      A(N, W, K, G, U, j, Q, X, H);
      return;
    }
    A(N, W, K, G, U, j, null, null, H);
  }
  for (let N = 0; N < t.len; N++) {
    const O = t.texts[N],
      U = t.kinds[N],
      j = t.starts[N];
    if (U === "soft-hyphen") {
      A(O, 0, l, l, U, j, null, null, 0);
      continue;
    }
    if (U === "hard-break") {
      const $ = h.length;
      A(O, 0, 0, 0, U, j, null, null, 0), T.push({
        startSegmentIndex: I,
        endSegmentIndex: $,
        consumedEndSegmentIndex: h.length
      }), I = h.length;
      continue;
    }
    if (U === "tab") {
      A(O, 0, 0, 0, U, j, null, null, d ? tcp(O, U) : 0);
      continue;
    }
    if (U === "text" && gwe(O)) {
      const $ = $dS(O, s, i);
      for (let H = 0; H < $.length; H++) {
        const W = $[H],
          z = Yrt(W.text, o);
        P(W.text, z, "text", j + W.start, W.overflow === "grapheme" || t.isWordLike[N] && (i === "keep-all" || W.overflow === "word-like"));
      }
      continue;
    }
    P(O, Yrt(O, o), U, j, U === "text" && (t.isWordLike[N] || WdS(O)));
  }
  I < h.length && T.push({
    startSegmentIndex: I,
    endSegmentIndex: h.length,
    consumedEndSegmentIndex: h.length
  });
  const M = b === null ? null : adS(t.normalized, b);
  return w !== null ? {
    widths: h,
    lineEndFitAdvances: p,
    lineEndPaintAdvances: f,
    kinds: g,
    simpleLineWalkFastPath: _,
    segLevels: M,
    breakableFitAdvances: y,
    breakablePreferredBreaks: S,
    letterSpacing: r,
    spacingGraphemeCounts: k,
    discretionaryHyphenWidth: l,
    tabStopAdvance: u,
    chunks: T,
    segments: w
  } : {
    widths: h,
    lineEndFitAdvances: p,
    lineEndPaintAdvances: f,
    kinds: g,
    simpleLineWalkFastPath: _,
    segLevels: M,
    breakableFitAdvances: y,
    breakablePreferredBreaks: S,
    letterSpacing: r,
    spacingGraphemeCounts: k,
    discretionaryHyphenWidth: l,
    tabStopAdvance: u,
    chunks: T
  };
}
function ShS(t, e, n, i) {
  const r = i?.wordBreak ?? "normal",
    s = i?.letterSpacing ?? 0,
    o = qdS(t, Vvi(), i?.whiteSpace, r);
  return yhS(o, e, n, r, s);
}
function g0n(t, e, n) {
  return ShS(t, e, !0, n);
}
function MNA(t) {
  return t;
}
function khS(t, e, n) {
  const i = phS(t, e);
  return {
    lineCount: i,
    height: i * n
  };
}
function whS(t, e, n, i, r) {
  return {
    width: t,
    start: {
      segmentIndex: e,
      graphemeIndex: n
    },
    end: {
      segmentIndex: i,
      graphemeIndex: r
    }
  };
}
function ChS(t, e, n) {
  return t.widths.length === 0 ? 0 : YTa(t, e, (i, r, s, o, a) => {
    n(whS(i, r, s, o, a));
  });
}
function K8r(t) {
  let e = 0;
  return YTa(t, Number.POSITIVE_INFINITY, n => {
    n > e && (e = n);
  }), e;
}
var Y8r = L({
  "layout.js"() {
    E(), ldS(), Hlp(), zTa(), ecp();
  }
});
function X8r(t) {
  return typeof Intl.Segmenter != "function" ? Array.from(t) : (XTa ?? (XTa = new Intl.Segmenter(void 0, {
    granularity: "grapheme"
  })), Array.from(XTa.segment(t), ({
    segment: e
  }) => e));
}
function ncp(t) {
  const e = new Uint8Array(t.length + 1);
  let n = 0;
  for (const r of X8r(t)) e[n] = 1, n += r.length;
  e[t.length] = 1;
  const i = r => Number.isNaN(r) ? 0 : Math.max(0, Math.min(Math.floor(r), t.length));
  return {
    head: r => {
      let s = i(r);
      for (; e[s] === 0;) s--;
      return t.slice(0, s);
    },
    tail: r => {
      let s = t.length - i(r);
      for (; e[s] === 0;) s++;
      return t.slice(s);
    }
  };
}
var XTa,
  QTa,
  Q8r = L({
    "graphemes.js"() {
      "use strict";

      E(), QTa = t => /[\\/]/.test(t);
    }
  });
function ThS() {
  return tEa === void 0 && (tEa = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(0, 0).getContext("2d") : typeof document < "u" ? document.createElement("canvas").getContext("2d") : null), tEa;
}
function EhS(t, e, n) {
  if (n >= t.length) return t;
  if (n <= 0) return Z8r;
  const i = Math.ceil(n / 2),
    r = Math.floor(n / 2);
  return `${e.head(i)}${Z8r}${e.tail(r)}`;
}
function v0n(t) {
  const e = t.fontStyle && t.fontStyle !== "normal" ? `${t.fontStyle} ` : "",
    n = t.fontVariant && t.fontVariant !== "normal" ? `${t.fontVariant} ` : "",
    i = t.fontWeight && t.fontWeight !== "normal" ? `${t.fontWeight} ` : "";
  return `${e}${n}${i}${t.fontSize} ${t.fontFamily}`.trim();
}
function icp(t) {
  const e = Number.parseFloat(t.lineHeight);
  if (e > 0) return e;
  const n = Number.parseFloat(t.fontSize);
  return n > 0 ? n * ccp : lcp;
}
function ZTa(t) {
  const {
    text: e,
    font: n,
    maxWidth: i
  } = t;
  return K8r(g0n(e, n)) <= i + ucp;
}
function JTa(t) {
  const {
    text: e,
    maxWidth: n,
    font: i,
    prefix: r = "",
    suffix: s = ""
  } = t;
  if (!e || n <= 0 || !Number.isFinite(n)) return `${r}${e}${s}`;
  const o = `${r}${e}${s}`;
  if (ZTa({
    text: o,
    font: i,
    maxWidth: n + nEa
  })) return o;
  const a = p => ZTa({
      text: p,
      font: i,
      maxWidth: n
    }),
    l = `${r}${Z8r}${s}`;
  if (!a(l)) {
    const p = f => K8r(g0n(f, i));
    return p(o) <= p(l) ? o : l;
  }
  const c = ncp(e);
  let u = 0,
    d = e.length,
    h = l;
  for (; u <= d;) {
    const p = Math.floor((u + d) / 2),
      f = `${r}${EhS(e, c, p)}${s}`;
    a(f) ? (h = f, u = p + 1) : d = p - 1;
  }
  return h;
}
function rcp(t, e) {
  return g0n(t, e, {
    whiteSpace: "pre-wrap"
  });
}
function scp(t) {
  const e = ThS();
  return e === null ? 0 : (e.font = t, e.measureText(" ").width);
}
function eEa(t, e) {
  let n = 0;
  return {
    lineCount: ChS(t, e, r => {
      r.width > n && (n = r.width);
    }),
    maxLineWidth: n
  };
}
function ocp(t, e, n) {
  const i = eEa(t, e);
  let r = 1,
    s = Math.max(1, Math.ceil(e));
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    khS(t, o, n).lineCount <= i.lineCount ? s = o : r = o + 1;
  }
  return eEa(t, r).maxLineWidth;
}
function acp(t) {
  const e = eEa(t.prepared, t.maxWidth);
  return {
    heightPx: e.lineCount * t.lineHeightPx,
    lineCount: e.lineCount,
    maxLineWidth: e.maxLineWidth
  };
}
var Z8r,
  lcp,
  ccp,
  tEa,
  ucp,
  nEa,
  iEa = L({
    "pretext-layout.js"() {
      "use strict";

      E(), Y8r(), Q8r(), Z8r = "\u2026", lcp = 16, ccp = 1.2, ucp = .005, nEa = .5;
    }
  });
function dcp(t) {
  if (!t?.length) return null;
  const e = t[0],
    n = t.length === 1 ? "'" : `' + ${t.length - 1}`;
  return {
    prefix: rEa,
    command: e,
    suffix: n,
    fullLabel: `${rEa}${e}${n}`,
    commandCount: t.length
  };
}
var rEa,
  IhS = L({
    "shell-allowlist-label-truncation.js"() {
      "use strict";

      E(), rEa = "Always Run '";
    }
  });
import { jsx as xhS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as AhS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as RhS, useContext as PhS } from "./react-runtime/react/esm-index-production.js";
function sEa(t) {
  const e = AhS(3),
    {
      value: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = xhS(oEa.Provider, {
    value: n,
    children: i
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function J8r() {
  return PhS(oEa);
}
var oEa,
  eUr = L({
    "ToolApprovalContext.js"() {
      "use strict";

      E(), oEa = RhS(void 0);
    }
  });
function MhS() {
  return _0n.reasonStack;
}
function DhS() {
  return _0n.reasonStackShell;
}
function NhS() {
  return _0n.reasonPlate;
}
function LhS() {
  return _0n.reasonNudge;
}
function OhS() {
  return _0n.reasonNudgeText;
}
var _0n,
  FhS = L({
    "ToolApprovalReasonStack.stylex.js"() {
      "use strict";

      E(), _0n = {
        reasonStack: {
          k1xSpc: "ui-ufnvkl",
          k7Eaqz: "ui-euugli",
          kzqmXN: "ui-h8yej3",
          kVAEAm: "ui-1n2onr6",
          kHBbk8: "ui-c8icb0",
          "--ui-tool-approval-reason-tab-block-height": "ui-1dmfy5v",
          $$css: !0
        },
        reasonStackShell: {
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        reasonPlate: {
          kVAEAm: "ui-10l6tqk",
          kpwlN0: "ui-10a8y8t",
          kY2c9j: "ui-1ja2u2z",
          kWkggS: "ui-1fmjivh",
          kaIpWk: "ui-1m7fhj7",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        reasonNudge: {
          kVAEAm: "ui-1n2onr6",
          kY2c9j: "ui-1vjfegm",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np",
          kGNEyG: "ui-6s0dn4",
          kAzted: "ui-16f84ov",
          kzqmXN: "ui-h8yej3",
          kLKAdn: "ui-uve7l6",
          kGO01o: "ui-cnij5n",
          kg3NbH: "ui-negsyr",
          kMv6JI: "ui-1acoasx",
          kGuDYH: "ui-1wm8ruf",
          kLWn49: "ui-x6cpbe",
          kMwMTN: "ui-4b2ntj",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        reasonNudgeText: {
          k7Eaqz: "ui-euugli",
          kMwMTN: "ui-4b2ntj",
          kHjlTd: "ui-j0a0fe",
          $$css: !0
        }
      };
    }
  });
import { jsx as aEa, jsxs as hcp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as BhS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function pcp(t) {
  if (!t) return t;
  const e = t.split(cEa);
  return e.some(i => i.startsWith(fcp)) ? e.filter(i => !i.startsWith(mcp)).join(cEa) : t;
}
function lEa(t) {
  return t !== "readToolCall" && t !== "editToolCall";
}
function tUr(t) {
  const e = BhS(24),
    {
      reason: n,
      children: i,
      hideWhenAllowlistMode: r,
      trailing: s
    } = t,
    o = r === void 0 ? !0 : r,
    a = J8r();
  let l;
  e[0] !== n ? (l = pcp(n)?.trim(), e[0] = n, e[1] = l) : l = e[1];
  const c = l;
  if (!c || o && a?.autorunMode === t0.USE_ALLOWLIST) return i;
  let u;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (u = yn(MhS()), e[2] = u) : u = e[2];
  const d = u.className;
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = yn(NhS()), e[3] = h) : h = e[3];
  let p;
  e[4] !== h.className ? (p = aEa("div", {
    className: h.className,
    "aria-hidden": "true"
  }), e[4] = h.className, e[5] = p) : p = e[5];
  let f;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (f = yn(DhS()), e[6] = f) : f = e[6];
  let g;
  e[7] !== i || e[8] !== f.className ? (g = aEa("div", {
    className: f.className,
    children: i
  }), e[7] = i, e[8] = f.className, e[9] = g) : g = e[9];
  let _;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (_ = yn(LhS()), e[10] = _) : _ = e[10];
  const b = _.className;
  let y;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (y = yn(OhS()), e[11] = y) : y = e[11];
  let S;
  e[12] !== c || e[13] !== y.className || e[14] !== s ? (S = hcp("span", {
    className: y.className,
    children: [c, s]
  }), e[12] = c, e[13] = y.className, e[14] = s, e[15] = S) : S = e[15];
  let k;
  e[16] !== S || e[17] !== _.className ? (k = aEa("div", {
    className: b,
    children: S
  }), e[16] = S, e[17] = _.className, e[18] = k) : k = e[18];
  let w;
  return e[19] !== k || e[20] !== u.className || e[21] !== p || e[22] !== g ? (w = hcp("div", {
    className: d,
    children: [p, g, k]
  }), e[19] = k, e[20] = u.className, e[21] = p, e[22] = g, e[23] = w) : w = e[23], w;
}
var cEa,
  mcp,
  fcp,
  Kvi = L({
    "ToolApprovalReasonStack.js"() {
      "use strict";

      E(), Za(), eUr(), FhS(), u0n(), cEa = " \u2022 ", mcp = "Not in allowlist:", fcp = "Not in team allowlist:";
    }
  });
function nUr(t) {
  return Math.min(Math.max(0, t), _cp);
}
function gcp(t) {
  const e = t.lines[t.row];
  if (e) return e;
  const n = [];
  return t.lines[t.row] = n, n;
}
function vcp(t, e) {
  t.cursor = nUr(t.cursor);
  const n = gcp(t);
  for (; n.length < t.cursor;) n.push(" ");
  n[t.cursor] = e, t.cursor = nUr(t.cursor + 1);
}
function UhS(t, e) {
  const n = gcp(t);
  switch (e) {
    case 1:
      for (let i = 0; i <= t.cursor && i < n.length; i++) n[i] = " ";
      return;
    case 2:
      n.length = 0, t.cursor = 0;
      return;
    default:
      n.length = Math.min(n.length, t.cursor);
  }
}
function iUr(t, e) {
  const n = t.split(";")[0] ?? "",
    i = Number.parseInt(n.replace(/^\?/, ""), 10);
  return Number.isFinite(i) ? i : e;
}