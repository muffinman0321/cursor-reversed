const x9 = e => {
          if ("string" != typeof e) throw new TypeError("invalid pattern");
          if (e.length > 65536) throw new TypeError("pattern is too long");
        },
        k9 = {
          "[:alnum:]": ["\\p{L}\\p{Nl}\\p{Nd}", !0],
          "[:alpha:]": ["\\p{L}\\p{Nl}", !0],
          "[:ascii:]": ["\\x00-\\x7f", !1],
          "[:blank:]": ["\\p{Zs}\\t", !0],
          "[:cntrl:]": ["\\p{Cc}", !0],
          "[:digit:]": ["\\p{Nd}", !0],
          "[:graph:]": ["\\p{Z}\\p{C}", !0, !0],
          "[:lower:]": ["\\p{Ll}", !0],
          "[:print:]": ["\\p{C}", !0],
          "[:punct:]": ["\\p{P}", !0],
          "[:space:]": ["\\p{Z}\\t\\r\\n\\v\\f", !0],
          "[:upper:]": ["\\p{Lu}", !0],
          "[:word:]": ["\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}", !0],
          "[:xdigit:]": ["A-Fa-f0-9", !1]
        },
        T9 = e => e.replace(/[[\]\\-]/g, "\\$&"),
        E9 = e => e.join(""),
        C9 = (e, t) => {
          const r = t;
          if ("[" !== e.charAt(r)) throw new Error("not in a brace expression");
          const n = [],
            o = [];
          let s = r + 1,
            i = !1,
            a = !1,
            l = !1,
            c = !1,
            u = r,
            d = "";
          e: for (; s < e.length;) {
            const t = e.charAt(s);
            if ("!" !== t && "^" !== t || s !== r + 1) {
              if ("]" === t && i && !l) {
                u = s + 1;
                break;
              }
              if (i = !0, "\\" !== t || l) {
                if ("[" === t && !l) for (const [t, [i, l, c]] of Object.entries(k9)) if (e.startsWith(t, s)) {
                  if (d) return ["$.", !1, e.length - r, !0];
                  s += t.length, c ? o.push(i) : n.push(i), a = a || l;
                  continue e;
                }
                l = !1, d ? (t > d ? n.push(T9(d) + "-" + T9(t)) : t === d && n.push(T9(t)), d = "", s++) : e.startsWith("-]", s + 1) ? (n.push(T9(t + "-")), s += 2) : e.startsWith("-", s + 1) ? (d = t, s += 2) : (n.push(T9(t)), s++);
              } else l = !0, s++;
            } else c = !0, s++;
          }
          if (u < s) return ["", !1, 0, !1];
          if (!n.length && !o.length) return ["$.", !1, e.length - r, !0];
          if (0 === o.length && 1 === n.length && /^\\?.$/.test(n[0]) && !c) {
            const e = 2 === n[0].length ? n[0].slice(-1) : n[0];
            return [(p = e, p.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&")), !1, u - r, !1];
          }
          var p;
          const h = "[" + (c ? "^" : "") + E9(n) + "]",
            m = "[" + (c ? "" : "^") + E9(o) + "]";
          return [n.length && o.length ? "(" + h + "|" + m + ")" : n.length ? h : m, a, u - r, !0];
        },
        I9 = (e, {
          windowsPathsNoEscape: t = !1,
          magicalBraces: r = !0
        } = {}) => r ? t ? e.replace(/\[([^/\\])\]/g, "$1") : e.replace(/((?!\\).|^)\[([^/\\])\]/g, "$1$2").replace(/\\([^/])/g, "$1") : t ? e.replace(/\[([^/\\{}])\]/g, "$1") : e.replace(/((?!\\).|^)\[([^/\\{}])\]/g, "$1$2").replace(/\\([^/{}])/g, "$1");
      var A9;
      const P9 = new Set(["!", "?", "+", "*", "@"]),
        M9 = e => P9.has(e),
        R9 = e => M9(e.type),
        O9 = new Map([["!", ["@"]], ["?", ["?", "@"]], ["@", ["@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@"]]]),
        D9 = new Map([["!", ["?"]], ["@", ["?"]], ["+", ["?", "*"]]]),
        N9 = new Map([["!", ["?", "@"]], ["?", ["?", "@"]], ["@", ["?", "@"]], ["*", ["*", "+", "?", "@"]], ["+", ["+", "@", "?", "*"]]]),
        F9 = new Map([["!", new Map([["!", "@"]])], ["?", new Map([["*", "*"], ["+", "*"]])], ["@", new Map([["!", "!"], ["?", "?"], ["@", "@"], ["*", "*"], ["+", "+"]])], ["+", new Map([["?", "*"], ["*", "*"]])]]),
        L9 = "(?!\\.)",
        U9 = new Set(["[", "."]),
        B9 = new Set(["..", "."]),
        $9 = new Set("().*{}+?[]^$\\!"),
        q9 = "[^/]",
        j9 = q9 + "*?",
        J9 = q9 + "+?";
      let z9 = 0;
      class H9 {
        type;
        #s;
        #i;
        #a = !1;
        #l = [];
        #c;
        #u;
        #d;
        #p = !1;
        #h;
        #m;
        #f = !1;
        id = ++z9;
        get depth() {
          return (this.#c?.depth ?? -1) + 1;
        }
        [Symbol.for("nodejs.util.inspect.custom")]() {
          return {
            "@@type": "AST",
            id: this.id,
            type: this.type,
            root: this.#s.id,
            parent: this.#c?.id,
            depth: this.depth,
            partsLength: this.#l.length,
            parts: this.#l
          };
        }
        constructor(e, t, r = {}) {
          this.type = e, e && (this.#i = !0), this.#c = t, this.#s = this.#c ? this.#c.#s : this, this.#h = this.#s === this ? r : this.#s.#h, this.#d = this.#s === this ? [] : this.#s.#d, "!" !== e || this.#s.#p || this.#d.push(this), this.#u = this.#c ? this.#c.#l.length : 0;
        }
        get hasMagic() {
          if (void 0 !== this.#i) return this.#i;
          for (const e of this.#l) if ("string" != typeof e && (e.type || e.hasMagic)) return this.#i = !0;
          return this.#i;
        }
        toString() {
          return void 0 !== this.#m ? this.#m : this.type ? this.#m = this.type + "(" + this.#l.map(e => String(e)).join("|") + ")" : this.#m = this.#l.map(e => String(e)).join("");
        }
        #g() {
          if (this !== this.#s) throw new Error("should only call on root");
          if (this.#p) return this;
          let e;
          for (this.toString(), this.#p = !0; e = this.#d.pop();) {
            if ("!" !== e.type) continue;
            let t = e,
              r = t.#c;
            for (; r;) {
              for (let n = t.#u + 1; !r.type && n < r.#l.length; n++) for (const t of e.#l) {
                if ("string" == typeof t) throw new Error("string part in extglob AST??");
                t.copyIn(r.#l[n]);
              }
              t = r, r = t.#c;
            }
          }
          return this;
        }
        push(...e) {
          for (const t of e) if ("" !== t) {
            if ("string" != typeof t && !(t instanceof A9 && t.#c === this)) throw new Error("invalid part: " + t);
            this.#l.push(t);
          }
        }
        toJSON() {
          const e = null === this.type ? this.#l.slice().map(e => "string" == typeof e ? e : e.toJSON()) : [this.type, ...this.#l.map(e => e.toJSON())];
          return this.isStart() && !this.type && e.unshift([]), this.isEnd() && (this === this.#s || this.#s.#p && "!" === this.#c?.type) && e.push({}), e;
        }
        isStart() {
          if (this.#s === this) return !0;
          if (!this.#c?.isStart()) return !1;
          if (0 === this.#u) return !0;
          const e = this.#c;
          for (let t = 0; t < this.#u; t++) {
            const r = e.#l[t];
            if (!(r instanceof A9 && "!" === r.type)) return !1;
          }
          return !0;
        }
        isEnd() {
          if (this.#s === this) return !0;
          if ("!" === this.#c?.type) return !0;
          if (!this.#c?.isEnd()) return !1;
          if (!this.type) return this.#c?.isEnd();
          const e = this.#c ? this.#c.#l.length : 0;
          return this.#u === e - 1;
        }
        copyIn(e) {
          "string" == typeof e ? this.push(e) : this.push(e.clone(this));
        }
        clone(e) {
          const t = new A9(this.type, e);
          for (const e of this.#l) t.copyIn(e);
          return t;
        }
        static #y(e, t, r, n, o) {
          const s = n.maxExtglobRecursion ?? 2;
          let i = !1,
            a = !1,
            l = -1,
            c = !1;
          if (null === t.type) {
            let u = r,
              d = "";
            for (; u < e.length;) {
              const r = e.charAt(u++);
              if (i || "\\" === r) {
                i = !i, d += r;
                continue;
              }
              if (a) {
                u === l + 1 ? "^" !== r && "!" !== r || (c = !0) : "]" !== r || u === l + 2 && c || (a = !1), d += r;
                continue;
              }
              if ("[" === r) {
                a = !0, l = u, c = !1, d += r;
                continue;
              }
              if (!n.noext && M9(r) && "(" === e.charAt(u) && o <= s) {
                t.push(d), d = "";
                const s = new A9(r, t);
                u = A9.#y(e, s, u, n, o + 1), t.push(s);
              } else d += r;
            }
            return t.push(d), u;
          }
          let u = r + 1,
            d = new A9(null, t);
          const p = [];
          let h = "";
          for (; u < e.length;) {
            const r = e.charAt(u++);
            if (i || "\\" === r) {
              i = !i, h += r;
              continue;
            }
            if (a) {
              u === l + 1 ? "^" !== r && "!" !== r || (c = !0) : "]" !== r || u === l + 2 && c || (a = !1), h += r;
              continue;
            }
            if ("[" === r) {
              a = !0, l = u, c = !1, h += r;
              continue;
            }
            if (!n.noext && M9(r) && "(" === e.charAt(u) && (o <= s || t && t.#v(r))) {
              const s = t && t.#v(r) ? 0 : 1;
              d.push(h), h = "";
              const i = new A9(r, d);
              d.push(i), u = A9.#y(e, i, u, n, o + s);
            } else if ("|" !== r) {
              if (")" === r) return "" === h && 0 === t.#l.length && (t.#f = !0), d.push(h), h = "", t.push(...p, d), u;
              h += r;
            } else d.push(h), h = "", p.push(d), d = new A9(null, t);
          }
          return t.type = null, t.#i = void 0, t.#l = [e.substring(r - 1)], u;
        }
        #w(e) {
          return this.#b(e, D9);
        }
        #b(e, t = O9) {
          if (!e || "object" != typeof e || null !== e.type || 1 !== e.#l.length || null === this.type) return !1;
          const r = e.#l[0];
          return !(!r || "object" != typeof r || null === r.type) && this.#v(r.type, t);
        }
        #v(e, t = N9) {
          return !!t.get(this.type)?.includes(e);
        }
        #_(e, t) {
          const r = e.#l[0],
            n = new A9(null, r, this.options);
          n.#l.push(""), r.push(n), this.#S(e, t);
        }
        #S(e, t) {
          const r = e.#l[0];
          this.#l.splice(t, 1, ...r.#l);
          for (const e of r.#l) "object" == typeof e && (e.#c = this);
          this.#m = void 0;
        }
        #x(e) {
          const t = F9.get(this.type);
          return !!t?.has(e);
        }
        #k(e) {
          if (!e || "object" != typeof e || null !== e.type || 1 !== e.#l.length || null === this.type || 1 !== this.#l.length) return !1;
          const t = e.#l[0];
          return !(!t || "object" != typeof t || null === t.type) && this.#x(t.type);
        }
        #T(e) {
          const t = F9.get(this.type),
            r = e.#l[0],
            n = t?.get(r.type);
          if (!n) return !1;
          this.#l = r.#l;
          for (const e of this.#l) "object" == typeof e && (e.#c = this);
          this.type = n, this.#m = void 0, this.#f = !1;
        }
        static fromGlob(e, t = {}) {
          const r = new A9(null, void 0, t);
          return A9.#y(e, r, 0, t, 0), r;
        }
        toMMPattern() {
          if (this !== this.#s) return this.#s.toMMPattern();
          const e = this.toString(),
            [t, r, n, o] = this.toRegExpSource();
          if (!(n || this.#i || this.#h.nocase && !this.#h.nocaseMagicOnly && e.toUpperCase() !== e.toLowerCase())) return r;
          const s = (this.#h.nocase ? "i" : "") + (o ? "u" : "");
          return Object.assign(new RegExp(`^${t}$`, s), {
            _src: t,
            _glob: e
          });
        }
        get options() {
          return this.#h;
        }
        toRegExpSource(e) {
          const t = e ?? !!this.#h.dot;
          if (this.#s === this && (this.#E(), this.#g()), !R9(this)) {
            const r = this.isStart() && this.isEnd() && !this.#l.some(e => "string" != typeof e),
              n = this.#l.map(t => {
                const [n, o, s, i] = "string" == typeof t ? A9.#C(t, this.#i, r) : t.toRegExpSource(e);
                return this.#i = this.#i || s, this.#a = this.#a || i, n;
              }).join("");
            let o = "";
            if (this.isStart() && "string" == typeof this.#l[0]) {
              if (!(1 === this.#l.length && B9.has(this.#l[0]))) {
                const r = U9,
                  s = t && r.has(n.charAt(0)) || n.startsWith("\\.") && r.has(n.charAt(2)) || n.startsWith("\\.\\.") && r.has(n.charAt(4)),
                  i = !t && !e && r.has(n.charAt(0));
                o = s ? "(?!(?:^|/)\\.\\.?(?:$|/))" : i ? L9 : "";
              }
            }
            let s = "";
            this.isEnd() && this.#s.#p && "!" === this.#c?.type && (s = "(?:$|\\/)");
            return [o + n + s, I9(n), this.#i = !!this.#i, this.#a];
          }
          const r = "*" === this.type || "+" === this.type,
            n = "!" === this.type ? "(?:(?!(?:" : "(?:";
          let o = this.#I(t);
          if (this.isStart() && this.isEnd() && !o && "!" !== this.type) {
            const e = this.toString(),
              t = this;
            return t.#l = [e], t.type = null, t.#i = void 0, [e, I9(this.toString()), !1, !1];
          }
          let s = !r || e || t ? "" : this.#I(!0);
          s === o && (s = ""), s && (o = `(?:${o})(?:${s})*?`);
          let i = "";
          if ("!" === this.type && this.#f) i = (this.isStart() && !t ? L9 : "") + J9;else {
            i = n + o + ("!" === this.type ? "))" + (!this.isStart() || t || e ? "" : L9) + j9 + ")" : "@" === this.type ? ")" : "?" === this.type ? ")?" : "+" === this.type && s ? ")" : "*" === this.type && s ? ")?" : `)${this.type}`);
          }
          return [i, I9(o), this.#i = !!this.#i, this.#a];
        }
        #E() {
          if (R9(this)) {
            let e = 0,
              t = !1;
            do {
              t = !0;
              for (let e = 0; e < this.#l.length; e++) {
                const r = this.#l[e];
                "object" == typeof r && (r.#E(), this.#b(r) ? (t = !1, this.#S(r, e)) : this.#w(r) ? (t = !1, this.#_(r, e)) : this.#k(r) && (t = !1, this.#T(r)));
              }
            } while (!t && ++e < 10);
          } else for (const e of this.#l) "object" == typeof e && e.#E();
          this.#m = void 0;
        }
        #I(e) {
          return this.#l.map(t => {
            if ("string" == typeof t) throw new Error("string type in extglob ast??");
            const [r, n, o, s] = t.toRegExpSource(e);
            return this.#a = this.#a || s, r;
          }).filter(e => !(this.isStart() && this.isEnd() && !e)).join("|");
        }
        static #C(e, t, r = !1) {
          let n = !1,
            o = "",
            s = !1,
            i = !1;
          for (let a = 0; a < e.length; a++) {
            const l = e.charAt(a);
            if (n) n = !1, o += ($9.has(l) ? "\\" : "") + l;else if ("*" !== l) {
              if (i = !1, "\\" !== l) {
                if ("[" === l) {
                  const [r, n, i, l] = C9(e, a);
                  if (i) {
                    o += r, s = s || n, a += i - 1, t = t || l;
                    continue;
                  }
                }
                "?" !== l ? o += l.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&") : (o += q9, t = !0);
              } else a === e.length - 1 ? o += "\\\\" : n = !0;
            } else {
              if (i) continue;
              i = !0, o += r && /^[*]+$/.test(e) ? J9 : j9, t = !0;
            }
          }
          return [o, I9(e), !!t, s];
        }
      }
      A9 = H9;
      const W9 = (e, t, r = {}) => (x9(t), !(!r.nocomment && "#" === t.charAt(0)) && new vee(t, r).match(e)),
        G9 = /^\*+([^+@!?*[(]*)$/,
        Y9 = e => t => !t.startsWith(".") && t.endsWith(e),
        V9 = e => t => t.endsWith(e),
        K9 = e => (e = e.toLowerCase(), t => !t.startsWith(".") && t.toLowerCase().endsWith(e)),
        Z9 = e => (e = e.toLowerCase(), t => t.toLowerCase().endsWith(e)),
        X9 = /^\*+\.\*+$/,
        Q9 = e => !e.startsWith(".") && e.includes("."),
        eee = e => "." !== e && ".." !== e && e.includes("."),
        tee = /^\.\*+$/,
        ree = e => "." !== e && ".." !== e && e.startsWith("."),
        nee = /^\*+$/,
        oee = e => 0 !== e.length && !e.startsWith("."),
        see = e => 0 !== e.length && "." !== e && ".." !== e,
        iee = /^\?+([^+@!?*[(]*)?$/,
        aee = ([e, t = ""]) => {
          const r = dee([e]);
          return t ? (t = t.toLowerCase(), e => r(e) && e.toLowerCase().endsWith(t)) : r;
        },
        lee = ([e, t = ""]) => {
          const r = pee([e]);
          return t ? (t = t.toLowerCase(), e => r(e) && e.toLowerCase().endsWith(t)) : r;
        },
        cee = ([e, t = ""]) => {
          const r = pee([e]);
          return t ? e => r(e) && e.endsWith(t) : r;
        },
        uee = ([e, t = ""]) => {
          const r = dee([e]);
          return t ? e => r(e) && e.endsWith(t) : r;
        },
        dee = ([e]) => {
          const t = e.length;
          return e => e.length === t && !e.startsWith(".");
        },
        pee = ([e]) => {
          const t = e.length;
          return e => e.length === t && "." !== e && ".." !== e;
        },
        hee = "object" == typeof process && process ? "object" == typeof process.env && process.env && process.env.__MINIMATCH_TESTING_PLATFORM__ || process.platform : "posix";
      W9.sep = "win32" === hee ? {
        sep: "\\"
      }.sep : {
        sep: "/"
      }.sep;
      const mee = Symbol("globstar **");
      W9.GLOBSTAR = mee;
      W9.filter = (e, t = {}) => r => W9(r, e, t);
      const fee = (e, t = {}) => Object.assign({}, e, t);
      W9.defaults = e => {
        if (!e || "object" != typeof e || !Object.keys(e).length) return W9;
        const t = W9;
        return Object.assign((r, n, o = {}) => t(r, n, fee(e, o)), {
          Minimatch: class extends t.Minimatch {
            constructor(t, r = {}) {
              super(t, fee(e, r));
            }
            static defaults(r) {
              return t.defaults(fee(e, r)).Minimatch;
            }
          },
          AST: class extends t.AST {
            constructor(t, r, n = {}) {
              super(t, r, fee(e, n));
            }
            static fromGlob(r, n = {}) {
              return t.AST.fromGlob(r, fee(e, n));
            }
          },
          unescape: (r, n = {}) => t.unescape(r, fee(e, n)),
          escape: (r, n = {}) => t.escape(r, fee(e, n)),
          filter: (r, n = {}) => t.filter(r, fee(e, n)),
          defaults: r => t.defaults(fee(e, r)),
          makeRe: (r, n = {}) => t.makeRe(r, fee(e, n)),
          braceExpand: (r, n = {}) => t.braceExpand(r, fee(e, n)),
          match: (r, n, o = {}) => t.match(r, n, fee(e, o)),
          sep: t.sep,
          GLOBSTAR: mee
        });
      };
      const gee = (e, t = {}) => (x9(e), t.nobrace || !/\{(?:(?!\{).)*\}/.test(e) ? [e] : f9(e, {
        max: t.braceExpandMax
      }));
      W9.braceExpand = gee;
      W9.makeRe = (e, t = {}) => new vee(e, t).makeRe();
      W9.match = (e, t, r = {}) => {
        const n = new vee(t, r);
        return e = e.filter(e => n.match(e)), n.options.nonull && !e.length && e.push(t), e;
      };
      const yee = /[?*]|[+@!]\(.*?\)|\[|\]/;
      class vee {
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
          x9(e), t = t || {}, this.options = t, this.maxGlobstarRecursion = t.maxGlobstarRecursion ?? 200, this.pattern = e, this.platform = t.platform || hee, this.isWindows = "win32" === this.platform;
          this.windowsPathsNoEscape = !!t.windowsPathsNoEscape || !1 === t.allowWindowsEscape, this.windowsPathsNoEscape && (this.pattern = this.pattern.replace(/\\/g, "/")), this.preserveMultipleSlashes = !!t.preserveMultipleSlashes, this.regexp = null, this.negate = !1, this.nonegate = !!t.nonegate, this.comment = !1, this.empty = !1, this.partial = !!t.partial, this.nocase = !!this.options.nocase, this.windowsNoMagicRoot = void 0 !== t.windowsNoMagicRoot ? t.windowsNoMagicRoot : !(!this.isWindows || !this.nocase), this.globSet = [], this.globParts = [], this.set = [], this.make();
        }
        hasMagic() {
          if (this.options.magicalBraces && this.set.length > 1) return !0;
          for (const e of this.set) for (const t of e) if ("string" != typeof t) return !0;
          return !1;
        }
        debug(...e) {}
        make() {
          const e = this.pattern,
            t = this.options;
          if (!t.nocomment && "#" === e.charAt(0)) return void (this.comment = !0);
          if (!e) return void (this.empty = !0);
          this.parseNegate(), this.globSet = [...new Set(this.braceExpand())], t.debug && (this.debug = (...e) => console.error(...e)), this.debug(this.pattern, this.globSet);
          const r = this.globSet.map(e => this.slashSplit(e));
          this.globParts = this.preprocess(r), this.debug(this.pattern, this.globParts);
          let n = this.globParts.map((e, t, r) => {
            if (this.isWindows && this.windowsNoMagicRoot) {
              const t = !("" !== e[0] || "" !== e[1] || "?" !== e[2] && yee.test(e[2]) || yee.test(e[3])),
                r = /^[a-z]:/i.test(e[0]);
              if (t) return [...e.slice(0, 4), ...e.slice(4).map(e => this.parse(e))];
              if (r) return [e[0], ...e.slice(1).map(e => this.parse(e))];
            }
            return e.map(e => this.parse(e));
          });
          if (this.debug(this.pattern, n), this.set = n.filter(e => -1 === e.indexOf(!1)), this.isWindows) for (let e = 0; e < this.set.length; e++) {
            const t = this.set[e];
            "" === t[0] && "" === t[1] && "?" === this.globParts[e][2] && "string" == typeof t[3] && /^[a-z]:$/i.test(t[3]) && (t[2] = "?");
          }
          this.debug(this.pattern, this.set);
        }
        preprocess(e) {
          if (this.options.noglobstar) for (const t of e) for (let e = 0; e < t.length; e++) "**" === t[e] && (t[e] = "*");
          const {
            optimizationLevel: t = 1
          } = this.options;
          return t >= 2 ? (e = this.firstPhasePreProcess(e), e = this.secondPhasePreProcess(e)) : e = t >= 1 ? this.levelOneOptimize(e) : this.adjascentGlobstarOptimize(e), e;
        }
        adjascentGlobstarOptimize(e) {
          return e.map(e => {
            let t = -1;
            for (; -1 !== (t = e.indexOf("**", t + 1));) {
              let r = t;
              for (; "**" === e[r + 1];) r++;
              r !== t && e.splice(t, r - t);
            }
            return e;
          });
        }
        levelOneOptimize(e) {
          return e.map(e => (e = e.reduce((e, t) => {
            const r = e[e.length - 1];
            return "**" === t && "**" === r ? e : ".." === t && r && ".." !== r && "." !== r && "**" !== r ? (e.pop(), e) : (e.push(t), e);
          }, []), 0 === e.length ? [""] : e));
        }
        levelTwoFileOptimize(e) {
          Array.isArray(e) || (e = this.slashSplit(e));
          let t = !1;
          do {
            if (t = !1, !this.preserveMultipleSlashes) {
              for (let r = 1; r < e.length - 1; r++) {
                const n = e[r];
                1 === r && "" === n && "" === e[0] || "." !== n && "" !== n || (t = !0, e.splice(r, 1), r--);
              }
              "." !== e[0] || 2 !== e.length || "." !== e[1] && "" !== e[1] || (t = !0, e.pop());
            }
            let r = 0;
            for (; -1 !== (r = e.indexOf("..", r + 1));) {
              const n = e[r - 1];
              !n || "." === n || ".." === n || "**" === n || this.isWindows && /^[a-z]:$/i.test(n) || (t = !0, e.splice(r - 1, 2), r -= 2);
            }
          } while (t);
          return 0 === e.length ? [""] : e;
        }
        firstPhasePreProcess(e) {
          let t = !1;
          do {
            t = !1;
            for (let r of e) {
              let n = -1;
              for (; -1 !== (n = r.indexOf("**", n + 1));) {
                let o = n;
                for (; "**" === r[o + 1];) o++;
                o > n && r.splice(n + 1, o - n);
                let s = r[n + 1];
                const i = r[n + 2],
                  a = r[n + 3];
                if (".." !== s) continue;
                if (!i || "." === i || ".." === i || !a || "." === a || ".." === a) continue;
                t = !0, r.splice(n, 1);
                const l = r.slice(0);
                l[n] = "**", e.push(l), n--;
              }
              if (!this.preserveMultipleSlashes) {
                for (let e = 1; e < r.length - 1; e++) {
                  const n = r[e];
                  1 === e && "" === n && "" === r[0] || "." !== n && "" !== n || (t = !0, r.splice(e, 1), e--);
                }
                "." !== r[0] || 2 !== r.length || "." !== r[1] && "" !== r[1] || (t = !0, r.pop());
              }
              let o = 0;
              for (; -1 !== (o = r.indexOf("..", o + 1));) {
                const e = r[o - 1];
                if (e && "." !== e && ".." !== e && "**" !== e) {
                  t = !0;
                  const e = 1 === o && "**" === r[o + 1] ? ["."] : [];
                  r.splice(o - 1, 2, ...e), 0 === r.length && r.push(""), o -= 2;
                }
              }
            }
          } while (t);
          return e;
        }
        secondPhasePreProcess(e) {
          for (let t = 0; t < e.length - 1; t++) for (let r = t + 1; r < e.length; r++) {
            const n = this.partsMatch(e[t], e[r], !this.preserveMultipleSlashes);
            if (n) {
              e[t] = [], e[r] = n;
              break;
            }
          }
          return e.filter(e => e.length);
        }
        partsMatch(e, t, r = !1) {
          let n = 0,
            o = 0,
            s = [],
            i = "";
          for (; n < e.length && o < t.length;) if (e[n] === t[o]) s.push("b" === i ? t[o] : e[n]), n++, o++;else if (r && "**" === e[n] && t[o] === e[n + 1]) s.push(e[n]), n++;else if (r && "**" === t[o] && e[n] === t[o + 1]) s.push(t[o]), o++;else if ("*" !== e[n] || !t[o] || !this.options.dot && t[o].startsWith(".") || "**" === t[o]) {
            if ("*" !== t[o] || !e[n] || !this.options.dot && e[n].startsWith(".") || "**" === e[n]) return !1;
            if ("a" === i) return !1;
            i = "b", s.push(t[o]), n++, o++;
          } else {
            if ("b" === i) return !1;
            i = "a", s.push(e[n]), n++, o++;
          }
          return e.length === t.length && s;
        }
        parseNegate() {
          if (this.nonegate) return;
          const e = this.pattern;
          let t = !1,
            r = 0;
          for (let n = 0; n < e.length && "!" === e.charAt(n); n++) t = !t, r++;
          r && (this.pattern = e.slice(r)), this.negate = t;
        }
        matchOne(e, t, r = !1) {
          let n = 0,
            o = 0;
          if (this.isWindows) {
            const r = "string" == typeof e[0] && /^[a-z]:$/i.test(e[0]),
              s = !r && "" === e[0] && "" === e[1] && "?" === e[2] && /^[a-z]:$/i.test(e[3]),
              i = "string" == typeof t[0] && /^[a-z]:$/i.test(t[0]),
              a = s ? 3 : r ? 0 : void 0,
              l = !i && "" === t[0] && "" === t[1] && "?" === t[2] && "string" == typeof t[3] && /^[a-z]:$/i.test(t[3]) ? 3 : i ? 0 : void 0;
            if ("number" == typeof a && "number" == typeof l) {
              const [r, s] = [e[a], t[l]];
              r.toLowerCase() === s.toLowerCase() && (t[l] = r, o = l, n = a);
            }
          }
          const {
            optimizationLevel: s = 1
          } = this.options;
          return s >= 2 && (e = this.levelTwoFileOptimize(e)), t.includes(mee) ? this.#A(e, t, r, n, o) : this.#P(e, t, r, n, o);
        }
        #A(e, t, r, n, o) {
          const s = t.indexOf(mee, o),
            i = t.lastIndexOf(mee),
            [a, l, c] = r ? [t.slice(o, s), t.slice(s + 1), []] : [t.slice(o, s), t.slice(s + 1, i), t.slice(i + 1)];
          if (a.length) {
            const t = e.slice(n, n + a.length);
            if (!this.#P(t, a, r, 0, 0)) return !1;
            n += a.length, o += a.length;
          }
          let u = 0;
          if (c.length) {
            if (c.length + n > e.length) return !1;
            let t = e.length - c.length;
            if (this.#P(e, c, r, t, 0)) u = c.length;else {
              if ("" !== e[e.length - 1] || n + c.length === e.length) return !1;
              if (t--, !this.#P(e, c, r, t, 0)) return !1;
              u = c.length + 1;
            }
          }
          if (!l.length) {
            let t = !!u;
            for (let r = n; r < e.length - u; r++) {
              const n = String(e[r]);
              if (t = !0, "." === n || ".." === n || !this.options.dot && n.startsWith(".")) return !1;
            }
            return r || t;
          }
          const d = [[[], 0]];
          let p = d[0],
            h = 0;
          const m = [0];
          for (const e of l) e === mee ? (m.push(h), p = [[], 0], d.push(p)) : (p[0].push(e), h++);
          let f = d.length - 1;
          const g = e.length - u;
          for (const e of d) e[1] = g - (m[f--] + e[0].length);
          return !!this.#M(e, d, n, 0, r, 0, !!u);
        }
        #M(e, t, r, n, o, s, i) {
          const a = t[n];
          if (!a) {
            for (let t = r; t < e.length; t++) {
              i = !0;
              const r = e[t];
              if ("." === r || ".." === r || !this.options.dot && r.startsWith(".")) return !1;
            }
            return i;
          }
          const [l, c] = a;
          for (; r <= c;) {
            if (this.#P(e.slice(0, r + l.length), l, o, r, 0) && s < this.maxGlobstarRecursion) {
              const a = this.#M(e, t, r + l.length, n + 1, o, s + 1, i);
              if (!1 !== a) return a;
            }
            const a = e[r];
            if ("." === a || ".." === a || !this.options.dot && a.startsWith(".")) return !1;
            r++;
          }
          return o || null;
        }
        #P(e, t, r, n, o) {
          let s, i, a, l;
          for (s = n, i = o, l = e.length, a = t.length; s < l && i < a; s++, i++) {
            this.debug("matchOne loop");
            let r,
              n = t[i],
              o = e[s];
            if (this.debug(t, n, o), !1 === n || n === mee) return !1;
            if ("string" == typeof n ? (r = o === n, this.debug("string match", n, o, r)) : (r = n.test(o), this.debug("pattern match", n, o, r)), !r) return !1;
          }
          if (s === l && i === a) return !0;
          if (s === l) return r;
          if (i === a) return s === l - 1 && "" === e[s];
          throw new Error("wtf?");
        }
        braceExpand() {
          return gee(this.pattern, this.options);
        }
        parse(e) {
          x9(e);
          const t = this.options;
          if ("**" === e) return mee;
          if ("" === e) return "";
          let r,
            n = null;
          (r = e.match(nee)) ? n = t.dot ? see : oee : (r = e.match(G9)) ? n = (t.nocase ? t.dot ? Z9 : K9 : t.dot ? V9 : Y9)(r[1]) : (r = e.match(iee)) ? n = (t.nocase ? t.dot ? lee : aee : t.dot ? cee : uee)(r) : (r = e.match(X9)) ? n = t.dot ? eee : Q9 : (r = e.match(tee)) && (n = ree);
          const o = H9.fromGlob(e, this.options).toMMPattern();
          return n && "object" == typeof o && Reflect.defineProperty(o, "test", {
            value: n
          }), o;
        }
        makeRe() {
          if (this.regexp || !1 === this.regexp) return this.regexp;
          const e = this.set;
          if (!e.length) return this.regexp = !1, this.regexp;
          const t = this.options,
            r = t.noglobstar ? "[^/]*?" : t.dot ? "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?" : "(?:(?!(?:\\/|^)\\.).)*?",
            n = new Set(t.nocase ? ["i"] : []);
          let o = e.map(e => {
            const t = e.map(e => {
              if (e instanceof RegExp) for (const t of e.flags.split("")) n.add(t);
              return "string" == typeof e ? e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&") : e === mee ? mee : e._src;
            });
            t.forEach((e, n) => {
              const o = t[n + 1],
                s = t[n - 1];
              e === mee && s !== mee && (void 0 === s ? void 0 !== o && o !== mee ? t[n + 1] = "(?:\\/|" + r + "\\/)?" + o : t[n] = r : void 0 === o ? t[n - 1] = s + "(?:\\/|\\/" + r + ")?" : o !== mee && (t[n - 1] = s + "(?:\\/|\\/" + r + "\\/)" + o, t[n + 1] = mee));
            });
            const o = t.filter(e => e !== mee);
            if (this.partial && o.length >= 1) {
              const e = [];
              for (let t = 1; t <= o.length; t++) e.push(o.slice(0, t).join("/"));
              return "(?:" + e.join("|") + ")";
            }
            return o.join("/");
          }).join("|");
          const [s, i] = e.length > 1 ? ["(?:", ")"] : ["", ""];
          o = "^" + s + o + i + "$", this.partial && (o = "^(?:\\/|" + s + o.slice(1, -1) + i + ")$"), this.negate && (o = "^(?!" + o + ").+$");
          try {
            this.regexp = new RegExp(o, [...n].join(""));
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
          if (this.empty) return "" === e;
          if ("/" === e && t) return !0;
          const r = this.options;
          this.isWindows && (e = e.split("\\").join("/"));
          const n = this.slashSplit(e);
          this.debug(this.pattern, "split", n);
          const o = this.set;
          this.debug(this.pattern, "set", o);
          let s = n[n.length - 1];
          if (!s) for (let e = n.length - 2; !s && e >= 0; e--) s = n[e];
          for (const e of o) {
            let o = n;
            r.matchBase && 1 === e.length && (o = [s]);
            if (this.matchOne(o, e, t)) return !!r.flipNegate || !this.negate;
          }
          return !r.flipNegate && this.negate;
        }
        static defaults(e) {
          return W9.defaults(e).Minimatch;
        }
      }
      W9.AST = H9, W9.Minimatch = vee, W9.escape = (e, {
        windowsPathsNoEscape: t = !1,
        magicalBraces: r = !1
      } = {}) => r ? t ? e.replace(/[?*()[\]{}]/g, "[$&]") : e.replace(/[?*()[\]\\{}]/g, "\\$&") : t ? e.replace(/[?*()[\]]/g, "[$&]") : e.replace(/[?*()[\]\\]/g, "\\$&"), W9.unescape = I9;
      const wee = {
          log: () => {},
          increment: () => {},
          distribution: () => {},
          captureException: () => {}
        },
        bee = ys.Ik({
          command: ys.Yj().optional(),
          args: ys.YO(ys.Yj()).optional(),
          env: ys.g1(ys.Yj(), ys.Yj()).optional(),
          url: ys.Yj().optional(),
          headers: ys.g1(ys.Yj(), ys.Yj()).optional(),
          cwd: ys.Yj().optional(),
          envFile: ys.Yj().optional(),
          auth: ys.Ik({
            CLIENT_ID: ys.Yj(),
            CLIENT_SECRET: ys.Yj().optional(),
            scopes: ys.YO(ys.Yj()).optional()
          }).optional(),
          enabledTools: ys.YO(ys.Yj()).optional(),
          placement: ys.k5(["server", "client"]).optional(),
          tls: ys.Ik({
            caBundle: ys.Yj().trim().min(1).max(131072)
          }).optional()
        }),
        _ee = ys.Ik({
          mcpServers: ys.g1(ys.Yj(), bee).optional()
        }),
        See = ys.k5(["canvas"]),
        xee = ys.YO(See).transform(e => [...new Set(e)].sort());
      Error;
      new Set(["CREDENTIAL", "CREDENTIALS", "KEY", "PASSPHRASE", "PASSWORD", "SECRET", "TOKEN"]);
      new Set(["CURSOR_PLUGIN_ROOT", "CLAUDE_PLUGIN_ROOT"]), new Set(["api", "aws", "db", "dd", "gcp", "http", "https", "id", "mcp", "ssl", "tls", "uri", "url"]);
      var kee = r(97712),
        Tee = r(82590);
      new Set(["https://agent-plugins.org/schemas/1.0.0/plugin.schema.json", "https://agent-plugins.org/schemas/1.0.0/mcp.schema.json"]);