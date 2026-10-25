function bn(e, t) {
  t === void 0 && (t = !1);
  var n = e.length,
    r = 0,
    i = "",
    o = 0,
    s = 16,
    a = 0,
    l = 0,
    u = 0,
    c = 0,
    f = 0;
  function y(b, E) {
    for (var k = 0, w = 0; k < b || !E;) {
      var $ = e.charCodeAt(r);
      if ($ >= 48 && $ <= 57) w = w * 16 + $ - 48;else if ($ >= 65 && $ <= 70) w = w * 16 + $ - 65 + 10;else if ($ >= 97 && $ <= 102) w = w * 16 + $ - 97 + 10;else break;
      r++, k++;
    }
    return k < b && (w = -1), w;
  }
  function g(b) {
    r = b, i = "", o = 0, s = 16, f = 0;
  }
  function R() {
    var b = r;
    if (e.charCodeAt(r) === 48) r++;else for (r++; r < e.length && ct(e.charCodeAt(r));) r++;
    if (r < e.length && e.charCodeAt(r) === 46) if (r++, r < e.length && ct(e.charCodeAt(r))) for (r++; r < e.length && ct(e.charCodeAt(r));) r++;else return f = 3, e.substring(b, r);
    var E = r;
    if (r < e.length && (e.charCodeAt(r) === 69 || e.charCodeAt(r) === 101)) if (r++, (r < e.length && e.charCodeAt(r) === 43 || e.charCodeAt(r) === 45) && r++, r < e.length && ct(e.charCodeAt(r))) {
      for (r++; r < e.length && ct(e.charCodeAt(r));) r++;
      E = r;
    } else f = 3;
    return e.substring(b, E);
  }
  function P() {
    for (var b = "", E = r;;) {
      if (r >= n) {
        b += e.substring(E, r), f = 2;
        break;
      }
      var k = e.charCodeAt(r);
      if (k === 34) {
        b += e.substring(E, r), r++;
        break;
      }
      if (k === 92) {
        if (b += e.substring(E, r), r++, r >= n) {
          f = 2;
          break;
        }
        var w = e.charCodeAt(r++);
        switch (w) {
          case 34:
            b += '"';
            break;
          case 92:
            b += "\\";
            break;
          case 47:
            b += "/";
            break;
          case 98:
            b += "\b";
            break;
          case 102:
            b += "\f";
            break;
          case 110:
            b += `
`;
            break;
          case 114:
            b += "\r";
            break;
          case 116:
            b += "	";
            break;
          case 117:
            var $ = y(4, !0);
            $ >= 0 ? b += String.fromCharCode($) : f = 4;
            break;
          default:
            f = 5;
        }
        E = r;
        continue;
      }
      if (k >= 0 && k <= 31) if (_t(k)) {
        b += e.substring(E, r), f = 2;
        break;
      } else f = 6;
      r++;
    }
    return b;
  }
  function I() {
    if (i = "", f = 0, o = r, l = a, c = u, r >= n) return o = n, s = 17;
    var b = e.charCodeAt(r);
    if (ui(b)) {
      do r++, i += String.fromCharCode(b), b = e.charCodeAt(r); while (ui(b));
      return s = 15;
    }
    if (_t(b)) return r++, i += String.fromCharCode(b), b === 13 && e.charCodeAt(r) === 10 && (r++, i += `
`), a++, u = r, s = 14;
    switch (b) {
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
        return r++, i = P(), s = 10;
      case 47:
        var E = r - 1;
        if (e.charCodeAt(r + 1) === 47) {
          for (r += 2; r < n && !_t(e.charCodeAt(r));) r++;
          return i = e.substring(E, r), s = 12;
        }
        if (e.charCodeAt(r + 1) === 42) {
          r += 2;
          for (var k = n - 1, w = !1; r < k;) {
            var $ = e.charCodeAt(r);
            if ($ === 42 && e.charCodeAt(r + 1) === 47) {
              r += 2, w = !0;
              break;
            }
            r++, _t($) && ($ === 13 && e.charCodeAt(r) === 10 && r++, a++, u = r);
          }
          return w || (r++, f = 1), i = e.substring(E, r), s = 13;
        }
        return i += String.fromCharCode(b), r++, s = 16;
      case 45:
        if (i += String.fromCharCode(b), r++, r === n || !ct(e.charCodeAt(r))) return s = 16;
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
        return i += R(), s = 11;
      default:
        for (; r < n && O(b);) r++, b = e.charCodeAt(r);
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
        return i += String.fromCharCode(b), r++, s = 16;
    }
  }
  function O(b) {
    if (ui(b) || _t(b)) return !1;
    switch (b) {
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
  function A() {
    var b;
    do b = I(); while (b >= 12 && b <= 15);
    return b;
  }
  return {
    setPosition: g,
    getPosition: function () {
      return r;
    },
    scan: t ? A : I,
    getToken: function () {
      return s;
    },
    getTokenValue: function () {
      return i;
    },
    getTokenOffset: function () {
      return o;
    },
    getTokenLength: function () {
      return r - o;
    },
    getTokenStartLine: function () {
      return l;
    },
    getTokenStartCharacter: function () {
      return o - c;
    },
    getTokenError: function () {
      return f;
    }
  };
}
function ui(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function _t(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function ct(e) {
  return e >= 48 && e <= 57;
}
var vn = re(() => {
  "use strict";
});
var ci = re(() => {
  "use strict";

  vn();
});
function Xs(e, t, n) {
  t === void 0 && (t = []), n === void 0 && (n = yn.DEFAULT);
  var r = null,
    i = [],
    o = [];
  function s(l) {
    Array.isArray(i) ? i.push(l) : r !== null && (i[r] = l);
  }
  var a = {
    onObjectBegin: function () {
      var l = {};
      s(l), o.push(i), i = l, r = null;
    },
    onObjectProperty: function (l) {
      r = l;
    },
    onObjectEnd: function () {
      i = o.pop();
    },
    onArrayBegin: function () {
      var l = [];
      s(l), o.push(i), i = l, r = null;
    },
    onArrayEnd: function () {
      i = o.pop();
    },
    onLiteralValue: s,
    onError: function (l, u, c) {
      t.push({
        error: l,
        offset: u,
        length: c
      });
    }
  };
  return Ys(e, a, n), i[0];
}
function Ys(e, t, n) {
  n === void 0 && (n = yn.DEFAULT);
  var r = bn(e, !1);
  function i(L) {
    return L ? function () {
      return L(r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter());
    } : function () {
      return !0;
    };
  }
  function o(L) {
    return L ? function (F) {
      return L(F, r.getTokenOffset(), r.getTokenLength(), r.getTokenStartLine(), r.getTokenStartCharacter());
    } : function () {
      return !0;
    };
  }
  var s = i(t.onObjectBegin),
    a = o(t.onObjectProperty),
    l = i(t.onObjectEnd),
    u = i(t.onArrayBegin),
    c = i(t.onArrayEnd),
    f = o(t.onLiteralValue),
    y = o(t.onSeparator),
    g = i(t.onComment),
    R = o(t.onError),
    P = n && n.disallowComments,
    I = n && n.allowTrailingComma;
  function O() {
    for (;;) {
      var L = r.scan();
      switch (r.getTokenError()) {
        case 4:
          A(14);
          break;
        case 5:
          A(15);
          break;
        case 3:
          A(13);
          break;
        case 1:
          P || A(11);
          break;
        case 2:
          A(12);
          break;
        case 6:
          A(16);
          break;
      }
      switch (L) {
        case 12:
        case 13:
          P ? A(10) : g();
          break;
        case 16:
          A(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return L;
      }
    }
  }
  function A(L, F, x) {
    if (F === void 0 && (F = []), x === void 0 && (x = []), R(L), F.length + x.length > 0) for (var p = r.getToken(); p !== 17;) {
      if (F.indexOf(p) !== -1) {
        O();
        break;
      } else if (x.indexOf(p) !== -1) break;
      p = O();
    }
  }
  function b(L) {
    var F = r.getTokenValue();
    return L ? f(F) : a(F), O(), !0;
  }
  function E() {
    switch (r.getToken()) {
      case 11:
        var L = r.getTokenValue(),
          F = Number(L);
        isNaN(F) && (A(2), F = 0), f(F);
        break;
      case 7:
        f(null);
        break;
      case 8:
        f(!0);
        break;
      case 9:
        f(!1);
        break;
      default:
        return !1;
    }
    return O(), !0;
  }
  function k() {
    return r.getToken() !== 10 ? (A(3, [], [2, 5]), !1) : (b(!1), r.getToken() === 6 ? (y(":"), O(), j() || A(4, [], [2, 5])) : A(5, [], [2, 5]), !0);
  }
  function w() {
    s(), O();
    for (var L = !1; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (L || A(4, [], []), y(","), O(), r.getToken() === 2 && I) break;
      } else L && A(6, [], []);
      k() || A(4, [], [2, 5]), L = !0;
    }
    return l(), r.getToken() !== 2 ? A(7, [2], []) : O(), !0;
  }
  function $() {
    u(), O();
    for (var L = !1; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (L || A(4, [], []), y(","), O(), r.getToken() === 4 && I) break;
      } else L && A(6, [], []);
      j() || A(4, [], [4, 5]), L = !0;
    }
    return c(), r.getToken() !== 4 ? A(8, [4], []) : O(), !0;
  }
  function j() {
    switch (r.getToken()) {
      case 3:
        return $();
      case 1:
        return w();
      case 10:
        return b(!0);
      default:
        return E();
    }
  }
  return O(), r.getToken() === 17 ? n.allowEmptyContent ? !0 : (A(4, [], []), !1) : j() ? (r.getToken() !== 17 && A(9, [], []), !0) : (A(4, [], []), !1);
}
var yn,
  fi = re(() => {
    "use strict";

    vn();
    (function (e) {
      e.DEFAULT = {
        allowTrailingComma: !1
      };
    })(yn || (yn = {}));
  });
var Zs = re(() => {
  "use strict";

  ci();
  fi();
});
function ea(e) {
  switch (e) {
    case 1:
      return "InvalidSymbol";
    case 2:
      return "InvalidNumberFormat";
    case 3:
      return "PropertyNameExpected";
    case 4:
      return "ValueExpected";
    case 5:
      return "ColonExpected";
    case 6:
      return "CommaExpected";
    case 7:
      return "CloseBraceExpected";
    case 8:
      return "CloseBracketExpected";
    case 9:
      return "EndOfFileExpected";
    case 10:
      return "InvalidCommentToken";
    case 11:
      return "UnexpectedEndOfComment";
    case 12:
      return "UnexpectedEndOfString";
    case 13:
      return "UnexpectedEndOfNumber";
    case 14:
      return "InvalidUnicode";
    case 15:
      return "InvalidEscapeCharacter";
    case 16:
      return "InvalidCharacter";
  }
  return "<unknown ParseErrorCode>";
}
var Ks,
  ta = re(() => {
    "use strict";

    ci();
    Zs();
    vn();
    fi();
    Ks = Xs;
  });