var jH = y(fn => {
  "use strict";

  fn.isInteger = r => typeof r == "number" ? Number.isInteger(r) : typeof r == "string" && r.trim() !== "" ? Number.isInteger(Number(r)) : !1;
  fn.find = (r, e) => r.nodes.find(t => t.type === e);
  fn.exceedsLimit = (r, e, t = 1, n) => n === !1 || !fn.isInteger(r) || !fn.isInteger(e) ? !1 : (Number(e) - Number(r)) / Number(t) >= n;
  fn.escapeNode = (r, e = 0, t) => {
    let n = r.nodes[e];
    n && (t && n.type === t || n.type === "open" || n.type === "close") && n.escaped !== !0 && (n.value = "\\" + n.value, n.escaped = !0);
  };
  fn.encloseBrace = r => r.type !== "brace" || r.commas >> 0 + r.ranges >> 0 ? !1 : (r.invalid = !0, !0);
  fn.isInvalidBrace = r => r.type !== "brace" ? !1 : r.invalid === !0 || r.dollar ? !0 : !(r.commas >> 0 + r.ranges >> 0) || r.open !== !0 || r.close !== !0 ? (r.invalid = !0, !0) : !1;
  fn.isOpenOrClose = r => r.type === "open" || r.type === "close" ? !0 : r.open === !0 || r.close === !0;
  fn.reduce = r => r.reduce((e, t) => (t.type === "text" && e.push(t.value), t.type === "range" && (t.type = "text"), e), []);
  fn.flatten = (...r) => {
    let e = [],
      t = n => {
        for (let i = 0; i < n.length; i++) {
          let o = n[i];
          if (Array.isArray(o)) {
            t(o);
            continue;
          }
          o !== void 0 && e.push(o);
        }
        return e;
      };
    return t(r), e;
  };
});
var VH = y((Ole, G$) => {
  "use strict";

  var q$ = jH();
  G$.exports = (r, e = {}) => {
    let t = (n, i = {}) => {
      let o = e.escapeInvalid && q$.isInvalidBrace(i),
        s = n.invalid === !0 && e.escapeInvalid === !0,
        a = "";
      if (n.value) return (o || s) && q$.isOpenOrClose(n) ? "\\" + n.value : n.value;
      if (n.value) return n.value;
      if (n.nodes) for (let c of n.nodes) a += t(c);
      return a;
    };
    return t(r);
  };
});
var X$ = y((Nle, K$) => {
  "use strict";

  K$.exports = function (r) {
    return typeof r == "number" ? r - r === 0 : typeof r == "string" && r.trim() !== "" ? Number.isFinite ? Number.isFinite(+r) : isFinite(+r) : !1;
  };
});
var nk = y((Fle, rk) => {
  "use strict";

  var z$ = X$(),
    Ea = (r, e, t) => {
      if (z$(r) === !1) throw new TypeError("toRegexRange: expected the first argument to be a number");
      if (e === void 0 || r === e) return String(r);
      if (z$(e) === !1) throw new TypeError("toRegexRange: expected the second argument to be a number.");
      let n = {
        relaxZeros: !0,
        ...t
      };
      typeof n.strictZeros == "boolean" && (n.relaxZeros = n.strictZeros === !1);
      let i = String(n.relaxZeros),
        o = String(n.shorthand),
        s = String(n.capture),
        a = String(n.wrap),
        c = r + ":" + e + "=" + i + o + s + a;
      if (Ea.cache.hasOwnProperty(c)) return Ea.cache[c].result;
      let u = Math.min(r, e),
        l = Math.max(r, e);
      if (Math.abs(u - l) === 1) {
        let H = r + "|" + e;
        return n.capture ? `(${H})` : n.wrap === !1 ? H : `(?:${H})`;
      }
      let p = tk(r) || tk(e),
        d = {
          min: r,
          max: e,
          a: u,
          b: l
        },
        f = [],
        h = [];
      if (p && (d.isPadded = p, d.maxLen = String(d.max).length), u < 0) {
        let H = l < 0 ? Math.abs(l) : 1;
        h = J$(H, Math.abs(u), d, n), u = d.a = 0;
      }
      return l >= 0 && (f = J$(u, l, d, n)), d.negatives = h, d.positives = f, d.result = H6(h, f, n), n.capture === !0 ? d.result = `(${d.result})` : n.wrap !== !1 && f.length + h.length > 1 && (d.result = `(?:${d.result})`), Ea.cache[c] = d, d.result;
    };
  function H6(r, e, t) {
    let n = TA(r, e, "-", !1, t) || [],
      i = TA(e, r, "", !1, t) || [],
      o = TA(r, e, "-?", !0, t) || [];
    return n.concat(o).concat(i).join("|");
  }
  function g6(r, e) {
    let t = 1,
      n = 1,
      i = Q$(r, t),
      o = new Set([e]);
    for (; r <= i && i <= e;) o.add(i), t += 1, i = Q$(r, t);
    for (i = Z$(e + 1, n) - 1; r < i && i <= e;) o.add(i), n += 1, i = Z$(e + 1, n) - 1;
    return o = [...o], o.sort(v6), o;
  }
  function y6(r, e, t) {
    if (r === e) return {
      pattern: r,
      count: [],
      digits: 0
    };
    let n = b6(r, e),
      i = n.length,
      o = "",
      s = 0;
    for (let a = 0; a < i; a++) {
      let [c, u] = n[a];
      c === u ? o += c : c !== "0" || u !== "9" ? o += I6(c, u, t) : s++;
    }
    return s && (o += t.shorthand === !0 ? "\\d" : "[0-9]"), {
      pattern: o,
      count: [s],
      digits: i
    };
  }
  function J$(r, e, t, n) {
    let i = g6(r, e),
      o = [],
      s = r,
      a;
    for (let c = 0; c < i.length; c++) {
      let u = i[c],
        l = y6(String(s), String(u), n),
        p = "";
      if (!t.isPadded && a && a.pattern === l.pattern) {
        a.count.length > 1 && a.count.pop(), a.count.push(l.count[0]), a.string = a.pattern + ek(a.count), s = u + 1;
        continue;
      }
      t.isPadded && (p = w6(u, t, n)), l.string = p + l.pattern + ek(l.count), o.push(l), s = u + 1, a = l;
    }
    return o;
  }
  function TA(r, e, t, n, i) {
    let o = [];
    for (let s of r) {
      let {
        string: a
      } = s;
      !n && !Y$(e, "string", a) && o.push(t + a), n && Y$(e, "string", a) && o.push(t + a);
    }
    return o;
  }
  function b6(r, e) {
    let t = [];
    for (let n = 0; n < r.length; n++) t.push([r[n], e[n]]);
    return t;
  }
  function v6(r, e) {
    return r > e ? 1 : e > r ? -1 : 0;
  }
  function Y$(r, e, t) {
    return r.some(n => n[e] === t);
  }
  function Q$(r, e) {
    return Number(String(r).slice(0, -e) + "9".repeat(e));
  }
  function Z$(r, e) {
    return r - r % Math.pow(10, e);
  }
  function ek(r) {
    let [e = 0, t = ""] = r;
    return t || e > 1 ? `{${e + (t ? "," + t : "")}}` : "";
  }
  function I6(r, e, t) {
    return `[${r}${e - r === 1 ? "" : "-"}${e}]`;
  }
  function tk(r) {
    return /^-?(0+)\d/.test(r);
  }
  function w6(r, e, t) {
    if (!e.isPadded) return r;
    let n = Math.abs(e.maxLen - String(r).length),
      i = t.relaxZeros !== !1;
    switch (n) {
      case 0:
        return "";
      case 1:
        return i ? "0?" : "0";
      case 2:
        return i ? "0{0,2}" : "00";
      default:
        return i ? `0{0,${n}}` : `0{${n}}`;
    }
  }
  Ea.cache = {};
  Ea.clearCache = () => Ea.cache = {};
  rk.exports = Ea;
});
var RA = y((Ble, lk) => {
  "use strict";

  var A6 = require("util"),
    ok = nk(),
    ik = r => r !== null && typeof r == "object" && !Array.isArray(r),
    _6 = r => e => r === !0 ? Number(e) : String(e),
    $A = r => typeof r == "number" || typeof r == "string" && r !== "",
    Td = r => Number.isInteger(+r),
    kA = r => {
      let e = `${r}`,
        t = -1;
      if (e[0] === "-" && (e = e.slice(1)), e === "0") return !1;
      for (; e[++t] === "0";);
      return t > 0;
    },
    S6 = (r, e, t) => typeof r == "string" || typeof e == "string" ? !0 : t.stringify === !0,
    E6 = (r, e, t) => {
      if (e > 0) {
        let n = r[0] === "-" ? "-" : "";
        n && (r = r.slice(1)), r = n + r.padStart(n ? e - 1 : e, "0");
      }
      return t === !1 ? String(r) : r;
    },
    GH = (r, e) => {
      let t = r[0] === "-" ? "-" : "";
      for (t && (r = r.slice(1), e--); r.length < e;) r = "0" + r;
      return t ? "-" + r : r;
    },
    P6 = (r, e, t) => {
      r.negatives.sort((a, c) => a < c ? -1 : a > c ? 1 : 0), r.positives.sort((a, c) => a < c ? -1 : a > c ? 1 : 0);
      let n = e.capture ? "" : "?:",
        i = "",
        o = "",
        s;
      return r.positives.length && (i = r.positives.map(a => GH(String(a), t)).join("|")), r.negatives.length && (o = `-(${n}${r.negatives.map(a => GH(String(a), t)).join("|")})`), i && o ? s = `${i}|${o}` : s = i || o, e.wrap ? `(${n}${s})` : s;
    },
    sk = (r, e, t, n) => {
      if (t) return ok(r, e, {
        wrap: !1,
        ...n
      });
      let i = String.fromCharCode(r);
      if (r === e) return i;
      let o = String.fromCharCode(e);
      return `[${i}-${o}]`;
    },
    ak = (r, e, t) => {
      if (Array.isArray(r)) {
        let n = t.wrap === !0,
          i = t.capture ? "" : "?:";
        return n ? `(${i}${r.join("|")})` : r.join("|");
      }
      return ok(r, e, t);
    },
    ck = (...r) => new RangeError("Invalid range arguments: " + A6.inspect(...r)),
    uk = (r, e, t) => {
      if (t.strictRanges === !0) throw ck([r, e]);
      return [];
    },
    C6 = (r, e) => {
      if (e.strictRanges === !0) throw new TypeError(`Expected step "${r}" to be a number`);
      return [];
    },
    x6 = (r, e, t = 1, n = {}) => {
      let i = Number(r),
        o = Number(e);
      if (!Number.isInteger(i) || !Number.isInteger(o)) {
        if (n.strictRanges === !0) throw ck([r, e]);
        return [];
      }
      i === 0 && (i = 0), o === 0 && (o = 0);
      let s = i > o,
        a = String(r),
        c = String(e),
        u = String(t);
      t = Math.max(Math.abs(t), 1);
      let l = kA(a) || kA(c) || kA(u),
        p = l ? Math.max(a.length, c.length, u.length) : 0,
        d = l === !1 && S6(r, e, n) === !1,
        f = n.transform || _6(d);
      if (n.toRegex && t === 1) return sk(GH(r, p), GH(e, p), !0, n);
      let h = {
          negatives: [],
          positives: []
        },
        H = L => h[L < 0 ? "negatives" : "positives"].push(Math.abs(L)),
        b = [],
        A = 0;
      for (; s ? i >= o : i <= o;) n.toRegex === !0 && t > 1 ? H(i) : b.push(E6(f(i, A), p, d)), i = s ? i - t : i + t, A++;
      return n.toRegex === !0 ? t > 1 ? P6(h, n, p) : ak(b, null, {
        wrap: !1,
        ...n
      }) : b;
    },
    D6 = (r, e, t = 1, n = {}) => {
      if (!Td(r) && r.length > 1 || !Td(e) && e.length > 1) return uk(r, e, n);
      let i = n.transform || (d => String.fromCharCode(d)),
        o = `${r}`.charCodeAt(0),
        s = `${e}`.charCodeAt(0),
        a = o > s,
        c = Math.min(o, s),
        u = Math.max(o, s);
      if (n.toRegex && t === 1) return sk(c, u, !1, n);
      let l = [],
        p = 0;
      for (; a ? o >= s : o <= s;) l.push(i(o, p)), o = a ? o - t : o + t, p++;
      return n.toRegex === !0 ? ak(l, null, {
        wrap: !1,
        options: n
      }) : l;
    },
    qH = (r, e, t, n = {}) => {
      if (e == null && $A(r)) return [r];
      if (!$A(r) || !$A(e)) return uk(r, e, n);
      if (typeof t == "function") return qH(r, e, 1, {
        transform: t
      });
      if (ik(t)) return qH(r, e, 0, t);
      let i = {
        ...n
      };
      return i.capture === !0 && (i.wrap = !0), t = t || i.step || 1, Td(t) ? Td(r) && Td(e) ? x6(r, e, t, i) : D6(r, e, Math.max(Math.abs(t), 1), i) : t != null && !ik(t) ? C6(t, i) : qH(r, e, 1, t);
    };
  lk.exports = qH;
});
var fk = y((Ule, dk) => {
  "use strict";

  var L6 = RA(),
    pk = jH(),
    T6 = (r, e = {}) => {
      let t = (n, i = {}) => {
        let o = pk.isInvalidBrace(i),
          s = n.invalid === !0 && e.escapeInvalid === !0,
          a = o === !0 || s === !0,
          c = e.escapeInvalid === !0 ? "\\" : "",
          u = "";
        if (n.isOpen === !0) return c + n.value;
        if (n.isClose === !0) return console.log("node.isClose", c, n.value), c + n.value;
        if (n.type === "open") return a ? c + n.value : "(";
        if (n.type === "close") return a ? c + n.value : ")";
        if (n.type === "comma") return n.prev.type === "comma" ? "" : a ? n.value : "|";
        if (n.value) return n.value;
        if (n.nodes && n.ranges > 0) {
          let l = pk.reduce(n.nodes),
            p = L6(...l, {
              ...e,
              wrap: !1,
              toRegex: !0,
              strictZeros: !0
            });
          if (p.length !== 0) return l.length > 1 && p.length > 1 ? `(${p})` : p;
        }
        if (n.nodes) for (let l of n.nodes) u += t(l, n);
        return u;
      };
      return t(r);
    };
  dk.exports = T6;
});
var Hk = y((Wle, mk) => {
  "use strict";

  var $6 = RA(),
    hk = VH(),
    bu = jH(),
    Pa = (r = "", e = "", t = !1) => {
      let n = [];
      if (r = [].concat(r), e = [].concat(e), !e.length) return r;
      if (!r.length) return t ? bu.flatten(e).map(i => `{${i}}`) : e;
      for (let i of r) if (Array.isArray(i)) for (let o of i) n.push(Pa(o, e, t));else for (let o of e) t === !0 && typeof o == "string" && (o = `{${o}}`), n.push(Array.isArray(o) ? Pa(i, o, t) : i + o);
      return bu.flatten(n);
    },
    k6 = (r, e = {}) => {
      let t = e.rangeLimit === void 0 ? 1e3 : e.rangeLimit,
        n = (i, o = {}) => {
          i.queue = [];
          let s = o,
            a = o.queue;
          for (; s.type !== "brace" && s.type !== "root" && s.parent;) s = s.parent, a = s.queue;
          if (i.invalid || i.dollar) {
            a.push(Pa(a.pop(), hk(i, e)));
            return;
          }
          if (i.type === "brace" && i.invalid !== !0 && i.nodes.length === 2) {
            a.push(Pa(a.pop(), ["{}"]));
            return;
          }
          if (i.nodes && i.ranges > 0) {
            let p = bu.reduce(i.nodes);
            if (bu.exceedsLimit(...p, e.step, t)) throw new RangeError("expanded array length exceeds range limit. Use options.rangeLimit to increase or disable the limit.");
            let d = $6(...p, e);
            d.length === 0 && (d = hk(i, e)), a.push(Pa(a.pop(), d)), i.nodes = [];
            return;
          }
          let c = bu.encloseBrace(i),
            u = i.queue,
            l = i;
          for (; l.type !== "brace" && l.type !== "root" && l.parent;) l = l.parent, u = l.queue;
          for (let p = 0; p < i.nodes.length; p++) {
            let d = i.nodes[p];
            if (d.type === "comma" && i.type === "brace") {
              p === 1 && u.push(""), u.push("");
              continue;
            }
            if (d.type === "close") {
              a.push(Pa(a.pop(), u, c));
              continue;
            }
            if (d.value && d.type !== "open") {
              u.push(Pa(u.pop(), d.value));
              continue;
            }
            d.nodes && n(d, i);
          }
          return u;
        };
      return bu.flatten(n(r));
    };
  mk.exports = k6;
});
var yk = y((jle, gk) => {
  "use strict";

  gk.exports = {
    MAX_LENGTH: 1e4,
    CHAR_0: "0",
    CHAR_9: "9",
    CHAR_UPPERCASE_A: "A",
    CHAR_LOWERCASE_A: "a",
    CHAR_UPPERCASE_Z: "Z",
    CHAR_LOWERCASE_Z: "z",
    CHAR_LEFT_PARENTHESES: "(",
    CHAR_RIGHT_PARENTHESES: ")",
    CHAR_ASTERISK: "*",
    CHAR_AMPERSAND: "&",
    CHAR_AT: "@",
    CHAR_BACKSLASH: "\\",
    CHAR_BACKTICK: "`",
    CHAR_CARRIAGE_RETURN: "\r",
    CHAR_CIRCUMFLEX_ACCENT: "^",
    CHAR_COLON: ":",
    CHAR_COMMA: ",",
    CHAR_DOLLAR: "$",
    CHAR_DOT: ".",
    CHAR_DOUBLE_QUOTE: '"',
    CHAR_EQUAL: "=",
    CHAR_EXCLAMATION_MARK: "!",
    CHAR_FORM_FEED: "\f",
    CHAR_FORWARD_SLASH: "/",
    CHAR_HASH: "#",
    CHAR_HYPHEN_MINUS: "-",
    CHAR_LEFT_ANGLE_BRACKET: "<",
    CHAR_LEFT_CURLY_BRACE: "{",
    CHAR_LEFT_SQUARE_BRACKET: "[",
    CHAR_LINE_FEED: `
`,
    CHAR_NO_BREAK_SPACE: "\xA0",
    CHAR_PERCENT: "%",
    CHAR_PLUS: "+",
    CHAR_QUESTION_MARK: "?",
    CHAR_RIGHT_ANGLE_BRACKET: ">",
    CHAR_RIGHT_CURLY_BRACE: "}",
    CHAR_RIGHT_SQUARE_BRACKET: "]",
    CHAR_SEMICOLON: ";",
    CHAR_SINGLE_QUOTE: "'",
    CHAR_SPACE: " ",
    CHAR_TAB: "	",
    CHAR_UNDERSCORE: "_",
    CHAR_VERTICAL_LINE: "|",
    CHAR_ZERO_WIDTH_NOBREAK_SPACE: "\uFEFF"
  };
});
var Ak = y((Vle, wk) => {
  "use strict";

  var R6 = VH(),
    {
      MAX_LENGTH: bk,
      CHAR_BACKSLASH: MA,
      CHAR_BACKTICK: M6,
      CHAR_COMMA: O6,
      CHAR_DOT: N6,
      CHAR_LEFT_PARENTHESES: F6,
      CHAR_RIGHT_PARENTHESES: B6,
      CHAR_LEFT_CURLY_BRACE: U6,
      CHAR_RIGHT_CURLY_BRACE: W6,
      CHAR_LEFT_SQUARE_BRACKET: vk,
      CHAR_RIGHT_SQUARE_BRACKET: Ik,
      CHAR_DOUBLE_QUOTE: j6,
      CHAR_SINGLE_QUOTE: V6,
      CHAR_NO_BREAK_SPACE: q6,
      CHAR_ZERO_WIDTH_NOBREAK_SPACE: G6
    } = yk(),
    K6 = (r, e = {}) => {
      if (typeof r != "string") throw new TypeError("Expected a string");
      let t = e || {},
        n = typeof t.maxLength == "number" ? Math.min(bk, t.maxLength) : bk;
      if (r.length > n) throw new SyntaxError(`Input length (${r.length}), exceeds max characters (${n})`);
      let i = {
          type: "root",
          input: r,
          nodes: []
        },
        o = [i],
        s = i,
        a = i,
        c = 0,
        u = r.length,
        l = 0,
        p = 0,
        d,
        f = () => r[l++],
        h = H => {
          if (H.type === "text" && a.type === "dot" && (a.type = "text"), a && a.type === "text" && H.type === "text") {
            a.value += H.value;
            return;
          }
          return s.nodes.push(H), H.parent = s, H.prev = a, a = H, H;
        };
      for (h({
        type: "bos"
      }); l < u;) if (s = o[o.length - 1], d = f(), !(d === G6 || d === q6)) {
        if (d === MA) {
          h({
            type: "text",
            value: (e.keepEscaping ? d : "") + f()
          });
          continue;
        }
        if (d === Ik) {
          h({
            type: "text",
            value: "\\" + d
          });
          continue;
        }
        if (d === vk) {
          c++;
          let H;
          for (; l < u && (H = f());) {
            if (d += H, H === vk) {
              c++;
              continue;
            }
            if (H === MA) {
              d += f();
              continue;
            }
            if (H === Ik && (c--, c === 0)) break;
          }
          h({
            type: "text",
            value: d
          });
          continue;
        }
        if (d === F6) {
          s = h({
            type: "paren",
            nodes: []
          }), o.push(s), h({
            type: "text",
            value: d
          });
          continue;
        }
        if (d === B6) {
          if (s.type !== "paren") {
            h({
              type: "text",
              value: d
            });
            continue;
          }
          s = o.pop(), h({
            type: "text",
            value: d
          }), s = o[o.length - 1];
          continue;
        }
        if (d === j6 || d === V6 || d === M6) {
          let H = d,
            b;
          for (e.keepQuotes !== !0 && (d = ""); l < u && (b = f());) {
            if (b === MA) {
              d += b + f();
              continue;
            }
            if (b === H) {
              e.keepQuotes === !0 && (d += b);
              break;
            }
            d += b;
          }
          h({
            type: "text",
            value: d
          });
          continue;
        }
        if (d === U6) {
          p++;
          let b = {
            type: "brace",
            open: !0,
            close: !1,
            dollar: a.value && a.value.slice(-1) === "$" || s.dollar === !0,
            depth: p,
            commas: 0,
            ranges: 0,
            nodes: []
          };
          s = h(b), o.push(s), h({
            type: "open",
            value: d
          });
          continue;
        }
        if (d === W6) {
          if (s.type !== "brace") {
            h({
              type: "text",
              value: d
            });
            continue;
          }
          let H = "close";
          s = o.pop(), s.close = !0, h({
            type: H,
            value: d
          }), p--, s = o[o.length - 1];
          continue;
        }
        if (d === O6 && p > 0) {
          if (s.ranges > 0) {
            s.ranges = 0;
            let H = s.nodes.shift();
            s.nodes = [H, {
              type: "text",
              value: R6(s)
            }];
          }
          h({
            type: "comma",
            value: d
          }), s.commas++;
          continue;
        }
        if (d === N6 && p > 0 && s.commas === 0) {
          let H = s.nodes;
          if (p === 0 || H.length === 0) {
            h({
              type: "text",
              value: d
            });
            continue;
          }
          if (a.type === "dot") {
            if (s.range = [], a.value += d, a.type = "range", s.nodes.length !== 3 && s.nodes.length !== 5) {
              s.invalid = !0, s.ranges = 0, a.type = "text";
              continue;
            }
            s.ranges++, s.args = [];
            continue;
          }
          if (a.type === "range") {
            H.pop();
            let b = H[H.length - 1];
            b.value += a.value + d, a = b, s.ranges--;
            continue;
          }
          h({
            type: "dot",
            value: d
          });
          continue;
        }
        h({
          type: "text",
          value: d
        });
      }
      do if (s = o.pop(), s.type !== "root") {
        s.nodes.forEach(A => {
          A.nodes || (A.type === "open" && (A.isOpen = !0), A.type === "close" && (A.isClose = !0), A.nodes || (A.type = "text"), A.invalid = !0);
        });
        let H = o[o.length - 1],
          b = H.nodes.indexOf(s);
        H.nodes.splice(b, 1, ...s.nodes);
      } while (o.length > 0);
      return h({
        type: "eos"
      }), i;
    };
  wk.exports = K6;
});
var Ek = y((qle, Sk) => {
  "use strict";

  var _k = VH(),
    X6 = fk(),
    z6 = Hk(),
    J6 = Ak(),
    Vr = (r, e = {}) => {
      let t = [];
      if (Array.isArray(r)) for (let n of r) {
        let i = Vr.create(n, e);
        Array.isArray(i) ? t.push(...i) : t.push(i);
      } else t = [].concat(Vr.create(r, e));
      return e && e.expand === !0 && e.nodupes === !0 && (t = [...new Set(t)]), t;
    };
  Vr.parse = (r, e = {}) => J6(r, e);
  Vr.stringify = (r, e = {}) => _k(typeof r == "string" ? Vr.parse(r, e) : r, e);
  Vr.compile = (r, e = {}) => (typeof r == "string" && (r = Vr.parse(r, e)), X6(r, e));
  Vr.expand = (r, e = {}) => {
    typeof r == "string" && (r = Vr.parse(r, e));
    let t = z6(r, e);
    return e.noempty === !0 && (t = t.filter(Boolean)), e.nodupes === !0 && (t = [...new Set(t)]), t;
  };
  Vr.create = (r, e = {}) => r === "" || r.length < 3 ? [r] : e.expand !== !0 ? Vr.compile(r, e) : Vr.expand(r, e);
  Sk.exports = Vr;
});
var $d = y((Gle, Lk) => {
  "use strict";

  var Y6 = require("path"),
    $i = "\\\\/",
    Pk = `[^${$i}]`,
    mo = "\\.",
    Q6 = "\\+",
    Z6 = "\\?",
    KH = "\\/",
    ez = "(?=.)",
    Ck = "[^/]",
    OA = `(?:${KH}|$)`,
    xk = `(?:^|${KH})`,
    NA = `${mo}{1,2}${OA}`,
    tz = `(?!${mo})`,
    rz = `(?!${xk}${NA})`,
    nz = `(?!${mo}{0,1}${OA})`,
    iz = `(?!${NA})`,
    oz = `[^.${KH}]`,
    sz = `${Ck}*?`,
    Dk = {
      DOT_LITERAL: mo,
      PLUS_LITERAL: Q6,
      QMARK_LITERAL: Z6,
      SLASH_LITERAL: KH,
      ONE_CHAR: ez,
      QMARK: Ck,
      END_ANCHOR: OA,
      DOTS_SLASH: NA,
      NO_DOT: tz,
      NO_DOTS: rz,
      NO_DOT_SLASH: nz,
      NO_DOTS_SLASH: iz,
      QMARK_NO_DOT: oz,
      STAR: sz,
      START_ANCHOR: xk
    },
    az = {
      ...Dk,
      SLASH_LITERAL: `[${$i}]`,
      QMARK: Pk,
      STAR: `${Pk}*?`,
      DOTS_SLASH: `${mo}{1,2}(?:[${$i}]|$)`,
      NO_DOT: `(?!${mo})`,
      NO_DOTS: `(?!(?:^|[${$i}])${mo}{1,2}(?:[${$i}]|$))`,
      NO_DOT_SLASH: `(?!${mo}{0,1}(?:[${$i}]|$))`,
      NO_DOTS_SLASH: `(?!${mo}{1,2}(?:[${$i}]|$))`,
      QMARK_NO_DOT: `[^.${$i}]`,
      START_ANCHOR: `(?:^|[${$i}])`,
      END_ANCHOR: `(?:[${$i}]|$)`
    },
    cz = {
      alnum: "a-zA-Z0-9",
      alpha: "a-zA-Z",
      ascii: "\\x00-\\x7F",
      blank: " \\t",
      cntrl: "\\x00-\\x1F\\x7F",
      digit: "0-9",
      graph: "\\x21-\\x7E",
      lower: "a-z",
      print: "\\x20-\\x7E ",
      punct: "\\-!\"#$%&'()\\*+,./:;<=>?@[\\]^_`{|}~",
      space: " \\t\\r\\n\\v\\f",
      upper: "A-Z",
      word: "A-Za-z0-9_",
      xdigit: "A-Fa-f0-9"
    };
  Lk.exports = {
    MAX_LENGTH: 1024 * 64,
    POSIX_REGEX_SOURCE: cz,
    REGEX_BACKSLASH: /\\(?![*+?^${}(|)[\]])/g,
    REGEX_NON_SPECIAL_CHARS: /^[^@![\].,$*+?^{}()|\\/]+/,
    REGEX_SPECIAL_CHARS: /[-*+?.^${}(|)[\]]/,
    REGEX_SPECIAL_CHARS_BACKREF: /(\\?)((\W)(\3*))/g,
    REGEX_SPECIAL_CHARS_GLOBAL: /([-*+?.^${}(|)[\]])/g,
    REGEX_REMOVE_BACKSLASH: /(?:\[.*?[^\\]\]|\\(?=.))/g,
    REPLACEMENTS: {
      "***": "*",
      "**/**": "**",
      "**/**/**": "**"
    },
    CHAR_0: 48,
    CHAR_9: 57,
    CHAR_UPPERCASE_A: 65,
    CHAR_LOWERCASE_A: 97,
    CHAR_UPPERCASE_Z: 90,
    CHAR_LOWERCASE_Z: 122,
    CHAR_LEFT_PARENTHESES: 40,
    CHAR_RIGHT_PARENTHESES: 41,
    CHAR_ASTERISK: 42,
    CHAR_AMPERSAND: 38,
    CHAR_AT: 64,
    CHAR_BACKWARD_SLASH: 92,
    CHAR_CARRIAGE_RETURN: 13,
    CHAR_CIRCUMFLEX_ACCENT: 94,
    CHAR_COLON: 58,
    CHAR_COMMA: 44,
    CHAR_DOT: 46,
    CHAR_DOUBLE_QUOTE: 34,
    CHAR_EQUAL: 61,
    CHAR_EXCLAMATION_MARK: 33,
    CHAR_FORM_FEED: 12,
    CHAR_FORWARD_SLASH: 47,
    CHAR_GRAVE_ACCENT: 96,
    CHAR_HASH: 35,
    CHAR_HYPHEN_MINUS: 45,
    CHAR_LEFT_ANGLE_BRACKET: 60,
    CHAR_LEFT_CURLY_BRACE: 123,
    CHAR_LEFT_SQUARE_BRACKET: 91,
    CHAR_LINE_FEED: 10,
    CHAR_NO_BREAK_SPACE: 160,
    CHAR_PERCENT: 37,
    CHAR_PLUS: 43,
    CHAR_QUESTION_MARK: 63,
    CHAR_RIGHT_ANGLE_BRACKET: 62,
    CHAR_RIGHT_CURLY_BRACE: 125,
    CHAR_RIGHT_SQUARE_BRACKET: 93,
    CHAR_SEMICOLON: 59,
    CHAR_SINGLE_QUOTE: 39,
    CHAR_SPACE: 32,
    CHAR_TAB: 9,
    CHAR_UNDERSCORE: 95,
    CHAR_VERTICAL_LINE: 124,
    CHAR_ZERO_WIDTH_NOBREAK_SPACE: 65279,
    SEP: Y6.sep,
    extglobChars(r) {
      return {
        "!": {
          type: "negate",
          open: "(?:(?!(?:",
          close: `))${r.STAR})`
        },
        "?": {
          type: "qmark",
          open: "(?:",
          close: ")?"
        },
        "+": {
          type: "plus",
          open: "(?:",
          close: ")+"
        },
        "*": {
          type: "star",
          open: "(?:",
          close: ")*"
        },
        "@": {
          type: "at",
          open: "(?:",
          close: ")"
        }
      };
    },
    globChars(r) {
      return r === !0 ? az : Dk;
    }
  };
});
var kd = y(Sr => {
  "use strict";

  var uz = require("path"),
    lz = process.platform === "win32",
    {
      REGEX_BACKSLASH: pz,
      REGEX_REMOVE_BACKSLASH: dz,
      REGEX_SPECIAL_CHARS: fz,
      REGEX_SPECIAL_CHARS_GLOBAL: hz
    } = $d();
  Sr.isObject = r => r !== null && typeof r == "object" && !Array.isArray(r);
  Sr.hasRegexChars = r => fz.test(r);
  Sr.isRegexChar = r => r.length === 1 && Sr.hasRegexChars(r);
  Sr.escapeRegex = r => r.replace(hz, "\\$1");
  Sr.toPosixSlashes = r => r.replace(pz, "/");
  Sr.removeBackslashes = r => r.replace(dz, e => e === "\\" ? "" : e);
  Sr.supportsLookbehinds = () => {
    let r = process.version.slice(1).split(".").map(Number);
    return r.length === 3 && r[0] >= 9 || r[0] === 8 && r[1] >= 10;
  };
  Sr.isWindows = r => r && typeof r.windows == "boolean" ? r.windows : lz === !0 || uz.sep === "\\";
  Sr.escapeLast = (r, e, t) => {
    let n = r.lastIndexOf(e, t);
    return n === -1 ? r : r[n - 1] === "\\" ? Sr.escapeLast(r, e, n - 1) : `${r.slice(0, n)}\\${r.slice(n)}`;
  };
  Sr.removePrefix = (r, e = {}) => {
    let t = r;
    return t.startsWith("./") && (t = t.slice(2), e.prefix = "./"), t;
  };
  Sr.wrapOutput = (r, e = {}, t = {}) => {
    let n = t.contains ? "" : "^",
      i = t.contains ? "" : "$",
      o = `${n}(?:${r})${i}`;
    return e.negated === !0 && (o = `(?:^(?!${o}).*$)`), o;
  };
});
var Fk = y((Xle, Nk) => {
  "use strict";

  var Tk = kd(),
    {
      CHAR_ASTERISK: FA,
      CHAR_AT: mz,
      CHAR_BACKWARD_SLASH: Rd,
      CHAR_COMMA: Hz,
      CHAR_DOT: BA,
      CHAR_EXCLAMATION_MARK: UA,
      CHAR_FORWARD_SLASH: Ok,
      CHAR_LEFT_CURLY_BRACE: WA,
      CHAR_LEFT_PARENTHESES: jA,
      CHAR_LEFT_SQUARE_BRACKET: gz,
      CHAR_PLUS: yz,
      CHAR_QUESTION_MARK: $k,
      CHAR_RIGHT_CURLY_BRACE: bz,
      CHAR_RIGHT_PARENTHESES: kk,
      CHAR_RIGHT_SQUARE_BRACKET: vz
    } = $d(),
    Rk = r => r === Ok || r === Rd,
    Mk = r => {
      r.isPrefix !== !0 && (r.depth = r.isGlobstar ? 1 / 0 : 1);
    },
    Iz = (r, e) => {
      let t = e || {},
        n = r.length - 1,
        i = t.parts === !0 || t.scanToEnd === !0,
        o = [],
        s = [],
        a = [],
        c = r,
        u = -1,
        l = 0,
        p = 0,
        d = !1,
        f = !1,
        h = !1,
        H = !1,
        b = !1,
        A = !1,
        L = !1,
        F = !1,
        X = !1,
        B = !1,
        V = 0,
        N,
        G,
        ne = {
          value: "",
          depth: 0,
          isGlob: !1
        },
        ke = () => u >= n,
        x = () => c.charCodeAt(u + 1),
        De = () => (N = G, c.charCodeAt(++u));
      for (; u < n;) {
        G = De();
        let qe;
        if (G === Rd) {
          L = ne.backslashes = !0, G = De(), G === WA && (A = !0);
          continue;
        }
        if (A === !0 || G === WA) {
          for (V++; ke() !== !0 && (G = De());) {
            if (G === Rd) {
              L = ne.backslashes = !0, De();
              continue;
            }
            if (G === WA) {
              V++;
              continue;
            }
            if (A !== !0 && G === BA && (G = De()) === BA) {
              if (d = ne.isBrace = !0, h = ne.isGlob = !0, B = !0, i === !0) continue;
              break;
            }
            if (A !== !0 && G === Hz) {
              if (d = ne.isBrace = !0, h = ne.isGlob = !0, B = !0, i === !0) continue;
              break;
            }
            if (G === bz && (V--, V === 0)) {
              A = !1, d = ne.isBrace = !0, B = !0;
              break;
            }
          }
          if (i === !0) continue;
          break;
        }
        if (G === Ok) {
          if (o.push(u), s.push(ne), ne = {
            value: "",
            depth: 0,
            isGlob: !1
          }, B === !0) continue;
          if (N === BA && u === l + 1) {
            l += 2;
            continue;
          }
          p = u + 1;
          continue;
        }
        if (t.noext !== !0 && (G === yz || G === mz || G === FA || G === $k || G === UA) === !0 && x() === jA) {
          if (h = ne.isGlob = !0, H = ne.isExtglob = !0, B = !0, G === UA && u === l && (X = !0), i === !0) {
            for (; ke() !== !0 && (G = De());) {
              if (G === Rd) {
                L = ne.backslashes = !0, G = De();
                continue;
              }
              if (G === kk) {
                h = ne.isGlob = !0, B = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (G === FA) {
          if (N === FA && (b = ne.isGlobstar = !0), h = ne.isGlob = !0, B = !0, i === !0) continue;
          break;
        }
        if (G === $k) {
          if (h = ne.isGlob = !0, B = !0, i === !0) continue;
          break;
        }
        if (G === gz) {
          for (; ke() !== !0 && (qe = De());) {
            if (qe === Rd) {
              L = ne.backslashes = !0, De();
              continue;
            }
            if (qe === vz) {
              f = ne.isBracket = !0, h = ne.isGlob = !0, B = !0;
              break;
            }
          }
          if (i === !0) continue;
          break;
        }
        if (t.nonegate !== !0 && G === UA && u === l) {
          F = ne.negated = !0, l++;
          continue;
        }
        if (t.noparen !== !0 && G === jA) {
          if (h = ne.isGlob = !0, i === !0) {
            for (; ke() !== !0 && (G = De());) {
              if (G === jA) {
                L = ne.backslashes = !0, G = De();
                continue;
              }
              if (G === kk) {
                B = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (h === !0) {
          if (B = !0, i === !0) continue;
          break;
        }
      }
      t.noext === !0 && (H = !1, h = !1);
      let Se = c,
        br = "",
        E = "";
      l > 0 && (br = c.slice(0, l), c = c.slice(l), p -= l), Se && h === !0 && p > 0 ? (Se = c.slice(0, p), E = c.slice(p)) : h === !0 ? (Se = "", E = c) : Se = c, Se && Se !== "" && Se !== "/" && Se !== c && Rk(Se.charCodeAt(Se.length - 1)) && (Se = Se.slice(0, -1)), t.unescape === !0 && (E && (E = Tk.removeBackslashes(E)), Se && L === !0 && (Se = Tk.removeBackslashes(Se)));
      let P = {
        prefix: br,
        input: r,
        start: l,
        base: Se,
        glob: E,
        isBrace: d,
        isBracket: f,
        isGlob: h,
        isExtglob: H,
        isGlobstar: b,
        negated: F,
        negatedExtglob: X
      };
      if (t.tokens === !0 && (P.maxDepth = 0, Rk(G) || s.push(ne), P.tokens = s), t.parts === !0 || t.tokens === !0) {
        let qe;
        for (let ue = 0; ue < o.length; ue++) {
          let Rr = qe ? qe + 1 : l,
            Mr = o[ue],
            Qt = r.slice(Rr, Mr);
          t.tokens && (ue === 0 && l !== 0 ? (s[ue].isPrefix = !0, s[ue].value = br) : s[ue].value = Qt, Mk(s[ue]), P.maxDepth += s[ue].depth), (ue !== 0 || Qt !== "") && a.push(Qt), qe = Mr;
        }
        if (qe && qe + 1 < r.length) {
          let ue = r.slice(qe + 1);
          a.push(ue), t.tokens && (s[s.length - 1].value = ue, Mk(s[s.length - 1]), P.maxDepth += s[s.length - 1].depth);
        }
        P.slashes = o, P.parts = a;
      }
      return P;
    };
  Nk.exports = Iz;
});