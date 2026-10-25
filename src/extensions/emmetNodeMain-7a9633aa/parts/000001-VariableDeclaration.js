var qf = Object.create;
var sn = Object.defineProperty;
var Vf = Object.getOwnPropertyDescriptor;
var Hf = Object.getOwnPropertyNames;
var Wf = Object.getPrototypeOf,
  Gf = Object.prototype.hasOwnProperty;
var re = (e, t) => () => (e && (t = e(e = 0)), t);
var K = (e, t) => () => (t || e((t = {
    exports: {}
  }).exports, t), t.exports),
  Br = (e, t) => {
    for (var n in t) sn(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  es = (e, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let i of Hf(t)) !Gf.call(e, i) && i !== n && sn(e, i, {
      get: () => t[i],
      enumerable: !(r = Vf(t, i)) || r.enumerable
    });
    return e;
  };
var ee = (e, t, n) => (n = e != null ? qf(Wf(e)) : {}, es(t || !e || !e.__esModule ? sn(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e)),
  ts = e => es(sn({}, "__esModule", {
    value: !0
  }), e);
var Mr,
  rt,
  qr = re(() => {
    Mr = class {
      constructor(t, n, r) {
        r == null && typeof t == "string" && (r = t.length), this.string = t, this.pos = this.start = n || 0, this.end = r;
      }
      eof() {
        return this.pos >= this.end;
      }
      limit(t, n) {
        return new this.constructor(this.string, t, n);
      }
      peek() {
        return this.string.charCodeAt(this.pos);
      }
      next() {
        if (this.pos < this.string.length) return this.string.charCodeAt(this.pos++);
      }
      eat(t) {
        let n = this.peek(),
          r = typeof t == "function" ? t(n) : n === t;
        return r && this.next(), r;
      }
      eatWhile(t) {
        let n = this.pos;
        for (; !this.eof() && this.eat(t););
        return this.pos !== n;
      }
      backUp(t) {
        this.pos -= t || 1;
      }
      current() {
        return this.substring(this.start, this.pos);
      }
      substring(t, n) {
        return this.string.slice(t, n);
      }
      error(t) {
        let n = new Error(`${t} at char ${this.pos + 1}`);
        return n.originalMessage = t, n.pos = this.pos, n.string = this.string, n;
      }
    }, rt = Mr;
  });
function it(e) {
  return e === 39 || e === 34;
}
function qe(e) {
  return e > 47 && e < 58;
}
function an(e, t, n) {
  return t = t || 65, n = n || 90, e &= -33, e >= t && e <= n;
}
function is(e) {
  return qe(e) || an(e);
}
function Qf(e) {
  return e === 32 || e === 9 || e === 160;
}
function ze(e) {
  return Qf(e) || e === 10 || e === 13;
}
function De(e, t, n, r) {
  r = r ? Object.assign({}, rs, r) : rs;
  let i = e.pos;
  if (e.eat(t)) {
    let o = 1,
      s;
    for (; !e.eof();) if (!Vr(e, r)) if (s = e.next(), s === t) o++;else if (s === n) {
      if (o--, !o) return e.start = i, !0;
    } else s === r.escape && e.next();
    if (e.pos = i, r.throws) throw e.error(`Unable to find matching pair for ${String.fromCharCode(t)}`);
  }
  return !1;
}
var ns,
  Vr,
  rs,
  Hr = re(() => {
    ns = {
      escape: 92,
      throws: !1
    }, Vr = function (e, t) {
      t = t ? Object.assign({}, ns, t) : ns;
      let n = e.pos,
        r = e.peek();
      if (e.eat(it)) {
        for (; !e.eof();) switch (e.next()) {
          case r:
            return e.start = n, !0;
          case t.escape:
            e.next();
            break;
        }
        if (e.pos = n, t.throws) throw e.error("Unable to consume quoted string");
      }
      return !1;
    };
    rs = {
      escape: 92,
      throws: !1
    };
  });
function Jf(e, t) {
  let n = e.pos;
  if (e.eatWhile(t)) return new un(e, n, e.pos);
  e.pos = n;
}
function ad(e) {
  return as(e) || Ue(e, ud);
}
function ld(e) {
  let t = e.pos;
  if (Vr(e)) {
    let n = e.pos,
      r,
      i;
    e.pos = t, e.next(), r = e.start = e.pos, e.pos = n, e.backUp(1), i = e.pos;
    let o = Ue(e, r, i);
    return e.pos = n, o;
  }
  return as(e) || cd(e);
}
function ud(e) {
  return e !== ls && !Gr(e) && !ze(e);
}
function Gr(e) {
  return e === od || e === id;
}
function cd(e) {
  return Ue(e, fd);
}
function fd(e) {
  return !isNaN(e) && !it(e) && !ze(e) && !Gr(e);
}
function vd(e) {
  return Ue(e, yd);
}
function yd(e) {
  return is(e) || e === hd || e === pd || e === dd || e === bd;
}
function Wr(e, t) {
  let n = e.pos;
  for (let r = 0; r < t.length; r++) if (!e.eat(t[r])) return e.pos = n, !1;
  return e.start = n, !0;
}
function cs(e, t, n, r) {
  let i = e.pos;
  if (Wr(e, t)) {
    for (; !e.eof();) {
      if (Wr(e, n)) return !0;
      e.next();
    }
    return r ? !0 : (e.pos = i, !1);
  }
  return e.pos = i, null;
}
function Pt(e) {
  return e.split("").map(t => t.charCodeAt(0));
}
function Cd(e, t) {
  t = Object.assign({}, Ad, t);
  let n = typeof e == "string" ? new rt(e) : e,
    r = new Nt(n, "root"),
    i = new Set(t.empty),
    o = t.special.reduce((f, y) => f.set(y, Pt(`</${y}>`)), new Map()),
    s = (f, y) => f.selfClosing || !t.xml && i.has(y),
    a,
    l,
    u,
    c = [r];
  for (; !n.eof();) if (a = Nd(n)) {
    if (u = Id(a), a.type === "open") l = new Nt(n, "tag", a), ss(c).addChild(l), o.has(u) ? l.close = Pd(n, o.get(u)) : s(a, u) || c.push(l);else if (a.type === "close") {
      for (let f = c.length - 1; f > 0; f--) if (c[f].name.toLowerCase() === u) {
        c[f].close = a, c = c.slice(0, f);
        break;
      }
    } else ss(c).addChild(new Nt(n, a.type, a));
  } else n.next();
  return r;
}
function Nd(e) {
  if (e.peek() === 60) return kd(e) || Td(e) || us(e);
}
function Pd(e, t) {
  let n = e.pos,
    r;
  for (; !e.eof();) {
    if (Wr(e, t)) return e.pos = e.start, us(e);
    e.next();
  }
  return e.pos = n, null;
}
function Id(e) {
  return e.name ? e.name.value.toLowerCase() : `#${e.type}`;
}
function ss(e) {
  return e[e.length - 1];
}
var Nt,
  Ue,
  un,
  Xf,
  Yf,
  Zf,
  Kf,
  ed,
  td,
  nd,
  rd,
  ln,
  as,
  id,
  ls,
  od,
  sd,
  dd,
  pd,
  os,
  hd,
  md,
  gd,
  bd,
  us,
  xd,
  wd,
  kd,
  Sd,
  Ed,
  Td,
  Ad,
  It,
  Qr = re(() => {
    qr();
    Hr();
    Nt = class {
      constructor(t, n, r, i) {
        this.stream = t, this.type = n, this.open = r, this.close = i, this.children = [], this.parent = null;
      }
      get name() {
        return this.type === "tag" && this.open ? this.open && this.open.name && this.open.name.value : "#" + this.type;
      }
      get attributes() {
        return this.open && this.open.attributes;
      }
      get start() {
        return this.open && this.open.start;
      }
      get end() {
        return this.close ? this.close.end : this.open && this.open.end;
      }
      get firstChild() {
        return this.children[0];
      }
      get nextSibling() {
        let t = this.getIndex();
        return t !== -1 ? this.parent.children[t + 1] : null;
      }
      get previousSibling() {
        let t = this.getIndex();
        return t !== -1 ? this.parent.children[t - 1] : null;
      }
      getIndex() {
        return this.parent ? this.parent.children.indexOf(this) : -1;
      }
      addChild(t) {
        return this.removeChild(t), this.children.push(t), t.parent = this, this;
      }
      removeChild(t) {
        let n = this.children.indexOf(t);
        return n !== -1 && (this.children.splice(n, 1), t.parent = null), this;
      }
    }, Ue = function (e, t, n) {
      return typeof t == "function" ? Jf(e, t) : new un(e, t, n);
    };
    un = class {
      constructor(t, n, r) {
        this.stream = t, this.start = n ?? t.start, this.end = r ?? t.pos, this._value = null;
      }
      get value() {
        if (this._value === null) {
          let t = this.stream.start,
            n = this.stream.pos;
          this.stream.start = this.start, this.stream.pos = this.end, this._value = this.stream.current(), this.stream.start = t, this.stream.pos = n;
        }
        return this._value;
      }
      toString() {
        return this.value;
      }
      valueOf() {
        return `${this.value} [${this.start}; ${this.end}]`;
      }
    }, Xf = 60, Yf = 62, Zf = 91, Kf = 93, ed = 40, td = 41, nd = 123, rd = 125, ln = {
      throws: !0
    }, as = function (e) {
      let t = e.pos;
      if (De(e, Xf, Yf, ln) || De(e, Zf, Kf, ln) || De(e, ed, td, ln) || De(e, nd, rd, ln)) return Ue(e, t);
    }, id = 47, ls = 61, od = 62, sd = function (e) {
      let t = [],
        n,
        r,
        i;
      for (; !e.eof();) if (e.eatWhile(ze), i = {
        start: e.pos
      }, i.name = ad(e)) e.eat(ls) ? i.value = ld(e) : i.boolean = !0, i.end = e.pos, t.push(i);else {
        if (Gr(e.peek())) break;
        e.next();
      }
      return t;
    };
    dd = 45, pd = 46, os = 47, hd = 58, md = 60, gd = 62, bd = 95, us = function (e) {
      let t = e.pos;
      if (e.eat(md)) {
        let n = {
          type: e.eat(os) ? "close" : "open"
        };
        if ((n.name = vd(e)) && (n.type !== "close" && (n.attributes = sd(e), e.eatWhile(ze), n.selfClosing = e.eat(os)), e.eat(gd))) return Object.assign(Ue(e, t), n);
      }
      return e.pos = t, null;
    };
    xd = Pt("<!--"), wd = Pt("-->"), kd = function (e) {
      let t = e.pos;
      if (cs(e, xd, wd, !0)) {
        let n = Ue(e, t);
        return n.type = "comment", n;
      }
      return null;
    }, Sd = Pt("<![CDATA["), Ed = Pt("]]>"), Td = function (e) {
      let t = e.pos;
      if (cs(e, Sd, Ed, !0)) {
        let n = Ue(e, t);
        return n.type = "cdata", n;
      }
      return null;
    }, Ad = {
      xml: !1,
      special: ["script", "style"],
      empty: ["img", "meta", "link", "br", "base", "hr", "area", "wbr", "col", "embed", "input", "param", "source", "track"]
    };
    It = Cd;
  });
function Od(e) {
  e = e.slice();
  let t;
  for (; t !== e.length;) t = e.length, Yr(e[0]) && e.shift(), Yr(at(e)) && e.pop();
  return e;
}
function vs(e) {
  return Od(e, Yr);
}
function Yr(e) {
  let t = e && e.type;
  return t === "whitespace" || t === "comment";
}
function ys(e, t) {
  let n = e.pos;
  for (let r = 0, i = t.length; r < i; r++) if (!e.eat(t.charCodeAt(r))) return e.pos = n, !1;
  return !0;
}
function Zr(e, t) {
  let n = e.pos;
  return e.eat(t) ? (e.start = n, !0) : !1;
}
function Ot(e, t) {
  let n = e.pos;
  return e.eatWhile(t) ? (e.start = n, !0) : !1;
}
function at(e) {
  return e[e.length - 1];
}
function Ve(e) {
  return e && e.valueOf();
}
function Rd(e) {
  if (_d(e.peek())) {
    let t = e.pos,
      n = $d.get(e.next()),
      r = new D(e, "separator", t);
    return r.property("type", n), r;
  }
}
function _d(e) {
  return e === xs || e === ws || e === ks || e === st || e === lt;
}
function Fd(e) {
  return e === st || e === lt;
}
function zd(e, t, n) {
  let r = new D(e, "arguments"),
    i = n ? Ss : Ud,
    o = [];
  for (let s = 0, a = t.length, l; s < a; s++) l = t[s], i(l) ? (r.add(ds(e, o) || Dd(e, l.start)), o.length = 0) : o.push(l);
  return o.length && r.add(ds(e, o)), r;
}
function ds(e, t) {
  if (t = vs(t), t.length) {
    let n = new D(e, "argument", t[0].start, at(t).end);
    for (let r = 0; r < t.length; r++) n.add(t[r]);
    return n;
  }
}
function Dd(e, t) {
  let n = new D(e, "argument", t, t);
  return n.property("empty", !0), n;
}
function Ud(e) {
  return e.property("type") === "comma";
}
function Ss(e) {
  return e.property("type") === "propertyTerminator";
}
function Pe(e) {
  return Ts(e) && new D(e, "ident");
}
function Ts(e) {
  let t = e.pos;
  return e.eat(Es), e.eat(As) ? (e.eatWhile(Cs), e.start = t, !0) : (e.pos = t, !1);
}
function As(e) {
  return e === Bd || e === Es || an(e) || e >= 128;
}
function Cs(e) {
  return qe(e) || As(e);
}
function ut(e, t, n, r, i) {
  let o = e.pos;
  if (e.eat(n)) {
    let s = r(e, o);
    if (s || i) return e.start = o, new D(e, t, o).add(s);
  }
  e.pos = o;
}
function ni(e) {
  return ut(e, "at-keyword", Md, Pe);
}
function ri(e, t) {
  let n = e.pos;
  if (t = t || Vd, (e.eat(Ns) || e.eat(Ps)) && e.eat(st)) {
    let r = new D(e, "interpolation", n),
      i = 1,
      o;
    for (; !e.eof();) if (e.eat(st)) i++;else if (e.eat(lt)) {
      if (i--, !i) return r.end = e.pos, r;
    } else if (o = t(e)) r.add(o);else break;
  }
  e.pos = n;
}
function qd(e) {
  let t = e.pos;
  return (e.eat(Ns) || e.eat(Ps)) && De(e, st, lt) ? (e.start = t, !0) : (e.pos = t, !1);
}
function Vd(e) {
  let t = e.pos;
  for (; !e.eof() && e.peek() !== lt;) $t(e) || e.next();
  if (t !== e.pos) return new D(e, "expression", t);
}
function ii(e) {
  return $t(e, !0);
}
function $t(e, t) {
  let n = e.peek(),
    r,
    i,
    o;
  if (it(n)) {
    e.start = e.pos, e.next();
    let s = n,
      a = e.pos;
    for (; !e.eof() && (r = e.pos, !(e.eat(s) || e.eat(ps)));) e.eat(92) ? e.eat(ps) : t && (o = ri(e)) && (i ? i.push(o) : i = [o]), e.next();
    if (t) {
      let l = new D(e, "string"),
        u = new D(e, "unquoted", a, r);
      return u.add(i), l.add(u), l.property("quote", s), l;
    }
    return !0;
  }
  return !1;
}
function ps(e) {
  return e === 10 || e === 13;
}
function Hd(e) {
  if (Is(e)) {
    let t = new D(e, "comment");
    return t.property("type", "single-line"), t;
  }
}
function Wd(e) {
  if (Os(e)) {
    let t = new D(e, "comment");
    return t.property("type", "multiline"), t;
  }
}
function Gd(e) {
  return Is(e) || Os(e);
}
function Is(e) {
  let t = e.pos;
  if (e.eat(fn) && e.eat(fn)) {
    for (e.start = t; !e.eof() && !Qd(e.next()););
    return !0;
  }
  return e.pos = t, !1;
}
function Os(e) {
  let t = e.pos;
  if (e.eat(fn) && e.eat(hs)) {
    for (; !e.eof() && !(e.next() === hs && e.eat(fn)););
    return e.start = t, !0;
  }
  return e.pos = t, !1;
}
function Qd(e) {
  return e === 10 || e === 13;
}
function Jd(e) {
  return He(e) && new D(e, "whitespace");
}
function He(e) {
  return Ot(e, ze);
}
function Zd(e) {
  let t = e.pos;
  if (e.eat(Xd)) {
    cn(e);
    let n = Pe(e);
    cn(e);
    let r = Kd(e);
    cn(e);
    let i = ii(e) || Pe(e);
    return cn(e), e.eat(Yd), new D(e, "attribute", t).add(n).add(r).add(i);
  }
}
function cn(e) {
  for (; !e.eof();) if (!He(e) && !Gd(e)) return !0;
}
function Kd(e) {
  return Ot(e, ep) && new D(e, "operator");
}
function ep(e) {
  return e === 126 || e === 124 || e === 94 || e === 36 || e === 42 || e === 61;
}
function si(e) {
  if ($s(e)) return new D(e, "backtick");
}
function $s(e) {
  let t = e.pos;
  return De(e, ms, ms) ? (e.start = t, !0) : !1;
}
function np(e) {
  return ut(e, "class", tp, Pe);
}
function op(e) {
  return e === Rs || e === _s || e === js || e === Ls;
}
function ap(e) {
  return ut(e, "hash", sp, lp, !0);
}
function lp(e) {
  if (up(e)) return new D(e, "hash-value");
}
function up(e) {
  return Ot(e, cp);
}
function cp(e) {
  return qe(e) || an(e, 65, 70) || e === 95 || e === 45 || e > 128;
}
function dp(e) {
  return ut(e, "id", fp, Pe);
}
function hp(e) {
  return ut(e, "important", pp, Pe);
}
function mp(e) {
  if (gp(e)) {
    let t = e.start,
      n = new D(e, "value"),
      r = bp(e) ? new D(e, "unit") : null;
    return new D(e, "number", t).add(n).add(r);
  }
}
function gp(e) {
  let t = e.pos;
  if (e.eat(yp), e.eatWhile(qe)) {
    e.start = t;
    let n = e.pos;
    return e.eat(gs) && e.eatWhile(qe) || (e.pos = n), !0;
  } else if (e.eat(gs) && e.eatWhile(qe)) return e.start = t, !0;
  return e.pos = t, !1;
}
function bp(e) {
  return Ts(e) || vp(e);
}
function vp(e) {
  return Zr(e, 37);
}
function yp(e) {
  return e === 45 || e === 43;
}
function Cp(e) {
  return Np(e) && new D(e, "operator");
}
function Np(e) {
  return Zr(e, zs) ? (e.eatWhile(Fs), !0) : !!Zr(e, Pp);
}
function zs(e) {
  return e === xp || e === Tp || e === Fs || e === Ap;
}
function Pp(e) {
  return e === wp || e === kp || e === Sp || e === Ep || zs(e);
}
function Ds(e) {
  return Ot(e, Rp);
}
function Rp(e) {
  return !isNaN(e) && !it(e) && !ze(e) && e !== 40 && e !== 41 && e !== 92 && !_p(e);
}
function _p(e) {
  return e >= 0 && e <= 8 || e === 11 || e >= 14 && e <= 31 || e === 127;
}
function Us(e) {
  let t = e.pos;
  if (ys(e, "url(")) {
    He(e);
    let n = ii(e) || $p(e);
    return He(e), e.eat(41), new D(e, "url", t).add(n);
  }
  e.pos = t;
}
function Bs(e) {
  let t = e.pos;
  return ys(e, "url(") ? (He(e), $t(e) || Ds(e), He(e), e.eat(41), e.start = t, !0) : (e.pos = t, !1);
}
function Lp(e) {
  return ut(e, "variable", Ms, jp);
}
function jp(e) {
  if (Fp(e)) return new D(e, "name");
}
function Fp(e) {
  return Ot(e, zp);
}
function zp(e) {
  return e === Ms || Cs(e);
}
function dn(e) {
  let t = Dp(e) || fs(e, dn);
  if (t && t.type === "ident") {
    let n = fs(e, dn);
    if (n) return new D(e, "function", t.start, n.end).add(t).add(n);
  }
  return t || Vp(e);
}
function Dp(e) {
  return qp(e) || Us(e) || Up(e) || Bp(e) || Rd(e);
}
function Up(e) {
  return ri(e) || si(e) || Pe(e) || ni(e) || np(e) || dp(e) || Op(e) || Zd(e) || ip(e);
}
function Bp(e) {
  return Us(e) || ii(e) || ri(e) || si(e) || mp(e) || ap(e) || Mp(e) || hp(e) || Cp(e);
}
function Mp(e) {
  return si(e) || Lp(e) || ni(e) || Pe(e);
}
function qp(e) {
  return oi(e) || Jd(e);
}
function Vp(e) {
  if (e.start = e.pos, e.next() != null) return new D(e, "unknown");
}
function Hp(e) {
  return ai(e, "selector");
}
function Wp(e) {
  let t = typeof e == "string" ? new rt(e) : e,
    n = [];
  for (; !t.eof();) n.push(dn(t));
  let r;
  if (n.length === 1) r = n[0];else {
    r = new D(t, "property-name", t.start, t.end);
    for (let i = 0, o = n.length; i < o; i++) r.add(n[i]);
  }
  return r;
}
function Gp(e) {
  return ai(e);
}
function Qp(e) {
  return ai(e);
}
function ai(e, t) {
  t = t || "item";
  let n = typeof e == "string" ? new rt(e) : e,
    r = [],
    i = [],
    o = () => {
      let a = vs(i);
      if (a.length) {
        let l = new D(n, t, a[0].start, at(a).end);
        for (let u = 0; u < a.length; u++) l.add(a[u]);
        r.push(l);
      }
      i.length = 0;
    },
    s;
  for (; !n.eof();) if (n.eat(44)) o();else if (s = dn(n)) s.type !== "comment" && i.push(s);else throw n.error("Unexpected character");
  return o(), r;
}
function Jp(e, t, n, r) {
  if (!t.length) return null;
  let i = t[0];
  return i.end = at(t).end, new Kr(e, i, n, r);
}
function Xp(e, t, n, r) {
  if (!t.length) return null;
  let i = 0,
    o,
    s = t[i++];
  return i < t.length ? (o = t[i++], o.type = "expression", o.end = at(t).end) : o = new D(e, "expression", s.end, s.end), new ei(e, s, o, n, r);
}
function Jr(e, t, n) {
  if (!t.length) return null;
  let r,
    i,
    o = 0,
    s = t[o++];
  return o < t.length && (i = t[o++], i.type = "value", i.end = at(t).end), s && i && (r = new D(e, "separator", s.end, i.start)), new ti(e, s, i, r, n);
}
function nh(e) {
  let t = typeof e == "string" ? new rt(e) : e,
    n = new Xr(),
    r = n,
    i,
    o,
    s,
    a = [],
    l = () => {
      o && (a.push(o), o = null);
    };
  for (; !t.eof();) if (!He(t)) {
    if (s = oi(t)) {
      n.addComment(s);
      continue;
    }
    if (t.start = t.pos, t.eatWhile(Zp)) a.length || (o ? l() : o = new D(t, "preparse"));else if (t.eat(Kp)) l(), r.add(Jr(t, a, new D(t, "termintator"))), a.length = 0;else if (t.eat(eh)) l(), a.length > 0 && (i = a[0].type === "at-keyword" ? Xp(t, a, new D(t, "body-start")) : Jp(t, a, new D(t, "body-start")), r.add(i), r = i, a.length = 0);else if (t.eat(th)) l(), r.add(Jr(t, a)), r.type !== "stylesheet" && (r.contentEndToken = new D(t, "body-end"), r = r.parent), a.length = 0;else if (s = ni(t)) l(), a.push(s);else if (Bs(t) || qd(t) || $s(t) || rh(t, n) || $t(t) || t.next()) o = o || new D(t, "preparse"), o.end = t.pos;else throw new Error(`Unexpected end-of-stream at ${t.pos}`);
  }
  for (o && a.push(o), r.add(Jr(t, a)), t.start = t.pos; r && r !== n;) r.contentEndToken = new D(t, "body-end"), r = r.parent;
  return n;
}
function rh(e, t) {
  if (e.eat(bs)) {
    let n = 1,
      r;
    for (; !e.eof();) if (e.eat(Yp)) {
      if (n--, !n) break;
    } else if (e.eat(bs)) n++;else {
      if (Bs(e) || $t(e)) continue;
      if (r = oi(e)) {
        t.addComment(r);
        continue;
      } else e.next();
    }
    return !0;
  }
  return !1;
}
var ot,
  Xr,
  D,
  xs,
  ws,
  ks,
  st,
  lt,
  $d,
  Ld,
  jd,
  fs,
  Es,
  Bd,
  Md,
  Ns,
  Ps,
  hs,
  fn,
  oi,
  Xd,
  Yd,
  ms,
  tp,
  Rs,
  _s,
  Ls,
  js,
  rp,
  ip,
  sp,
  fp,
  pp,
  gs,
  xp,
  wp,
  kp,
  Sp,
  Ep,
  Tp,
  Fs,
  Ap,
  Ip,
  Op,
  $p,
  Ms,
  Kr,
  ei,
  ti,
  bs,
  Yp,
  Zp,
  Kp,
  eh,
  th,
  Te,
  Rt = re(() => {
    qr();
    Hr();
    ot = class {
      constructor(t) {
        this.type = t, this.children = [], this.parent = null;
      }
      get firstChild() {
        return this.children[0];
      }
      get nextSibling() {
        let t = this.index();
        return t !== -1 ? this.parent.children[t + 1] : null;
      }
      get previousSibling() {
        let t = this.index();
        return t !== -1 ? this.parent.children[t - 1] : null;
      }
      index() {
        return this.parent ? this.parent.children.indexOf(this) : -1;
      }
      add(t) {
        return t && (t.remove(), this.children.push(t), t.parent = this), this;
      }
      remove() {
        if (this.parent) {
          let t = this.index();
          t !== -1 && (this.parent.children.splice(t, 1), this.parent = null);
        }
        return this;
      }
    }, Xr = class extends ot {
      constructor() {
        super("stylesheet"), this.comments = [];
      }
      get start() {
        let t = this.firstChild;
        return t && t.start;
      }
      get end() {
        let t = this.children[this.children.length - 1];
        return t && t.end;
      }
      addComment(t) {
        this.comments.push(t);
      }
    };
    D = class {
      constructor(t, n, r, i) {
        this.stream = t, this.start = r ?? t.start, this.end = i ?? t.pos, this.type = n, this._props = null, this._value = null, this._items = null;
      }
      get size() {
        return this._items ? this._items.length : 0;
      }
      get items() {
        return this._items;
      }
      clone(t, n) {
        return new this.constructor(this.stream, this.type, t ?? this.start, n ?? this.end);
      }
      add(t) {
        if (Array.isArray(t)) for (let n = 0, r = t.length; n < r; n++) this.add(t[n]);else t && (this._items ? this._items.push(t) : this._items = [t]);
        return this;
      }
      remove(t) {
        if (this._items) {
          let n = this._items.indexOf(t);
          n !== -1 && this._items.splice(n, 1);
        }
        return this;
      }
      item(t) {
        let n = this.size;
        return this._items && this._items[(n + t) % n];
      }
      limit() {
        return this.stream.limit(this.start, this.end);
      }
      slice(t, n) {
        let r = this.clone(),
          i = this._items && this._items.slice(t, n);
        return i && i.length ? (r.start = i[0].start, r.end = i[i.length - 1].end, r.add(i)) : i && (r.start = r.end), r;
      }
      property(t, n) {
        return typeof n < "u" && (this._props || (this._props = {}), this._props[t] = n), this._props && this._props[t];
      }
      toString() {
        return `${this.valueOf()} [${this.start}, ${this.end}] (${this.type})`;
      }
      valueOf() {
        return this._value === null && (this._value = this.stream.substring(this.start, this.end)), this._value;
      }
    }, xs = 44, ws = 58, ks = 59, st = 123, lt = 125, $d = new Map().set(xs, "comma").set(ws, "propertyDelimiter").set(ks, "propertyTerminator").set(st, "ruleStart").set(lt, "ruleEnd");
    Ld = 40, jd = 41, fs = function (e, t) {
      if (e.peek() === Ld) {
        let n = e.pos;
        e.next();
        let r = [],
          i,
          o = !1;
        for (; !e.eof() && !(Fd(e.peek()) || e.eat(jd) || (i = t(e), !i));) Ss(i) && (o = !0), r.push(i);
        return e.start = n, zd(e, r, o);
      }
    };
    Es = 45, Bd = 95;
    Md = 64;
    Ns = 35, Ps = 64;
    hs = 42, fn = 47, oi = function (e) {
      return Hd(e) || Wd(e);
    };
    Xd = 91, Yd = 93;
    ms = 96;
    tp = 46;
    Rs = 43, _s = 126, Ls = 62, js = 38, rp = {
      [Rs]: "adjacentSibling",
      [_s]: "generalSibling",
      [Ls]: "child",
      [js]: "nesting"
    }, ip = function (e) {
      if (op(e.peek())) {
        let t = e.pos,
          n = rp[e.next()],
          r = new D(e, "combinator", t);
        return r.property("type", n), r;
      }
    };
    sp = 35;
    fp = 35;
    pp = 33;
    gs = 46;
    xp = 33, wp = 42, kp = 43, Sp = 45, Ep = 47, Tp = 60, Fs = 61, Ap = 62;
    Ip = 58, Op = function (e) {
      let t = e.pos;
      if (e.eatWhile(Ip)) {
        let n = Pe(e);
        if (n) return new D(e, "pseudo", t).add(n);
      }
      e.pos = t;
    }, $p = function (e) {
      return Ds(e) && new D(e, "unquoted");
    };
    Ms = 36;
    Kr = class extends ot {
      constructor(t, n, r, i) {
        super("rule"), this.stream = t, this.selectorToken = n, this.contentStartToken = r, this.contentEndToken = i || r, this._parsedSelector = null;
      }
      get selector() {
        return Ve(this.selectorToken);
      }
      get parsedSelector() {
        return this._parsedSelector || (this._parsedSelector = Hp(this.selectorToken.limit())), this._parsedSelector;
      }
      get start() {
        return this.selectorToken && this.selectorToken.start;
      }
      get end() {
        let t = this.contentEndToken || this.contentStartToken || this.nameToken;
        return t && t.end;
      }
    };
    ei = class extends ot {
      constructor(t, n, r, i, o) {
        super("at-rule"), this.stream = t, this.nameToken = n, this.expressionToken = r, this.contentStartToken = i, this.contentEndToken = o || i, this._parsedExpression = null;
      }
      get name() {
        return Ve(this.nameToken && this.nameToken.item(0));
      }
      get expression() {
        return Ve(this.expressionToken);
      }
      get parsedExpression() {
        return this._parsedExpression || (this._parsedExpression = Qp(this.expressionToken.limit())), this._parsedExpression;
      }
      get start() {
        return this.nameToken && this.nameToken.start;
      }
      get end() {
        let t = this.contentEndToken || this.contentStartToken || this.nameToken;
        return t && t.end;
      }
    };
    ti = class extends ot {
      constructor(t, n, r, i, o) {
        super("property"), this.stream = t, this.nameToken = n, this.valueToken = r, this._parsedName = null, this._parsedValue = null, this.separatorToken = i, this.terminatorToken = o;
      }
      get name() {
        return Ve(this.nameToken);
      }
      get parsedName() {
        return this._parsedName || (this._parsedName = Wp(this.nameToken.limit())), this._parsedName;
      }
      get value() {
        return Ve(this.valueToken);
      }
      get parsedValue() {
        return this._parsedValue || (this._parsedValue = Gp(this.valueToken.limit())), this._parsedValue;
      }
      get separator() {
        return Ve(this.separatorToken);
      }
      get terminator() {
        return Ve(this.terminatorToken);
      }
      get start() {
        let t = this.nameToken || this.separatorToken || this.valueToken || this.terminatorToken;
        return t && t.start;
      }
      get end() {
        let t = this.terminatorToken || this.valueToken || this.separatorToken || this.nameToken;
        return t && t.end;
      }
    }, bs = 40, Yp = 41, Zp = 58, Kp = 59, eh = 123, th = 125;
    Te = nh;
  });
var pn,
  qs = re(() => {
    "use strict";

    pn = class e {
      constructor(t, n, r) {
        this.document = t, this.start = this.pos = n || 0, this._sof = r ? r[0] : 0, this._eof = r ? r[1] : t.getText().length;
      }
      sof() {
        return this.pos <= this._sof;
      }
      eof() {
        return this.pos >= this._eof;
      }
      limit(t, n) {
        return new e(this.document, t, [t, n]);
      }
      peek() {
        return this.eof() ? NaN : this.document.getText().charCodeAt(this.pos);
      }
      next() {
        if (this.eof()) return NaN;
        let t = this.document.getText().charCodeAt(this.pos);
        return this.pos++, this.eof() && (this.pos = this._eof), t;
      }
      backUp(t) {
        return this.pos -= t, this.pos < 0 && (this.pos = 0), this.peek();
      }
      current() {
        return this.substring(this.start, this.pos);
      }
      substring(t, n) {
        return this.document.getText().substring(t, n);
      }
      error(t) {
        return new Error(`${t} at offset ${this.pos}`);
      }
      eat(t) {
        let n = this.peek(),
          r = typeof t == "function" ? t(n) : n === t;
        return r && this.next(), r;
      }
      eatWhile(t) {
        let n = this.pos;
        for (; !this.eof() && this.eat(t););
        return this.pos !== n;
      }
    };
  });
function li(e, t) {
  if (e.length <= 1) return e;
  let n = e.length / 2 | 0,
    r = e.slice(0, n),
    i = e.slice(n);
  li(r, t), li(i, t);
  let o = 0,
    s = 0,
    a = 0;
  for (; o < r.length && s < i.length;) t(r[o], i[s]) <= 0 ? e[a++] = r[o++] : e[a++] = i[s++];
  for (; o < r.length;) e[a++] = r[o++];
  for (; s < i.length;) e[a++] = i[s++];
  return e;
}
function Vs(e, t, n = 0) {
  let r = t ? [n] : [];
  for (let i = 0; i < e.length; i++) {
    let o = e.charCodeAt(i);
    Hs(o) && (o === 13 && i + 1 < e.length && e.charCodeAt(i + 1) === 10 && i++, r.push(n + i + 1));
  }
  return r;
}
function Hs(e) {
  return e === 13 || e === 10;
}
function Ws(e) {
  let t = e.start,
    n = e.end;
  return t.line > n.line || t.line === n.line && t.character > n.character ? {
    start: n,
    end: t
  } : e;
}
function ih(e) {
  let t = Ws(e.range);
  return t !== e.range ? {
    newText: e.newText,
    range: t
  } : e;
}
var hn,
  mn,
  Gs = re(() => {
    "use strict";

    hn = class e {
      constructor(t, n, r, i) {
        this._uri = t, this._languageId = n, this._version = r, this._content = i, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(t) {
        if (t) {
          let n = this.offsetAt(t.start),
            r = this.offsetAt(t.end);
          return this._content.substring(n, r);
        }
        return this._content;
      }
      update(t, n) {
        for (let r of t) if (e.isIncremental(r)) {
          let i = Ws(r.range),
            o = this.offsetAt(i.start),
            s = this.offsetAt(i.end);
          this._content = this._content.substring(0, o) + r.text + this._content.substring(s, this._content.length);
          let a = Math.max(i.start.line, 0),
            l = Math.max(i.end.line, 0),
            u = this._lineOffsets,
            c = Vs(r.text, !1, o);
          if (l - a === c.length) for (let y = 0, g = c.length; y < g; y++) u[y + a + 1] = c[y];else c.length < 1e4 ? u.splice(a + 1, l - a, ...c) : this._lineOffsets = u = u.slice(0, a + 1).concat(c, u.slice(l + 1));
          let f = r.text.length - (s - o);
          if (f !== 0) for (let y = a + 1 + c.length, g = u.length; y < g; y++) u[y] = u[y] + f;
        } else if (e.isFull(r)) this._content = r.text, this._lineOffsets = void 0;else throw new Error("Unknown change event received");
        this._version = n;
      }
      getLineOffsets() {
        return this._lineOffsets === void 0 && (this._lineOffsets = Vs(this._content, !0)), this._lineOffsets;
      }
      positionAt(t) {
        t = Math.max(Math.min(t, this._content.length), 0);
        let n = this.getLineOffsets(),
          r = 0,
          i = n.length;
        if (i === 0) return {
          line: 0,
          character: t
        };
        for (; r < i;) {
          let s = Math.floor((r + i) / 2);
          n[s] > t ? i = s : r = s + 1;
        }
        let o = r - 1;
        return t = this.ensureBeforeEOL(t, n[o]), {
          line: o,
          character: t - n[o]
        };
      }
      offsetAt(t) {
        let n = this.getLineOffsets();
        if (t.line >= n.length) return this._content.length;
        if (t.line < 0) return 0;
        let r = n[t.line];
        if (t.character <= 0) return r;
        let i = t.line + 1 < n.length ? n[t.line + 1] : this._content.length,
          o = Math.min(r + t.character, i);
        return this.ensureBeforeEOL(o, r);
      }
      ensureBeforeEOL(t, n) {
        for (; t > n && Hs(this._content.charCodeAt(t - 1));) t--;
        return t;
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
      static isIncremental(t) {
        let n = t;
        return n != null && typeof n.text == "string" && n.range !== void 0 && (n.rangeLength === void 0 || typeof n.rangeLength == "number");
      }
      static isFull(t) {
        let n = t;
        return n != null && typeof n.text == "string" && n.range === void 0 && n.rangeLength === void 0;
      }
    };
    (function (e) {
      function t(i, o, s, a) {
        return new hn(i, o, s, a);
      }
      e.create = t;
      function n(i, o, s) {
        if (i instanceof hn) return i.update(o, s), i;
        throw new Error("TextDocument.update: document must be created by TextDocument.create");
      }
      e.update = n;
      function r(i, o) {
        let s = i.getText(),
          a = li(o.map(ih), (c, f) => {
            let y = c.range.start.line - f.range.start.line;
            return y === 0 ? c.range.start.character - f.range.start.character : y;
          }),
          l = 0,
          u = [];
        for (let c of a) {
          let f = i.offsetAt(c.range.start);
          if (f < l) throw new Error("Overlapping edit");
          f > l && u.push(s.substring(l, f)), c.newText.length && u.push(c.newText), l = i.offsetAt(c.range.end);
        }
        return u.push(s.substr(l)), u.join("");
      }
      e.applyEdits = r;
    })(mn || (mn = {}));
  });
function H(e, t) {
  let n = e.uri.toString(),
    r = gn.get(n),
    i = e.version;
  if (t && r && i === r.key) return r.value;
  let s = (se(e.languageId) ? Te : It)(e.getText());
  return t && gn.set(n, {
    key: i,
    value: s
  }), s;
}
function Qs(e) {
  let t = e.uri.toString();
  gn.set(t, void 0);
}
function Js(e) {
  let t = e.uri.toString();
  gn.delete(t);
}
var gn,
  pe = re(() => {
    "use strict";

    Qr();
    Rt();
    le();
    gn = new Map();
  });