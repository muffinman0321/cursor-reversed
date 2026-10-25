var $l = E(Y => {
  "use strict";

  Object.defineProperty(Y, "__esModule", {
    value: !0
  });
  Y.unescape = Y.escape = Y.AST = Y.Minimatch = Y.match = Y.makeRe = Y.braceExpand = Y.defaults = Y.filter = Y.GLOBSTAR = Y.sep = Y.minimatch = void 0;
  var yD = qy(),
    zo = My(),
    Hy = Al(),
    _D = kl(),
    vD = Ao(),
    bD = (n, e, t = {}) => ((0, zo.assertValidPattern)(e), !t.nocomment && e.charAt(0) === "#" ? !1 : new Xr(e, t).match(n));
  Y.minimatch = bD;
  var CD = /^\*+([^+@!?*[(]*)$/,
    wD = n => e => !e.startsWith(".") && e.endsWith(n),
    DD = n => e => e.endsWith(n),
    SD = n => (n = n.toLowerCase(), e => !e.startsWith(".") && e.toLowerCase().endsWith(n)),
    PD = n => (n = n.toLowerCase(), e => e.toLowerCase().endsWith(n)),
    RD = /^\*+\.\*+$/,
    TD = n => !n.startsWith(".") && n.includes("."),
    OD = n => n !== "." && n !== ".." && n.includes("."),
    ED = /^\.\*+$/,
    xD = n => n !== "." && n !== ".." && n.startsWith("."),
    qD = /^\*+$/,
    MD = n => n.length !== 0 && !n.startsWith("."),
    ID = n => n.length !== 0 && n !== "." && n !== "..",
    ND = /^\?+([^+@!?*[(]*)?$/,
    jD = ([n, e = ""]) => {
      let t = Uy([n]);
      return e ? (e = e.toLowerCase(), r => t(r) && r.toLowerCase().endsWith(e)) : t;
    },
    FD = ([n, e = ""]) => {
      let t = Wy([n]);
      return e ? (e = e.toLowerCase(), r => t(r) && r.toLowerCase().endsWith(e)) : t;
    },
    LD = ([n, e = ""]) => {
      let t = Wy([n]);
      return e ? r => t(r) && r.endsWith(e) : t;
    },
    AD = ([n, e = ""]) => {
      let t = Uy([n]);
      return e ? r => t(r) && r.endsWith(e) : t;
    },
    Uy = ([n]) => {
      let e = n.length;
      return t => t.length === e && !t.startsWith(".");
    },
    Wy = ([n]) => {
      let e = n.length;
      return t => t.length === e && t !== "." && t !== "..";
    },
    zy = typeof process == "object" && process ? typeof process.env == "object" && process.env && process.env.__MINIMATCH_TESTING_PLATFORM__ || process.platform : "posix",
    ky = {
      win32: {
        sep: "\\"
      },
      posix: {
        sep: "/"
      }
    };
  Y.sep = zy === "win32" ? ky.win32.sep : ky.posix.sep;
  Y.minimatch.sep = Y.sep;
  Y.GLOBSTAR = Symbol("globstar **");
  Y.minimatch.GLOBSTAR = Y.GLOBSTAR;
  var kD = "[^/]",
    $D = kD + "*?",
    HD = "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?",
    UD = "(?:(?!(?:\\/|^)\\.).)*?",
    WD = (n, e = {}) => t => (0, Y.minimatch)(t, n, e);
  Y.filter = WD;
  Y.minimatch.filter = Y.filter;
  var rn = (n, e = {}) => Object.assign({}, n, e),
    zD = n => {
      if (!n || typeof n != "object" || !Object.keys(n).length) return Y.minimatch;
      let e = Y.minimatch;
      return Object.assign((r, i, s = {}) => e(r, i, rn(n, s)), {
        Minimatch: class extends e.Minimatch {
          constructor(i, s = {}) {
            super(i, rn(n, s));
          }
          static defaults(i) {
            return e.defaults(rn(n, i)).Minimatch;
          }
        },
        AST: class extends e.AST {
          constructor(i, s, o = {}) {
            super(i, s, rn(n, o));
          }
          static fromGlob(i, s = {}) {
            return e.AST.fromGlob(i, rn(n, s));
          }
        },
        unescape: (r, i = {}) => e.unescape(r, rn(n, i)),
        escape: (r, i = {}) => e.escape(r, rn(n, i)),
        filter: (r, i = {}) => e.filter(r, rn(n, i)),
        defaults: r => e.defaults(rn(n, r)),
        makeRe: (r, i = {}) => e.makeRe(r, rn(n, i)),
        braceExpand: (r, i = {}) => e.braceExpand(r, rn(n, i)),
        match: (r, i, s = {}) => e.match(r, i, rn(n, s)),
        sep: e.sep,
        GLOBSTAR: Y.GLOBSTAR
      });
    };
  Y.defaults = zD;
  Y.minimatch.defaults = Y.defaults;
  var KD = (n, e = {}) => ((0, zo.assertValidPattern)(n), e.nobrace || !/\{(?:(?!\{).)*\}/.test(n) ? [n] : (0, yD.expand)(n, {
    max: e.braceExpandMax
  }));
  Y.braceExpand = KD;
  Y.minimatch.braceExpand = Y.braceExpand;
  var BD = (n, e = {}) => new Xr(n, e).makeRe();
  Y.makeRe = BD;
  Y.minimatch.makeRe = Y.makeRe;
  var VD = (n, e, t = {}) => {
    let r = new Xr(e, t);
    return n = n.filter(i => r.match(i)), r.options.nonull && !n.length && n.push(e), n;
  };
  Y.match = VD;
  Y.minimatch.match = Y.match;
  var $y = /[?*]|[+@!]\(.*?\)|\[|\]/,
    GD = n => n.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&"),
    Xr = class {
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
        (0, zo.assertValidPattern)(e), t = t || {}, this.options = t, this.maxGlobstarRecursion = t.maxGlobstarRecursion ?? 200, this.pattern = e, this.platform = t.platform || zy, this.isWindows = this.platform === "win32";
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
            let c = s[0] === "" && s[1] === "" && (s[2] === "?" || !$y.test(s[2])) && !$y.test(s[3]),
              u = /^[a-z]:/i.test(s[0]);
            if (c) return [...s.slice(0, 4), ...s.slice(4).map(f => this.parse(f))];
            if (u) return [s[0], ...s.slice(1).map(f => this.parse(f))];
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
                u = r[i + 3];
              if (a !== ".." || !c || c === "." || c === ".." || !u || u === "." || u === "..") continue;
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
            u = typeof t[0] == "string" && /^[a-z]:$/i.test(t[0]),
            f = !u && t[0] === "" && t[1] === "" && t[2] === "?" && typeof t[3] == "string" && /^[a-z]:$/i.test(t[3]),
            p = c ? 3 : a ? 0 : void 0,
            h = f ? 3 : u ? 0 : void 0;
          if (typeof p == "number" && typeof h == "number") {
            let [g, y] = [e[p], t[h]];
            g.toLowerCase() === y.toLowerCase() && (t[h] = g, s = h, i = p);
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
          [c, u, f] = r ? [t.slice(s, o), t.slice(o + 1), []] : [t.slice(s, o), t.slice(o + 1, a), t.slice(a + 1)];
        if (c.length) {
          let C = e.slice(i, i + c.length);
          if (!this.#i(C, c, r, 0, 0)) return !1;
          i += c.length, s += c.length;
        }
        let p = 0;
        if (f.length) {
          if (f.length + i > e.length) return !1;
          let C = e.length - f.length;
          if (this.#i(e, f, r, C, 0)) p = f.length;else {
            if (e[e.length - 1] !== "" || i + f.length === e.length || (C--, !this.#i(e, f, r, C, 0))) return !1;
            p = f.length + 1;
          }
        }
        if (!u.length) {
          let C = !!p;
          for (let R = i; R < e.length - p; R++) {
            let A = String(e[R]);
            if (C = !0, A === "." || A === ".." || !this.options.dot && A.startsWith(".")) return !1;
          }
          return r || C;
        }
        let h = [[[], 0]],
          g = h[0],
          y = 0,
          _ = [0];
        for (let C of u) C === Y.GLOBSTAR ? (_.push(y), g = [[], 0], h.push(g)) : (g[0].push(C), y++);
        let D = h.length - 1,
          S = e.length - p;
        for (let C of h) C[1] = S - (_[D--] + C[0].length);
        return !!this.#r(e, h, i, 0, r, 0, !!p);
      }
      #r(e, t, r, i, s, o, a) {
        let c = t[i];
        if (!c) {
          for (let p = r; p < e.length; p++) {
            a = !0;
            let h = e[p];
            if (h === "." || h === ".." || !this.options.dot && h.startsWith(".")) return !1;
          }
          return a;
        }
        let [u, f] = c;
        for (; r <= f;) {
          if (this.#i(e.slice(0, r + u.length), u, s, r, 0) && o < this.maxGlobstarRecursion) {
            let g = this.#r(e, t, r + u.length, i + 1, s, o + 1, a);
            if (g !== !1) return g;
          }
          let h = e[r];
          if (h === "." || h === ".." || !this.options.dot && h.startsWith(".")) return !1;
          r++;
        }
        return s || null;
      }
      #i(e, t, r, i, s) {
        let o, a, c, u;
        for (o = i, a = s, u = e.length, c = t.length; o < u && a < c; o++, a++) {
          this.debug("matchOne loop");
          let f = t[a],
            p = e[o];
          if (this.debug(t, f, p), f === !1 || f === Y.GLOBSTAR) return !1;
          let h;
          if (typeof f == "string" ? (h = p === f, this.debug("string match", f, p, h)) : (h = f.test(p), this.debug("pattern match", f, p, h)), !h) return !1;
        }
        if (o === u && a === c) return !0;
        if (o === u) return r;
        if (a === c) return o === u - 1 && e[o] === "";
        throw new Error("wtf?");
      }
      braceExpand() {
        return (0, Y.braceExpand)(this.pattern, this.options);
      }
      parse(e) {
        (0, zo.assertValidPattern)(e);
        let t = this.options;
        if (e === "**") return Y.GLOBSTAR;
        if (e === "") return "";
        let r,
          i = null;
        (r = e.match(qD)) ? i = t.dot ? ID : MD : (r = e.match(CD)) ? i = (t.nocase ? t.dot ? PD : SD : t.dot ? DD : wD)(r[1]) : (r = e.match(ND)) ? i = (t.nocase ? t.dot ? FD : jD : t.dot ? LD : AD)(r) : (r = e.match(RD)) ? i = t.dot ? OD : TD : (r = e.match(ED)) && (i = xD);
        let s = Hy.AST.fromGlob(e, this.options).toMMPattern();
        return i && typeof s == "object" && Reflect.defineProperty(s, "test", {
          value: i
        }), s;
      }
      makeRe() {
        if (this.regexp || this.regexp === !1) return this.regexp;
        let e = this.set;
        if (!e.length) return this.regexp = !1, this.regexp;
        let t = this.options,
          r = t.noglobstar ? $D : t.dot ? HD : UD,
          i = new Set(t.nocase ? ["i"] : []),
          s = e.map(c => {
            let u = c.map(p => {
              if (p instanceof RegExp) for (let h of p.flags.split("")) i.add(h);
              return typeof p == "string" ? GD(p) : p === Y.GLOBSTAR ? Y.GLOBSTAR : p._src;
            });
            u.forEach((p, h) => {
              let g = u[h + 1],
                y = u[h - 1];
              p !== Y.GLOBSTAR || y === Y.GLOBSTAR || (y === void 0 ? g !== void 0 && g !== Y.GLOBSTAR ? u[h + 1] = "(?:\\/|" + r + "\\/)?" + g : u[h] = r : g === void 0 ? u[h - 1] = y + "(?:\\/|\\/" + r + ")?" : g !== Y.GLOBSTAR && (u[h - 1] = y + "(?:\\/|\\/" + r + "\\/)" + g, u[h + 1] = Y.GLOBSTAR));
            });
            let f = u.filter(p => p !== Y.GLOBSTAR);
            if (this.partial && f.length >= 1) {
              let p = [];
              for (let h = 1; h <= f.length; h++) p.push(f.slice(0, h).join("/"));
              return "(?:" + p.join("|") + ")";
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
          let c = i;
          if (r.matchBase && a.length === 1 && (c = [o]), this.matchOne(c, a, t)) return r.flipNegate ? !0 : !this.negate;
        }
        return r.flipNegate ? !1 : this.negate;
      }
      static defaults(e) {
        return Y.minimatch.defaults(e).Minimatch;
      }
    };
  Y.Minimatch = Xr;
  var XD = Al();
  Object.defineProperty(Y, "AST", {
    enumerable: !0,
    get: function () {
      return XD.AST;
    }
  });
  var JD = kl();
  Object.defineProperty(Y, "escape", {
    enumerable: !0,
    get: function () {
      return JD.escape;
    }
  });
  var QD = Ao();
  Object.defineProperty(Y, "unescape", {
    enumerable: !0,
    get: function () {
      return QD.unescape;
    }
  });
  Y.minimatch.AST = Hy.AST;
  Y.minimatch.Minimatch = Xr;
  Y.minimatch.escape = _D.escape;
  Y.minimatch.unescape = vD.unescape;
});
var Hl = E(er => {
  "use strict";

  var YD = er && er.__createBinding || (Object.create ? (function (n, e, t, r) {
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
    ZD = er && er.__setModuleDefault || (Object.create ? (function (n, e) {
      Object.defineProperty(n, "default", {
        enumerable: !0,
        value: e
      });
    }) : function (n, e) {
      n.default = e;
    }),
    eS = er && er.__importStar || (function () {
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
        if (e != null) for (var r = n(e), i = 0; i < r.length; i++) r[i] !== "default" && YD(t, e, r[i]);
        return ZD(t, e), t;
      };
    })();
  Object.defineProperty(er, "__esModule", {
    value: !0
  });
  er.matchGlobPattern = rS;
  var tS = eS($l()),
    nS = require("vscode");
  function rS(n, e) {
    let t;
    if (typeof n == "string") t = n.replace(/\\/g, "/");else try {
      let i = nS.Uri.parse(typeof n.baseUri == "string" ? n.baseUri : n.baseUri.uri);
      t = i.with({
        path: i.path + "/" + n.pattern
      }).fsPath.replace(/\\/g, "/");
    } catch {
      return !1;
    }
    let r = new tS.Minimatch(t, {
      noext: !0
    });
    return r.makeRe() ? r.match(e.fsPath) : !1;
  }
});