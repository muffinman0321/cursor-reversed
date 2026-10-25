var md = T(Y => {
  "use strict";

  Object.defineProperty(Y, "__esModule", {
    value: !0
  });
  Y.unescape = Y.escape = Y.AST = Y.Minimatch = Y.match = Y.makeRe = Y.braceExpand = Y.defaults = Y.filter = Y.GLOBSTAR = Y.sep = Y.minimatch = void 0;
  var bS = G_(),
    Qo = X_(),
    iy = pd(),
    CS = gd(),
    wS = Ko(),
    DS = (n, e, t = {}) => ((0, Qo.assertValidPattern)(e), !t.nocomment && e.charAt(0) === "#" ? !1 : new Qr(e, t).match(n));
  Y.minimatch = DS;
  var SS = /^\*+([^+@!?*[(]*)$/,
    PS = n => e => !e.startsWith(".") && e.endsWith(n),
    RS = n => e => e.endsWith(n),
    TS = n => (n = n.toLowerCase(), e => !e.startsWith(".") && e.toLowerCase().endsWith(n)),
    OS = n => (n = n.toLowerCase(), e => e.toLowerCase().endsWith(n)),
    ES = /^\*+\.\*+$/,
    qS = n => !n.startsWith(".") && n.includes("."),
    xS = n => n !== "." && n !== ".." && n.includes("."),
    MS = /^\.\*+$/,
    IS = n => n !== "." && n !== ".." && n.startsWith("."),
    NS = /^\*+$/,
    jS = n => n.length !== 0 && !n.startsWith("."),
    FS = n => n.length !== 0 && n !== "." && n !== "..",
    LS = /^\?+([^+@!?*[(]*)?$/,
    AS = ([n, e = ""]) => {
      let t = sy([n]);
      return e ? (e = e.toLowerCase(), r => t(r) && r.toLowerCase().endsWith(e)) : t;
    },
    kS = ([n, e = ""]) => {
      let t = oy([n]);
      return e ? (e = e.toLowerCase(), r => t(r) && r.toLowerCase().endsWith(e)) : t;
    },
    $S = ([n, e = ""]) => {
      let t = oy([n]);
      return e ? r => t(r) && r.endsWith(e) : t;
    },
    HS = ([n, e = ""]) => {
      let t = sy([n]);
      return e ? r => t(r) && r.endsWith(e) : t;
    },
    sy = ([n]) => {
      let e = n.length;
      return t => t.length === e && !t.startsWith(".");
    },
    oy = ([n]) => {
      let e = n.length;
      return t => t.length === e && t !== "." && t !== "..";
    },
    ay = typeof process == "object" && process ? typeof process.env == "object" && process.env && process.env.__MINIMATCH_TESTING_PLATFORM__ || process.platform : "posix",
    ny = {
      win32: {
        sep: "\\"
      },
      posix: {
        sep: "/"
      }
    };
  Y.sep = ay === "win32" ? ny.win32.sep : ny.posix.sep;
  Y.minimatch.sep = Y.sep;
  Y.GLOBSTAR = Symbol("globstar **");
  Y.minimatch.GLOBSTAR = Y.GLOBSTAR;
  var US = "[^/]",
    WS = US + "*?",
    zS = "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?",
    KS = "(?:(?!(?:\\/|^)\\.).)*?",
    BS = (n, e = {}) => t => (0, Y.minimatch)(t, n, e);
  Y.filter = BS;
  Y.minimatch.filter = Y.filter;
  var nn = (n, e = {}) => Object.assign({}, n, e),
    VS = n => {
      if (!n || typeof n != "object" || !Object.keys(n).length) return Y.minimatch;
      let e = Y.minimatch;
      return Object.assign((r, i, s = {}) => e(r, i, nn(n, s)), {
        Minimatch: class extends e.Minimatch {
          constructor(i, s = {}) {
            super(i, nn(n, s));
          }
          static defaults(i) {
            return e.defaults(nn(n, i)).Minimatch;
          }
        },
        AST: class extends e.AST {
          constructor(i, s, o = {}) {
            super(i, s, nn(n, o));
          }
          static fromGlob(i, s = {}) {
            return e.AST.fromGlob(i, nn(n, s));
          }
        },
        unescape: (r, i = {}) => e.unescape(r, nn(n, i)),
        escape: (r, i = {}) => e.escape(r, nn(n, i)),
        filter: (r, i = {}) => e.filter(r, nn(n, i)),
        defaults: r => e.defaults(nn(n, r)),
        makeRe: (r, i = {}) => e.makeRe(r, nn(n, i)),
        braceExpand: (r, i = {}) => e.braceExpand(r, nn(n, i)),
        match: (r, i, s = {}) => e.match(r, i, nn(n, s)),
        sep: e.sep,
        GLOBSTAR: Y.GLOBSTAR
      });
    };
  Y.defaults = VS;
  Y.minimatch.defaults = Y.defaults;
  var GS = (n, e = {}) => ((0, Qo.assertValidPattern)(n), e.nobrace || !/\{(?:(?!\{).)*\}/.test(n) ? [n] : (0, bS.expand)(n, {
    max: e.braceExpandMax
  }));
  Y.braceExpand = GS;
  Y.minimatch.braceExpand = Y.braceExpand;
  var XS = (n, e = {}) => new Qr(n, e).makeRe();
  Y.makeRe = XS;
  Y.minimatch.makeRe = Y.makeRe;
  var JS = (n, e, t = {}) => {
    let r = new Qr(e, t);
    return n = n.filter(i => r.match(i)), r.options.nonull && !n.length && n.push(e), n;
  };
  Y.match = JS;
  Y.minimatch.match = Y.match;
  var ry = /[?*]|[+@!]\(.*?\)|\[|\]/,
    QS = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    Qr = class {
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
        (0, Qo.assertValidPattern)(e), t = t || {}, this.options = t, this.maxGlobstarRecursion = t.maxGlobstarRecursion ?? 200, this.pattern = e, this.platform = t.platform || ay, this.isWindows = this.platform === "win32";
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
            let u = s[0] === "" && s[1] === "" && (s[2] === "?" || !ry.test(s[2])) && !ry.test(s[3]),
              l = /^[a-z]:/i.test(s[0]);
            if (u) return [...s.slice(0, 4), ...s.slice(4).map(f => this.parse(f))];
            if (l) return [s[0], ...s.slice(1).map(f => this.parse(f))];
          }
          return s.map(u => this.parse(u));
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
                u = r[i + 2],
                l = r[i + 3];
              if (a !== ".." || !u || u === "." || u === ".." || !l || l === "." || l === "..") continue;
              t = !0, r.splice(i, 1);
              let f = r.slice(0);
              f[i] = "**", e.push(f), i--;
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
                let u = s === 1 && r[s + 1] === "**" ? ["."] : [];
                r.splice(s - 1, 2, ...u), r.length === 0 && r.push(""), s -= 2;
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
            u = !a && e[0] === "" && e[1] === "" && e[2] === "?" && /^[a-z]:$/i.test(e[3]),
            l = typeof t[0] == "string" && /^[a-z]:$/i.test(t[0]),
            f = !l && t[0] === "" && t[1] === "" && t[2] === "?" && typeof t[3] == "string" && /^[a-z]:$/i.test(t[3]),
            h = u ? 3 : a ? 0 : void 0,
            p = f ? 3 : l ? 0 : void 0;
          if (typeof h == "number" && typeof p == "number") {
            let [g, _] = [e[h], t[p]];
            g.toLowerCase() === _.toLowerCase() && (t[p] = g, s = p, i = h);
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
          [u, l, f] = r ? [t.slice(s, o), t.slice(o + 1), []] : [t.slice(s, o), t.slice(o + 1, a), t.slice(a + 1)];
        if (u.length) {
          let C = e.slice(i, i + u.length);
          if (!this.#i(C, u, r, 0, 0)) return !1;
          i += u.length, s += u.length;
        }
        let h = 0;
        if (f.length) {
          if (f.length + i > e.length) return !1;
          let C = e.length - f.length;
          if (this.#i(e, f, r, C, 0)) h = f.length;else {
            if (e[e.length - 1] !== "" || i + f.length === e.length || (C--, !this.#i(e, f, r, C, 0))) return !1;
            h = f.length + 1;
          }
        }
        if (!l.length) {
          let C = !!h;
          for (let I = i; I < e.length - h; I++) {
            let k = String(e[I]);
            if (C = !0, k === "." || k === ".." || !this.options.dot && k.startsWith(".")) return !1;
          }
          return r || C;
        }
        let p = [[[], 0]],
          g = p[0],
          _ = 0,
          y = [0];
        for (let C of l) C === Y.GLOBSTAR ? (y.push(_), g = [[], 0], p.push(g)) : (g[0].push(C), _++);
        let D = p.length - 1,
          E = e.length - h;
        for (let C of p) C[1] = E - (y[D--] + C[0].length);
        return !!this.#r(e, p, i, 0, r, 0, !!h);
      }
      #r(e, t, r, i, s, o, a) {
        let u = t[i];
        if (!u) {
          for (let h = r; h < e.length; h++) {
            a = !0;
            let p = e[h];
            if (p === "." || p === ".." || !this.options.dot && p.startsWith(".")) return !1;
          }
          return a;
        }
        let [l, f] = u;
        for (; r <= f;) {
          if (this.#i(e.slice(0, r + l.length), l, s, r, 0) && o < this.maxGlobstarRecursion) {
            let g = this.#r(e, t, r + l.length, i + 1, s, o + 1, a);
            if (g !== !1) return g;
          }
          let p = e[r];
          if (p === "." || p === ".." || !this.options.dot && p.startsWith(".")) return !1;
          r++;
        }
        return s || null;
      }
      #i(e, t, r, i, s) {
        let o, a, u, l;
        for (o = i, a = s, l = e.length, u = t.length; o < l && a < u; o++, a++) {
          this.debug("matchOne loop");
          let f = t[a],
            h = e[o];
          if (this.debug(t, f, h), f === !1 || f === Y.GLOBSTAR) return !1;
          let p;
          if (typeof f == "string" ? (p = h === f, this.debug("string match", f, h, p)) : (p = f.test(h), this.debug("pattern match", f, h, p)), !p) return !1;
        }
        if (o === l && a === u) return !0;
        if (o === l) return r;
        if (a === u) return o === l - 1 && e[o] === "";
        throw new Error("wtf?");
      }
      braceExpand() {
        return (0, Y.braceExpand)(this.pattern, this.options);
      }
      parse(e) {
        (0, Qo.assertValidPattern)(e);
        let t = this.options;
        if (e === "**") return Y.GLOBSTAR;
        if (e === "") return "";
        let r,
          i = null;
        (r = e.match(NS)) ? i = t.dot ? FS : jS : (r = e.match(SS)) ? i = (t.nocase ? t.dot ? OS : TS : t.dot ? RS : PS)(r[1]) : (r = e.match(LS)) ? i = (t.nocase ? t.dot ? kS : AS : t.dot ? $S : HS)(r) : (r = e.match(ES)) ? i = t.dot ? xS : qS : (r = e.match(MS)) && (i = IS);
        let s = iy.AST.fromGlob(e, this.options).toMMPattern();
        return i && typeof s == "object" && Reflect.defineProperty(s, "test", {
          value: i
        }), s;
      }
      makeRe() {
        if (this.regexp || this.regexp === !1) return this.regexp;
        let e = this.set;
        if (!e.length) return this.regexp = !1, this.regexp;
        let t = this.options,
          r = t.noglobstar ? WS : t.dot ? zS : KS,
          i = new Set(t.nocase ? ["i"] : []),
          s = e.map(u => {
            let l = u.map(h => {
              if (h instanceof RegExp) for (let p of h.flags.split("")) i.add(p);
              return typeof h == "string" ? QS(h) : h === Y.GLOBSTAR ? Y.GLOBSTAR : h._src;
            });
            l.forEach((h, p) => {
              let g = l[p + 1],
                _ = l[p - 1];
              h !== Y.GLOBSTAR || _ === Y.GLOBSTAR || (_ === void 0 ? g !== void 0 && g !== Y.GLOBSTAR ? l[p + 1] = "(?:\\/|" + r + "\\/)?" + g : l[p] = r : g === void 0 ? l[p - 1] = _ + "(?:\\/|\\/" + r + ")?" : g !== Y.GLOBSTAR && (l[p - 1] = _ + "(?:\\/|\\/" + r + "\\/)" + g, l[p + 1] = Y.GLOBSTAR));
            });
            let f = l.filter(h => h !== Y.GLOBSTAR);
            if (this.partial && f.length >= 1) {
              let h = [];
              for (let p = 1; p <= f.length; p++) h.push(f.slice(0, p).join("/"));
              return "(?:" + h.join("|") + ")";
            }
            return f.join("/");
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
          let u = i;
          if (r.matchBase && a.length === 1 && (u = [o]), this.matchOne(u, a, t)) return r.flipNegate ? !0 : !this.negate;
        }
        return r.flipNegate ? !1 : this.negate;
      }
      static defaults(e) {
        return Y.minimatch.defaults(e).Minimatch;
      }
    };
  Y.Minimatch = Qr;
  var YS = pd();
  Object.defineProperty(Y, "AST", {
    enumerable: !0,
    get: function () {
      return YS.AST;
    }
  });
  var ZS = gd();
  Object.defineProperty(Y, "escape", {
    enumerable: !0,
    get: function () {
      return ZS.escape;
    }
  });
  var eP = Ko();
  Object.defineProperty(Y, "unescape", {
    enumerable: !0,
    get: function () {
      return eP.unescape;
    }
  });
  Y.minimatch.AST = iy.AST;
  Y.minimatch.Minimatch = Qr;
  Y.minimatch.escape = CS.escape;
  Y.minimatch.unescape = wS.unescape;
});
var _d = T(ar => {
  "use strict";

  var tP = ar && ar.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    nP = ar && ar.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    rP = ar && ar.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && tP(t, e, r[i]);
        return nP(t, e), t;
      };
    })();
  Object.defineProperty(ar, "__esModule", {
    value: !0
  });
  ar.matchGlobPattern = oP;
  var iP = rP(md()),
    sP = require("vscode");
  function oP(n, e) {
    let t;
    if (typeof n == "string") t = n.replace(/\\/g, "/");else try {
      let i = sP.Uri.parse(typeof n.baseUri == "string" ? n.baseUri : n.baseUri.uri);
      t = i.with({
        path: i.path + "/" + n.pattern
      }).fsPath.replace(/\\/g, "/");
    } catch {
      return !1;
    }
    let r = new iP.Minimatch(t, {
      noext: !0
    });
    return r.makeRe() ? r.match(e.fsPath) : !1;
  }
});