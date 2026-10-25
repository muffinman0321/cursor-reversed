var TUt,
  KPi,
  lFl,
  uFl,
  sIs,
  YPi,
  oIs,
  aIs,
  dFl,
  hFl,
  cIs,
  ND,
  pFl = W({
    "command-score.js"() {
      "use strict";

      I(), TUt = 1, KPi = 2, lFl = 4, uFl = 1, sIs = 2, YPi = 4, oIs = 8, aIs = 16, dFl = class {
        constructor(e) {
          this.limit = e, this.entries = new Map();
        }
        get size() {
          return this.entries.size;
        }
        normalize(e) {
          const t = this.entries.get(e);
          if (t !== void 0) return t;
          const n = w1f(e);
          return this.entries.size >= this.limit && this.entries.clear(), this.entries.set(e, n), n;
        }
      }, hFl = new dFl(2e4), cIs = /\s/, ND = class B_ {
        constructor(t) {
          this.docsByValue = new Map(), this.vocabulary = new Map(), this.matchesByToken = new Map(), this.lastQueryMatches = [], this.stats = this._index(t.map(n => this._processDocument(n, "intern")));
        }
        static async createInSlices(t, n) {
          const i = new B_([]),
            r = [];
          for (const s of t) await n(), r.push(i._processDocument(s, "intern"));
          return i.stats = i._index(r), i;
        }
        static scoreSingle(t, n, i) {
          return B_._basicCommandScore(t, n, i);
        }
        hasValue(t) {
          return this.docsByValue.has(t);
        }
        score(t, n, i) {
          const r = B_._preprocessQuery(n);
          if (r.tokens.length === 0) return 1;
          const o = this.docsByValue.get(t) ?? this._processDocument({
            value: t,
            keywords: i
          }, "lookup");
          return this._scoreDocument(o, r, this.stats);
        }
        static _preprocessQuery(t) {
          if (t !== B_._lastQuerySearch) {
            const n = B_._normalizeText(t),
              i = B_._tokenize(n);
            B_._lastQuerySearch = t, B_._lastQuery = {
              normalized: n,
              tokens: i,
              distinctTokens: B_._distinctTokens(i)
            };
          }
          return B_._lastQuery;
        }
        _processDocument(t, n) {
          const i = t.keywords?.[0] ?? "",
            r = t.keywords && t.keywords.length > 1 ? t.keywords.slice(1) : [],
            s = B_._normalizeText(t.value),
            o = B_._normalizeText(i),
            a = r.map(E => B_._normalizeText(E)).filter(Boolean),
            c = B_._tokenize(s),
            l = B_._tokenize(o),
            u = a.flatMap(E => B_._tokenize(E)),
            h = new Map();
          this._addFieldTokens(h, c, lFl), this._addFieldTokens(h, l, TUt), this._addFieldTokens(h, u, KPi);
          const p = [...h.keys()],
            g = new Int32Array(p.length),
            f = new Uint8Array(p.length),
            v = new Float64Array(p.length),
            b = new Float64Array(p.length);
          let y = 0;
          for (const [E, {
            tf: x,
            fields: A
          }] of h) g[y] = n === "intern" ? this._internToken(E) : this.vocabulary.get(E) ?? -1, f[y] = A, v[y] = A & TUt ? B_.TITLE_FUZZY_WEIGHT : A & KPi ? B_.KEYWORD_FUZZY_WEIGHT : B_.VALUE_FUZZY_WEIGHT, b[y] = x, y++;
          const w = c.length * B_.VALUE_WEIGHT + l.length * B_.TITLE_WEIGHT + u.length * B_.KEYWORD_WEIGHT;
          return {
            id: t.id ?? t.value,
            value: t.value,
            valueNormalized: s,
            titleNormalized: o,
            tokens: p,
            tokenIds: g,
            tokenFields: f,
            tokenFuzzyWeights: v,
            tokenTf: b,
            docLength: Math.max(1, w),
            acronym: l.map(E => E[0]).join(""),
            joinedTitle: l.join("")
          };
        }
        _addFieldTokens(t, n, i) {
          const r = i === TUt ? B_.TITLE_WEIGHT : i === KPi ? B_.KEYWORD_WEIGHT : B_.VALUE_WEIGHT;
          for (const s of n) {
            const o = t.get(s);
            o ? (o.tf += r, o.fields |= i) : t.set(s, {
              tf: r,
              fields: i
            });
          }
        }
        _internToken(t) {
          const n = this.vocabulary.get(t);
          if (n !== void 0) return n;
          const i = this.vocabulary.size;
          return this.vocabulary.set(t, i), i;
        }
        _index(t) {
          for (const n of t) this.docsByValue.set(n.id, n);
          return this._computeCorpusStats(t);
        }
        _computeCorpusStats(t) {
          const n = new Map();
          let i = 0;
          for (const s of t) {
            i += s.docLength;
            for (const o of s.tokens) n.set(o, (n.get(o) ?? 0) + 1);
          }
          const r = Math.max(1, t.length);
          return {
            docCount: r,
            avgDocLength: Math.max(1, i / r),
            docFreq: n
          };
        }
        _scoreDocument(t, n, i) {
          const r = this._queryMatches(n);
          let s = 0,
            o = 0,
            a = 0,
            c = 0;
          for (let p = 0; p < n.tokens.length; p++) {
            const g = n.tokens[p],
              f = r[p],
              v = g.length <= B_.SHORT_QUERY_LENGTH;
            let b = 0,
              y = 0,
              w = 0,
              E = 0,
              x = 0;
            for (let D = 0; D < t.tokens.length; D++) {
              const L = this._matchSlot(f, t.tokenIds[D], t.tokens[D]),
                O = f.flags[L];
              E |= O, (O & sIs) !== 0 && (b = t.tokenTf[D], y |= t.tokenFields[D]), (O & YPi) !== 0 && (w |= t.tokenFields[D]), x = Math.max(x, f.similarity[L] * t.tokenFuzzyWeights[D]);
            }
            b > 0 && (s += this._bm25TermScore(b, g, t, i)), (y & TUt) !== 0 ? o += .15 : (w & TUt) !== 0 ? o += .1 : y !== 0 ? o += .08 : w !== 0 && (o += .05), v && w === 0 && (E & oIs) !== 0 && (a += .2);
            const A = this._fuzzyTokenAlignmentScore(t, g, {
              bestTokenSimilarity: x,
              hasTokenPrefix: w !== 0,
              hasStrongShortEdit: (E & aIs) !== 0
            });
            c += A;
            const M = v ? B_.MIN_FUZZY_TOKEN_SCORE_SHORT : B_.MIN_FUZZY_TOKEN_SCORE;
            if (b <= 0 && A < M) return 0;
          }
          n.normalized && this._hasWholeTokenPhrase(t.titleNormalized, n.normalized) ? o += .12 : n.normalized && this._hasWholeTokenPhrase(t.valueNormalized, n.normalized) && (o += .08);
          const l = this._clamp01(this._normalizeLexical(s) + o - a),
            u = this._clamp01(c / Math.max(1, n.tokens.length));
          if (l <= 0 && u < B_.MIN_FUZZY_ONLY_SCORE) return 0;
          const h = this._clamp01(l * B_.LEXICAL_WEIGHT + u * B_.FUZZY_WEIGHT);
          return h >= B_.MIN_VISIBLE_SCORE ? h : 0;
        }
        _queryMatches(t) {
          if (t === this.lastMatchedQuery) return this.lastQueryMatches;
          this.matchesByToken.size + t.distinctTokens.length > B_.MAX_MATCH_TABLES && this.matchesByToken.clear();
          const n = t.tokens.map(i => this._tokenMatches(i));
          return this.lastMatchedQuery = t, this.lastQueryMatches = n, n;
        }
        _tokenMatches(t) {
          const n = this.matchesByToken.get(t);
          if (n) return n;
          const i = this.matchesByToken.size < B_.MAX_MATCH_TABLES,
            r = (i ? this.vocabulary.size : 0) + 1,
            s = {
              token: t,
              flags: new Uint8Array(r),
              similarity: new Float64Array(r)
            };
          return i && this.matchesByToken.set(t, s), s;
        }
        _matchSlot(t, n, i) {
          const r = t.flags.length - 1,
            s = n >= 0 && n < r ? n : r;
          return (s === r || t.flags[s] === 0) && this._computeMatch(t, s, i), s;
        }
        _computeMatch(t, n, i) {
          const r = t.token,
            s = r.length <= B_.SHORT_QUERY_LENGTH;
          let o = uFl,
            a;
          if (i === r) o |= sIs | YPi, a = 1;else if (i.startsWith(r)) o |= YPi, a = .92;else {
            const c = this._damerauSimilarity(r, i),
              l = this._sequenceSimilarity(r, i);
            a = Math.max(c * .95, l * .88), s && c >= .72 && (o |= aIs);
            const u = s ? i.indexOf(r) : -1;
            u > 0 && (a *= .25, u + r.length < i.length && (o |= oIs));
          }
          t.flags[n] = o, t.similarity[n] = a;
        }
        _fuzzyTokenAlignmentScore(t, n, i) {
          let r = i.bestTokenSimilarity;
          return t.joinedTitle.length > 0 && (r = Math.max(r, this._sequenceSimilarity(n, t.joinedTitle) * .84)), t.acronym.length > 0 && (r = Math.max(r, this._sequenceSimilarity(n, t.acronym) * 1.12)), n.length <= B_.SHORT_QUERY_LENGTH && r > 0 && !i.hasTokenPrefix && !t.acronym.startsWith(n) && !i.hasStrongShortEdit && (r *= .2), this._clamp01(r);
        }
        _sequenceSimilarity(t, n) {
          const i = this._subsequenceQuality(n, t);
          if (!i) return 0;
          const r = i.maxConsecutive / Math.max(1, t.length),
            s = t.length / Math.max(t.length, n.length),
            o = i.lastIndex - i.firstIndex + 1,
            a = 1 - (o - t.length) / Math.max(1, o);
          return this._clamp01(r * .5 + this._clamp01(a) * .3 + this._clamp01(s) * .2);
        }
        _subsequenceQuality(t, n) {
          let i = 0,
            r = -1,
            s = -1,
            o = 0,
            a = 0,
            c = -1;
          for (let l = 0; l < t.length && i < n.length; l++) {
            if (t[l] !== n[i]) {
              a = 0;
              continue;
            }
            r === -1 && (r = l), s = l, c + 1 === l ? a += 1 : a = 1, o = Math.max(o, a), c = l, i += 1;
          }
          return i !== n.length || r === -1 || s === -1 ? null : {
            firstIndex: r,
            lastIndex: s,
            maxConsecutive: o
          };
        }
        _damerauSimilarity(t, n) {
          const i = this._maxAllowedDistance(t.length),
            r = this._damerauLevenshtein(t, n, i + 1);
          if (r > i) return 0;
          const s = Math.max(t.length, n.length);
          return s > 0 ? 1 - r / s : 0;
        }
        _maxAllowedDistance(t) {
          return t <= 4 ? 1 : Math.max(1, Math.floor(t * .34));
        }
        _damerauLevenshtein(t, n, i) {
          if (t === n) return 0;
          if (t.length === 0) return n.length;
          if (n.length === 0) return t.length;
          if (Math.abs(t.length - n.length) >= i) return i;
          const r = n.length + 1;
          B_._damerauRows.length < r * 3 && (B_._damerauRows = new Int32Array(r * 3));
          const s = B_._damerauRows;
          let o = 0,
            a = r,
            c = r * 2;
          for (let l = 0; l < r; l++) s[a + l] = l;
          for (let l = 1; l <= t.length; l++) {
            s[c] = l;
            let u = Number.POSITIVE_INFINITY;
            for (let p = 1; p < r; p++) {
              const g = t[l - 1] === n[p - 1] ? 0 : 1;
              let f = Math.min(s[a + p] + 1, s[c + p - 1] + 1, s[a + p - 1] + g);
              l > 1 && p > 1 && t[l - 1] === n[p - 2] && t[l - 2] === n[p - 1] && (f = Math.min(f, s[o + p - 2] + g)), s[c + p] = f, u = Math.min(u, f);
            }
            if (u >= i) return i;
            const h = o;
            o = a, a = c, c = h;
          }
          return s[a + r - 1];
        }
        _bm25TermScore(t, n, i, r) {
          const s = r.docFreq.get(n) ?? 0,
            o = Math.min(3, Math.log(1 + (r.docCount - s + .5) / (s + .5))),
            a = i.docLength / r.avgDocLength,
            c = t + B_.BM25_K1 * (1 - B_.BM25_B + B_.BM25_B * a);
          return c <= 0 ? 0 : o * (t * (B_.BM25_K1 + 1) / c);
        }
        _normalizeLexical(t) {
          return t <= 0 ? 0 : t / (t + 2.4);
        }
        _hasWholeTokenPhrase(t, n) {
          if (!t || !n) return !1;
          if (t === n) return !0;
          for (let i = t.indexOf(n); i !== -1; i = t.indexOf(n, i + 1)) {
            const r = i + n.length;
            if ((i === 0 || cIs.test(t[i - 1])) && (r === t.length || cIs.test(t[r]))) return !0;
          }
          return !1;
        }
        _clamp01(t) {
          return Number.isNaN(t) || t <= 0 ? 0 : t >= 1 ? 1 : t;
        }
        static _normalizeText(t) {
          return hFl.normalize(t);
        }
        static _tokenize(t) {
          return t.match(/[a-z0-9]+/g) ?? [];
        }
        static _distinctTokens(t) {
          if (t.length < 2) return t;
          const n = new Set(),
            i = [];
          for (const r of t) n.has(r) || (n.add(r), i.push(r));
          return i.length === t.length ? t : i;
        }
        static _basicCommandScore(t, n, i) {
          const {
            normalized: r,
            tokens: s,
            distinctTokens: o
          } = B_._preprocessQuery(n);
          if (!r) return 1;
          const a = B_._normalizeText(t),
            c = i?.map(l => B_._normalizeText(l));
          if (s.length > 1) {
            let l = 1;
            for (const u of o) {
              const h = B_._scoreValueAndKeywords(a, c, u);
              if (h <= 0) return 0;
              l = Math.min(l, h);
            }
            return Math.max(B_._scoreValueAndKeywords(a, c, r), l);
          }
          return B_._scoreValueAndKeywords(a, c, r);
        }
        static _scoreValueAndKeywords(t, n, i) {
          let r = B_._scoreString(t, i);
          if (!n) return r;
          for (const s of n) {
            const o = B_._scoreString(s, i);
            o > r && (r = o);
          }
          return r;
        }
        static _scoreString(t, n) {
          return n.length > t.length ? 0 : t === n ? 1 : t.startsWith(n) ? .9 : t.includes(n) ? .7 : B_._fuzzyMatch(t, n) ? .5 * B_._calculateFuzzyQuality(t, n) : 0;
        }
        static _fuzzyMatch(t, n) {
          if (n.length > t.length) return !1;
          let i = 0;
          for (let r = 0; r < t.length; r++) if (t[r] === n[i] && (i += 1, i === n.length)) return !0;
          return i === n.length;
        }
        static _calculateFuzzyQuality(t, n) {
          if (n.length > t.length) return 0;
          let i = 0,
            r = 0,
            s = 0;
          for (let o = 0; o < t.length; o++) if (t[o] === n[i]) {
            if (r += 1, s = Math.max(s, r), i += 1, i === n.length) break;
          } else r = 0;
          return Math.min(1, s / Math.max(1, n.length));
        }
      }, ND.TITLE_WEIGHT = 3, ND.KEYWORD_WEIGHT = 1.4, ND.VALUE_WEIGHT = .8, ND.BM25_K1 = 1.2, ND.BM25_B = .75, ND.SHORT_QUERY_LENGTH = 3, ND.MIN_FUZZY_TOKEN_SCORE = .45, ND.MIN_FUZZY_TOKEN_SCORE_SHORT = .6, ND.MIN_FUZZY_ONLY_SCORE = .65, ND.MIN_VISIBLE_SCORE = .15, ND.LEXICAL_WEIGHT = .78, ND.FUZZY_WEIGHT = .32, ND.TITLE_FUZZY_WEIGHT = 1, ND.KEYWORD_FUZZY_WEIGHT = .82, ND.VALUE_FUZZY_WEIGHT = .74, ND.MAX_MATCH_TABLES = 16, ND._lastQuery = {
        normalized: "",
        tokens: [],
        distinctTokens: []
      }, ND._damerauRows = new Int32Array(0);
    }
  });
function C1f(e, t = {}) {
  const {
    alwaysShowSeconds: n = !0,
    wholeSeconds: i = !1
  } = t;
  if (e === void 0) return;
  const r = Number(e);
  if (!Number.isFinite(r) || r < 0) return;
  const s = i ? Math.ceil(r / 1e3) : Math.round(r / 1e3);
  if (r < 1e3) return i ? `${s}s` : `${Math.round(r)}ms`;
  if (s < 60) return i || r >= 1e4 ? `${s}s` : `${(r / 1e3).toFixed(1)}s`;
  if (s < 3600) {
    const l = Math.floor(s / 60),
      u = s % 60;
    return u === 0 ? `${l}m` : `${l}m ${u}s`;
  }
  if (s < 86400) {
    const l = Math.floor(s / 3600),
      u = Math.floor(s % 3600 / 60),
      h = s % 60;
    return n ? u === 0 && h === 0 ? `${l}h` : h === 0 ? `${l}h ${u}m` : u === 0 ? `${l}h ${h}s` : `${l}h ${u}m ${h}s` : u === 0 ? `${l}h` : `${l}h ${u}m`;
  }
  const o = Math.floor(s / 86400),
    a = Math.floor(s % 86400 / 3600),
    c = Math.floor(s % 3600 / 60);
  return n ? a === 0 && c === 0 ? `${o}d` : c === 0 ? `${o}d ${a}h` : a === 0 ? `${o}d ${c}m` : `${o}d ${a}h ${c}m` : a === 0 ? `${o}d` : `${o}d ${a}h`;
}
var T1f = W({
  "format-duration.js"() {
    "use strict";

    I();
  }
});
function lIs(e) {
  return e.replace(fFl, "");
}
function mFl(e) {
  let t;
  try {
    t = decodeURIComponent(e);
  } catch {
    return;
  }
  return t.length > 0 && !t.includes("/") ? t : void 0;
}
function gFl(e) {
  return e.toLowerCase().split(".").includes("gitlab");
}
function XPi(e) {
  const t = e.toLowerCase();
  return t === "bitbucket.org" || t === "www.bitbucket.org";
}
function uIs(e) {
  const t = e.toLowerCase();
  return t === "dev.azure.com" || t === "www.dev.azure.com";
}
function E1f(e) {
  const t = e.indexOf("-"),
    n = t !== -1,
    i = n ? e.slice(0, t) : [...e];
  if (i.length < 2 || i.some(s => s.length === 0)) return;
  const r = lIs(i[i.length - 1]);
  if (r) return i[i.length - 1] = r, {
    repositorySegments: i,
    hasSpecialRouteSeparator: n
  };
}
function I1f(e) {
  const t = e[0],
    n = e[1];
  if (t === void 0 || n === void 0) return;
  const i = mFl(t),
    r = mFl(n);
  if (i === void 0 || r === void 0 || vFl.has(i.toLowerCase())) return;
  const s = lIs(r);
  if (s) return {
    workspace: encodeURIComponent(i),
    repo: encodeURIComponent(s),
    hasSubpath: e.length > 2
  };
}
function x1f(e) {
  const t = e.findIndex(o => o.toLowerCase() === "_git");
  if (t < 1 || t > 2) return;
  const n = e[0],
    i = e[t + 1];
  if (!n || !i) return;
  const r = lIs(i);
  if (!r) return;
  const s = t === 2 ? e[1] : r;
  if (s) return {
    organization: n,
    project: s,
    repo: r,
    hasSubpath: e.length > t + 2
  };
}
var fFl,
  vFl,
  _Fl = W({
    "git-provider-url.js"() {
      "use strict";

      I(), fFl = /\.git$/i, vFl = new Set(["account", "dashboard"]);
    }
  });
function A1f(e) {
  let t = e.length;
  for (; t > 0 && e.charCodeAt(t - 1) === 47;) t--;
  const n = e.slice(0, t).replace(/\.git$/i, "");
  return !n || n === "/" ? "" : n.startsWith("/") ? n : `/${n}`;
}
function R1f(e) {
  return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(e);
}
function M1f(e) {
  let t = e.trim();
  if (t !== "") {
    t.startsWith("git@") ? t = `https://${t.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) ? t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(t) || (t = `https://${t}`);
    try {
      return new URL(t);
    } catch {
      return;
    }
  }
}
function D1f(e) {
  if (e === void 0) return;
  if (EUt.has(e)) return EUt.get(e);
  const t = P1f(e);
  return EUt.size >= SFl && EUt.clear(), EUt.set(e, t), t;
}
function P1f(e) {
  const t = e ? M1f(e) : void 0;
  if (t === void 0 || !R1f(t.hostname)) return;
  const n = A1f(t.pathname).split("/").filter(Boolean),
    i = n.length === 3 && n[0]?.toLowerCase() === "git",
    r = n.length === 2 && n[0]?.toLowerCase() !== "git";
  if (!i && !r) return;
  const s = i ? n[1] : n[0],
    o = i ? n[2] : n[1];
  if (!(!s || !o)) return Object.freeze({
    hostname: t.hostname,
    owner: s,
    name: o
  });
}
function L1f(e) {
  const t = D1f(e);
  return t === void 0 ? void 0 : {
    owner: t.owner,
    name: t.name
  };
}
function bFl(e) {
  return L1f(e) !== void 0;
}
var yFl,
  N1f,
  EUt,
  SFl,
  kFl,
  wFl,
  O1f,
  F1f = W({
    "repo-url.js"() {
      "use strict";

      I(), zOl(), yFl = p1f("prod").gitHost, N1f = new Map([...zPi, ["www.cursor.com", yFl]]), EUt = new Map(), SFl = 2048, kFl = "tmp-", wFl = 16, O1f = new RegExp(`^${kFl}[0-9a-f]{${wFl}}$`);
    }
  });
function B1f(e) {
  return hIs.test(e) || dIs.test(e) ? !0 : !TFl.test(e);
}
function CFl(e) {
  return e.startsWith("/") || e.startsWith("\\") ? !0 : dIs.test(e);
}
function U1f(e) {
  if (!e.includes("%")) return e;
  const t = e.trim();
  if (!t || !B1f(t) || l1f(t) !== void 0) return e;
  try {
    const n = decodeURI(t);
    return !hIs.test(t) && !CFl(t) && CFl(n) ? e : n;
  } catch {
    return e;
  }
}
var dIs,
  hIs,
  TFl,
  $1f = W({
    "markdown-file-href.js"() {
      "use strict";

      I(), u1f(), dIs = /^[a-zA-Z]:[\\/]/, hIs = /^file:/i, TFl = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
    }
  });
function H1f(e) {
  return new Promise(t => {
    setTimeout(t, e);
  });
}
var W1f = W({
  "promise-extras.js"() {
    "use strict";

    I();
  }
});
function EFl(e) {
  if (e === void 0) return !1;
  const t = Number.parseInt(e, 10);
  return t > 0 && String(t) === e;
}
function IFl(e, t) {
  return pIs.test(e) && pIs.test(t);
}
function ZPi({
  owner: e,
  repo: t,
  prNumber: n
}) {
  if (!(!IFl(e, t) || !EFl(n))) return {
    provider: "github",
    owner: e,
    repo: t,
    prNumber: n,
    canonicalUrl: `https://github.com/${e.toLowerCase()}/${t.toLowerCase()}/pull/${n}`
  };
}
function G1f({
  identityHost: e,
  owner: t,
  repo: n,
  prNumber: i
}) {
  return `https://${e}/codebase/${t.toLowerCase()}/${n.toLowerCase()}/pull/${i}`;
}
function xFl({
  identityHost: e,
  owner: t,
  repo: n,
  prNumber: i
}) {
  if (!(!zPi.has(e) || !IFl(t, n) || !EFl(i))) return {
    provider: "origin",
    owner: t,
    repo: n,
    prNumber: i,
    canonicalUrl: G1f({
      identityHost: e,
      owner: t,
      repo: n,
      prNumber: i
    })
  };
}
function j1f(e) {
  return h1f(e);
}
function V1f(e) {
  return zPi.has(e.toLowerCase());
}
function q1f(e) {
  return e.length >= 4 && e[2] === "pull" ? ZPi({
    owner: e[0] ?? "",
    repo: e[1] ?? "",
    prNumber: e[3] ?? ""
  }) : void 0;
}
function z1f(e) {
  return e.length >= 5 && e[0] === "github" && e[1] === "pr" ? ZPi({
    owner: e[2] ?? "",
    repo: e[3] ?? "",
    prNumber: e[4] ?? ""
  }) : void 0;
}
function K1f({
  hostname: e,
  pathParts: t
}) {
  if (t.length >= 5 && t[0] === "github" && t[1] === "pr") return ZPi({
    owner: t[2] ?? "",
    repo: t[3] ?? "",
    prNumber: t[4] ?? ""
  });
  if (t.length >= 5 && t[0] === "github" && t[3] === "pull") return ZPi({
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[4] ?? ""
  });
  const n = d1f(e);
  return n !== void 0 && t.length >= 4 && t[0] === "pr" ? xFl({
    identityHost: n,
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[3] ?? ""
  }) : void 0;
}
function Y1f({
  hostname: e,
  pathParts: t
}) {
  return t.length === 5 && t[0] === "codebase" && t[3] === "pull" ? xFl({
    identityHost: e,
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[4] ?? ""
  }) : void 0;
}
function X1f(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "http:" && t.protocol !== "https:") return;
  const n = t.hostname.toLowerCase(),
    i = t.pathname.split("/").filter(Boolean);
  return AFl.has(n) ? q1f(i) : RFl.has(n) ? z1f(i) : j1f(n) ? K1f({
    hostname: n,
    pathParts: i
  }) : V1f(n) && t.protocol === "https:" && t.port === "" ? Y1f({
    hostname: n,
    pathParts: i
  }) : void 0;
}
var AFl,
  pIs,
  RFl,
  Z1f = W({
    "pull-request-identity.js"() {
      "use strict";

      I(), zOl(), qOl(), AFl = new Set(["github.com", "www.github.com"]), pIs = /^[A-Za-z0-9_.-]+$/, RFl = new Set(["app.graphite.com", "app.graphite.dev"]);
    }
  });
function MFl(e) {
  return e.trim().split(/\s+/).filter(Boolean);
}
function Q1f(e) {
  const t = e.trim(),
    n = t[0];
  if (n === '"' || n === "'") {
    const i = t.indexOf(n, 1);
    if (i !== -1) return t.slice(0, i + 1);
  }
  return MFl(t)[0];
}
function J1f(e) {
  const t = Q1f(e);
  if (!t) return !1;
  const i = t.replace(/^["']|["']$/g, "").replaceAll("\\", "/").split("/"),
    r = (i[i.length - 1] ?? "").replace(/\.exe$/i, "").toLowerCase();
  return PFl.has(r);
}
function DFl(e, t) {
  if (e.length > t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function eTf(e, t) {
  return e.commandName.localeCompare(t.commandName);
}
function tTf(e) {
  const t = new Set(),
    n = [];
  for (const r of e) {
    const s = r.trim();
    if (!s || t.has(s)) continue;
    t.add(s);
    const o = MFl(s),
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
  n.sort(eTf);
  for (let r = 0; r < n.length; r++) {
    const s = n[r],
      o = new Set(s.tokens);
    let a,
      c = !1;
    for (let l = 0; l < r; l++) {
      const u = n[l];
      if (u.commandName !== s.commandName || u.tokenCount >= s.tokenCount) continue;
      let h = !0;
      for (const g of u.tokens) if (!o.has(g)) {
        h = !1;
        break;
      }
      if (!h) continue;
      const p = DFl(u.tokens, s.tokens);
      if (a === void 0) {
        a = u, c = p;
        continue;
      }
      if (u.tokenCount > a.tokenCount) {
        a = u, c = p;
        continue;
      }
      u.tokenCount === a.tokenCount && p && !c && (a = u, c = !0);
    }
    a !== void 0 && (s.indentLevel = a.indentLevel + 1, s.ancestorIds = [...a.ancestorIds, s.id]);
  }
  const i = n.filter(r => !n.some(s => s.id !== r.id && s.tokenCount < r.tokenCount && DFl(s.tokens, r.tokens))).map(r => r.id);
  return {
    options: n,
    defaultSelectedOptionIds: i
  };
}
function nTf(e) {
  return tTf(e?.map(t => t.label) ?? []);
}
function iTf(e, t) {
  const [n, i] = e.ancestorIds.length <= t.ancestorIds.length ? [e, t] : [t, e];
  for (let r = 0; r < n.ancestorIds.length; r++) if (n.ancestorIds[r] !== i.ancestorIds[r]) return !1;
  return !0;
}
function rTf(e) {
  const {
      currentIds: t,
      candidateId: n,
      options: i
    } = e,
    r = i.find(s => s.id === n);
  return r ? t.includes(n) ? t.filter(s => s !== n) : [...t.filter(s => {
    const o = i.find(a => a.id === s);
    return o === void 0 || !iTf(o, r);
  }), n] : t;
}
function sTf(e) {
  return e?.length ? e.length === 1 ? `Always Run '${e[0].label}'` : `Always Run '${e[0].label}' + ${e.length - 1}` : null;
}
function oTf(e, t) {
  if (!t.length) return null;
  const n = new Set(t),
    i = e.filter(r => n.has(r.id));
  return i.length === 0 ? null : i.length === 1 ? `Always Run '${i[0].label}'` : `Always Run '${i[0].label}' + ${i.length - 1}`;
}
function aTf(e) {
  return `Always Run '${e}'`;
}
var PFl,
  LFl = W({
    "terminal-allowlist.js"() {
      "use strict";

      I(), PFl = new Set(["ash", "bash", "csh", "dash", "fish", "ksh", "powershell", "pwsh", "sh", "tcsh", "zsh", "cmd"]);
    }
  });
function NFl(e) {
  return !FFl.has(e);
}
var OFl,
  FFl,
  cTf = W({
    "cursor-outline-font-glyphs.js"() {
      "use strict";

      I(), OFl = [], FFl = new Set(OFl);
    }
  }),
  BFl,
  lTf = W({
    "mixed-file-icon-styles.js"() {
      "use strict";

      I(), BFl = new Set(["book-open", "bowtie", "check-square", "clock", "cog", "crown", "currency-eth", "cursor-logo", "database", "elephant", "file-text", "file-type-babel", "file-type-bazel", "file-type-bevy", "file-type-bicep", "file-type-biomejs", "file-type-bower", "file-type-bun", "file-type-clojure", "file-type-crystal", "file-type-dart", "file-type-docker", "file-type-elixir", "file-type-eslint", "file-type-f-sharp", "file-type-firebase", "file-type-geckodriver", "file-type-git-meta", "file-type-godot", "file-type-grails", "file-type-groovy", "file-type-grunt", "file-type-haml", "file-type-handlebars", "file-type-ionic", "file-type-julia", "file-type-jupyter", "file-type-kotlin", "file-type-liquid", "file-type-maven", "file-type-npm", "file-type-ocaml", "file-type-odata", "file-type-perl", "file-type-platformio", "file-type-powershell", "file-type-prisma", "file-type-prolog", "file-type-puppet", "file-type-python", "file-type-rescript", "file-type-rollup", "file-type-rust", "file-type-scala", "file-type-slim", "file-type-sublime", "file-type-swift", "file-type-terraform", "file-type-vite", "file-type-vsc", "file-type-vue", "file-type-web-assembly", "file-type-webpack", "file-type-windows", "file-type-yarn", "gem", "image-square", "lightbulb", "lock-locked", "package-zipper", "pipe", "play-circle", "pug", "star", "table"]);
    }
  });
function uTf(e) {
  if (Object.hasOwn(JPi, e)) return e;
  if (e.endsWith(".")) return;
  const t = e.split(".");
  for (let n = 1; n < t.length; n++) {
    const i = t.slice(n).join(".");
    if (Object.hasOwn(JPi, i)) return i;
  }
}
function dTf(e) {
  const t = e.trim();
  if (t.length === 0) return QPi;
  const n = t.split(/[/\\]/),
    r = (n.pop() ?? t).toLowerCase();
  if (HFl.has(r)) return {
    icon: "cursor-logo",
    color: "iconSecondary"
  };
  if (n.some(a => a.toLowerCase() === ".vscode") && $Fl.has(r)) return {
    icon: "file-type-vsc",
    color: "iconBluePrimary"
  };
  const s = WFl[r];
  if (s !== void 0) return s;
  if (r === ".env" || r.startsWith(".env.")) return {
    icon: "cog",
    color: "iconSecondary"
  };
  const o = uTf(r);
  return o === void 0 ? QPi : JPi[o] ?? QPi;
}
function UFl(e) {
  return BFl.has(e) ? "filled" : "outline";
}
function hTf(e) {
  return jFl.find(t => t.matches(e))?.mapping;
}
function eEn({
  filenameOrExt: e,
  preferred: t
}) {
  const n = e.replace(/^file:\/\//iu, "").replace(GFl, ""),
    i = hTf(n);
  if (i !== void 0 && NFl(i.icon)) return {
    variant: t === "seti" ? "cursor" : t,
    iconName: i.icon,
    style: t === "cursor-mixed" ? UFl(i.icon) : "outline",
    color: i.color
  };
  if (t === "seti") return {
    variant: "seti"
  };
  const r = dTf(e);
  return NFl(r.icon) ? {
    variant: t,
    iconName: r.icon,
    style: t === "cursor-mixed" ? UFl(r.icon) : "outline",
    color: r.color
  } : {
    variant: "seti"
  };
}
function pTf(e, t) {
  return eEn({
    filenameOrExt: e,
    preferred: t
  }).variant;
}