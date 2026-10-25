var US = f((uK, FS) => {
  "use strict";

  FS.exports = LS;
  function LS(t, e, n) {
    t instanceof RegExp && (t = PS(t, n)), e instanceof RegExp && (e = PS(e, n));
    var r = kS(t, e, n);
    return r && {
      start: r[0],
      end: r[1],
      pre: n.slice(0, r[0]),
      body: n.slice(r[0] + t.length, r[1]),
      post: n.slice(r[1] + e.length)
    };
  }
  function PS(t, e) {
    var n = e.match(t);
    return n ? n[0] : null;
  }
  LS.range = kS;
  function kS(t, e, n) {
    var r,
      i,
      o,
      a,
      s,
      c = n.indexOf(t),
      l = n.indexOf(e, c + 1),
      d = c;
    if (c >= 0 && l > 0) {
      if (t === e) return [c, l];
      for (r = [], o = n.length; d >= 0 && !s;) d == c ? (r.push(d), c = n.indexOf(t, d + 1)) : r.length == 1 ? s = [r.pop(), l] : (i = r.pop(), i < o && (o = i, a = l), l = n.indexOf(e, d + 1)), d = c < l && c >= 0 ? c : l;
      r.length && (s = [o, a]);
    }
    return s;
  }
});
var $S = f((_K, VS) => {
  var BS = US();
  VS.exports = HF;
  var qS = "\0SLASH" + Math.random() + "\0",
    GS = "\0OPEN" + Math.random() + "\0",
    tp = "\0CLOSE" + Math.random() + "\0",
    YS = "\0COMMA" + Math.random() + "\0",
    HS = "\0PERIOD" + Math.random() + "\0",
    kF = 1e5,
    FF = 4e6,
    UF = 1e3,
    BF = 1e3;
  function j_(t) {
    return parseInt(t, 10) == t ? parseInt(t, 10) : t.charCodeAt(0);
  }
  function qF(t) {
    return t.split("\\\\").join(qS).split("\\{").join(GS).split("\\}").join(tp).split("\\,").join(YS).split("\\.").join(HS);
  }
  function GF(t) {
    return t.split(qS).join("\\").split(GS).join("{").split(tp).join("}").split(YS).join(",").split(HS).join(".");
  }
  function J_(t, e) {
    for (var n = 0; n < e.length; n++) t.push(e[n]);
  }
  function YF(t) {
    for (var e = [], n = "";;) {
      var r = BS("{", "}", t);
      if (!r) {
        var i = t.split(",");
        return i[0] = n + i[0], J_(e, i), e;
      }
      var o = r.pre,
        a = r.body,
        s = r.post,
        c = o.split(",");
      if (c[0] = n + c[0], c[c.length - 1] += "{" + a + "}", !s.length) return J_(e, c), e;
      n = c.pop(), J_(e, c), t = s;
    }
  }
  function HF(t, e) {
    if (!t) return [];
    e = e || {};
    var n = e.max == null ? kF : e.max,
      r = e.maxLength == null ? FF : e.maxLength,
      i = e.maxDepth == null ? UF : e.maxDepth,
      o = e.maxRewrites == null ? BF : e.maxRewrites;
    return t.substr(0, 2) === "{}" && (t = "\\{\\}" + t.substr(2)), ep(qF(t), n, r, i, 0, o, !0).map(GF);
  }
  function VF(t) {
    return "{" + t + "}";
  }
  function $F(t) {
    return /^-?0\d/.test(t);
  }
  function WF(t, e) {
    return t <= e;
  }
  function zF(t, e) {
    return t >= e;
  }
  function zo(t, e, n, r, i, o) {
    for (var a = [], s = 0, c = 0; c < t.length; c++) for (var l = 0; l < n.length; l++) {
      if (a.length >= r) return a;
      var d = t[c] + e + n[l];
      if (!(o && !d)) {
        if (s + d.length > i) return a;
        a.push(d), s += d.length;
      }
    }
    return a;
  }
  function KF(t, e, n, r) {
    var i = t.split(/\.\./),
      o = [];
    if (i[0] === void 0 || i[1] === void 0) return o;
    var a = j_(i[0]),
      s = j_(i[1]),
      c = Math.max(i[0].length, i[1].length),
      l = i.length === 3 && i[2] !== void 0 ? Math.max(Math.abs(j_(i[2])), 1) : 1,
      d = WF,
      _ = s < a;
    _ && (l *= -1, d = zF);
    for (var u = i.some($F), p = 0, g = a; d(g, s) && o.length < n; g += l) {
      var S;
      if (e) S = String.fromCharCode(g), S === "\\" && (S = "");else if (S = String(g), u) {
        var T = c - S.length;
        if (T > 0) {
          var N = new Array(T + 1).join("0");
          g < 0 ? S = "-" + N + S.slice(1) : S = N + S;
        }
      }
      if (p + S.length > r) break;
      o.push(S), p += S.length;
    }
    return o;
  }
  function ep(t, e, n, r, i, o, a) {
    if (i > r) return [t];
    for (var s = [""], c = 0, l = !1, d = !0;;) {
      let L = BS("{", "}", t);
      if (!L) return zo(s, t, [""], e, n, l);
      let K = L.pre;
      if (/\$$/.test(K)) {
        if (s = zo(s, K + "{" + L.body + "}", [""], e, n, l && !L.post.length), d = !1, !L.post.length) break;
        t = L.post;
        continue;
      }
      var _ = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(L.body),
        u = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(L.body),
        p = _ || u,
        g = L.body.indexOf(",") >= 0;
      if (!p && !g) {
        if (c < o && L.post.match(/,(?!,).*\}/)) {
          c++, t = L.pre + "{" + L.body + tp + L.post, a = !0;
          continue;
        }
        return zo(s, K + "{" + L.body + "}" + L.post, [""], e, n, l);
      }
      d && (l = a && !p, d = !1);
      var S;
      if (p) S = KF(L.body, u, e, n);else {
        var T = YF(L.body);
        if (T.length === 1 && T[0] !== void 0 && (T = ep(T[0], e, n, r, i + 1, o, !1).map(VF), T.length === 1)) {
          if (s = zo(s, K + T[0], [""], e, n, l && !L.post.length), !L.post.length) break;
          t = L.post;
          continue;
        }
        for (var N = l && !L.post.length && !K, v = 0; N && v < s.length; v++) s[v] && (N = !1);
        S = [];
        var y = 0;
        e: for (var A = 0; A < T.length; A++) for (var P = ep(T[A], e, n, r, i + 1, o, !1), F = 0; F < P.length; F++) {
          var G = P[F];
          if (!(N && !G)) {
            if (S.length >= e || y + G.length > n) break e;
            S.push(G), y += G.length;
          }
        }
      }
      if (s = zo(s, K, S, e, n, l && !L.post.length), !L.post.length) break;
      t = L.post;
    }
    return s;
  }
});
var ys = f((mK, ap) => {
  var vn = ap.exports = (t, e, n = {}) => (Rs(e), !n.nocomment && e.charAt(0) === "#" ? !1 : new Li(e, n).match(t));
  ap.exports = vn;
  var ip = MS();
  vn.sep = ip.sep;
  var cn = Symbol("globstar **");
  vn.GLOBSTAR = cn;
  var QF = $S(),
    WS = {
      "!": {
        open: "(?:(?!(?:",
        close: "))[^/]*?)"
      },
      "?": {
        open: "(?:",
        close: ")?"
      },
      "+": {
        open: "(?:",
        close: ")+"
      },
      "*": {
        open: "(?:",
        close: ")*"
      },
      "@": {
        open: "(?:",
        close: ")"
      }
    },
    op = "[^/]",
    np = op + "*?",
    XF = "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?",
    ZF = "(?:(?!(?:\\/|^)\\.).)*?",
    QS = t => t.split("").reduce((e, n) => (e[n] = !0, e), {}),
    zS = QS("().*{}+?[]^$\\!"),
    jF = QS("[.("),
    KS = /\/+/;
  vn.filter = (t, e = {}) => (n, r, i) => vn(n, t, e);
  var Pr = (t, e = {}) => {
    let n = {};
    return Object.keys(t).forEach(r => n[r] = t[r]), Object.keys(e).forEach(r => n[r] = e[r]), n;
  };
  vn.defaults = t => {
    if (!t || typeof t != "object" || !Object.keys(t).length) return vn;
    let e = vn,
      n = (r, i, o) => e(r, i, Pr(t, o));
    return n.Minimatch = class extends e.Minimatch {
      constructor(i, o) {
        super(i, Pr(t, o));
      }
    }, n.Minimatch.defaults = r => e.defaults(Pr(t, r)).Minimatch, n.filter = (r, i) => e.filter(r, Pr(t, i)), n.defaults = r => e.defaults(Pr(t, r)), n.makeRe = (r, i) => e.makeRe(r, Pr(t, i)), n.braceExpand = (r, i) => e.braceExpand(r, Pr(t, i)), n.match = (r, i, o) => e.match(r, i, Pr(t, o)), n;
  };
  vn.braceExpand = (t, e) => XS(t, e);
  var XS = (t, e = {}) => (Rs(t), e.nobrace || !/\{(?:(?!\{).)*\}/.test(t) ? [t] : QF(t)),
    JF = 1024 * 64,
    Rs = t => {
      if (typeof t != "string") throw new TypeError("invalid pattern");
      if (t.length > JF) throw new TypeError("pattern is too long");
    },
    rp = Symbol("subparse");
  vn.makeRe = (t, e) => new Li(t, e || {}).makeRe();
  vn.match = (t, e, n = {}) => {
    let r = new Li(e, n);
    return t = t.filter(i => r.match(i)), r.options.nonull && !t.length && t.push(e), t;
  };
  var e0 = t => t.replace(/\\(.)/g, "$1"),
    t0 = t => t.replace(/\\([^-\]])/g, "$1"),
    n0 = t => t.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    r0 = t => t.replace(/[[\]\\]/g, "\\$&"),
    Li = class {
      constructor(e, n) {
        Rs(e), n || (n = {}), this.options = n, this.maxGlobstarRecursion = n.maxGlobstarRecursion !== void 0 ? n.maxGlobstarRecursion : 200, this.set = [], this.pattern = e, this.windowsPathsNoEscape = !!n.windowsPathsNoEscape || n.allowWindowsEscape === !1, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, "/")), this.regexp = null, this.negate = !1, this.comment = !1, this.empty = !1, this.partial = !!n.partial, this.make();
      }
      debug() {}
      make() {
        let e = this.pattern,
          n = this.options;
        if (!n.nocomment && e.charAt(0) === "#") {
          this.comment = !0;
          return;
        }
        if (!e) {
          this.empty = !0;
          return;
        }
        this.parseNegate();
        let r = this.globSet = this.braceExpand();
        n.debug && (this.debug = (...i) => console.error(...i)), this.debug(this.pattern, r), r = this.globParts = r.map(i => i.split(KS)), this.debug(this.pattern, r), r = r.map((i, o, a) => i.map(this.parse, this)), this.debug(this.pattern, r), r = r.filter(i => i.indexOf(!1) === -1), this.debug(this.pattern, r), this.set = r;
      }
      parseNegate() {
        if (this.options.nonegate) return;
        let e = this.pattern,
          n = !1,
          r = 0;
        for (let i = 0; i < e.length && e.charAt(i) === "!"; i++) n = !n, r++;
        r && (this.pattern = e.slice(r)), this.negate = n;
      }
      matchOne(e, n, r) {
        return n.indexOf(cn) !== -1 ? this._matchGlobstar(e, n, r, 0, 0) : this._matchOne(e, n, r, 0, 0);
      }
      _matchGlobstar(e, n, r, i, o) {
        let a = -1;
        for (let v = o; v < n.length; v++) if (n[v] === cn) {
          a = v;
          break;
        }
        let s = -1;
        for (let v = n.length - 1; v >= 0; v--) if (n[v] === cn) {
          s = v;
          break;
        }
        let c = n.slice(o, a),
          l = r ? n.slice(a + 1) : n.slice(a + 1, s),
          d = r ? [] : n.slice(s + 1);
        if (c.length) {
          let v = e.slice(i, i + c.length);
          if (!this._matchOne(v, c, r, 0, 0)) return !1;
          i += c.length;
        }
        let _ = 0;
        if (d.length) {
          if (d.length + i > e.length) return !1;
          let v = e.length - d.length;
          if (this._matchOne(e, d, r, v, 0)) _ = d.length;else {
            if (e[e.length - 1] !== "" || i + d.length === e.length || !this._matchOne(e, d, r, v - 1, 0)) return !1;
            _ = d.length + 1;
          }
        }
        if (!l.length) {
          let v = !!_;
          for (let y = i; y < e.length - _; y++) {
            let A = String(e[y]);
            if (v = !0, A === "." || A === ".." || !this.options.dot && A.charAt(0) === ".") return !1;
          }
          return r || v;
        }
        let u = [[[], 0]],
          p = u[0],
          g = 0,
          S = [0];
        for (let v of l) v === cn ? (S.push(g), p = [[], 0], u.push(p)) : (p[0].push(v), g++);
        let T = u.length - 1,
          N = e.length - _;
        for (let v of u) v[1] = N - (S[T--] + v[0].length);
        return !!this._matchGlobStarBodySections(e, u, i, 0, r, 0, !!_);
      }
      _matchGlobStarBodySections(e, n, r, i, o, a, s) {
        let c = n[i];
        if (!c) {
          for (let _ = r; _ < e.length; _++) {
            s = !0;
            let u = e[_];
            if (u === "." || u === ".." || !this.options.dot && u.charAt(0) === ".") return !1;
          }
          return s;
        }
        let [l, d] = c;
        for (; r <= d;) {
          if (this._matchOne(e.slice(0, r + l.length), l, o, r, 0) && a < this.maxGlobstarRecursion) {
            let p = this._matchGlobStarBodySections(e, n, r + l.length, i + 1, o, a + 1, s);
            if (p !== !1) return p;
          }
          let u = e[r];
          if (u === "." || u === ".." || !this.options.dot && u.charAt(0) === ".") return !1;
          r++;
        }
        return o || null;
      }
      _matchOne(e, n, r, i, o) {
        let a, s, c, l;
        for (a = i, s = o, c = e.length, l = n.length; a < c && s < l; a++, s++) {
          this.debug("matchOne loop");
          let d = n[s],
            _ = e[a];
          if (this.debug(n, d, _), d === !1 || d === cn) return !1;
          let u;
          if (typeof d == "string" ? (u = _ === d, this.debug("string match", d, _, u)) : (u = _.match(d), this.debug("pattern match", d, _, u)), !u) return !1;
        }
        if (a === c && s === l) return !0;
        if (a === c) return r;
        if (s === l) return a === c - 1 && e[a] === "";
        throw new Error("wtf?");
      }
      braceExpand() {
        return XS(this.pattern, this.options);
      }
      parse(e, n) {
        Rs(e);
        let r = this.options;
        if (e === "**") if (r.noglobstar) e = "*";else return cn;
        if (e === "") return "";
        let i = "",
          o = !1,
          a = !1,
          s = [],
          c = [],
          l,
          d = !1,
          _ = -1,
          u = -1,
          p,
          g,
          S,
          T = e.charAt(0) === ".",
          N = r.dot || T,
          v = () => T ? "" : N ? "(?!(?:^|\\/)\\.{1,2}(?:$|\\/))" : "(?!\\.)",
          y = G => G.charAt(0) === "." ? "" : r.dot ? "(?!(?:^|\\/)\\.{1,2}(?:$|\\/))" : "(?!\\.)",
          A = () => {
            if (l) {
              switch (l) {
                case "*":
                  i += np, o = !0;
                  break;
                case "?":
                  i += op, o = !0;
                  break;
                default:
                  i += "\\" + l;
                  break;
              }
              this.debug("clearStateChar %j %j", l, i), l = !1;
            }
          };
        for (let G = 0, L; G < e.length && (L = e.charAt(G)); G++) {
          if (this.debug("%s	%s %s %j", e, G, i, L), a) {
            if (L === "/") return !1;
            zS[L] && (i += "\\"), i += L, a = !1;
            continue;
          }
          switch (L) {
            case "/":
              return !1;
            case "\\":
              if (d && e.charAt(G + 1) === "-") {
                i += L;
                continue;
              }
              A(), a = !0;
              continue;
            case "?":
            case "*":
            case "+":
            case "@":
            case "!":
              if (this.debug("%s	%s %s %j <-- stateChar", e, G, i, L), d) {
                this.debug("  in class"), L === "!" && G === u + 1 && (L = "^"), i += L;
                continue;
              }
              if (L === "*" && l === "*") continue;
              this.debug("call clearStateChar %j", l), A(), l = L, r.noext && A();
              continue;
            case "(":
              {
                if (d) {
                  i += "(";
                  continue;
                }
                if (!l) {
                  i += "\\(";
                  continue;
                }
                let K = {
                  type: l,
                  start: G - 1,
                  reStart: i.length,
                  open: WS[l].open,
                  close: WS[l].close
                };
                this.debug(this.pattern, "	", K), s.push(K), i += K.open, K.start === 0 && K.type !== "!" && (T = !0, i += y(e.slice(G + 1))), this.debug("plType %j %j", l, i), l = !1;
                continue;
              }
            case ")":
              {
                let K = s[s.length - 1];
                if (d || !K) {
                  i += "\\)";
                  continue;
                }
                s.pop(), A(), o = !0, g = K, i += g.close, g.type === "!" && c.push(Object.assign(g, {
                  reEnd: i.length
                }));
                continue;
              }
            case "|":
              {
                let K = s[s.length - 1];
                if (d || !K) {
                  i += "\\|";
                  continue;
                }
                A(), i += "|", K.start === 0 && K.type !== "!" && (T = !0, i += y(e.slice(G + 1)));
                continue;
              }
            case "[":
              if (A(), d) {
                i += "\\" + L;
                continue;
              }
              d = !0, u = G, _ = i.length, i += L;
              continue;
            case "]":
              if (G === u + 1 || !d) {
                i += "\\" + L;
                continue;
              }
              p = e.substring(u + 1, G);
              try {
                RegExp("[" + r0(t0(p)) + "]"), i += L;
              } catch {
                i = i.substring(0, _) + "(?:$.)";
              }
              o = !0, d = !1;
              continue;
            default:
              A(), zS[L] && !(L === "^" && d) && (i += "\\"), i += L;
              break;
          }
        }
        for (d && (p = e.slice(u + 1), S = this.parse(p, rp), i = i.substring(0, _) + "\\[" + S[0], o = o || S[1]), g = s.pop(); g; g = s.pop()) {
          let G;
          G = i.slice(g.reStart + g.open.length), this.debug("setting tail", i, g), G = G.replace(/((?:\\{2}){0,64})(\\?)\|/g, (K, W, O) => (O || (O = "\\"), W + W + O + "|")), this.debug(`tail=%j
   %s`, G, G, g, i);
          let L = g.type === "*" ? np : g.type === "?" ? op : "\\" + g.type;
          o = !0, i = i.slice(0, g.reStart) + L + "\\(" + G;
        }
        A(), a && (i += "\\\\");
        let P = jF[i.charAt(0)];
        for (let G = c.length - 1; G > -1; G--) {
          let L = c[G],
            K = i.slice(0, L.reStart),
            W = i.slice(L.reStart, L.reEnd - 8),
            O = i.slice(L.reEnd),
            M = i.slice(L.reEnd - 8, L.reEnd) + O,
            H = K.split(")").length,
            $ = K.split("(").length - H,
            b = O;
          for (let I = 0; I < $; I++) b = b.replace(/\)[+*?]?/, "");
          O = b;
          let C = O === "" && n !== rp ? "(?:$|\\/)" : "";
          i = K + W + O + C + M;
        }
        if (i !== "" && o && (i = "(?=.)" + i), P && (i = v() + i), n === rp) return [i, o];
        if (r.nocase && !o && (o = e.toUpperCase() !== e.toLowerCase()), !o) return e0(e);
        let F = r.nocase ? "i" : "";
        try {
          return Object.assign(new RegExp("^" + i + "$", F), {
            _glob: e,
            _src: i
          });
        } catch {
          return new RegExp("$.");
        }
      }
      makeRe() {
        if (this.regexp || this.regexp === !1) return this.regexp;
        let e = this.set;
        if (!e.length) return this.regexp = !1, this.regexp;
        let n = this.options,
          r = n.noglobstar ? np : n.dot ? XF : ZF,
          i = n.nocase ? "i" : "",
          o = e.map(a => (a = a.map(s => typeof s == "string" ? n0(s) : s === cn ? cn : s._src).reduce((s, c) => (s[s.length - 1] === cn && c === cn || s.push(c), s), []), a.forEach((s, c) => {
            s !== cn || a[c - 1] === cn || (c === 0 ? a.length > 1 ? a[c + 1] = "(?:\\/|" + r + "\\/)?" + a[c + 1] : a[c] = r : c === a.length - 1 ? a[c - 1] += "(?:\\/|" + r + ")?" : (a[c - 1] += "(?:\\/|\\/" + r + "\\/)" + a[c + 1], a[c + 1] = cn));
          }), a.filter(s => s !== cn).join("/"))).join("|");
        o = "^(?:" + o + ")$", this.negate && (o = "^(?!" + o + ").*$");
        try {
          this.regexp = new RegExp(o, i);
        } catch {
          this.regexp = !1;
        }
        return this.regexp;
      }
      match(e, n = this.partial) {
        if (this.debug("match", e, this.pattern), this.comment) return !1;
        if (this.empty) return e === "";
        if (e === "/" && n) return !0;
        let r = this.options;
        ip.sep !== "/" && (e = e.split(ip.sep).join("/")), e = e.split(KS), this.debug(this.pattern, "split", e);
        let i = this.set;
        this.debug(this.pattern, "set", i);
        let o;
        for (let a = e.length - 1; a >= 0 && (o = e[a], !o); a--);
        for (let a = 0; a < i.length; a++) {
          let s = i[a],
            c = e;
          if (r.matchBase && s.length === 1 && (c = [o]), this.matchOne(c, s, n)) return r.flipNegate ? !0 : !this.negate;
        }
        return r.flipNegate ? !1 : this.negate;
      }
      static defaults(e) {
        return vn.defaults(e).Minimatch;
      }
    };
  vn.Minimatch = Li;
});