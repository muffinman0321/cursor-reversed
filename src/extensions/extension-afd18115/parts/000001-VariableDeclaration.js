var lm = Object.create;
var yn = Object.defineProperty;
var dm = Object.getOwnPropertyDescriptor;
var pm = Object.getOwnPropertyNames;
var um = Object.getPrototypeOf,
  fm = Object.prototype.hasOwnProperty;
var x = (i, t) => () => (i && (t = i(i = 0)), t);
var O = (i, t) => () => (t || i((t = {
    exports: {}
  }).exports, t), t.exports),
  ee = (i, t) => {
    for (var e in t) yn(i, e, {
      get: t[e],
      enumerable: !0
    });
  },
  Yc = (i, t, e, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let n of pm(t)) !fm.call(i, n) && n !== e && yn(i, n, {
      get: () => t[n],
      enumerable: !(r = dm(t, n)) || r.enumerable
    });
    return i;
  };
var v = (i, t, e) => (e = i != null ? lm(um(i)) : {}, Yc(t || !i || !i.__esModule ? yn(e, "default", {
    value: i,
    enumerable: !0
  }) : e, i)),
  gm = i => Yc(yn({}, "__esModule", {
    value: !0
  }), i);
function Is(i) {
  let t = [];
  for (let e of i) try {
    e.dispose();
  } catch (r) {
    t.push(r);
  }
  if (t.length === 1) throw t[0];
  if (t.length > 1) throw new AggregateError(t, "Encountered errors while disposing of store");
}
var A,
  Sr,
  le = x(() => {
    "use strict";

    A = class {
      constructor() {
        this._isDisposed = !1;
        this._disposables = [];
      }
      dispose() {
        this._isDisposed || (this._isDisposed = !0, Is(this._disposables));
      }
      _register(t) {
        return this._isDisposed ? t.dispose() : this._disposables.push(t), t;
      }
      get isDisposed() {
        return this._isDisposed;
      }
    }, Sr = class extends A {
      add(t) {
        return this._register(t), t;
      }
    };
  });
function y(i, t, e) {
  let r = st.workspace.getConfiguration(Ke, e.scope),
    n = r.inspect(i);
  return Es(n) ? r.get(i, t) : st.workspace.getConfiguration(e.fallbackSection, e.scope).get(e.fallbackSubSectionNameOverride ?? i, t);
}
function Es(i) {
  return i ? typeof i.globalValue < "u" || typeof i.workspaceValue < "u" || typeof i.workspaceFolderValue < "u" || typeof i.globalLanguageValue < "u" || typeof i.workspaceLanguageValue < "u" || typeof i.workspaceFolderLanguageValue < "u" || (i.languageIds?.length ?? 0) > 0 : !1;
}
function bn(i, t) {
  let e = st.workspace.getConfiguration(Ke, t.scope);
  if (Es(e.inspect(i))) return !0;
  let r = st.workspace.getConfiguration(t.fallbackSection, t.scope);
  return Es(r.inspect(i));
}
var st,
  Ke,
  br,
  gt,
  ve = x(() => {
    "use strict";

    st = v(require("vscode"));
    le();
    Ke = "js/ts";
    br = class extends A {
      constructor(e, r, n) {
        super();
        this.subSectionName = e;
        this.defaultValue = r;
        this.options = n;
        this._onDidChange = this._register(new st.EventEmitter());
        this._value = this.read(), this._register(st.workspace.onDidChangeConfiguration(o => {
          if (o.affectsConfiguration(`${Ke}.${e}`, n.scope ?? void 0) || o.affectsConfiguration(`${n.fallbackSection}.${n.fallbackSubSectionNameOverride ?? e}`, n.scope ?? void 0)) {
            let s = this.read();
            s !== this._value && (this._value = s, this._onDidChange.fire(s));
          }
        }));
      }
      get onDidChange() {
        return this._onDidChange.event;
      }
      read() {
        return y(this.subSectionName, this.defaultValue, this.options);
      }
      getValue() {
        return this._value;
      }
    }, gt = class extends A {
      constructor(e, r, n) {
        super();
        this.subSectionName = e;
        this.defaultValue = r;
        this.options = n;
        this._cache = new Map();
        this._onDidChange = this._register(new st.EventEmitter());
        this.onDidChange = this._onDidChange.event;
        let o = n?.fallbackSubSectionNameOverride ?? e;
        this._register(st.workspace.onDidChangeConfiguration(s => {
          (s.affectsConfiguration(`${Ke}.${e}`) || s.affectsConfiguration(`javascript.${o}`) || s.affectsConfiguration(`typescript.${o}`)) && (this._cache.clear(), this._onDidChange.fire());
        })), this._register(st.workspace.onDidChangeWorkspaceFolders(() => {
          this._cache.clear(), this._onDidChange.fire();
        }));
      }
      getValue(e) {
        let r = this.keyFor(e),
          n = this._cache.get(r);
        if (n !== void 0) return n;
        let o = this.fallbackSectionFor(e.languageId),
          s = y(this.subSectionName, this.defaultValue, {
            scope: {
              uri: e.uri,
              languageId: e.languageId
            },
            fallbackSection: o,
            fallbackSubSectionNameOverride: this.options?.fallbackSubSectionNameOverride
          });
        return this._cache.set(r, s), s;
      }
      fallbackSectionFor(e) {
        switch (e) {
          case "javascript":
          case "javascriptreact":
            return "javascript";
          default:
            return "typescript";
        }
      }
      keyFor(e) {
        let r = st.workspace.getWorkspaceFolder(e.uri);
        return r ? r.uri.toString() : "";
      }
    };
  });
var Ii = O((bC, tl) => {
  var vm = "2.0.0",
    ym = Number.MAX_SAFE_INTEGER || 9007199254740991,
    Sm = 16,
    bm = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
  tl.exports = {
    MAX_LENGTH: 256,
    MAX_SAFE_COMPONENT_LENGTH: Sm,
    MAX_SAFE_INTEGER: ym,
    RELEASE_TYPES: bm,
    SEMVER_SPEC_VERSION: vm,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  };
});
var Ei = O((CC, rl) => {
  var Cm = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...i) => console.error("SEMVER", ...i) : () => {};
  rl.exports = Cm;
});
var Hr = O((qt, il) => {
  var {
      MAX_SAFE_COMPONENT_LENGTH: _s
    } = Ii(),
    Tm = Ei();
  qt = il.exports = {};
  var Pm = qt.re = [],
    xm = qt.safeRe = [],
    F = qt.src = [],
    L = qt.t = {},
    wm = 0,
    B = (i, t, e) => {
      let r = t.split("\\s*").join("\\s{0,1}").split("\\s+").join("\\s"),
        n = wm++;
      Tm(i, n, t), L[i] = n, F[n] = t, Pm[n] = new RegExp(t, e ? "g" : void 0), xm[n] = new RegExp(r, e ? "g" : void 0);
    };
  B("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  B("NUMERICIDENTIFIERLOOSE", "[0-9]+");
  B("NONNUMERICIDENTIFIER", "\\d*[a-zA-Z-][a-zA-Z0-9-]*");
  B("MAINVERSION", `(${F[L.NUMERICIDENTIFIER]})\\.(${F[L.NUMERICIDENTIFIER]})\\.(${F[L.NUMERICIDENTIFIER]})`);
  B("MAINVERSIONLOOSE", `(${F[L.NUMERICIDENTIFIERLOOSE]})\\.(${F[L.NUMERICIDENTIFIERLOOSE]})\\.(${F[L.NUMERICIDENTIFIERLOOSE]})`);
  B("PRERELEASEIDENTIFIER", `(?:${F[L.NUMERICIDENTIFIER]}|${F[L.NONNUMERICIDENTIFIER]})`);
  B("PRERELEASEIDENTIFIERLOOSE", `(?:${F[L.NUMERICIDENTIFIERLOOSE]}|${F[L.NONNUMERICIDENTIFIER]})`);
  B("PRERELEASE", `(?:-(${F[L.PRERELEASEIDENTIFIER]}(?:\\.${F[L.PRERELEASEIDENTIFIER]})*))`);
  B("PRERELEASELOOSE", `(?:-?(${F[L.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${F[L.PRERELEASEIDENTIFIERLOOSE]})*))`);
  B("BUILDIDENTIFIER", "[0-9A-Za-z-]+");
  B("BUILD", `(?:\\+(${F[L.BUILDIDENTIFIER]}(?:\\.${F[L.BUILDIDENTIFIER]})*))`);
  B("FULLPLAIN", `v?${F[L.MAINVERSION]}${F[L.PRERELEASE]}?${F[L.BUILD]}?`);
  B("FULL", `^${F[L.FULLPLAIN]}$`);
  B("LOOSEPLAIN", `[v=\\s]*${F[L.MAINVERSIONLOOSE]}${F[L.PRERELEASELOOSE]}?${F[L.BUILD]}?`);
  B("LOOSE", `^${F[L.LOOSEPLAIN]}$`);
  B("GTLT", "((?:<|>)?=?)");
  B("XRANGEIDENTIFIERLOOSE", `${F[L.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  B("XRANGEIDENTIFIER", `${F[L.NUMERICIDENTIFIER]}|x|X|\\*`);
  B("XRANGEPLAIN", `[v=\\s]*(${F[L.XRANGEIDENTIFIER]})(?:\\.(${F[L.XRANGEIDENTIFIER]})(?:\\.(${F[L.XRANGEIDENTIFIER]})(?:${F[L.PRERELEASE]})?${F[L.BUILD]}?)?)?`);
  B("XRANGEPLAINLOOSE", `[v=\\s]*(${F[L.XRANGEIDENTIFIERLOOSE]})(?:\\.(${F[L.XRANGEIDENTIFIERLOOSE]})(?:\\.(${F[L.XRANGEIDENTIFIERLOOSE]})(?:${F[L.PRERELEASELOOSE]})?${F[L.BUILD]}?)?)?`);
  B("XRANGE", `^${F[L.GTLT]}\\s*${F[L.XRANGEPLAIN]}$`);
  B("XRANGELOOSE", `^${F[L.GTLT]}\\s*${F[L.XRANGEPLAINLOOSE]}$`);
  B("COERCE", `(^|[^\\d])(\\d{1,${_s}})(?:\\.(\\d{1,${_s}}))?(?:\\.(\\d{1,${_s}}))?(?:$|[^\\d])`);
  B("COERCERTL", F[L.COERCE], !0);
  B("LONETILDE", "(?:~>?)");
  B("TILDETRIM", `(\\s*)${F[L.LONETILDE]}\\s+`, !0);
  qt.tildeTrimReplace = "$1~";
  B("TILDE", `^${F[L.LONETILDE]}${F[L.XRANGEPLAIN]}$`);
  B("TILDELOOSE", `^${F[L.LONETILDE]}${F[L.XRANGEPLAINLOOSE]}$`);
  B("LONECARET", "(?:\\^)");
  B("CARETTRIM", `(\\s*)${F[L.LONECARET]}\\s+`, !0);
  qt.caretTrimReplace = "$1^";
  B("CARET", `^${F[L.LONECARET]}${F[L.XRANGEPLAIN]}$`);
  B("CARETLOOSE", `^${F[L.LONECARET]}${F[L.XRANGEPLAINLOOSE]}$`);
  B("COMPARATORLOOSE", `^${F[L.GTLT]}\\s*(${F[L.LOOSEPLAIN]})$|^$`);
  B("COMPARATOR", `^${F[L.GTLT]}\\s*(${F[L.FULLPLAIN]})$|^$`);
  B("COMPARATORTRIM", `(\\s*)${F[L.GTLT]}\\s*(${F[L.LOOSEPLAIN]}|${F[L.XRANGEPLAIN]})`, !0);
  qt.comparatorTrimReplace = "$1$2$3";
  B("HYPHENRANGE", `^\\s*(${F[L.XRANGEPLAIN]})\\s+-\\s+(${F[L.XRANGEPLAIN]})\\s*$`);
  B("HYPHENRANGELOOSE", `^\\s*(${F[L.XRANGEPLAINLOOSE]})\\s+-\\s+(${F[L.XRANGEPLAINLOOSE]})\\s*$`);
  B("STAR", "(<|>)?=?\\s*\\*");
  B("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  B("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});
var Pn = O((TC, nl) => {
  var Rm = Object.freeze({
      loose: !0
    }),
    km = Object.freeze({}),
    Im = i => i ? typeof i != "object" ? Rm : i : km;
  nl.exports = Im;
});
var Fs = O((PC, al) => {
  var ol = /^[0-9]+$/,
    sl = (i, t) => {
      let e = ol.test(i),
        r = ol.test(t);
      return e && r && (i = +i, t = +t), i === t ? 0 : e && !r ? -1 : r && !e ? 1 : i < t ? -1 : 1;
    },
    Em = (i, t) => sl(t, i);
  al.exports = {
    compareIdentifiers: sl,
    rcompareIdentifiers: Em
  };
});
var Ve = O((xC, pl) => {
  var xn = Ei(),
    {
      MAX_LENGTH: cl,
      MAX_SAFE_INTEGER: wn
    } = Ii(),
    {
      safeRe: ll,
      t: dl
    } = Hr(),
    Dm = Pn(),
    {
      compareIdentifiers: zr
    } = Fs(),
    Ls = class i {
      constructor(t, e) {
        if (e = Dm(e), t instanceof i) {
          if (t.loose === !!e.loose && t.includePrerelease === !!e.includePrerelease) return t;
          t = t.version;
        } else if (typeof t != "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof t}".`);
        if (t.length > cl) throw new TypeError(`version is longer than ${cl} characters`);
        xn("SemVer", t, e), this.options = e, this.loose = !!e.loose, this.includePrerelease = !!e.includePrerelease;
        let r = t.trim().match(e.loose ? ll[dl.LOOSE] : ll[dl.FULL]);
        if (!r) throw new TypeError(`Invalid Version: ${t}`);
        if (this.raw = t, this.major = +r[1], this.minor = +r[2], this.patch = +r[3], this.major > wn || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > wn || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > wn || this.patch < 0) throw new TypeError("Invalid patch version");
        r[4] ? this.prerelease = r[4].split(".").map(n => {
          if (/^[0-9]+$/.test(n)) {
            let o = +n;
            if (o >= 0 && o < wn) return o;
          }
          return n;
        }) : this.prerelease = [], this.build = r[5] ? r[5].split(".") : [], this.format();
      }
      format() {
        return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
      }
      toString() {
        return this.version;
      }
      compare(t) {
        if (xn("SemVer.compare", this.version, this.options, t), !(t instanceof i)) {
          if (typeof t == "string" && t === this.version) return 0;
          t = new i(t, this.options);
        }
        return t.version === this.version ? 0 : this.compareMain(t) || this.comparePre(t);
      }
      compareMain(t) {
        return t instanceof i || (t = new i(t, this.options)), zr(this.major, t.major) || zr(this.minor, t.minor) || zr(this.patch, t.patch);
      }
      comparePre(t) {
        if (t instanceof i || (t = new i(t, this.options)), this.prerelease.length && !t.prerelease.length) return -1;
        if (!this.prerelease.length && t.prerelease.length) return 1;
        if (!this.prerelease.length && !t.prerelease.length) return 0;
        let e = 0;
        do {
          let r = this.prerelease[e],
            n = t.prerelease[e];
          if (xn("prerelease compare", e, r, n), r === void 0 && n === void 0) return 0;
          if (n === void 0) return 1;
          if (r === void 0) return -1;
          if (r === n) continue;
          return zr(r, n);
        } while (++e);
      }
      compareBuild(t) {
        t instanceof i || (t = new i(t, this.options));
        let e = 0;
        do {
          let r = this.build[e],
            n = t.build[e];
          if (xn("prerelease compare", e, r, n), r === void 0 && n === void 0) return 0;
          if (n === void 0) return 1;
          if (r === void 0) return -1;
          if (r === n) continue;
          return zr(r, n);
        } while (++e);
      }
      inc(t, e, r) {
        switch (t) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", e, r);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", e, r);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", e, r), this.inc("pre", e, r);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", e, r), this.inc("pre", e, r);
            break;
          case "major":
            (this.minor !== 0 || this.patch !== 0 || this.prerelease.length === 0) && this.major++, this.minor = 0, this.patch = 0, this.prerelease = [];
            break;
          case "minor":
            (this.patch !== 0 || this.prerelease.length === 0) && this.minor++, this.patch = 0, this.prerelease = [];
            break;
          case "patch":
            this.prerelease.length === 0 && this.patch++, this.prerelease = [];
            break;
          case "pre":
            {
              let n = Number(r) ? 1 : 0;
              if (!e && r === !1) throw new Error("invalid increment argument: identifier is empty");
              if (this.prerelease.length === 0) this.prerelease = [n];else {
                let o = this.prerelease.length;
                for (; --o >= 0;) typeof this.prerelease[o] == "number" && (this.prerelease[o]++, o = -2);
                if (o === -1) {
                  if (e === this.prerelease.join(".") && r === !1) throw new Error("invalid increment argument: identifier already exists");
                  this.prerelease.push(n);
                }
              }
              if (e) {
                let o = [e, n];
                r === !1 && (o = [e]), zr(this.prerelease[0], e) === 0 ? isNaN(this.prerelease[1]) && (this.prerelease = o) : this.prerelease = o;
              }
              break;
            }
          default:
            throw new Error(`invalid increment argument: ${t}`);
        }
        return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
      }
    };
  pl.exports = Ls;
});
var Tr = O((wC, fl) => {
  var ul = Ve(),
    Am = (i, t, e = !1) => {
      if (i instanceof ul) return i;
      try {
        return new ul(i, t);
      } catch (r) {
        if (!e) return null;
        throw r;
      }
    };
  fl.exports = Am;
});
var ml = O((RC, gl) => {
  var _m = Tr(),
    Fm = (i, t) => {
      let e = _m(i, t);
      return e ? e.version : null;
    };
  gl.exports = Fm;
});
var vl = O((kC, hl) => {
  var Lm = Tr(),
    Mm = (i, t) => {
      let e = Lm(i.trim().replace(/^[=v]+/, ""), t);
      return e ? e.version : null;
    };
  hl.exports = Mm;
});
var bl = O((IC, Sl) => {
  var yl = Ve(),
    Om = (i, t, e, r, n) => {
      typeof e == "string" && (n = r, r = e, e = void 0);
      try {
        return new yl(i instanceof yl ? i.version : i, e).inc(t, r, n).version;
      } catch {
        return null;
      }
    };
  Sl.exports = Om;
});
var Pl = O((EC, Tl) => {
  var Cl = Tr(),
    Nm = (i, t) => {
      let e = Cl(i, null, !0),
        r = Cl(t, null, !0),
        n = e.compare(r);
      if (n === 0) return null;
      let o = n > 0,
        s = o ? e : r,
        a = o ? r : e,
        c = !!s.prerelease.length;
      if (!!a.prerelease.length && !c) return !a.patch && !a.minor ? "major" : s.patch ? "patch" : s.minor ? "minor" : "major";
      let d = c ? "pre" : "";
      return e.major !== r.major ? d + "major" : e.minor !== r.minor ? d + "minor" : e.patch !== r.patch ? d + "patch" : "prerelease";
    };
  Tl.exports = Nm;
});
var wl = O((DC, xl) => {
  var qm = Ve(),
    Vm = (i, t) => new qm(i, t).major;
  xl.exports = Vm;
});
var kl = O((AC, Rl) => {
  var jm = Ve(),
    Um = (i, t) => new jm(i, t).minor;
  Rl.exports = Um;
});
var El = O((_C, Il) => {
  var Wm = Ve(),
    Km = (i, t) => new Wm(i, t).patch;
  Il.exports = Km;
});
var Al = O((FC, Dl) => {
  var $m = Tr(),
    Bm = (i, t) => {
      let e = $m(i, t);
      return e && e.prerelease.length ? e.prerelease : null;
    };
  Dl.exports = Bm;
});
var at = O((LC, Fl) => {
  var _l = Ve(),
    Hm = (i, t, e) => new _l(i, e).compare(new _l(t, e));
  Fl.exports = Hm;
});
var Ml = O((MC, Ll) => {
  var zm = at(),
    Gm = (i, t, e) => zm(t, i, e);
  Ll.exports = Gm;
});
var Nl = O((OC, Ol) => {
  var Jm = at(),
    Xm = (i, t) => Jm(i, t, !0);
  Ol.exports = Xm;
});
var Rn = O((NC, Vl) => {
  var ql = Ve(),
    Qm = (i, t, e) => {
      let r = new ql(i, e),
        n = new ql(t, e);
      return r.compare(n) || r.compareBuild(n);
    };
  Vl.exports = Qm;
});
var Ul = O((qC, jl) => {
  var Ym = Rn(),
    Zm = (i, t) => i.sort((e, r) => Ym(e, r, t));
  jl.exports = Zm;
});
var Kl = O((VC, Wl) => {
  var eh = Rn(),
    th = (i, t) => i.sort((e, r) => eh(r, e, t));
  Wl.exports = th;
});
var Di = O((jC, $l) => {
  var rh = at(),
    ih = (i, t, e) => rh(i, t, e) > 0;
  $l.exports = ih;
});
var kn = O((UC, Bl) => {
  var nh = at(),
    oh = (i, t, e) => nh(i, t, e) < 0;
  Bl.exports = oh;
});
var Ms = O((WC, Hl) => {
  var sh = at(),
    ah = (i, t, e) => sh(i, t, e) === 0;
  Hl.exports = ah;
});
var Os = O((KC, zl) => {
  var ch = at(),
    lh = (i, t, e) => ch(i, t, e) !== 0;
  zl.exports = lh;
});
var In = O(($C, Gl) => {
  var dh = at(),
    ph = (i, t, e) => dh(i, t, e) >= 0;
  Gl.exports = ph;
});
var En = O((BC, Jl) => {
  var uh = at(),
    fh = (i, t, e) => uh(i, t, e) <= 0;
  Jl.exports = fh;
});
var Ns = O((HC, Xl) => {
  var gh = Ms(),
    mh = Os(),
    hh = Di(),
    vh = In(),
    yh = kn(),
    Sh = En(),
    bh = (i, t, e, r) => {
      switch (t) {
        case "===":
          return typeof i == "object" && (i = i.version), typeof e == "object" && (e = e.version), i === e;
        case "!==":
          return typeof i == "object" && (i = i.version), typeof e == "object" && (e = e.version), i !== e;
        case "":
        case "=":
        case "==":
          return gh(i, e, r);
        case "!=":
          return mh(i, e, r);
        case ">":
          return hh(i, e, r);
        case ">=":
          return vh(i, e, r);
        case "<":
          return yh(i, e, r);
        case "<=":
          return Sh(i, e, r);
        default:
          throw new TypeError(`Invalid operator: ${t}`);
      }
    };
  Xl.exports = bh;
});
var Yl = O((zC, Ql) => {
  var Ch = Ve(),
    Th = Tr(),
    {
      safeRe: Dn,
      t: An
    } = Hr(),
    Ph = (i, t) => {
      if (i instanceof Ch) return i;
      if (typeof i == "number" && (i = String(i)), typeof i != "string") return null;
      t = t || {};
      let e = null;
      if (!t.rtl) e = i.match(Dn[An.COERCE]);else {
        let r;
        for (; (r = Dn[An.COERCERTL].exec(i)) && (!e || e.index + e[0].length !== i.length);) (!e || r.index + r[0].length !== e.index + e[0].length) && (e = r), Dn[An.COERCERTL].lastIndex = r.index + r[1].length + r[2].length;
        Dn[An.COERCERTL].lastIndex = -1;
      }
      return e === null ? null : Th(`${e[2]}.${e[3] || "0"}.${e[4] || "0"}`, t);
    };
  Ql.exports = Ph;
});
var ed = O((GC, Zl) => {
  "use strict";

  Zl.exports = function (i) {
    i.prototype[Symbol.iterator] = function* () {
      for (let t = this.head; t; t = t.next) yield t.value;
    };
  };
});
var rd = O((JC, td) => {
  "use strict";

  td.exports = ie;
  ie.Node = Pr;
  ie.create = ie;
  function ie(i) {
    var t = this;
    if (t instanceof ie || (t = new ie()), t.tail = null, t.head = null, t.length = 0, i && typeof i.forEach == "function") i.forEach(function (n) {
      t.push(n);
    });else if (arguments.length > 0) for (var e = 0, r = arguments.length; e < r; e++) t.push(arguments[e]);
    return t;
  }
  ie.prototype.removeNode = function (i) {
    if (i.list !== this) throw new Error("removing node which does not belong to this list");
    var t = i.next,
      e = i.prev;
    return t && (t.prev = e), e && (e.next = t), i === this.head && (this.head = t), i === this.tail && (this.tail = e), i.list.length--, i.next = null, i.prev = null, i.list = null, t;
  };
  ie.prototype.unshiftNode = function (i) {
    if (i !== this.head) {
      i.list && i.list.removeNode(i);
      var t = this.head;
      i.list = this, i.next = t, t && (t.prev = i), this.head = i, this.tail || (this.tail = i), this.length++;
    }
  };
  ie.prototype.pushNode = function (i) {
    if (i !== this.tail) {
      i.list && i.list.removeNode(i);
      var t = this.tail;
      i.list = this, i.prev = t, t && (t.next = i), this.tail = i, this.head || (this.head = i), this.length++;
    }
  };
  ie.prototype.push = function () {
    for (var i = 0, t = arguments.length; i < t; i++) wh(this, arguments[i]);
    return this.length;
  };
  ie.prototype.unshift = function () {
    for (var i = 0, t = arguments.length; i < t; i++) Rh(this, arguments[i]);
    return this.length;
  };
  ie.prototype.pop = function () {
    if (this.tail) {
      var i = this.tail.value;
      return this.tail = this.tail.prev, this.tail ? this.tail.next = null : this.head = null, this.length--, i;
    }
  };
  ie.prototype.shift = function () {
    if (this.head) {
      var i = this.head.value;
      return this.head = this.head.next, this.head ? this.head.prev = null : this.tail = null, this.length--, i;
    }
  };
  ie.prototype.forEach = function (i, t) {
    t = t || this;
    for (var e = this.head, r = 0; e !== null; r++) i.call(t, e.value, r, this), e = e.next;
  };
  ie.prototype.forEachReverse = function (i, t) {
    t = t || this;
    for (var e = this.tail, r = this.length - 1; e !== null; r--) i.call(t, e.value, r, this), e = e.prev;
  };
  ie.prototype.get = function (i) {
    for (var t = 0, e = this.head; e !== null && t < i; t++) e = e.next;
    if (t === i && e !== null) return e.value;
  };
  ie.prototype.getReverse = function (i) {
    for (var t = 0, e = this.tail; e !== null && t < i; t++) e = e.prev;
    if (t === i && e !== null) return e.value;
  };
  ie.prototype.map = function (i, t) {
    t = t || this;
    for (var e = new ie(), r = this.head; r !== null;) e.push(i.call(t, r.value, this)), r = r.next;
    return e;
  };
  ie.prototype.mapReverse = function (i, t) {
    t = t || this;
    for (var e = new ie(), r = this.tail; r !== null;) e.push(i.call(t, r.value, this)), r = r.prev;
    return e;
  };
  ie.prototype.reduce = function (i, t) {
    var e,
      r = this.head;
    if (arguments.length > 1) e = t;else if (this.head) r = this.head.next, e = this.head.value;else throw new TypeError("Reduce of empty list with no initial value");
    for (var n = 0; r !== null; n++) e = i(e, r.value, n), r = r.next;
    return e;
  };
  ie.prototype.reduceReverse = function (i, t) {
    var e,
      r = this.tail;
    if (arguments.length > 1) e = t;else if (this.tail) r = this.tail.prev, e = this.tail.value;else throw new TypeError("Reduce of empty list with no initial value");
    for (var n = this.length - 1; r !== null; n--) e = i(e, r.value, n), r = r.prev;
    return e;
  };
  ie.prototype.toArray = function () {
    for (var i = new Array(this.length), t = 0, e = this.head; e !== null; t++) i[t] = e.value, e = e.next;
    return i;
  };
  ie.prototype.toArrayReverse = function () {
    for (var i = new Array(this.length), t = 0, e = this.tail; e !== null; t++) i[t] = e.value, e = e.prev;
    return i;
  };
  ie.prototype.slice = function (i, t) {
    t = t || this.length, t < 0 && (t += this.length), i = i || 0, i < 0 && (i += this.length);
    var e = new ie();
    if (t < i || t < 0) return e;
    i < 0 && (i = 0), t > this.length && (t = this.length);
    for (var r = 0, n = this.head; n !== null && r < i; r++) n = n.next;
    for (; n !== null && r < t; r++, n = n.next) e.push(n.value);
    return e;
  };
  ie.prototype.sliceReverse = function (i, t) {
    t = t || this.length, t < 0 && (t += this.length), i = i || 0, i < 0 && (i += this.length);
    var e = new ie();
    if (t < i || t < 0) return e;
    i < 0 && (i = 0), t > this.length && (t = this.length);
    for (var r = this.length, n = this.tail; n !== null && r > t; r--) n = n.prev;
    for (; n !== null && r > i; r--, n = n.prev) e.push(n.value);
    return e;
  };
  ie.prototype.splice = function (i, t, ...e) {
    i > this.length && (i = this.length - 1), i < 0 && (i = this.length + i);
    for (var r = 0, n = this.head; n !== null && r < i; r++) n = n.next;
    for (var o = [], r = 0; n && r < t; r++) o.push(n.value), n = this.removeNode(n);
    n === null && (n = this.tail), n !== this.head && n !== this.tail && (n = n.prev);
    for (var r = 0; r < e.length; r++) n = xh(this, n, e[r]);
    return o;
  };
  ie.prototype.reverse = function () {
    for (var i = this.head, t = this.tail, e = i; e !== null; e = e.prev) {
      var r = e.prev;
      e.prev = e.next, e.next = r;
    }
    return this.head = t, this.tail = i, this;
  };
  function xh(i, t, e) {
    var r = t === i.head ? new Pr(e, null, t, i) : new Pr(e, t, t.next, i);
    return r.next === null && (i.tail = r), r.prev === null && (i.head = r), i.length++, r;
  }
  function wh(i, t) {
    i.tail = new Pr(t, i.tail, null, i), i.head || (i.head = i.tail), i.length++;
  }
  function Rh(i, t) {
    i.head = new Pr(t, null, i.head, i), i.tail || (i.tail = i.head), i.length++;
  }
  function Pr(i, t, e, r) {
    if (!(this instanceof Pr)) return new Pr(i, t, e, r);
    this.list = r, this.value = i, t ? (t.next = this, this.prev = t) : this.prev = null, e ? (e.prev = this, this.next = e) : this.next = null;
  }
  try {
    ed()(ie);
  } catch {}
});
var ad = O((XC, sd) => {
  "use strict";

  var kh = rd(),
    xr = Symbol("max"),
    jt = Symbol("length"),
    Gr = Symbol("lengthCalculator"),
    _i = Symbol("allowStale"),
    wr = Symbol("maxAge"),
    Vt = Symbol("dispose"),
    id = Symbol("noDisposeOnSet"),
    Fe = Symbol("lruList"),
    mt = Symbol("cache"),
    od = Symbol("updateAgeOnGet"),
    qs = () => 1,
    js = class {
      constructor(t) {
        if (typeof t == "number" && (t = {
          max: t
        }), t || (t = {}), t.max && (typeof t.max != "number" || t.max < 0)) throw new TypeError("max must be a non-negative number");
        let e = this[xr] = t.max || 1 / 0,
          r = t.length || qs;
        if (this[Gr] = typeof r != "function" ? qs : r, this[_i] = t.stale || !1, t.maxAge && typeof t.maxAge != "number") throw new TypeError("maxAge must be a number");
        this[wr] = t.maxAge || 0, this[Vt] = t.dispose, this[id] = t.noDisposeOnSet || !1, this[od] = t.updateAgeOnGet || !1, this.reset();
      }
      set max(t) {
        if (typeof t != "number" || t < 0) throw new TypeError("max must be a non-negative number");
        this[xr] = t || 1 / 0, Ai(this);
      }
      get max() {
        return this[xr];
      }
      set allowStale(t) {
        this[_i] = !!t;
      }
      get allowStale() {
        return this[_i];
      }
      set maxAge(t) {
        if (typeof t != "number") throw new TypeError("maxAge must be a non-negative number");
        this[wr] = t, Ai(this);
      }
      get maxAge() {
        return this[wr];
      }
      set lengthCalculator(t) {
        typeof t != "function" && (t = qs), t !== this[Gr] && (this[Gr] = t, this[jt] = 0, this[Fe].forEach(e => {
          e.length = this[Gr](e.value, e.key), this[jt] += e.length;
        })), Ai(this);
      }
      get lengthCalculator() {
        return this[Gr];
      }
      get length() {
        return this[jt];
      }
      get itemCount() {
        return this[Fe].length;
      }
      rforEach(t, e) {
        e = e || this;
        for (let r = this[Fe].tail; r !== null;) {
          let n = r.prev;
          nd(this, t, r, e), r = n;
        }
      }
      forEach(t, e) {
        e = e || this;
        for (let r = this[Fe].head; r !== null;) {
          let n = r.next;
          nd(this, t, r, e), r = n;
        }
      }
      keys() {
        return this[Fe].toArray().map(t => t.key);
      }
      values() {
        return this[Fe].toArray().map(t => t.value);
      }
      reset() {
        this[Vt] && this[Fe] && this[Fe].length && this[Fe].forEach(t => this[Vt](t.key, t.value)), this[mt] = new Map(), this[Fe] = new kh(), this[jt] = 0;
      }
      dump() {
        return this[Fe].map(t => _n(this, t) ? !1 : {
          k: t.key,
          v: t.value,
          e: t.now + (t.maxAge || 0)
        }).toArray().filter(t => t);
      }
      dumpLru() {
        return this[Fe];
      }
      set(t, e, r) {
        if (r = r || this[wr], r && typeof r != "number") throw new TypeError("maxAge must be a number");
        let n = r ? Date.now() : 0,
          o = this[Gr](e, t);
        if (this[mt].has(t)) {
          if (o > this[xr]) return Jr(this, this[mt].get(t)), !1;
          let c = this[mt].get(t).value;
          return this[Vt] && (this[id] || this[Vt](t, c.value)), c.now = n, c.maxAge = r, c.value = e, this[jt] += o - c.length, c.length = o, this.get(t), Ai(this), !0;
        }
        let s = new Us(t, e, o, n, r);
        return s.length > this[xr] ? (this[Vt] && this[Vt](t, e), !1) : (this[jt] += s.length, this[Fe].unshift(s), this[mt].set(t, this[Fe].head), Ai(this), !0);
      }
      has(t) {
        if (!this[mt].has(t)) return !1;
        let e = this[mt].get(t).value;
        return !_n(this, e);
      }
      get(t) {
        return Vs(this, t, !0);
      }
      peek(t) {
        return Vs(this, t, !1);
      }
      pop() {
        let t = this[Fe].tail;
        return t ? (Jr(this, t), t.value) : null;
      }
      del(t) {
        Jr(this, this[mt].get(t));
      }
      load(t) {
        this.reset();
        let e = Date.now();
        for (let r = t.length - 1; r >= 0; r--) {
          let n = t[r],
            o = n.e || 0;
          if (o === 0) this.set(n.k, n.v);else {
            let s = o - e;
            s > 0 && this.set(n.k, n.v, s);
          }
        }
      }
      prune() {
        this[mt].forEach((t, e) => Vs(this, e, !1));
      }
    },
    Vs = (i, t, e) => {
      let r = i[mt].get(t);
      if (r) {
        let n = r.value;
        if (_n(i, n)) {
          if (Jr(i, r), !i[_i]) return;
        } else e && (i[od] && (r.value.now = Date.now()), i[Fe].unshiftNode(r));
        return n.value;
      }
    },
    _n = (i, t) => {
      if (!t || !t.maxAge && !i[wr]) return !1;
      let e = Date.now() - t.now;
      return t.maxAge ? e > t.maxAge : i[wr] && e > i[wr];
    },
    Ai = i => {
      if (i[jt] > i[xr]) for (let t = i[Fe].tail; i[jt] > i[xr] && t !== null;) {
        let e = t.prev;
        Jr(i, t), t = e;
      }
    },
    Jr = (i, t) => {
      if (t) {
        let e = t.value;
        i[Vt] && i[Vt](e.key, e.value), i[jt] -= e.length, i[mt].delete(e.key), i[Fe].removeNode(t);
      }
    },
    Us = class {
      constructor(t, e, r, n, o) {
        this.key = t, this.value = e, this.length = r, this.now = n, this.maxAge = o || 0;
      }
    },
    nd = (i, t, e, r) => {
      let n = e.value;
      _n(i, n) && (Jr(i, e), i[_i] || (n = void 0)), n && t.call(r, n.value, n.key, i);
    };
  sd.exports = js;
});