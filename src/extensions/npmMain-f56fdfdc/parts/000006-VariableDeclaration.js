var fn = H(Ae => {
  "use strict";

  Ae.isInteger = e => typeof e == "number" ? Number.isInteger(e) : typeof e == "string" && e.trim() !== "" ? Number.isInteger(Number(e)) : !1;
  Ae.find = (e, t) => e.nodes.find(n => n.type === t);
  Ae.exceedsLimit = (e, t, n = 1, r) => r === !1 || !Ae.isInteger(e) || !Ae.isInteger(t) ? !1 : (Number(t) - Number(e)) / Number(n) >= r;
  Ae.escapeNode = (e, t = 0, n) => {
    let r = e.nodes[t];
    r && (n && r.type === n || r.type === "open" || r.type === "close") && r.escaped !== !0 && (r.value = "\\" + r.value, r.escaped = !0);
  };
  Ae.encloseBrace = e => e.type !== "brace" ? !1 : e.commas >> 0 + e.ranges >> 0 === 0 ? (e.invalid = !0, !0) : !1;
  Ae.isInvalidBrace = e => e.type !== "brace" ? !1 : e.invalid === !0 || e.dollar ? !0 : e.commas >> 0 + e.ranges >> 0 === 0 || e.open !== !0 || e.close !== !0 ? (e.invalid = !0, !0) : !1;
  Ae.isOpenOrClose = e => e.type === "open" || e.type === "close" ? !0 : e.open === !0 || e.close === !0;
  Ae.reduce = e => e.reduce((t, n) => (n.type === "text" && t.push(n.value), n.type === "range" && (n.type = "text"), t), []);
  Ae.flatten = (...e) => {
    let t = [],
      n = r => {
        for (let i = 0; i < r.length; i++) {
          let o = r[i];
          if (Array.isArray(o)) {
            n(o);
            continue;
          }
          o !== void 0 && t.push(o);
        }
        return t;
      };
    return n(e), t;
  };
});
var pn = H((Em, ta) => {
  "use strict";

  var ea = fn();
  ta.exports = (e, t = {}) => {
    let n = (r, i = {}) => {
      let o = t.escapeInvalid && ea.isInvalidBrace(i),
        s = r.invalid === !0 && t.escapeInvalid === !0,
        a = "";
      if (r.value) return (o || s) && ea.isOpenOrClose(r) ? "\\" + r.value : r.value;
      if (r.value) return r.value;
      if (r.nodes) for (let u of r.nodes) a += n(u);
      return a;
    };
    return n(e);
  };
});
var ra = H((_m, na) => {
  "use strict";

  na.exports = function (e) {
    return typeof e == "number" ? e - e === 0 : typeof e == "string" && e.trim() !== "" ? Number.isFinite ? Number.isFinite(+e) : isFinite(+e) : !1;
  };
});
var pa = H((Tm, fa) => {
  "use strict";

  var ia = ra(),
    Ye = (e, t, n) => {
      if (ia(e) === !1) throw new TypeError("toRegexRange: expected the first argument to be a number");
      if (t === void 0 || e === t) return String(e);
      if (ia(t) === !1) throw new TypeError("toRegexRange: expected the second argument to be a number.");
      let r = {
        relaxZeros: !0,
        ...n
      };
      typeof r.strictZeros == "boolean" && (r.relaxZeros = r.strictZeros === !1);
      let i = String(r.relaxZeros),
        o = String(r.shorthand),
        s = String(r.capture),
        a = String(r.wrap),
        u = e + ":" + t + "=" + i + o + s + a;
      if (Ye.cache.hasOwnProperty(u)) return Ye.cache[u].result;
      let l = Math.min(e, t),
        c = Math.max(e, t);
      if (Math.abs(l - c) === 1) {
        let w = e + "|" + t;
        return r.capture ? `(${w})` : r.wrap === !1 ? w : `(?:${w})`;
      }
      let d = la(e) || la(t),
        h = {
          min: e,
          max: t,
          a: l,
          b: c
        },
        v = [],
        m = [];
      if (d && (h.isPadded = d, h.maxLen = String(h.max).length), l < 0) {
        let w = c < 0 ? Math.abs(c) : 1;
        m = oa(w, Math.abs(l), h, r), l = h.a = 0;
      }
      return c >= 0 && (v = oa(l, c, h, r)), h.negatives = m, h.positives = v, h.result = Yp(m, v, r), r.capture === !0 ? h.result = `(${h.result})` : r.wrap !== !1 && v.length + m.length > 1 && (h.result = `(?:${h.result})`), Ye.cache[u] = h, h.result;
    };
  function Yp(e, t, n) {
    let r = Sr(e, t, "-", !1, n) || [],
      i = Sr(t, e, "", !1, n) || [],
      o = Sr(e, t, "-?", !0, n) || [];
    return r.concat(o).concat(i).join("|");
  }
  function Vp(e, t) {
    let n = 1,
      r = 1,
      i = aa(e, n),
      o = new Set([t]);
    for (; e <= i && i <= t;) o.add(i), n += 1, i = aa(e, n);
    for (i = ua(t + 1, r) - 1; e < i && i <= t;) o.add(i), r += 1, i = ua(t + 1, r) - 1;
    return o = [...o], o.sort(Xp), o;
  }
  function Jp(e, t, n) {
    if (e === t) return {
      pattern: e,
      count: [],
      digits: 0
    };
    let r = Kp(e, t),
      i = r.length,
      o = "",
      s = 0;
    for (let a = 0; a < i; a++) {
      let [u, l] = r[a];
      u === l ? o += u : u !== "0" || l !== "9" ? o += zp(u, l, n) : s++;
    }
    return s && (o += n.shorthand === !0 ? "\\d" : "[0-9]"), {
      pattern: o,
      count: [s],
      digits: i
    };
  }
  function oa(e, t, n, r) {
    let i = Vp(e, t),
      o = [],
      s = e,
      a;
    for (let u = 0; u < i.length; u++) {
      let l = i[u],
        c = Jp(String(s), String(l), r),
        d = "";
      if (!n.isPadded && a && a.pattern === c.pattern) {
        a.count.length > 1 && a.count.pop(), a.count.push(c.count[0]), a.string = a.pattern + ca(a.count), s = l + 1;
        continue;
      }
      n.isPadded && (d = Qp(l, n, r)), c.string = d + c.pattern + ca(c.count), o.push(c), s = l + 1, a = c;
    }
    return o;
  }
  function Sr(e, t, n, r, i) {
    let o = [];
    for (let s of e) {
      let {
        string: a
      } = s;
      !r && !sa(t, "string", a) && o.push(n + a), r && sa(t, "string", a) && o.push(n + a);
    }
    return o;
  }
  function Kp(e, t) {
    let n = [];
    for (let r = 0; r < e.length; r++) n.push([e[r], t[r]]);
    return n;
  }
  function Xp(e, t) {
    return e > t ? 1 : t > e ? -1 : 0;
  }
  function sa(e, t, n) {
    return e.some(r => r[t] === n);
  }
  function aa(e, t) {
    return Number(String(e).slice(0, -t) + "9".repeat(t));
  }
  function ua(e, t) {
    return e - e % Math.pow(10, t);
  }
  function ca(e) {
    let [t = 0, n = ""] = e;
    return n || t > 1 ? `{${t + (n ? "," + n : "")}}` : "";
  }
  function zp(e, t, n) {
    return `[${e}${t - e === 1 ? "" : "-"}${t}]`;
  }
  function la(e) {
    return /^-?(0+)\d/.test(e);
  }
  function Qp(e, t, n) {
    if (!t.isPadded) return e;
    let r = Math.abs(t.maxLen - String(e).length),
      i = n.relaxZeros !== !1;
    switch (r) {
      case 0:
        return "";
      case 1:
        return i ? "0?" : "0";
      case 2:
        return i ? "0{0,2}" : "00";
      default:
        return i ? `0{0,${r}}` : `0{${r}}`;
    }
  }
  Ye.cache = {};
  Ye.clearCache = () => Ye.cache = {};
  fa.exports = Ye;
});
var Er = H((Rm, va) => {
  "use strict";

  var Zp = require("util"),
    da = pa(),
    ha = e => e !== null && typeof e == "object" && !Array.isArray(e),
    eh = e => t => e === !0 ? Number(t) : String(t),
    Ar = e => typeof e == "number" || typeof e == "string" && e !== "",
    Pt = e => Number.isInteger(+e),
    kr = e => {
      let t = `${e}`,
        n = -1;
      if (t[0] === "-" && (t = t.slice(1)), t === "0") return !1;
      for (; t[++n] === "0";);
      return n > 0;
    },
    th = (e, t, n) => typeof e == "string" || typeof t == "string" ? !0 : n.stringify === !0,
    nh = (e, t, n) => {
      if (t > 0) {
        let r = e[0] === "-" ? "-" : "";
        r && (e = e.slice(1)), e = r + e.padStart(r ? t - 1 : t, "0");
      }
      return n === !1 ? String(e) : e;
    },
    dn = (e, t) => {
      let n = e[0] === "-" ? "-" : "";
      for (n && (e = e.slice(1), t--); e.length < t;) e = "0" + e;
      return n ? "-" + e : e;
    },
    rh = (e, t, n) => {
      e.negatives.sort((a, u) => a < u ? -1 : a > u ? 1 : 0), e.positives.sort((a, u) => a < u ? -1 : a > u ? 1 : 0);
      let r = t.capture ? "" : "?:",
        i = "",
        o = "",
        s;
      return e.positives.length && (i = e.positives.map(a => dn(String(a), n)).join("|")), e.negatives.length && (o = `-(${r}${e.negatives.map(a => dn(String(a), n)).join("|")})`), i && o ? s = `${i}|${o}` : s = i || o, t.wrap ? `(${r}${s})` : s;
    },
    ga = (e, t, n, r) => {
      if (n) return da(e, t, {
        wrap: !1,
        ...r
      });
      let i = String.fromCharCode(e);
      if (e === t) return i;
      let o = String.fromCharCode(t);
      return `[${i}-${o}]`;
    },
    ma = (e, t, n) => {
      if (Array.isArray(e)) {
        let r = n.wrap === !0,
          i = n.capture ? "" : "?:";
        return r ? `(${i}${e.join("|")})` : e.join("|");
      }
      return da(e, t, n);
    },
    ya = (...e) => new RangeError("Invalid range arguments: " + Zp.inspect(...e)),
    xa = (e, t, n) => {
      if (n.strictRanges === !0) throw ya([e, t]);
      return [];
    },
    ih = (e, t) => {
      if (t.strictRanges === !0) throw new TypeError(`Expected step "${e}" to be a number`);
      return [];
    },
    oh = (e, t, n = 1, r = {}) => {
      let i = Number(e),
        o = Number(t);
      if (!Number.isInteger(i) || !Number.isInteger(o)) {
        if (r.strictRanges === !0) throw ya([e, t]);
        return [];
      }
      i === 0 && (i = 0), o === 0 && (o = 0);
      let s = i > o,
        a = String(e),
        u = String(t),
        l = String(n);
      n = Math.max(Math.abs(n), 1);
      let c = kr(a) || kr(u) || kr(l),
        d = c ? Math.max(a.length, u.length, l.length) : 0,
        h = c === !1 && th(e, t, r) === !1,
        v = r.transform || eh(h);
      if (r.toRegex && n === 1) return ga(dn(e, d), dn(t, d), !0, r);
      let m = {
          negatives: [],
          positives: []
        },
        w = L => m[L < 0 ? "negatives" : "positives"].push(Math.abs(L)),
        T = [],
        N = 0;
      for (; s ? i >= o : i <= o;) r.toRegex === !0 && n > 1 ? w(i) : T.push(nh(v(i, N), d, h)), i = s ? i - n : i + n, N++;
      return r.toRegex === !0 ? n > 1 ? rh(m, r, d) : ma(T, null, {
        wrap: !1,
        ...r
      }) : T;
    },
    sh = (e, t, n = 1, r = {}) => {
      if (!Pt(e) && e.length > 1 || !Pt(t) && t.length > 1) return xa(e, t, r);
      let i = r.transform || (h => String.fromCharCode(h)),
        o = `${e}`.charCodeAt(0),
        s = `${t}`.charCodeAt(0),
        a = o > s,
        u = Math.min(o, s),
        l = Math.max(o, s);
      if (r.toRegex && n === 1) return ga(u, l, !1, r);
      let c = [],
        d = 0;
      for (; a ? o >= s : o <= s;) c.push(i(o, d)), o = a ? o - n : o + n, d++;
      return r.toRegex === !0 ? ma(c, null, {
        wrap: !1,
        options: r
      }) : c;
    },
    hn = (e, t, n, r = {}) => {
      if (t == null && Ar(e)) return [e];
      if (!Ar(e) || !Ar(t)) return xa(e, t, r);
      if (typeof n == "function") return hn(e, t, 1, {
        transform: n
      });
      if (ha(n)) return hn(e, t, 0, n);
      let i = {
        ...r
      };
      return i.capture === !0 && (i.wrap = !0), n = n || i.step || 1, Pt(n) ? Pt(e) && Pt(t) ? oh(e, t, n, i) : sh(e, t, Math.max(Math.abs(n), 1), i) : n != null && !ha(n) ? ih(n, i) : hn(e, t, 1, n);
    };
  va.exports = hn;
});
var Sa = H((Cm, wa) => {
  "use strict";

  var ah = Er(),
    ba = fn(),
    uh = (e, t = {}) => {
      let n = (r, i = {}) => {
        let o = ba.isInvalidBrace(i),
          s = r.invalid === !0 && t.escapeInvalid === !0,
          a = o === !0 || s === !0,
          u = t.escapeInvalid === !0 ? "\\" : "",
          l = "";
        if (r.isOpen === !0) return u + r.value;
        if (r.isClose === !0) return console.log("node.isClose", u, r.value), u + r.value;
        if (r.type === "open") return a ? u + r.value : "(";
        if (r.type === "close") return a ? u + r.value : ")";
        if (r.type === "comma") return r.prev.type === "comma" ? "" : a ? r.value : "|";
        if (r.value) return r.value;
        if (r.nodes && r.ranges > 0) {
          let c = ba.reduce(r.nodes),
            d = ah(...c, {
              ...t,
              wrap: !1,
              toRegex: !0,
              strictZeros: !0
            });
          if (d.length !== 0) return c.length > 1 && d.length > 1 ? `(${d})` : d;
        }
        if (r.nodes) for (let c of r.nodes) l += n(c, r);
        return l;
      };
      return n(e);
    };
  wa.exports = uh;
});
var Ea = H((Om, ka) => {
  "use strict";

  var ch = Er(),
    Aa = pn(),
    ht = fn(),
    Ve = (e = "", t = "", n = !1) => {
      let r = [];
      if (e = [].concat(e), t = [].concat(t), !t.length) return e;
      if (!e.length) return n ? ht.flatten(t).map(i => `{${i}}`) : t;
      for (let i of e) if (Array.isArray(i)) for (let o of i) r.push(Ve(o, t, n));else for (let o of t) n === !0 && typeof o == "string" && (o = `{${o}}`), r.push(Array.isArray(o) ? Ve(i, o, n) : i + o);
      return ht.flatten(r);
    },
    lh = (e, t = {}) => {
      let n = t.rangeLimit === void 0 ? 1e3 : t.rangeLimit,
        r = (i, o = {}) => {
          i.queue = [];
          let s = o,
            a = o.queue;
          for (; s.type !== "brace" && s.type !== "root" && s.parent;) s = s.parent, a = s.queue;
          if (i.invalid || i.dollar) {
            a.push(Ve(a.pop(), Aa(i, t)));
            return;
          }
          if (i.type === "brace" && i.invalid !== !0 && i.nodes.length === 2) {
            a.push(Ve(a.pop(), ["{}"]));
            return;
          }
          if (i.nodes && i.ranges > 0) {
            let d = ht.reduce(i.nodes);
            if (ht.exceedsLimit(...d, t.step, n)) throw new RangeError("expanded array length exceeds range limit. Use options.rangeLimit to increase or disable the limit.");
            let h = ch(...d, t);
            h.length === 0 && (h = Aa(i, t)), a.push(Ve(a.pop(), h)), i.nodes = [];
            return;
          }
          let u = ht.encloseBrace(i),
            l = i.queue,
            c = i;
          for (; c.type !== "brace" && c.type !== "root" && c.parent;) c = c.parent, l = c.queue;
          for (let d = 0; d < i.nodes.length; d++) {
            let h = i.nodes[d];
            if (h.type === "comma" && i.type === "brace") {
              d === 1 && l.push(""), l.push("");
              continue;
            }
            if (h.type === "close") {
              a.push(Ve(a.pop(), l, u));
              continue;
            }
            if (h.value && h.type !== "open") {
              l.push(Ve(l.pop(), h.value));
              continue;
            }
            h.nodes && r(h, i);
          }
          return l;
        };
      return ht.flatten(r(e));
    };
  ka.exports = lh;
});
var Ta = H((Pm, _a) => {
  "use strict";

  _a.exports = {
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
var La = H((Lm, Pa) => {
  "use strict";

  var fh = pn(),
    {
      MAX_LENGTH: Ra,
      CHAR_BACKSLASH: _r,
      CHAR_BACKTICK: ph,
      CHAR_COMMA: hh,
      CHAR_DOT: dh,
      CHAR_LEFT_PARENTHESES: gh,
      CHAR_RIGHT_PARENTHESES: mh,
      CHAR_LEFT_CURLY_BRACE: yh,
      CHAR_RIGHT_CURLY_BRACE: xh,
      CHAR_LEFT_SQUARE_BRACKET: Ca,
      CHAR_RIGHT_SQUARE_BRACKET: Oa,
      CHAR_DOUBLE_QUOTE: vh,
      CHAR_SINGLE_QUOTE: bh,
      CHAR_NO_BREAK_SPACE: wh,
      CHAR_ZERO_WIDTH_NOBREAK_SPACE: Sh
    } = Ta(),
    Ah = (e, t = {}) => {
      if (typeof e != "string") throw new TypeError("Expected a string");
      let n = t || {},
        r = typeof n.maxLength == "number" ? Math.min(Ra, n.maxLength) : Ra;
      if (e.length > r) throw new SyntaxError(`Input length (${e.length}), exceeds max characters (${r})`);
      let i = {
          type: "root",
          input: e,
          nodes: []
        },
        o = [i],
        s = i,
        a = i,
        u = 0,
        l = e.length,
        c = 0,
        d = 0,
        h,
        v = () => e[c++],
        m = w => {
          if (w.type === "text" && a.type === "dot" && (a.type = "text"), a && a.type === "text" && w.type === "text") {
            a.value += w.value;
            return;
          }
          return s.nodes.push(w), w.parent = s, w.prev = a, a = w, w;
        };
      for (m({
        type: "bos"
      }); c < l;) if (s = o[o.length - 1], h = v(), !(h === Sh || h === wh)) {
        if (h === _r) {
          m({
            type: "text",
            value: (t.keepEscaping ? h : "") + v()
          });
          continue;
        }
        if (h === Oa) {
          m({
            type: "text",
            value: "\\" + h
          });
          continue;
        }
        if (h === Ca) {
          u++;
          let w;
          for (; c < l && (w = v());) {
            if (h += w, w === Ca) {
              u++;
              continue;
            }
            if (w === _r) {
              h += v();
              continue;
            }
            if (w === Oa && (u--, u === 0)) break;
          }
          m({
            type: "text",
            value: h
          });
          continue;
        }
        if (h === gh) {
          s = m({
            type: "paren",
            nodes: []
          }), o.push(s), m({
            type: "text",
            value: h
          });
          continue;
        }
        if (h === mh) {
          if (s.type !== "paren") {
            m({
              type: "text",
              value: h
            });
            continue;
          }
          s = o.pop(), m({
            type: "text",
            value: h
          }), s = o[o.length - 1];
          continue;
        }
        if (h === vh || h === bh || h === ph) {
          let w = h,
            T;
          for (t.keepQuotes !== !0 && (h = ""); c < l && (T = v());) {
            if (T === _r) {
              h += T + v();
              continue;
            }
            if (T === w) {
              t.keepQuotes === !0 && (h += T);
              break;
            }
            h += T;
          }
          m({
            type: "text",
            value: h
          });
          continue;
        }
        if (h === yh) {
          d++;
          let T = {
            type: "brace",
            open: !0,
            close: !1,
            dollar: a.value && a.value.slice(-1) === "$" || s.dollar === !0,
            depth: d,
            commas: 0,
            ranges: 0,
            nodes: []
          };
          s = m(T), o.push(s), m({
            type: "open",
            value: h
          });
          continue;
        }
        if (h === xh) {
          if (s.type !== "brace") {
            m({
              type: "text",
              value: h
            });
            continue;
          }
          let w = "close";
          s = o.pop(), s.close = !0, m({
            type: w,
            value: h
          }), d--, s = o[o.length - 1];
          continue;
        }
        if (h === hh && d > 0) {
          if (s.ranges > 0) {
            s.ranges = 0;
            let w = s.nodes.shift();
            s.nodes = [w, {
              type: "text",
              value: fh(s)
            }];
          }
          m({
            type: "comma",
            value: h
          }), s.commas++;
          continue;
        }
        if (h === dh && d > 0 && s.commas === 0) {
          let w = s.nodes;
          if (d === 0 || w.length === 0) {
            m({
              type: "text",
              value: h
            });
            continue;
          }
          if (a.type === "dot") {
            if (s.range = [], a.value += h, a.type = "range", s.nodes.length !== 3 && s.nodes.length !== 5) {
              s.invalid = !0, s.ranges = 0, a.type = "text";
              continue;
            }
            s.ranges++, s.args = [];
            continue;
          }
          if (a.type === "range") {
            w.pop();
            let T = w[w.length - 1];
            T.value += a.value + h, a = T, s.ranges--;
            continue;
          }
          m({
            type: "dot",
            value: h
          });
          continue;
        }
        m({
          type: "text",
          value: h
        });
      }
      do if (s = o.pop(), s.type !== "root") {
        s.nodes.forEach(N => {
          N.nodes || (N.type === "open" && (N.isOpen = !0), N.type === "close" && (N.isClose = !0), N.nodes || (N.type = "text"), N.invalid = !0);
        });
        let w = o[o.length - 1],
          T = w.nodes.indexOf(s);
        w.nodes.splice(T, 1, ...s.nodes);
      } while (o.length > 0);
      return m({
        type: "eos"
      }), i;
    };
  Pa.exports = Ah;
});
var Fa = H((Im, Na) => {
  "use strict";

  var Ia = pn(),
    kh = Sa(),
    Eh = Ea(),
    _h = La(),
    be = (e, t = {}) => {
      let n = [];
      if (Array.isArray(e)) for (let r of e) {
        let i = be.create(r, t);
        Array.isArray(i) ? n.push(...i) : n.push(i);
      } else n = [].concat(be.create(e, t));
      return t && t.expand === !0 && t.nodupes === !0 && (n = [...new Set(n)]), n;
    };
  be.parse = (e, t = {}) => _h(e, t);
  be.stringify = (e, t = {}) => Ia(typeof e == "string" ? be.parse(e, t) : e, t);
  be.compile = (e, t = {}) => (typeof e == "string" && (e = be.parse(e, t)), kh(e, t));
  be.expand = (e, t = {}) => {
    typeof e == "string" && (e = be.parse(e, t));
    let n = Eh(e, t);
    return t.noempty === !0 && (n = n.filter(Boolean)), t.nodupes === !0 && (n = [...new Set(n)]), n;
  };
  be.create = (e, t = {}) => e === "" || e.length < 3 ? [e] : t.expand !== !0 ? be.compile(e, t) : be.expand(e, t);
  Na.exports = be;
});
var Lt = H((Nm, qa) => {
  "use strict";

  var Th = require("path"),
    Ee = "\\\\/",
    Ma = `[^${Ee}]`,
    Ce = "\\.",
    Rh = "\\+",
    Ch = "\\?",
    gn = "\\/",
    Oh = "(?=.)",
    Da = "[^/]",
    Tr = `(?:${gn}|$)`,
    ja = `(?:^|${gn})`,
    Rr = `${Ce}{1,2}${Tr}`,
    Ph = `(?!${Ce})`,
    Lh = `(?!${ja}${Rr})`,
    Ih = `(?!${Ce}{0,1}${Tr})`,
    Nh = `(?!${Rr})`,
    Fh = `[^.${gn}]`,
    Mh = `${Da}*?`,
    Ha = {
      DOT_LITERAL: Ce,
      PLUS_LITERAL: Rh,
      QMARK_LITERAL: Ch,
      SLASH_LITERAL: gn,
      ONE_CHAR: Oh,
      QMARK: Da,
      END_ANCHOR: Tr,
      DOTS_SLASH: Rr,
      NO_DOT: Ph,
      NO_DOTS: Lh,
      NO_DOT_SLASH: Ih,
      NO_DOTS_SLASH: Nh,
      QMARK_NO_DOT: Fh,
      STAR: Mh,
      START_ANCHOR: ja
    },
    Dh = {
      ...Ha,
      SLASH_LITERAL: `[${Ee}]`,
      QMARK: Ma,
      STAR: `${Ma}*?`,
      DOTS_SLASH: `${Ce}{1,2}(?:[${Ee}]|$)`,
      NO_DOT: `(?!${Ce})`,
      NO_DOTS: `(?!(?:^|[${Ee}])${Ce}{1,2}(?:[${Ee}]|$))`,
      NO_DOT_SLASH: `(?!${Ce}{0,1}(?:[${Ee}]|$))`,
      NO_DOTS_SLASH: `(?!${Ce}{1,2}(?:[${Ee}]|$))`,
      QMARK_NO_DOT: `[^.${Ee}]`,
      START_ANCHOR: `(?:^|[${Ee}])`,
      END_ANCHOR: `(?:[${Ee}]|$)`
    },
    jh = {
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
  qa.exports = {
    MAX_LENGTH: 1024 * 64,
    POSIX_REGEX_SOURCE: jh,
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
    SEP: Th.sep,
    extglobChars(e) {
      return {
        "!": {
          type: "negate",
          open: "(?:(?!(?:",
          close: `))${e.STAR})`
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
    globChars(e) {
      return e === !0 ? Dh : Ha;
    }
  };
});
var It = H(ye => {
  "use strict";

  var Hh = require("path"),
    qh = process.platform === "win32",
    {
      REGEX_BACKSLASH: $h,
      REGEX_REMOVE_BACKSLASH: Uh,
      REGEX_SPECIAL_CHARS: Bh,
      REGEX_SPECIAL_CHARS_GLOBAL: Gh
    } = Lt();
  ye.isObject = e => e !== null && typeof e == "object" && !Array.isArray(e);
  ye.hasRegexChars = e => Bh.test(e);
  ye.isRegexChar = e => e.length === 1 && ye.hasRegexChars(e);
  ye.escapeRegex = e => e.replace(Gh, "\\$1");
  ye.toPosixSlashes = e => e.replace($h, "/");
  ye.removeBackslashes = e => e.replace(Uh, t => t === "\\" ? "" : t);
  ye.supportsLookbehinds = () => {
    let e = process.version.slice(1).split(".").map(Number);
    return e.length === 3 && e[0] >= 9 || e[0] === 8 && e[1] >= 10;
  };
  ye.isWindows = e => e && typeof e.windows == "boolean" ? e.windows : qh === !0 || Hh.sep === "\\";
  ye.escapeLast = (e, t, n) => {
    let r = e.lastIndexOf(t, n);
    return r === -1 ? e : e[r - 1] === "\\" ? ye.escapeLast(e, t, r - 1) : `${e.slice(0, r)}\\${e.slice(r)}`;
  };
  ye.removePrefix = (e, t = {}) => {
    let n = e;
    return n.startsWith("./") && (n = n.slice(2), t.prefix = "./"), n;
  };
  ye.wrapOutput = (e, t = {}, n = {}) => {
    let r = n.contains ? "" : "^",
      i = n.contains ? "" : "$",
      o = `${r}(?:${e})${i}`;
    return t.negated === !0 && (o = `(?:^(?!${o}).*$)`), o;
  };
});
var Ja = H((Mm, Va) => {
  "use strict";

  var $a = It(),
    {
      CHAR_ASTERISK: Cr,
      CHAR_AT: Wh,
      CHAR_BACKWARD_SLASH: Nt,
      CHAR_COMMA: Yh,
      CHAR_DOT: Or,
      CHAR_EXCLAMATION_MARK: Pr,
      CHAR_FORWARD_SLASH: Ya,
      CHAR_LEFT_CURLY_BRACE: Lr,
      CHAR_LEFT_PARENTHESES: Ir,
      CHAR_LEFT_SQUARE_BRACKET: Vh,
      CHAR_PLUS: Jh,
      CHAR_QUESTION_MARK: Ua,
      CHAR_RIGHT_CURLY_BRACE: Kh,
      CHAR_RIGHT_PARENTHESES: Ba,
      CHAR_RIGHT_SQUARE_BRACKET: Xh
    } = Lt(),
    Ga = e => e === Ya || e === Nt,
    Wa = e => {
      e.isPrefix !== !0 && (e.depth = e.isGlobstar ? 1 / 0 : 1);
    },
    zh = (e, t) => {
      let n = t || {},
        r = e.length - 1,
        i = n.parts === !0 || n.scanToEnd === !0,
        o = [],
        s = [],
        a = [],
        u = e,
        l = -1,
        c = 0,
        d = 0,
        h = !1,
        v = !1,
        m = !1,
        w = !1,
        T = !1,
        N = !1,
        L = !1,
        k = !1,
        O = !1,
        F = !1,
        M = 0,
        _,
        b,
        x = {
          value: "",
          depth: 0,
          isGlob: !1
        },
        C = () => l >= r,
        p = () => u.charCodeAt(l + 1),
        y = () => (_ = b, u.charCodeAt(++l));
      for (; l < r;) {
        b = y();
        let E;
        if (b === Nt) {
          L = x.backslashes = !0, b = y(), b === Lr && (N = !0);
          continue;
        }
        if (N === !0 || b === Lr) {
          for (M++; C() !== !0 && (b = y());) {
            if (b === Nt) {
              L = x.backslashes = !0, y();
              continue;
            }
            if (b === Lr) {
              M++;
              continue;
            }
            if (N !== !0 && b === Or && (b = y()) === Or) {
              if (h = x.isBrace = !0, m = x.isGlob = !0, F = !0, i === !0) continue;
              break;
            }
            if (N !== !0 && b === Yh) {
              if (h = x.isBrace = !0, m = x.isGlob = !0, F = !0, i === !0) continue;
              break;
            }
            if (b === Kh && (M--, M === 0)) {
              N = !1, h = x.isBrace = !0, F = !0;
              break;
            }
          }
          if (i === !0) continue;
          break;
        }
        if (b === Ya) {
          if (o.push(l), s.push(x), x = {
            value: "",
            depth: 0,
            isGlob: !1
          }, F === !0) continue;
          if (_ === Or && l === c + 1) {
            c += 2;
            continue;
          }
          d = l + 1;
          continue;
        }
        if (n.noext !== !0 && (b === Jh || b === Wh || b === Cr || b === Ua || b === Pr) === !0 && p() === Ir) {
          if (m = x.isGlob = !0, w = x.isExtglob = !0, F = !0, b === Pr && l === c && (O = !0), i === !0) {
            for (; C() !== !0 && (b = y());) {
              if (b === Nt) {
                L = x.backslashes = !0, b = y();
                continue;
              }
              if (b === Ba) {
                m = x.isGlob = !0, F = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (b === Cr) {
          if (_ === Cr && (T = x.isGlobstar = !0), m = x.isGlob = !0, F = !0, i === !0) continue;
          break;
        }
        if (b === Ua) {
          if (m = x.isGlob = !0, F = !0, i === !0) continue;
          break;
        }
        if (b === Vh) {
          for (; C() !== !0 && (E = y());) {
            if (E === Nt) {
              L = x.backslashes = !0, y();
              continue;
            }
            if (E === Xh) {
              v = x.isBracket = !0, m = x.isGlob = !0, F = !0;
              break;
            }
          }
          if (i === !0) continue;
          break;
        }
        if (n.nonegate !== !0 && b === Pr && l === c) {
          k = x.negated = !0, c++;
          continue;
        }
        if (n.noparen !== !0 && b === Ir) {
          if (m = x.isGlob = !0, i === !0) {
            for (; C() !== !0 && (b = y());) {
              if (b === Ir) {
                L = x.backslashes = !0, b = y();
                continue;
              }
              if (b === Ba) {
                F = !0;
                break;
              }
            }
            continue;
          }
          break;
        }
        if (m === !0) {
          if (F = !0, i === !0) continue;
          break;
        }
      }
      n.noext === !0 && (w = !1, m = !1);
      let S = u,
        A = "",
        f = "";
      c > 0 && (A = u.slice(0, c), u = u.slice(c), d -= c), S && m === !0 && d > 0 ? (S = u.slice(0, d), f = u.slice(d)) : m === !0 ? (S = "", f = u) : S = u, S && S !== "" && S !== "/" && S !== u && Ga(S.charCodeAt(S.length - 1)) && (S = S.slice(0, -1)), n.unescape === !0 && (f && (f = $a.removeBackslashes(f)), S && L === !0 && (S = $a.removeBackslashes(S)));
      let g = {
        prefix: A,
        input: e,
        start: c,
        base: S,
        glob: f,
        isBrace: h,
        isBracket: v,
        isGlob: m,
        isExtglob: w,
        isGlobstar: T,
        negated: k,
        negatedExtglob: O
      };
      if (n.tokens === !0 && (g.maxDepth = 0, Ga(b) || s.push(x), g.tokens = s), n.parts === !0 || n.tokens === !0) {
        let E;
        for (let R = 0; R < o.length; R++) {
          let P = E ? E + 1 : c,
            I = o[R],
            D = e.slice(P, I);
          n.tokens && (R === 0 && c !== 0 ? (s[R].isPrefix = !0, s[R].value = A) : s[R].value = D, Wa(s[R]), g.maxDepth += s[R].depth), (R !== 0 || D !== "") && a.push(D), E = I;
        }
        if (E && E + 1 < e.length) {
          let R = e.slice(E + 1);
          a.push(R), n.tokens && (s[s.length - 1].value = R, Wa(s[s.length - 1]), g.maxDepth += s[s.length - 1].depth);
        }
        g.slashes = o, g.parts = a;
      }
      return g;
    };
  Va.exports = zh;
});