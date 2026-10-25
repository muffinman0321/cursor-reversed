var ct = O((QC, pd) => {
  var Ws = class i {
    constructor(t, e) {
      if (e = Eh(e), t instanceof i) return t.loose === !!e.loose && t.includePrerelease === !!e.includePrerelease ? t : new i(t.raw, e);
      if (t instanceof Ks) return this.raw = t.value, this.set = [[t]], this.format(), this;
      if (this.options = e, this.loose = !!e.loose, this.includePrerelease = !!e.includePrerelease, this.raw = t.trim().split(/\s+/).join(" "), this.set = this.raw.split("||").map(r => this.parseRange(r)).filter(r => r.length), !this.set.length) throw new TypeError(`Invalid SemVer Range: ${this.raw}`);
      if (this.set.length > 1) {
        let r = this.set[0];
        if (this.set = this.set.filter(n => !ld(n[0])), this.set.length === 0) this.set = [r];else if (this.set.length > 1) {
          for (let n of this.set) if (n.length === 1 && Oh(n[0])) {
            this.set = [n];
            break;
          }
        }
      }
      this.format();
    }
    format() {
      return this.range = this.set.map(t => t.join(" ").trim()).join("||").trim(), this.range;
    }
    toString() {
      return this.range;
    }
    parseRange(t) {
      let r = ((this.options.includePrerelease && Lh) | (this.options.loose && Mh)) + ":" + t,
        n = cd.get(r);
      if (n) return n;
      let o = this.options.loose,
        s = o ? ze[$e.HYPHENRANGELOOSE] : ze[$e.HYPHENRANGE];
      t = t.replace(s, Hh(this.options.includePrerelease)), Ce("hyphen replace", t), t = t.replace(ze[$e.COMPARATORTRIM], Ah), Ce("comparator trim", t), t = t.replace(ze[$e.TILDETRIM], _h), t = t.replace(ze[$e.CARETTRIM], Fh);
      let a = t.split(" ").map(p => Nh(p, this.options)).join(" ").split(/\s+/).map(p => Bh(p, this.options));
      o && (a = a.filter(p => (Ce("loose invalid filter", p, this.options), !!p.match(ze[$e.COMPARATORLOOSE])))), Ce("range list", a);
      let c = new Map(),
        l = a.map(p => new Ks(p, this.options));
      for (let p of l) {
        if (ld(p)) return [p];
        c.set(p.value, p);
      }
      c.size > 1 && c.has("") && c.delete("");
      let d = [...c.values()];
      return cd.set(r, d), d;
    }
    intersects(t, e) {
      if (!(t instanceof i)) throw new TypeError("a Range is required");
      return this.set.some(r => dd(r, e) && t.set.some(n => dd(n, e) && r.every(o => n.every(s => o.intersects(s, e)))));
    }
    test(t) {
      if (!t) return !1;
      if (typeof t == "string") try {
        t = new Dh(t, this.options);
      } catch {
        return !1;
      }
      for (let e = 0; e < this.set.length; e++) if (zh(this.set[e], t, this.options)) return !0;
      return !1;
    }
  };
  pd.exports = Ws;
  var Ih = ad(),
    cd = new Ih({
      max: 1e3
    }),
    Eh = Pn(),
    Ks = Fi(),
    Ce = Ei(),
    Dh = Ve(),
    {
      safeRe: ze,
      t: $e,
      comparatorTrimReplace: Ah,
      tildeTrimReplace: _h,
      caretTrimReplace: Fh
    } = Hr(),
    {
      FLAG_INCLUDE_PRERELEASE: Lh,
      FLAG_LOOSE: Mh
    } = Ii(),
    ld = i => i.value === "<0.0.0-0",
    Oh = i => i.value === "",
    dd = (i, t) => {
      let e = !0,
        r = i.slice(),
        n = r.pop();
      for (; e && r.length;) e = r.every(o => n.intersects(o, t)), n = r.pop();
      return e;
    },
    Nh = (i, t) => (Ce("comp", i, t), i = jh(i, t), Ce("caret", i), i = qh(i, t), Ce("tildes", i), i = Wh(i, t), Ce("xrange", i), i = $h(i, t), Ce("stars", i), i),
    Be = i => !i || i.toLowerCase() === "x" || i === "*",
    qh = (i, t) => i.trim().split(/\s+/).map(e => Vh(e, t)).join(" "),
    Vh = (i, t) => {
      let e = t.loose ? ze[$e.TILDELOOSE] : ze[$e.TILDE];
      return i.replace(e, (r, n, o, s, a) => {
        Ce("tilde", i, r, n, o, s, a);
        let c;
        return Be(n) ? c = "" : Be(o) ? c = `>=${n}.0.0 <${+n + 1}.0.0-0` : Be(s) ? c = `>=${n}.${o}.0 <${n}.${+o + 1}.0-0` : a ? (Ce("replaceTilde pr", a), c = `>=${n}.${o}.${s}-${a} <${n}.${+o + 1}.0-0`) : c = `>=${n}.${o}.${s} <${n}.${+o + 1}.0-0`, Ce("tilde return", c), c;
      });
    },
    jh = (i, t) => i.trim().split(/\s+/).map(e => Uh(e, t)).join(" "),
    Uh = (i, t) => {
      Ce("caret", i, t);
      let e = t.loose ? ze[$e.CARETLOOSE] : ze[$e.CARET],
        r = t.includePrerelease ? "-0" : "";
      return i.replace(e, (n, o, s, a, c) => {
        Ce("caret", i, n, o, s, a, c);
        let l;
        return Be(o) ? l = "" : Be(s) ? l = `>=${o}.0.0${r} <${+o + 1}.0.0-0` : Be(a) ? o === "0" ? l = `>=${o}.${s}.0${r} <${o}.${+s + 1}.0-0` : l = `>=${o}.${s}.0${r} <${+o + 1}.0.0-0` : c ? (Ce("replaceCaret pr", c), o === "0" ? s === "0" ? l = `>=${o}.${s}.${a}-${c} <${o}.${s}.${+a + 1}-0` : l = `>=${o}.${s}.${a}-${c} <${o}.${+s + 1}.0-0` : l = `>=${o}.${s}.${a}-${c} <${+o + 1}.0.0-0`) : (Ce("no pr"), o === "0" ? s === "0" ? l = `>=${o}.${s}.${a}${r} <${o}.${s}.${+a + 1}-0` : l = `>=${o}.${s}.${a}${r} <${o}.${+s + 1}.0-0` : l = `>=${o}.${s}.${a} <${+o + 1}.0.0-0`), Ce("caret return", l), l;
      });
    },
    Wh = (i, t) => (Ce("replaceXRanges", i, t), i.split(/\s+/).map(e => Kh(e, t)).join(" ")),
    Kh = (i, t) => {
      i = i.trim();
      let e = t.loose ? ze[$e.XRANGELOOSE] : ze[$e.XRANGE];
      return i.replace(e, (r, n, o, s, a, c) => {
        Ce("xRange", i, r, n, o, s, a, c);
        let l = Be(o),
          d = l || Be(s),
          p = d || Be(a),
          u = p;
        return n === "=" && u && (n = ""), c = t.includePrerelease ? "-0" : "", l ? n === ">" || n === "<" ? r = "<0.0.0-0" : r = "*" : n && u ? (d && (s = 0), a = 0, n === ">" ? (n = ">=", d ? (o = +o + 1, s = 0, a = 0) : (s = +s + 1, a = 0)) : n === "<=" && (n = "<", d ? o = +o + 1 : s = +s + 1), n === "<" && (c = "-0"), r = `${n + o}.${s}.${a}${c}`) : d ? r = `>=${o}.0.0${c} <${+o + 1}.0.0-0` : p && (r = `>=${o}.${s}.0${c} <${o}.${+s + 1}.0-0`), Ce("xRange return", r), r;
      });
    },
    $h = (i, t) => (Ce("replaceStars", i, t), i.trim().replace(ze[$e.STAR], "")),
    Bh = (i, t) => (Ce("replaceGTE0", i, t), i.trim().replace(ze[t.includePrerelease ? $e.GTE0PRE : $e.GTE0], "")),
    Hh = i => (t, e, r, n, o, s, a, c, l, d, p, u, h) => (Be(r) ? e = "" : Be(n) ? e = `>=${r}.0.0${i ? "-0" : ""}` : Be(o) ? e = `>=${r}.${n}.0${i ? "-0" : ""}` : s ? e = `>=${e}` : e = `>=${e}${i ? "-0" : ""}`, Be(l) ? c = "" : Be(d) ? c = `<${+l + 1}.0.0-0` : Be(p) ? c = `<${l}.${+d + 1}.0-0` : u ? c = `<=${l}.${d}.${p}-${u}` : i ? c = `<${l}.${d}.${+p + 1}-0` : c = `<=${c}`, `${e} ${c}`.trim()),
    zh = (i, t, e) => {
      for (let r = 0; r < i.length; r++) if (!i[r].test(t)) return !1;
      if (t.prerelease.length && !e.includePrerelease) {
        for (let r = 0; r < i.length; r++) if (Ce(i[r].semver), i[r].semver !== Ks.ANY && i[r].semver.prerelease.length > 0) {
          let n = i[r].semver;
          if (n.major === t.major && n.minor === t.minor && n.patch === t.patch) return !0;
        }
        return !1;
      }
      return !0;
    };
});
var Fi = O((YC, vd) => {
  var Li = Symbol("SemVer ANY"),
    Hs = class i {
      static get ANY() {
        return Li;
      }
      constructor(t, e) {
        if (e = ud(e), t instanceof i) {
          if (t.loose === !!e.loose) return t;
          t = t.value;
        }
        t = t.trim().split(/\s+/).join(" "), Bs("comparator", t, e), this.options = e, this.loose = !!e.loose, this.parse(t), this.semver === Li ? this.value = "" : this.value = this.operator + this.semver.version, Bs("comp", this);
      }
      parse(t) {
        let e = this.options.loose ? fd[gd.COMPARATORLOOSE] : fd[gd.COMPARATOR],
          r = t.match(e);
        if (!r) throw new TypeError(`Invalid comparator: ${t}`);
        this.operator = r[1] !== void 0 ? r[1] : "", this.operator === "=" && (this.operator = ""), r[2] ? this.semver = new md(r[2], this.options.loose) : this.semver = Li;
      }
      toString() {
        return this.value;
      }
      test(t) {
        if (Bs("Comparator.test", t, this.options.loose), this.semver === Li || t === Li) return !0;
        if (typeof t == "string") try {
          t = new md(t, this.options);
        } catch {
          return !1;
        }
        return $s(t, this.operator, this.semver, this.options);
      }
      intersects(t, e) {
        if (!(t instanceof i)) throw new TypeError("a Comparator is required");
        return this.operator === "" ? this.value === "" ? !0 : new hd(t.value, e).test(this.value) : t.operator === "" ? t.value === "" ? !0 : new hd(this.value, e).test(t.semver) : (e = ud(e), e.includePrerelease && (this.value === "<0.0.0-0" || t.value === "<0.0.0-0") || !e.includePrerelease && (this.value.startsWith("<0.0.0") || t.value.startsWith("<0.0.0")) ? !1 : !!(this.operator.startsWith(">") && t.operator.startsWith(">") || this.operator.startsWith("<") && t.operator.startsWith("<") || this.semver.version === t.semver.version && this.operator.includes("=") && t.operator.includes("=") || $s(this.semver, "<", t.semver, e) && this.operator.startsWith(">") && t.operator.startsWith("<") || $s(this.semver, ">", t.semver, e) && this.operator.startsWith("<") && t.operator.startsWith(">")));
      }
    };
  vd.exports = Hs;
  var ud = Pn(),
    {
      safeRe: fd,
      t: gd
    } = Hr(),
    $s = Ns(),
    Bs = Ei(),
    md = Ve(),
    hd = ct();
});
var Mi = O((ZC, yd) => {
  var Gh = ct(),
    Jh = (i, t, e) => {
      try {
        t = new Gh(t, e);
      } catch {
        return !1;
      }
      return t.test(i);
    };
  yd.exports = Jh;
});
var bd = O((eT, Sd) => {
  var Xh = ct(),
    Qh = (i, t) => new Xh(i, t).set.map(e => e.map(r => r.value).join(" ").trim().split(" "));
  Sd.exports = Qh;
});
var Td = O((tT, Cd) => {
  var Yh = Ve(),
    Zh = ct(),
    ev = (i, t, e) => {
      let r = null,
        n = null,
        o = null;
      try {
        o = new Zh(t, e);
      } catch {
        return null;
      }
      return i.forEach(s => {
        o.test(s) && (!r || n.compare(s) === -1) && (r = s, n = new Yh(r, e));
      }), r;
    };
  Cd.exports = ev;
});
var xd = O((rT, Pd) => {
  var tv = Ve(),
    rv = ct(),
    iv = (i, t, e) => {
      let r = null,
        n = null,
        o = null;
      try {
        o = new rv(t, e);
      } catch {
        return null;
      }
      return i.forEach(s => {
        o.test(s) && (!r || n.compare(s) === 1) && (r = s, n = new tv(r, e));
      }), r;
    };
  Pd.exports = iv;
});
var kd = O((iT, Rd) => {
  var zs = Ve(),
    nv = ct(),
    wd = Di(),
    ov = (i, t) => {
      i = new nv(i, t);
      let e = new zs("0.0.0");
      if (i.test(e) || (e = new zs("0.0.0-0"), i.test(e))) return e;
      e = null;
      for (let r = 0; r < i.set.length; ++r) {
        let n = i.set[r],
          o = null;
        n.forEach(s => {
          let a = new zs(s.semver.version);
          switch (s.operator) {
            case ">":
              a.prerelease.length === 0 ? a.patch++ : a.prerelease.push(0), a.raw = a.format();
            case "":
            case ">=":
              (!o || wd(a, o)) && (o = a);
              break;
            case "<":
            case "<=":
              break;
            default:
              throw new Error(`Unexpected operation: ${s.operator}`);
          }
        }), o && (!e || wd(e, o)) && (e = o);
      }
      return e && i.test(e) ? e : null;
    };
  Rd.exports = ov;
});
var Ed = O((nT, Id) => {
  var sv = ct(),
    av = (i, t) => {
      try {
        return new sv(i, t).range || "*";
      } catch {
        return null;
      }
    };
  Id.exports = av;
});
var Fn = O((oT, Fd) => {
  var cv = Ve(),
    _d = Fi(),
    {
      ANY: lv
    } = _d,
    dv = ct(),
    pv = Mi(),
    Dd = Di(),
    Ad = kn(),
    uv = En(),
    fv = In(),
    gv = (i, t, e, r) => {
      i = new cv(i, r), t = new dv(t, r);
      let n, o, s, a, c;
      switch (e) {
        case ">":
          n = Dd, o = uv, s = Ad, a = ">", c = ">=";
          break;
        case "<":
          n = Ad, o = fv, s = Dd, a = "<", c = "<=";
          break;
        default:
          throw new TypeError('Must provide a hilo val of "<" or ">"');
      }
      if (pv(i, t, r)) return !1;
      for (let l = 0; l < t.set.length; ++l) {
        let d = t.set[l],
          p = null,
          u = null;
        if (d.forEach(h => {
          h.semver === lv && (h = new _d(">=0.0.0")), p = p || h, u = u || h, n(h.semver, p.semver, r) ? p = h : s(h.semver, u.semver, r) && (u = h);
        }), p.operator === a || p.operator === c || (!u.operator || u.operator === a) && o(i, u.semver)) return !1;
        if (u.operator === c && s(i, u.semver)) return !1;
      }
      return !0;
    };
  Fd.exports = gv;
});
var Md = O((sT, Ld) => {
  var mv = Fn(),
    hv = (i, t, e) => mv(i, t, ">", e);
  Ld.exports = hv;
});
var Nd = O((aT, Od) => {
  var vv = Fn(),
    yv = (i, t, e) => vv(i, t, "<", e);
  Od.exports = yv;
});
var jd = O((cT, Vd) => {
  var qd = ct(),
    Sv = (i, t, e) => (i = new qd(i, e), t = new qd(t, e), i.intersects(t, e));
  Vd.exports = Sv;
});
var Wd = O((lT, Ud) => {
  var bv = Mi(),
    Cv = at();
  Ud.exports = (i, t, e) => {
    let r = [],
      n = null,
      o = null,
      s = i.sort((d, p) => Cv(d, p, e));
    for (let d of s) bv(d, t, e) ? (o = d, n || (n = d)) : (o && r.push([n, o]), o = null, n = null);
    n && r.push([n, null]);
    let a = [];
    for (let [d, p] of r) d === p ? a.push(d) : !p && d === s[0] ? a.push("*") : p ? d === s[0] ? a.push(`<=${p}`) : a.push(`${d} - ${p}`) : a.push(`>=${d}`);
    let c = a.join(" || "),
      l = typeof t.raw == "string" ? t.raw : String(t);
    return c.length < l.length ? c : t;
  };
});
var Gd = O((dT, zd) => {
  var Kd = ct(),
    Js = Fi(),
    {
      ANY: Gs
    } = Js,
    Oi = Mi(),
    Xs = at(),
    Tv = (i, t, e = {}) => {
      if (i === t) return !0;
      i = new Kd(i, e), t = new Kd(t, e);
      let r = !1;
      e: for (let n of i.set) {
        for (let o of t.set) {
          let s = xv(n, o, e);
          if (r = r || s !== null, s) continue e;
        }
        if (r) return !1;
      }
      return !0;
    },
    Pv = [new Js(">=0.0.0-0")],
    $d = [new Js(">=0.0.0")],
    xv = (i, t, e) => {
      if (i === t) return !0;
      if (i.length === 1 && i[0].semver === Gs) {
        if (t.length === 1 && t[0].semver === Gs) return !0;
        e.includePrerelease ? i = Pv : i = $d;
      }
      if (t.length === 1 && t[0].semver === Gs) {
        if (e.includePrerelease) return !0;
        t = $d;
      }
      let r = new Set(),
        n,
        o;
      for (let h of i) h.operator === ">" || h.operator === ">=" ? n = Bd(n, h, e) : h.operator === "<" || h.operator === "<=" ? o = Hd(o, h, e) : r.add(h.semver);
      if (r.size > 1) return null;
      let s;
      if (n && o) {
        if (s = Xs(n.semver, o.semver, e), s > 0) return null;
        if (s === 0 && (n.operator !== ">=" || o.operator !== "<=")) return null;
      }
      for (let h of r) {
        if (n && !Oi(h, String(n), e) || o && !Oi(h, String(o), e)) return null;
        for (let w of t) if (!Oi(h, String(w), e)) return !1;
        return !0;
      }
      let a,
        c,
        l,
        d,
        p = o && !e.includePrerelease && o.semver.prerelease.length ? o.semver : !1,
        u = n && !e.includePrerelease && n.semver.prerelease.length ? n.semver : !1;
      p && p.prerelease.length === 1 && o.operator === "<" && p.prerelease[0] === 0 && (p = !1);
      for (let h of t) {
        if (d = d || h.operator === ">" || h.operator === ">=", l = l || h.operator === "<" || h.operator === "<=", n) {
          if (u && h.semver.prerelease && h.semver.prerelease.length && h.semver.major === u.major && h.semver.minor === u.minor && h.semver.patch === u.patch && (u = !1), h.operator === ">" || h.operator === ">=") {
            if (a = Bd(n, h, e), a === h && a !== n) return !1;
          } else if (n.operator === ">=" && !Oi(n.semver, String(h), e)) return !1;
        }
        if (o) {
          if (p && h.semver.prerelease && h.semver.prerelease.length && h.semver.major === p.major && h.semver.minor === p.minor && h.semver.patch === p.patch && (p = !1), h.operator === "<" || h.operator === "<=") {
            if (c = Hd(o, h, e), c === h && c !== o) return !1;
          } else if (o.operator === "<=" && !Oi(o.semver, String(h), e)) return !1;
        }
        if (!h.operator && (o || n) && s !== 0) return !1;
      }
      return !(n && l && !o && s !== 0 || o && d && !n && s !== 0 || u || p);
    },
    Bd = (i, t, e) => {
      if (!i) return t;
      let r = Xs(i.semver, t.semver, e);
      return r > 0 ? i : r < 0 || t.operator === ">" && i.operator === ">=" ? t : i;
    },
    Hd = (i, t, e) => {
      if (!i) return t;
      let r = Xs(i.semver, t.semver, e);
      return r < 0 ? i : r > 0 || t.operator === "<" && i.operator === "<=" ? t : i;
    };
  zd.exports = Tv;
});
var Yd = O((pT, Qd) => {
  var Qs = Hr(),
    Jd = Ii(),
    wv = Ve(),
    Xd = Fs(),
    Rv = Tr(),
    kv = ml(),
    Iv = vl(),
    Ev = bl(),
    Dv = Pl(),
    Av = wl(),
    _v = kl(),
    Fv = El(),
    Lv = Al(),
    Mv = at(),
    Ov = Ml(),
    Nv = Nl(),
    qv = Rn(),
    Vv = Ul(),
    jv = Kl(),
    Uv = Di(),
    Wv = kn(),
    Kv = Ms(),
    $v = Os(),
    Bv = In(),
    Hv = En(),
    zv = Ns(),
    Gv = Yl(),
    Jv = Fi(),
    Xv = ct(),
    Qv = Mi(),
    Yv = bd(),
    Zv = Td(),
    ey = xd(),
    ty = kd(),
    ry = Ed(),
    iy = Fn(),
    ny = Md(),
    oy = Nd(),
    sy = jd(),
    ay = Wd(),
    cy = Gd();
  Qd.exports = {
    parse: Rv,
    valid: kv,
    clean: Iv,
    inc: Ev,
    diff: Dv,
    major: Av,
    minor: _v,
    patch: Fv,
    prerelease: Lv,
    compare: Mv,
    rcompare: Ov,
    compareLoose: Nv,
    compareBuild: qv,
    sort: Vv,
    rsort: jv,
    gt: Uv,
    lt: Wv,
    eq: Kv,
    neq: $v,
    gte: Bv,
    lte: Hv,
    cmp: zv,
    coerce: Gv,
    Comparator: Jv,
    Range: Xv,
    satisfies: Qv,
    toComparators: Yv,
    maxSatisfying: Zv,
    minSatisfying: ey,
    minVersion: ty,
    validRange: ry,
    outside: iy,
    gtr: ny,
    ltr: oy,
    intersects: sy,
    simplifyRange: ay,
    subset: cy,
    SemVer: wv,
    re: Qs.re,
    src: Qs.src,
    tokens: Qs.t,
    SEMVER_SPEC_VERSION: Jd.SEMVER_SPEC_VERSION,
    RELEASE_TYPES: Jd.RELEASE_TYPES,
    compareIdentifiers: Xd.compareIdentifiers,
    rcompareIdentifiers: Xd.rcompareIdentifiers
  };
});
var Xr,
  Zd,
  _,
  xe = x(() => {
    "use strict";

    Xr = v(Yd()), Zd = v(require("vscode")), _ = class i {
      constructor(t, e, r) {
        this.displayName = t;
        this.version = e;
        this.fullVersionString = r;
      }
      static fromSimpleString(t) {
        return new i(t, t, t);
      }
      static {
        this.defaultVersion = i.fromSimpleString("1.0.0");
      }
      static {
        this.v380 = i.fromSimpleString("3.8.0");
      }
      static {
        this.v390 = i.fromSimpleString("3.9.0");
      }
      static {
        this.v400 = i.fromSimpleString("4.0.0");
      }
      static {
        this.v401 = i.fromSimpleString("4.0.1");
      }
      static {
        this.v420 = i.fromSimpleString("4.2.0");
      }
      static {
        this.v430 = i.fromSimpleString("4.3.0");
      }
      static {
        this.v440 = i.fromSimpleString("4.4.0");
      }
      static {
        this.v460 = i.fromSimpleString("4.6.0");
      }
      static {
        this.v470 = i.fromSimpleString("4.7.0");
      }
      static {
        this.v490 = i.fromSimpleString("4.9.0");
      }
      static {
        this.v500 = i.fromSimpleString("5.0.0");
      }
      static {
        this.v510 = i.fromSimpleString("5.1.0");
      }
      static {
        this.v520 = i.fromSimpleString("5.2.0");
      }
      static {
        this.v544 = i.fromSimpleString("5.4.4");
      }
      static {
        this.v540 = i.fromSimpleString("5.4.0");
      }
      static {
        this.v560 = i.fromSimpleString("5.6.0");
      }
      static {
        this.v570 = i.fromSimpleString("5.7.0");
      }
      static {
        this.v590 = i.fromSimpleString("5.9.0");
      }
      static fromVersionString(t) {
        let e = Xr.valid(t);
        if (!e) return new i(Zd.l10n.t("invalid version"), "1.0.0", "1.0.0");
        let r = t.indexOf("-");
        return r >= 0 && (e = e.substr(0, r)), new i(t, e, t);
      }
      eq(t) {
        return Xr.eq(this.version, t.version);
      }
      gte(t) {
        return Xr.gte(this.version, t.version);
      }
      lt(t) {
        return !this.gte(t);
      }
      isYarnPnp() {
        return this.fullVersionString.includes("-sdk");
      }
    };
  });
var ep,
  ly,
  Te,
  Ut = x(() => {
    "use strict";

    ep = v(require("vscode")), ly = ep.Disposable.from(), Te = {
      isCancellationRequested: !1,
      onCancellationRequested: () => ly
    };
  });
function Rr(i) {
  return i.startsWith("/dev/null/");
}
function Ys(i, t, e) {
  let r = {
    module: i.gte(_.v540) ? "Preserve" : "ESNext",
    moduleResolution: i.gte(_.v540) ? "Bundler" : "Node",
    target: "ES2022",
    jsx: "react-jsx"
  };
  return i.gte(_.v500) && (r.allowImportingTsExtensions = !0), e.implicitProjectConfiguration.checkJs !== void 0 && (r.checkJs = e.implicitProjectConfiguration.checkJs), e.implicitProjectConfiguration.checkJs && t === 0 && (r.allowJs = !0), r.experimentalDecorators = e.implicitProjectConfiguration.experimentalDecorators, r.strictNullChecks = e.implicitProjectConfiguration.strictNullChecks, r.strictFunctionTypes = e.implicitProjectConfiguration.strictFunctionTypes, r.strict = e.implicitProjectConfiguration.strict, e.implicitProjectConfiguration.module && (r.module = e.implicitProjectConfiguration.module), e.implicitProjectConfiguration.target && (r.target = e.implicitProjectConfiguration.target), t === 0 && (r.sourceMap = !0), r;
}
function dy(i, t, e) {
  let r = Ys(i, t, e);
  t === 0 && delete r.allowImportingTsExtensions;
  let n = Object.keys(r).map(o => `"${o}": ${JSON.stringify(r[o])}`);
  return new de.SnippetString(`{
	"compilerOptions": {
		${n.join(`,
		`)}$0
	},
	"exclude": [
		"node_modules",
		"**/node_modules/*"
	]
}`);
}
async function Ni(i, t, e, r) {
  let n = de.Uri.joinPath(e, t === 0 ? "tsconfig.json" : "jsconfig.json"),
    o = de.window.activeTextEditor?.viewColumn;
  try {
    let s = await de.workspace.openTextDocument(n);
    return de.window.showTextDocument(s, o);
  } catch {
    let s = await de.workspace.openTextDocument(n.with({
        scheme: "untitled"
      })),
      a = await de.window.showTextDocument(s, o);
    return a.document.getText().length === 0 && (await a.insertSnippet(dy(i, t, r))), a;
  }
}
async function Zs(i, t, e, r) {
  if (!Rr(r)) {
    let s = await de.workspace.openTextDocument(t.toResource(r));
    de.window.showTextDocument(s, de.window.activeTextEditor?.viewColumn);
    return;
  }
  let n = {
    title: i === 0 ? de.l10n.t("Configure tsconfig.json") : de.l10n.t("Configure jsconfig.json")
  };
  switch (await de.window.showInformationMessage(i === 0 ? de.l10n.t("File is not part of a TypeScript project. View the [tsconfig.json documentation]({0}) to learn more.", "https://go.microsoft.com/fwlink/?linkid=841896") : de.l10n.t("File is not part of a JavaScript project. View the [jsconfig.json documentation]({0}) to learn more.", "https://go.microsoft.com/fwlink/?linkid=759670"), n)) {
    case n:
      Ni(t.apiVersion, i, e, t.configuration);
      return;
  }
}
async function qi(i, t, e) {
  let r = t.getWorkspaceRootForResource(e);
  if (!r) {
    de.window.showInformationMessage(de.l10n.t("Please open a folder in VS Code to use a TypeScript or JavaScript project"));
    return;
  }
  let n = t.toTsFilePath(e);
  if (!n || !t.toTsFilePath(e)) {
    de.window.showWarningMessage(de.l10n.t("Could not determine TypeScript or JavaScript project. Unsupported file type"));
    return;
  }
  let o;
  try {
    o = await t.execute("projectInfo", {
      file: n,
      needFileNameList: !1
    }, Te);
  } catch {}
  if (o?.type !== "response" || !o.body) {
    de.window.showWarningMessage(de.l10n.t("Could not determine TypeScript or JavaScript project"));
    return;
  }
  return Zs(i, t, r, o.body.configFileName);
}
var de,
  Qr = x(() => {
    "use strict";

    de = v(require("vscode"));
    xe();
    Ut();
  });
function wt(i) {
  return ta.languages.match([kr, Wt, tr, rr], i) > 0;
}
function Ir(i) {
  return ta.languages.match([kr, Wt], i) > 0;
}
var ta,
  kr,
  Wt,
  tr,
  rr,
  On,
  lt = x(() => {
    "use strict";

    ta = v(require("vscode")), kr = "typescript", Wt = "typescriptreact", tr = "javascript", rr = "javascriptreact", On = [tr, rr, kr, Wt];
  });
var Er,
  Yr,
  ia = x(() => {
    "use strict";

    Er = v(require("vscode"));
    lt();
    Yr = class i {
      constructor() {
        this.id = i.id;
      }
      static {
        this.id = "_typescript.learnMoreAboutRefactorings";
      }
      execute() {
        let t = Er.window.activeTextEditor && Ir(Er.window.activeTextEditor.document) ? "https://go.microsoft.com/fwlink/?linkid=2114477" : "https://go.microsoft.com/fwlink/?linkid=2116761";
        Er.env.openExternal(Er.Uri.parse(t));
      }
    };
  });
var nr,
  ir,
  na = x(() => {
    "use strict";

    nr = v(require("vscode")), ir = class i {
      constructor() {
        this.id = i.id;
      }
      static {
        this.id = "_typescript.openJsDocLink";
      }
      async execute(t) {
        let {
            line: e,
            character: r
          } = t.position,
          n = new nr.Position(e, r);
        await nr.commands.executeCommand("vscode.open", nr.Uri.from(t.file), {
          selection: new nr.Range(n, n)
        });
      }
    };
  });
function Kt(i, t, e = (r, n) => r === n) {
  return i === t ? !0 : i.length !== t.length ? !1 : i.every((r, n) => e(r, t[n]));
}
function ke(i) {
  return i.filter(t => !!t);
}
var Vi,
  dt = x(() => {
    "use strict";

    Vi = Object.freeze([]);
  });
function ht(i, t) {
  if (i === t) return !0;
  if (i == null || t === null || t === void 0 || typeof i != typeof t || typeof i != "object" || Array.isArray(i) !== Array.isArray(t)) return !1;
  if (Array.isArray(i)) return Kt(i, t, ht);
  {
    let e = [];
    for (let n in i) e.push(n);
    e.sort();
    let r = [];
    for (let n in t) r.push(n);
    return r.sort(), Kt(e, r) ? e.every(n => ht(i[n], t[n])) : !1;
  }
}
var ji = x(() => {
  "use strict";

  dt();
});
function dp(i) {
  return /^tsconfig\.(.+\.)?json$/i.test((0, la.basename)(i));
}
function ei(i) {
  return /^[jt]sconfig\.(.+\.)?json$/i.test((0, la.basename)(i));
}
function ti(i) {
  return /\.(tsx?|mts|cts)$/i.test(i.fsPath);
}
function pp(i) {
  return /\.(jsx?|mjs|cjs)$/i.test(i.fsPath);
}
var la,
  da,
  ar = x(() => {
    "use strict";

    la = require("path");
    lt();
    da = [{
      id: "typescript",
      diagnosticOwner: "typescript",
      diagnosticSource: "ts",
      diagnosticLanguage: 1,
      languageIds: [kr, Wt],
      configFilePattern: /^tsconfig(\..*)?\.json$/i,
      standardFileExtensions: ["ts", "tsx", "cts", "mts"]
    }, {
      id: "javascript",
      diagnosticOwner: "typescript",
      diagnosticSource: "ts",
      diagnosticLanguage: 0,
      languageIds: [tr, rr],
      configFilePattern: /^jsconfig(\..*)?\.json$/i,
      standardFileExtensions: ["js", "jsx", "cjs", "mjs", "es6", "pac"]
    }];
  });
function je() {
  return !(typeof process == "object" && process.versions.node) && Gn.env.uiKind === Gn.UIKind.Web;
}
function cr() {
  return je() && !!globalThis.crossOriginIsolated;
}
function up() {
  return je() && typeof ReadableByteStreamController < "u";
}
var Gn,
  ri = x(() => {
    "use strict";

    Gn = v(require("vscode"));
  });
function Jn() {
  let i = [my, ua, fa, ii];
  return je() ? [...(fp.workspace.workspaceFolders ?? []).map(t => t.uri.scheme), ...i] : [vt, ...i];
}
function Ui(i, ...t) {
  let e = i.scheme.toLowerCase();
  return t.some(r => e === r);
}
var fp,
  vt,
  my,
  pa,
  hy,
  vy,
  yy,
  Sy,
  ua,
  fa,
  gp,
  ii,
  Ar,
  yt = x(() => {
    "use strict";

    fp = v(require("vscode"));
    ri();
    vt = "file", my = "untitled", pa = "git", hy = "github", vy = "azurerepos", yy = "chat-editing-text-model", Sy = "vsls", ua = "walkThroughSnippet", fa = "vscode-notebook-cell", gp = "office-script", ii = "vscode-chat-code-block";
    Ar = new Set([pa, Sy, hy, vy, yy]);
  });
async function _r(i) {
  try {
    return !!((await Xn.workspace.fs.stat(i)).type & Xn.FileType.File);
  } catch {
    return !1;
  }
}
function Qn(i) {
  return /^[a-zA-Z]:[\/\\]/.test(i);
}
var Xn,
  Yn = x(() => {
    "use strict";

    Xn = v(require("vscode"));
  });
var Ge,
  Zn = x(() => {
    "use strict";

    yt();
    Yn();
    Ge = class i {
      constructor(t = i.defaultPathNormalizer, e) {
        this._normalizePath = t;
        this.config = e;
        this._map = new Map();
      }
      static {
        this.defaultPathNormalizer = t => t.scheme === vt ? t.fsPath : t.toString(!0);
      }
      get size() {
        return this._map.size;
      }
      has(t) {
        let e = this.toKey(t);
        return !!e && this._map.has(e);
      }
      get(t) {
        let e = this.toKey(t);
        if (!e) return;
        let r = this._map.get(e);
        return r ? r.value : void 0;
      }
      set(t, e) {
        let r = this.toKey(t);
        if (!r) return;
        let n = this._map.get(r);
        n ? n.value = e : this._map.set(r, {
          resource: t,
          value: e
        });
      }
      delete(t) {
        let e = this.toKey(t);
        e && this._map.delete(e);
      }
      clear() {
        this._map.clear();
      }
      values() {
        return Array.from(this._map.values(), t => t.value);
      }
      entries() {
        return this._map.values();
      }
      toKey(t) {
        let e = this._normalizePath(t);
        return e && (this.isCaseInsensitivePath(e) ? e.toLowerCase() : e);
      }
      isCaseInsensitivePath(t) {
        return Qn(t) ? !0 : t[0] === "/" && this.config.onCaseInsensitiveFileSystem;
      }
    };
  });
function by(i, t) {
  return ht(i, t);
}
function mp(i, t) {
  return i === t ? void 0 : i;
}
function ga(i, t) {
  return {
    includeInlayParameterNameHints: Cy(i, t),
    includeInlayParameterNameHintsWhenArgumentMatchesName: !y(kt.parameterNamesSuppressWhenArgumentMatchesName, !0, {
      scope: i,
      fallbackSection: t
    }),
    includeInlayFunctionParameterTypeHints: y(kt.parameterTypesEnabled, !1, {
      scope: i,
      fallbackSection: t
    }),
    includeInlayVariableTypeHints: y(kt.variableTypesEnabled, !1, {
      scope: i,
      fallbackSection: t
    }),
    includeInlayVariableTypeHintsWhenTypeMatchesName: !y(kt.variableTypesSuppressWhenTypeMatchesName, !0, {
      scope: i,
      fallbackSection: t
    }),
    includeInlayPropertyDeclarationTypeHints: y(kt.propertyDeclarationTypesEnabled, !1, {
      scope: i,
      fallbackSection: t
    }),
    includeInlayFunctionLikeReturnTypeHints: y(kt.functionLikeReturnTypesEnabled, !1, {
      scope: i,
      fallbackSection: t
    }),
    includeInlayEnumMemberValueHints: y(kt.enumMemberValuesEnabled, !1, {
      scope: i,
      fallbackSection: t
    })
  };
}
function Cy(i, t) {
  switch (y(kt.parameterNamesEnabled, "none", {
    scope: i,
    fallbackSection: t
  })) {
    case "none":
      return "none";
    case "literals":
      return "literals";
    case "all":
      return "all";
    default:
      return;
  }
}
function Ty(i, t) {
  switch (y("preferences.quoteStyle", "auto", {
    scope: i,
    fallbackSection: t
  })) {
    case "single":
      return "single";
    case "double":
      return "double";
    default:
      return "auto";
  }
}
function Py(i, t) {
  switch (y("preferences.importModuleSpecifier", "shortest", {
    scope: i,
    fallbackSection: t
  })) {
    case "project-relative":
      return "project-relative";
    case "relative":
      return "relative";
    case "non-relative":
      return "non-relative";
    default:
      return;
  }
}
function xy(i, t) {
  switch (y("preferences.importModuleSpecifierEnding", "auto", {
    scope: i,
    fallbackSection: t
  })) {
    case "minimal":
      return "minimal";
    case "index":
      return "index";
    case "js":
      return "js";
    default:
      return "auto";
  }
}
function wy(i, t) {
  switch (y("preferences.jsxAttributeCompletionStyle", "auto", {
    scope: i,
    fallbackSection: t
  })) {
    case "braces":
      return "braces";
    case "none":
      return "none";
    default:
      return "auto";
  }
}
function Ry(i, t) {
  let e = y("preferences.organizeImports.unicodeCollation", "ordinal", {
      scope: i,
      fallbackSection: t
    }),
    r = y("preferences.organizeImports.caseSensitivity", "auto", {
      scope: i,
      fallbackSection: t
    });
  return {
    organizeImportsTypeOrder: mp(y("preferences.organizeImports.typeOrder", "auto", {
      scope: i,
      fallbackSection: t
    }), "auto"),
    organizeImportsIgnoreCase: r === "caseInsensitive" ? !0 : r === "caseSensitive" ? !1 : "auto",
    organizeImportsCollation: e,
    ...(e === "unicode" ? {
      organizeImportsCaseFirst: r === "caseInsensitive" ? void 0 : mp(y("preferences.organizeImports.caseFirst", !1, {
        scope: i,
        fallbackSection: t
      }), "default"),
      organizeImportsAccentCollation: y("preferences.organizeImports.accentCollation", void 0, {
        scope: i,
        fallbackSection: t
      }),
      organizeImportsLocale: y("preferences.organizeImports.locale", void 0, {
        scope: i,
        fallbackSection: t
      }),
      organizeImportsNumericCollation: y("preferences.organizeImports.numericCollation", void 0, {
        scope: i,
        fallbackSection: t
      })
    } : {})
  };
}