function HKf(e, t) {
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
    i = f, r = f + g.length, s = v, c = g === "-", o = Q2s(g), a = Fxn.has(g);
  }
  function p(g, f) {
    r += g.length, s = s || f, c = c || g === "-";
    const v = Q2s(g);
    g.length === 1 && rJe.has(g) ? o = o || v : o = v, a = !1;
  }
  for (const g of Q8t().segment(e)) {
    const f = g.segment,
      v = Rde(f);
    if (r === i) {
      h(f, g.index, v);
      continue;
    }
    const b = f === "-" && s;
    if (b && Qnu(e, g.index) && (l = !0), a || S3i.has(f) || rJe.has(f) || b || l && !v || t.carryCJKAfterClosingQuote && v && o) {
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
function WKf(e, t, n) {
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
    r >= 0 && (!jnu(t[c - 1].text, n.breakKeepAllAfterPunctuation) || rUe(e, l.start, n) === !1) && a(c), r < 0 && (r = c), s = s || Rde(l.text);
  }
  return a(t.length), i;
}
function GKf(e, t, n) {
  const i = HKf(e, t);
  return n === "keep-all" ? WKf(e, i, t) : i;
}
function jKf(e) {
  return e === "-" || e === "\u058A" || e === "\u2010" || e === "\u2012" || e === "\u2013" || e === "\u2014";
}
function VKf(e) {
  if (e.length === 0 || /\p{Cf}/u.test(e)) return !1;
  for (const {
    segment: t
  } of Q8t().segment(e)) {
    const n = String.fromCodePoint(t.codePointAt(0));
    if (!/[\p{P}\p{S}]/u.test(n) || eOs.test(n) || t.includes("\uFE0F") || /\p{Emoji_Modifier}/u.test(n)) return !1;
  }
  return !0;
}
function qKf(e) {
  if (!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(e)) return null;
  const t = [];
  let n = 0;
  for (const i of Q8t().segment(e)) {
    n++;
    const r = i.segment === "-" && Qnu(e, i.index);
    jKf(i.segment) && !r && t.push(n);
  }
  return t.length === 0 ? null : t;
}
function zKf(e, t, n = "normal", i = "normal") {
  const r = n === "pre-wrap" ? hKf(e) : dKf(e);
  if (r.length === 0) return {
    normalized: r,
    len: 0,
    texts: [],
    isWordLike: [],
    kinds: [],
    starts: []
  };
  const s = UKf(r, t, n),
    o = i === "keep-all" ? $Kf(r, s, t) : s;
  return {
    normalized: r,
    ...o
  };
}
var Jnu,
  eiu,
  b3i,
  y3i,
  KKf,
  tiu,
  fPe,
  e7t,
  niu,
  iiu,
  riu,
  S3i,
  Fxn,
  k3i,
  rJe,
  siu,
  oiu,
  aiu,
  ciu,
  liu,
  uiu,
  diu,
  hiu,
  eOs,
  piu,
  w3i,
  miu = W({
    "analysis.js"() {
      I(), Jnu = /[ \t\n\r\f]+/g, eiu = /[\t\n\r\f]| {2,}|^ | $/, b3i = null, y3i = null, tiu = /\p{Script=Arabic}/u, fPe = /\p{M}/u, e7t = /\p{Nd}/u, niu = /[\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u{20000}-\u{2A6DF}\u{2A700}-\u{2EE5D}\u{2F800}-\u{2FA1F}\u{30000}-\u{33479}]/u, iiu = new Set(["\xA0", "\u202F", "\u2060", "\uFEFF"]), riu = new Set(["-", "\u2010", "\u2013", "\u2014"]), S3i = new Set(["\uFF0C", "\uFF0E", "\uFF01", "\uFF1A", "\uFF1B", "\uFF1F", "\u3001", "\u3002", "\u30FB", "\uFF09", "\u3015", "\u3009", "\u300B", "\u300D", "\u300F", "\u3011", "\u3017", "\u3019", "\u301B", "\u30FC", "\u3005", "\u303B", "\u309D", "\u309E", "\u30FD", "\u30FE"]), Fxn = new Set(['"', "(", "[", "{", "\xA1", "\xBF", "\u201C", "\u2018", "\u201A", "\u201E", "\xAB", "\u2039", "\u2E18", "\uFF08", "\u3014", "\u3008", "\u300A", "\u300C", "\u300E", "\u3010", "\u3016", "\u3018", "\u301A"]), k3i = new Set(["'", "\u2019"]), rJe = new Set([".", ",", "!", "?", ":", ";", "\u060C", "\u061B", "\u061F", "\u0964", "\u0965", "\u104A", "\u104B", "\u104C", "\u104D", "\u104F", ")", "]", "}", "%", '"', "\u201D", "\u2019", "\xBB", "\u203A", "\u2026"]), siu = new Set([":", ".", "\u060C", "\u061B"]), oiu = new Set(["\u104F"]), aiu = new Set(["\u201D", "\u2019", "\xBB", "\u203A", "\u300D", "\u300F", "\u3011", "\u300B", "\u3009", "\u3015", "\uFF09"]), ciu = [36, 37, 43, 43, 92, 92, 162, 165, 176, 177, 1423, 1423, 1545, 1547, 1642, 1642, 2046, 2047, 2546, 2547, 2553, 2555, 2801, 2801, 3065, 3065, 3449, 3449, 3647, 3647, 6107, 6107, 8240, 8247, 8279, 8279, 8352, 8399, 8451, 8451, 8457, 8457, 8470, 8470, 8722, 8723, 43064, 43064, 65020, 65020, 65129, 65130, 65284, 65285, 65504, 65505, 65509, 65510, 73693, 73696, 123647, 123647, 126124, 126124, 126128, 126128], liu = /[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/, uiu = /^[A-Za-z][A-Za-z0-9+.-]*:$/, diu = new Set([":", "-", "/", "\xD7", ",", ".", "+", "\u2013", "\u2014"]), hiu = /[\p{P}\p{S}\p{Co}]/u, eOs = /\p{Emoji_Presentation}/u, piu = new Set(["?", "\u058A", "-", "\u2010", "\u2012", "\u2013", "\u2014", "\u2026", "\u203C", "\u203D", "\u2049"]), w3i = /[A-Za-z#&*<=>@^_`~]/;
    }
  });
function tOs() {
  if (Yyt !== null) return Yyt;
  if (typeof OffscreenCanvas < "u") return Yyt = new OffscreenCanvas(1, 1).getContext("2d"), Yyt;
  if (typeof document < "u") return Yyt = document.createElement("canvas").getContext("2d"), Yyt;
  throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
}
function YKf(e) {
  let t = nOs.get(e);
  return t || (t = new Map(), nOs.set(e, t)), t;
}
function sUe(e, t) {
  let n = t.get(e);
  return n === void 0 && (n = {
    width: tOs().measureText(e).width
  }, t.set(e, n)), n;
}
function Bxn() {
  if (Xyt !== null) return Xyt;
  if (typeof navigator > "u") return Xyt = {
    geckoAsciiLineBreaks: !1,
    lineFitEpsilon: .005,
    carryCJKAfterClosingQuote: !1,
    breakKeepAllAfterPunctuation: !0,
    preferPrefixWidthsForBreakableRuns: !1
  }, Xyt;
  const e = navigator.userAgent,
    n = navigator.vendor === "Apple Computer, Inc." && e.includes("Safari/") && !e.includes("Chrome/") && !e.includes("Chromium/") && !e.includes("CriOS/") && !e.includes("FxiOS/") && !e.includes("EdgiOS/"),
    i = e.includes("Chrome/") || e.includes("Chromium/") || e.includes("CriOS/") || e.includes("Edg/");
  return Xyt = {
    geckoAsciiLineBreaks: e.includes("Firefox/") && !e.includes("FxiOS/"),
    lineFitEpsilon: n ? 1 / 64 : .005,
    carryCJKAfterClosingQuote: i,
    breakKeepAllAfterPunctuation: !n,
    preferPrefixWidthsForBreakableRuns: n
  }, Xyt;
}
function XKf(e) {
  const t = e.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);
  return t ? parseFloat(t[1]) : 16;
}
function ZKf(e) {
  return viu.test(e) || e.includes("\uFE0F");
}
function QKf(e) {
  return _iu.test(e);
}
function JKf(e) {
  let t = iOs.get(e);
  if (t !== void 0) return t;
  const n = XKf(e),
    i = tOs();
  i.font = e;
  const r = i.measureText("\u{1F600}").width;
  if (t = 0, r > n + .5 && typeof document < "u" && document.body !== null) {
    const s = document.createElement("span");
    s.style.font = e, s.style.display = "inline-block", s.style.visibility = "hidden", s.style.position = "absolute", s.textContent = "\u{1F600}", document.body.appendChild(s);
    const o = s.getBoundingClientRect().width;
    document.body.removeChild(s), r - o > .5 && (t = r - o);
  }
  return iOs.set(e, t), t;
}
function eYf(e) {
  let t = 0;
  const n = Q8t();
  for (const i of n.segment(e)) ZKf(i.segment) && t++;
  return t;
}
function tYf(e, t) {
  return t.emojiCount === void 0 && (t.emojiCount = eYf(e)), t.emojiCount;
}
function Kyt(e, t, n) {
  return n === 0 ? t.width : t.width - tYf(e, t) * n;
}
function nYf(e, t, n, i, r) {
  if (t.breakableFitAdvances !== void 0 && t.breakableFitMode === r) return t.breakableFitAdvances;
  t.breakableFitMode = r;
  const s = Q8t(),
    o = [];
  for (const u of s.segment(e)) o.push(u.segment);
  if (o.length <= 1) return t.breakableFitAdvances = null, t.breakableFitAdvances;
  if (r === "sum-graphemes") {
    const u = [];
    for (const h of o) {
      const p = sUe(h, n);
      u.push(Kyt(h, p, i));
    }
    return t.breakableFitAdvances = u, t.breakableFitAdvances;
  }
  if (r === "pair-context" || o.length > fiu) {
    const u = [];
    let h = null,
      p = 0;
    for (const g of o) {
      const f = sUe(g, n),
        v = Kyt(g, f, i);
      if (h === null) u.push(v);else {
        const b = h + g,
          y = sUe(b, n);
        u.push(Kyt(b, y, i) - p);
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
    const h = sUe(c, n),
      p = Kyt(c, h, i);
    a.push(p - l), l = p;
  }
  return t.breakableFitAdvances = a, t.breakableFitAdvances;
}
function giu(e, t) {
  const n = tOs();
  n.font = e;
  const i = YKf(e),
    r = t ? JKf(e) : 0;
  return {
    cache: i,
    emojiCorrection: r
  };
}
var Yyt,
  nOs,
  Xyt,
  fiu,
  viu,
  _iu,
  iOs,
  rOs = W({
    "measurement.js"() {
      I(), miu(), Yyt = null, nOs = new Map(), Xyt = null, fiu = 96, viu = /\p{Emoji_Presentation}/u, _iu = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u, iOs = new Map();
    }
  });
function iYf(e, t, n) {
  return n === 0 && t > 0 && t < e.length && e[t - 1] === "soft-hyphen";
}
function rYf(e) {
  return e === "space" || e === "zero-width-break" || e === "soft-hyphen";
}
function sOs(e) {
  return e === "space" || e === "preserved-space" || e === "tab" || e === "zero-width-break" || e === "soft-hyphen";
}
function biu(e, t, n = e.widths.length) {
  for (; t < n;) {
    const i = e.kinds[t];
    if (!rYf(i)) break;
    t++;
  }
  return t;
}
function sYf(e, t) {
  if (t <= 0) return 0;
  const n = e % t;
  return Math.abs(n) <= 1e-6 ? t : t - n;
}
function oYf(e, t, n) {
  return e.letterSpacing !== 0 && t && e.spacingGraphemeCounts[n] > 0 ? e.letterSpacing : 0;
}
function oOs(e, t) {
  return t === 0 ? 0 : e + t;
}
function aYf(e, t) {
  return e.letterSpacing !== 0 && e.spacingGraphemeCounts[t] > 0 ? e.letterSpacing : 0;
}
function cYf(e, t, n, i, r) {
  const s = t === "tab" ? r + aYf(e, n) : e.lineEndFitAdvances[n];
  return oOs(i, s);
}
function yiu(e, t, n, i) {
  const r = t === "tab" ? 0 : e.lineEndFitAdvances[n];
  return oOs(i, r);
}
function Siu(e, t, n, i, r) {
  const s = t === "tab" ? r : e.lineEndPaintAdvances[n];
  return oOs(i, s);
}
function lYf(e, t, n) {
  return e.letterSpacing !== 0 && t ? n + e.letterSpacing : n;
}
function uYf(e, t) {
  return e.letterSpacing === 0 ? t : t + e.letterSpacing;
}
function C3i(e, t, n) {
  let i = t;
  if (i >= e.length || e[i] >= n) return i;
  let r = e.length;
  for (i++; i < r;) {
    const s = Math.floor((i + r) / 2);
    e[s] < n ? i = s + 1 : r = s;
  }
  return i;
}
function dYf(e, t, n, i, r) {
  if (e.letterSpacing === 0) return 0;
  if (r > 0) return e.spacingGraphemeCounts[i] > 0 ? e.letterSpacing : 0;
  if (iYf(e.kinds, i, r)) return 0;
  for (let s = i - 1; s >= t; s--) {
    const o = e.kinds[s];
    if (!(o === "space" || o === "zero-width-break" || o === "hard-break" || o === "soft-hyphen")) return s === t && n > 0 || e.spacingGraphemeCounts[s] > 0 ? e.letterSpacing : 0;
  }
  return 0;
}
function hYf(e, t, n, i, r, s) {
  return t + dYf(e, n, i, r, s);
}
function pYf(e, t) {
  let n = 0,
    i = e.chunks.length;
  for (; n < i;) {
    const r = Math.floor((n + i) / 2);
    t < e.chunks[r].consumedEndSegmentIndex ? i = r : n = r + 1;
  }
  return n < e.chunks.length ? n : -1;
}
function kiu(e, t, n) {
  let i = n.segmentIndex;
  if (n.graphemeIndex > 0) return t;
  for (let r = t; r < e.chunks.length; r++) {
    const s = e.chunks[r];
    if (s.startSegmentIndex === s.endSegmentIndex && i === s.startSegmentIndex || (i < s.startSegmentIndex && (i = s.startSegmentIndex), i = biu(e, i, s.endSegmentIndex), i < s.endSegmentIndex)) return n.segmentIndex = i, n.graphemeIndex = 0, r;
    if (s.consumedEndSegmentIndex >= e.widths.length) return -1;
    i = s.consumedEndSegmentIndex, n.segmentIndex = i, n.graphemeIndex = 0;
  }
  return -1;
}
function wiu(e, t) {
  if (t.segmentIndex >= e.widths.length) return -1;
  const n = pYf(e, t.segmentIndex);
  return n < 0 ? -1 : kiu(e, n, t);
}
function mYf(e, t, n) {
  if (n.segmentIndex >= e.widths.length) return -1;
  let i = t;
  for (; i < e.chunks.length && n.segmentIndex >= e.chunks[i].consumedEndSegmentIndex;) i++;
  return i >= e.chunks.length ? -1 : kiu(e, i, n);
}
function gYf(e, t) {
  return aOs(e, t);
}
function fYf(e, t, n) {
  const {
    widths: i,
    kinds: r,
    breakableFitAdvances: s,
    breakablePreferredBreaks: o
  } = e;
  if (i.length === 0) return 0;
  const c = Bxn().lineFitEpsilon,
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
    let j = G === null ? -1 : C3i(G, 0, H + 1),
      q = -1,
      z = 0,
      Y = H;
    for (; Y < B.length;) {
      const Z = B[Y];
      if (!p) M(F, Y, Z);else if (h + Z > l) {
        if (G !== null && q > H) {
          x(F, q, z), Y = q, j = C3i(G, j, Y + 1), q = -1, z = 0;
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
  for (; O < i.length && !(!p && (O = biu(e, O), O >= i.length));) {
    const F = i[O],
      H = r[O],
      B = sOs(H);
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
function aOs(e, t, n) {
  if (e.simpleLineWalkFastPath) return fYf(e, t, n);
  const i = {
      segmentIndex: 0,
      graphemeIndex: 0
    },
    r = wiu(e, i);
  return Ciu(e, i, r, t, n).lineCount;
}
function vYf(e, t, n, i) {
  return Ciu(e, t, n, i, void 0, 1).lastLineWidth;
}
function Ciu(e, t, n, i, r, s = Number.POSITIVE_INFINITY) {
  const {
      widths: o,
      kinds: a,
      breakableFitAdvances: c,
      breakablePreferredBreaks: l,
      discretionaryHyphenWidth: u
    } = e,
    p = Bxn().lineFitEpsilon,
    g = i + p;
  let f, v, b, y, w, E, x, A, M, D;
  function L() {
    return D === "soft-hyphen" && x === w && E === 0 ? M : b;
  }
  function O(Y = w, Z = E, X = L()) {
    return y ? (t.segmentIndex = Y, t.graphemeIndex = Z, hYf(e, X, f, v, Y, Z)) : null;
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
    const ee = yiu(e, Y, X, Q),
      ne = Siu(e, Y, X, Q, K);
    x = X + 1, A = b - te + ee, M = b - te + ne, D = Y;
  }
  function j(Y, Z) {
    const X = c[Y],
      K = l[Y] ?? null;
    let Q = K === null ? -1 : C3i(K, 0, Z + 1),
      te = -1,
      ee = 0;
    for (let ne = Z; ne < X.length; ne++) {
      const oe = X[ne];
      if (!y) H(Y, ne, oe);else {
        const le = lYf(e, !0, oe),
          ue = b + le;
        if (uYf(e, ue) > g) return K !== null && te > Z ? O(Y, te, ee) : O();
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
          Q = sOs(K),
          te = X === t.segmentIndex ? t.graphemeIndex : 0,
          ee = oYf(e, y, X),
          ne = K === "tab" ? sYf(b + ee, e.tabStopAdvance) : o[X],
          oe = ee + ne,
          ce = cYf(e, K, X, ee, ne);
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
          const ue = b + yiu(e, K, X, ee),
            de = b + Siu(e, K, X, ee, ne);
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
    z = Z, q++, r?.(Z, f, v, t.segmentIndex, t.graphemeIndex), q < s && (n = mYf(e, n, t));
  }
  return {
    lineCount: q,
    lastLineWidth: z
  };
}
function _Yf(e, t, n) {
  const {
      widths: i,
      kinds: r,
      breakableFitAdvances: s,
      breakablePreferredBreaks: o
    } = e,
    c = Bxn().lineFitEpsilon,
    l = n + c;
  let u = 0,
    h = !1,
    p = t.segmentIndex,
    g = t.graphemeIndex,
    f = -1,
    v = 0;
  for (let b = t.segmentIndex; b < i.length; b++) {
    const y = r[b],
      w = sOs(y),
      E = b === t.segmentIndex ? t.graphemeIndex : 0,
      x = s[b],
      A = i[b];
    if (!h) {
      if (E > 0 || A > l && x !== null) {
        const M = x,
          D = o[b] ?? null;
        let L = D === null ? -1 : C3i(D, 0, E + 1),
          O = -1,
          F = 0;
        const H = M[E];
        h = !0, u = H, p = b, g = E + 1, D !== null && D[L] === g && (O = g, F = u, L++);
        for (let B = E + 1; B < M.length; B++) {
          const G = M[B];
          if (u + G > l) return D !== null && O > E ? (t.segmentIndex = b, t.graphemeIndex = O, F) : (t.segmentIndex = p, t.graphemeIndex = g, u);
          u += G, p = b, g = B + 1, D !== null && D[L] === g && (O = g, F = u, L++);
        }
        p === b && g === M.length && (p = b + 1, g = 0);
      } else h = !0, u = A, p = b + 1, g = 0;
      w && (f = b + 1, v = u - A);
      continue;
    }
    if (u + A > l) return w ? (t.segmentIndex = b + 1, t.graphemeIndex = 0, u) : f >= 0 ? p > f || p === f && g > 0 ? (t.segmentIndex = p, t.graphemeIndex = g, u) : (t.segmentIndex = f, t.graphemeIndex = 0, v) : (t.segmentIndex = p, t.graphemeIndex = g, u);
    u += A, p = b + 1, g = 0, w && (f = b + 1, v = u - A);
  }
  return h ? (t.segmentIndex = p, t.graphemeIndex = g, u) : null;
}
function bYf(e, t, n, i) {
  return e.simpleLineWalkFastPath ? _Yf(e, t, i) : vYf(e, t, n, i);
}
function Tiu(e, t, n) {
  const i = wiu(e, t);
  return i < 0 ? null : bYf(e, t, i, n);
}
var Eiu = W({
  "line-break.js"() {
    I(), rOs();
  }
});
function yYf(e) {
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
function Iiu(e, t) {
  if (t === "zero-width-break" || t === "soft-hyphen" || t === "hard-break") return 0;
  if (t === "tab") return 1;
  let n = 0;
  const i = Q8t();
  for (const r of i.segment(e)) n++;
  return n;
}
function SYf(e, t, n) {
  return t > 1 ? e + (t - 1) * n : e;
}
function kYf(e, t, n, i, r) {
  const s = Bxn(),
    {
      cache: o,
      emojiCorrection: a
    } = giu(t, QKf(e.normalized)),
    c = Kyt("-", sUe("-", o), a) + (r === 0 ? 0 : r * 2),
    u = Kyt(" ", sUe(" ", o), a) * 8,
    h = r !== 0;
  if (e.len === 0) return yYf(n);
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
    const z = h ? Iiu(H, G) : 0,
      Y = SYf(Kyt(H, B, a), z, r),
      Z = G === "space" || G === "preserved-space" || G === "zero-width-break" ? 0 : Y,
      X = Z === 0 ? 0 : Z + (z > 0 ? r : 0),
      K = G === "space" || G === "zero-width-break" ? 0 : Y;
    if (q && H.length > 1) {
      let Q = "sum-graphemes";
      r !== 0 ? Q = "segment-prefixes" : _3i(H) ? Q = "pair-context" : s.preferPrefixWidthsForBreakableRuns && (Q = "segment-prefixes");
      const te = nYf(H, B, o, a, Q),
        ee = te === null || i === "keep-all" ? null : qKf(H);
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
      L(B, 0, 0, 0, G, j, null, null, h ? Iiu(B, G) : 0);
      continue;
    }
    if (G === "text" && Rde(B)) {
      const q = GKf(B, s, i);
      for (let z = 0; z < q.length; z++) {
        const Y = q[z],
          Z = sUe(Y.text, o);
        O(Y.text, Z, "text", j + Y.start, Y.overflow === "grapheme" || e.isWordLike[H] && (i === "keep-all" || Y.overflow === "word-like"));
      }
      continue;
    }
    O(B, sUe(B, o), G, j, G === "text" && (e.isWordLike[H] || VKf(B)));
  }
  D < p.length && M.push({
    startSegmentIndex: D,
    endSegmentIndex: p.length,
    consumedEndSegmentIndex: p.length
  });
  const F = y === null ? null : lKf(e.normalized, y);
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
function wYf(e, t, n, i) {
  const r = i?.wordBreak ?? "normal",
    s = i?.letterSpacing ?? 0,
    o = zKf(e, Bxn(), i?.whiteSpace, r);
  return kYf(o, t, n, r, s);
}
function t7t(e, t, n) {
  return wYf(e, t, !0, n);
}
function Xzw(e) {
  return e;
}
function CYf(e, t, n) {
  const i = gYf(e, t);
  return {
    lineCount: i,
    height: i * n
  };
}
function TYf(e, t, n, i, r) {
  return {
    width: e,
    start: {
      segmentIndex: t,
      graphemeIndex: n
    },
    end: {
      segmentIndex: i,
      graphemeIndex: r
    }
  };
}
function EYf(e, t, n) {
  return e.widths.length === 0 ? 0 : aOs(e, t, (i, r, s, o, a) => {
    n(TYf(i, r, s, o, a));
  });
}
function T3i(e) {
  let t = 0;
  return aOs(e, Number.POSITIVE_INFINITY, n => {
    n > t && (t = n);
  }), t;
}
var E3i = W({
  "layout.js"() {
    I(), uKf(), miu(), rOs(), Eiu();
  }
});
function cOs(e) {
  return typeof Intl.Segmenter != "function" ? Array.from(e) : (lOs ?? (lOs = new Intl.Segmenter(void 0, {
    granularity: "grapheme"
  })), Array.from(lOs.segment(e), ({
    segment: t
  }) => t));
}
function xiu(e) {
  const t = new Uint8Array(e.length + 1);
  let n = 0;
  for (const r of cOs(e)) t[n] = 1, n += r.length;
  t[e.length] = 1;
  const i = r => Number.isNaN(r) ? 0 : Math.max(0, Math.min(Math.floor(r), e.length));
  return {
    head: r => {
      let s = i(r);
      for (; t[s] === 0;) s--;
      return e.slice(0, s);
    },
    tail: r => {
      let s = e.length - i(r);
      for (; t[s] === 0;) s++;
      return e.slice(s);
    }
  };
}
var lOs,
  Aiu,
  uOs = W({
    "graphemes.js"() {
      "use strict";

      I(), Aiu = e => /[\\/]/.test(e);
    }
  });
function IYf() {
  return hOs === void 0 && (hOs = typeof OffscreenCanvas < "u" ? new OffscreenCanvas(0, 0).getContext("2d") : typeof document < "u" ? document.createElement("canvas").getContext("2d") : null), hOs;
}
function xYf(e, t, n) {
  if (n >= e.length) return e;
  if (n <= 0) return x3i;
  const i = Math.ceil(n / 2),
    r = Math.floor(n / 2);
  return `${t.head(i)}${x3i}${t.tail(r)}`;
}
function I3i(e) {
  const t = e.fontStyle && e.fontStyle !== "normal" ? `${e.fontStyle} ` : "",
    n = e.fontVariant && e.fontVariant !== "normal" ? `${e.fontVariant} ` : "",
    i = e.fontWeight && e.fontWeight !== "normal" ? `${e.fontWeight} ` : "";
  return `${t}${n}${i}${e.fontSize} ${e.fontFamily}`.trim();
}
function AYf(e) {
  const t = Number.parseFloat(e.lineHeight);
  if (t > 0) return t;
  const n = Number.parseFloat(e.fontSize);
  return n > 0 ? n * Diu : Miu;
}
function Riu(e) {
  const {
    text: t,
    font: n,
    maxWidth: i
  } = e;
  return T3i(t7t(t, n)) <= i + Piu;
}
function RYf(e) {
  const {
    text: t,
    maxWidth: n,
    font: i,
    prefix: r = "",
    suffix: s = ""
  } = e;
  if (!t || n <= 0 || !Number.isFinite(n)) return `${r}${t}${s}`;
  const o = `${r}${t}${s}`;
  if (Riu({
    text: o,
    font: i,
    maxWidth: n + Liu
  })) return o;
  const a = g => Riu({
      text: g,
      font: i,
      maxWidth: n
    }),
    c = `${r}${x3i}${s}`;
  if (!a(c)) {
    const g = f => T3i(t7t(f, i));
    return g(o) <= g(c) ? o : c;
  }
  const l = xiu(t);
  let u = 0,
    h = t.length,
    p = c;
  for (; u <= h;) {
    const g = Math.floor((u + h) / 2),
      f = `${r}${xYf(t, l, g)}${s}`;
    a(f) ? (p = f, u = g + 1) : h = g - 1;
  }
  return p;
}
function MYf(e, t) {
  return t7t(e, t, {
    whiteSpace: "pre-wrap"
  });
}
function DYf(e) {
  const t = IYf();
  return t === null ? 0 : (t.font = e, t.measureText(" ").width);
}
function dOs(e, t) {
  let n = 0;
  return {
    lineCount: EYf(e, t, r => {
      r.width > n && (n = r.width);
    }),
    maxLineWidth: n
  };
}
function PYf(e, t, n) {
  const i = dOs(e, t);
  let r = 1,
    s = Math.max(1, Math.ceil(t));
  for (; r < s;) {
    const o = Math.floor((r + s) / 2);
    CYf(e, o, n).lineCount <= i.lineCount ? s = o : r = o + 1;
  }
  return dOs(e, r).maxLineWidth;
}
function LYf(e) {
  const t = dOs(e.prepared, e.maxWidth);
  return {
    heightPx: t.lineCount * e.lineHeightPx,
    lineCount: t.lineCount,
    maxLineWidth: t.maxLineWidth
  };
}
var x3i,
  Miu,
  Diu,
  hOs,
  Piu,
  Liu,
  pOs = W({
    "pretext-layout.js"() {
      "use strict";

      I(), E3i(), uOs(), x3i = "\u2026", Miu = 16, Diu = 1.2, Piu = .005, Liu = .5;
    }
  });
function Niu(e) {
  if (!e?.length) return null;
  const t = e[0],
    n = e.length === 1 ? "'" : `' + ${e.length - 1}`;
  return {
    prefix: mOs,
    command: t,
    suffix: n,
    fullLabel: `${mOs}${t}${n}`,
    commandCount: e.length
  };
}
var mOs,
  NYf = W({
    "shell-allowlist-label-truncation.js"() {
      "use strict";

      I(), mOs = "Always Run '";
    }
  });
import { jsx as OYf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FYf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as BYf, useContext as UYf } from "./react-runtime/react/esm-index-production.js";
function $Yf(e) {
  const t = FYf(3),
    {
      value: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = OYf(fOs.Provider, {
    value: n,
    children: i
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function gOs() {
  return UYf(fOs);
}
var fOs,
  A3i = W({
    "ToolApprovalContext.js"() {
      "use strict";

      I(), fOs = BYf(void 0);
    }
  });
function HYf() {
  return n7t.reasonStack;
}
function WYf() {
  return n7t.reasonStackShell;
}
function GYf() {
  return n7t.reasonPlate;
}
function jYf() {
  return n7t.reasonNudge;
}
function VYf() {
  return n7t.reasonNudgeText;
}
var n7t,
  qYf = W({
    "ToolApprovalReasonStack.stylex.js"() {
      "use strict";

      I(), n7t = {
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
import { jsx as vOs, jsxs as Oiu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as zYf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function KYf(e) {
  if (!e) return e;
  const t = e.split(bOs);
  return t.some(i => i.startsWith(Uiu)) ? t.filter(i => !i.startsWith(Biu)).join(bOs) : e;
}
function Fiu(e) {
  return e !== "readToolCall" && e !== "editToolCall";
}
function _Os(e) {
  const t = zYf(24),
    {
      reason: n,
      children: i,
      hideWhenAllowlistMode: r,
      trailing: s
    } = e,
    o = r === void 0 ? !0 : r,
    a = gOs();
  let c;
  t[0] !== n ? (c = KYf(n)?.trim(), t[0] = n, t[1] = c) : c = t[1];
  const l = c;
  if (!l || o && a?.autorunMode === _w.USE_ALLOWLIST) return i;
  let u;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (u = Pn(HYf()), t[2] = u) : u = t[2];
  const h = u.className;
  let p;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (p = Pn(GYf()), t[3] = p) : p = t[3];
  let g;
  t[4] !== p.className ? (g = vOs("div", {
    className: p.className,
    "aria-hidden": "true"
  }), t[4] = p.className, t[5] = g) : g = t[5];
  let f;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (f = Pn(WYf()), t[6] = f) : f = t[6];
  let v;
  t[7] !== i || t[8] !== f.className ? (v = vOs("div", {
    className: f.className,
    children: i
  }), t[7] = i, t[8] = f.className, t[9] = v) : v = t[9];
  let b;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (b = Pn(jYf()), t[10] = b) : b = t[10];
  const y = b.className;
  let w;
  t[11] === Symbol.for("react.memo_cache_sentinel") ? (w = Pn(VYf()), t[11] = w) : w = t[11];
  let E;
  t[12] !== l || t[13] !== w.className || t[14] !== s ? (E = Oiu("span", {
    className: w.className,
    children: [l, s]
  }), t[12] = l, t[13] = w.className, t[14] = s, t[15] = E) : E = t[15];
  let x;
  t[16] !== E || t[17] !== b.className ? (x = vOs("div", {
    className: y,
    children: E
  }), t[16] = E, t[17] = b.className, t[18] = x) : x = t[18];
  let A;
  return t[19] !== x || t[20] !== u.className || t[21] !== g || t[22] !== v ? (A = Oiu("div", {
    className: h,
    children: [g, v, x]
  }), t[19] = x, t[20] = u.className, t[21] = g, t[22] = v, t[23] = A) : A = t[23], A;
}
var bOs,
  Biu,
  Uiu,
  Uxn = W({
    "ToolApprovalReasonStack.js"() {
      "use strict";

      I(), Ac(), A3i(), qYf(), X8t(), bOs = " \u2022 ", Biu = "Not in allowlist:", Uiu = "Not in team allowlist:";
    }
  });
function R3i(e) {
  return Math.min(Math.max(0, e), Wiu);
}
function $iu(e) {
  const t = e.lines[e.row];
  if (t) return t;
  const n = [];
  return e.lines[e.row] = n, n;
}
function Hiu(e, t) {
  e.cursor = R3i(e.cursor);
  const n = $iu(e);
  for (; n.length < e.cursor;) n.push(" ");
  n[e.cursor] = t, e.cursor = R3i(e.cursor + 1);
}
function YYf(e, t) {
  const n = $iu(e);
  switch (t) {
    case 1:
      for (let i = 0; i <= e.cursor && i < n.length; i++) n[i] = " ";
      return;
    case 2:
      n.length = 0, e.cursor = 0;
      return;
    default:
      n.length = Math.min(n.length, e.cursor);
  }
}
function M3i(e, t) {
  const n = e.split(";")[0] ?? "",
    i = Number.parseInt(n.replace(/^\?/, ""), 10);
  return Number.isFinite(i) ? i : t;
}
function XYf(e, t, n) {
  switch (n) {
    case "K":
      YYf(e, M3i(t, 0));
      return;
    case "G":
      e.cursor = R3i(M3i(t, 1) - 1);
      return;
    case "C":
      e.cursor = R3i(e.cursor + Math.max(1, M3i(t, 1)));
      return;
    case "D":
      e.cursor = Math.max(0, e.cursor - Math.max(1, M3i(t, 1)));
      return;
  }
}
function ZYf(e, t, n) {
  for (let i = t + 2; i < e.length; i++) {
    const r = e.charCodeAt(i);
    if (r >= 64 && r <= 126) return XYf(n, e.slice(t + 2, i), e.charAt(i)), i;
  }
  return e.length - 1;
}
function QYf(e, t) {
  for (let n = t + 2; n < e.length; n++) {
    if (e.charCodeAt(n) === 7) return n;
    if (e.charCodeAt(n) === 27 && e[n + 1] === "\\") return n + 1;
  }
  return e.length - 1;
}
function JYf(e, t, n) {
  const i = e[t + 1];
  return i === "[" ? ZYf(e, t, n) : i === "]" ? QYf(e, t) : Math.min(i === "(" || i === ")" ? t + 2 : t + 1, e.length - 1);
}
function eXf(e) {
  const t = {
    lines: [[]],
    row: 0,
    cursor: 0
  };
  for (let n = 0; n < e.length; n++) {
    const i = e.charAt(n);
    switch (i) {
      case "\r":
        t.cursor = 0;
        break;
      case `
`:
        t.row = t.lines.length, t.lines.push([]), t.cursor = 0;
        break;
      case "\b":
        t.cursor = Math.max(0, t.cursor - 1);
        break;
      case "\x1B":
        n = JYf(e, n, t);
        break;
      case "	":
        Hiu(t, i);
        break;
      default:
        i >= " " && Hiu(t, i);
    }
  }
  return t.lines.map(n => n.join("")).join(`
`);
}
var Wiu,
  tXf = W({
    "terminal-output-display.js"() {
      "use strict";

      I(), Wiu = 1e4;
    }
  });