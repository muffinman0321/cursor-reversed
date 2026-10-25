var Wm = Object.create;
var no = Object.defineProperty;
var Qm = Object.getOwnPropertyDescriptor;
var Jm = Object.getOwnPropertyNames;
var Xm = Object.getPrototypeOf,
  Zm = Object.prototype.hasOwnProperty;
var E = (r, e) => () => (e || r((e = {
    exports: {}
  }).exports, e), e.exports),
  pt = (r, e) => {
    for (var t in e) no(r, t, {
      get: e[t],
      enumerable: !0
    });
  },
  Fc = (r, e, t, n) => {
    if (e && typeof e == "object" || typeof e == "function") for (let o of Jm(e)) !Zm.call(r, o) && o !== t && no(r, o, {
      get: () => e[o],
      enumerable: !(n = Qm(e, o)) || n.enumerable
    });
    return r;
  };
var J = (r, e, t) => (t = r != null ? Wm(Xm(r)) : {}, Fc(e || !r || !r.__esModule ? no(t, "default", {
    value: r,
    enumerable: !0
  }) : t, r)),
  ef = r => Fc(no({}, "__esModule", {
    value: !0
  }), r);
var xr = E((ba, Fl) => {
  var ti = require("buffer"),
    Ye = ti.Buffer;
  function Ll(r, e) {
    for (var t in r) e[t] = r[t];
  }
  Ye.from && Ye.alloc && Ye.allocUnsafe && Ye.allocUnsafeSlow ? Fl.exports = ti : (Ll(ti, ba), ba.Buffer = ar);
  function ar(r, e, t) {
    return Ye(r, e, t);
  }
  ar.prototype = Object.create(Ye.prototype);
  Ll(Ye, ar);
  ar.from = function (r, e, t) {
    if (typeof r == "number") throw new TypeError("Argument must not be a number");
    return Ye(r, e, t);
  };
  ar.alloc = function (r, e, t) {
    if (typeof r != "number") throw new TypeError("Argument must be a number");
    var n = Ye(r);
    return e !== void 0 ? typeof t == "string" ? n.fill(e, t) : n.fill(e) : n.fill(0), n;
  };
  ar.allocUnsafe = function (r) {
    if (typeof r != "number") throw new TypeError("Argument must be a number");
    return Ye(r);
  };
  ar.allocUnsafeSlow = function (r) {
    if (typeof r != "number") throw new TypeError("Argument must be a number");
    return ti.SlowBuffer(r);
  };
});
var Na = E((TO, Hl) => {
  var ri = xr().Buffer,
    Tg = require("stream"),
    Cg = require("util");
  function ni(r) {
    if (this.buffer = null, this.writable = !0, this.readable = !0, !r) return this.buffer = ri.alloc(0), this;
    if (typeof r.pipe == "function") return this.buffer = ri.alloc(0), r.pipe(this), this;
    if (r.length || typeof r == "object") return this.buffer = r, this.writable = !1, process.nextTick(function () {
      this.emit("end", r), this.readable = !1, this.emit("close");
    }.bind(this)), this;
    throw new TypeError("Unexpected data type (" + typeof r + ")");
  }
  Cg.inherits(ni, Tg);
  ni.prototype.write = function (e) {
    this.buffer = ri.concat([this.buffer, ri.from(e)]), this.emit("data", e);
  };
  ni.prototype.end = function (e) {
    e && this.write(e), this.emit("end", e), this.emit("close"), this.writable = !1, this.readable = !1;
  };
  Hl.exports = ni;
});
var ql = E((CO, Bl) => {
  "use strict";

  var Fn = require("buffer").Buffer,
    Ma = require("buffer").SlowBuffer;
  Bl.exports = oi;
  function oi(r, e) {
    if (!Fn.isBuffer(r) || !Fn.isBuffer(e) || r.length !== e.length) return !1;
    for (var t = 0, n = 0; n < r.length; n++) t |= r[n] ^ e[n];
    return t === 0;
  }
  oi.install = function () {
    Fn.prototype.equal = Ma.prototype.equal = function (e) {
      return oi(this, e);
    };
  };
  var Sg = Fn.prototype.equal,
    Ig = Ma.prototype.equal;
  oi.restore = function () {
    Fn.prototype.equal = Sg, Ma.prototype.equal = Ig;
  };
});
var Vl = E((SO, Gl) => {
  "use strict";

  function Da(r) {
    var e = (r / 8 | 0) + (r % 8 === 0 ? 0 : 1);
    return e;
  }
  var _g = {
    ES256: Da(256),
    ES384: Da(384),
    ES512: Da(521)
  };
  function vg(r) {
    var e = _g[r];
    if (e) return e;
    throw new Error('Unknown algorithm "' + r + '"');
  }
  Gl.exports = vg;
});
var Ql = E((IO, Wl) => {
  "use strict";

  var ii = xr().Buffer,
    Kl = Vl(),
    si = 128,
    zl = 0,
    Rg = 32,
    wg = 16,
    kg = 2,
    Yl = wg | Rg | zl << 6,
    ai = kg | zl << 6;
  function Pg(r) {
    return r.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function jl(r) {
    if (ii.isBuffer(r)) return r;
    if (typeof r == "string") return ii.from(r, "base64");
    throw new TypeError("ECDSA signature must be a Base64 string or a Buffer");
  }
  function Og(r, e) {
    r = jl(r);
    var t = Kl(e),
      n = t + 1,
      o = r.length,
      i = 0;
    if (r[i++] !== Yl) throw new Error('Could not find expected "seq"');
    var s = r[i++];
    if (s === (si | 1) && (s = r[i++]), o - i < s) throw new Error('"seq" specified length of "' + s + '", only "' + (o - i) + '" remaining');
    if (r[i++] !== ai) throw new Error('Could not find expected "int" for "r"');
    var a = r[i++];
    if (o - i - 2 < a) throw new Error('"r" specified length of "' + a + '", only "' + (o - i - 2) + '" available');
    if (n < a) throw new Error('"r" specified length of "' + a + '", max of "' + n + '" is acceptable');
    var c = i;
    if (i += a, r[i++] !== ai) throw new Error('Could not find expected "int" for "s"');
    var l = r[i++];
    if (o - i !== l) throw new Error('"s" specified length of "' + l + '", expected "' + (o - i) + '"');
    if (n < l) throw new Error('"s" specified length of "' + l + '", max of "' + n + '" is acceptable');
    var d = i;
    if (i += l, i !== o) throw new Error('Expected to consume entire buffer, but "' + (o - i) + '" bytes remain');
    var u = t - a,
      g = t - l,
      m = ii.allocUnsafe(u + a + g + l);
    for (i = 0; i < u; ++i) m[i] = 0;
    r.copy(m, i, c + Math.max(-u, 0), c + a), i = t;
    for (var A = i; i < A + g; ++i) m[i] = 0;
    return r.copy(m, i, d + Math.max(-g, 0), d + l), m = m.toString("base64"), m = Pg(m), m;
  }
  function $l(r, e, t) {
    for (var n = 0; e + n < t && r[e + n] === 0;) ++n;
    var o = r[e + n] >= si;
    return o && --n, n;
  }
  function bg(r, e) {
    r = jl(r);
    var t = Kl(e),
      n = r.length;
    if (n !== t * 2) throw new TypeError('"' + e + '" signatures must be "' + t * 2 + '" bytes, saw "' + n + '"');
    var o = $l(r, 0, t),
      i = $l(r, t, r.length),
      s = t - o,
      a = t - i,
      c = 2 + s + 1 + 1 + a,
      l = c < si,
      d = ii.allocUnsafe((l ? 2 : 3) + c),
      u = 0;
    return d[u++] = Yl, l ? d[u++] = c : (d[u++] = si | 1, d[u++] = c & 255), d[u++] = ai, d[u++] = s, o < 0 ? (d[u++] = 0, u += r.copy(d, u, 0, t)) : u += r.copy(d, u, o, t), d[u++] = ai, d[u++] = a, i < 0 ? (d[u++] = 0, r.copy(d, u, t)) : r.copy(d, u, t + i), d;
  }
  Wl.exports = {
    derToJose: Og,
    joseToDer: bg
  };
});
var La = E((_O, id) => {
  var Ng = ql(),
    Fr = xr().Buffer,
    je = require("crypto"),
    Xl = Ql(),
    Jl = require("util"),
    Mg = `"%s" is not a valid algorithm.
  Supported algorithms are:
  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".`,
    Hn = "secret must be a string or buffer",
    Lr = "key must be a string or a buffer",
    Dg = "key must be a string, a buffer or an object",
    Ua = typeof je.createPublicKey == "function";
  Ua && (Lr += " or a KeyObject", Hn += "or a KeyObject");
  function Zl(r) {
    if (!Fr.isBuffer(r) && typeof r != "string" && (!Ua || typeof r != "object" || typeof r.type != "string" || typeof r.asymmetricKeyType != "string" || typeof r.export != "function")) throw Be(Lr);
  }
  function ed(r) {
    if (!Fr.isBuffer(r) && typeof r != "string" && typeof r != "object") throw Be(Dg);
  }
  function Ug(r) {
    if (!Fr.isBuffer(r)) {
      if (typeof r == "string") return r;
      if (!Ua || typeof r != "object" || r.type !== "secret" || typeof r.export != "function") throw Be(Hn);
    }
  }
  function xa(r) {
    return r.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function td(r) {
    r = r.toString();
    var e = 4 - r.length % 4;
    if (e !== 4) for (var t = 0; t < e; ++t) r += "=";
    return r.replace(/\-/g, "+").replace(/_/g, "/");
  }
  function Be(r) {
    var e = [].slice.call(arguments, 1),
      t = Jl.format.bind(Jl, r).apply(null, e);
    return new TypeError(t);
  }
  function xg(r) {
    return Fr.isBuffer(r) || typeof r == "string";
  }
  function Bn(r) {
    return xg(r) || (r = JSON.stringify(r)), r;
  }
  function rd(r) {
    return function (t, n) {
      Ug(n), t = Bn(t);
      var o = je.createHmac("sha" + r, n),
        i = (o.update(t), o.digest("base64"));
      return xa(i);
    };
  }
  function Lg(r) {
    return function (t, n, o) {
      var i = rd(r)(t, o);
      return Ng(Fr.from(n), Fr.from(i));
    };
  }
  function nd(r) {
    return function (t, n) {
      ed(n), t = Bn(t);
      var o = je.createSign("RSA-SHA" + r),
        i = (o.update(t), o.sign(n, "base64"));
      return xa(i);
    };
  }
  function od(r) {
    return function (t, n, o) {
      Zl(o), t = Bn(t), n = td(n);
      var i = je.createVerify("RSA-SHA" + r);
      return i.update(t), i.verify(o, n, "base64");
    };
  }
  function Fg(r) {
    return function (t, n) {
      ed(n), t = Bn(t);
      var o = je.createSign("RSA-SHA" + r),
        i = (o.update(t), o.sign({
          key: n,
          padding: je.constants.RSA_PKCS1_PSS_PADDING,
          saltLength: je.constants.RSA_PSS_SALTLEN_DIGEST
        }, "base64"));
      return xa(i);
    };
  }
  function Hg(r) {
    return function (t, n, o) {
      Zl(o), t = Bn(t), n = td(n);
      var i = je.createVerify("RSA-SHA" + r);
      return i.update(t), i.verify({
        key: o,
        padding: je.constants.RSA_PKCS1_PSS_PADDING,
        saltLength: je.constants.RSA_PSS_SALTLEN_DIGEST
      }, n, "base64");
    };
  }
  function Bg(r) {
    var e = nd(r);
    return function () {
      var n = e.apply(null, arguments);
      return n = Xl.derToJose(n, "ES" + r), n;
    };
  }
  function qg(r) {
    var e = od(r);
    return function (n, o, i) {
      o = Xl.joseToDer(o, "ES" + r).toString("base64");
      var s = e(n, o, i);
      return s;
    };
  }
  function Gg() {
    return function () {
      return "";
    };
  }
  function Vg() {
    return function (e, t) {
      return t === "";
    };
  }
  id.exports = function (e) {
    var t = {
        hs: rd,
        rs: nd,
        ps: Fg,
        es: Bg,
        none: Gg
      },
      n = {
        hs: Lg,
        rs: od,
        ps: Hg,
        es: qg,
        none: Vg
      },
      o = e.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/i);
    if (!o) throw Be(Mg, e);
    var i = (o[1] || o[3]).toLowerCase(),
      s = o[2];
    return {
      sign: t[i](s),
      verify: n[i](s)
    };
  };
});
var Fa = E((vO, sd) => {
  var $g = require("buffer").Buffer;
  sd.exports = function (e) {
    return typeof e == "string" ? e : typeof e == "number" || $g.isBuffer(e) ? e.toString() : JSON.stringify(e);
  };
});
var hd = E((RO, ud) => {
  var Kg = xr().Buffer,
    ad = Na(),
    zg = La(),
    Yg = require("stream"),
    cd = Fa(),
    Ha = require("util");
  function ld(r, e) {
    return Kg.from(r, e).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
  }
  function jg(r, e, t) {
    t = t || "utf8";
    var n = ld(cd(r), "binary"),
      o = ld(cd(e), t);
    return Ha.format("%s.%s", n, o);
  }
  function dd(r) {
    var e = r.header,
      t = r.payload,
      n = r.secret || r.privateKey,
      o = r.encoding,
      i = zg(e.alg),
      s = jg(e, t, o),
      a = i.sign(s, n);
    return Ha.format("%s.%s", s, a);
  }
  function ci(r) {
    var e = r.secret || r.privateKey || r.key,
      t = new ad(e);
    this.readable = !0, this.header = r.header, this.encoding = r.encoding, this.secret = this.privateKey = this.key = t, this.payload = new ad(r.payload), this.secret.once("close", function () {
      !this.payload.writable && this.readable && this.sign();
    }.bind(this)), this.payload.once("close", function () {
      !this.secret.writable && this.readable && this.sign();
    }.bind(this));
  }
  Ha.inherits(ci, Yg);
  ci.prototype.sign = function () {
    try {
      var e = dd({
        header: this.header,
        payload: this.payload.buffer,
        secret: this.secret.buffer,
        encoding: this.encoding
      });
      return this.emit("done", e), this.emit("data", e), this.emit("end"), this.readable = !1, e;
    } catch (t) {
      this.readable = !1, this.emit("error", t), this.emit("close");
    }
  };
  ci.sign = dd;
  ud.exports = ci;
});
var Sd = E((wO, Cd) => {
  var md = xr().Buffer,
    pd = Na(),
    Wg = La(),
    Qg = require("stream"),
    fd = Fa(),
    Jg = require("util"),
    Xg = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;
  function Zg(r) {
    return Object.prototype.toString.call(r) === "[object Object]";
  }
  function eE(r) {
    if (Zg(r)) return r;
    try {
      return JSON.parse(r);
    } catch {
      return;
    }
  }
  function gd(r) {
    var e = r.split(".", 1)[0];
    return eE(md.from(e, "base64").toString("binary"));
  }
  function tE(r) {
    return r.split(".", 2).join(".");
  }
  function Ed(r) {
    return r.split(".")[2];
  }
  function rE(r, e) {
    e = e || "utf8";
    var t = r.split(".")[1];
    return md.from(t, "base64").toString(e);
  }
  function Ad(r) {
    return Xg.test(r) && !!gd(r);
  }
  function yd(r, e, t) {
    if (!e) {
      var n = new Error("Missing algorithm parameter for jws.verify");
      throw n.code = "MISSING_ALGORITHM", n;
    }
    r = fd(r);
    var o = Ed(r),
      i = tE(r),
      s = Wg(e);
    return s.verify(i, o, t);
  }
  function Td(r, e) {
    if (e = e || {}, r = fd(r), !Ad(r)) return null;
    var t = gd(r);
    if (!t) return null;
    var n = rE(r);
    return (t.typ === "JWT" || e.json) && (n = JSON.parse(n, e.encoding)), {
      header: t,
      payload: n,
      signature: Ed(r)
    };
  }
  function Hr(r) {
    r = r || {};
    var e = r.secret || r.publicKey || r.key,
      t = new pd(e);
    this.readable = !0, this.algorithm = r.algorithm, this.encoding = r.encoding, this.secret = this.publicKey = this.key = t, this.signature = new pd(r.signature), this.secret.once("close", function () {
      !this.signature.writable && this.readable && this.verify();
    }.bind(this)), this.signature.once("close", function () {
      !this.secret.writable && this.readable && this.verify();
    }.bind(this));
  }
  Jg.inherits(Hr, Qg);
  Hr.prototype.verify = function () {
    try {
      var e = yd(this.signature.buffer, this.algorithm, this.key.buffer),
        t = Td(this.signature.buffer, this.encoding);
      return this.emit("done", e, t), this.emit("data", e), this.emit("end"), this.readable = !1, e;
    } catch (n) {
      this.readable = !1, this.emit("error", n), this.emit("close");
    }
  };
  Hr.decode = Td;
  Hr.isValid = Ad;
  Hr.verify = yd;
  Cd.exports = Hr;
});
var di = E(Ot => {
  var Id = hd(),
    li = Sd(),
    nE = ["HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512"];
  Ot.ALGORITHMS = nE;
  Ot.sign = Id.sign;
  Ot.verify = li.verify;
  Ot.decode = li.decode;
  Ot.isValid = li.isValid;
  Ot.createSign = function (e) {
    return new Id(e);
  };
  Ot.createVerify = function (e) {
    return new li(e);
  };
});
var Ba = E((PO, _d) => {
  var oE = di();
  _d.exports = function (r, e) {
    e = e || {};
    var t = oE.decode(r, e);
    if (!t) return null;
    var n = t.payload;
    if (typeof n == "string") try {
      var o = JSON.parse(n);
      o !== null && typeof o == "object" && (n = o);
    } catch {}
    return e.complete === !0 ? {
      header: t.header,
      payload: n,
      signature: t.signature
    } : n;
  };
});
var qn = E((OO, vd) => {
  var ui = function (r, e) {
    Error.call(this, r), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor), this.name = "JsonWebTokenError", this.message = r, e && (this.inner = e);
  };
  ui.prototype = Object.create(Error.prototype);
  ui.prototype.constructor = ui;
  vd.exports = ui;
});
var qa = E((bO, wd) => {
  var Rd = qn(),
    hi = function (r, e) {
      Rd.call(this, r), this.name = "NotBeforeError", this.date = e;
    };
  hi.prototype = Object.create(Rd.prototype);
  hi.prototype.constructor = hi;
  wd.exports = hi;
});
var Ga = E((NO, Pd) => {
  var kd = qn(),
    pi = function (r, e) {
      kd.call(this, r), this.name = "TokenExpiredError", this.expiredAt = e;
    };
  pi.prototype = Object.create(kd.prototype);
  pi.prototype.constructor = pi;
  Pd.exports = pi;
});
var bd = E((MO, Od) => {
  var Br = 1e3,
    qr = Br * 60,
    Gr = qr * 60,
    cr = Gr * 24,
    iE = cr * 7,
    sE = cr * 365.25;
  Od.exports = function (r, e) {
    e = e || {};
    var t = typeof r;
    if (t === "string" && r.length > 0) return aE(r);
    if (t === "number" && isFinite(r)) return e.long ? lE(r) : cE(r);
    throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(r));
  };
  function aE(r) {
    if (r = String(r), !(r.length > 100)) {
      var e = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(r);
      if (e) {
        var t = parseFloat(e[1]),
          n = (e[2] || "ms").toLowerCase();
        switch (n) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return t * sE;
          case "weeks":
          case "week":
          case "w":
            return t * iE;
          case "days":
          case "day":
          case "d":
            return t * cr;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return t * Gr;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return t * qr;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return t * Br;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return t;
          default:
            return;
        }
      }
    }
  }
  function cE(r) {
    var e = Math.abs(r);
    return e >= cr ? Math.round(r / cr) + "d" : e >= Gr ? Math.round(r / Gr) + "h" : e >= qr ? Math.round(r / qr) + "m" : e >= Br ? Math.round(r / Br) + "s" : r + "ms";
  }
  function lE(r) {
    var e = Math.abs(r);
    return e >= cr ? mi(r, e, cr, "day") : e >= Gr ? mi(r, e, Gr, "hour") : e >= qr ? mi(r, e, qr, "minute") : e >= Br ? mi(r, e, Br, "second") : r + " ms";
  }
  function mi(r, e, t, n) {
    var o = e >= t * 1.5;
    return Math.round(r / t) + " " + n + (o ? "s" : "");
  }
});
var Va = E((DO, Nd) => {
  var dE = bd();
  Nd.exports = function (r, e) {
    var t = e || Math.floor(Date.now() / 1e3);
    if (typeof r == "string") {
      var n = dE(r);
      return typeof n > "u" ? void 0 : Math.floor(t + n / 1e3);
    } else return typeof r == "number" ? t + r : void 0;
  };
});
var Vr = E((UO, Md) => {
  "use strict";

  var uE = "2.0.0",
    hE = Number.MAX_SAFE_INTEGER || 9007199254740991,
    pE = 16,
    mE = 250,
    fE = ["major", "premajor", "minor", "preminor", "patch", "prepatch", "prerelease"];
  Md.exports = {
    MAX_LENGTH: 256,
    MAX_SAFE_COMPONENT_LENGTH: pE,
    MAX_SAFE_BUILD_LENGTH: mE,
    MAX_SAFE_INTEGER: hE,
    RELEASE_TYPES: fE,
    SEMVER_SPEC_VERSION: uE,
    FLAG_INCLUDE_PRERELEASE: 1,
    FLAG_LOOSE: 2
  };
});
var Gn = E((xO, Dd) => {
  "use strict";

  var gE = typeof process == "object" && process.env && process.env.NODE_DEBUG && /\bsemver\b/i.test(process.env.NODE_DEBUG) ? (...r) => console.error("SEMVER", ...r) : () => {};
  Dd.exports = gE;
});
var $r = E((We, Ud) => {
  "use strict";

  var {
      MAX_SAFE_COMPONENT_LENGTH: $a,
      MAX_SAFE_BUILD_LENGTH: EE,
      MAX_LENGTH: AE
    } = Vr(),
    yE = Gn();
  We = Ud.exports = {};
  var TE = We.re = [],
    CE = We.safeRe = [],
    y = We.src = [],
    SE = We.safeSrc = [],
    T = We.t = {},
    IE = 0,
    Ka = "[a-zA-Z0-9-]",
    _E = [["\\s", 1], ["\\d", AE], [Ka, EE]],
    vE = r => {
      for (let [e, t] of _E) r = r.split(`${e}*`).join(`${e}{0,${t}}`).split(`${e}+`).join(`${e}{1,${t}}`);
      return r;
    },
    I = (r, e, t) => {
      let n = vE(e),
        o = IE++;
      yE(r, o, e), T[r] = o, y[o] = e, SE[o] = n, TE[o] = new RegExp(e, t ? "g" : void 0), CE[o] = new RegExp(n, t ? "g" : void 0);
    };
  I("NUMERICIDENTIFIER", "0|[1-9]\\d*");
  I("NUMERICIDENTIFIERLOOSE", "\\d+");
  I("NONNUMERICIDENTIFIER", `\\d*[a-zA-Z-]${Ka}*`);
  I("MAINVERSION", `(${y[T.NUMERICIDENTIFIER]})\\.(${y[T.NUMERICIDENTIFIER]})\\.(${y[T.NUMERICIDENTIFIER]})`);
  I("MAINVERSIONLOOSE", `(${y[T.NUMERICIDENTIFIERLOOSE]})\\.(${y[T.NUMERICIDENTIFIERLOOSE]})\\.(${y[T.NUMERICIDENTIFIERLOOSE]})`);
  I("PRERELEASEIDENTIFIER", `(?:${y[T.NONNUMERICIDENTIFIER]}|${y[T.NUMERICIDENTIFIER]})`);
  I("PRERELEASEIDENTIFIERLOOSE", `(?:${y[T.NONNUMERICIDENTIFIER]}|${y[T.NUMERICIDENTIFIERLOOSE]})`);
  I("PRERELEASE", `(?:-(${y[T.PRERELEASEIDENTIFIER]}(?:\\.${y[T.PRERELEASEIDENTIFIER]})*))`);
  I("PRERELEASELOOSE", `(?:-?(${y[T.PRERELEASEIDENTIFIERLOOSE]}(?:\\.${y[T.PRERELEASEIDENTIFIERLOOSE]})*))`);
  I("BUILDIDENTIFIER", `${Ka}+`);
  I("BUILD", `(?:\\+(${y[T.BUILDIDENTIFIER]}(?:\\.${y[T.BUILDIDENTIFIER]})*))`);
  I("FULLPLAIN", `v?${y[T.MAINVERSION]}${y[T.PRERELEASE]}?${y[T.BUILD]}?`);
  I("FULL", `^${y[T.FULLPLAIN]}$`);
  I("LOOSEPLAIN", `[v=\\s]*${y[T.MAINVERSIONLOOSE]}${y[T.PRERELEASELOOSE]}?${y[T.BUILD]}?`);
  I("LOOSE", `^${y[T.LOOSEPLAIN]}$`);
  I("GTLT", "((?:<|>)?=?)");
  I("XRANGEIDENTIFIERLOOSE", `${y[T.NUMERICIDENTIFIERLOOSE]}|x|X|\\*`);
  I("XRANGEIDENTIFIER", `${y[T.NUMERICIDENTIFIER]}|x|X|\\*`);
  I("XRANGEPLAIN", `[v=\\s]*(${y[T.XRANGEIDENTIFIER]})(?:\\.(${y[T.XRANGEIDENTIFIER]})(?:\\.(${y[T.XRANGEIDENTIFIER]})(?:${y[T.PRERELEASE]})?${y[T.BUILD]}?)?)?`);
  I("XRANGEPLAINLOOSE", `[v=\\s]*(${y[T.XRANGEIDENTIFIERLOOSE]})(?:\\.(${y[T.XRANGEIDENTIFIERLOOSE]})(?:\\.(${y[T.XRANGEIDENTIFIERLOOSE]})(?:${y[T.PRERELEASELOOSE]})?${y[T.BUILD]}?)?)?`);
  I("XRANGE", `^${y[T.GTLT]}\\s*${y[T.XRANGEPLAIN]}$`);
  I("XRANGELOOSE", `^${y[T.GTLT]}\\s*${y[T.XRANGEPLAINLOOSE]}$`);
  I("COERCEPLAIN", `(^|[^\\d])(\\d{1,${$a}})(?:\\.(\\d{1,${$a}}))?(?:\\.(\\d{1,${$a}}))?`);
  I("COERCE", `${y[T.COERCEPLAIN]}(?:$|[^\\d])`);
  I("COERCEFULL", y[T.COERCEPLAIN] + `(?:${y[T.PRERELEASE]})?(?:${y[T.BUILD]})?(?:$|[^\\d])`);
  I("COERCERTL", y[T.COERCE], !0);
  I("COERCERTLFULL", y[T.COERCEFULL], !0);
  I("LONETILDE", "(?:~>?)");
  I("TILDETRIM", `(\\s*)${y[T.LONETILDE]}\\s+`, !0);
  We.tildeTrimReplace = "$1~";
  I("TILDE", `^${y[T.LONETILDE]}${y[T.XRANGEPLAIN]}$`);
  I("TILDELOOSE", `^${y[T.LONETILDE]}${y[T.XRANGEPLAINLOOSE]}$`);
  I("LONECARET", "(?:\\^)");
  I("CARETTRIM", `(\\s*)${y[T.LONECARET]}\\s+`, !0);
  We.caretTrimReplace = "$1^";
  I("CARET", `^${y[T.LONECARET]}${y[T.XRANGEPLAIN]}$`);
  I("CARETLOOSE", `^${y[T.LONECARET]}${y[T.XRANGEPLAINLOOSE]}$`);
  I("COMPARATORLOOSE", `^${y[T.GTLT]}\\s*(${y[T.LOOSEPLAIN]})$|^$`);
  I("COMPARATOR", `^${y[T.GTLT]}\\s*(${y[T.FULLPLAIN]})$|^$`);
  I("COMPARATORTRIM", `(\\s*)${y[T.GTLT]}\\s*(${y[T.LOOSEPLAIN]}|${y[T.XRANGEPLAIN]})`, !0);
  We.comparatorTrimReplace = "$1$2$3";
  I("HYPHENRANGE", `^\\s*(${y[T.XRANGEPLAIN]})\\s+-\\s+(${y[T.XRANGEPLAIN]})\\s*$`);
  I("HYPHENRANGELOOSE", `^\\s*(${y[T.XRANGEPLAINLOOSE]})\\s+-\\s+(${y[T.XRANGEPLAINLOOSE]})\\s*$`);
  I("STAR", "(<|>)?=?\\s*\\*");
  I("GTE0", "^\\s*>=\\s*0\\.0\\.0\\s*$");
  I("GTE0PRE", "^\\s*>=\\s*0\\.0\\.0-0\\s*$");
});
var fi = E((LO, xd) => {
  "use strict";

  var RE = Object.freeze({
      loose: !0
    }),
    wE = Object.freeze({}),
    kE = r => r ? typeof r != "object" ? RE : r : wE;
  xd.exports = kE;
});
var za = E((FO, Hd) => {
  "use strict";

  var Ld = /^[0-9]+$/,
    Fd = (r, e) => {
      if (typeof r == "number" && typeof e == "number") return r === e ? 0 : r < e ? -1 : 1;
      let t = Ld.test(r),
        n = Ld.test(e);
      return t && n && (r = +r, e = +e), r === e ? 0 : t && !n ? -1 : n && !t ? 1 : r < e ? -1 : 1;
    },
    PE = (r, e) => Fd(e, r);
  Hd.exports = {
    compareIdentifiers: Fd,
    rcompareIdentifiers: PE
  };
});
var ne = E((HO, qd) => {
  "use strict";

  var gi = Gn(),
    {
      MAX_LENGTH: Bd,
      MAX_SAFE_INTEGER: Ei
    } = Vr(),
    {
      safeRe: Ai,
      t: yi
    } = $r(),
    OE = fi(),
    {
      compareIdentifiers: Ya
    } = za(),
    bE = (r, e) => {
      let t = e.split(".");
      if (t.length > r.length) return !1;
      for (let n = 0; n < t.length; n++) if (Ya(r[n], t[n]) !== 0) return !1;
      return !0;
    },
    ja = class r {
      constructor(e, t) {
        if (t = OE(t), e instanceof r) {
          if (e.loose === !!t.loose && e.includePrerelease === !!t.includePrerelease) return e;
          e = e.version;
        } else if (typeof e != "string") throw new TypeError(`Invalid version. Must be a string. Got type "${typeof e}".`);
        if (e.length > Bd) throw new TypeError(`version is longer than ${Bd} characters`);
        gi("SemVer", e, t), this.options = t, this.loose = !!t.loose, this.includePrerelease = !!t.includePrerelease;
        let n = e.trim().match(t.loose ? Ai[yi.LOOSE] : Ai[yi.FULL]);
        if (!n) throw new TypeError(`Invalid Version: ${e}`);
        if (this.raw = e, this.major = +n[1], this.minor = +n[2], this.patch = +n[3], this.major > Ei || this.major < 0) throw new TypeError("Invalid major version");
        if (this.minor > Ei || this.minor < 0) throw new TypeError("Invalid minor version");
        if (this.patch > Ei || this.patch < 0) throw new TypeError("Invalid patch version");
        n[4] ? this.prerelease = n[4].split(".").map(o => {
          if (/^[0-9]+$/.test(o)) {
            let i = +o;
            if (i >= 0 && i < Ei) return i;
          }
          return o;
        }) : this.prerelease = [], this.build = n[5] ? n[5].split(".") : [], this.format();
      }
      format() {
        return this.version = `${this.major}.${this.minor}.${this.patch}`, this.prerelease.length && (this.version += `-${this.prerelease.join(".")}`), this.version;
      }
      toString() {
        return this.version;
      }
      compare(e) {
        if (gi("SemVer.compare", this.version, this.options, e), !(e instanceof r)) {
          if (typeof e == "string" && e === this.version) return 0;
          e = new r(e, this.options);
        }
        return e.version === this.version ? 0 : this.compareMain(e) || this.comparePre(e);
      }
      compareMain(e) {
        return e instanceof r || (e = new r(e, this.options)), this.major < e.major ? -1 : this.major > e.major ? 1 : this.minor < e.minor ? -1 : this.minor > e.minor ? 1 : this.patch < e.patch ? -1 : this.patch > e.patch ? 1 : 0;
      }
      comparePre(e) {
        if (e instanceof r || (e = new r(e, this.options)), this.prerelease.length && !e.prerelease.length) return -1;
        if (!this.prerelease.length && e.prerelease.length) return 1;
        if (!this.prerelease.length && !e.prerelease.length) return 0;
        let t = 0;
        do {
          let n = this.prerelease[t],
            o = e.prerelease[t];
          if (gi("prerelease compare", t, n, o), n === void 0 && o === void 0) return 0;
          if (o === void 0) return 1;
          if (n === void 0) return -1;
          if (n === o) continue;
          return Ya(n, o);
        } while (++t);
      }
      compareBuild(e) {
        e instanceof r || (e = new r(e, this.options));
        let t = 0;
        do {
          let n = this.build[t],
            o = e.build[t];
          if (gi("build compare", t, n, o), n === void 0 && o === void 0) return 0;
          if (o === void 0) return 1;
          if (n === void 0) return -1;
          if (n === o) continue;
          return Ya(n, o);
        } while (++t);
      }
      inc(e, t, n) {
        if (e.startsWith("pre")) {
          if (!t && n === !1) throw new Error("invalid increment argument: identifier is empty");
          if (t) {
            let o = `-${t}`.match(this.options.loose ? Ai[yi.PRERELEASELOOSE] : Ai[yi.PRERELEASE]);
            if (!o || o[1] !== t) throw new Error(`invalid identifier: ${t}`);
          }
        }
        switch (e) {
          case "premajor":
            this.prerelease.length = 0, this.patch = 0, this.minor = 0, this.major++, this.inc("pre", t, n);
            break;
          case "preminor":
            this.prerelease.length = 0, this.patch = 0, this.minor++, this.inc("pre", t, n);
            break;
          case "prepatch":
            this.prerelease.length = 0, this.inc("patch", t, n), this.inc("pre", t, n);
            break;
          case "prerelease":
            this.prerelease.length === 0 && this.inc("patch", t, n), this.inc("pre", t, n);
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
              let o = Number(n) ? 1 : 0;
              if (this.prerelease.length === 0) this.prerelease = [o];else {
                let i = this.prerelease.length;
                for (; --i >= 0;) typeof this.prerelease[i] == "number" && (this.prerelease[i]++, i = -2);
                if (i === -1) {
                  if (t === this.prerelease.join(".") && n === !1) throw new Error("invalid increment argument: identifier already exists");
                  this.prerelease.push(o);
                }
              }
              if (t) {
                let i = [t, o];
                if (n === !1 && (i = [t]), bE(this.prerelease, t)) {
                  let s = this.prerelease[t.split(".").length];
                  isNaN(s) && (this.prerelease = i);
                } else this.prerelease = i;
              }
              break;
            }
          default:
            throw new Error(`invalid increment argument: ${e}`);
        }
        return this.raw = this.format(), this.build.length && (this.raw += `+${this.build.join(".")}`), this;
      }
    };
  qd.exports = ja;
});
var bt = E((BO, Vd) => {
  "use strict";

  var Gd = ne(),
    NE = (r, e, t = !1) => {
      if (r instanceof Gd) return r;
      try {
        return new Gd(r, e);
      } catch (n) {
        if (!t) return null;
        throw n;
      }
    };
  Vd.exports = NE;
});
var Kd = E((qO, $d) => {
  "use strict";

  var ME = bt(),
    DE = (r, e) => {
      let t = ME(r, e);
      return t ? t.version : null;
    };
  $d.exports = DE;
});
var Yd = E((GO, zd) => {
  "use strict";

  var UE = bt(),
    xE = (r, e) => {
      let t = UE(r.trim().replace(/^[=v]+/, ""), e);
      return t ? t.version : null;
    };
  zd.exports = xE;
});
var Qd = E((VO, Wd) => {
  "use strict";

  var jd = ne(),
    LE = (r, e, t, n, o) => {
      typeof t == "string" && (o = n, n = t, t = void 0);
      try {
        return new jd(r instanceof jd ? r.version : r, t).inc(e, n, o).version;
      } catch {
        return null;
      }
    };
  Wd.exports = LE;
});
var Zd = E(($O, Xd) => {
  "use strict";

  var Jd = bt(),
    FE = (r, e) => {
      let t = Jd(r, null, !0),
        n = Jd(e, null, !0),
        o = t.compare(n);
      if (o === 0) return null;
      let i = o > 0,
        s = i ? t : n,
        a = i ? n : t,
        c = !!s.prerelease.length;
      if (!!a.prerelease.length && !c) {
        if (!a.patch && !a.minor) return "major";
        if (a.compareMain(s) === 0) return a.minor && !a.patch ? "minor" : "patch";
      }
      let d = c ? "pre" : "";
      return t.major !== n.major ? d + "major" : t.minor !== n.minor ? d + "minor" : t.patch !== n.patch ? d + "patch" : "prerelease";
    };
  Xd.exports = FE;
});
var tu = E((KO, eu) => {
  "use strict";

  var HE = ne(),
    BE = (r, e) => new HE(r, e).major;
  eu.exports = BE;
});
var nu = E((zO, ru) => {
  "use strict";

  var qE = ne(),
    GE = (r, e) => new qE(r, e).minor;
  ru.exports = GE;
});
var iu = E((YO, ou) => {
  "use strict";

  var VE = ne(),
    $E = (r, e) => new VE(r, e).patch;
  ou.exports = $E;
});
var au = E((jO, su) => {
  "use strict";

  var KE = bt(),
    zE = (r, e) => {
      let t = KE(r, e);
      return t && t.prerelease.length ? t.prerelease : null;
    };
  su.exports = zE;
});
var De = E((WO, lu) => {
  "use strict";

  var cu = ne(),
    YE = (r, e, t) => new cu(r, t).compare(new cu(e, t));
  lu.exports = YE;
});
var uu = E((QO, du) => {
  "use strict";

  var jE = De(),
    WE = (r, e, t) => jE(e, r, t);
  du.exports = WE;
});
var pu = E((JO, hu) => {
  "use strict";

  var QE = De(),
    JE = (r, e) => QE(r, e, !0);
  hu.exports = JE;
});
var Ti = E((XO, fu) => {
  "use strict";

  var mu = ne(),
    XE = (r, e, t) => {
      let n = new mu(r, t),
        o = new mu(e, t);
      return n.compare(o) || n.compareBuild(o);
    };
  fu.exports = XE;
});
var Eu = E((ZO, gu) => {
  "use strict";

  var ZE = Ti(),
    eA = (r, e) => r.sort((t, n) => ZE(t, n, e));
  gu.exports = eA;
});
var yu = E((eb, Au) => {
  "use strict";

  var tA = Ti(),
    rA = (r, e) => r.sort((t, n) => tA(n, t, e));
  Au.exports = rA;
});
var Vn = E((tb, Tu) => {
  "use strict";

  var nA = De(),
    oA = (r, e, t) => nA(r, e, t) > 0;
  Tu.exports = oA;
});
var Ci = E((rb, Cu) => {
  "use strict";

  var iA = De(),
    sA = (r, e, t) => iA(r, e, t) < 0;
  Cu.exports = sA;
});
var Wa = E((nb, Su) => {
  "use strict";

  var aA = De(),
    cA = (r, e, t) => aA(r, e, t) === 0;
  Su.exports = cA;
});
var Qa = E((ob, Iu) => {
  "use strict";

  var lA = De(),
    dA = (r, e, t) => lA(r, e, t) !== 0;
  Iu.exports = dA;
});
var Si = E((ib, _u) => {
  "use strict";

  var uA = De(),
    hA = (r, e, t) => uA(r, e, t) >= 0;
  _u.exports = hA;
});
var Ii = E((sb, vu) => {
  "use strict";

  var pA = De(),
    mA = (r, e, t) => pA(r, e, t) <= 0;
  vu.exports = mA;
});
var Ja = E((ab, Ru) => {
  "use strict";

  var fA = Wa(),
    gA = Qa(),
    EA = Vn(),
    AA = Si(),
    yA = Ci(),
    TA = Ii(),
    CA = (r, e, t, n) => {
      switch (e) {
        case "===":
          return typeof r == "object" && (r = r.version), typeof t == "object" && (t = t.version), r === t;
        case "!==":
          return typeof r == "object" && (r = r.version), typeof t == "object" && (t = t.version), r !== t;
        case "":
        case "=":
        case "==":
          return fA(r, t, n);
        case "!=":
          return gA(r, t, n);
        case ">":
          return EA(r, t, n);
        case ">=":
          return AA(r, t, n);
        case "<":
          return yA(r, t, n);
        case "<=":
          return TA(r, t, n);
        default:
          throw new TypeError(`Invalid operator: ${e}`);
      }
    };
  Ru.exports = CA;
});
var ku = E((cb, wu) => {
  "use strict";

  var SA = ne(),
    IA = bt(),
    {
      safeRe: _i,
      t: vi
    } = $r(),
    _A = (r, e) => {
      if (r instanceof SA) return r;
      if (typeof r == "number" && (r = String(r)), typeof r != "string") return null;
      e = e || {};
      let t = null;
      if (!e.rtl) t = r.match(e.includePrerelease ? _i[vi.COERCEFULL] : _i[vi.COERCE]);else {
        let c = e.includePrerelease ? _i[vi.COERCERTLFULL] : _i[vi.COERCERTL],
          l;
        for (; (l = c.exec(r)) && (!t || t.index + t[0].length !== r.length);) (!t || l.index + l[0].length !== t.index + t[0].length) && (t = l), c.lastIndex = l.index + l[1].length + l[2].length;
        c.lastIndex = -1;
      }
      if (t === null) return null;
      let n = t[2],
        o = t[3] || "0",
        i = t[4] || "0",
        s = e.includePrerelease && t[5] ? `-${t[5]}` : "",
        a = e.includePrerelease && t[6] ? `+${t[6]}` : "";
      return IA(`${n}.${o}.${i}${s}${a}`, e);
    };
  wu.exports = _A;
});