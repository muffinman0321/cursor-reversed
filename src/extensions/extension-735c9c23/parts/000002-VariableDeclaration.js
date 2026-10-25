var Ou = E((lb, Pu) => {
  "use strict";

  var vA = bt(),
    RA = Vr(),
    wA = ne(),
    kA = (r, e, t) => {
      if (!RA.RELEASE_TYPES.includes(e)) return null;
      let n = PA(r, t);
      return n && OA(n, e);
    },
    PA = (r, e) => {
      let t = r instanceof wA ? r.version : r;
      return vA(t, e);
    },
    OA = (r, e) => {
      if (bA(e)) return r.version;
      switch (r.prerelease = [], e) {
        case "major":
          r.minor = 0, r.patch = 0;
          break;
        case "minor":
          r.patch = 0;
          break;
      }
      return r.format();
    },
    bA = r => r.startsWith("pre");
  Pu.exports = kA;
});
var Nu = E((db, bu) => {
  "use strict";

  var Xa = class {
    constructor() {
      this.max = 1e3, this.map = new Map();
    }
    get(e) {
      let t = this.map.get(e);
      if (t !== void 0) return this.map.delete(e), this.map.set(e, t), t;
    }
    delete(e) {
      return this.map.delete(e);
    }
    set(e, t) {
      if (!this.delete(e) && t !== void 0) {
        if (this.map.size >= this.max) {
          let o = this.map.keys().next().value;
          this.delete(o);
        }
        this.map.set(e, t);
      }
      return this;
    }
  };
  bu.exports = Xa;
});
var Ue = E((ub, xu) => {
  "use strict";

  var NA = /\s+/g,
    Za = class r {
      constructor(e, t) {
        if (t = DA(t), e instanceof r) return e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease ? e : new r(e.raw, t);
        if (e instanceof ec) return this.raw = e.value, this.set = [[e]], this.formatted = void 0, this;
        if (this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease, this.raw = e.trim().replace(NA, " "), this.set = this.raw.split("||").map(n => this.parseRange(n.trim())).filter(n => n.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
        if (this.set.length > 1) {
          let n = this.set[0];
          if (this.set = this.set.filter(o => !Du(o[0])), this.set.length === 0) this.set = [n];else if (this.set.length > 1) {
            for (let o of this.set) if (o.length === 1 && VA(o[0])) {
              this.set = [o];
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
            let t = this.set[e];
            for (let n = 0; n < t.length; n++) n > 0 && (this.formatted += " "), this.formatted += t[n].toString().trim();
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
        e = e.replace(GA, "");
        let n = ((this.options.includePrerelease && BA) | (this.options.loose && qA)) + ":" + e,
          o = Mu.get(n);
        if (o) return o;
        let i = this.options.loose,
          s = i ? Ce[oe.HYPHENRANGELOOSE] : Ce[oe.HYPHENRANGE];
        e = e.replace(s, ey(this.options.includePrerelease)), L("hyphen replace", e), e = e.replace(Ce[oe.COMPARATORTRIM], LA), L("comparator trim", e), e = e.replace(Ce[oe.TILDETRIM], FA), L("tilde trim", e), e = e.replace(Ce[oe.CARETTRIM], HA), L("caret trim", e);
        let a = e.split(" ").map(u => $A(u, this.options)).join(" ").split(/\s+/).map(u => ZA(u, this.options));
        i && (a = a.filter(u => (L("loose invalid filter", u, this.options), !!u.match(Ce[oe.COMPARATORLOOSE])))), L("range list", a);
        let c = new Map(),
          l = a.map(u => new ec(u, this.options));
        for (let u of l) {
          if (Du(u)) return [u];
          c.set(u.value, u);
        }
        c.size > 1 && c.has("") && c.delete("");
        let d = [...c.values()];
        return Mu.set(n, d), d;
      }
      intersects(e, t) {
        if (!(e instanceof r)) throw new TypeError("a Range is required");
        return this.set.some(n => Uu(n, t) && e.set.some(o => Uu(o, t) && n.every(i => o.every(s => i.intersects(s, t)))));
      }
      test(e) {
        if (!e) return !1;
        if (typeof e == "string") try {
          e = new UA(e, this.options);
        } catch {
          return !1;
        }
        for (let t = 0; t < this.set.length; t++) if (ty(this.set[t], e, this.options)) return !0;
        return !1;
      }
    };
  xu.exports = Za;
  var MA = Nu(),
    Mu = new MA(),
    DA = fi(),
    ec = $n(),
    L = Gn(),
    UA = ne(),
    {
      safeRe: Ce,
      src: xA,
      t: oe,
      comparatorTrimReplace: LA,
      tildeTrimReplace: FA,
      caretTrimReplace: HA
    } = $r(),
    {
      FLAG_INCLUDE_PRERELEASE: BA,
      FLAG_LOOSE: qA
    } = Vr(),
    GA = new RegExp(xA[oe.BUILD], "g"),
    Du = r => r.value === "<0.0.0-0",
    VA = r => r.value === "",
    Uu = (r, e) => {
      let t = !0,
        n = r.slice(),
        o = n.pop();
      for (; t && n.length;) t = n.every(i => o.intersects(i, e)), o = n.pop();
      return t;
    },
    $A = (r, e) => (r = r.replace(Ce[oe.BUILD], ""), L("comp", r, e), r = jA(r, e), L("caret", r), r = zA(r, e), L("tildes", r), r = QA(r, e), L("xrange", r), r = XA(r, e), L("stars", r), r),
    Y = r => !r || r.toLowerCase() === "x" || r === "*",
    KA = (r, e, t) => Y(r) && !Y(e) || Y(e) && t && !Y(t),
    zA = (r, e) => r.trim().split(/\s+/).map(t => YA(t, e)).join(" "),
    YA = (r, e) => {
      let t = e.loose ? Ce[oe.TILDELOOSE] : Ce[oe.TILDE],
        n = e.includePrerelease ? "-0" : "";
      return r.replace(t, (o, i, s, a, c) => {
        L("tilde", r, o, i, s, a, c);
        let l;
        return Y(i) ? l = "" : Y(s) ? l = `>=${i}.0.0${n} <${+i + 1}.0.0-0` : Y(a) ? l = `>=${i}.${s}.0${n} <${i}.${+s + 1}.0-0` : c ? (L("replaceTilde pr", c), l = `>=${i}.${s}.${a}-${c} <${i}.${+s + 1}.0-0`) : l = `>=${i}.${s}.${a} <${i}.${+s + 1}.0-0`, L("tilde return", l), l;
      });
    },
    jA = (r, e) => r.trim().split(/\s+/).map(t => WA(t, e)).join(" "),
    WA = (r, e) => {
      L("caret", r, e);
      let t = e.loose ? Ce[oe.CARETLOOSE] : Ce[oe.CARET],
        n = e.includePrerelease ? "-0" : "";
      return r.replace(t, (o, i, s, a, c) => {
        L("caret", r, o, i, s, a, c);
        let l;
        return Y(i) ? l = "" : Y(s) ? l = `>=${i}.0.0${n} <${+i + 1}.0.0-0` : Y(a) ? i === "0" ? l = `>=${i}.${s}.0${n} <${i}.${+s + 1}.0-0` : l = `>=${i}.${s}.0${n} <${+i + 1}.0.0-0` : c ? (L("replaceCaret pr", c), i === "0" ? s === "0" ? l = `>=${i}.${s}.${a}-${c} <${i}.${s}.${+a + 1}-0` : l = `>=${i}.${s}.${a}-${c} <${i}.${+s + 1}.0-0` : l = `>=${i}.${s}.${a}-${c} <${+i + 1}.0.0-0`) : (L("no pr"), i === "0" ? s === "0" ? l = `>=${i}.${s}.${a} <${i}.${s}.${+a + 1}-0` : l = `>=${i}.${s}.${a} <${i}.${+s + 1}.0-0` : l = `>=${i}.${s}.${a} <${+i + 1}.0.0-0`), L("caret return", l), l;
      });
    },
    QA = (r, e) => (L("replaceXRanges", r, e), r.split(/\s+/).map(t => JA(t, e)).join(" ")),
    JA = (r, e) => {
      r = r.trim();
      let t = e.loose ? Ce[oe.XRANGELOOSE] : Ce[oe.XRANGE];
      return r.replace(t, (n, o, i, s, a, c) => {
        if (L("xRange", r, n, o, i, s, a, c), KA(i, s, a)) return r;
        let l = Y(i),
          d = l || Y(s),
          u = d || Y(a),
          g = u;
        return o === "=" && g && (o = ""), c = e.includePrerelease ? "-0" : "", l ? o === ">" || o === "<" ? n = "<0.0.0-0" : n = "*" : o && g ? (d && (s = 0), a = 0, o === ">" ? (o = ">=", d ? (i = +i + 1, s = 0, a = 0) : (s = +s + 1, a = 0)) : o === "<=" && (o = "<", d ? i = +i + 1 : s = +s + 1), o === "<" && (c = "-0"), n = `${o + i}.${s}.${a}${c}`) : d ? n = `>=${i}.0.0${c} <${+i + 1}.0.0-0` : u && (n = `>=${i}.${s}.0${c} <${i}.${+s + 1}.0-0`), L("xRange return", n), n;
      });
    },
    XA = (r, e) => (L("replaceStars", r, e), r.trim().replace(Ce[oe.STAR], "")),
    ZA = (r, e) => (L("replaceGTE0", r, e), r.trim().replace(Ce[e.includePrerelease ? oe.GTE0PRE : oe.GTE0], "")),
    ey = r => (e, t, n, o, i, s, a, c, l, d, u, g) => (Y(n) ? t = "" : Y(o) ? t = `>=${n}.0.0${r ? "-0" : ""}` : Y(i) ? t = `>=${n}.${o}.0${r ? "-0" : ""}` : s ? t = `>=${t}` : t = `>=${t}${r ? "-0" : ""}`, Y(l) ? c = "" : Y(d) ? c = `<${+l + 1}.0.0-0` : Y(u) ? c = `<${l}.${+d + 1}.0-0` : g ? c = `<=${l}.${d}.${u}-${g}` : r ? c = `<${l}.${d}.${+u + 1}-0` : c = `<=${c}`, `${t} ${c}`.trim()),
    ty = (r, e, t) => {
      for (let n = 0; n < r.length; n++) if (!r[n].test(e)) return !1;
      if (e.prerelease.length && !t.includePrerelease) {
        for (let n = 0; n < r.length; n++) if (L(r[n].semver), r[n].semver !== ec.ANY && r[n].semver.prerelease.length > 0) {
          let o = r[n].semver;
          if (o.major === e.major && o.minor === e.minor && o.patch === e.patch) return !0;
        }
        return !1;
      }
      return !0;
    };
});
var $n = E((hb, Gu) => {
  "use strict";

  var Kn = Symbol("SemVer ANY"),
    nc = class r {
      static get ANY() {
        return Kn;
      }
      constructor(e, t) {
        if (t = Lu(t), e instanceof r) {
          if (e.loose === !!t.loose) return e;
          e = e.value;
        }
        e = e.trim().split(/\s+/).join(" "), rc("comparator", e, t), this.options = t, this.loose = !!t.loose, this.parse(e), this.semver === Kn ? this.value = "" : this.value = this.operator + this.semver.version, rc("comp", this);
      }
      parse(e) {
        let t = this.options.loose ? Fu[Hu.COMPARATORLOOSE] : Fu[Hu.COMPARATOR],
          n = e.match(t);
        if (!n) throw new TypeError(`Invalid comparator: ${e}`);
        this.operator = n[1] !== void 0 ? n[1] : "", this.operator === "=" && (this.operator = ""), n[2] ? this.semver = new Bu(n[2], this.options.loose) : this.semver = Kn;
      }
      toString() {
        return this.value;
      }
      test(e) {
        if (rc("Comparator.test", e, this.options.loose), this.semver === Kn || e === Kn) return !0;
        if (typeof e == "string") try {
          e = new Bu(e, this.options);
        } catch {
          return !1;
        }
        return tc(e, this.operator, this.semver, this.options);
      }
      intersects(e, t) {
        if (!(e instanceof r)) throw new TypeError("a Comparator is required");
        return this.operator === "" ? this.value === "" ? !0 : new qu(e.value, t).test(this.value) : e.operator === "" ? e.value === "" ? !0 : new qu(this.value, t).test(e.semver) : (t = Lu(t), t.includePrerelease && (this.value === "<0.0.0-0" || e.value === "<0.0.0-0") || !t.includePrerelease && (this.value.startsWith("<0.0.0") || e.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && e.operator.startsWith(">") || this.operator.startsWith("<") && e.operator.startsWith("<") || this.semver.version === e.semver.version && this.operator.includes("=") && e.operator.includes("=") || tc(this.semver, "<", e.semver, t) && this.operator.startsWith(">") && e.operator.startsWith("<") || tc(this.semver, ">", e.semver, t) && this.operator.startsWith("<") && e.operator.startsWith(">")));
      }
    };
  Gu.exports = nc;
  var Lu = fi(),
    {
      safeRe: Fu,
      t: Hu
    } = $r(),
    tc = Ja(),
    rc = Gn(),
    Bu = ne(),
    qu = Ue();
});
var zn = E((pb, Vu) => {
  "use strict";

  var ry = Ue(),
    ny = (r, e, t) => {
      try {
        e = new ry(e, t);
      } catch {
        return !1;
      }
      return e.test(r);
    };
  Vu.exports = ny;
});
var Ku = E((mb, $u) => {
  "use strict";

  var oy = Ue(),
    iy = (r, e) => new oy(r, e).set.map(t => t.map(n => n.value).join(" ").trim().split(" "));
  $u.exports = iy;
});
var Yu = E((fb, zu) => {
  "use strict";

  var sy = ne(),
    ay = Ue(),
    cy = (r, e, t) => {
      let n = null,
        o = null,
        i = null;
      try {
        i = new ay(e, t);
      } catch {
        return null;
      }
      return r.forEach(s => {
        i.test(s) && (!n || o.compare(s) === -1) && (n = s, o = new sy(n, t));
      }), n;
    };
  zu.exports = cy;
});
var Wu = E((gb, ju) => {
  "use strict";

  var ly = ne(),
    dy = Ue(),
    uy = (r, e, t) => {
      let n = null,
        o = null,
        i = null;
      try {
        i = new dy(e, t);
      } catch {
        return null;
      }
      return r.forEach(s => {
        i.test(s) && (!n || o.compare(s) === 1) && (n = s, o = new ly(n, t));
      }), n;
    };
  ju.exports = uy;
});
var Xu = E((Eb, Ju) => {
  "use strict";

  var oc = ne(),
    hy = Ue(),
    Qu = Vn(),
    py = (r, e) => {
      r = new hy(r, e);
      let t = new oc("0.0.0");
      if (r.test(t) || (t = new oc("0.0.0-0"), r.test(t))) return t;
      t = null;
      for (let n = 0; n < r.set.length; ++n) {
        let o = r.set[n],
          i = null;
        o.forEach(s => {
          let a = new oc(s.semver.version);
          switch (s.operator) {
            case ">":
              a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
            case "":
            case ">=":
              (!i || Qu(a, i)) && (i = a);
              break;
            case "<":
            case "<=":
              break;
            default:
              throw new Error(`Unexpected operation: ${s.operator}`);
          }
        }), i && (!t || Qu(t, i)) && (t = i);
      }
      return t && r.test(t) ? t : null;
    };
  Ju.exports = py;
});
var eh = E((Ab, Zu) => {
  "use strict";

  var my = Ue(),
    fy = (r, e) => {
      try {
        return new my(r, e).range || "*";
      } catch {
        return null;
      }
    };
  Zu.exports = fy;
});
var Ri = E((yb, oh) => {
  "use strict";

  var gy = ne(),
    nh = $n(),
    {
      ANY: Ey
    } = nh,
    Ay = Ue(),
    yy = zn(),
    th = Vn(),
    rh = Ci(),
    Ty = Ii(),
    Cy = Si(),
    Sy = (r, e, t, n) => {
      r = new gy(r, n), e = new Ay(e, n);
      let o, i, s, a, c;
      switch (t) {
        case ">":
          o = th, i = Ty, s = rh, a = ">", c = ">=";
          break;
        case "<":
          o = rh, i = Cy, s = th, a = "<", c = "<=";
          break;
        default:
          throw new TypeError('Must provide a hilo val of "<" or ">"');
      }
      if (yy(r, e, n)) return !1;
      for (let l = 0; l < e.set.length; ++l) {
        let d = e.set[l],
          u = null,
          g = null;
        if (d.forEach(m => {
          m.semver === Ey && (m = new nh(">=0.0.0")), u = u || m, g = g || m, o(m.semver, u.semver, n) ? u = m : s(m.semver, g.semver, n) && (g = m);
        }), u.operator === a || u.operator === c || (!g.operator || g.operator === a) && i(r, g.semver)) return !1;
        if (g.operator === c && s(r, g.semver)) return !1;
      }
      return !0;
    };
  oh.exports = Sy;
});
var sh = E((Tb, ih) => {
  "use strict";

  var Iy = Ri(),
    _y = (r, e, t) => Iy(r, e, ">", t);
  ih.exports = _y;
});
var ch = E((Cb, ah) => {
  "use strict";

  var vy = Ri(),
    Ry = (r, e, t) => vy(r, e, "<", t);
  ah.exports = Ry;
});
var uh = E((Sb, dh) => {
  "use strict";

  var lh = Ue(),
    wy = (r, e, t) => (r = new lh(r, t), e = new lh(e, t), r.intersects(e, t));
  dh.exports = wy;
});
var ph = E((Ib, hh) => {
  "use strict";

  var ky = zn(),
    Py = De();
  hh.exports = (r, e, t) => {
    let n = [],
      o = null,
      i = null,
      s = r.sort((d, u) => Py(d, u, t));
    for (let d of s) ky(d, e, t) ? (i = d, o || (o = d)) : (i && n.push([o, i]), i = null, o = null);
    o && n.push([o, null]);
    let a = [];
    for (let [d, u] of n) d === u ? a.push(d) : !u && d === s[0] ? a.push("*") : u ? d === s[0] ? a.push(`<=${u}`) : a.push(`${d} - ${u}`) : a.push(`>=${d}`);
    let c = a.join(" || "),
      l = typeof e.raw == "string" ? e.raw : String(e);
    return c.length < l.length ? c : e;
  };
});
var yh = E((_b, Ah) => {
  "use strict";

  var mh = Ue(),
    ac = $n(),
    {
      ANY: ic
    } = ac,
    sc = zn(),
    cc = De(),
    Oy = (r, e, t = {}) => {
      if (r === e) return !0;
      r = new mh(r, t), e = new mh(e, t);
      let n = !1;
      e: for (let o of r.set) {
        for (let i of e.set) {
          let s = Ny(o, i, t);
          if (n = n || s !== null, s) continue e;
        }
        if (n) return !1;
      }
      return !0;
    },
    by = [new ac(">=0.0.0-0")],
    fh = [new ac(">=0.0.0")],
    Ny = (r, e, t) => {
      if (r === e) return !0;
      if (r.length === 1 && r[0].semver === ic) {
        if (e.length === 1 && e[0].semver === ic) return !0;
        t.includePrerelease ? r = by : r = fh;
      }
      if (e.length === 1 && e[0].semver === ic) {
        if (t.includePrerelease) return !0;
        e = fh;
      }
      let n = new Set(),
        o,
        i;
      for (let m of r) m.operator === ">" || m.operator === ">=" ? o = gh(o, m, t) : m.operator === "<" || m.operator === "<=" ? i = Eh(i, m, t) : n.add(m.semver);
      if (n.size > 1) return null;
      let s;
      if (o && i) {
        if (s = cc(o.semver, i.semver, t), s > 0) return null;
        if (s === 0 && (o.operator !== ">=" || i.operator !== "<=")) return null;
      }
      for (let m of n) {
        if (o && !sc(m, String(o), t) || i && !sc(m, String(i), t)) return null;
        for (let A of e) if (!sc(m, String(A), t)) return !1;
        return !0;
      }
      let a,
        c,
        l,
        d,
        u = i && !t.includePrerelease && i.semver.prerelease.length ? i.semver : !1,
        g = o && !t.includePrerelease && o.semver.prerelease.length ? o.semver : !1;
      u && u.prerelease.length === 1 && i.operator === "<" && u.prerelease[0] === 0 && (u = !1);
      for (let m of e) {
        if (d = d || m.operator === ">" || m.operator === ">=", l = l || m.operator === "<" || m.operator === "<=", o) {
          if (g && m.semver.prerelease && m.semver.prerelease.length && m.semver.major === g.major && m.semver.minor === g.minor && m.semver.patch === g.patch && (g = !1), m.operator === ">" || m.operator === ">=") {
            if (a = gh(o, m, t), a === m && a !== o) return !1;
          } else if (o.operator === ">=" && !m.test(o.semver)) return !1;
        }
        if (i) {
          if (u && m.semver.prerelease && m.semver.prerelease.length && m.semver.major === u.major && m.semver.minor === u.minor && m.semver.patch === u.patch && (u = !1), m.operator === "<" || m.operator === "<=") {
            if (c = Eh(i, m, t), c === m && c !== i) return !1;
          } else if (i.operator === "<=" && !m.test(i.semver)) return !1;
        }
        if (!m.operator && (i || o) && s !== 0) return !1;
      }
      return !(o && l && !i && s !== 0 || i && d && !o && s !== 0 || g || u);
    },
    gh = (r, e, t) => {
      if (!r) return e;
      let n = cc(r.semver, e.semver, t);
      return n > 0 ? r : n < 0 || e.operator === ">" && r.operator === ">=" ? e : r;
    },
    Eh = (r, e, t) => {
      if (!r) return e;
      let n = cc(r.semver, e.semver, t);
      return n < 0 ? r : n > 0 || e.operator === "<" && r.operator === "<=" ? e : r;
    };
  Ah.exports = Oy;
});
var wi = E((vb, Sh) => {
  "use strict";

  var lc = $r(),
    Th = Vr(),
    My = ne(),
    Ch = za(),
    Dy = bt(),
    Uy = Kd(),
    xy = Yd(),
    Ly = Qd(),
    Fy = Zd(),
    Hy = tu(),
    By = nu(),
    qy = iu(),
    Gy = au(),
    Vy = De(),
    $y = uu(),
    Ky = pu(),
    zy = Ti(),
    Yy = Eu(),
    jy = yu(),
    Wy = Vn(),
    Qy = Ci(),
    Jy = Wa(),
    Xy = Qa(),
    Zy = Si(),
    eT = Ii(),
    tT = Ja(),
    rT = ku(),
    nT = Ou(),
    oT = $n(),
    iT = Ue(),
    sT = zn(),
    aT = Ku(),
    cT = Yu(),
    lT = Wu(),
    dT = Xu(),
    uT = eh(),
    hT = Ri(),
    pT = sh(),
    mT = ch(),
    fT = uh(),
    gT = ph(),
    ET = yh();
  Sh.exports = {
    parse: Dy,
    valid: Uy,
    clean: xy,
    inc: Ly,
    diff: Fy,
    major: Hy,
    minor: By,
    patch: qy,
    prerelease: Gy,
    compare: Vy,
    rcompare: $y,
    compareLoose: Ky,
    compareBuild: zy,
    sort: Yy,
    rsort: jy,
    gt: Wy,
    lt: Qy,
    eq: Jy,
    neq: Xy,
    gte: Zy,
    lte: eT,
    cmp: tT,
    coerce: rT,
    truncate: nT,
    Comparator: oT,
    Range: iT,
    satisfies: sT,
    toComparators: aT,
    maxSatisfying: cT,
    minSatisfying: lT,
    minVersion: dT,
    validRange: uT,
    outside: hT,
    gtr: pT,
    ltr: mT,
    intersects: fT,
    simplifyRange: gT,
    subset: ET,
    SemVer: My,
    re: lc.re,
    src: lc.src,
    tokens: lc.t,
    SEMVER_SPEC_VERSION: Th.SEMVER_SPEC_VERSION,
    RELEASE_TYPES: Th.RELEASE_TYPES,
    compareIdentifiers: Ch.compareIdentifiers,
    rcompareIdentifiers: Ch.rcompareIdentifiers
  };
});
var _h = E((Rb, Ih) => {
  var AT = wi();
  Ih.exports = AT.satisfies(process.version, ">=15.7.0");
});
var Rh = E((wb, vh) => {
  var yT = wi();
  vh.exports = yT.satisfies(process.version, ">=16.9.0");
});
var dc = E((kb, wh) => {
  var TT = _h(),
    CT = Rh(),
    ST = {
      ec: ["ES256", "ES384", "ES512"],
      rsa: ["RS256", "PS256", "RS384", "PS384", "RS512", "PS512"],
      "rsa-pss": ["PS256", "PS384", "PS512"]
    },
    IT = {
      ES256: "prime256v1",
      ES384: "secp384r1",
      ES512: "secp521r1"
    };
  wh.exports = function (r, e) {
    if (!r || !e) return;
    let t = e.asymmetricKeyType;
    if (!t) return;
    let n = ST[t];
    if (!n) throw new Error(`Unknown key type "${t}".`);
    if (!n.includes(r)) throw new Error(`"alg" parameter for "${t}" key type must be one of: ${n.join(", ")}.`);
    if (TT) switch (t) {
      case "ec":
        let o = e.asymmetricKeyDetails.namedCurve,
          i = IT[r];
        if (o !== i) throw new Error(`"alg" parameter "${r}" requires curve "${i}".`);
        break;
      case "rsa-pss":
        if (CT) {
          let s = parseInt(r.slice(-3), 10),
            {
              hashAlgorithm: a,
              mgf1HashAlgorithm: c,
              saltLength: l
            } = e.asymmetricKeyDetails;
          if (a !== `sha${s}` || c !== a) throw new Error(`Invalid key for this operation, its RSA-PSS parameters do not meet the requirements of "alg" ${r}.`);
          if (l !== void 0 && l > s >> 3) throw new Error(`Invalid key for this operation, its RSA-PSS parameter saltLength does not meet the requirements of "alg" ${r}.`);
        }
        break;
    }
  };
});
var uc = E((Pb, kh) => {
  var _T = wi();
  kh.exports = _T.satisfies(process.version, "^6.12.0 || >=8.0.0");
});
var bh = E((Ob, Oh) => {
  var x = qn(),
    vT = qa(),
    Ph = Ga(),
    RT = Ba(),
    wT = Va(),
    kT = dc(),
    PT = uc(),
    OT = di(),
    {
      KeyObject: bT,
      createSecretKey: NT,
      createPublicKey: MT
    } = require("crypto"),
    hc = ["RS256", "RS384", "RS512"],
    DT = ["ES256", "ES384", "ES512"],
    pc = ["RS256", "RS384", "RS512"],
    UT = ["HS256", "HS384", "HS512"];
  PT && (hc.splice(hc.length, 0, "PS256", "PS384", "PS512"), pc.splice(pc.length, 0, "PS256", "PS384", "PS512"));
  Oh.exports = function (r, e, t, n) {
    typeof t == "function" && !n && (n = t, t = {}), t || (t = {}), t = Object.assign({}, t);
    let o;
    if (n ? o = n : o = function (d, u) {
      if (d) throw d;
      return u;
    }, t.clockTimestamp && typeof t.clockTimestamp != "number") return o(new x("clockTimestamp must be a number"));
    if (t.nonce !== void 0 && (typeof t.nonce != "string" || t.nonce.trim() === "")) return o(new x("nonce must be a non-empty string"));
    if (t.allowInvalidAsymmetricKeyTypes !== void 0 && typeof t.allowInvalidAsymmetricKeyTypes != "boolean") return o(new x("allowInvalidAsymmetricKeyTypes must be a boolean"));
    let i = t.clockTimestamp || Math.floor(Date.now() / 1e3);
    if (!r) return o(new x("jwt must be provided"));
    if (typeof r != "string") return o(new x("jwt must be a string"));
    let s = r.split(".");
    if (s.length !== 3) return o(new x("jwt malformed"));
    let a;
    try {
      a = RT(r, {
        complete: !0
      });
    } catch (d) {
      return o(d);
    }
    if (!a) return o(new x("invalid token"));
    let c = a.header,
      l;
    if (typeof e == "function") {
      if (!n) return o(new x("verify must be called asynchronous if secret or public key is provided as a callback"));
      l = e;
    } else l = function (d, u) {
      return u(null, e);
    };
    return l(c, function (d, u) {
      if (d) return o(new x("error in secret or public key callback: " + d.message));
      let g = s[2].trim() !== "";
      if (!g && u) return o(new x("jwt signature is required"));
      if (g && !u) return o(new x("secret or public key must be provided"));
      if (!g && !t.algorithms) return o(new x('please specify "none" in "algorithms" to verify unsigned tokens'));
      if (u != null && !(u instanceof bT)) try {
        u = MT(u);
      } catch {
        try {
          u = NT(typeof u == "string" ? Buffer.from(u) : u);
        } catch {
          return o(new x("secretOrPublicKey is not valid key material"));
        }
      }
      if (t.algorithms || (u.type === "secret" ? t.algorithms = UT : ["rsa", "rsa-pss"].includes(u.asymmetricKeyType) ? t.algorithms = pc : u.asymmetricKeyType === "ec" ? t.algorithms = DT : t.algorithms = hc), t.algorithms.indexOf(a.header.alg) === -1) return o(new x("invalid algorithm"));
      if (c.alg.startsWith("HS") && u.type !== "secret") return o(new x(`secretOrPublicKey must be a symmetric key when using ${c.alg}`));
      if (/^(?:RS|PS|ES)/.test(c.alg) && u.type !== "public") return o(new x(`secretOrPublicKey must be an asymmetric key when using ${c.alg}`));
      if (!t.allowInvalidAsymmetricKeyTypes) try {
        kT(c.alg, u);
      } catch (C) {
        return o(C);
      }
      let m;
      try {
        m = OT.verify(r, a.header.alg, u);
      } catch (C) {
        return o(C);
      }
      if (!m) return o(new x("invalid signature"));
      let A = a.payload;
      if (typeof A.nbf < "u" && !t.ignoreNotBefore) {
        if (typeof A.nbf != "number") return o(new x("invalid nbf value"));
        if (A.nbf > i + (t.clockTolerance || 0)) return o(new vT("jwt not active", new Date(A.nbf * 1e3)));
      }
      if (typeof A.exp < "u" && !t.ignoreExpiration) {
        if (typeof A.exp != "number") return o(new x("invalid exp value"));
        if (i >= A.exp + (t.clockTolerance || 0)) return o(new Ph("jwt expired", new Date(A.exp * 1e3)));
      }
      if (t.audience) {
        let C = Array.isArray(t.audience) ? t.audience : [t.audience];
        if (!(Array.isArray(A.aud) ? A.aud : [A.aud]).some(function (F) {
          return C.some(function (j) {
            return j instanceof RegExp ? j.test(F) : j === F;
          });
        })) return o(new x("jwt audience invalid. expected: " + C.join(" or ")));
      }
      if (t.issuer && (typeof t.issuer == "string" && A.iss !== t.issuer || Array.isArray(t.issuer) && t.issuer.indexOf(A.iss) === -1)) return o(new x("jwt issuer invalid. expected: " + t.issuer));
      if (t.subject && A.sub !== t.subject) return o(new x("jwt subject invalid. expected: " + t.subject));
      if (t.jwtid && A.jti !== t.jwtid) return o(new x("jwt jwtid invalid. expected: " + t.jwtid));
      if (t.nonce && A.nonce !== t.nonce) return o(new x("jwt nonce invalid. expected: " + t.nonce));
      if (t.maxAge) {
        if (typeof A.iat != "number") return o(new x("iat required when maxAge is specified"));
        let C = wT(t.maxAge, A.iat);
        if (typeof C > "u") return o(new x('"maxAge" should be a number of seconds or string representing a timespan eg: "1d", "20h", 60'));
        if (i >= C + (t.clockTolerance || 0)) return o(new Ph("maxAge exceeded", new Date(C * 1e3)));
      }
      if (t.complete === !0) {
        let C = a.signature;
        return o(null, {
          header: c,
          payload: A,
          signature: C
        });
      }
      return o(null, A);
    });
  };
});
var Lh = E((bb, xh) => {
  var Nh = 1 / 0,
    Dh = 9007199254740991,
    xT = 17976931348623157e292,
    Mh = NaN,
    LT = "[object Arguments]",
    FT = "[object Function]",
    HT = "[object GeneratorFunction]",
    BT = "[object String]",
    qT = "[object Symbol]",
    GT = /^\s+|\s+$/g,
    VT = /^[-+]0x[0-9a-f]+$/i,
    $T = /^0b[01]+$/i,
    KT = /^0o[0-7]+$/i,
    zT = /^(?:0|[1-9]\d*)$/,
    YT = parseInt;
  function jT(r, e) {
    for (var t = -1, n = r ? r.length : 0, o = Array(n); ++t < n;) o[t] = e(r[t], t, r);
    return o;
  }
  function WT(r, e, t, n) {
    for (var o = r.length, i = t + (n ? 1 : -1); n ? i-- : ++i < o;) if (e(r[i], i, r)) return i;
    return -1;
  }
  function QT(r, e, t) {
    if (e !== e) return WT(r, JT, t);
    for (var n = t - 1, o = r.length; ++n < o;) if (r[n] === e) return n;
    return -1;
  }
  function JT(r) {
    return r !== r;
  }
  function XT(r, e) {
    for (var t = -1, n = Array(r); ++t < r;) n[t] = e(t);
    return n;
  }
  function ZT(r, e) {
    return jT(e, function (t) {
      return r[t];
    });
  }
  function eC(r, e) {
    return function (t) {
      return r(e(t));
    };
  }
  var ki = Object.prototype,
    fc = ki.hasOwnProperty,
    Pi = ki.toString,
    tC = ki.propertyIsEnumerable,
    rC = eC(Object.keys, Object),
    nC = Math.max;
  function oC(r, e) {
    var t = Uh(r) || lC(r) ? XT(r.length, String) : [],
      n = t.length,
      o = !!n;
    for (var i in r) (e || fc.call(r, i)) && !(o && (i == "length" || sC(i, n))) && t.push(i);
    return t;
  }
  function iC(r) {
    if (!aC(r)) return rC(r);
    var e = [];
    for (var t in Object(r)) fc.call(r, t) && t != "constructor" && e.push(t);
    return e;
  }
  function sC(r, e) {
    return e = e ?? Dh, !!e && (typeof r == "number" || zT.test(r)) && r > -1 && r % 1 == 0 && r < e;
  }
  function aC(r) {
    var e = r && r.constructor,
      t = typeof e == "function" && e.prototype || ki;
    return r === t;
  }
  function cC(r, e, t, n) {
    r = gc(r) ? r : yC(r), t = t && !n ? gC(t) : 0;
    var o = r.length;
    return t < 0 && (t = nC(o + t, 0)), pC(r) ? t <= o && r.indexOf(e, t) > -1 : !!o && QT(r, e, t) > -1;
  }
  function lC(r) {
    return dC(r) && fc.call(r, "callee") && (!tC.call(r, "callee") || Pi.call(r) == LT);
  }
  var Uh = Array.isArray;
  function gc(r) {
    return r != null && hC(r.length) && !uC(r);
  }
  function dC(r) {
    return Ec(r) && gc(r);
  }
  function uC(r) {
    var e = mc(r) ? Pi.call(r) : "";
    return e == FT || e == HT;
  }
  function hC(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= Dh;
  }
  function mc(r) {
    var e = typeof r;
    return !!r && (e == "object" || e == "function");
  }
  function Ec(r) {
    return !!r && typeof r == "object";
  }
  function pC(r) {
    return typeof r == "string" || !Uh(r) && Ec(r) && Pi.call(r) == BT;
  }
  function mC(r) {
    return typeof r == "symbol" || Ec(r) && Pi.call(r) == qT;
  }
  function fC(r) {
    if (!r) return r === 0 ? r : 0;
    if (r = EC(r), r === Nh || r === -Nh) {
      var e = r < 0 ? -1 : 1;
      return e * xT;
    }
    return r === r ? r : 0;
  }
  function gC(r) {
    var e = fC(r),
      t = e % 1;
    return e === e ? t ? e - t : e : 0;
  }
  function EC(r) {
    if (typeof r == "number") return r;
    if (mC(r)) return Mh;
    if (mc(r)) {
      var e = typeof r.valueOf == "function" ? r.valueOf() : r;
      r = mc(e) ? e + "" : e;
    }
    if (typeof r != "string") return r === 0 ? r : +r;
    r = r.replace(GT, "");
    var t = $T.test(r);
    return t || KT.test(r) ? YT(r.slice(2), t ? 2 : 8) : VT.test(r) ? Mh : +r;
  }
  function AC(r) {
    return gc(r) ? oC(r) : iC(r);
  }
  function yC(r) {
    return r ? ZT(r, AC(r)) : [];
  }
  xh.exports = cC;
});
var Hh = E((Nb, Fh) => {
  var TC = "[object Boolean]",
    CC = Object.prototype,
    SC = CC.toString;
  function IC(r) {
    return r === !0 || r === !1 || _C(r) && SC.call(r) == TC;
  }
  function _C(r) {
    return !!r && typeof r == "object";
  }
  Fh.exports = IC;
});
var $h = E((Mb, Vh) => {
  var Bh = 1 / 0,
    vC = 17976931348623157e292,
    qh = NaN,
    RC = "[object Symbol]",
    wC = /^\s+|\s+$/g,
    kC = /^[-+]0x[0-9a-f]+$/i,
    PC = /^0b[01]+$/i,
    OC = /^0o[0-7]+$/i,
    bC = parseInt,
    NC = Object.prototype,
    MC = NC.toString;
  function DC(r) {
    return typeof r == "number" && r == FC(r);
  }
  function Gh(r) {
    var e = typeof r;
    return !!r && (e == "object" || e == "function");
  }
  function UC(r) {
    return !!r && typeof r == "object";
  }
  function xC(r) {
    return typeof r == "symbol" || UC(r) && MC.call(r) == RC;
  }
  function LC(r) {
    if (!r) return r === 0 ? r : 0;
    if (r = HC(r), r === Bh || r === -Bh) {
      var e = r < 0 ? -1 : 1;
      return e * vC;
    }
    return r === r ? r : 0;
  }
  function FC(r) {
    var e = LC(r),
      t = e % 1;
    return e === e ? t ? e - t : e : 0;
  }
  function HC(r) {
    if (typeof r == "number") return r;
    if (xC(r)) return qh;
    if (Gh(r)) {
      var e = typeof r.valueOf == "function" ? r.valueOf() : r;
      r = Gh(e) ? e + "" : e;
    }
    if (typeof r != "string") return r === 0 ? r : +r;
    r = r.replace(wC, "");
    var t = PC.test(r);
    return t || OC.test(r) ? bC(r.slice(2), t ? 2 : 8) : kC.test(r) ? qh : +r;
  }
  Vh.exports = DC;
});
var zh = E((Db, Kh) => {
  var BC = "[object Number]",
    qC = Object.prototype,
    GC = qC.toString;
  function VC(r) {
    return !!r && typeof r == "object";
  }
  function $C(r) {
    return typeof r == "number" || VC(r) && GC.call(r) == BC;
  }
  Kh.exports = $C;
});
var Qh = E((Ub, Wh) => {
  var KC = "[object Object]";
  function zC(r) {
    var e = !1;
    if (r != null && typeof r.toString != "function") try {
      e = !!(r + "");
    } catch {}
    return e;
  }
  function YC(r, e) {
    return function (t) {
      return r(e(t));
    };
  }
  var jC = Function.prototype,
    Yh = Object.prototype,
    jh = jC.toString,
    WC = Yh.hasOwnProperty,
    QC = jh.call(Object),
    JC = Yh.toString,
    XC = YC(Object.getPrototypeOf, Object);
  function ZC(r) {
    return !!r && typeof r == "object";
  }
  function eS(r) {
    if (!ZC(r) || JC.call(r) != KC || zC(r)) return !1;
    var e = XC(r);
    if (e === null) return !0;
    var t = WC.call(e, "constructor") && e.constructor;
    return typeof t == "function" && t instanceof t && jh.call(t) == QC;
  }
  Wh.exports = eS;
});
var Xh = E((xb, Jh) => {
  var tS = "[object String]",
    rS = Object.prototype,
    nS = rS.toString,
    oS = Array.isArray;
  function iS(r) {
    return !!r && typeof r == "object";
  }
  function sS(r) {
    return typeof r == "string" || !oS(r) && iS(r) && nS.call(r) == tS;
  }
  Jh.exports = sS;
});
var np = E((Lb, rp) => {
  var aS = "Expected a function",
    Zh = 1 / 0,
    cS = 17976931348623157e292,
    ep = NaN,
    lS = "[object Symbol]",
    dS = /^\s+|\s+$/g,
    uS = /^[-+]0x[0-9a-f]+$/i,
    hS = /^0b[01]+$/i,
    pS = /^0o[0-7]+$/i,
    mS = parseInt,
    fS = Object.prototype,
    gS = fS.toString;
  function ES(r, e) {
    var t;
    if (typeof e != "function") throw new TypeError(aS);
    return r = SS(r), function () {
      return --r > 0 && (t = e.apply(this, arguments)), r <= 1 && (e = void 0), t;
    };
  }
  function AS(r) {
    return ES(2, r);
  }
  function tp(r) {
    var e = typeof r;
    return !!r && (e == "object" || e == "function");
  }
  function yS(r) {
    return !!r && typeof r == "object";
  }
  function TS(r) {
    return typeof r == "symbol" || yS(r) && gS.call(r) == lS;
  }
  function CS(r) {
    if (!r) return r === 0 ? r : 0;
    if (r = IS(r), r === Zh || r === -Zh) {
      var e = r < 0 ? -1 : 1;
      return e * cS;
    }
    return r === r ? r : 0;
  }
  function SS(r) {
    var e = CS(r),
      t = e % 1;
    return e === e ? t ? e - t : e : 0;
  }
  function IS(r) {
    if (typeof r == "number") return r;
    if (TS(r)) return ep;
    if (tp(r)) {
      var e = typeof r.valueOf == "function" ? r.valueOf() : r;
      r = tp(e) ? e + "" : e;
    }
    if (typeof r != "string") return r === 0 ? r : +r;
    r = r.replace(dS, "");
    var t = hS.test(r);
    return t || pS.test(r) ? mS(r.slice(2), t ? 2 : 8) : uS.test(r) ? ep : +r;
  }
  rp.exports = AS;
});