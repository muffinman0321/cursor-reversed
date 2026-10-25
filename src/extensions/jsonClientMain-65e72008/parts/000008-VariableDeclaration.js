var Gl = I(Y => {
  "use strict";

  Object.defineProperty(Y, "__esModule", {
    value: !0
  });
  Y.unescape = Y.escape = Y.AST = Y.Minimatch = Y.match = Y.makeRe = Y.braceExpand = Y.defaults = Y.filter = Y.GLOBSTAR = Y.sep = Y.minimatch = void 0;
  var RS = ky(),
    Vo = $y(),
    Xy = Kl(),
    TS = Bl(),
    OS = Uo(),
    ES = (n, e, t = {}) => ((0, Vo.assertValidPattern)(e), !t.nocomment && e.charAt(0) === "#" ? !1 : new Jr(e, t).match(n));
  Y.minimatch = ES;
  var xS = /^\*+([^+@!?*[(]*)$/,
    qS = n => e => !e.startsWith(".") && e.endsWith(n),
    MS = n => e => e.endsWith(n),
    IS = n => (n = n.toLowerCase(), e => !e.startsWith(".") && e.toLowerCase().endsWith(n)),
    jS = n => (n = n.toLowerCase(), e => e.toLowerCase().endsWith(n)),
    NS = /^\*+\.\*+$/,
    FS = n => !n.startsWith(".") && n.includes("."),
    LS = n => n !== "." && n !== ".." && n.includes("."),
    AS = /^\.\*+$/,
    kS = n => n !== "." && n !== ".." && n.startsWith("."),
    $S = /^\*+$/,
    HS = n => n.length !== 0 && !n.startsWith("."),
    US = n => n.length !== 0 && n !== "." && n !== "..",
    WS = /^\?+([^+@!?*[(]*)?$/,
    zS = ([n, e = ""]) => {
      let t = Jy([n]);
      return e ? (e = e.toLowerCase(), r => t(r) && r.toLowerCase().endsWith(e)) : t;
    },
    KS = ([n, e = ""]) => {
      let t = Qy([n]);
      return e ? (e = e.toLowerCase(), r => t(r) && r.toLowerCase().endsWith(e)) : t;
    },
    BS = ([n, e = ""]) => {
      let t = Qy([n]);
      return e ? r => t(r) && r.endsWith(e) : t;
    },
    GS = ([n, e = ""]) => {
      let t = Jy([n]);
      return e ? r => t(r) && r.endsWith(e) : t;
    },
    Jy = ([n]) => {
      let e = n.length;
      return t => t.length === e && !t.startsWith(".");
    },
    Qy = ([n]) => {
      let e = n.length;
      return t => t.length === e && t !== "." && t !== "..";
    },
    Yy = typeof process == "object" && process ? typeof process.env == "object" && process.env && process.env.__MINIMATCH_TESTING_PLATFORM__ || process.platform : "posix",
    Gy = {
      win32: {
        sep: "\\"
      },
      posix: {
        sep: "/"
      }
    };
  Y.sep = Yy === "win32" ? Gy.win32.sep : Gy.posix.sep;
  Y.minimatch.sep = Y.sep;
  Y.GLOBSTAR = Symbol("globstar **");
  Y.minimatch.GLOBSTAR = Y.GLOBSTAR;
  var VS = "[^/]",
    XS = VS + "*?",
    JS = "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?",
    QS = "(?:(?!(?:\\/|^)\\.).)*?",
    YS = (n, e = {}) => t => (0, Y.minimatch)(t, n, e);
  Y.filter = YS;
  Y.minimatch.filter = Y.filter;
  var Zt = (n, e = {}) => Object.assign({}, n, e),
    ZS = n => {
      if (!n || typeof n != "object" || !Object.keys(n).length) return Y.minimatch;
      let e = Y.minimatch;
      return Object.assign((r, i, s = {}) => e(r, i, Zt(n, s)), {
        Minimatch: class extends e.Minimatch {
          constructor(i, s = {}) {
            super(i, Zt(n, s));
          }
          static defaults(i) {
            return e.defaults(Zt(n, i)).Minimatch;
          }
        },
        AST: class extends e.AST {
          constructor(i, s, o = {}) {
            super(i, s, Zt(n, o));
          }
          static fromGlob(i, s = {}) {
            return e.AST.fromGlob(i, Zt(n, s));
          }
        },
        unescape: (r, i = {}) => e.unescape(r, Zt(n, i)),
        escape: (r, i = {}) => e.escape(r, Zt(n, i)),
        filter: (r, i = {}) => e.filter(r, Zt(n, i)),
        defaults: r => e.defaults(Zt(n, r)),
        makeRe: (r, i = {}) => e.makeRe(r, Zt(n, i)),
        braceExpand: (r, i = {}) => e.braceExpand(r, Zt(n, i)),
        match: (r, i, s = {}) => e.match(r, i, Zt(n, s)),
        sep: e.sep,
        GLOBSTAR: Y.GLOBSTAR
      });
    };
  Y.defaults = ZS;
  Y.minimatch.defaults = Y.defaults;
  var eD = (n, e = {}) => ((0, Vo.assertValidPattern)(n), e.nobrace || !/\{(?:(?!\{).)*\}/.test(n) ? [n] : (0, RS.expand)(n, {
    max: e.braceExpandMax
  }));
  Y.braceExpand = eD;
  Y.minimatch.braceExpand = Y.braceExpand;
  var tD = (n, e = {}) => new Jr(n, e).makeRe();
  Y.makeRe = tD;
  Y.minimatch.makeRe = Y.makeRe;
  var nD = (n, e, t = {}) => {
    let r = new Jr(e, t);
    return n = n.filter(i => r.match(i)), r.options.nonull && !n.length && n.push(e), n;
  };
  Y.match = nD;
  Y.minimatch.match = Y.match;
  var Vy = /[?*]|[+@!]\(.*?\)|\[|\]/,
    rD = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    Jr = class {
      options;
      set;
      pattern;
      windowsPathsNoEscape;
      nonegate;
      negate;
      comment;
      empty;
      preserveMultipleSlashes;
      partial;
      globSet;
      globParts;
      nocase;
      isWindows;
      platform;
      windowsNoMagicRoot;
      maxGlobstarRecursion;
      regexp;
      constructor(e, t = {}) {
        (0, Vo.assertValidPattern)(e), t = t || {}, this.options = t, this.maxGlobstarRecursion = t.maxGlobstarRecursion ?? 200, this.pattern = e, this.platform = t.platform || Yy, this.isWindows = this.platform === "win32";
        let r = "allowWindowsEscape";
        this.windowsPathsNoEscape = !!t.windowsPathsNoEscape || t[r] === !1, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, "/")), this.preserveMultipleSlashes = !!t.preserveMultipleSlashes, this.regexp = null, this.negate = !1, this.nonegate = !!t.nonegate, this.comment = !1, this.empty = !1, this.partial = !!t.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = t.windowsNoMagicRoot !== void 0 ? t.windowsNoMagicRoot : !!(this.isWindows && this.nocase), this.globSet = [], this.globParts = [], this.set = [], this.make();
      }
      hasMagic() {
        if (this.options.magicalBraces && this.set.length > 1) return !0;
        for (let e of this.set) for (let t of e) if (typeof t != "string") return !0;
        return !1;
      }
      debug(...e) {}
      make() {
        let e = this.pattern,
          t = this.options;
        if (!t.nocomment && e.charAt(0) === "#") {
          this.comment = !0;
          return;
        }
        if (!e) {
          this.empty = !0;
          return;
        }
        this.parseNegate(), this.globSet = [...new Set(this.braceExpand())], t.debug && (this.debug = (...s) => console.error(...s)), this.debug(this.pattern, this.globSet);
        let r = this.globSet.map(s => this.slashSplit(s));
        this.globParts = this.preprocess(r), this.debug(this.pattern, this.globParts);
        let i = this.globParts.map((s, o, a) => {
          if (this.isWindows && this.windowsNoMagicRoot) {
            let c = s[0] === "" && s[1] === "" && (s[2] === "?" || !Vy.test(s[2])) && !Vy.test(s[3]),
              l = /^[a-z]:/i.test(s[0]);
            if (c) return [...s.slice(0, 4), ...s.slice(4).map(d => this.parse(d))];
            if (l) return [s[0], ...s.slice(1).map(d => this.parse(d))];
          }
          return s.map(c => this.parse(c));
        });
        if (this.debug(this.pattern, i), this.set = i.filter(s => s.indexOf(!1) === -1), this.isWindows) for (let s = 0; s < this.set.length; s++) {
          let o = this.set[s];
          o[0] === "" && o[1] === "" && this.globParts[s][2] === "?" && typeof o[3] == "string" && /^[a-z]:$/i.test(o[3]) && (o[2] = "?");
        }
        this.debug(this.pattern, this.set);
      }
      preprocess(e) {
        if (this.options.noglobstar) for (let r of e) for (let i = 0; i < r.length; i++) r[i] === "**" && (r[i] = "*");
        let {
          optimizationLevel: t = 1
        } = this.options;
        return t >= 2 ? (e = this.firstPhasePreProcess(e), e = this.secondPhasePreProcess(e)) : t >= 1 ? e = this.levelOneOptimize(e) : e = this.adjascentGlobstarOptimize(e), e;
      }
      adjascentGlobstarOptimize(e) {
        return e.map(t => {
          let r = -1;
          for (; (r = t.indexOf("**", r + 1)) !== -1;) {
            let i = r;
            for (; t[i + 1] === "**";) i++;
            i !== r && t.splice(r, i - r);
          }
          return t;
        });
      }
      levelOneOptimize(e) {
        return e.map(t => (t = t.reduce((r, i) => {
          let s = r[r.length - 1];
          return i === "**" && s === "**" ? r : i === ".." && s && s !== ".." && s !== "." && s !== "**" ? (r.pop(), r) : (r.push(i), r);
        }, []), t.length === 0 ? [""] : t));
      }
      levelTwoFileOptimize(e) {
        Array.isArray(e) || (e = this.slashSplit(e));
        let t = !1;
        do {
          if (t = !1, !this.preserveMultipleSlashes) {
            for (let i = 1; i < e.length - 1; i++) {
              let s = e[i];
              i === 1 && s === "" && e[0] === "" || (s === "." || s === "") && (t = !0, e.splice(i, 1), i--);
            }
            e[0] === "." && e.length === 2 && (e[1] === "." || e[1] === "") && (t = !0, e.pop());
          }
          let r = 0;
          for (; (r = e.indexOf("..", r + 1)) !== -1;) {
            let i = e[r - 1];
            i && i !== "." && i !== ".." && i !== "**" && !(this.isWindows && /^[a-z]:$/i.test(i)) && (t = !0, e.splice(r - 1, 2), r -= 2);
          }
        } while (t);
        return e.length === 0 ? [""] : e;
      }
      firstPhasePreProcess(e) {
        let t = !1;
        do {
          t = !1;
          for (let r of e) {
            let i = -1;
            for (; (i = r.indexOf("**", i + 1)) !== -1;) {
              let o = i;
              for (; r[o + 1] === "**";) o++;
              o > i && r.splice(i + 1, o - i);
              let a = r[i + 1],
                c = r[i + 2],
                l = r[i + 3];
              if (a !== ".." || !c || c === "." || c === ".." || !l || l === "." || l === "..") continue;
              t = !0, r.splice(i, 1);
              let d = r.slice(0);
              d[i] = "**", e.push(d), i--;
            }
            if (!this.preserveMultipleSlashes) {
              for (let o = 1; o < r.length - 1; o++) {
                let a = r[o];
                o === 1 && a === "" && r[0] === "" || (a === "." || a === "") && (t = !0, r.splice(o, 1), o--);
              }
              r[0] === "." && r.length === 2 && (r[1] === "." || r[1] === "") && (t = !0, r.pop());
            }
            let s = 0;
            for (; (s = r.indexOf("..", s + 1)) !== -1;) {
              let o = r[s - 1];
              if (o && o !== "." && o !== ".." && o !== "**") {
                t = !0;
                let c = s === 1 && r[s + 1] === "**" ? ["."] : [];
                r.splice(s - 1, 2, ...c), r.length === 0 && r.push(""), s -= 2;
              }
            }
          }
        } while (t);
        return e;
      }
      secondPhasePreProcess(e) {
        for (let t = 0; t < e.length - 1; t++) for (let r = t + 1; r < e.length; r++) {
          let i = this.partsMatch(e[t], e[r], !this.preserveMultipleSlashes);
          if (i) {
            e[t] = [], e[r] = i;
            break;
          }
        }
        return e.filter(t => t.length);
      }
      partsMatch(e, t, r = !1) {
        let i = 0,
          s = 0,
          o = [],
          a = "";
        for (; i < e.length && s < t.length;) if (e[i] === t[s]) o.push(a === "b" ? t[s] : e[i]), i++, s++;else if (r && e[i] === "**" && t[s] === e[i + 1]) o.push(e[i]), i++;else if (r && t[s] === "**" && e[i] === t[s + 1]) o.push(t[s]), s++;else if (e[i] === "*" && t[s] && (this.options.dot || !t[s].startsWith(".")) && t[s] !== "**") {
          if (a === "b") return !1;
          a = "a", o.push(e[i]), i++, s++;
        } else if (t[s] === "*" && e[i] && (this.options.dot || !e[i].startsWith(".")) && e[i] !== "**") {
          if (a === "a") return !1;
          a = "b", o.push(t[s]), i++, s++;
        } else return !1;
        return e.length === t.length && o;
      }
      parseNegate() {
        if (this.nonegate) return;
        let e = this.pattern,
          t = !1,
          r = 0;
        for (let i = 0; i < e.length && e.charAt(i) === "!"; i++) t = !t, r++;
        r && (this.pattern = e.slice(r)), this.negate = t;
      }
      matchOne(e, t, r = !1) {
        let i = 0,
          s = 0;
        if (this.isWindows) {
          let a = typeof e[0] == "string" && /^[a-z]:$/i.test(e[0]),
            c = !a && e[0] === "" && e[1] === "" && e[2] === "?" && /^[a-z]:$/i.test(e[3]),
            l = typeof t[0] == "string" && /^[a-z]:$/i.test(t[0]),
            d = !l && t[0] === "" && t[1] === "" && t[2] === "?" && typeof t[3] == "string" && /^[a-z]:$/i.test(t[3]),
            h = c ? 3 : a ? 0 : void 0,
            p = d ? 3 : l ? 0 : void 0;
          if (typeof h == "number" && typeof p == "number") {
            let [m, g] = [e[h], t[p]];
            m.toLowerCase() === g.toLowerCase() && (t[p] = m, s = p, i = h);
          }
        }
        let {
          optimizationLevel: o = 1
        } = this.options;
        return o >= 2 && (e = this.levelTwoFileOptimize(e)), t.includes(Y.GLOBSTAR) ? this.#n(e, t, r, i, s) : this.#i(e, t, r, i, s);
      }
      #n(e, t, r, i, s) {
        let o = t.indexOf(Y.GLOBSTAR, s),
          a = t.lastIndexOf(Y.GLOBSTAR),
          [c, l, d] = r ? [t.slice(s, o), t.slice(o + 1), []] : [t.slice(s, o), t.slice(o + 1, a), t.slice(a + 1)];
        if (c.length) {
          let v = e.slice(i, i + c.length);
          if (!this.#i(v, c, r, 0, 0)) return !1;
          i += c.length, s += c.length;
        }
        let h = 0;
        if (d.length) {
          if (d.length + i > e.length) return !1;
          let v = e.length - d.length;
          if (this.#i(e, d, r, v, 0)) h = d.length;else {
            if (e[e.length - 1] !== "" || i + d.length === e.length || (v--, !this.#i(e, d, r, v, 0))) return !1;
            h = d.length + 1;
          }
        }
        if (!l.length) {
          let v = !!h;
          for (let D = i; D < e.length - h; D++) {
            let A = String(e[D]);
            if (v = !0, A === "." || A === ".." || !this.options.dot && A.startsWith(".")) return !1;
          }
          return r || v;
        }
        let p = [[[], 0]],
          m = p[0],
          g = 0,
          y = [0];
        for (let v of l) v === Y.GLOBSTAR ? (y.push(g), m = [[], 0], p.push(m)) : (m[0].push(v), g++);
        let R = p.length - 1,
          T = e.length - h;
        for (let v of p) v[1] = T - (y[R--] + v[0].length);
        return !!this.#r(e, p, i, 0, r, 0, !!h);
      }
      #r(e, t, r, i, s, o, a) {
        let c = t[i];
        if (!c) {
          for (let h = r; h < e.length; h++) {
            a = !0;
            let p = e[h];
            if (p === "." || p === ".." || !this.options.dot && p.startsWith(".")) return !1;
          }
          return a;
        }
        let [l, d] = c;
        for (; r <= d;) {
          if (this.#i(e.slice(0, r + l.length), l, s, r, 0) && o < this.maxGlobstarRecursion) {
            let m = this.#r(e, t, r + l.length, i + 1, s, o + 1, a);
            if (m !== !1) return m;
          }
          let p = e[r];
          if (p === "." || p === ".." || !this.options.dot && p.startsWith(".")) return !1;
          r++;
        }
        return s || null;
      }
      #i(e, t, r, i, s) {
        let o, a, c, l;
        for (o = i, a = s, l = e.length, c = t.length; o < l && a < c; o++, a++) {
          this.debug("matchOne loop");
          let d = t[a],
            h = e[o];
          if (this.debug(t, d, h), d === !1 || d === Y.GLOBSTAR) return !1;
          let p;
          if (typeof d == "string" ? (p = h === d, this.debug("string match", d, h, p)) : (p = d.test(h), this.debug("pattern match", d, h, p)), !p) return !1;
        }
        if (o === l && a === c) return !0;
        if (o === l) return r;
        if (a === c) return o === l - 1 && e[o] === "";
        throw new Error("wtf?");
      }
      braceExpand() {
        return (0, Y.braceExpand)(this.pattern, this.options);
      }
      parse(e) {
        (0, Vo.assertValidPattern)(e);
        let t = this.options;
        if (e === "**") return Y.GLOBSTAR;
        if (e === "") return "";
        let r,
          i = null;
        (r = e.match($S)) ? i = t.dot ? US : HS : (r = e.match(xS)) ? i = (t.nocase ? t.dot ? jS : IS : t.dot ? MS : qS)(r[1]) : (r = e.match(WS)) ? i = (t.nocase ? t.dot ? KS : zS : t.dot ? BS : GS)(r) : (r = e.match(NS)) ? i = t.dot ? LS : FS : (r = e.match(AS)) && (i = kS);
        let s = Xy.AST.fromGlob(e, this.options).toMMPattern();
        return i && typeof s == "object" && Reflect.defineProperty(s, "test", {
          value: i
        }), s;
      }
      makeRe() {
        if (this.regexp || this.regexp === !1) return this.regexp;
        let e = this.set;
        if (!e.length) return this.regexp = !1, this.regexp;
        let t = this.options,
          r = t.noglobstar ? XS : t.dot ? JS : QS,
          i = new Set(t.nocase ? ["i"] : []),
          s = e.map(c => {
            let l = c.map(h => {
              if (h instanceof RegExp) for (let p of h.flags.split("")) i.add(p);
              return typeof h == "string" ? rD(h) : h === Y.GLOBSTAR ? Y.GLOBSTAR : h._src;
            });
            l.forEach((h, p) => {
              let m = l[p + 1],
                g = l[p - 1];
              h !== Y.GLOBSTAR || g === Y.GLOBSTAR || (g === void 0 ? m !== void 0 && m !== Y.GLOBSTAR ? l[p + 1] = "(?:\\/|" + r + "\\/)?" + m : l[p] = r : m === void 0 ? l[p - 1] = g + "(?:\\/|\\/" + r + ")?" : m !== Y.GLOBSTAR && (l[p - 1] = g + "(?:\\/|\\/" + r + "\\/)" + m, l[p + 1] = Y.GLOBSTAR));
            });
            let d = l.filter(h => h !== Y.GLOBSTAR);
            if (this.partial && d.length >= 1) {
              let h = [];
              for (let p = 1; p <= d.length; p++) h.push(d.slice(0, p).join("/"));
              return "(?:" + h.join("|") + ")";
            }
            return d.join("/");
          }).join("|"),
          [o, a] = e.length > 1 ? ["(?:", ")"] : ["", ""];
        s = "^" + o + s + a + "$", this.partial && (s = "^(?:\\/|" + o + s.slice(1, -1) + a + ")$"), this.negate && (s = "^(?!" + s + ").+$");
        try {
          this.regexp = new RegExp(s, [...i].join(""));
        } catch {
          this.regexp = !1;
        }
        return this.regexp;
      }
      slashSplit(e) {
        return this.preserveMultipleSlashes ? e.split("/") : this.isWindows && /^\/\/[^/]+/.test(e) ? ["", ...e.split(/\/+/)] : e.split(/\/+/);
      }
      match(e, t = this.partial) {
        if (this.debug("match", e, this.pattern), this.comment) return !1;
        if (this.empty) return e === "";
        if (e === "/" && t) return !0;
        let r = this.options;
        this.isWindows && (e = e.split("\\").join("/"));
        let i = this.slashSplit(e);
        this.debug(this.pattern, "split", i);
        let s = this.set;
        this.debug(this.pattern, "set", s);
        let o = i[i.length - 1];
        if (!o) for (let a = i.length - 2; !o && a >= 0; a--) o = i[a];
        for (let a of s) {
          let c = i;
          if (r.matchBase && a.length === 1 && (c = [o]), this.matchOne(c, a, t)) return r.flipNegate ? !0 : !this.negate;
        }
        return r.flipNegate ? !1 : this.negate;
      }
      static defaults(e) {
        return Y.minimatch.defaults(e).Minimatch;
      }
    };
  Y.Minimatch = Jr;
  var iD = Kl();
  Object.defineProperty(Y, "AST", {
    enumerable: !0,
    get: function () {
      return iD.AST;
    }
  });
  var sD = Bl();
  Object.defineProperty(Y, "escape", {
    enumerable: !0,
    get: function () {
      return sD.escape;
    }
  });
  var oD = Uo();
  Object.defineProperty(Y, "unescape", {
    enumerable: !0,
    get: function () {
      return oD.unescape;
    }
  });
  Y.minimatch.AST = Xy.AST;
  Y.minimatch.Minimatch = Jr;
  Y.minimatch.escape = TS.escape;
  Y.minimatch.unescape = OS.unescape;
});
var Vl = I(Zn => {
  "use strict";

  var aD = Zn && Zn.__createBinding || (Object.create ? (function (n, e, t, r) {
      r === void 0 && (r = t);
      var i = Object.getOwnPropertyDescriptor(e, t);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[t];
        }
      }), Object.defineProperty(n, r, i);
    }) : (function (n, e, t, r) {
      r === void 0 && (r = t), n[r] = e[t];
    })),
    cD = Zn && Zn.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    uD = Zn && Zn.__importStar || (function () {
      var n = function (e) {
        return n = Object.getOwnPropertyNames || function (t) {
          var r = [];
          for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (r[r.length] = i);
          return r;
        }, n(e);
      };
      return function (e) {
        if (e && e.__esModule) return e;
        var t = {};
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && aD(t, e, r[i]);
        return cD(t, e), t;
      };
    })();
  Object.defineProperty(Zn, "__esModule", {
    value: !0
  });
  Zn.matchGlobPattern = fD;
  var lD = uD(Gl()),
    dD = require("vscode");
  function fD(n, e) {
    let t;
    if (typeof n == "string") t = n.replace(/\\/g, "/");else try {
      let i = dD.Uri.parse(typeof n.baseUri == "string" ? n.baseUri : n.baseUri.uri);
      t = i.with({
        path: i.path + "/" + n.pattern
      }).fsPath.replace(/\\/g, "/");
    } catch {
      return !1;
    }
    let r = new lD.Minimatch(t, {
      noext: !0
    });
    return r.makeRe() ? r.match(e.fsPath) : !1;
  }
});