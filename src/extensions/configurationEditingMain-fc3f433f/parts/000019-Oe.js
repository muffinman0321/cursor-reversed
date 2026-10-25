function Oe(e) {
  let r = {};
  for (let s of D.keys()) r[s] = new Proxy({
    octokit: e,
    scope: s,
    cache: {}
  }, as);
  return r;
}
function cs(e, r, s, t, o) {
  let n = e.request.defaults(t);
  function i(...a) {
    let c = n.endpoint.merge(...a);
    if (o.mapToData) return c = Object.assign({}, c, {
      data: c[o.mapToData],
      [o.mapToData]: void 0
    }), n(c);
    if (o.renamed) {
      let [l, u] = o.renamed;
      e.log.warn(`octokit.${r}.${s}() has been renamed to octokit.${l}.${u}()`);
    }
    if (o.deprecated && e.log.warn(o.deprecated), o.renamedParameters) {
      let l = n.endpoint.merge(...a);
      for (let [u, p] of Object.entries(o.renamedParameters)) u in l && (e.log.warn(`"${u}" parameter is deprecated for "octokit.${r}.${s}()". Use "${p}" instead`), p in l || (l[p] = l[u]), delete l[u]);
      return n(l);
    }
    return n(...a);
  }
  return Object.assign(i, n);
}
var D,
  as,
  Wr = b(() => {
    Hr();
    D = new Map();
    for (let [e, r] of Object.entries(Vr)) for (let [s, t] of Object.entries(r)) {
      let [o, n, i] = t,
        [a, c] = o.split(/ /),
        l = Object.assign({
          method: a,
          url: c
        }, n);
      D.has(e) || D.set(e, new Map()), D.get(e).set(s, {
        scope: e,
        methodName: s,
        endpointDefaults: l,
        decorations: i
      });
    }
    as = {
      has({
        scope: e
      }, r) {
        return D.get(e).has(r);
      },
      getOwnPropertyDescriptor(e, r) {
        return {
          value: this.get(e, r),
          configurable: !0,
          writable: !0,
          enumerable: !0
        };
      },
      defineProperty(e, r, s) {
        return Object.defineProperty(e.cache, r, s), !0;
      },
      deleteProperty(e, r) {
        return delete e.cache[r], !0;
      },
      ownKeys({
        scope: e
      }) {
        return [...D.get(e).keys()];
      },
      set(e, r, s) {
        return e.cache[r] = s;
      },
      get({
        octokit: e,
        scope: r,
        cache: s
      }, t) {
        if (s[t]) return s[t];
        let o = D.get(r).get(t);
        if (!o) return;
        let {
          endpointDefaults: n,
          decorations: i
        } = o;
        return i ? s[t] = cs(e, r, t, n, i) : s[t] = e.request.defaults(n), s[t];
      }
    };
  });
function ls(e) {
  return {
    rest: Oe(e)
  };
}
function Ae(e) {
  let r = Oe(e);
  return {
    ...r,
    rest: r
  };
}
var Mr = b(() => {
  $r();
  Wr();
  ls.VERSION = Pe;
  Ae.VERSION = Pe;
});
var zr,
  Kr = b(() => {
    zr = "21.1.1";
  });
var Se = {};
Ie(Se, {
  Octokit: () => ps
});
var ps,
  Re = b(() => {
    Ir();
    Cr();
    Br();
    Mr();
    Kr();
    ps = ne.plugin(ke, Ae, Ge).defaults({
      userAgent: `octokit-rest.js/${zr}`
    });
  });
var hs = {};
Ie(hs, {
  activate: () => us
});
module.exports = at(hs);
function X(e, r = !1) {
  let s = e.length,
    t = 0,
    o = "",
    n = 0,
    i = 16,
    a = 0,
    c = 0,
    l = 0,
    u = 0,
    p = 0;
  function T(d, _) {
    let v = 0,
      h = 0;
    for (; v < d || !_;) {
      let f = e.charCodeAt(t);
      if (f >= 48 && f <= 57) h = h * 16 + f - 48;else if (f >= 65 && f <= 70) h = h * 16 + f - 65 + 10;else if (f >= 97 && f <= 102) h = h * 16 + f - 97 + 10;else break;
      t++, v++;
    }
    return v < d && (h = -1), h;
  }
  function k(d) {
    t = d, o = "", n = 0, i = 16, p = 0;
  }
  function y() {
    let d = t;
    if (e.charCodeAt(t) === 48) t++;else for (t++; t < e.length && x(e.charCodeAt(t));) t++;
    if (t < e.length && e.charCodeAt(t) === 46) if (t++, t < e.length && x(e.charCodeAt(t))) for (t++; t < e.length && x(e.charCodeAt(t));) t++;else return p = 3, e.substring(d, t);
    let _ = t;
    if (t < e.length && (e.charCodeAt(t) === 69 || e.charCodeAt(t) === 101)) if (t++, (t < e.length && e.charCodeAt(t) === 43 || e.charCodeAt(t) === 45) && t++, t < e.length && x(e.charCodeAt(t))) {
      for (t++; t < e.length && x(e.charCodeAt(t));) t++;
      _ = t;
    } else p = 3;
    return e.substring(d, _);
  }
  function ie() {
    let d = "",
      _ = t;
    for (;;) {
      if (t >= s) {
        d += e.substring(_, t), p = 2;
        break;
      }
      let v = e.charCodeAt(t);
      if (v === 34) {
        d += e.substring(_, t), t++;
        break;
      }
      if (v === 92) {
        if (d += e.substring(_, t), t++, t >= s) {
          p = 2;
          break;
        }
        switch (e.charCodeAt(t++)) {
          case 34:
            d += '"';
            break;
          case 92:
            d += "\\";
            break;
          case 47:
            d += "/";
            break;
          case 98:
            d += "\b";
            break;
          case 102:
            d += "\f";
            break;
          case 110:
            d += `
`;
            break;
          case 114:
            d += "\r";
            break;
          case 116:
            d += "	";
            break;
          case 117:
            let f = T(4, !0);
            f >= 0 ? d += String.fromCharCode(f) : p = 4;
            break;
          default:
            p = 5;
        }
        _ = t;
        continue;
      }
      if (v >= 0 && v <= 31) if (H(v)) {
        d += e.substring(_, t), p = 2;
        break;
      } else p = 6;
      t++;
    }
    return d;
  }
  function A() {
    if (o = "", p = 0, n = t, c = a, u = l, t >= s) return n = s, i = 17;
    let d = e.charCodeAt(t);
    if (pe(d)) {
      do t++, o += String.fromCharCode(d), d = e.charCodeAt(t); while (pe(d));
      return i = 15;
    }
    if (H(d)) return t++, o += String.fromCharCode(d), d === 13 && e.charCodeAt(t) === 10 && (t++, o += `
`), a++, l = t, i = 14;
    switch (d) {
      case 123:
        return t++, i = 1;
      case 125:
        return t++, i = 2;
      case 91:
        return t++, i = 3;
      case 93:
        return t++, i = 4;
      case 58:
        return t++, i = 6;
      case 44:
        return t++, i = 5;
      case 34:
        return t++, o = ie(), i = 10;
      case 47:
        let _ = t - 1;
        if (e.charCodeAt(t + 1) === 47) {
          for (t += 2; t < s && !H(e.charCodeAt(t));) t++;
          return o = e.substring(_, t), i = 12;
        }
        if (e.charCodeAt(t + 1) === 42) {
          t += 2;
          let v = s - 1,
            h = !1;
          for (; t < v;) {
            let f = e.charCodeAt(t);
            if (f === 42 && e.charCodeAt(t + 1) === 47) {
              t += 2, h = !0;
              break;
            }
            t++, H(f) && (f === 13 && e.charCodeAt(t) === 10 && t++, a++, l = t);
          }
          return h || (t++, p = 1), o = e.substring(_, t), i = 13;
        }
        return o += String.fromCharCode(d), t++, i = 16;
      case 45:
        if (o += String.fromCharCode(d), t++, t === s || !x(e.charCodeAt(t))) return i = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return o += y(), i = 11;
      default:
        for (; t < s && V(d);) t++, d = e.charCodeAt(t);
        if (n !== t) {
          switch (o = e.substring(n, t), o) {
            case "true":
              return i = 8;
            case "false":
              return i = 9;
            case "null":
              return i = 7;
          }
          return i = 16;
        }
        return o += String.fromCharCode(d), t++, i = 16;
    }
  }
  function V(d) {
    if (pe(d) || H(d)) return !1;
    switch (d) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function ae() {
    let d;
    do d = A(); while (d >= 12 && d <= 15);
    return d;
  }
  return {
    setPosition: k,
    getPosition: () => t,
    scan: r ? ae : A,
    getToken: () => i,
    getTokenValue: () => o,
    getTokenOffset: () => n,
    getTokenLength: () => t - n,
    getTokenStartLine: () => c,
    getTokenStartCharacter: () => n - u,
    getTokenError: () => p
  };
}
function pe(e) {
  return e === 32 || e === 9;
}
function H(e) {
  return e === 10 || e === 13;
}
function x(e) {
  return e >= 48 && e <= 57;
}
var je;
(function (e) {
  e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
})(je || (je = {}));
var lt = new Array(20).fill(0).map((e, r) => " ".repeat(r)),
  j = 200,
  pt = {
    " ": {
      "\n": new Array(j).fill(0).map((e, r) => `
` + " ".repeat(r)),
      "\r": new Array(j).fill(0).map((e, r) => "\r" + " ".repeat(r)),
      "\r\n": new Array(j).fill(0).map((e, r) => `\r
` + " ".repeat(r))
    },
    "	": {
      "\n": new Array(j).fill(0).map((e, r) => `
` + "	".repeat(r)),
      "\r": new Array(j).fill(0).map((e, r) => "\r" + "	".repeat(r)),
      "\r\n": new Array(j).fill(0).map((e, r) => `\r
` + "	".repeat(r))
    }
  };
var Y;
(function (e) {
  e.DEFAULT = {
    allowTrailingComma: !1
  };
})(Y || (Y = {}));
function Ce(e, r) {
  let s = [],
    t = new Object(),
    o,
    n = {
      value: {},
      offset: 0,
      length: 0,
      type: "object",
      parent: void 0
    },
    i = !1;
  function a(c, l, u, p) {
    n.value = c, n.offset = l, n.length = u, n.type = p, n.colonOffset = void 0, o = n;
  }
  try {
    Q(e, {
      onObjectBegin: (c, l) => {
        if (r <= c) throw t;
        o = void 0, i = r > c, s.push("");
      },
      onObjectProperty: (c, l, u) => {
        if (r < l || (a(c, l, u, "property"), s[s.length - 1] = c, r <= l + u)) throw t;
      },
      onObjectEnd: (c, l) => {
        if (r <= c) throw t;
        o = void 0, s.pop();
      },
      onArrayBegin: (c, l) => {
        if (r <= c) throw t;
        o = void 0, s.push(0);
      },
      onArrayEnd: (c, l) => {
        if (r <= c) throw t;
        o = void 0, s.pop();
      },
      onLiteralValue: (c, l, u) => {
        if (r < l || (a(c, l, u, gt(c)), r <= l + u)) throw t;
      },
      onSeparator: (c, l, u) => {
        if (r <= l) throw t;
        if (c === ":" && o && o.type === "property") o.colonOffset = l, i = !1, o = void 0;else if (c === ",") {
          let p = s[s.length - 1];
          typeof p == "number" ? s[s.length - 1] = p + 1 : (i = !0, s[s.length - 1] = ""), o = void 0;
        }
      }
    });
  } catch (c) {
    if (c !== t) throw c;
  }
  return {
    path: s,
    previousNode: o,
    isAtPropertyKey: i,
    matches: c => {
      let l = 0;
      for (let u = 0; l < c.length && u < s.length; u++) if (c[l] === s[u] || c[l] === "*") l++;else if (c[l] !== "**") return !1;
      return l === c.length;
    }
  };
}
function qe(e, r = [], s = Y.DEFAULT) {
  let t = null,
    o = [],
    n = [];
  function i(c) {
    Array.isArray(o) ? o.push(c) : t !== null && (o[t] = c);
  }
  return Q(e, {
    onObjectBegin: () => {
      let c = {};
      i(c), n.push(o), o = c, t = null;
    },
    onObjectProperty: c => {
      t = c;
    },
    onObjectEnd: () => {
      o = n.pop();
    },
    onArrayBegin: () => {
      let c = [];
      i(c), n.push(o), o = c, t = null;
    },
    onArrayEnd: () => {
      o = n.pop();
    },
    onLiteralValue: i,
    onError: (c, l, u) => {
      r.push({
        error: c,
        offset: l,
        length: u
      });
    }
  }, s), o[0];
}
function Q(e, r, s = Y.DEFAULT) {
  let t = X(e, !1),
    o = [],
    n = 0;
  function i(E) {
    return E ? () => n === 0 && E(t.getTokenOffset(), t.getTokenLength(), t.getTokenStartLine(), t.getTokenStartCharacter()) : () => !0;
  }
  function a(E) {
    return E ? w => n === 0 && E(w, t.getTokenOffset(), t.getTokenLength(), t.getTokenStartLine(), t.getTokenStartCharacter()) : () => !0;
  }
  function c(E) {
    return E ? w => n === 0 && E(w, t.getTokenOffset(), t.getTokenLength(), t.getTokenStartLine(), t.getTokenStartCharacter(), () => o.slice()) : () => !0;
  }
  function l(E) {
    return E ? () => {
      n > 0 ? n++ : E(t.getTokenOffset(), t.getTokenLength(), t.getTokenStartLine(), t.getTokenStartCharacter(), () => o.slice()) === !1 && (n = 1);
    } : () => !0;
  }
  function u(E) {
    return E ? () => {
      n > 0 && n--, n === 0 && E(t.getTokenOffset(), t.getTokenLength(), t.getTokenStartLine(), t.getTokenStartCharacter());
    } : () => !0;
  }
  let p = l(r.onObjectBegin),
    T = c(r.onObjectProperty),
    k = u(r.onObjectEnd),
    y = l(r.onArrayBegin),
    ie = u(r.onArrayEnd),
    A = c(r.onLiteralValue),
    V = a(r.onSeparator),
    ae = i(r.onComment),
    d = a(r.onError),
    _ = s && s.disallowComments,
    v = s && s.allowTrailingComma;
  function h() {
    for (;;) {
      let E = t.scan();
      switch (t.getTokenError()) {
        case 4:
          f(14);
          break;
        case 5:
          f(15);
          break;
        case 3:
          f(13);
          break;
        case 1:
          _ || f(11);
          break;
        case 2:
          f(12);
          break;
        case 6:
          f(16);
          break;
      }
      switch (E) {
        case 12:
        case 13:
          _ ? f(10) : ae();
          break;
        case 16:
          f(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return E;
      }
    }
  }
  function f(E, w = [], De = []) {
    if (d(E), w.length + De.length > 0) {
      let J = t.getToken();
      for (; J !== 17;) {
        if (w.indexOf(J) !== -1) {
          h();
          break;
        } else if (De.indexOf(J) !== -1) break;
        J = h();
      }
    }
  }
  function Le(E) {
    let w = t.getTokenValue();
    return E ? A(w) : (T(w), o.push(w)), h(), !0;
  }
  function Yr() {
    switch (t.getToken()) {
      case 11:
        let E = t.getTokenValue(),
          w = Number(E);
        isNaN(w) && (f(2), w = 0), A(w);
        break;
      case 7:
        A(null);
        break;
      case 8:
        A(!0);
        break;
      case 9:
        A(!1);
        break;
      default:
        return !1;
    }
    return h(), !0;
  }
  function Qr() {
    return t.getToken() !== 10 ? (f(3, [], [2, 5]), !1) : (Le(!1), t.getToken() === 6 ? (V(":"), h(), ce() || f(4, [], [2, 5])) : f(5, [], [2, 5]), o.pop(), !0);
  }
  function et() {
    p(), h();
    let E = !1;
    for (; t.getToken() !== 2 && t.getToken() !== 17;) {
      if (t.getToken() === 5) {
        if (E || f(4, [], []), V(","), h(), t.getToken() === 2 && v) break;
      } else E && f(6, [], []);
      Qr() || f(4, [], [2, 5]), E = !0;
    }
    return k(), t.getToken() !== 2 ? f(7, [2], []) : h(), !0;
  }
  function rt() {
    y(), h();
    let E = !0,
      w = !1;
    for (; t.getToken() !== 4 && t.getToken() !== 17;) {
      if (t.getToken() === 5) {
        if (w || f(4, [], []), V(","), h(), t.getToken() === 4 && v) break;
      } else w && f(6, [], []);
      E ? (o.push(0), E = !1) : o[o.length - 1]++, ce() || f(4, [], [4, 5]), w = !0;
    }
    return ie(), E || o.pop(), t.getToken() !== 4 ? f(8, [4], []) : h(), !0;
  }
  function ce() {
    switch (t.getToken()) {
      case 3:
        return rt();
      case 1:
        return et();
      case 10:
        return Le(!0);
      default:
        return Yr();
    }
  }
  return h(), t.getToken() === 17 ? s.allowEmptyContent ? !0 : (f(4, [], []), !1) : ce() ? (t.getToken() !== 17 && f(9, [], []), !0) : (f(4, [], []), !1);
}
function gt(e) {
  switch (typeof e) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      {
        if (e) {
          if (Array.isArray(e)) return "array";
        } else return "null";
        return "object";
      }
    default:
      return "null";
  }
}
var Ne;
(function (e) {
  e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
})(Ne || (Ne = {}));
var Be;
(function (e) {
  e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
})(Be || (Be = {}));
var F = Ce,
  C = qe;
var Ve = Q;
var $e;
(function (e) {
  e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
})($e || ($e = {}));
var m = I(require("vscode"));
var g = I(require("vscode"));
var G = I(require("vscode"));
async function q(e, r, s, t) {
  if (Array.isArray(e)) {
    let n = (t ? G.extensions.all : G.extensions.all.filter(i => !(i.id.startsWith("vscode.") || i.id === "Microsoft.vscode-markdown"))).filter(i => e.indexOf(i.id) === -1);
    if (n.length) return n.map(i => {
      let a = new G.CompletionItem(i.id),
        c = `"${i.id}"${r}`;
      return a.kind = G.CompletionItemKind.Value, a.insertText = c, a.range = s, a.filterText = c, a;
    });
    {
      let i = new G.CompletionItem(G.l10n.t("Example"));
      return i.insertText = '"vscode.csharp"', i.kind = G.CompletionItemKind.Value, i.range = s, [i];
    }
  }
  return [];
}
var He = /\[([^\[\]]*)\]/g,
  ee = class {
    constructor(r) {
      this.document = r;
    }
    async provideCompletionItems(r, s) {
      let t = F(this.document.getText(), this.document.offsetAt(r));
      if (t.path[0] === "window.title") return this.provideWindowTitleCompletionItems(t, r);
      if (t.path[0] === "files.associations") return this.provideFilesAssociationsCompletionItems(t, r);
      if (t.path[0] === "files.exclude" || t.path[0] === "search.exclude" || t.path[0] === "explorer.autoRevealExclude") return this.provideExcludeCompletionItems(t, r);
      if (t.path[0] === "files.defaultLanguage") return this.provideLanguageCompletionItems(t, r);
      if (t.path[0] === "workbench.editor.label.patterns") return this.provideEditorLabelCompletionItems(t, r);
      if (t.path[0] === "settingsSync.ignoredExtensions") {
        let o = [];
        try {
          o = C(this.document.getText())["settingsSync.ignoredExtensions"];
        } catch {}
        let n = this.getReplaceRange(t, r);
        return q(o, "", n, !0);
      }
      if (t.path[0] === "remote.extensionKind" && t.path.length === 2 && t.isAtPropertyKey) {
        let o = [];
        try {
          o = Object.keys(C(this.document.getText())["remote.extensionKind"]);
        } catch {}
        let n = this.getReplaceRange(t, r);
        return q(o, t.previousNode ? "" : `: [
	"ui"
]`, n, !0);
      }
      return t.path[0] === "remote.portsAttributes" && t.path.length === 2 && t.isAtPropertyKey ? this.providePortsAttributesCompletionItem(this.getReplaceRange(t, r)) : this.provideLanguageOverridesCompletionItems(t, r);
    }
    getReplaceRange(r, s) {
      let t = r.previousNode;
      if (t) {
        let o = this.document.positionAt(t.offset),
          n = this.document.positionAt(t.offset + t.length);
        if (o.isBeforeOrEqual(s) && n.isAfterOrEqual(s)) return new g.Range(o, n);
      }
      return new g.Range(s, s);
    }
    isCompletingPropertyValue(r, s) {
      if (r.isAtPropertyKey) return !1;
      let t = r.previousNode;
      if (t) {
        let o = this.document.offsetAt(s);
        return o >= t.offset && o <= t.offset + t.length;
      }
      return !0;
    }
    async provideWindowTitleCompletionItems(r, s) {
      let t = [];
      if (!this.isCompletingPropertyValue(r, s)) return t;
      let o = this.document.getWordRangeAtPosition(s, /\$\{[^"\}]*\}?/);
      (!o || o.start.isEqual(s) || o.end.isEqual(s) && this.document.getText(o).endsWith("}")) && (o = new g.Range(s, s));
      let n = i => {
        let a = "${" + i + "}";
        return r.previousNode ? a : JSON.stringify(a);
      };
      return t.push(this.newSimpleCompletionItem(n("activeEditorShort"), o, g.l10n.t("the file name (e.g. myFile.txt)"))), t.push(this.newSimpleCompletionItem(n("activeEditorMedium"), o, g.l10n.t("the path of the file relative to the workspace folder (e.g. myFolder/myFileFolder/myFile.txt)"))), t.push(this.newSimpleCompletionItem(n("activeEditorLong"), o, g.l10n.t("the full path of the file (e.g. /Users/Development/myFolder/myFileFolder/myFile.txt)"))), t.push(this.newSimpleCompletionItem(n("activeFolderShort"), o, g.l10n.t("the name of the folder the file is contained in (e.g. myFileFolder)"))), t.push(this.newSimpleCompletionItem(n("activeFolderMedium"), o, g.l10n.t("the path of the folder the file is contained in, relative to the workspace folder (e.g. myFolder/myFileFolder)"))), t.push(this.newSimpleCompletionItem(n("activeFolderLong"), o, g.l10n.t("the full path of the folder the file is contained in (e.g. /Users/Development/myFolder/myFileFolder)"))), t.push(this.newSimpleCompletionItem(n("rootName"), o, g.l10n.t("name of the workspace with optional remote name and workspace indicator if applicable (e.g. myFolder, myRemoteFolder [SSH] or myWorkspace (Workspace))"))), t.push(this.newSimpleCompletionItem(n("rootNameShort"), o, g.l10n.t("shortened name of the workspace without suffixes (e.g. myFolder or myWorkspace)"))), t.push(this.newSimpleCompletionItem(n("rootPath"), o, g.l10n.t("file path of the workspace (e.g. /Users/Development/myWorkspace)"))), t.push(this.newSimpleCompletionItem(n("folderName"), o, g.l10n.t("name of the workspace folder the file is contained in (e.g. myFolder)"))), t.push(this.newSimpleCompletionItem(n("folderPath"), o, g.l10n.t("file path of the workspace folder the file is contained in (e.g. /Users/Development/myFolder)"))), t.push(this.newSimpleCompletionItem(n("appName"), o, g.l10n.t("e.g. VS Code"))), t.push(this.newSimpleCompletionItem(n("remoteName"), o, g.l10n.t("e.g. SSH"))), t.push(this.newSimpleCompletionItem(n("dirty"), o, g.l10n.t("an indicator for when the active editor has unsaved changes"))), t.push(this.newSimpleCompletionItem(n("separator"), o, g.l10n.t("a conditional separator (' - ') that only shows when surrounded by variables with values"))), t.push(this.newSimpleCompletionItem(n("activeRepositoryName"), o, g.l10n.t("the name of the active repository (e.g. vscode)"))), t.push(this.newSimpleCompletionItem(n("activeRepositoryBranchName"), o, g.l10n.t("the name of the active branch in the active repository (e.g. main)"))), t.push(this.newSimpleCompletionItem(n("activeEditorState"), o, g.l10n.t("the state of the active editor (e.g. modified)."))), t;
    }
    async provideEditorLabelCompletionItems(r, s) {
      let t = [];
      if (!this.isCompletingPropertyValue(r, s)) return t;
      let o = this.document.getWordRangeAtPosition(s, /\$\{[^"\}]*\}?/);
      (!o || o.start.isEqual(s) || o.end.isEqual(s) && this.document.getText(o).endsWith("}")) && (o = new g.Range(s, s));
      let n = i => {
        let a = "${" + i + "}";
        return r.previousNode ? a : JSON.stringify(a);
      };
      return t.push(this.newSimpleCompletionItem(n("dirname"), o, g.l10n.t("The parent folder name of the editor (e.g. myFileFolder)"))), t.push(this.newSimpleCompletionItem(n("dirname(1)"), o, g.l10n.t("The nth parent folder name of the editor"))), t.push(this.newSimpleCompletionItem(n("filename"), o, g.l10n.t("The file name of the editor without its directory or extension (e.g. myFile)"))), t.push(this.newSimpleCompletionItem(n("extname"), o, g.l10n.t("The file extension of the editor (e.g. txt)"))), t;
    }
    async provideFilesAssociationsCompletionItems(r, s) {
      let t = [];
      if (r.path.length === 2) {
        if (r.path[1] === "") {
          let o = this.getReplaceRange(r, s);
          t.push(this.newSnippetCompletionItem({
            label: g.l10n.t("Files with Extension"),
            documentation: g.l10n.t("Map all files matching the glob pattern in their filename to the language with the given identifier."),
            snippet: r.isAtPropertyKey ? '"*.${1:extension}": "${2:language}"' : '{ "*.${1:extension}": "${2:language}" }',
            range: o
          })), t.push(this.newSnippetCompletionItem({
            label: g.l10n.t("Files with Path"),
            documentation: g.l10n.t("Map all files matching the absolute path glob pattern in their path to the language with the given identifier."),
            snippet: r.isAtPropertyKey ? '"/${1:path to file}/*.${2:extension}": "${3:language}"' : '{ "/${1:path to file}/*.${2:extension}": "${3:language}" }',
            range: o
          }));
        } else if (this.isCompletingPropertyValue(r, s)) return this.provideLanguageCompletionItemsForLanguageOverrides(this.getReplaceRange(r, s));
      }
      return t;
    }
    async provideExcludeCompletionItems(r, s) {
      let t = [];
      if (r.path.length === 1 || r.path.length === 2 && r.path[1] === "") {
        let o = this.getReplaceRange(r, s);
        t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Files by Extension"),
          documentation: g.l10n.t("Match all files of a specific file extension."),
          snippet: r.path.length === 2 ? '"**/*.${1:extension}": true' : '{ "**/*.${1:extension}": true }',
          range: o
        })), t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Files with Multiple Extensions"),
          documentation: g.l10n.t("Match all files with any of the file extensions."),
          snippet: r.path.length === 2 ? '"**/*.{ext1,ext2,ext3}": true' : '{ "**/*.{ext1,ext2,ext3}": true }',
          range: o
        })), t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Files with Siblings by Name"),
          documentation: g.l10n.t("Match files that have siblings with the same name but a different extension."),
          snippet: r.path.length === 2 ? '"**/*.${1:source-extension}": { "when": "$(basename).${2:target-extension}" }' : '{ "**/*.${1:source-extension}": { "when": "$(basename).${2:target-extension}" } }',
          range: o
        })), t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Folder by Name (Top Level)"),
          documentation: g.l10n.t("Match a top level folder with a specific name."),
          snippet: r.path.length === 2 ? '"${1:name}": true' : '{ "${1:name}": true }',
          range: o
        })), t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Folders with Multiple Names (Top Level)"),
          documentation: g.l10n.t("Match multiple top level folders."),
          snippet: r.path.length === 2 ? '"{folder1,folder2,folder3}": true' : '{ "{folder1,folder2,folder3}": true }',
          range: o
        })), t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Folder by Name (Any Location)"),
          documentation: g.l10n.t("Match a folder with a specific name in any location."),
          snippet: r.path.length === 2 ? '"**/${1:name}": true' : '{ "**/${1:name}": true }',
          range: o
        }));
      } else if (r.path.length === 2 && this.isCompletingPropertyValue(r, s)) {
        let o = this.getReplaceRange(r, s);
        t.push(this.newSnippetCompletionItem({
          label: g.l10n.t("Files with Siblings by Name"),
          documentation: g.l10n.t("Match files that have siblings with the same name but a different extension."),
          snippet: '{ "when": "$(basename).${1:extension}" }',
          range: o
        }));
      }
      return t;
    }
    async provideLanguageCompletionItems(r, s) {
      if (r.path.length === 1 && this.isCompletingPropertyValue(r, s)) {
        let t = this.getReplaceRange(r, s),
          o = await g.languages.getLanguages();
        return [this.newSimpleCompletionItem(JSON.stringify("${activeEditorLanguage}"), t, g.l10n.t("Use the language of the currently active text editor if any")), ...o.map(n => this.newSimpleCompletionItem(JSON.stringify(n), t))];
      }
      return [];
    }
    async provideLanguageCompletionItemsForLanguageOverrides(r) {
      let s = await g.languages.getLanguages(),
        t = [];
      for (let o of s) {
        let n = new g.CompletionItem(JSON.stringify(o));
        n.kind = g.CompletionItemKind.Property, n.range = r, t.push(n);
      }
      return t;
    }
    async provideLanguageOverridesCompletionItems(r, s) {
      if (r.path.length === 1 && r.isAtPropertyKey && r.previousNode && typeof r.previousNode.value == "string" && r.previousNode.value.startsWith("[")) {
        let t = this.document.positionAt(r.previousNode.offset + 1),
          o = t.translate(void 0, r.previousNode.value.length),
          n = [],
          i = [],
          a = He.exec(r.previousNode.value),
          c;
        for (; a?.length;) c = new g.Range(this.document.positionAt(r.previousNode.offset + 1 + a.index), this.document.positionAt(r.previousNode.offset + 1 + a.index + a[0].length)), i.push(c), c.contains(s) || n.push(a[1].trim()), a = He.exec(r.previousNode.value);
        let l = c ? c.end : t;
        l.isBefore(o) && i.push(new g.Range(l, o));
        let u = i.find(p => p.contains(s));
        if (u && !u.isEqual(i[0])) {
          let p = await g.languages.getLanguages(),
            T = [];
          for (let k of p) if (!n.includes(k)) {
            let y = new g.CompletionItem(`[${k}]`);
            y.kind = g.CompletionItemKind.Property, y.range = u, T.push(y);
          }
          return T;
        }
      }
      return [];
    }
    providePortsAttributesCompletionItem(r) {
      return [this.newSnippetCompletionItem({
        label: '"3000"',
        documentation: "Single Port Attribute",
        range: r,
        snippet: `
  "\${1:3000}": {
    "label": "\${2:Application}",
    "onAutoForward": "\${3:openPreview}"
  }
`
      }), this.newSnippetCompletionItem({
        label: '"5000-6000"',
        documentation: "Ranged Port Attribute",
        range: r,
        snippet: `
  "\${1:40000-55000}": {
    "onAutoForward": "\${2:ignore}"
  }
`
      }), this.newSnippetCompletionItem({
        label: '".+\\\\/server.js"',
        documentation: "Command Match Port Attribute",
        range: r,
        snippet: `
  "\${1:.+\\\\/server.js}": {
    "label": "\${2:Application}",
    "onAutoForward": "\${3:openPreview}"
  }
`
      })];
    }
    newSimpleCompletionItem(r, s, t, o) {
      let n = new g.CompletionItem(r);
      return n.kind = g.CompletionItemKind.Value, n.detail = t, n.insertText = o || r, n.range = s, n;
    }
    newSnippetCompletionItem(r) {
      let s = new g.CompletionItem(r.label);
      return s.kind = g.CompletionItemKind.Value, s.documentation = r.documentation, s.insertText = new g.SnippetString(r.snippet), s.range = r.range, s;
    }
  };
var O = I(require("vscode")),
  Jr = require("path");
var de = require("https"),
  Xe = require("url"),
  Ye = I(Ze()),
  Qe = require("vscode"),
  me = Gt();
function Gt(e = process.env.HTTPS_PROXY) {
  if (!e) return de.globalAgent;
  try {
    let {
        hostname: r,
        port: s,
        username: t,
        password: o
      } = new Xe.URL(e),
      n = t && o && `${t}:${o}`;
    return (0, Ye.httpsOverHttp)({
      proxy: {
        host: r,
        port: s,
        proxyAuth: n
      }
    });
  } catch (r) {
    return Qe.window.showErrorMessage(`HTTPS_PROXY environment variable ignored: ${r.message}`), de.globalAgent;
  }
}
var Fe = class {
  constructor() {
    this.name = O.l10n.t("GitHub");
    this.description = O.l10n.t("gist");
  }
  getOctokit() {
    return this._octokit || (this._octokit = (async () => {
      let s = (await O.authentication.getSession("github", ["gist", "user:email"], {
          createIfNone: !0
        })).accessToken,
        {
          Octokit: t
        } = await Promise.resolve().then(() => (Re(), Se));
      return new t({
        request: {
          agent: me
        },
        userAgent: "GitHub VSCode",
        auth: `token ${s}`
      });
    })()), this._octokit;
  }
  async saveProfile(r, s) {
    let o = await (await this.getOctokit()).gists.create({
      public: !1,
      files: {
        [r]: {
          content: s
        }
      }
    });
    if (o.data.id && o.data.html_url) {
      let n = O.Uri.parse(o.data.html_url);
      return {
        id: o.data.id,
        link: n
      };
    }
    return null;
  }
  getPublicOctokit() {
    return this._public_octokit || (this._public_octokit = (async () => {
      let {
        Octokit: r
      } = await Promise.resolve().then(() => (Re(), Se));
      return new r({
        request: {
          agent: me
        },
        userAgent: "GitHub VSCode"
      });
    })()), this._public_octokit;
  }
  async readProfile(r) {
    let s = typeof r == "string" ? r : (0, Jr.basename)(r.path),
      t = await this.getPublicOctokit();
    try {
      let o = await t.gists.get({
        gist_id: s
      });
      if (o.data.files) return o.data.files[Object.keys(o.data.files)[0]]?.content ?? null;
    } catch {}
    return null;
  }
};
O.window.registerProfileContentHandler("github", new Fe());
function us(e) {
  e.subscriptions.push(gs()), e.subscriptions.push(...ms()), e.subscriptions.push(Ue("**/launch.json")), e.subscriptions.push(Ue("**/tasks.json")), e.subscriptions.push(Ue("**/*.code-workspace")), e.subscriptions.push(Es());
}
function gs() {
  return m.languages.registerCompletionItemProvider({
    language: "jsonc",
    pattern: "**/settings.json"
  }, {
    provideCompletionItems(e, r, s) {
      return new ee(e).provideCompletionItems(r, s);
    }
  });
}