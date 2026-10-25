function St(e, t = !1) {
  let n = e.length,
    r = 0,
    i = "",
    o = 0,
    s = 16,
    a = 0,
    u = 0,
    l = 0,
    c = 0,
    d = 0;
  function h(k, O) {
    let F = 0,
      M = 0;
    for (; F < k || !O;) {
      let _ = e.charCodeAt(r);
      if (_ >= 48 && _ <= 57) M = M * 16 + _ - 48;else if (_ >= 65 && _ <= 70) M = M * 16 + _ - 65 + 10;else if (_ >= 97 && _ <= 102) M = M * 16 + _ - 97 + 10;else break;
      r++, F++;
    }
    return F < k && (M = -1), M;
  }
  function v(k) {
    r = k, i = "", o = 0, s = 16, d = 0;
  }
  function m() {
    let k = r;
    if (e.charCodeAt(r) === 48) r++;else for (r++; r < e.length && tt(e.charCodeAt(r));) r++;
    if (r < e.length && e.charCodeAt(r) === 46) if (r++, r < e.length && tt(e.charCodeAt(r))) for (r++; r < e.length && tt(e.charCodeAt(r));) r++;else return d = 3, e.substring(k, r);
    let O = r;
    if (r < e.length && (e.charCodeAt(r) === 69 || e.charCodeAt(r) === 101)) if (r++, (r < e.length && e.charCodeAt(r) === 43 || e.charCodeAt(r) === 45) && r++, r < e.length && tt(e.charCodeAt(r))) {
      for (r++; r < e.length && tt(e.charCodeAt(r));) r++;
      O = r;
    } else d = 3;
    return e.substring(k, O);
  }
  function w() {
    let k = "",
      O = r;
    for (;;) {
      if (r >= n) {
        k += e.substring(O, r), d = 2;
        break;
      }
      let F = e.charCodeAt(r);
      if (F === 34) {
        k += e.substring(O, r), r++;
        break;
      }
      if (F === 92) {
        if (k += e.substring(O, r), r++, r >= n) {
          d = 2;
          break;
        }
        switch (e.charCodeAt(r++)) {
          case 34:
            k += '"';
            break;
          case 92:
            k += "\\";
            break;
          case 47:
            k += "/";
            break;
          case 98:
            k += "\b";
            break;
          case 102:
            k += "\f";
            break;
          case 110:
            k += `
`;
            break;
          case 114:
            k += "\r";
            break;
          case 116:
            k += "	";
            break;
          case 117:
            let _ = h(4, !0);
            _ >= 0 ? k += String.fromCharCode(_) : d = 4;
            break;
          default:
            d = 5;
        }
        O = r;
        continue;
      }
      if (F >= 0 && F <= 31) if (wt(F)) {
        k += e.substring(O, r), d = 2;
        break;
      } else d = 6;
      r++;
    }
    return k;
  }
  function T() {
    if (i = "", d = 0, o = r, u = a, c = l, r >= n) return o = n, s = 17;
    let k = e.charCodeAt(r);
    if (Ln(k)) {
      do r++, i += String.fromCharCode(k), k = e.charCodeAt(r); while (Ln(k));
      return s = 15;
    }
    if (wt(k)) return r++, i += String.fromCharCode(k), k === 13 && e.charCodeAt(r) === 10 && (r++, i += `
`), a++, l = r, s = 14;
    switch (k) {
      case 123:
        return r++, s = 1;
      case 125:
        return r++, s = 2;
      case 91:
        return r++, s = 3;
      case 93:
        return r++, s = 4;
      case 58:
        return r++, s = 6;
      case 44:
        return r++, s = 5;
      case 34:
        return r++, i = w(), s = 10;
      case 47:
        let O = r - 1;
        if (e.charCodeAt(r + 1) === 47) {
          for (r += 2; r < n && !wt(e.charCodeAt(r));) r++;
          return i = e.substring(O, r), s = 12;
        }
        if (e.charCodeAt(r + 1) === 42) {
          r += 2;
          let F = n - 1,
            M = !1;
          for (; r < F;) {
            let _ = e.charCodeAt(r);
            if (_ === 42 && e.charCodeAt(r + 1) === 47) {
              r += 2, M = !0;
              break;
            }
            r++, wt(_) && (_ === 13 && e.charCodeAt(r) === 10 && r++, a++, l = r);
          }
          return M || (r++, d = 1), i = e.substring(O, r), s = 13;
        }
        return i += String.fromCharCode(k), r++, s = 16;
      case 45:
        if (i += String.fromCharCode(k), r++, r === n || !tt(e.charCodeAt(r))) return s = 16;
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
        return i += m(), s = 11;
      default:
        for (; r < n && N(k);) r++, k = e.charCodeAt(r);
        if (o !== r) {
          switch (i = e.substring(o, r), i) {
            case "true":
              return s = 8;
            case "false":
              return s = 9;
            case "null":
              return s = 7;
          }
          return s = 16;
        }
        return i += String.fromCharCode(k), r++, s = 16;
    }
  }
  function N(k) {
    if (Ln(k) || wt(k)) return !1;
    switch (k) {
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
  function L() {
    let k;
    do k = T(); while (k >= 12 && k <= 15);
    return k;
  }
  return {
    setPosition: v,
    getPosition: () => r,
    scan: t ? L : T,
    getToken: () => s,
    getTokenValue: () => i,
    getTokenOffset: () => o,
    getTokenLength: () => r - o,
    getTokenStartLine: () => u,
    getTokenStartCharacter: () => o - c,
    getTokenError: () => d
  };
}
function Ln(e) {
  return e === 32 || e === 9;
}
function wt(e) {
  return e === 10 || e === 13;
}
function tt(e) {
  return e >= 48 && e <= 57;
}
var Vr;
(function (e) {
  e[e.lineFeed = 10] = "lineFeed", e[e.carriageReturn = 13] = "carriageReturn", e[e.space = 32] = "space", e[e._0 = 48] = "_0", e[e._1 = 49] = "_1", e[e._2 = 50] = "_2", e[e._3 = 51] = "_3", e[e._4 = 52] = "_4", e[e._5 = 53] = "_5", e[e._6 = 54] = "_6", e[e._7 = 55] = "_7", e[e._8 = 56] = "_8", e[e._9 = 57] = "_9", e[e.a = 97] = "a", e[e.b = 98] = "b", e[e.c = 99] = "c", e[e.d = 100] = "d", e[e.e = 101] = "e", e[e.f = 102] = "f", e[e.g = 103] = "g", e[e.h = 104] = "h", e[e.i = 105] = "i", e[e.j = 106] = "j", e[e.k = 107] = "k", e[e.l = 108] = "l", e[e.m = 109] = "m", e[e.n = 110] = "n", e[e.o = 111] = "o", e[e.p = 112] = "p", e[e.q = 113] = "q", e[e.r = 114] = "r", e[e.s = 115] = "s", e[e.t = 116] = "t", e[e.u = 117] = "u", e[e.v = 118] = "v", e[e.w = 119] = "w", e[e.x = 120] = "x", e[e.y = 121] = "y", e[e.z = 122] = "z", e[e.A = 65] = "A", e[e.B = 66] = "B", e[e.C = 67] = "C", e[e.D = 68] = "D", e[e.E = 69] = "E", e[e.F = 70] = "F", e[e.G = 71] = "G", e[e.H = 72] = "H", e[e.I = 73] = "I", e[e.J = 74] = "J", e[e.K = 75] = "K", e[e.L = 76] = "L", e[e.M = 77] = "M", e[e.N = 78] = "N", e[e.O = 79] = "O", e[e.P = 80] = "P", e[e.Q = 81] = "Q", e[e.R = 82] = "R", e[e.S = 83] = "S", e[e.T = 84] = "T", e[e.U = 85] = "U", e[e.V = 86] = "V", e[e.W = 87] = "W", e[e.X = 88] = "X", e[e.Y = 89] = "Y", e[e.Z = 90] = "Z", e[e.asterisk = 42] = "asterisk", e[e.backslash = 92] = "backslash", e[e.closeBrace = 125] = "closeBrace", e[e.closeBracket = 93] = "closeBracket", e[e.colon = 58] = "colon", e[e.comma = 44] = "comma", e[e.dot = 46] = "dot", e[e.doubleQuote = 34] = "doubleQuote", e[e.minus = 45] = "minus", e[e.openBrace = 123] = "openBrace", e[e.openBracket = 91] = "openBracket", e[e.plus = 43] = "plus", e[e.slash = 47] = "slash", e[e.formFeed = 12] = "formFeed", e[e.tab = 9] = "tab";
})(Vr || (Vr = {}));
var fc = new Array(20).fill(0).map((e, t) => " ".repeat(t)),
  nt = 200,
  pc = {
    " ": {
      "\n": new Array(nt).fill(0).map((e, t) => `
` + " ".repeat(t)),
      "\r": new Array(nt).fill(0).map((e, t) => "\r" + " ".repeat(t)),
      "\r\n": new Array(nt).fill(0).map((e, t) => `\r
` + " ".repeat(t))
    },
    "	": {
      "\n": new Array(nt).fill(0).map((e, t) => `
` + "	".repeat(t)),
      "\r": new Array(nt).fill(0).map((e, t) => "\r" + "	".repeat(t)),
      "\r\n": new Array(nt).fill(0).map((e, t) => `\r
` + "	".repeat(t))
    }
  };
var In;
(function (e) {
  e.DEFAULT = {
    allowTrailingComma: !1
  };
})(In || (In = {}));
function Jr(e, t) {
  let n = [],
    r = new Object(),
    i,
    o = {
      value: {},
      offset: 0,
      length: 0,
      type: "object",
      parent: void 0
    },
    s = !1;
  function a(u, l, c, d) {
    o.value = u, o.offset = l, o.length = c, o.type = d, o.colonOffset = void 0, i = o;
  }
  try {
    Nn(e, {
      onObjectBegin: (u, l) => {
        if (t <= u) throw r;
        i = void 0, s = t > u, n.push("");
      },
      onObjectProperty: (u, l, c) => {
        if (t < l || (a(u, l, c, "property"), n[n.length - 1] = u, t <= l + c)) throw r;
      },
      onObjectEnd: (u, l) => {
        if (t <= u) throw r;
        i = void 0, n.pop();
      },
      onArrayBegin: (u, l) => {
        if (t <= u) throw r;
        i = void 0, n.push(0);
      },
      onArrayEnd: (u, l) => {
        if (t <= u) throw r;
        i = void 0, n.pop();
      },
      onLiteralValue: (u, l, c) => {
        if (t < l || (a(u, l, c, dc(u)), t <= l + c)) throw r;
      },
      onSeparator: (u, l, c) => {
        if (t <= l) throw r;
        if (u === ":" && i && i.type === "property") i.colonOffset = l, s = !1, i = void 0;else if (u === ",") {
          let d = n[n.length - 1];
          typeof d == "number" ? n[n.length - 1] = d + 1 : (s = !0, n[n.length - 1] = ""), i = void 0;
        }
      }
    });
  } catch (u) {
    if (u !== r) throw u;
  }
  return {
    path: n,
    previousNode: i,
    isAtPropertyKey: s,
    matches: u => {
      let l = 0;
      for (let c = 0; l < u.length && c < n.length; c++) if (u[l] === n[c] || u[l] === "*") l++;else if (u[l] !== "**") return !1;
      return l === u.length;
    }
  };
}
function Nn(e, t, n = In.DEFAULT) {
  let r = St(e, !1),
    i = [],
    o = 0;
  function s(A) {
    return A ? () => o === 0 && A(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
  }
  function a(A) {
    return A ? f => o === 0 && A(f, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter()) : () => !0;
  }
  function u(A) {
    return A ? f => o === 0 && A(f, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => i.slice()) : () => !0;
  }
  function l(A) {
    return A ? () => {
      o > 0 ? o++ : A(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter(), () => i.slice()) === !1 && (o = 1);
    } : () => !0;
  }
  function c(A) {
    return A ? () => {
      o > 0 && o--, o === 0 && A(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter());
    } : () => !0;
  }
  let d = l(t.onObjectBegin),
    h = u(t.onObjectProperty),
    v = c(t.onObjectEnd),
    m = l(t.onArrayBegin),
    w = c(t.onArrayEnd),
    T = u(t.onLiteralValue),
    N = a(t.onSeparator),
    L = s(t.onComment),
    k = a(t.onError),
    O = n && n.disallowComments,
    F = n && n.allowTrailingComma;
  function M() {
    for (;;) {
      let A = r.scan();
      switch (r.getTokenError()) {
        case 4:
          _(14);
          break;
        case 5:
          _(15);
          break;
        case 3:
          _(13);
          break;
        case 1:
          O || _(11);
          break;
        case 2:
          _(12);
          break;
        case 6:
          _(16);
          break;
      }
      switch (A) {
        case 12:
        case 13:
          O ? _(10) : L();
          break;
        case 16:
          _(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return A;
      }
    }
  }
  function _(A, f = [], g = []) {
    if (k(A), f.length + g.length > 0) {
      let E = r.getToken();
      for (; E !== 17;) {
        if (f.indexOf(E) !== -1) {
          M();
          break;
        } else if (g.indexOf(E) !== -1) break;
        E = M();
      }
    }
  }
  function b(A) {
    let f = r.getTokenValue();
    return A ? T(f) : (h(f), i.push(f)), M(), !0;
  }
  function x() {
    switch (r.getToken()) {
      case 11:
        let A = r.getTokenValue(),
          f = Number(A);
        isNaN(f) && (_(2), f = 0), T(f);
        break;
      case 7:
        T(null);
        break;
      case 8:
        T(!0);
        break;
      case 9:
        T(!1);
        break;
      default:
        return !1;
    }
    return M(), !0;
  }
  function C() {
    return r.getToken() !== 10 ? (_(3, [], [2, 5]), !1) : (b(!1), r.getToken() === 6 ? (N(":"), M(), S() || _(4, [], [2, 5])) : _(5, [], [2, 5]), i.pop(), !0);
  }
  function p() {
    d(), M();
    let A = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (A || _(4, [], []), N(","), M(), r.getToken() === 2 && F) break;
      } else A && _(6, [], []);
      C() || _(4, [], [2, 5]), A = !0;
    }
    return v(), r.getToken() !== 2 ? _(7, [2], []) : M(), !0;
  }
  function y() {
    m(), M();
    let A = !0,
      f = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (f || _(4, [], []), N(","), M(), r.getToken() === 4 && F) break;
      } else f && _(6, [], []);
      A ? (i.push(0), A = !1) : i[i.length - 1]++, S() || _(4, [], [4, 5]), f = !0;
    }
    return w(), A || i.pop(), r.getToken() !== 4 ? _(8, [4], []) : M(), !0;
  }
  function S() {
    switch (r.getToken()) {
      case 3:
        return y();
      case 1:
        return p();
      case 10:
        return b(!0);
      default:
        return x();
    }
  }
  return M(), r.getToken() === 17 ? n.allowEmptyContent ? !0 : (_(4, [], []), !1) : S() ? (r.getToken() !== 17 && _(9, [], []), !0) : (_(4, [], []), !1);
}
function dc(e) {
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
var Xr = St,
  Ut;
(function (e) {
  e[e.None = 0] = "None", e[e.UnexpectedEndOfComment = 1] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 2] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 3] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 4] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 5] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 6] = "InvalidCharacter";
})(Ut || (Ut = {}));
var De;
(function (e) {
  e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF";
})(De || (De = {}));
var Fn = Jr;
var zr = Nn;
var Kr;
(function (e) {
  e[e.InvalidSymbol = 1] = "InvalidSymbol", e[e.InvalidNumberFormat = 2] = "InvalidNumberFormat", e[e.PropertyNameExpected = 3] = "PropertyNameExpected", e[e.ValueExpected = 4] = "ValueExpected", e[e.ColonExpected = 5] = "ColonExpected", e[e.CommaExpected = 6] = "CommaExpected", e[e.CloseBraceExpected = 7] = "CloseBraceExpected", e[e.CloseBracketExpected = 8] = "CloseBracketExpected", e[e.EndOfFileExpected = 9] = "EndOfFileExpected", e[e.InvalidCommentToken = 10] = "InvalidCommentToken", e[e.UnexpectedEndOfComment = 11] = "UnexpectedEndOfComment", e[e.UnexpectedEndOfString = 12] = "UnexpectedEndOfString", e[e.UnexpectedEndOfNumber = 13] = "UnexpectedEndOfNumber", e[e.InvalidUnicode = 14] = "InvalidUnicode", e[e.InvalidEscapeCharacter = 15] = "InvalidEscapeCharacter", e[e.InvalidCharacter = 16] = "InvalidCharacter";
})(Kr || (Kr = {}));
var ee = require("vscode"),
  Qr = "Visual Studio Code",
  Bt = class {
    constructor(t) {
      this.topRanked = ["twitter", "bootstrap", "angular-1.1.6", "angular-latest", "angulerjs", "d3", "myjquery", "jq", "abcdef1234567890", "jQuery", "jquery-1.11.1", "jquery", "sushi-vanilla-x-data", "font-awsome", "Font-Awesome", "font-awesome", "fontawesome", "html5-boilerplate", "impress.js", "homebrew", "backbone", "moment1", "momentjs", "moment", "linux", "animate.css", "animate-css", "reveal.js", "jquery-file-upload", "blueimp-file-upload", "threejs", "express", "chosen", "normalize-css", "normalize.css", "semantic", "semantic-ui", "Semantic-UI", "modernizr", "underscore", "underscore1", "material-design-icons", "ionic", "chartjs", "Chart.js", "nnnick-chartjs", "select2-ng", "select2-dist", "phantom", "skrollr", "scrollr", "less.js", "leancss", "parser-lib", "hui", "bootstrap-languages", "async", "gulp", "jquery-pjax", "coffeescript", "hammer.js", "ace", "leaflet", "jquery-mobile", "sweetalert", "typeahead.js", "soup", "typehead.js", "sails", "codeigniter2"];
      this.xhr = t;
    }
    getDocumentSelector() {
      return [{
        language: "json",
        scheme: "*",
        pattern: "**/bower.json"
      }, {
        language: "json",
        scheme: "*",
        pattern: "**/.bower.json"
      }];
    }
    isEnabled() {
      return !!ee.workspace.getConfiguration("npm").get("fetchOnlinePackageInfo");
    }
    collectDefaultSuggestions(t, n) {
      let r = {
          name: "${1:name}",
          description: "${2:description}",
          authors: ["${3:author}"],
          version: "${4:1.0.0}",
          main: "${5:pathToMain}",
          dependencies: {}
        },
        i = new ee.CompletionItem(ee.l10n.t("Default bower.json"));
      return i.kind = ee.CompletionItemKind.Class, i.insertText = new ee.SnippetString(JSON.stringify(r, null, "	")), n.add(i), Promise.resolve(null);
    }
    collectPropertySuggestions(t, n, r, i, o, s) {
      if (!this.isEnabled()) return null;
      if (n.matches(["dependencies"]) || n.matches(["devDependencies"])) if (r.length > 0) {
        let a = "https://registry.bower.io/packages/search/" + encodeURIComponent(r);
        return this.xhr({
          url: a,
          headers: {
            agent: Qr
          }
        }).then(u => {
          if (u.status === 200) try {
            let l = JSON.parse(u.responseText);
            if (Array.isArray(l)) {
              let c = l;
              for (let d of c) {
                let h = d.name,
                  v = d.description || "",
                  m = new ee.SnippetString().appendText(JSON.stringify(h));
                i && (m.appendText(": ").appendPlaceholder("latest"), o || m.appendText(","));
                let w = new ee.CompletionItem(h);
                w.kind = ee.CompletionItemKind.Property, w.insertText = m, w.filterText = JSON.stringify(h), w.documentation = v, s.add(w);
              }
              s.setAsIncomplete();
            }
          } catch {} else return s.error(ee.l10n.t("Request to the bower repository failed: {0}", u.responseText)), 0;
        }, u => (s.error(ee.l10n.t("Request to the bower repository failed: {0}", u.responseText)), 0));
      } else return this.topRanked.forEach(a => {
        let u = new ee.SnippetString().appendText(JSON.stringify(a));
        i && (u.appendText(": ").appendPlaceholder("latest"), o || u.appendText(","));
        let l = new ee.CompletionItem(a);
        l.kind = ee.CompletionItemKind.Property, l.insertText = u, l.filterText = JSON.stringify(a), l.documentation = "", s.add(l);
      }), s.setAsIncomplete(), Promise.resolve(null);
      return null;
    }
    collectValueSuggestions(t, n, r) {
      if (!this.isEnabled()) return null;
      if (n.matches(["dependencies", "*"]) || n.matches(["devDependencies", "*"])) {
        let i = new ee.CompletionItem(ee.l10n.t("latest"));
        i.insertText = new ee.SnippetString('"${1:latest}"'), i.filterText = '""', i.kind = ee.CompletionItemKind.Value, i.documentation = "The latest version of the package", r.add(i);
      }
      return null;
    }
    resolveSuggestion(t, n) {
      if (n.kind === ee.CompletionItemKind.Property && n.documentation === "") {
        let r = n.label;
        return typeof r != "string" && (r = r.label), this.getInfo(r).then(i => i ? (n.documentation = i, n) : null);
      }
      return null;
    }
    getInfo(t) {
      let n = "https://registry.bower.io/packages/" + encodeURIComponent(t);
      return this.xhr({
        url: n,
        headers: {
          agent: Qr
        }
      }).then(r => {
        try {
          let i = JSON.parse(r.responseText);
          if (i && i.url) {
            let o = i.url;
            return o.indexOf("git://") === 0 && (o = o.substring(6)), o.length >= 4 && o.substr(o.length - 4) === ".git" && (o = o.substring(0, o.length - 4)), o;
          }
        } catch {}
      }, () => {});
    }
    getInfoContribution(t, n) {
      if (!this.isEnabled()) return null;
      if (n.matches(["dependencies", "*"]) || n.matches(["devDependencies", "*"])) {
        let r = n.path[n.path.length - 1];
        if (typeof r == "string") return this.getInfo(r).then(i => {
          if (i) {
            let o = new ee.MarkdownString();
            return o.appendText(i), [o];
          }
          return null;
        });
      }
      return null;
    }
  };
var K = require("vscode"),
  ni = xe(require("child_process")),
  ri = require("path");
var B = require("vscode"),
  Mn = 60,
  Dn = Mn * 60,
  At = Dn * 24,
  Zr = At * 7,
  ei = At * 30,
  ti = At * 365;
function jn(e, t, n, r) {
  typeof e != "number" && (e = e.getTime());
  let i = Math.round((new Date().getTime() - e) / 1e3);
  if (i < -30) return B.l10n.t("in {0}", jn(new Date().getTime() + i * 1e3, !1));
  if (!r && i < 30) return B.l10n.t("now");
  let o;
  return i < Mn ? (o = i, t ? o === 1 ? n ? B.l10n.t("{0} second ago", o) : B.l10n.t("{0} sec ago", o) : n ? B.l10n.t("{0} seconds ago", o) : B.l10n.t("{0} secs ago", o) : o === 1 ? n ? B.l10n.t("{0} second", o) : B.l10n.t("{0} sec", o) : n ? B.l10n.t("{0} seconds", o) : B.l10n.t("{0} secs", o)) : i < Dn ? (o = Math.floor(i / Mn), t ? o === 1 ? n ? B.l10n.t("{0} minute ago", o) : B.l10n.t("{0} min ago", o) : n ? B.l10n.t("{0} minutes ago", o) : B.l10n.t("{0} mins ago", o) : o === 1 ? n ? B.l10n.t("{0} minute", o) : B.l10n.t("{0} min", o) : n ? B.l10n.t("{0} minutes", o) : B.l10n.t("{0} mins", o)) : i < At ? (o = Math.floor(i / Dn), t ? o === 1 ? n ? B.l10n.t("{0} hour ago", o) : B.l10n.t("{0} hr ago", o) : n ? B.l10n.t("{0} hours ago", o) : B.l10n.t("{0} hrs ago", o) : o === 1 ? n ? B.l10n.t("{0} hour", o) : B.l10n.t("{0} hr", o) : n ? B.l10n.t("{0} hours", o) : B.l10n.t("{0} hrs", o)) : i < Zr ? (o = Math.floor(i / At), t ? o === 1 ? B.l10n.t("{0} day ago", o) : B.l10n.t("{0} days ago", o) : o === 1 ? B.l10n.t("{0} day", o) : B.l10n.t("{0} days", o)) : i < ei ? (o = Math.floor(i / Zr), t ? o === 1 ? n ? B.l10n.t("{0} week ago", o) : B.l10n.t("{0} wk ago", o) : n ? B.l10n.t("{0} weeks ago", o) : B.l10n.t("{0} wks ago", o) : o === 1 ? n ? B.l10n.t("{0} week", o) : B.l10n.t("{0} wk", o) : n ? B.l10n.t("{0} weeks", o) : B.l10n.t("{0} wks", o)) : i < ti ? (o = Math.floor(i / ei), t ? o === 1 ? n ? B.l10n.t("{0} month ago", o) : B.l10n.t("{0} mo ago", o) : n ? B.l10n.t("{0} months ago", o) : B.l10n.t("{0} mos ago", o) : o === 1 ? n ? B.l10n.t("{0} month", o) : B.l10n.t("{0} mo", o) : n ? B.l10n.t("{0} months", o) : B.l10n.t("{0} mos", o)) : (o = Math.floor(i / ti), t ? o === 1 ? n ? B.l10n.t("{0} year ago", o) : B.l10n.t("{0} yr ago", o) : n ? B.l10n.t("{0} years ago", o) : B.l10n.t("{0} yrs ago", o) : o === 1 ? n ? B.l10n.t("{0} year", o) : B.l10n.t("{0} yr", o) : n ? B.l10n.t("{0} years", o) : B.l10n.t("{0} yrs", o));
}
var bc = 40,
  Hn = "Visual Studio Code",
  Gt = class {
    constructor(t, n) {
      this.xhr = t;
      this.npmCommandPath = n;
      this.mostDependedOn = ["lodash", "async", "underscore", "request", "commander", "express", "debug", "chalk", "colors", "q", "coffee-script", "mkdirp", "optimist", "through2", "yeoman-generator", "moment", "bluebird", "glob", "gulp-util", "minimist", "cheerio", "pug", "redis", "node-uuid", "socket", "io", "uglify-js", "winston", "through", "fs-extra", "handlebars", "body-parser", "rimraf", "mime", "semver", "mongodb", "jquery", "grunt", "connect", "yosay", "underscore", "string", "xml2js", "ejs", "mongoose", "marked", "extend", "mocha", "superagent", "js-yaml", "xtend", "shelljs", "gulp", "yargs", "browserify", "minimatch", "react", "less", "prompt", "inquirer", "ws", "event-stream", "inherits", "mysql", "esprima", "jsdom", "stylus", "when", "readable-stream", "aws-sdk", "concat-stream", "chai", "Thenable", "wrench"];
      this.knownScopes = ["@types", "@angular", "@babel", "@nuxtjs", "@vue", "@bazel"];
    }
    getDocumentSelector() {
      return [{
        language: "json",
        scheme: "*",
        pattern: "**/package.json"
      }];
    }
    collectDefaultSuggestions(t, n) {
      let r = {
          name: "${1:name}",
          description: "${2:description}",
          authors: "${3:author}",
          version: "${4:1.0.0}",
          main: "${5:pathToMain}",
          dependencies: {}
        },
        i = new K.CompletionItem(K.l10n.t("Default package.json"));
      return i.kind = K.CompletionItemKind.Module, i.insertText = new K.SnippetString(JSON.stringify(r, null, "	")), n.add(i), Promise.resolve(null);
    }
    isEnabled() {
      return this.npmCommandPath || this.onlineEnabled();
    }
    onlineEnabled() {
      return !!K.workspace.getConfiguration("npm").get("fetchOnlinePackageInfo");
    }
    collectPropertySuggestions(t, n, r, i, o, s) {
      if (!this.isEnabled()) return null;
      if (n.matches(["dependencies"]) || n.matches(["devDependencies"]) || n.matches(["optionalDependencies"]) || n.matches(["peerDependencies"])) {
        let a;
        if (r.length > 0) {
          if (r[0] === "@") {
            if (r.indexOf("/") !== -1) return this.collectScopedPackages(r, i, o, s);
            for (let u of this.knownScopes) {
              let l = new K.CompletionItem(u);
              l.kind = K.CompletionItemKind.Property, l.insertText = new K.SnippetString().appendText(`"${u}/`).appendTabstop().appendText('"'), l.filterText = JSON.stringify(u), l.documentation = "", l.command = {
                title: "",
                command: "editor.action.triggerSuggest"
              }, s.add(l);
            }
            s.setAsIncomplete();
          }
          return a = `https://registry.npmjs.org/-/v1/search?size=${bc}&text=${encodeURIComponent(r)}`, this.xhr({
            url: a,
            headers: {
              agent: Hn
            }
          }).then(u => {
            if (u.status === 200) {
              try {
                let l = JSON.parse(u.responseText);
                if (l && l.objects && Array.isArray(l.objects)) {
                  let c = l.objects;
                  for (let d of c) this.processPackage(d.package, i, o, s);
                }
              } catch {}
              s.setAsIncomplete();
            } else return s.error(K.l10n.t("Request to the NPM repository failed: {0}", u.responseText)), 0;
          }, u => (s.error(K.l10n.t("Request to the NPM repository failed: {0}", u.responseText)), 0));
        } else return this.mostDependedOn.forEach(u => {
          let l = new K.SnippetString().appendText(JSON.stringify(u));
          i && (l.appendText(': "').appendTabstop().appendText('"'), o || l.appendText(","));
          let c = new K.CompletionItem(u);
          c.kind = K.CompletionItemKind.Property, c.insertText = l, c.filterText = JSON.stringify(u), c.documentation = "", s.add(c);
        }), this.collectScopedPackages(r, i, o, s), s.setAsIncomplete(), Promise.resolve(null);
      }
      return null;
    }
    collectScopedPackages(t, n, r, i) {
      let o = t.split("/");
      if (o.length === 2 && o[0].length > 1) {
        let s = o[0].substr(1),
          a = o[1];
        a.length < 4 && (a = "");
        let u = `https://registry.npmjs.com/-/v1/search?text=scope:${s}%20${a}&size=250`;
        return this.xhr({
          url: u,
          headers: {
            agent: Hn
          }
        }).then(l => {
          if (l.status === 200) {
            try {
              let c = JSON.parse(l.responseText);
              if (c && Array.isArray(c.objects)) {
                let d = c.objects;
                for (let h of d) this.processPackage(h.package, n, r, i);
              }
            } catch {}
            i.setAsIncomplete();
          } else i.error(K.l10n.t("Request to the NPM repository failed: {0}", l.responseText));
          return null;
        });
      }
      return Promise.resolve(null);
    }
    async collectValueSuggestions(t, n, r) {
      if (!this.isEnabled()) return null;
      if (n.matches(["dependencies", "*"]) || n.matches(["devDependencies", "*"]) || n.matches(["optionalDependencies", "*"]) || n.matches(["peerDependencies", "*"])) {
        let i = n.path[n.path.length - 1];
        if (typeof i == "string") {
          let o = await this.fetchPackageInfo(i, t);
          if (o && o.version) {
            let s = JSON.stringify(o.version),
              a = new K.CompletionItem(s);
            a.kind = K.CompletionItemKind.Property, a.insertText = s, a.documentation = K.l10n.t("The currently latest version of the package"), r.add(a), s = JSON.stringify("^" + o.version), a = new K.CompletionItem(s), a.kind = K.CompletionItemKind.Property, a.insertText = s, a.documentation = K.l10n.t("Matches the most recent major version (1.x.x)"), r.add(a), s = JSON.stringify("~" + o.version), a = new K.CompletionItem(s), a.kind = K.CompletionItemKind.Property, a.insertText = s, a.documentation = K.l10n.t("Matches the most recent minor version (1.2.x)"), r.add(a);
          }
        }
      }
      return null;
    }
    getDocumentation(t, n, r, i) {
      let o = new K.MarkdownString();
      return t && o.appendText(t), n && (o.appendText(`

`), o.appendText(r ? K.l10n.t("Latest version: {0} published {1}", n, jn(Date.parse(r), !0, !0)) : K.l10n.t("Latest version: {0}", n))), i && (o.appendText(`

`), o.appendText(i)), o;
    }
    resolveSuggestion(t, n) {
      if (n.kind === K.CompletionItemKind.Property && !n.documentation) {
        let r = n.label;
        return typeof r != "string" && (r = r.label), this.fetchPackageInfo(r, t).then(i => i ? (n.documentation = this.getDocumentation(i.description, i.version, i.time, i.homepage), n) : null);
      }
      return null;
    }
    isValidNPMName(t) {
      if (!t || t.length > 214 || t.match(/^[-_.\s]/)) return !1;
      let n = t.match(/^(?:@([^/~\s)('!*]+?)[/])?([^/~)('!*\s]+?)$/);
      if (n) {
        let r = n[1];
        if (r && encodeURIComponent(r) !== r) return !1;
        let i = n[2];
        return encodeURIComponent(i) === i;
      }
      return !1;
    }
    async fetchPackageInfo(t, n) {
      if (!this.isValidNPMName(t)) return;
      let r;
      return this.npmCommandPath && (r = await this.npmView(this.npmCommandPath, t, n)), !r && this.onlineEnabled() && (r = await this.npmjsView(t)), r;
    }
    npmView(t, n, r) {
      return new Promise((i, o) => {
        let s = ["view", "--json", "--", n, "description", "dist-tags.latest", "homepage", "version", "time"],
          a = r && r.scheme === "file" ? (0, ri.dirname)(r.fsPath) : void 0,
          u = {
            ...process.env,
            COREPACK_ENABLE_AUTO_PIN: "0",
            COREPACK_ENABLE_PROJECT_SPEC: "0"
          },
          l = {
            cwd: a,
            env: u,
            encoding: "utf8"
          },
          c = t;
        process.platform === "win32" && (l = {
          cwd: a,
          env: u,
          encoding: "utf8",
          shell: !0
        }, c = `"${t}"`), ni.execFile(c, s, l, (d, h) => {
          if (!d) try {
            let v = JSON.parse(h),
              m = v["dist-tags.latest"] || v.version;
            i({
              description: v.description,
              version: m,
              time: v.time?.[m],
              homepage: v.homepage
            });
            return;
          } catch {}
          i(void 0);
        });
      });
    }
    async npmjsView(t) {
      let n = "https://registry.npmjs.org/" + encodeURIComponent(t);
      try {
        let r = await this.xhr({
            url: n,
            headers: {
              agent: Hn
            }
          }),
          i = JSON.parse(r.responseText),
          o = i["dist-tags"]?.latest || Object.keys(i.versions).pop() || "";
        return {
          description: i.description || "",
          version: o,
          time: i.time?.[o],
          homepage: i.homepage || ""
        };
      } catch {}
    }
    getInfoContribution(t, n) {
      if (!this.isEnabled()) return null;
      if (n.matches(["dependencies", "*"]) || n.matches(["devDependencies", "*"]) || n.matches(["optionalDependencies", "*"]) || n.matches(["peerDependencies", "*"])) {
        let r = n.path[n.path.length - 1];
        if (typeof r == "string") return this.fetchPackageInfo(r, t).then(i => i ? [this.getDocumentation(i.description, i.version, i.time, i.homepage)] : null);
      }
      return null;
    }
    processPackage(t, n, r, i) {
      if (t && t.name) {
        let o = t.name,
          s = new K.SnippetString().appendText(JSON.stringify(o));
        n && (s.appendText(': "'), t.version ? s.appendVariable("version", t.version) : s.appendTabstop(), s.appendText('"'), r || s.appendText(","));
        let a = new K.CompletionItem(o);
        a.kind = K.CompletionItemKind.Property, a.insertText = s, a.filterText = JSON.stringify(o), a.documentation = this.getDocumentation(t.description, t.version, void 0, t?.links?.homepage), i.add(a);
      }
    }
  };
var Se = require("vscode");
function ii(e, t) {
  let n = [new Gt(e, t), new Bt(e)],
    r = [];
  return n.forEach(i => {
    let o = i.getDocumentSelector();
    r.push(Se.languages.registerCompletionItemProvider(o, new $n(i), '"', ":")), r.push(Se.languages.registerHoverProvider(o, new qn(i)));
  }), Se.Disposable.from(...r);
}