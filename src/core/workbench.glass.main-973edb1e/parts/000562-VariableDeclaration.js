var MSn,
  P5r,
  D4h,
  N4h,
  Hga,
  M5r,
  Wga,
  Gga,
  L4h,
  O4h,
  qga,
  rC,
  zga = L({
    "command-score.js"() {
      "use strict";

      E(), MSn = 1, P5r = 2, D4h = 4, N4h = 1, Hga = 2, M5r = 4, Wga = 8, Gga = 16, L4h = class {
        constructor(t) {
          this.limit = t, this.entries = new Map();
        }
        get size() {
          return this.entries.size;
        }
        normalize(t) {
          const e = this.entries.get(t);
          if (e !== void 0) return e;
          const n = S91(t);
          return this.entries.size >= this.limit && this.entries.clear(), this.entries.set(t, n), n;
        }
      }, O4h = new L4h(2e4), qga = /\s/, rC = class z1 {
        constructor(e) {
          this.docsByValue = new Map(), this.vocabulary = new Map(), this.matchesByToken = new Map(), this.lastQueryMatches = [], this.stats = this._index(e.map(n => this._processDocument(n, "intern")));
        }
        static async createInSlices(e, n) {
          const i = new z1([]),
            r = [];
          for (const s of e) await n(), r.push(i._processDocument(s, "intern"));
          return i.stats = i._index(r), i;
        }
        static scoreSingle(e, n, i) {
          return z1._basicCommandScore(e, n, i);
        }
        hasValue(e) {
          return this.docsByValue.has(e);
        }
        score(e, n, i) {
          const r = z1._preprocessQuery(n);
          if (r.tokens.length === 0) return 1;
          const o = this.docsByValue.get(e) ?? this._processDocument({
            value: e,
            keywords: i
          }, "lookup");
          return this._scoreDocument(o, r, this.stats);
        }
        static _preprocessQuery(e) {
          if (e !== z1._lastQuerySearch) {
            const n = z1._normalizeText(e),
              i = z1._tokenize(n);
            z1._lastQuerySearch = e, z1._lastQuery = {
              normalized: n,
              tokens: i,
              distinctTokens: z1._distinctTokens(i)
            };
          }
          return z1._lastQuery;
        }
        _processDocument(e, n) {
          const i = e.keywords?.[0] ?? "",
            r = e.keywords && e.keywords.length > 1 ? e.keywords.slice(1) : [],
            s = z1._normalizeText(e.value),
            o = z1._normalizeText(i),
            a = r.map(S => z1._normalizeText(S)).filter(Boolean),
            l = z1._tokenize(s),
            c = z1._tokenize(o),
            u = a.flatMap(S => z1._tokenize(S)),
            d = new Map();
          this._addFieldTokens(d, l, D4h), this._addFieldTokens(d, c, MSn), this._addFieldTokens(d, u, P5r);
          const h = [...d.keys()],
            p = new Int32Array(h.length),
            f = new Uint8Array(h.length),
            g = new Float64Array(h.length),
            _ = new Float64Array(h.length);
          let b = 0;
          for (const [S, {
            tf: k,
            fields: w
          }] of d) p[b] = n === "intern" ? this._internToken(S) : this.vocabulary.get(S) ?? -1, f[b] = w, g[b] = w & MSn ? z1.TITLE_FUZZY_WEIGHT : w & P5r ? z1.KEYWORD_FUZZY_WEIGHT : z1.VALUE_FUZZY_WEIGHT, _[b] = k, b++;
          const y = l.length * z1.VALUE_WEIGHT + c.length * z1.TITLE_WEIGHT + u.length * z1.KEYWORD_WEIGHT;
          return {
            id: e.id ?? e.value,
            value: e.value,
            valueNormalized: s,
            titleNormalized: o,
            tokens: h,
            tokenIds: p,
            tokenFields: f,
            tokenFuzzyWeights: g,
            tokenTf: _,
            docLength: Math.max(1, y),
            acronym: c.map(S => S[0]).join(""),
            joinedTitle: c.join("")
          };
        }
        _addFieldTokens(e, n, i) {
          const r = i === MSn ? z1.TITLE_WEIGHT : i === P5r ? z1.KEYWORD_WEIGHT : z1.VALUE_WEIGHT;
          for (const s of n) {
            const o = e.get(s);
            o ? (o.tf += r, o.fields |= i) : e.set(s, {
              tf: r,
              fields: i
            });
          }
        }
        _internToken(e) {
          const n = this.vocabulary.get(e);
          if (n !== void 0) return n;
          const i = this.vocabulary.size;
          return this.vocabulary.set(e, i), i;
        }
        _index(e) {
          for (const n of e) this.docsByValue.set(n.id, n);
          return this._computeCorpusStats(e);
        }
        _computeCorpusStats(e) {
          const n = new Map();
          let i = 0;
          for (const s of e) {
            i += s.docLength;
            for (const o of s.tokens) n.set(o, (n.get(o) ?? 0) + 1);
          }
          const r = Math.max(1, e.length);
          return {
            docCount: r,
            avgDocLength: Math.max(1, i / r),
            docFreq: n
          };
        }
        _scoreDocument(e, n, i) {
          const r = this._queryMatches(n);
          let s = 0,
            o = 0,
            a = 0,
            l = 0;
          for (let h = 0; h < n.tokens.length; h++) {
            const p = n.tokens[h],
              f = r[h],
              g = p.length <= z1.SHORT_QUERY_LENGTH;
            let _ = 0,
              b = 0,
              y = 0,
              S = 0,
              k = 0;
            for (let I = 0; I < e.tokens.length; I++) {
              const A = this._matchSlot(f, e.tokenIds[I], e.tokens[I]),
                P = f.flags[A];
              S |= P, (P & Hga) !== 0 && (_ = e.tokenTf[I], b |= e.tokenFields[I]), (P & M5r) !== 0 && (y |= e.tokenFields[I]), k = Math.max(k, f.similarity[A] * e.tokenFuzzyWeights[I]);
            }
            _ > 0 && (s += this._bm25TermScore(_, p, e, i)), (b & MSn) !== 0 ? o += .15 : (y & MSn) !== 0 ? o += .1 : b !== 0 ? o += .08 : y !== 0 && (o += .05), g && y === 0 && (S & Wga) !== 0 && (a += .2);
            const w = this._fuzzyTokenAlignmentScore(e, p, {
              bestTokenSimilarity: k,
              hasTokenPrefix: y !== 0,
              hasStrongShortEdit: (S & Gga) !== 0
            });
            l += w;
            const T = g ? z1.MIN_FUZZY_TOKEN_SCORE_SHORT : z1.MIN_FUZZY_TOKEN_SCORE;
            if (_ <= 0 && w < T) return 0;
          }
          n.normalized && this._hasWholeTokenPhrase(e.titleNormalized, n.normalized) ? o += .12 : n.normalized && this._hasWholeTokenPhrase(e.valueNormalized, n.normalized) && (o += .08);
          const c = this._clamp01(this._normalizeLexical(s) + o - a),
            u = this._clamp01(l / Math.max(1, n.tokens.length));
          if (c <= 0 && u < z1.MIN_FUZZY_ONLY_SCORE) return 0;
          const d = this._clamp01(c * z1.LEXICAL_WEIGHT + u * z1.FUZZY_WEIGHT);
          return d >= z1.MIN_VISIBLE_SCORE ? d : 0;
        }
        _queryMatches(e) {
          if (e === this.lastMatchedQuery) return this.lastQueryMatches;
          this.matchesByToken.size + e.distinctTokens.length > z1.MAX_MATCH_TABLES && this.matchesByToken.clear();
          const n = e.tokens.map(i => this._tokenMatches(i));
          return this.lastMatchedQuery = e, this.lastQueryMatches = n, n;
        }
        _tokenMatches(e) {
          const n = this.matchesByToken.get(e);
          if (n) return n;
          const i = this.matchesByToken.size < z1.MAX_MATCH_TABLES,
            r = (i ? this.vocabulary.size : 0) + 1,
            s = {
              token: e,
              flags: new Uint8Array(r),
              similarity: new Float64Array(r)
            };
          return i && this.matchesByToken.set(e, s), s;
        }
        _matchSlot(e, n, i) {
          const r = e.flags.length - 1,
            s = n >= 0 && n < r ? n : r;
          return (s === r || e.flags[s] === 0) && this._computeMatch(e, s, i), s;
        }
        _computeMatch(e, n, i) {
          const r = e.token,
            s = r.length <= z1.SHORT_QUERY_LENGTH;
          let o = N4h,
            a;
          if (i === r) o |= Hga | M5r, a = 1;else if (i.startsWith(r)) o |= M5r, a = .92;else {
            const l = this._damerauSimilarity(r, i),
              c = this._sequenceSimilarity(r, i);
            a = Math.max(l * .95, c * .88), s && l >= .72 && (o |= Gga);
            const u = s ? i.indexOf(r) : -1;
            u > 0 && (a *= .25, u + r.length < i.length && (o |= Wga));
          }
          e.flags[n] = o, e.similarity[n] = a;
        }
        _fuzzyTokenAlignmentScore(e, n, i) {
          let r = i.bestTokenSimilarity;
          return e.joinedTitle.length > 0 && (r = Math.max(r, this._sequenceSimilarity(n, e.joinedTitle) * .84)), e.acronym.length > 0 && (r = Math.max(r, this._sequenceSimilarity(n, e.acronym) * 1.12)), n.length <= z1.SHORT_QUERY_LENGTH && r > 0 && !i.hasTokenPrefix && !e.acronym.startsWith(n) && !i.hasStrongShortEdit && (r *= .2), this._clamp01(r);
        }
        _sequenceSimilarity(e, n) {
          const i = this._subsequenceQuality(n, e);
          if (!i) return 0;
          const r = i.maxConsecutive / Math.max(1, e.length),
            s = e.length / Math.max(e.length, n.length),
            o = i.lastIndex - i.firstIndex + 1,
            a = 1 - (o - e.length) / Math.max(1, o);
          return this._clamp01(r * .5 + this._clamp01(a) * .3 + this._clamp01(s) * .2);
        }
        _subsequenceQuality(e, n) {
          let i = 0,
            r = -1,
            s = -1,
            o = 0,
            a = 0,
            l = -1;
          for (let c = 0; c < e.length && i < n.length; c++) {
            if (e[c] !== n[i]) {
              a = 0;
              continue;
            }
            r === -1 && (r = c), s = c, l + 1 === c ? a += 1 : a = 1, o = Math.max(o, a), l = c, i += 1;
          }
          return i !== n.length || r === -1 || s === -1 ? null : {
            firstIndex: r,
            lastIndex: s,
            maxConsecutive: o
          };
        }
        _damerauSimilarity(e, n) {
          const i = this._maxAllowedDistance(e.length),
            r = this._damerauLevenshtein(e, n, i + 1);
          if (r > i) return 0;
          const s = Math.max(e.length, n.length);
          return s > 0 ? 1 - r / s : 0;
        }
        _maxAllowedDistance(e) {
          return e <= 4 ? 1 : Math.max(1, Math.floor(e * .34));
        }
        _damerauLevenshtein(e, n, i) {
          if (e === n) return 0;
          if (e.length === 0) return n.length;
          if (n.length === 0) return e.length;
          if (Math.abs(e.length - n.length) >= i) return i;
          const r = n.length + 1;
          z1._damerauRows.length < r * 3 && (z1._damerauRows = new Int32Array(r * 3));
          const s = z1._damerauRows;
          let o = 0,
            a = r,
            l = r * 2;
          for (let c = 0; c < r; c++) s[a + c] = c;
          for (let c = 1; c <= e.length; c++) {
            s[l] = c;
            let u = Number.POSITIVE_INFINITY;
            for (let h = 1; h < r; h++) {
              const p = e[c - 1] === n[h - 1] ? 0 : 1;
              let f = Math.min(s[a + h] + 1, s[l + h - 1] + 1, s[a + h - 1] + p);
              c > 1 && h > 1 && e[c - 1] === n[h - 2] && e[c - 2] === n[h - 1] && (f = Math.min(f, s[o + h - 2] + p)), s[l + h] = f, u = Math.min(u, f);
            }
            if (u >= i) return i;
            const d = o;
            o = a, a = l, l = d;
          }
          return s[a + r - 1];
        }
        _bm25TermScore(e, n, i, r) {
          const s = r.docFreq.get(n) ?? 0,
            o = Math.min(3, Math.log(1 + (r.docCount - s + .5) / (s + .5))),
            a = i.docLength / r.avgDocLength,
            l = e + z1.BM25_K1 * (1 - z1.BM25_B + z1.BM25_B * a);
          return l <= 0 ? 0 : o * (e * (z1.BM25_K1 + 1) / l);
        }
        _normalizeLexical(e) {
          return e <= 0 ? 0 : e / (e + 2.4);
        }
        _hasWholeTokenPhrase(e, n) {
          if (!e || !n) return !1;
          if (e === n) return !0;
          for (let i = e.indexOf(n); i !== -1; i = e.indexOf(n, i + 1)) {
            const r = i + n.length;
            if ((i === 0 || qga.test(e[i - 1])) && (r === e.length || qga.test(e[r]))) return !0;
          }
          return !1;
        }
        _clamp01(e) {
          return Number.isNaN(e) || e <= 0 ? 0 : e >= 1 ? 1 : e;
        }
        static _normalizeText(e) {
          return O4h.normalize(e);
        }
        static _tokenize(e) {
          return e.match(/[a-z0-9]+/g) ?? [];
        }
        static _distinctTokens(e) {
          if (e.length < 2) return e;
          const n = new Set(),
            i = [];
          for (const r of e) n.has(r) || (n.add(r), i.push(r));
          return i.length === e.length ? e : i;
        }
        static _basicCommandScore(e, n, i) {
          const {
            normalized: r,
            tokens: s,
            distinctTokens: o
          } = z1._preprocessQuery(n);
          if (!r) return 1;
          const a = z1._normalizeText(e),
            l = i?.map(c => z1._normalizeText(c));
          if (s.length > 1) {
            let c = 1;
            for (const u of o) {
              const d = z1._scoreValueAndKeywords(a, l, u);
              if (d <= 0) return 0;
              c = Math.min(c, d);
            }
            return Math.max(z1._scoreValueAndKeywords(a, l, r), c);
          }
          return z1._scoreValueAndKeywords(a, l, r);
        }
        static _scoreValueAndKeywords(e, n, i) {
          let r = z1._scoreString(e, i);
          if (!n) return r;
          for (const s of n) {
            const o = z1._scoreString(s, i);
            o > r && (r = o);
          }
          return r;
        }
        static _scoreString(e, n) {
          return n.length > e.length ? 0 : e === n ? 1 : e.startsWith(n) ? .9 : e.includes(n) ? .7 : z1._fuzzyMatch(e, n) ? .5 * z1._calculateFuzzyQuality(e, n) : 0;
        }
        static _fuzzyMatch(e, n) {
          if (n.length > e.length) return !1;
          let i = 0;
          for (let r = 0; r < e.length; r++) if (e[r] === n[i] && (i += 1, i === n.length)) return !0;
          return i === n.length;
        }
        static _calculateFuzzyQuality(e, n) {
          if (n.length > e.length) return 0;
          let i = 0,
            r = 0,
            s = 0;
          for (let o = 0; o < e.length; o++) if (e[o] === n[i]) {
            if (r += 1, s = Math.max(s, r), i += 1, i === n.length) break;
          } else r = 0;
          return Math.min(1, s / Math.max(1, n.length));
        }
      }, rC.TITLE_WEIGHT = 3, rC.KEYWORD_WEIGHT = 1.4, rC.VALUE_WEIGHT = .8, rC.BM25_K1 = 1.2, rC.BM25_B = .75, rC.SHORT_QUERY_LENGTH = 3, rC.MIN_FUZZY_TOKEN_SCORE = .45, rC.MIN_FUZZY_TOKEN_SCORE_SHORT = .6, rC.MIN_FUZZY_ONLY_SCORE = .65, rC.MIN_VISIBLE_SCORE = .15, rC.LEXICAL_WEIGHT = .78, rC.FUZZY_WEIGHT = .32, rC.TITLE_FUZZY_WEIGHT = 1, rC.KEYWORD_FUZZY_WEIGHT = .82, rC.VALUE_FUZZY_WEIGHT = .74, rC.MAX_MATCH_TABLES = 16, rC._lastQuery = {
        normalized: "",
        tokens: [],
        distinctTokens: []
      }, rC._damerauRows = new Int32Array(0);
    }
  });
function k91(t, e = {}) {
  const {
    alwaysShowSeconds: n = !0,
    wholeSeconds: i = !1
  } = e;
  if (t === void 0) return;
  const r = Number(t);
  if (!Number.isFinite(r) || r < 0) return;
  const s = i ? Math.ceil(r / 1e3) : Math.round(r / 1e3);
  if (r < 1e3) return i ? `${s}s` : `${Math.round(r)}ms`;
  if (s < 60) return i || r >= 1e4 ? `${s}s` : `${(r / 1e3).toFixed(1)}s`;
  if (s < 3600) {
    const c = Math.floor(s / 60),
      u = s % 60;
    return u === 0 ? `${c}m` : `${c}m ${u}s`;
  }
  if (s < 86400) {
    const c = Math.floor(s / 3600),
      u = Math.floor(s % 3600 / 60),
      d = s % 60;
    return n ? u === 0 && d === 0 ? `${c}h` : d === 0 ? `${c}h ${u}m` : u === 0 ? `${c}h ${d}s` : `${c}h ${u}m ${d}s` : u === 0 ? `${c}h` : `${c}h ${u}m`;
  }
  const o = Math.floor(s / 86400),
    a = Math.floor(s % 86400 / 3600),
    l = Math.floor(s % 3600 / 60);
  return n ? a === 0 && l === 0 ? `${o}d` : l === 0 ? `${o}d ${a}h` : a === 0 ? `${o}d ${l}m` : `${o}d ${a}h ${l}m` : a === 0 ? `${o}d` : `${o}d ${a}h`;
}
var w91 = L({
  "format-duration.js"() {
    "use strict";

    E();
  }
});
function Vga(t) {
  return t.replace(U4h, "");
}
function F4h(t) {
  let e;
  try {
    e = decodeURIComponent(t);
  } catch {
    return;
  }
  return e.length > 0 && !e.includes("/") ? e : void 0;
}
function B4h(t) {
  return t.toLowerCase().split(".").includes("gitlab");
}
function D5r(t) {
  const e = t.toLowerCase();
  return e === "bitbucket.org" || e === "www.bitbucket.org";
}
function Kga(t) {
  const e = t.toLowerCase();
  return e === "dev.azure.com" || e === "www.dev.azure.com";
}
function C91(t) {
  const e = t.indexOf("-"),
    n = e !== -1,
    i = n ? t.slice(0, e) : [...t];
  if (i.length < 2 || i.some(s => s.length === 0)) return;
  const r = Vga(i[i.length - 1]);
  if (r) return i[i.length - 1] = r, {
    repositorySegments: i,
    hasSpecialRouteSeparator: n
  };
}
function T91(t) {
  const e = t[0],
    n = t[1];
  if (e === void 0 || n === void 0) return;
  const i = F4h(e),
    r = F4h(n);
  if (i === void 0 || r === void 0 || j4h.has(i.toLowerCase())) return;
  const s = Vga(r);
  if (s) return {
    workspace: encodeURIComponent(i),
    repo: encodeURIComponent(s),
    hasSubpath: t.length > 2
  };
}
function E91(t) {
  const e = t.findIndex(o => o.toLowerCase() === "_git");
  if (e < 1 || e > 2) return;
  const n = t[0],
    i = t[e + 1];
  if (!n || !i) return;
  const r = Vga(i);
  if (!r) return;
  const s = e === 2 ? t[1] : r;
  if (s) return {
    organization: n,
    project: s,
    repo: r,
    hasSubpath: t.length > e + 2
  };
}
var U4h,
  j4h,
  $4h = L({
    "git-provider-url.js"() {
      "use strict";

      E(), U4h = /\.git$/i, j4h = new Set(["account", "dashboard"]);
    }
  });
function I91(t) {
  let e = t.length;
  for (; e > 0 && t.charCodeAt(e - 1) === 47;) e--;
  const n = t.slice(0, e).replace(/\.git$/i, "");
  return !n || n === "/" ? "" : n.startsWith("/") ? n : `/${n}`;
}
function x91(t) {
  return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(t);
}
function A91(t) {
  let e = t.trim();
  if (e !== "") {
    e.startsWith("git@") ? e = `https://${e.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(e) && !/^https?:\/\//i.test(e) ? e = e.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(e) || (e = `https://${e}`);
    try {
      return new URL(e);
    } catch {
      return;
    }
  }
}
function R91(t) {
  if (t === void 0) return;
  if (DSn.has(t)) return DSn.get(t);
  const e = P91(t);
  return DSn.size >= G4h && DSn.clear(), DSn.set(t, e), e;
}
function P91(t) {
  const e = t ? A91(t) : void 0;
  if (e === void 0 || !x91(e.hostname)) return;
  const n = I91(e.pathname).split("/").filter(Boolean),
    i = n.length === 3 && n[0]?.toLowerCase() === "git",
    r = n.length === 2 && n[0]?.toLowerCase() !== "git";
  if (!i && !r) return;
  const s = i ? n[1] : n[0],
    o = i ? n[2] : n[1];
  if (!(!s || !o)) return Object.freeze({
    hostname: e.hostname,
    owner: s,
    name: o
  });
}
function M91(t) {
  const e = R91(t);
  return e === void 0 ? void 0 : {
    owner: e.owner,
    name: e.name
  };
}
function H4h(t) {
  return M91(t) !== void 0;
}
var W4h,
  D91,
  DSn,
  G4h,
  q4h,
  z4h,
  N91,
  L91 = L({
    "repo-url.js"() {
      "use strict";

      E(), v4h(), W4h = d91("prod").gitHost, D91 = new Map([...R5r, ["www.cursor.com", W4h]]), DSn = new Map(), G4h = 2048, q4h = "tmp-", z4h = 16, N91 = new RegExp(`^${q4h}[0-9a-f]{${z4h}}$`);
    }
  });
function O91(t) {
  return Xga.test(t) || Yga.test(t) ? !0 : !K4h.test(t);
}
function V4h(t) {
  return t.startsWith("/") || t.startsWith("\\") ? !0 : Yga.test(t);
}
function F91(t) {
  if (!t.includes("%")) return t;
  const e = t.trim();
  if (!e || !O91(e) || a91(e) !== void 0) return t;
  try {
    const n = decodeURI(e);
    return !Xga.test(e) && !V4h(e) && V4h(n) ? t : n;
  } catch {
    return t;
  }
}
var Yga,
  Xga,
  K4h,
  B91 = L({
    "markdown-file-href.js"() {
      "use strict";

      E(), l91(), Yga = /^[a-zA-Z]:[\\/]/, Xga = /^file:/i, K4h = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
    }
  });
function U91(t) {
  return new Promise(e => {
    setTimeout(e, t);
  });
}
var j91 = L({
  "promise-extras.js"() {
    "use strict";

    E();
  }
});
function Y4h(t) {
  if (t === void 0) return !1;
  const e = Number.parseInt(t, 10);
  return e > 0 && String(e) === t;
}
function X4h(t, e) {
  return Qga.test(t) && Qga.test(e);
}
function N5r({
  owner: t,
  repo: e,
  prNumber: n
}) {
  if (!(!X4h(t, e) || !Y4h(n))) return {
    provider: "github",
    owner: t,
    repo: e,
    prNumber: n,
    canonicalUrl: `https://github.com/${t.toLowerCase()}/${e.toLowerCase()}/pull/${n}`
  };
}
function $91({
  identityHost: t,
  owner: e,
  repo: n,
  prNumber: i
}) {
  return `https://${t}/codebase/${e.toLowerCase()}/${n.toLowerCase()}/pull/${i}`;
}
function Q4h({
  identityHost: t,
  owner: e,
  repo: n,
  prNumber: i
}) {
  if (!(!R5r.has(t) || !X4h(e, n) || !Y4h(i))) return {
    provider: "origin",
    owner: e,
    repo: n,
    prNumber: i,
    canonicalUrl: $91({
      identityHost: t,
      owner: e,
      repo: n,
      prNumber: i
    })
  };
}
function H91(t) {
  return u91(t);
}
function W91(t) {
  return R5r.has(t.toLowerCase());
}
function G91(t) {
  return t.length >= 4 && t[2] === "pull" ? N5r({
    owner: t[0] ?? "",
    repo: t[1] ?? "",
    prNumber: t[3] ?? ""
  }) : void 0;
}
function q91(t) {
  return t.length >= 5 && t[0] === "github" && t[1] === "pr" ? N5r({
    owner: t[2] ?? "",
    repo: t[3] ?? "",
    prNumber: t[4] ?? ""
  }) : void 0;
}
function z91({
  hostname: t,
  pathParts: e
}) {
  if (e.length >= 5 && e[0] === "github" && e[1] === "pr") return N5r({
    owner: e[2] ?? "",
    repo: e[3] ?? "",
    prNumber: e[4] ?? ""
  });
  if (e.length >= 5 && e[0] === "github" && e[3] === "pull") return N5r({
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[4] ?? ""
  });
  const n = c91(t);
  return n !== void 0 && e.length >= 4 && e[0] === "pr" ? Q4h({
    identityHost: n,
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[3] ?? ""
  }) : void 0;
}
function V91({
  hostname: t,
  pathParts: e
}) {
  return e.length === 5 && e[0] === "codebase" && e[3] === "pull" ? Q4h({
    identityHost: t,
    owner: e[1] ?? "",
    repo: e[2] ?? "",
    prNumber: e[4] ?? ""
  }) : void 0;
}
function K91(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return;
  }
  if (e.protocol !== "http:" && e.protocol !== "https:") return;
  const n = e.hostname.toLowerCase(),
    i = e.pathname.split("/").filter(Boolean);
  return Z4h.has(n) ? G91(i) : J4h.has(n) ? q91(i) : H91(n) ? z91({
    hostname: n,
    pathParts: i
  }) : W91(n) && e.protocol === "https:" && e.port === "" ? V91({
    hostname: n,
    pathParts: i
  }) : void 0;
}
var Z4h,
  Qga,
  J4h,
  Y91 = L({
    "pull-request-identity.js"() {
      "use strict";

      E(), v4h(), g4h(), Z4h = new Set(["github.com", "www.github.com"]), Qga = /^[A-Za-z0-9_.-]+$/, J4h = new Set(["app.graphite.com", "app.graphite.dev"]);
    }
  });
function e9h(t) {
  return t.trim().split(/\s+/).filter(Boolean);
}
function X91(t) {
  const e = t.trim(),
    n = e[0];
  if (n === '"' || n === "'") {
    const i = e.indexOf(n, 1);
    if (i !== -1) return e.slice(0, i + 1);
  }
  return e9h(e)[0];
}
function Q91(t) {
  const e = X91(t);
  if (!e) return !1;
  const i = e.replace(/^["']|["']$/g, "").replaceAll("\\", "/").split("/"),
    r = (i[i.length - 1] ?? "").replace(/\.exe$/i, "").toLowerCase();
  return n9h.has(r);
}
function t9h(t, e) {
  if (t.length > e.length) return !1;
  for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function Z91(t, e) {
  return t.commandName.localeCompare(e.commandName);
}
function J91(t) {
  const e = new Set(),
    n = [];
  for (const r of t) {
    const s = r.trim();
    if (!s || e.has(s)) continue;
    e.add(s);
    const o = e9h(s),
      a = o[0] ?? s;
    n.push({
      id: s,
      label: s,
      value: s,
      commandName: a,
      tokenCount: o.length,
      indentLevel: 0,
      tokens: o,
      ancestorIds: [s]
    });
  }
  n.sort(Z91);
  for (let r = 0; r < n.length; r++) {
    const s = n[r],
      o = new Set(s.tokens);
    let a,
      l = !1;
    for (let c = 0; c < r; c++) {
      const u = n[c];
      if (u.commandName !== s.commandName || u.tokenCount >= s.tokenCount) continue;
      let d = !0;
      for (const p of u.tokens) if (!o.has(p)) {
        d = !1;
        break;
      }
      if (!d) continue;
      const h = t9h(u.tokens, s.tokens);
      if (a === void 0) {
        a = u, l = h;
        continue;
      }
      if (u.tokenCount > a.tokenCount) {
        a = u, l = h;
        continue;
      }
      u.tokenCount === a.tokenCount && h && !l && (a = u, l = !0);
    }
    a !== void 0 && (s.indentLevel = a.indentLevel + 1, s.ancestorIds = [...a.ancestorIds, s.id]);
  }
  const i = n.filter(r => !n.some(s => s.id !== r.id && s.tokenCount < r.tokenCount && t9h(s.tokens, r.tokens))).map(r => r.id);
  return {
    options: n,
    defaultSelectedOptionIds: i
  };
}
function eB1(t) {
  return J91(t?.map(e => e.label) ?? []);
}
function tB1(t, e) {
  const [n, i] = t.ancestorIds.length <= e.ancestorIds.length ? [t, e] : [e, t];
  for (let r = 0; r < n.ancestorIds.length; r++) if (n.ancestorIds[r] !== i.ancestorIds[r]) return !1;
  return !0;
}
function nB1(t) {
  const {
      currentIds: e,
      candidateId: n,
      options: i
    } = t,
    r = i.find(s => s.id === n);
  return r ? e.includes(n) ? e.filter(s => s !== n) : [...e.filter(s => {
    const o = i.find(a => a.id === s);
    return o === void 0 || !tB1(o, r);
  }), n] : e;
}
function iB1(t) {
  return t?.length ? t.length === 1 ? `Always Run '${t[0].label}'` : `Always Run '${t[0].label}' + ${t.length - 1}` : null;
}
function rB1(t, e) {
  if (!e.length) return null;
  const n = new Set(e),
    i = t.filter(r => n.has(r.id));
  return i.length === 0 ? null : i.length === 1 ? `Always Run '${i[0].label}'` : `Always Run '${i[0].label}' + ${i.length - 1}`;
}
function sB1(t) {
  return `Always Run '${t}'`;
}
var n9h,
  i9h = L({
    "terminal-allowlist.js"() {
      "use strict";

      E(), n9h = new Set(["ash", "bash", "csh", "dash", "fish", "ksh", "powershell", "pwsh", "sh", "tcsh", "zsh", "cmd"]);
    }
  });
function Zga(t) {
  return !r9h.has(t);
}
var Jga,
  r9h,
  s9h = L({
    "cursor-outline-font-glyphs.js"() {
      "use strict";

      E(), Jga = [], r9h = new Set(Jga);
    }
  }),
  o9h,
  oB1 = L({
    "mixed-file-icon-styles.js"() {
      "use strict";

      E(), o9h = new Set(["book-open", "bowtie", "check-square", "clock", "cog", "crown", "currency-eth", "cursor-logo", "database", "elephant", "file-text", "file-type-babel", "file-type-bazel", "file-type-bevy", "file-type-bicep", "file-type-biomejs", "file-type-bower", "file-type-bun", "file-type-clojure", "file-type-crystal", "file-type-dart", "file-type-docker", "file-type-elixir", "file-type-eslint", "file-type-f-sharp", "file-type-firebase", "file-type-geckodriver", "file-type-git-meta", "file-type-godot", "file-type-grails", "file-type-groovy", "file-type-grunt", "file-type-haml", "file-type-handlebars", "file-type-ionic", "file-type-julia", "file-type-jupyter", "file-type-kotlin", "file-type-liquid", "file-type-maven", "file-type-npm", "file-type-ocaml", "file-type-odata", "file-type-perl", "file-type-platformio", "file-type-powershell", "file-type-prisma", "file-type-prolog", "file-type-puppet", "file-type-python", "file-type-rescript", "file-type-rollup", "file-type-rust", "file-type-scala", "file-type-slim", "file-type-sublime", "file-type-swift", "file-type-terraform", "file-type-vite", "file-type-vsc", "file-type-vue", "file-type-web-assembly", "file-type-webpack", "file-type-windows", "file-type-yarn", "gem", "image-square", "lightbulb", "lock-locked", "package-zipper", "pipe", "play-circle", "pug", "star", "table"]);
    }
  });
function aB1(t) {
  if (Object.hasOwn(O5r, t)) return t;
  if (t.endsWith(".")) return;
  const e = t.split(".");
  for (let n = 1; n < e.length; n++) {
    const i = e.slice(n).join(".");
    if (Object.hasOwn(O5r, i)) return i;
  }
}
function eva(t) {
  const e = t.trim();
  if (e.length === 0) return L5r;
  const n = e.split(/[/\\]/),
    r = (n.pop() ?? e).toLowerCase();
  if (d9h.has(r)) return {
    icon: "cursor-logo",
    color: "iconSecondary"
  };
  if (n.some(a => a.toLowerCase() === ".vscode") && u9h.has(r)) return {
    icon: "file-type-vsc",
    color: "iconBluePrimary"
  };
  const s = h9h[r];
  if (s !== void 0) return s;
  if (r === ".env" || r.startsWith(".env.")) return {
    icon: "cog",
    color: "iconSecondary"
  };
  const o = aB1(r);
  return o === void 0 ? L5r : O5r[o] ?? L5r;
}
function lB1(t) {
  return eva(t).icon;
}
function a9h(t) {
  return o9h.has(t) ? "filled" : "outline";
}
function cB1(t) {
  return m9h.find(e => e.matches(t))?.mapping;
}
function zjt({
  filenameOrExt: t,
  preferred: e
}) {
  const n = t.replace(/^file:\/\//iu, "").replace(p9h, ""),
    i = cB1(n);
  if (i !== void 0 && Zga(i.icon)) return {
    variant: e === "seti" ? "cursor" : e,
    iconName: i.icon,
    style: e === "cursor-mixed" ? a9h(i.icon) : "outline",
    color: i.color
  };
  if (e === "seti") return {
    variant: "seti"
  };
  const r = eva(t);
  return Zga(r.icon) ? {
    variant: e,
    iconName: r.icon,
    style: e === "cursor-mixed" ? a9h(r.icon) : "outline",
    color: r.color
  } : {
    variant: "seti"
  };
}
function l9h(t, e) {
  return zjt({
    filenameOrExt: t,
    preferred: e
  }).variant;
}
function c9h(t, e) {
  const n = zjt({
    filenameOrExt: t,
    preferred: e
  });
  return n.variant === "seti" ? {
    seti: t
  } : n.variant === "cursor" ? {
    cursorFile: t
  } : {
    cursorFile: t,
    variant: "cursor-mixed"
  };
}