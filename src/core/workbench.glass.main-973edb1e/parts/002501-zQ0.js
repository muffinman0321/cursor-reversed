function zQ0(t, e, n) {
  const i = [],
    r = [],
    s = [],
    o = [];
  function a(l, c) {
    if (l.includes("-")) {
      const u = l.split("-");
      let d = u.length > 1;
      for (let h = 0; h < u.length; h++) {
        const p = u[h];
        if (!d) break;
        (p.length === 0 || !LXg(p) || !$Es(p)) && (d = !1);
      }
      if (d) {
        let h = 0;
        for (let p = 0; p < u.length; p++) {
          const f = u[p],
            g = p < u.length - 1 ? `${f}-` : f;
          i.push(g), r.push(!0), s.push("text"), o.push(c + h), h += g.length;
        }
        return;
      }
    }
    i.push(l), r.push(!0), s.push("text"), o.push(c);
  }
  for (let l = 0; l < t.len; l++) {
    const c = t.texts[l],
      u = t.kinds[l];
    if (u === "text" && $Es(c) && LXg(c)) {
      const d = [c];
      let h = l + 1;
      for (; h < t.len && t.kinds[h] === "text" && $Es(t.texts[h]) && Tut(e, t.starts[h], n) !== !1;) d.push(t.texts[h]), h++;
      a(lRt(d), t.starts[l]), l = h - 1;
      continue;
    }
    i.push(c), r.push(t.isWordLike[l]), s.push(u), o.push(t.starts[l]);
  }
  return {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function VQ0(t, e, n) {
  const i = [],
    r = [],
    s = [],
    o = [];
  let a = 0;
  for (; a < t.len;) {
    const l = t.texts[a],
      c = t.kinds[a],
      u = t.isWordLike[a];
    if (c === "text") {
      const d = [l];
      let h = a + 1,
        p = u;
      for (; h < t.len && t.kinds[h] === "text" && (Tut(e, t.starts[h], n) ?? qQ0(t.texts[h - 1], t.isWordLike[h - 1], t.texts[h], t.isWordLike[h], n));) {
        const f = t.texts[h];
        d.push(f), p = p || t.isWordLike[h], h++;
      }
      if (h > a + 1) {
        i.push(lRt(d)), r.push(p), s.push("text"), o.push(t.starts[a]), a = h;
        continue;
      }
    }
    i.push(l), r.push(u), s.push(c), o.push(t.starts[a]), a++;
  }
  return {
    len: i.length,
    texts: i,
    isWordLike: r,
    kinds: s,
    starts: o
  };
}
function KQ0(t) {
  const e = [],
    n = [],
    i = [],
    r = [];
  let s = 0;
  for (; s < t.len;) {
    const o = [t.texts[s]];
    let a = t.isWordLike[s],
      l = t.kinds[s],
      c = t.starts[s];
    if (l === "glue") {
      const u = [o[0]],
        d = c;
      for (s++; s < t.len && t.kinds[s] === "glue";) u.push(t.texts[s]), s++;
      const h = lRt(u);
      if (s < t.len && t.kinds[s] === "text") o[0] = h, o.push(t.texts[s]), a = t.isWordLike[s], l = "text", c = d, s++;else {
        e.push(h), n.push(!1), i.push("glue"), r.push(d);
        continue;
      }
    } else s++;
    if (l === "text") for (; s < t.len && t.kinds[s] === "glue";) {
      const u = [];
      for (; s < t.len && t.kinds[s] === "glue";) u.push(t.texts[s]), s++;
      const d = lRt(u);
      if (s < t.len && t.kinds[s] === "text") {
        o.push(d, t.texts[s]), a = a || t.isWordLike[s], s++;
        continue;
      }
      o.push(d);
    }
    e.push(lRt(o)), n.push(a), i.push(l), r.push(c);
  }
  return {
    len: e.length,
    texts: e,
    isWordLike: n,
    kinds: i,
    starts: r
  };
}
function YQ0(t) {
  const {
    texts: e,
    kinds: n,
    starts: i
  } = t;
  for (let r = 0; r < e.length - 1; r++) {
    if (n[r] !== "text" || n[r + 1] !== "text" || !VTe(e[r]) || !VTe(e[r + 1])) continue;
    const s = LQ0(e[r]);
    s !== null && (e[r] = s.head, e[r + 1] = s.tail + e[r + 1], i[r + 1] = i[r] + s.head.length);
  }
}
function XQ0(t, e, n) {
  const i = CQ0();
  let r = 0;
  const s = [],
    o = [],
    a = [],
    l = [];
  let c = !1,
    u = 0,
    d = 0,
    h = !1,
    p = "text",
    f = null,
    g = !1,
    _ = !1,
    b = !1,
    y = !1,
    S = !1;
  for (const P of i.segment(t)) for (const M of jQ0(P.segment, P.isWordLike ?? !1, P.index, n)) {
    const N = M.kind === "text",
      O = OQ0(M.text, M.isWordLike, M.kind),
      U = VTe(M.text),
      j = IXg(M.text),
      $ = L6i(M.text),
      H = kjl(M.text),
      W = FQ0(M.text),
      z = M.start + M.text.length,
      K = Tut(t, M.start, e) ?? (g || U ? null : jEs(t, M.text, e, M.start));
    let G = !1;
    if (e.carryCJKAfterClosingQuote && N && c && p === "text" && U && g && b) G = !0;else if (N && c && p === "text" && AQ0(M.text) && g) G = !0;else if (N && c && p === "text" && y) G = !0;else if (N && c && p === "text" && M.isWordLike && j && S) G = !0;else if (O !== null && c && p === "text" && f === O && K !== !1) {
      d = z;
      continue;
    } else N && !M.isWordLike && c && p === "text" && !g && (xQ0(M.text) || M.text === "-" && h) && (G = !0);
    N && c && p === "text" && K !== null && (G = K), G ? (d = z, h = h || M.isWordLike, f = null, g = g || U, _ = _ || j, b = H, y = W, S = AXg(_, $)) : (c && (s[r] = t.slice(u, d), o[r] = h, a[r] = p, l[r] = u, r++), c = !0, u = M.start, d = z, h = M.isWordLike, p = M.kind, f = O, g = U, _ = j, b = H, y = W, S = AXg(j, $));
  }
  c && (s[r] = t.slice(u, d), o[r] = h, a[r] = p, l[r] = u, r++);
  for (let P = 1; P < r; P++) a[P] === "text" && !o[P] && yjl(s[P]) && a[P - 1] === "text" && !VTe(s[P - 1]) && (Tut(t, l[P], e) ?? jEs(t, s[P], e, l[P])) !== !1 && (s[P - 1] += s[P], o[P - 1] = o[P - 1] || o[P], s[P] = "");
  let k = -1,
    w = null;
  for (let P = r - 1; P >= 0; P--) {
    const M = s[P];
    if (M.length === 0) continue;
    const N = w?.at(-1) ?? (k >= 0 ? s[k] : null);
    if (a[P] === "text" && !o[P] && N !== null && a[k] === "text" && ((Tut(t, l[P] + M.length, e) ?? (RQ0(M) && jEs(M, N, e) !== !1)) || M === "-" && NQ0(N))) {
      w === null && (w = []), w.push(M), l[k] = l[P], s[P] = "";
      continue;
    }
    w !== null && (s[k] = RXg(w, s[k]), w = null), k = P;
  }
  w !== null && (s[k] = RXg(w, s[k]));
  let T = 0;
  for (let P = 0; P < r; P++) {
    const M = s[P];
    M.length !== 0 && (T !== P && (s[T] = M, o[T] = o[P], a[T] = a[P], l[T] = l[P]), T++);
  }
  s.length = T, o.length = T, a.length = T, l.length = T;
  const I = KQ0({
      len: T,
      texts: s,
      isWordLike: o,
      kinds: a,
      starts: l
    }),
    A = VQ0(zQ0(HQ0(I, t, e), t, e), t, e);
  YQ0(A);
  for (let P = 0; P < A.len - 1; P++) {
    const M = BQ0(A.texts[P]);
    M !== null && (A.kinds[P] !== "space" && A.kinds[P] !== "preserved-space" || A.kinds[P + 1] !== "text" || !IXg(A.texts[P + 1]) || (A.texts[P] = M.space, A.isWordLike[P] = !1, A.kinds[P] = A.kinds[P] === "preserved-space" ? "preserved-space" : "space", A.texts[P + 1] = M.marks + A.texts[P + 1], A.starts[P + 1] = A.starts[P] + M.space.length));
  }
  return A;
}
function QQ0(t, e, n) {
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
      a >= 0 && (!xXg(e.texts[h - 1], n.breakKeepAllAfterPunctuation) || Tut(t, e.starts[h], n) === !1) && d(h), a < 0 && (a = h), l = l || VTe(p);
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
function OXg(t, e) {
  const n = t.charCodeAt(e + 1);
  if (n < 128) {
    if (n < 48 || n > 57) return !1;
  } else {
    const i = t.codePointAt(e + 1);
    if (i === void 0 || !OLn.test(String.fromCodePoint(i))) return !1;
  }
  for (let i = e; i > 0;) {
    const r = LLn(t, i),
      s = t.slice(r, i);
    if (!SKe.test(s)) return VTe(s) || !/[\p{L}\p{N}]/u.test(s);
    i = r;
  }
  return !0;
}
function ZQ0(t, e) {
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
    i = f, r = f + p.length, s = g, l = p === "-", o = kjl(p), a = O6i.has(p);
  }
  function h(p, f) {
    r += p.length, s = s || f, l = l || p === "-";
    const g = kjl(p);
    p.length === 1 && cRt.has(p) ? o = o || g : o = g, a = !1;
  }
  for (const p of NLn().segment(t)) {
    const f = p.segment,
      g = VTe(f);
    if (r === i) {
      d(f, p.index, g);
      continue;
    }
    const _ = f === "-" && s;
    if (_ && OXg(t, p.index) && (c = !0), a || GEs.has(f) || cRt.has(f) || _ || c && !g || e.carryCJKAfterClosingQuote && g && o) {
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
function JQ0(t, e, n) {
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
    r >= 0 && (!xXg(e[l - 1].text, n.breakKeepAllAfterPunctuation) || Tut(t, c.start, n) === !1) && a(l), r < 0 && (r = l), s = s || VTe(c.text);
  }
  return a(e.length), i;
}
function eZ0(t, e, n) {
  const i = ZQ0(t, e);
  return n === "keep-all" ? JQ0(t, i, e) : i;
}
function tZ0(t) {
  return t === "-" || t === "\u058A" || t === "\u2010" || t === "\u2012" || t === "\u2013" || t === "\u2014";
}
function nZ0(t) {
  if (t.length === 0 || /\p{Cf}/u.test(t)) return !1;
  for (const {
    segment: e
  } of NLn().segment(t)) {
    const n = String.fromCodePoint(e.codePointAt(0));
    if (!/[\p{P}\p{S}]/u.test(n) || Cjl.test(n) || e.includes("\uFE0F") || /\p{Emoji_Modifier}/u.test(n)) return !1;
  }
  return !0;
}
function iZ0(t) {
  if (!/[-\u058A\u2010\u2012\u2013\u2014]/u.test(t)) return null;
  const e = [];
  let n = 0;
  for (const i of NLn().segment(t)) {
    n++;
    const r = i.segment === "-" && OXg(t, i.index);
    tZ0(i.segment) && !r && e.push(n);
  }
  return e.length === 0 ? null : e;
}
function rZ0(t, e, n = "normal", i = "normal") {
  const r = n === "pre-wrap" ? wQ0(t) : kQ0(t);
  if (r.length === 0) return {
    normalized: r,
    len: 0,
    texts: [],
    isWordLike: [],
    kinds: [],
    starts: []
  };
  const s = XQ0(r, e, n),
    o = i === "keep-all" ? QQ0(r, s, e) : s;
  return {
    normalized: r,
    ...o
  };
}
var FXg,
  BXg,
  HEs,
  WEs,
  sZ0,
  UXg,
  SKe,
  OLn,
  jXg,
  $Xg,
  HXg,
  GEs,
  O6i,
  qEs,
  cRt,
  WXg,
  GXg,
  qXg,
  zXg,
  VXg,
  KXg,
  YXg,
  XXg,
  Cjl,
  QXg,
  zEs,
  ZXg = L({
    "analysis.js"() {
      E(), FXg = /[ \t\n\r\f]+/g, BXg = /[\t\n\r\f]| {2,}|^ | $/, HEs = null, WEs = null, UXg = /\p{Script=Arabic}/u, SKe = /\p{M}/u, OLn = /\p{Nd}/u, jXg = /[\u3000-\u30FF\u3130-\u318F\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF\uFF00-\uFFEF\u{20000}-\u{2A6DF}\u{2A700}-\u{2EE5D}\u{2F800}-\u{2FA1F}\u{30000}-\u{33479}]/u, $Xg = new Set(["\xA0", "\u202F", "\u2060", "\uFEFF"]), HXg = new Set(["-", "\u2010", "\u2013", "\u2014"]), GEs = new Set(["\uFF0C", "\uFF0E", "\uFF01", "\uFF1A", "\uFF1B", "\uFF1F", "\u3001", "\u3002", "\u30FB", "\uFF09", "\u3015", "\u3009", "\u300B", "\u300D", "\u300F", "\u3011", "\u3017", "\u3019", "\u301B", "\u30FC", "\u3005", "\u303B", "\u309D", "\u309E", "\u30FD", "\u30FE"]), O6i = new Set(['"', "(", "[", "{", "\xA1", "\xBF", "\u201C", "\u2018", "\u201A", "\u201E", "\xAB", "\u2039", "\u2E18", "\uFF08", "\u3014", "\u3008", "\u300A", "\u300C", "\u300E", "\u3010", "\u3016", "\u3018", "\u301A"]), qEs = new Set(["'", "\u2019"]), cRt = new Set([".", ",", "!", "?", ":", ";", "\u060C", "\u061B", "\u061F", "\u0964", "\u0965", "\u104A", "\u104B", "\u104C", "\u104D", "\u104F", ")", "]", "}", "%", '"', "\u201D", "\u2019", "\xBB", "\u203A", "\u2026"]), WXg = new Set([":", ".", "\u060C", "\u061B"]), GXg = new Set(["\u104F"]), qXg = new Set(["\u201D", "\u2019", "\xBB", "\u203A", "\u300D", "\u300F", "\u3011", "\u300B", "\u3009", "\u3015", "\uFF09"]), zXg = [36, 37, 43, 43, 92, 92, 162, 165, 176, 177, 1423, 1423, 1545, 1547, 1642, 1642, 2046, 2047, 2546, 2547, 2553, 2555, 2801, 2801, 3065, 3065, 3449, 3449, 3647, 3647, 6107, 6107, 8240, 8247, 8279, 8279, 8352, 8399, 8451, 8451, 8457, 8457, 8470, 8470, 8722, 8723, 43064, 43064, 65020, 65020, 65129, 65130, 65284, 65285, 65504, 65505, 65509, 65510, 73693, 73696, 123647, 123647, 126124, 126124, 126128, 126128], VXg = /[\x20\t\n\xA0\xAD\u200B\u202F\u2060\uFEFF]/, KXg = /^[A-Za-z][A-Za-z0-9+.-]*:$/, YXg = new Set([":", "-", "/", "\xD7", ",", ".", "+", "\u2013", "\u2014"]), XXg = /[\p{P}\p{S}\p{Co}]/u, Cjl = /\p{Emoji_Presentation}/u, QXg = new Set(["?", "\u058A", "-", "\u2010", "\u2012", "\u2013", "\u2014", "\u2026", "\u203C", "\u203D", "\u2049"]), zEs = /[A-Za-z#&*<=>@^_`~]/;
    }
  });
function Tjl() {
  if (qZt !== null) return qZt;
  if (typeof OffscreenCanvas < "u") return qZt = new OffscreenCanvas(1, 1).getContext("2d"), qZt;
  if (typeof document < "u") return qZt = document.createElement("canvas").getContext("2d"), qZt;
  throw new Error("Text measurement requires OffscreenCanvas or a DOM canvas context.");
}
function oZ0(t) {
  let e = Ejl.get(t);
  return e || (e = new Map(), Ejl.set(t, e)), e;
}
function uRt(t, e) {
  let n = e.get(t);
  return n === void 0 && (n = {
    width: Tjl().measureText(t).width
  }, e.set(t, n)), n;
}
function VEs() {
  if (zZt !== null) return zZt;
  if (typeof navigator > "u") return zZt = {
    geckoAsciiLineBreaks: !1,
    lineFitEpsilon: .005,
    carryCJKAfterClosingQuote: !1,
    breakKeepAllAfterPunctuation: !0,
    preferPrefixWidthsForBreakableRuns: !1
  }, zZt;
  const t = navigator.userAgent,
    n = navigator.vendor === "Apple Computer, Inc." && t.includes("Safari/") && !t.includes("Chrome/") && !t.includes("Chromium/") && !t.includes("CriOS/") && !t.includes("FxiOS/") && !t.includes("EdgiOS/"),
    i = t.includes("Chrome/") || t.includes("Chromium/") || t.includes("CriOS/") || t.includes("Edg/");
  return zZt = {
    geckoAsciiLineBreaks: t.includes("Firefox/") && !t.includes("FxiOS/"),
    lineFitEpsilon: n ? 1 / 64 : .005,
    carryCJKAfterClosingQuote: i,
    breakKeepAllAfterPunctuation: !n,
    preferPrefixWidthsForBreakableRuns: n
  }, zZt;
}
function aZ0(t) {
  const e = t.match(/(?:^|\D)(\d+(?:\.\d+)?)\s*px/);
  return e ? parseFloat(e[1]) : 16;
}
function lZ0(t) {
  return eQg.test(t) || t.includes("\uFE0F");
}
function cZ0(t) {
  return tQg.test(t);
}
function uZ0(t) {
  let e = Ijl.get(t);
  if (e !== void 0) return e;
  const n = aZ0(t),
    i = Tjl();
  i.font = t;
  const r = i.measureText("\u{1F600}").width;
  if (e = 0, r > n + .5 && typeof document < "u" && document.body !== null) {
    const s = document.createElement("span");
    s.style.font = t, s.style.display = "inline-block", s.style.visibility = "hidden", s.style.position = "absolute", s.textContent = "\u{1F600}", document.body.appendChild(s);
    const o = s.getBoundingClientRect().width;
    document.body.removeChild(s), r - o > .5 && (e = r - o);
  }
  return Ijl.set(t, e), e;
}
function dZ0(t) {
  let e = 0;
  const n = NLn();
  for (const i of n.segment(t)) lZ0(i.segment) && e++;
  return e;
}
function hZ0(t, e) {
  return e.emojiCount === void 0 && (e.emojiCount = dZ0(t)), e.emojiCount;
}
function GZt(t, e, n) {
  return n === 0 ? e.width : e.width - hZ0(t, e) * n;
}
function pZ0(t, e, n, i, r) {
  if (e.breakableFitAdvances !== void 0 && e.breakableFitMode === r) return e.breakableFitAdvances;
  e.breakableFitMode = r;
  const s = NLn(),
    o = [];
  for (const u of s.segment(t)) o.push(u.segment);
  if (o.length <= 1) return e.breakableFitAdvances = null, e.breakableFitAdvances;
  if (r === "sum-graphemes") {
    const u = [];
    for (const d of o) {
      const h = uRt(d, n);
      u.push(GZt(d, h, i));
    }
    return e.breakableFitAdvances = u, e.breakableFitAdvances;
  }
  if (r === "pair-context" || o.length > JXg) {
    const u = [];
    let d = null,
      h = 0;
    for (const p of o) {
      const f = uRt(p, n),
        g = GZt(p, f, i);
      if (d === null) u.push(g);else {
        const _ = d + p,
          b = uRt(_, n);
        u.push(GZt(_, b, i) - h);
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
    const d = uRt(l, n),
      h = GZt(l, d, i);
    a.push(h - c), c = h;
  }
  return e.breakableFitAdvances = a, e.breakableFitAdvances;
}
function mZ0(t, e) {
  const n = Tjl();
  n.font = t;
  const i = oZ0(t),
    r = e ? uZ0(t) : 0;
  return {
    cache: i,
    emojiCorrection: r
  };
}
var qZt,
  Ejl,
  zZt,
  JXg,
  eQg,
  tQg,
  Ijl,
  nQg = L({
    "measurement.js"() {
      E(), ZXg(), qZt = null, Ejl = new Map(), zZt = null, JXg = 96, eQg = /\p{Emoji_Presentation}/u, tQg = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u20E3]/u, Ijl = new Map();
    }
  });
function fZ0(t, e, n) {
  return n === 0 && e > 0 && e < t.length && t[e - 1] === "soft-hyphen";
}
function gZ0(t) {
  return t === "space" || t === "zero-width-break" || t === "soft-hyphen";
}
function iQg(t) {
  return t === "space" || t === "preserved-space" || t === "tab" || t === "zero-width-break" || t === "soft-hyphen";
}
function rQg(t, e, n = t.widths.length) {
  for (; e < n;) {
    const i = t.kinds[e];
    if (!gZ0(i)) break;
    e++;
  }
  return e;
}
function vZ0(t, e) {
  if (e <= 0) return 0;
  const n = t % e;
  return Math.abs(n) <= 1e-6 ? e : e - n;
}
function _Z0(t, e, n) {
  return t.letterSpacing !== 0 && e && t.spacingGraphemeCounts[n] > 0 ? t.letterSpacing : 0;
}
function xjl(t, e) {
  return e === 0 ? 0 : t + e;
}
function bZ0(t, e) {
  return t.letterSpacing !== 0 && t.spacingGraphemeCounts[e] > 0 ? t.letterSpacing : 0;
}
function yZ0(t, e, n, i, r) {
  const s = e === "tab" ? r + bZ0(t, n) : t.lineEndFitAdvances[n];
  return xjl(i, s);
}
function sQg(t, e, n, i) {
  const r = e === "tab" ? 0 : t.lineEndFitAdvances[n];
  return xjl(i, r);
}
function oQg(t, e, n, i, r) {
  const s = e === "tab" ? r : t.lineEndPaintAdvances[n];
  return xjl(i, s);
}
function SZ0(t, e, n) {
  return t.letterSpacing !== 0 && e ? n + t.letterSpacing : n;
}
function kZ0(t, e) {
  return t.letterSpacing === 0 ? e : e + t.letterSpacing;
}
function Ajl(t, e, n) {
  let i = e;
  if (i >= t.length || t[i] >= n) return i;
  let r = t.length;
  for (i++; i < r;) {
    const s = Math.floor((i + r) / 2);
    t[s] < n ? i = s + 1 : r = s;
  }
  return i;
}
function wZ0(t, e, n, i, r) {
  if (t.letterSpacing === 0) return 0;
  if (r > 0) return t.spacingGraphemeCounts[i] > 0 ? t.letterSpacing : 0;
  if (fZ0(t.kinds, i, r)) return 0;
  for (let s = i - 1; s >= e; s--) {
    const o = t.kinds[s];
    if (!(o === "space" || o === "zero-width-break" || o === "hard-break" || o === "soft-hyphen")) return s === e && n > 0 || t.spacingGraphemeCounts[s] > 0 ? t.letterSpacing : 0;
  }
  return 0;
}
function CZ0(t, e, n, i, r, s) {
  return e + wZ0(t, n, i, r, s);
}
function TZ0(t, e) {
  let n = 0,
    i = t.chunks.length;
  for (; n < i;) {
    const r = Math.floor((n + i) / 2);
    e < t.chunks[r].consumedEndSegmentIndex ? i = r : n = r + 1;
  }
  return n < t.chunks.length ? n : -1;
}
function aQg(t, e, n) {
  let i = n.segmentIndex;
  if (n.graphemeIndex > 0) return e;
  for (let r = e; r < t.chunks.length; r++) {
    const s = t.chunks[r];
    if (s.startSegmentIndex === s.endSegmentIndex && i === s.startSegmentIndex || (i < s.startSegmentIndex && (i = s.startSegmentIndex), i = rQg(t, i, s.endSegmentIndex), i < s.endSegmentIndex)) return n.segmentIndex = i, n.graphemeIndex = 0, r;
    if (s.consumedEndSegmentIndex >= t.widths.length) return -1;
    i = s.consumedEndSegmentIndex, n.segmentIndex = i, n.graphemeIndex = 0;
  }
  return -1;
}
function EZ0(t, e) {
  if (e.segmentIndex >= t.widths.length) return -1;
  const n = TZ0(t, e.segmentIndex);
  return n < 0 ? -1 : aQg(t, n, e);
}
function IZ0(t, e, n) {
  if (n.segmentIndex >= t.widths.length) return -1;
  let i = e;
  for (; i < t.chunks.length && n.segmentIndex >= t.chunks[i].consumedEndSegmentIndex;) i++;
  return i >= t.chunks.length ? -1 : aQg(t, i, n);
}
function xZ0(t, e) {
  return RZ0(t, e);
}
function AZ0(t, e, n) {
  const {
    widths: i,
    kinds: r,
    breakableFitAdvances: s,
    breakablePreferredBreaks: o
  } = t;
  if (i.length === 0) return 0;
  const l = VEs().lineFitEpsilon,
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
    let j = U === null ? -1 : Ajl(U, 0, N + 1),
      $ = -1,
      H = 0,
      W = N;
    for (; W < O.length;) {
      const z = O[W];
      if (!h) T(M, W, z);else if (d + z > c) {
        if (U !== null && $ > N) {
          k(M, $, H), W = $, j = Ajl(U, j, W + 1), $ = -1, H = 0;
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
  for (; P < i.length && !(!h && (P = rQg(t, P), P >= i.length));) {
    const M = i[P],
      N = r[P],
      O = iQg(N);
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
function RZ0(t, e, n) {
  if (t.simpleLineWalkFastPath) return AZ0(t, e, n);
  const i = {
      segmentIndex: 0,
      graphemeIndex: 0
    },
    r = EZ0(t, i);
  return PZ0(t, i, r, e, n).lineCount;
}
function PZ0(t, e, n, i, r, s = Number.POSITIVE_INFINITY) {
  const {
      widths: o,
      kinds: a,
      breakableFitAdvances: l,
      breakablePreferredBreaks: c,
      discretionaryHyphenWidth: u
    } = t,
    h = VEs().lineFitEpsilon,
    p = i + h;
  let f, g, _, b, y, S, k, w, T, I;
  function A() {
    return I === "soft-hyphen" && k === y && S === 0 ? T : _;
  }
  function P(W = y, z = S, K = A()) {
    return b ? (e.segmentIndex = W, e.graphemeIndex = z, CZ0(t, K, f, g, W, z)) : null;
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
    const X = sQg(t, W, K, Y),
      ee = oQg(t, W, K, Y, G);
    k = K + 1, w = _ - Q + X, T = _ - Q + ee, I = W;
  }
  function j(W, z) {
    const K = l[W],
      G = c[W] ?? null;
    let Y = G === null ? -1 : Ajl(G, 0, z + 1),
      Q = -1,
      X = 0;
    for (let ee = z; ee < K.length; ee++) {
      const te = K[ee];
      if (!b) N(W, ee, te);else {
        const re = SZ0(t, !0, te),
          se = _ + re;
        if (kZ0(t, se) > p) return G !== null && Q > z ? P(W, Q, X) : P();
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
          Y = iQg(G),
          Q = K === e.segmentIndex ? e.graphemeIndex : 0,
          X = _Z0(t, b, K),
          ee = G === "tab" ? vZ0(_ + X, t.tabStopAdvance) : o[K],
          te = X + ee,
          ie = yZ0(t, G, K, X, ee);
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
          const se = _ + sQg(t, G, K, X),
            oe = _ + oQg(t, G, K, X, ee);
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
    H = z, $++, r?.(z, f, g, e.segmentIndex, e.graphemeIndex), $ < s && (n = IZ0(t, n, e));
  }
  return {
    lineCount: $,
    lastLineWidth: H
  };
}
var MZ0 = L({
  "line-break.js"() {
    E(), nQg();
  }
});
function DZ0(t) {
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
function lQg(t, e) {
  if (e === "zero-width-break" || e === "soft-hyphen" || e === "hard-break") return 0;
  if (e === "tab") return 1;
  let n = 0;
  const i = NLn();
  for (const r of i.segment(t)) n++;
  return n;
}
function NZ0(t, e, n) {
  return e > 1 ? t + (e - 1) * n : t;
}
function LZ0(t, e, n, i, r) {
  const s = VEs(),
    {
      cache: o,
      emojiCorrection: a
    } = mZ0(e, cZ0(t.normalized)),
    l = GZt("-", uRt("-", o), a) + (r === 0 ? 0 : r * 2),
    u = GZt(" ", uRt(" ", o), a) * 8,
    d = r !== 0;
  if (t.len === 0) return DZ0(n);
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
    const H = d ? lQg(N, U) : 0,
      W = NZ0(GZt(N, O, a), H, r),
      z = U === "space" || U === "preserved-space" || U === "zero-width-break" ? 0 : W,
      K = z === 0 ? 0 : z + (H > 0 ? r : 0),
      G = U === "space" || U === "zero-width-break" ? 0 : W;
    if ($ && N.length > 1) {
      let Y = "sum-graphemes";
      r !== 0 ? Y = "segment-prefixes" : $Es(N) ? Y = "pair-context" : s.preferPrefixWidthsForBreakableRuns && (Y = "segment-prefixes");
      const Q = pZ0(N, O, o, a, Y),
        X = Q === null || i === "keep-all" ? null : iZ0(N);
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
      A(O, 0, 0, 0, U, j, null, null, d ? lQg(O, U) : 0);
      continue;
    }
    if (U === "text" && VTe(O)) {
      const $ = eZ0(O, s, i);
      for (let H = 0; H < $.length; H++) {
        const W = $[H],
          z = uRt(W.text, o);
        P(W.text, z, "text", j + W.start, W.overflow === "grapheme" || t.isWordLike[N] && (i === "keep-all" || W.overflow === "word-like"));
      }
      continue;
    }
    P(O, uRt(O, o), U, j, U === "text" && (t.isWordLike[N] || nZ0(O)));
  }
  I < h.length && T.push({
    startSegmentIndex: I,
    endSegmentIndex: h.length,
    consumedEndSegmentIndex: h.length
  });
  const M = b === null ? null : yQ0(t.normalized, b);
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
function OZ0(t, e, n, i) {
  const r = i?.wordBreak ?? "normal",
    s = i?.letterSpacing ?? 0,
    o = rZ0(t, VEs(), i?.whiteSpace, r);
  return LZ0(o, e, n, r, s);
}
function cQg(t, e, n) {
  return OZ0(t, e, !1, n);
}
function wtR(t) {
  return t;
}
function uQg(t, e, n) {
  const i = xZ0(t, e);
  return {
    lineCount: i,
    height: i * n
  };
}
var dQg = L({
  "layout.js"() {
    E(), SQ0(), ZXg(), nQg(), MZ0();
  }
});
function Rjl(t, e, n) {
  const i = cQg(t, n.font, {
      whiteSpace: n.whiteSpace
    }),
    r = uQg(i, e, n.lineHeightPx);
  let s = !1;
  for (const a of t.split(/[^\S\u00A0\u202F\uFEFF]+/)) {
    for (const l of a.split(hQg)) {
      if (l.length < 30) continue;
      if (uQg(cQg(l, n.font, {
        whiteSpace: n.whiteSpace
      }), e, n.lineHeightPx).lineCount > 1) {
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
var hQg,
  FZ0 = L({
    "paragraph-height.ts"() {
      "use strict";

      E(), dQg(), hQg = /[\u1100-\u11FF\u2E80-\u303F\u3040-\u30FF\u3130-\u318F\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA4CF\uAC00-\uD7AF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFFEF]/u;
    }
  }),
  BZ0 = L({
    "streaming-budget.ts"() {
      "use strict";

      E();
    }
  }),
  UZ0 = L({
    "wrap-accuracy.ts"() {
      "use strict";

      E(), dQg();
    }
  }),
  jZ0 = L({
    "index.ts"() {
      E(), gQ0(), FZ0(), BZ0(), UZ0();
    }
  });
function $Z0(t, e) {
  EBe.set(t, e);
  for (const [n, i] of EBe) {
    if (EBe.size <= Pjl) break;
    i.size === 0 && n !== t && EBe.delete(n);
  }
  for (const n of EBe.keys()) {
    if (EBe.size <= Pjl) break;
    EBe.delete(n);
  }
}
function HZ0(t) {
  const e = EBe.get(t);
  return e !== void 0 ? (EBe.delete(t), EBe.set(t, e), e) : new fQg(t);
}
function pQg(t, e) {
  return Math.min(t, e * aXr);
}
function WZ0(t) {
  const e = t.querySelectorAll("p"),
    n = e[0];
  if (e.length !== 1 || n === void 0) return !1;
  const i = Array.from(n.childNodes);
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    if (s.nodeType !== Node.TEXT_NODE) {
      if (!Vc(s)) return !1;
      if (!(s.tagName === "BR" && r === i.length - 1) && !(s.tagName === "SPAN" && s.hasAttribute("data-lexical-text") && Array.from(s.childNodes).every(o => o.nodeType === Node.TEXT_NODE))) return !1;
    }
  }
  return !0;
}
function GZ0(t) {
  const e = t.querySelector(".stop-button, .restore-button");
  if (!Vc(e)) return !1;
  const n = e.getBoundingClientRect();
  return n.width > 0 && n.height > 0;
}
function qZ0(t, e, n) {
  if (!WZ0(e)) return;
  const i = t.closest(".virtualized-composer-messages-row");
  if (!Vc(i)) return;
  const r = e.textContent ?? "";
  if (r.trim().length === 0) return;
  const s = n.getComputedStyle(t),
    o = t.clientWidth - Number.parseFloat(s.paddingLeft) - Number.parseFloat(s.paddingRight);
  if (!(o <= Mjl)) return {
    rowEl: i,
    contentEl: t,
    readonlyEl: e,
    text: r,
    fullWidthPx: o,
    narrowWidthPx: o - Mjl,
    hasColumn: GZ0(t)
  };
}
function zZ0(t) {
  return (Vq0(t.rowEl) ?? C8l(t.rowEl)).getBoundingClientRect().height;
}
function VZ0(t, e, n) {
  for (const a of [t.lineHeight, e.lineHeight]) if (a !== "normal") {
    const l = Number.parseFloat(a);
    if (l > 0) return l;
  }
  const i = n.ownerDocument,
    s = i.createTreeWalker(n, NodeFilter.SHOW_TEXT).nextNode();
  if (s?.textContent && s.textContent.length > 0) {
    const a = i.createRange();
    a.setStart(s, 0), a.setEnd(s, 1);
    const l = a.getBoundingClientRect().height;
    if (l > 0) return l;
  }
  const o = Number.parseFloat(e.fontSize);
  return o > 0 ? o * 1.2 : 22;
}
function KZ0(t, e) {
  const n = e.getComputedStyle(t.contentEl),
    i = e.getComputedStyle(t.readonlyEl),
    s = {
      font: `${i.fontWeight !== "normal" ? `${i.fontWeight} ` : ""}${i.fontSize} ${i.fontFamily}`,
      lineHeightPx: VZ0(n, i, t.readonlyEl),
      whiteSpace: "pre-wrap"
    };
  let o;
  try {
    o = Rjl(t.text, t.hasColumn ? t.narrowWidthPx : t.fullWidthPx, s);
  } catch {
    return;
  }
  if (o.hasOverflowRun) return;
  const a = pQg(o.heightPx, s.lineHeightPx);
  if (!(t.hasColumn && a < Djl)) return {
    style: s,
    bodyPx: a
  };
}