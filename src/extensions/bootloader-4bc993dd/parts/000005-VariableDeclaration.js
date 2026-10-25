var Bs = Object.create;
  var ur = Object.defineProperty;
  var Hs = Object.getOwnPropertyDescriptor;
  var Ms = Object.getOwnPropertyNames;
  var $s = Object.getPrototypeOf,
    Fs = Object.prototype.hasOwnProperty;
  var E = (e => typeof require < "u" ? require : typeof Proxy < "u" ? new Proxy(e, {
    get: (t, r) => (typeof require < "u" ? require : t)[r]
  }) : e)(function (e) {
    if (typeof require < "u") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + e + '" is not supported');
  });
  var w = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports);
  var Us = (e, t, r, n) => {
    if (t && typeof t == "object" || typeof t == "function") for (let s of Ms(t)) !Fs.call(e, s) && s !== r && ur(e, s, {
      get: () => t[s],
      enumerable: !(n = Hs(t, s)) || n.enumerable
    });
    return e;
  };
  var se = (e, t, r) => (r = e != null ? Bs($s(e)) : {}, Us(t || !e || !e.__esModule ? ur(r, "default", {
    value: e,
    enumerable: !0
  }) : r, e));
  var Ye = w(Z => {
    "use strict";

    Z.isInteger = e => typeof e == "number" ? Number.isInteger(e) : typeof e == "string" && e.trim() !== "" ? Number.isInteger(Number(e)) : !1;
    Z.find = (e, t) => e.nodes.find(r => r.type === t);
    Z.exceedsLimit = (e, t, r = 1, n) => n === !1 || !Z.isInteger(e) || !Z.isInteger(t) ? !1 : (Number(t) - Number(e)) / Number(r) >= n;
    Z.escapeNode = (e, t = 0, r) => {
      let n = e.nodes[t];
      n && (r && n.type === r || n.type === "open" || n.type === "close") && n.escaped !== !0 && (n.value = "\\" + n.value, n.escaped = !0);
    };
    Z.encloseBrace = e => e.type !== "brace" || e.commas >> 0 + e.ranges >> 0 ? !1 : (e.invalid = !0, !0);
    Z.isInvalidBrace = e => e.type !== "brace" ? !1 : e.invalid === !0 || e.dollar ? !0 : !(e.commas >> 0 + e.ranges >> 0) || e.open !== !0 || e.close !== !0 ? (e.invalid = !0, !0) : !1;
    Z.isOpenOrClose = e => e.type === "open" || e.type === "close" ? !0 : e.open === !0 || e.close === !0;
    Z.reduce = e => e.reduce((t, r) => (r.type === "text" && t.push(r.value), r.type === "range" && (r.type = "text"), t), []);
    Z.flatten = (...e) => {
      let t = [],
        r = n => {
          for (let s = 0; s < n.length; s++) {
            let o = n[s];
            if (Array.isArray(o)) {
              r(o);
              continue;
            }
            o !== void 0 && t.push(o);
          }
          return t;
        };
      return r(e), t;
    };
  });
  var Ze = w((Wa, fr) => {
    "use strict";

    var cr = Ye();
    fr.exports = (e, t = {}) => {
      let r = (n, s = {}) => {
        let o = t.escapeInvalid && cr.isInvalidBrace(s),
          i = n.invalid === !0 && t.escapeInvalid === !0,
          a = "";
        if (n.value) return (o || i) && cr.isOpenOrClose(n) ? "\\" + n.value : n.value;
        if (n.value) return n.value;
        if (n.nodes) for (let l of n.nodes) a += r(l);
        return a;
      };
      return r(e);
    };
  });
  var dr = w((Ga, pr) => {
    "use strict";

    pr.exports = function (e) {
      return typeof e == "number" ? e - e === 0 : typeof e == "string" && e.trim() !== "" ? Number.isFinite ? Number.isFinite(+e) : isFinite(+e) : !1;
    };
  });
  var vr = w((Va, Sr) => {
    "use strict";

    var hr = dr(),
      ye = (e, t, r) => {
        if (hr(e) === !1) throw new TypeError("toRegexRange: expected the first argument to be a number");
        if (t === void 0 || e === t) return String(e);
        if (hr(t) === !1) throw new TypeError("toRegexRange: expected the second argument to be a number.");
        let n = {
          relaxZeros: !0,
          ...r
        };
        typeof n.strictZeros == "boolean" && (n.relaxZeros = n.strictZeros === !1);
        let s = String(n.relaxZeros),
          o = String(n.shorthand),
          i = String(n.capture),
          a = String(n.wrap),
          l = e + ":" + t + "=" + s + o + i + a;
        if (ye.cache.hasOwnProperty(l)) return ye.cache[l].result;
        let u = Math.min(e, t),
          c = Math.max(e, t);
        if (Math.abs(u - c) === 1) {
          let m = e + "|" + t;
          return n.capture ? `(${m})` : n.wrap === !1 ? m : `(?:${m})`;
        }
        let g = br(e) || br(t),
          p = {
            min: e,
            max: t,
            a: u,
            b: c
          },
          b = [],
          _ = [];
        if (g && (p.isPadded = g, p.maxLen = String(p.max).length), u < 0) {
          let m = c < 0 ? Math.abs(c) : 1;
          _ = gr(m, Math.abs(u), p, n), u = p.a = 0;
        }
        return c >= 0 && (b = gr(u, c, p, n)), p.negatives = _, p.positives = b, p.result = js(_, b, n), n.capture === !0 ? p.result = `(${p.result})` : n.wrap !== !1 && b.length + _.length > 1 && (p.result = `(?:${p.result})`), ye.cache[l] = p, p.result;
      };
    function js(e, t, r) {
      let n = Et(e, t, "-", !1, r) || [],
        s = Et(t, e, "", !1, r) || [],
        o = Et(e, t, "-?", !0, r) || [];
      return n.concat(o).concat(s).join("|");
    }
    function qs(e, t) {
      let r = 1,
        n = 1,
        s = _r(e, r),
        o = new Set([t]);
      for (; e <= s && s <= t;) o.add(s), r += 1, s = _r(e, r);
      for (s = yr(t + 1, n) - 1; e < s && s <= t;) o.add(s), n += 1, s = yr(t + 1, n) - 1;
      return o = [...o], o.sort(Vs), o;
    }
    function Ws(e, t, r) {
      if (e === t) return {
        pattern: e,
        count: [],
        digits: 0
      };
      let n = Gs(e, t),
        s = n.length,
        o = "",
        i = 0;
      for (let a = 0; a < s; a++) {
        let [l, u] = n[a];
        l === u ? o += l : l !== "0" || u !== "9" ? o += Ks(l, u, r) : i++;
      }
      return i && (o += r.shorthand === !0 ? "\\d" : "[0-9]"), {
        pattern: o,
        count: [i],
        digits: s
      };
    }
    function gr(e, t, r, n) {
      let s = qs(e, t),
        o = [],
        i = e,
        a;
      for (let l = 0; l < s.length; l++) {
        let u = s[l],
          c = Ws(String(i), String(u), n),
          g = "";
        if (!r.isPadded && a && a.pattern === c.pattern) {
          a.count.length > 1 && a.count.pop(), a.count.push(c.count[0]), a.string = a.pattern + xr(a.count), i = u + 1;
          continue;
        }
        r.isPadded && (g = Xs(u, r, n)), c.string = g + c.pattern + xr(c.count), o.push(c), i = u + 1, a = c;
      }
      return o;
    }
    function Et(e, t, r, n, s) {
      let o = [];
      for (let i of e) {
        let {
          string: a
        } = i;
        !n && !mr(t, "string", a) && o.push(r + a), n && mr(t, "string", a) && o.push(r + a);
      }
      return o;
    }
    function Gs(e, t) {
      let r = [];
      for (let n = 0; n < e.length; n++) r.push([e[n], t[n]]);
      return r;
    }
    function Vs(e, t) {
      return e > t ? 1 : t > e ? -1 : 0;
    }
    function mr(e, t, r) {
      return e.some(n => n[t] === r);
    }
    function _r(e, t) {
      return Number(String(e).slice(0, -t) + "9".repeat(t));
    }
    function yr(e, t) {
      return e - e % Math.pow(10, t);
    }
    function xr(e) {
      let [t = 0, r = ""] = e;
      return r || t > 1 ? `{${t + (r ? "," + r : "")}}` : "";
    }
    function Ks(e, t, r) {
      return `[${e}${t - e === 1 ? "" : "-"}${t}]`;
    }
    function br(e) {
      return /^-?(0+)\d/.test(e);
    }
    function Xs(e, t, r) {
      if (!t.isPadded) return e;
      let n = Math.abs(t.maxLen - String(e).length),
        s = r.relaxZeros !== !1;
      switch (n) {
        case 0:
          return "";
        case 1:
          return s ? "0?" : "0";
        case 2:
          return s ? "0{0,2}" : "00";
        default:
          return s ? `0{0,${n}}` : `0{${n}}`;
      }
    }
    ye.cache = {};
    ye.clearCache = () => ye.cache = {};
    Sr.exports = ye;
  });
  var Rt = w((Ka, kr) => {
    "use strict";

    var zs = E("util"),
      Tr = vr(),
      Er = e => e !== null && typeof e == "object" && !Array.isArray(e),
      Qs = e => t => e === !0 ? Number(t) : String(t),
      Tt = e => typeof e == "number" || typeof e == "string" && e !== "",
      Ne = e => Number.isInteger(+e),
      Ct = e => {
        let t = `${e}`,
          r = -1;
        if (t[0] === "-" && (t = t.slice(1)), t === "0") return !1;
        for (; t[++r] === "0";);
        return r > 0;
      },
      Ys = (e, t, r) => typeof e == "string" || typeof t == "string" ? !0 : r.stringify === !0,
      Zs = (e, t, r) => {
        if (t > 0) {
          let n = e[0] === "-" ? "-" : "";
          n && (e = e.slice(1)), e = n + e.padStart(n ? t - 1 : t, "0");
        }
        return r === !1 ? String(e) : e;
      },
      et = (e, t) => {
        let r = e[0] === "-" ? "-" : "";
        for (r && (e = e.slice(1), t--); e.length < t;) e = "0" + e;
        return r ? "-" + e : e;
      },
      Js = (e, t, r) => {
        e.negatives.sort((a, l) => a < l ? -1 : a > l ? 1 : 0), e.positives.sort((a, l) => a < l ? -1 : a > l ? 1 : 0);
        let n = t.capture ? "" : "?:",
          s = "",
          o = "",
          i;
        return e.positives.length && (s = e.positives.map(a => et(String(a), r)).join("|")), e.negatives.length && (o = `-(${n}${e.negatives.map(a => et(String(a), r)).join("|")})`), s && o ? i = `${s}|${o}` : i = s || o, t.wrap ? `(${n}${i})` : i;
      },
      Cr = (e, t, r, n) => {
        if (r) return Tr(e, t, {
          wrap: !1,
          ...n
        });
        let s = String.fromCharCode(e);
        if (e === t) return s;
        let o = String.fromCharCode(t);
        return `[${s}-${o}]`;
      },
      Rr = (e, t, r) => {
        if (Array.isArray(e)) {
          let n = r.wrap === !0,
            s = r.capture ? "" : "?:";
          return n ? `(${s}${e.join("|")})` : e.join("|");
        }
        return Tr(e, t, r);
      },
      Ar = (...e) => new RangeError("Invalid range arguments: " + zs.inspect(...e)),
      wr = (e, t, r) => {
        if (r.strictRanges === !0) throw Ar([e, t]);
        return [];
      },
      eo = (e, t) => {
        if (t.strictRanges === !0) throw new TypeError(`Expected step "${e}" to be a number`);
        return [];
      },
      to = (e, t, r = 1, n = {}) => {
        let s = Number(e),
          o = Number(t);
        if (!Number.isInteger(s) || !Number.isInteger(o)) {
          if (n.strictRanges === !0) throw Ar([e, t]);
          return [];
        }
        s === 0 && (s = 0), o === 0 && (o = 0);
        let i = s > o,
          a = String(e),
          l = String(t),
          u = String(r);
        r = Math.max(Math.abs(r), 1);
        let c = Ct(a) || Ct(l) || Ct(u),
          g = c ? Math.max(a.length, l.length, u.length) : 0,
          p = c === !1 && Ys(e, t, n) === !1,
          b = n.transform || Qs(p);
        if (n.toRegex && r === 1) return Cr(et(e, g), et(t, g), !0, n);
        let _ = {
            negatives: [],
            positives: []
          },
          m = $ => _[$ < 0 ? "negatives" : "positives"].push(Math.abs($)),
          v = [],
          k = 0;
        for (; i ? s >= o : s <= o;) n.toRegex === !0 && r > 1 ? m(s) : v.push(Zs(b(s, k), g, p)), s = i ? s - r : s + r, k++;
        return n.toRegex === !0 ? r > 1 ? Js(_, n, g) : Rr(v, null, {
          wrap: !1,
          ...n
        }) : v;
      },
      ro = (e, t, r = 1, n = {}) => {
        if (!Ne(e) && e.length > 1 || !Ne(t) && t.length > 1) return wr(e, t, n);
        let s = n.transform || (p => String.fromCharCode(p)),
          o = `${e}`.charCodeAt(0),
          i = `${t}`.charCodeAt(0),
          a = o > i,
          l = Math.min(o, i),
          u = Math.max(o, i);
        if (n.toRegex && r === 1) return Cr(l, u, !1, n);
        let c = [],
          g = 0;
        for (; a ? o >= i : o <= i;) c.push(s(o, g)), o = a ? o - r : o + r, g++;
        return n.toRegex === !0 ? Rr(c, null, {
          wrap: !1,
          options: n
        }) : c;
      },
      Je = (e, t, r, n = {}) => {
        if (t == null && Tt(e)) return [e];
        if (!Tt(e) || !Tt(t)) return wr(e, t, n);
        if (typeof r == "function") return Je(e, t, 1, {
          transform: r
        });
        if (Er(r)) return Je(e, t, 0, r);
        let s = {
          ...n
        };
        return s.capture === !0 && (s.wrap = !0), r = r || s.step || 1, Ne(r) ? Ne(e) && Ne(t) ? to(e, t, r, s) : ro(e, t, Math.max(Math.abs(r), 1), s) : r != null && !Er(r) ? eo(r, s) : Je(e, t, 1, r);
      };
    kr.exports = Je;
  });
  var Nr = w((Xa, Ir) => {
    "use strict";

    var no = Rt(),
      Or = Ye(),
      so = (e, t = {}) => {
        let r = (n, s = {}) => {
          let o = Or.isInvalidBrace(s),
            i = n.invalid === !0 && t.escapeInvalid === !0,
            a = o === !0 || i === !0,
            l = t.escapeInvalid === !0 ? "\\" : "",
            u = "";
          if (n.isOpen === !0) return l + n.value;
          if (n.isClose === !0) return console.log("node.isClose", l, n.value), l + n.value;
          if (n.type === "open") return a ? l + n.value : "(";
          if (n.type === "close") return a ? l + n.value : ")";
          if (n.type === "comma") return n.prev.type === "comma" ? "" : a ? n.value : "|";
          if (n.value) return n.value;
          if (n.nodes && n.ranges > 0) {
            let c = Or.reduce(n.nodes),
              g = no(...c, {
                ...t,
                wrap: !1,
                toRegex: !0,
                strictZeros: !0
              });
            if (g.length !== 0) return c.length > 1 && g.length > 1 ? `(${g})` : g;
          }
          if (n.nodes) for (let c of n.nodes) u += r(c, n);
          return u;
        };
        return r(e);
      };
    Ir.exports = so;
  });
  var Dr = w((za, Lr) => {
    "use strict";

    var oo = Rt(),
      Pr = Ze(),
      Ce = Ye(),
      xe = (e = "", t = "", r = !1) => {
        let n = [];
        if (e = [].concat(e), t = [].concat(t), !t.length) return e;
        if (!e.length) return r ? Ce.flatten(t).map(s => `{${s}}`) : t;
        for (let s of e) if (Array.isArray(s)) for (let o of s) n.push(xe(o, t, r));else for (let o of t) r === !0 && typeof o == "string" && (o = `{${o}}`), n.push(Array.isArray(o) ? xe(s, o, r) : s + o);
        return Ce.flatten(n);
      },
      io = (e, t = {}) => {
        let r = t.rangeLimit === void 0 ? 1e3 : t.rangeLimit,
          n = (s, o = {}) => {
            s.queue = [];
            let i = o,
              a = o.queue;
            for (; i.type !== "brace" && i.type !== "root" && i.parent;) i = i.parent, a = i.queue;
            if (s.invalid || s.dollar) {
              a.push(xe(a.pop(), Pr(s, t)));
              return;
            }
            if (s.type === "brace" && s.invalid !== !0 && s.nodes.length === 2) {
              a.push(xe(a.pop(), ["{}"]));
              return;
            }
            if (s.nodes && s.ranges > 0) {
              let g = Ce.reduce(s.nodes);
              if (Ce.exceedsLimit(...g, t.step, r)) throw new RangeError("expanded array length exceeds range limit. Use options.rangeLimit to increase or disable the limit.");
              let p = oo(...g, t);
              p.length === 0 && (p = Pr(s, t)), a.push(xe(a.pop(), p)), s.nodes = [];
              return;
            }
            let l = Ce.encloseBrace(s),
              u = s.queue,
              c = s;
            for (; c.type !== "brace" && c.type !== "root" && c.parent;) c = c.parent, u = c.queue;
            for (let g = 0; g < s.nodes.length; g++) {
              let p = s.nodes[g];
              if (p.type === "comma" && s.type === "brace") {
                g === 1 && u.push(""), u.push("");
                continue;
              }
              if (p.type === "close") {
                a.push(xe(a.pop(), u, l));
                continue;
              }
              if (p.value && p.type !== "open") {
                u.push(xe(u.pop(), p.value));
                continue;
              }
              p.nodes && n(p, s);
            }
            return u;
          };
        return Ce.flatten(n(e));
      };
    Lr.exports = io;
  });
  var Hr = w((Qa, Br) => {
    "use strict";

    Br.exports = {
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
  var jr = w((Ya, Ur) => {
    "use strict";

    var ao = Ze(),
      {
        MAX_LENGTH: Mr,
        CHAR_BACKSLASH: At,
        CHAR_BACKTICK: lo,
        CHAR_COMMA: uo,
        CHAR_DOT: co,
        CHAR_LEFT_PARENTHESES: fo,
        CHAR_RIGHT_PARENTHESES: po,
        CHAR_LEFT_CURLY_BRACE: ho,
        CHAR_RIGHT_CURLY_BRACE: go,
        CHAR_LEFT_SQUARE_BRACKET: $r,
        CHAR_RIGHT_SQUARE_BRACKET: Fr,
        CHAR_DOUBLE_QUOTE: mo,
        CHAR_SINGLE_QUOTE: _o,
        CHAR_NO_BREAK_SPACE: yo,
        CHAR_ZERO_WIDTH_NOBREAK_SPACE: xo
      } = Hr(),
      bo = (e, t = {}) => {
        if (typeof e != "string") throw new TypeError("Expected a string");
        let r = t || {},
          n = typeof r.maxLength == "number" ? Math.min(Mr, r.maxLength) : Mr;
        if (e.length > n) throw new SyntaxError(`Input length (${e.length}), exceeds max characters (${n})`);
        let s = {
            type: "root",
            input: e,
            nodes: []
          },
          o = [s],
          i = s,
          a = s,
          l = 0,
          u = e.length,
          c = 0,
          g = 0,
          p,
          b = () => e[c++],
          _ = m => {
            if (m.type === "text" && a.type === "dot" && (a.type = "text"), a && a.type === "text" && m.type === "text") {
              a.value += m.value;
              return;
            }
            return i.nodes.push(m), m.parent = i, m.prev = a, a = m, m;
          };
        for (_({
          type: "bos"
        }); c < u;) if (i = o[o.length - 1], p = b(), !(p === xo || p === yo)) {
          if (p === At) {
            _({
              type: "text",
              value: (t.keepEscaping ? p : "") + b()
            });
            continue;
          }
          if (p === Fr) {
            _({
              type: "text",
              value: "\\" + p
            });
            continue;
          }
          if (p === $r) {
            l++;
            let m;
            for (; c < u && (m = b());) {
              if (p += m, m === $r) {
                l++;
                continue;
              }
              if (m === At) {
                p += b();
                continue;
              }
              if (m === Fr && (l--, l === 0)) break;
            }
            _({
              type: "text",
              value: p
            });
            continue;
          }
          if (p === fo) {
            i = _({
              type: "paren",
              nodes: []
            }), o.push(i), _({
              type: "text",
              value: p
            });
            continue;
          }
          if (p === po) {
            if (i.type !== "paren") {
              _({
                type: "text",
                value: p
              });
              continue;
            }
            i = o.pop(), _({
              type: "text",
              value: p
            }), i = o[o.length - 1];
            continue;
          }
          if (p === mo || p === _o || p === lo) {
            let m = p,
              v;
            for (t.keepQuotes !== !0 && (p = ""); c < u && (v = b());) {
              if (v === At) {
                p += v + b();
                continue;
              }
              if (v === m) {
                t.keepQuotes === !0 && (p += v);
                break;
              }
              p += v;
            }
            _({
              type: "text",
              value: p
            });
            continue;
          }
          if (p === ho) {
            g++;
            let v = {
              type: "brace",
              open: !0,
              close: !1,
              dollar: a.value && a.value.slice(-1) === "$" || i.dollar === !0,
              depth: g,
              commas: 0,
              ranges: 0,
              nodes: []
            };
            i = _(v), o.push(i), _({
              type: "open",
              value: p
            });
            continue;
          }
          if (p === go) {
            if (i.type !== "brace") {
              _({
                type: "text",
                value: p
              });
              continue;
            }
            let m = "close";
            i = o.pop(), i.close = !0, _({
              type: m,
              value: p
            }), g--, i = o[o.length - 1];
            continue;
          }
          if (p === uo && g > 0) {
            if (i.ranges > 0) {
              i.ranges = 0;
              let m = i.nodes.shift();
              i.nodes = [m, {
                type: "text",
                value: ao(i)
              }];
            }
            _({
              type: "comma",
              value: p
            }), i.commas++;
            continue;
          }
          if (p === co && g > 0 && i.commas === 0) {
            let m = i.nodes;
            if (g === 0 || m.length === 0) {
              _({
                type: "text",
                value: p
              });
              continue;
            }
            if (a.type === "dot") {
              if (i.range = [], a.value += p, a.type = "range", i.nodes.length !== 3 && i.nodes.length !== 5) {
                i.invalid = !0, i.ranges = 0, a.type = "text";
                continue;
              }
              i.ranges++, i.args = [];
              continue;
            }
            if (a.type === "range") {
              m.pop();
              let v = m[m.length - 1];
              v.value += a.value + p, a = v, i.ranges--;
              continue;
            }
            _({
              type: "dot",
              value: p
            });
            continue;
          }
          _({
            type: "text",
            value: p
          });
        }
        do if (i = o.pop(), i.type !== "root") {
          i.nodes.forEach(k => {
            k.nodes || (k.type === "open" && (k.isOpen = !0), k.type === "close" && (k.isClose = !0), k.nodes || (k.type = "text"), k.invalid = !0);
          });
          let m = o[o.length - 1],
            v = m.nodes.indexOf(i);
          m.nodes.splice(v, 1, ...i.nodes);
        } while (o.length > 0);
        return _({
          type: "eos"
        }), s;
      };
    Ur.exports = bo;
  });
  var Gr = w((Za, Wr) => {
    "use strict";

    var qr = Ze(),
      So = Nr(),
      vo = Dr(),
      Eo = jr(),
      z = (e, t = {}) => {
        let r = [];
        if (Array.isArray(e)) for (let n of e) {
          let s = z.create(n, t);
          Array.isArray(s) ? r.push(...s) : r.push(s);
        } else r = [].concat(z.create(e, t));
        return t && t.expand === !0 && t.nodupes === !0 && (r = [...new Set(r)]), r;
      };
    z.parse = (e, t = {}) => Eo(e, t);
    z.stringify = (e, t = {}) => qr(typeof e == "string" ? z.parse(e, t) : e, t);
    z.compile = (e, t = {}) => (typeof e == "string" && (e = z.parse(e, t)), So(e, t));
    z.expand = (e, t = {}) => {
      typeof e == "string" && (e = z.parse(e, t));
      let r = vo(e, t);
      return t.noempty === !0 && (r = r.filter(Boolean)), t.nodupes === !0 && (r = [...new Set(r)]), r;
    };
    z.create = (e, t = {}) => e === "" || e.length < 3 ? [e] : t.expand !== !0 ? z.compile(e, t) : z.expand(e, t);
    Wr.exports = z;
  });
  var Pe = w((Ja, Qr) => {
    "use strict";

    var To = E("path"),
      oe = "\\\\/",
      Vr = `[^${oe}]`,
      ue = "\\.",
      Co = "\\+",
      Ro = "\\?",
      tt = "\\/",
      Ao = "(?=.)",
      Kr = "[^/]",
      wt = `(?:${tt}|$)`,
      Xr = `(?:^|${tt})`,
      kt = `${ue}{1,2}${wt}`,
      wo = `(?!${ue})`,
      ko = `(?!${Xr}${kt})`,
      Oo = `(?!${ue}{0,1}${wt})`,
      Io = `(?!${kt})`,
      No = `[^.${tt}]`,
      Po = `${Kr}*?`,
      zr = {
        DOT_LITERAL: ue,
        PLUS_LITERAL: Co,
        QMARK_LITERAL: Ro,
        SLASH_LITERAL: tt,
        ONE_CHAR: Ao,
        QMARK: Kr,
        END_ANCHOR: wt,
        DOTS_SLASH: kt,
        NO_DOT: wo,
        NO_DOTS: ko,
        NO_DOT_SLASH: Oo,
        NO_DOTS_SLASH: Io,
        QMARK_NO_DOT: No,
        STAR: Po,
        START_ANCHOR: Xr
      },
      Lo = {
        ...zr,
        SLASH_LITERAL: `[${oe}]`,
        QMARK: Vr,
        STAR: `${Vr}*?`,
        DOTS_SLASH: `${ue}{1,2}(?:[${oe}]|$)`,
        NO_DOT: `(?!${ue})`,
        NO_DOTS: `(?!(?:^|[${oe}])${ue}{1,2}(?:[${oe}]|$))`,
        NO_DOT_SLASH: `(?!${ue}{0,1}(?:[${oe}]|$))`,
        NO_DOTS_SLASH: `(?!${ue}{1,2}(?:[${oe}]|$))`,
        QMARK_NO_DOT: `[^.${oe}]`,
        START_ANCHOR: `(?:^|[${oe}])`,
        END_ANCHOR: `(?:[${oe}]|$)`
      },
      Do = {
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
    Qr.exports = {
      MAX_LENGTH: 1024 * 64,
      POSIX_REGEX_SOURCE: Do,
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
      SEP: To.sep,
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
        return e === !0 ? Lo : zr;
      }
    };
  });
  var Le = w(K => {
    "use strict";

    var Bo = E("path"),
      Ho = process.platform === "win32",
      {
        REGEX_BACKSLASH: Mo,
        REGEX_REMOVE_BACKSLASH: $o,
        REGEX_SPECIAL_CHARS: Fo,
        REGEX_SPECIAL_CHARS_GLOBAL: Uo
      } = Pe();
    K.isObject = e => e !== null && typeof e == "object" && !Array.isArray(e);
    K.hasRegexChars = e => Fo.test(e);
    K.isRegexChar = e => e.length === 1 && K.hasRegexChars(e);
    K.escapeRegex = e => e.replace(Uo, "\\$1");
    K.toPosixSlashes = e => e.replace(Mo, "/");
    K.removeBackslashes = e => e.replace($o, t => t === "\\" ? "" : t);
    K.supportsLookbehinds = () => {
      let e = process.version.slice(1).split(".").map(Number);
      return e.length === 3 && e[0] >= 9 || e[0] === 8 && e[1] >= 10;
    };
    K.isWindows = e => e && typeof e.windows == "boolean" ? e.windows : Ho === !0 || Bo.sep === "\\";
    K.escapeLast = (e, t, r) => {
      let n = e.lastIndexOf(t, r);
      return n === -1 ? e : e[n - 1] === "\\" ? K.escapeLast(e, t, n - 1) : `${e.slice(0, n)}\\${e.slice(n)}`;
    };
    K.removePrefix = (e, t = {}) => {
      let r = e;
      return r.startsWith("./") && (r = r.slice(2), t.prefix = "./"), r;
    };
    K.wrapOutput = (e, t = {}, r = {}) => {
      let n = r.contains ? "" : "^",
        s = r.contains ? "" : "$",
        o = `${n}(?:${e})${s}`;
      return t.negated === !0 && (o = `(?:^(?!${o}).*$)`), o;
    };
  });
  var sn = w((tl, nn) => {
    "use strict";

    var Yr = Le(),
      {
        CHAR_ASTERISK: Ot,
        CHAR_AT: jo,
        CHAR_BACKWARD_SLASH: De,
        CHAR_COMMA: qo,
        CHAR_DOT: It,
        CHAR_EXCLAMATION_MARK: Nt,
        CHAR_FORWARD_SLASH: rn,
        CHAR_LEFT_CURLY_BRACE: Pt,
        CHAR_LEFT_PARENTHESES: Lt,
        CHAR_LEFT_SQUARE_BRACKET: Wo,
        CHAR_PLUS: Go,
        CHAR_QUESTION_MARK: Zr,
        CHAR_RIGHT_CURLY_BRACE: Vo,
        CHAR_RIGHT_PARENTHESES: Jr,
        CHAR_RIGHT_SQUARE_BRACKET: Ko
      } = Pe(),
      en = e => e === rn || e === De,
      tn = e => {
        e.isPrefix !== !0 && (e.depth = e.isGlobstar ? 1 / 0 : 1);
      },
      Xo = (e, t) => {
        let r = t || {},
          n = e.length - 1,
          s = r.parts === !0 || r.scanToEnd === !0,
          o = [],
          i = [],
          a = [],
          l = e,
          u = -1,
          c = 0,
          g = 0,
          p = !1,
          b = !1,
          _ = !1,
          m = !1,
          v = !1,
          k = !1,
          $ = !1,
          O = !1,
          q = !1,
          B = !1,
          ee = 0,
          F,
          S,
          R = {
            value: "",
            depth: 0,
            isGlob: !1
          },
          U = () => u >= n,
          h = () => l.charCodeAt(u + 1),
          P = () => (F = S, l.charCodeAt(++u));
        for (; u < n;) {
          S = P();
          let G;
          if (S === De) {
            $ = R.backslashes = !0, S = P(), S === Pt && (k = !0);
            continue;
          }
          if (k === !0 || S === Pt) {
            for (ee++; U() !== !0 && (S = P());) {
              if (S === De) {
                $ = R.backslashes = !0, P();
                continue;
              }
              if (S === Pt) {
                ee++;
                continue;
              }
              if (k !== !0 && S === It && (S = P()) === It) {
                if (p = R.isBrace = !0, _ = R.isGlob = !0, B = !0, s === !0) continue;
                break;
              }
              if (k !== !0 && S === qo) {
                if (p = R.isBrace = !0, _ = R.isGlob = !0, B = !0, s === !0) continue;
                break;
              }
              if (S === Vo && (ee--, ee === 0)) {
                k = !1, p = R.isBrace = !0, B = !0;
                break;
              }
            }
            if (s === !0) continue;
            break;
          }
          if (S === rn) {
            if (o.push(u), i.push(R), R = {
              value: "",
              depth: 0,
              isGlob: !1
            }, B === !0) continue;
            if (F === It && u === c + 1) {
              c += 2;
              continue;
            }
            g = u + 1;
            continue;
          }
          if (r.noext !== !0 && (S === Go || S === jo || S === Ot || S === Zr || S === Nt) === !0 && h() === Lt) {
            if (_ = R.isGlob = !0, m = R.isExtglob = !0, B = !0, S === Nt && u === c && (q = !0), s === !0) {
              for (; U() !== !0 && (S = P());) {
                if (S === De) {
                  $ = R.backslashes = !0, S = P();
                  continue;
                }
                if (S === Jr) {
                  _ = R.isGlob = !0, B = !0;
                  break;
                }
              }
              continue;
            }
            break;
          }
          if (S === Ot) {
            if (F === Ot && (v = R.isGlobstar = !0), _ = R.isGlob = !0, B = !0, s === !0) continue;
            break;
          }
          if (S === Zr) {
            if (_ = R.isGlob = !0, B = !0, s === !0) continue;
            break;
          }
          if (S === Wo) {
            for (; U() !== !0 && (G = P());) {
              if (G === De) {
                $ = R.backslashes = !0, P();
                continue;
              }
              if (G === Ko) {
                b = R.isBracket = !0, _ = R.isGlob = !0, B = !0;
                break;
              }
            }
            if (s === !0) continue;
            break;
          }
          if (r.nonegate !== !0 && S === Nt && u === c) {
            O = R.negated = !0, c++;
            continue;
          }
          if (r.noparen !== !0 && S === Lt) {
            if (_ = R.isGlob = !0, s === !0) {
              for (; U() !== !0 && (S = P());) {
                if (S === Lt) {
                  $ = R.backslashes = !0, S = P();
                  continue;
                }
                if (S === Jr) {
                  B = !0;
                  break;
                }
              }
              continue;
            }
            break;
          }
          if (_ === !0) {
            if (B = !0, s === !0) continue;
            break;
          }
        }
        r.noext === !0 && (m = !1, _ = !1);
        let I = l,
          de = "",
          f = "";
        c > 0 && (de = l.slice(0, c), l = l.slice(c), g -= c), I && _ === !0 && g > 0 ? (I = l.slice(0, g), f = l.slice(g)) : _ === !0 ? (I = "", f = l) : I = l, I && I !== "" && I !== "/" && I !== l && en(I.charCodeAt(I.length - 1)) && (I = I.slice(0, -1)), r.unescape === !0 && (f && (f = Yr.removeBackslashes(f)), I && $ === !0 && (I = Yr.removeBackslashes(I)));
        let d = {
          prefix: de,
          input: e,
          start: c,
          base: I,
          glob: f,
          isBrace: p,
          isBracket: b,
          isGlob: _,
          isExtglob: m,
          isGlobstar: v,
          negated: O,
          negatedExtglob: q
        };
        if (r.tokens === !0 && (d.maxDepth = 0, en(S) || i.push(R), d.tokens = i), r.parts === !0 || r.tokens === !0) {
          let G;
          for (let A = 0; A < o.length; A++) {
            let re = G ? G + 1 : c,
              ne = o[A],
              X = e.slice(re, ne);
            r.tokens && (A === 0 && c !== 0 ? (i[A].isPrefix = !0, i[A].value = de) : i[A].value = X, tn(i[A]), d.maxDepth += i[A].depth), (A !== 0 || X !== "") && a.push(X), G = ne;
          }
          if (G && G + 1 < e.length) {
            let A = e.slice(G + 1);
            a.push(A), r.tokens && (i[i.length - 1].value = A, tn(i[i.length - 1]), d.maxDepth += i[i.length - 1].depth);
          }
          d.slashes = o, d.parts = a;
        }
        return d;
      };
    nn.exports = Xo;
  });