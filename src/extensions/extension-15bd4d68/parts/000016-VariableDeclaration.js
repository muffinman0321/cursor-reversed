var zh = f(pc => {
  "use strict";

  Object.defineProperty(pc, "__esModule", {
    value: !0
  });
  pc.terminate = void 0;
  var Wh = require("child_process"),
    MU = require("path"),
    PU = process.platform === "win32",
    LU = process.platform === "darwin",
    kU = process.platform === "linux";
  function FU(t, e) {
    if (PU) try {
      let i = {
        stdio: ["pipe", "pipe", "ignore"]
      };
      return e && (i.cwd = e), Wh.execFileSync("taskkill", ["/T", "/F", "/PID", t.pid.toString()], i), !0;
    } catch {
      return !1;
    } else if (kU || LU) try {
      var n = (0, MU.join)(__dirname, "terminateProcess.sh"),
        r = Wh.spawnSync(n, [t.pid.toString()]);
      return !r.error;
    } catch {
      return !1;
    } else return t.kill("SIGKILL"), !0;
  }
  pc.terminate = FU;
});
var zm = f((ZK, Kh) => {
  "use strict";

  Kh.exports = Re();
});
var ua = f((jK, Qh) => {
  "use strict";

  var UU = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...t) => console.error("SEMVER", ...t) : () => {};
  Qh.exports = UU;
});
var mc = f((JK, Xh) => {
  "use strict";

  var BU = "2.0.0",
    qU = Number.MAX_SAFE_INTEGER || 9007199254740991,
    GU = 16,
    YU = 250,
    HU = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
  Xh.exports = {
    MAX_LENGTH: 256,
    MAX_SAFE_COMPONENT_LENGTH: GU,
    MAX_SAFE_BUILD_LENGTH: YU,
    MAX_SAFE_INTEGER: qU,
    RELEASE_TYPES: HU,
    SEMVER_SPEC_VERSION: BU,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  };
});
var gc = f((sr, Zh) => {
  "use strict";

  var {
      MAX_SAFE_COMPONENT_LENGTH: Km,
      MAX_SAFE_BUILD_LENGTH: VU,
      MAX_LENGTH: $U
    } = mc(),
    WU = ua();
  sr = Zh.exports = {};
  var zU = sr.re = [],
    KU = sr.safeRe = [],
    ce = sr.src = [],
    QU = sr.safeSrc = [],
    le = sr.t = {},
    XU = 0,
    Qm = "[a-zA-Z0-9-]",
    ZU = [["\\s", 1], ["\\d", $U], [Qm, VU]],
    jU = t => {
      for (let [e, n] of ZU) t = t.split(`${e}*`).join(`${e}{0,${n}}`).split(`${e}+`).join(`${e}{1,${n}}`);
      return t;
    },
    Oe = (t, e, n) => {
      let r = jU(e),
        i = XU++;
      WU(t, i, e), le[t] = i, ce[i] = e, QU[i] = r, zU[i] = new RegExp(e, n ? "g" : void 0), KU[i] = new RegExp(r, n ? "g" : void 0);
    };
  Oe("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  Oe("NUMERICIDENTIFIERLOOSE", "\\d+");
  Oe("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${Qm}*`);
  Oe("MAINVERSION", `(${ce[le.NUMERICIDENTIFIER]})\\.(${ce[le.NUMERICIDENTIFIER]})\\.(${ce[le.NUMERICIDENTIFIER]})`);
  Oe("MAINVERSIONLOOSE", `(${ce[le.NUMERICIDENTIFIERLOOSE]})\\.(${ce[le.NUMERICIDENTIFIERLOOSE]})\\.(${ce[le.NUMERICIDENTIFIERLOOSE]})`);
  Oe("PRERELEASEIDENTIFIER", `(?:${ce[le.NONNUMERICIDENTIFIER]}|${ce[le.NUMERICIDENTIFIER]})`);
  Oe("PRERELEASEIDENTIFIERLOOSE", `(?:${ce[le.NONNUMERICIDENTIFIER]}|${ce[le.NUMERICIDENTIFIERLOOSE]})`);
  Oe("PRERELEASE", `(?:-(${ce[le.PRERELEASEIDENTIFIER]}(?:\\.${ce[le.PRERELEASEIDENTIFIER]})*))`);
  Oe("PRERELEASELOOSE", `(?:-?(${ce[le.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${ce[le.PRERELEASEIDENTIFIERLOOSE]})*))`);
  Oe("BUILDIDENTIFIER", `${Qm}+`);
  Oe("BUILD", `(?:\\+(${ce[le.BUILDIDENTIFIER]}(?:\\.${ce[le.BUILDIDENTIFIER]})*))`);
  Oe("FULLPLAIN", `v?${ce[le.MAINVERSION]}${ce[le.PRERELEASE]}?${ce[le.BUILD]}?`);
  Oe("FULL", `^${ce[le.FULLPLAIN]}$`);
  Oe("LOOSEPLAIN", `[v=\\s]*${ce[le.MAINVERSIONLOOSE]}${ce[le.PRERELEASELOOSE]}?${ce[le.BUILD]}?`);
  Oe("LOOSE", `^${ce[le.LOOSEPLAIN]}$`);
  Oe("GTLT", "((?:<|>)?=?)");
  Oe("XRANGEIDENTIFIERLOOSE", `${ce[le.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  Oe("XRANGEIDENTIFIER", `${ce[le.NUMERICIDENTIFIER]}|x|X|\\*`);
  Oe("XRANGEPLAIN", `[v=\\s]*(${ce[le.XRANGEIDENTIFIER]})(?:\\.(${ce[le.XRANGEIDENTIFIER]})(?:\\.(${ce[le.XRANGEIDENTIFIER]})(?:${ce[le.PRERELEASE]})?${ce[le.BUILD]}?)?)?`);
  Oe("XRANGEPLAINLOOSE", `[v=\\s]*(${ce[le.XRANGEIDENTIFIERLOOSE]})(?:\\.(${ce[le.XRANGEIDENTIFIERLOOSE]})(?:\\.(${ce[le.XRANGEIDENTIFIERLOOSE]})(?:${ce[le.PRERELEASELOOSE]})?${ce[le.BUILD]}?)?)?`);
  Oe("XRANGE", `^${ce[le.GTLT]}\\s*${ce[le.XRANGEPLAIN]}$`);
  Oe("XRANGELOOSE", `^${ce[le.GTLT]}\\s*${ce[le.XRANGEPLAINLOOSE]}$`);
  Oe("COERCEPLAIN", `(^|[^\\d])(\\d{1,${Km}})(?:\\.(\\d{1,${Km}}))?(?:\\.(\\d{1,${Km}}))?`);
  Oe("COERCE", `${ce[le.COERCEPLAIN]}(?:$|[^\\d])`);
  Oe("COERCEFULL", ce[le.COERCEPLAIN] + `(?:${ce[le.PRERELEASE]})?(?:${ce[le.BUILD]})?(?:$|[^\\d])`);
  Oe("COERCERTL", ce[le.COERCE], !0);
  Oe("COERCERTLFULL", ce[le.COERCEFULL], !0);
  Oe("LONETILDE", "(?:~>?)");
  Oe("TILDETRIM", `(\\s*)${ce[le.LONETILDE]}\\s+`, !0);
  sr.tildeTrimReplace = "$1~";
  Oe("TILDE", `^${ce[le.LONETILDE]}${ce[le.XRANGEPLAIN]}$`);
  Oe("TILDELOOSE", `^${ce[le.LONETILDE]}${ce[le.XRANGEPLAINLOOSE]}$`);
  Oe("LONECARET", "(?:\\^)");
  Oe("CARETTRIM", `(\\s*)${ce[le.LONECARET]}\\s+`, !0);
  sr.caretTrimReplace = "$1^";
  Oe("CARET", `^${ce[le.LONECARET]}${ce[le.XRANGEPLAIN]}$`);
  Oe("CARETLOOSE", `^${ce[le.LONECARET]}${ce[le.XRANGEPLAINLOOSE]}$`);
  Oe("COMPARATORLOOSE", `^${ce[le.GTLT]}\\s*(${ce[le.LOOSEPLAIN]})$|^$`);
  Oe("COMPARATOR", `^${ce[le.GTLT]}\\s*(${ce[le.FULLPLAIN]})$|^$`);
  Oe("COMPARATORTRIM", `(\\s*)${ce[le.GTLT]}\\s*(${ce[le.LOOSEPLAIN]}|${ce[le.XRANGEPLAIN]})`, !0);
  sr.comparatorTrimReplace = "$1$2$3";
  Oe("HYPHENRANGE", `^\\s*(${ce[le.XRANGEPLAIN]})\\s+-\\s+(${ce[le.XRANGEPLAIN]})\\s*$`);
  Oe("HYPHENRANGELOOSE", `^\\s*(${ce[le.XRANGEPLAINLOOSE]})\\s+-\\s+(${ce[le.XRANGEPLAINLOOSE]})\\s*$`);
  Oe("STAR", "(<|>)?=?\\s*\\*");
  Oe("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  Oe("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});
var fc = f((eQ, jh) => {
  "use strict";

  var JU = Object.freeze({
      loose: !0
    }),
    eB = Object.freeze({}),
    tB = t => t ? typeof t != "object" ? JU : t : eB;
  jh.exports = tB;
});
var nT = f((tQ, tT) => {
  "use strict";

  var Jh = /^[0-9]+$/,
    eT = (t, e) => {
      if (typeof t == "number" && typeof e == "number") return t === e ? 0 : t < e ? -1 : 1;
      let n = Jh.test(t),
        r = Jh.test(e);
      return n && r && (t = +t, e = +e), t === e ? 0 : n && !r ? -1 : r && !n ? 1 : t < e ? -1 : 1;
    },
    nB = (t, e) => eT(e, t);
  tT.exports = {
    compareIdentifiers: eT,
    rcompareIdentifiers: nB
  };
});
var _a = f((nQ, iT) => {
  "use strict";

  var Ec = ua(),
    {
      MAX_LENGTH: rT,
      MAX_SAFE_INTEGER: Sc
    } = mc(),
    {
      safeRe: hc,
      t: Tc
    } = gc(),
    rB = fc(),
    {
      compareIdentifiers: Xm
    } = nT(),
    iB = (t, e) => {
      let n = e.split(".");
      if (n.length > t.length) return !1;
      for (let r = 0; r < n.length; r++) if (Xm(t[r], n[r]) !== 0) return !1;
      return !0;
    },
    Zm = class t {
      constructor(e, n) {
        if (n = rB(n), e instanceof t) {
          if (e.loose === !!n.loose && e.includePrerelease === !!n.includePrerelease) return e;
          e = e.version;
        } else if (typeof e != "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);
        if (e.length > rT) throw new TypeError(`version is longer than ${rT} characters`);
        Ec("SemVer", e, n), this.options = n, this.loose = !!n.loose, this.includePrerelease = !!n.includePrerelease;
        let r = e.trim().match(n.loose ? hc[Tc.LOOSE] : hc[Tc.FULL]);
        if (!r) throw new TypeError(`Invalid Version: ${e}`);
        if (this.raw = e, this.major = +r[1], this.minor = +r[2], this.patch = +r[3], this.major > Sc || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > Sc || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > Sc || this.patch < 0) throw new TypeError("Invalid patch version");
        r[4] ? this.prerelease = r[4].split(".").map(i => {
          if (/^[0-9]+$/.test(i)) {
            let o = +i;
            if (o >= 0 && o < Sc) return o;
          }
          return i;
        }) : this.prerelease = [], this.build = r[5] ? r[5].split(".") : [], this.format();
      }
      format() {
        return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
      }
      toString() {
        return this.version;
      }
      compare(e) {
        if (Ec("SemVer.compare", this.version, this.options, e), !(e instanceof t)) {
          if (typeof e == "string" && e === this.version) return 0;
          e = new t(e, this.options);
        }
        return e.version === this.version ? 0 : this.compareMain(e) || this.comparePre(e);
      }
      compareMain(e) {
        return e instanceof t || (e = new t(e, this.options)), this.major < e.major ? -1 : this.major > e.major ? 1 : this.minor < e.minor ? -1 : this.minor > e.minor ? 1 : this.patch < e.patch ? -1 : this.patch > e.patch ? 1 : 0;
      }
      comparePre(e) {
        if (e instanceof t || (e = new t(e, this.options)), this.prerelease.length && !e.prerelease.length) return -1;
        if (!this.prerelease.length && e.prerelease.length) return 1;
        if (!this.prerelease.length && !e.prerelease.length) return 0;
        let n = 0;
        do {
          let r = this.prerelease[n],
            i = e.prerelease[n];
          if (Ec("prerelease compare", n, r, i), r === void 0 && i === void 0) return 0;
          if (i === void 0) return 1;
          if (r === void 0) return -1;
          if (r === i) continue;
          return Xm(r, i);
        } while (++n);
      }
      compareBuild(e) {
        e instanceof t || (e = new t(e, this.options));
        let n = 0;
        do {
          let r = this.build[n],
            i = e.build[n];
          if (Ec("build compare", n, r, i), r === void 0 && i === void 0) return 0;
          if (i === void 0) return 1;
          if (r === void 0) return -1;
          if (r === i) continue;
          return Xm(r, i);
        } while (++n);
      }
      inc(e, n, r) {
        if (e.startsWith("pre")) {
          if (!n && r === !1) throw new Error("invalid increment argument: identifier is empty");
          if (n) {
            let i = `-${n}`.match(this.options.loose ? hc[Tc.PRERELEASELOOSE] : hc[Tc.PRERELEASE]);
            if (!i || i[1] !== n) throw new Error(`invalid identifier: ${n}`);
          }
        }
        switch (e) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", n, r);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", n, r);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", n, r), this.inc("pre", n, r);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", n, r), this.inc("pre", n, r);
            break;
          case "release":
            if (this.prerelease.length === 0) throw new Error(`version ${this.raw} is not a prerelease`);
            this.prerelease.length = 0;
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
              let i = Number(r) ? 1 : 0;
              if (this.prerelease.length === 0) this.prerelease = [i];else {
                let o = this.prerelease.length;
                for (; --o >= 0;) typeof this.prerelease[o] == "number" && (this.prerelease[o]++, o = -2);
                if (o === -1) {
                  if (n === this.prerelease.join(".") && r === !1) throw new Error("invalid increment argument: identifier already exists");
                  this.prerelease.push(i);
                }
              }
              if (n) {
                let o = [n, i];
                if (r === !1 && (o = [n]), iB(this.prerelease, n)) {
                  let a = this.prerelease[n.split(".").length];
                  isNaN(a) && (this.prerelease = o);
                } else this.prerelease = o;
              }
              break;
            }
          default:
            throw new Error(`invalid increment argument: ${e}`);
        }
        return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
      }
    };
  iT.exports = Zm;
});
var sT = f((rQ, aT) => {
  "use strict";

  var oT = _a(),
    oB = (t, e, n = !1) => {
      if (t instanceof oT) return t;
      try {
        return new oT(t, e);
      } catch (r) {
        if (!n) return null;
        throw r;
      }
    };
  aT.exports = oB;
});
var lT = f((iQ, cT) => {
  "use strict";

  var jm = class {
    constructor() {
      this.max = 1e3, this.map = new Map();
    }
    get(e) {
      let n = this.map.get(e);
      if (n !== void 0) return this.map.delete(e), this.map.set(e, n), n;
    }
    delete(e) {
      return this.map.delete(e);
    }
    set(e, n) {
      if (!this.delete(e) && n !== void 0) {
        if (this.map.size >= this.max) {
          let i = this.map.keys().next().value;
          this.delete(i);
        }
        this.map.set(e, n);
      }
      return this;
    }
  };
  cT.exports = jm;
});
var ai = f((oQ, uT) => {
  "use strict";

  var dT = _a(),
    aB = (t, e, n) => new dT(t, n).compare(new dT(e, n));
  uT.exports = aB;
});
var pT = f((aQ, _T) => {
  "use strict";

  var sB = ai(),
    cB = (t, e, n) => sB(t, e, n) === 0;
  _T.exports = cB;
});
var gT = f((sQ, mT) => {
  "use strict";

  var lB = ai(),
    dB = (t, e, n) => lB(t, e, n) !== 0;
  mT.exports = dB;
});
var ET = f((cQ, fT) => {
  "use strict";

  var uB = ai(),
    _B = (t, e, n) => uB(t, e, n) > 0;
  fT.exports = _B;
});
var hT = f((lQ, ST) => {
  "use strict";

  var pB = ai(),
    mB = (t, e, n) => pB(t, e, n) >= 0;
  ST.exports = mB;
});
var bT = f((dQ, TT) => {
  "use strict";

  var gB = ai(),
    fB = (t, e, n) => gB(t, e, n) < 0;
  TT.exports = fB;
});
var vT = f((uQ, CT) => {
  "use strict";

  var EB = ai(),
    SB = (t, e, n) => EB(t, e, n) <= 0;
  CT.exports = SB;
});
var yT = f((_Q, RT) => {
  "use strict";

  var hB = pT(),
    TB = gT(),
    bB = ET(),
    CB = hT(),
    vB = bT(),
    RB = vT(),
    yB = (t, e, n, r) => {
      switch (e) {
        case "===":
          return typeof t == "object" && (t = t.version), typeof n == "object" && (n = n.version), t === n;
        case "!==":
          return typeof t == "object" && (t = t.version), typeof n == "object" && (n = n.version), t !== n;
        case "":
        case "=":
        case "==":
          return hB(t, n, r);
        case "!=":
          return TB(t, n, r);
        case ">":
          return bB(t, n, r);
        case ">=":
          return CB(t, n, r);
        case "<":
          return vB(t, n, r);
        case "<=":
          return RB(t, n, r);
        default:
          throw new TypeError(`Invalid operator: ${e}`);
      }
    };
  RT.exports = yB;
});
var xT = f((pQ, wT) => {
  "use strict";

  var pa = Symbol("SemVer ANY"),
    tg = class t {
      static get ANY() {
        return pa;
      }
      constructor(e, n) {
        if (n = OT(n), e instanceof t) {
          if (e.loose === !!n.loose) return e;
          e = e.value;
        }
        e = e.trim().split(/\s+/).join(" "), eg("comparator", e, n), this.options = n, this.loose = !!n.loose, this.parse(e), this.semver === pa ? this.value = "" : this.value = this.operator + this.semver.version, eg("comp", this);
      }
      parse(e) {
        let n = this.options.loose ? NT[IT.COMPARATORLOOSE] : NT[IT.COMPARATOR],
          r = e.match(n);
        if (!r) throw new TypeError(`Invalid comparator: ${e}`);
        this.operator = r[1] !== void 0 ? r[1] : "", this.operator === "=" && (this.operator = ""), r[2] ? this.semver = new AT(r[2], this.options.loose) : this.semver = pa;
      }
      toString() {
        return this.value;
      }
      test(e) {
        if (eg("Comparator.test", e, this.options.loose), this.semver === pa || e === pa) return !0;
        if (typeof e == "string") try {
          e = new AT(e, this.options);
        } catch {
          return !1;
        }
        return Jm(e, this.operator, this.semver, this.options);
      }
      intersects(e, n) {
        if (!(e instanceof t)) throw new TypeError("a Comparator is required");
        return this.operator === "" ? this.value === "" ? !0 : new DT(e.value, n).test(this.value) : e.operator === "" ? e.value === "" ? !0 : new DT(this.value, n).test(e.semver) : (n = OT(n), n.includePrerelease && (this.value === "<0.0.0-0" || e.value === "<0.0.0-0") || !n.includePrerelease && (this.value.startsWith("<0.0.0") || e.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && e.operator.startsWith(">") || this.operator.startsWith("<") && e.operator.startsWith("<") || this.semver.version === e.semver.version && this.operator.includes("=") && e.operator.includes("=") || Jm(this.semver, "<", e.semver, n) && this.operator.startsWith(">") && e.operator.startsWith("<") || Jm(this.semver, ">", e.semver, n) && this.operator.startsWith("<") && e.operator.startsWith(">")));
      }
    };
  wT.exports = tg;
  var OT = fc(),
    {
      safeRe: NT,
      t: IT
    } = gc(),
    Jm = yT(),
    eg = ua(),
    AT = _a(),
    DT = ng();
});
var ng = f((mQ, kT) => {
  "use strict";

  var OB = /\s+/g,
    rg = class t {
      constructor(e, n) {
        if (n = IB(n), e instanceof t) return e.loose === !!n.loose && e.includePrerelease === !!n.includePrerelease ? e : new t(e.raw, n);
        if (e instanceof ig) return this.raw = e.value, this.set = [[e]], this.formatted = void 0, this;
        if (this.options = n, this.loose = !!n.loose, this.includePrerelease = !!n.includePrerelease, this.raw = e.trim().replace(OB, " "), this.set = this.raw.split("||").map(r => this.parseRange(r.trim())).filter(r => r.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        if (this.set.length > 1) {
          let r = this.set[0];
          if (this.set = this.set.filter(i => !PT(i[0])), this.set.length === 0) this.set = [r];else if (this.set.length > 1) {
            for (let i of this.set) if (i.length === 1 && FB(i[0])) {
              this.set = [i];
              break;
            }
          }
        }
        this.formatted = void 0;
      }
      get range() {
        if (this.formatted === void 0) {
          this.formatted = "";
          for (let e = 0; e < this.set.length; e++) {
            e > 0 && (this.formatted += "||");
            let n = this.set[e];
            for (let r = 0; r < n.length; r++) r > 0 && (this.formatted += " "), this.formatted += n[r].toString().trim();
          }
        }
        return this.formatted;
      }
      format() {
        return this.range;
      }
      toString() {
        return this.range;
      }
      parseRange(e) {
        e = e.replace(kB, "");
        let r = ((this.options.includePrerelease && PB) | (this.options.loose && LB)) + ":" + e,
          i = MT.get(r);
        if (i) return i;
        let o = this.options.loose,
          a = o ? ln[Wt.HYPHENRANGELOOSE] : ln[Wt.HYPHENRANGE];
        e = e.replace(a, KB(this.options.includePrerelease)), _t("hyphen replace", e), e = e.replace(ln[Wt.COMPARATORTRIM], wB), _t("comparator trim", e), e = e.replace(ln[Wt.TILDETRIM], xB), _t("tilde trim", e), e = e.replace(ln[Wt.CARETTRIM], MB), _t("caret trim", e);
        let s = e.split(" ").map(_ => UB(_, this.options)).join(" ").split(/\s+/).map(_ => zB(_, this.options));
        o && (s = s.filter(_ => (_t("loose invalid filter", _, this.options), !!_.match(ln[Wt.COMPARATORLOOSE])))), _t("range list", s);
        let c = new Map(),
          l = s.map(_ => new ig(_, this.options));
        for (let _ of l) {
          if (PT(_)) return [_];
          c.set(_.value, _);
        }
        c.size > 1 && c.has("") && c.delete("");
        let d = [...c.values()];
        return MT.set(r, d), d;
      }
      intersects(e, n) {
        if (!(e instanceof t)) throw new TypeError("a Range is required");
        return this.set.some(r => LT(r, n) && e.set.some(i => LT(i, n) && r.every(o => i.every(a => o.intersects(a, n)))));
      }
      test(e) {
        if (!e) return !1;
        if (typeof e == "string") try {
          e = new AB(e, this.options);
        } catch {
          return !1;
        }
        for (let n = 0; n < this.set.length; n++) if (QB(this.set[n], e, this.options)) return !0;
        return !1;
      }
    };
  kT.exports = rg;
  var NB = lT(),
    MT = new NB(),
    IB = fc(),
    ig = xT(),
    _t = ua(),
    AB = _a(),
    {
      safeRe: ln,
      src: DB,
      t: Wt,
      comparatorTrimReplace: wB,
      tildeTrimReplace: xB,
      caretTrimReplace: MB
    } = gc(),
    {
      FLAG_INCLUDE_PRERELEASE: PB,
      FLAG_LOOSE: LB
    } = mc(),
    kB = new RegExp(DB[Wt.BUILD], "g"),
    PT = t => t.value === "<0.0.0-0",
    FB = t => t.value === "",
    LT = (t, e) => {
      let n = !0,
        r = t.slice(),
        i = r.pop();
      for (; n && r.length;) n = r.every(o => i.intersects(o, e)), i = r.pop();
      return n;
    },
    UB = (t, e) => (t = t.replace(ln[Wt.BUILD], ""), _t("comp", t, e), t = YB(t, e), _t("caret", t), t = qB(t, e), _t("tildes", t), t = VB(t, e), _t("xrange", t), t = WB(t, e), _t("stars", t), t),
    kt = t => !t || t.toLowerCase() === "x" || t === "*",
    BB = (t, e, n) => kt(t) && !kt(e) || kt(e) && n && !kt(n),
    qB = (t, e) => t.trim().split(/\s+/).map(n => GB(n, e)).join(" "),
    GB = (t, e) => {
      let n = e.loose ? ln[Wt.TILDELOOSE] : ln[Wt.TILDE],
        r = e.includePrerelease ? "-0" : "";
      return t.replace(n, (i, o, a, s, c) => {
        _t("tilde", t, i, o, a, s, c);
        let l;
        return kt(o) ? l = "" : kt(a) ? l = `>=${o}.0.0${r} <${+o + 1}.0.0-0` : kt(s) ? l = `>=${o}.${a}.0${r} <${o}.${+a + 1}.0-0` : c ? (_t("replaceTilde pr", c), l = `>=${o}.${a}.${s}-${c} <${o}.${+a + 1}.0-0`) : l = `>=${o}.${a}.${s} <${o}.${+a + 1}.0-0`, _t("tilde return", l), l;
      });
    },
    YB = (t, e) => t.trim().split(/\s+/).map(n => HB(n, e)).join(" "),
    HB = (t, e) => {
      _t("caret", t, e);
      let n = e.loose ? ln[Wt.CARETLOOSE] : ln[Wt.CARET],
        r = e.includePrerelease ? "-0" : "";
      return t.replace(n, (i, o, a, s, c) => {
        _t("caret", t, i, o, a, s, c);
        let l;
        return kt(o) ? l = "" : kt(a) ? l = `>=${o}.0.0${r} <${+o + 1}.0.0-0` : kt(s) ? o === "0" ? l = `>=${o}.${a}.0${r} <${o}.${+a + 1}.0-0` : l = `>=${o}.${a}.0${r} <${+o + 1}.0.0-0` : c ? (_t("replaceCaret pr", c), o === "0" ? a === "0" ? l = `>=${o}.${a}.${s}-${c} <${o}.${a}.${+s + 1}-0` : l = `>=${o}.${a}.${s}-${c} <${o}.${+a + 1}.0-0` : l = `>=${o}.${a}.${s}-${c} <${+o + 1}.0.0-0`) : (_t("no pr"), o === "0" ? a === "0" ? l = `>=${o}.${a}.${s} <${o}.${a}.${+s + 1}-0` : l = `>=${o}.${a}.${s} <${o}.${+a + 1}.0-0` : l = `>=${o}.${a}.${s} <${+o + 1}.0.0-0`), _t("caret return", l), l;
      });
    },
    VB = (t, e) => (_t("replaceXRanges", t, e), t.split(/\s+/).map(n => $B(n, e)).join(" ")),
    $B = (t, e) => {
      t = t.trim();
      let n = e.loose ? ln[Wt.XRANGELOOSE] : ln[Wt.XRANGE];
      return t.replace(n, (r, i, o, a, s, c) => {
        if (_t("xRange", t, r, i, o, a, s, c), BB(o, a, s)) return t;
        let l = kt(o),
          d = l || kt(a),
          _ = d || kt(s),
          u = _;
        return i === "=" && u && (i = ""), c = e.includePrerelease ? "-0" : "", l ? i === ">" || i === "<" ? r = "<0.0.0-0" : r = "*" : i && u ? (d && (a = 0), s = 0, i === ">" ? (i = ">=", d ? (o = +o + 1, a = 0, s = 0) : (a = +a + 1, s = 0)) : i === "<=" && (i = "<", d ? o = +o + 1 : a = +a + 1), i === "<" && (c = "-0"), r = `${i + o}.${a}.${s}${c}`) : d ? r = `>=${o}.0.0${c} <${+o + 1}.0.0-0` : _ && (r = `>=${o}.${a}.0${c} <${o}.${+a + 1}.0-0`), _t("xRange return", r), r;
      });
    },
    WB = (t, e) => (_t("replaceStars", t, e), t.trim().replace(ln[Wt.STAR], "")),
    zB = (t, e) => (_t("replaceGTE0", t, e), t.trim().replace(ln[e.includePrerelease ? Wt.GTE0PRE : Wt.GTE0], "")),
    KB = t => (e, n, r, i, o, a, s, c, l, d, _, u) => (kt(r) ? n = "" : kt(i) ? n = `>=${r}.0.0${t ? "-0" : ""}` : kt(o) ? n = `>=${r}.${i}.0${t ? "-0" : ""}` : a ? n = `>=${n}` : n = `>=${n}${t ? "-0" : ""}`, kt(l) ? c = "" : kt(d) ? c = `<${+l + 1}.0.0-0` : kt(_) ? c = `<${l}.${+d + 1}.0-0` : u ? c = `<=${l}.${d}.${_}-${u}` : t ? c = `<${l}.${d}.${+_ + 1}-0` : c = `<=${c}`, `${n} ${c}`.trim()),
    QB = (t, e, n) => {
      for (let r = 0; r < t.length; r++) if (!t[r].test(e)) return !1;
      if (e.prerelease.length && !n.includePrerelease) {
        for (let r = 0; r < t.length; r++) if (_t(t[r].semver), t[r].semver !== ig.ANY && t[r].semver.prerelease.length > 0) {
          let i = t[r].semver;
          if (i.major === e.major && i.minor === e.minor && i.patch === e.patch) return !0;
        }
        return !1;
      }
      return !0;
    };
});
var UT = f((gQ, FT) => {
  "use strict";

  var XB = ng(),
    ZB = (t, e, n) => {
      try {
        e = new XB(e, n);
      } catch {
        return !1;
      }
      return e.test(t);
    };
  FT.exports = ZB;
});
var qT = f(On => {
  "use strict";

  var jB = On && On.__createBinding || (Object.create ? (function (t, e, n, r) {
      r === void 0 && (r = n);
      var i = Object.getOwnPropertyDescriptor(e, n);
      (!i || ("get" in i ? !e.__esModule : i.writable || i.configurable)) && (i = {
        enumerable: !0,
        get: function () {
          return e[n];
        }
      }), Object.defineProperty(t, r, i);
    }) : (function (t, e, n, r) {
      r === void 0 && (r = n), t[r] = e[n];
    })),
    og = On && On.__exportStar || function (t, e) {
      for (var n in t) n !== "default" && !Object.prototype.hasOwnProperty.call(e, n) && jB(e, t, n);
    };
  Object.defineProperty(On, "__esModule", {
    value: !0
  });
  On.DiagnosticPullMode = On.vsdiag = void 0;
  og(Re(), On);
  og(qe(), On);
  var BT = gp();
  Object.defineProperty(On, "vsdiag", {
    enumerable: !0,
    get: function () {
      return BT.vsdiag;
    }
  });
  Object.defineProperty(On, "DiagnosticPullMode", {
    enumerable: !0,
    get: function () {
      return BT.DiagnosticPullMode;
    }
  });
  og(Wm(), On);
});