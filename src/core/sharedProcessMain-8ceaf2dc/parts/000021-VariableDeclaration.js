var o1 = K("IExtensionSignatureVerificationService"),
  cn = class {
    constructor(e, t) {
      this.logService = e, this.productService = t, this.configureRegistryUrl();
    }
    configureRegistryUrl() {
      if (process.env.OVSX_REGISTRY_URL) return;
      const e = this.productService.extensionsGallery?.serviceUrl;
      if (e) try {
        const t = new URL(e),
          i = t.host,
          r = cn.SIGNING_REGISTRY_MAP[i];
        if (r) process.env.OVSX_REGISTRY_URL = r;else {
          const s = `${t.protocol}//${t.host}`;
          process.env.OVSX_REGISTRY_URL = s;
        }
      } catch (t) {
        this.logService.warn(`Failed to parse gallery URL ${e}: ${Z(t)}`);
      }
    }
    getSignModule() {
      return this.moduleLoadingPromise || (this.moduleLoadingPromise = this.resolveSignModule()), this.moduleLoadingPromise;
    }
    async resolveSignModule() {
      return import("node-ovsx-sign");
    }
    mapErrorCode(e) {
      if (!e) return Ee.UnknownError;
      switch (e) {
        case "PackageIsInvalidZip":
          return Ee.PackageIsInvalidZip;
        case "SignatureArchiveIsInvalidZip":
          return Ee.SignatureArchiveIsInvalidZip;
        case "SignatureIsMissing":
          return Ee.SignatureIsMissing;
        case "SignatureManifestIsMissing":
          return Ee.SignatureManifestIsMissing;
        case "SignatureManifestIsInvalid":
          return Ee.SignatureManifestIsInvalid;
        case "ExtensionManifestIsInvalid":
          return Ee.PackageIsUnreadable;
        case "SignatureIsInvalid":
        case "SignatureIsNotValid":
          return Ee.SignatureIsInvalid;
        default:
          return Object.values(Ee).includes(e) ? e : (this.logService.warn(`Unknown signature verification error code: ${e}`), Ee.UnknownError);
      }
    }
    async verify(e, t, i, r, s) {
      let n;
      try {
        n = await this.getSignModule();
      } catch (l) {
        this.logService.error("Could not load node-ovsx-sign module", Z(l));
        return;
      }
      const o = new Date().getTime();
      let a;
      try {
        await n.verify(i, r, this.logService.getLevel() === Mr.Trace), a = {
          code: Ee.Success,
          didExecute: !0
        };
      } catch (l) {
        const h = l;
        a = {
          code: this.mapErrorCode(h.code),
          didExecute: h.didExecute ?? !1,
          output: h.output ?? h.message ?? Z(l)
        };
      }
      const c = new Date().getTime() - o;
      return this.logService.info(`Extension signature verification result for ${e}: ${a.code}. Executed: ${a.didExecute}. Duration: ${c}ms.`), this.logService.trace(`Extension signature verification output for ${e}:
${a.output}`), {
        code: a.code
      };
    }
  };
cn.SIGNING_REGISTRY_MAP = {
  "marketplace.cursorapi.com": "https://open-vsx.org",
  "open-vsx.org": "https://open-vsx.org"
}, cn = C([E(0, se), E(1, be)], cn), g(), g();
var a1 = new class {
  transformIncoming(e) {
    return e;
  }
  transformOutgoing(e) {
    return e;
  }
  transformOutgoingURI(e) {
    return e;
  }
  transformOutgoingScheme(e) {
    return e;
  }
}();
function c1(e, t, i, r) {
  if (!e || r > 200) return null;
  if (typeof e == "object") {
    if (e.$mid === 1) return i ? P.revive(t.transformIncoming(e)) : t.transformIncoming(e);
    if (e instanceof F) return null;
    for (const s in e) if (Object.hasOwnProperty.call(e, s)) {
      const n = c1(e[s], t, i, r + 1);
      n !== null && (e[s] = n);
    }
  }
  return null;
}
function l1(e, t) {
  const i = c1(e, t, !0, 0);
  return i === null ? e : i;
}
g(), g(), g(), g(), g();
var JR = new Uint32Array(10),
  QR = new Uint8Array([114, 82, 115, 101, 69, 102, 97, 113, 81, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103]),
  ZR = new Uint16Array([107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]),
  ek = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 29809, 116, 84, 100, 119, 99, 122, 120, 118, 103]),
  tk = new Uint16Array([114, 82, 29810, 115, 30579, 26483, 101, 69, 102, 29286, 24934, 29030, 29798, 30822, 30310, 26470, 97, 113, 81, 29809, 116, 84, 100, 119, 87, 99, 122, 120, 118, 103, 107, 111, 105, 79, 106, 112, 117, 80, 104, 27496, 28520, 27752, 121, 110, 27246, 28782, 27758, 98, 109, 27757, 108]);
function u1(...e) {
  return function (t, i) {
    for (let r = 0, s = e.length; r < s; r++) {
      const n = e[r](t, i);
      if (n) return n;
    }
    return null;
  };
}
var ik = d1.bind(void 0, !1),
  h1 = d1.bind(void 0, !0);
function d1(e, t, i) {
  if (!i || i.length < t.length) return null;
  let r;
  return e ? r = sf(i, t) : r = i.indexOf(t) === 0, r ? t.length > 0 ? [{
    start: 0,
    end: t.length
  }] : [] : null;
}
function B5(e, t) {
  const i = t.toLowerCase().indexOf(e.toLowerCase());
  return i === -1 ? null : [{
    start: i,
    end: i + e.length
  }];
}
function G5(e, t) {
  return Hl(e.toLowerCase(), t.toLowerCase(), 0, 0);
}
function Hl(e, t, i, r) {
  if (i === e.length) return [];
  if (r === t.length) return null;
  if (e[i] === t[r]) {
    let s = null;
    return (s = Hl(e, t, i + 1, r + 1)) ? p1({
      start: r,
      end: r + 1
    }, s) : null;
  }
  return Hl(e, t, i, r + 1);
}
function zl(e) {
  return 97 <= e && e <= 122;
}
function Qo(e) {
  return 65 <= e && e <= 90;
}
function Kl(e) {
  return 48 <= e && e <= 57;
}
function q5(e) {
  return e === 32 || e === 9 || e === 10 || e === 13;
}
var H5 = new Set();
"()[]{}<>`'\"-/;:,.?!".split("").forEach(e => H5.add(e.charCodeAt(0)));
function f1(e) {
  return zl(e) || Qo(e) || Kl(e);
}
function p1(e, t) {
  return t.length === 0 ? t = [e] : e.end === t[0].start ? t[0].start = e.start : t.unshift(e), t;
}
function g1(e, t) {
  for (let i = t; i < e.length; i++) {
    const r = e.charCodeAt(i);
    if (Qo(r) || Kl(r) || i > 0 && !f1(e.charCodeAt(i - 1))) return i;
  }
  return e.length;
}
function jl(e, t, i, r) {
  if (i === e.length) return [];
  if (r === t.length) return null;
  if (e[i] !== t[r].toLowerCase()) return null;
  {
    let s = null,
      n = r + 1;
    for (s = jl(e, t, i + 1, r + 1); !s && (n = g1(t, n)) < t.length;) s = jl(e, t, i + 1, n), n++;
    return s === null ? null : p1({
      start: r,
      end: r + 1
    }, s);
  }
}
function z5(e) {
  let t = 0,
    i = 0,
    r = 0,
    s = 0,
    n = 0;
  for (let h = 0; h < e.length; h++) n = e.charCodeAt(h), Qo(n) && t++, zl(n) && i++, f1(n) && r++, Kl(n) && s++;
  const o = t / e.length,
    a = i / e.length,
    c = r / e.length,
    l = s / e.length;
  return {
    upperPercent: o,
    lowerPercent: a,
    alphaPercent: c,
    numericPercent: l
  };
}
function K5(e) {
  const {
    upperPercent: t,
    lowerPercent: i
  } = e;
  return i === 0 && t > .6;
}
function j5(e) {
  const {
    upperPercent: t,
    lowerPercent: i,
    alphaPercent: r,
    numericPercent: s
  } = e;
  return i > .2 && t < .8 && r > .6 && s < .2;
}
function X5(e) {
  let t = 0,
    i = 0,
    r = 0,
    s = 0;
  for (let n = 0; n < e.length; n++) r = e.charCodeAt(n), Qo(r) && t++, zl(r) && i++, q5(r) && s++;
  return (t === 0 || i === 0) && s === 0 ? e.length <= 30 : t <= 5;
}
function m1(e, t) {
  if (!t || (t = t.trim(), t.length === 0) || !X5(e)) return null;
  t.length > 60 && (t = t.substring(0, 60));
  const i = z5(t);
  if (!j5(i)) {
    if (!K5(i)) return null;
    t = t.toLowerCase();
  }
  let r = null,
    s = 0;
  for (e = e.toLowerCase(); s < t.length && (r = jl(e, t, 0, s)) === null;) s = g1(t, s + 1);
  return r;
}
var rk = u1(h1, m1, B5),
  sk = u1(h1, m1, G5),
  nk = new Hn(1e4),
  Zo = 128;
function Xl() {
  const e = [],
    t = [];
  for (let i = 0; i <= Zo; i++) t[i] = 0;
  for (let i = 0; i <= Zo; i++) e.push(t.slice(0));
  return e;
}
function v1(e) {
  const t = [];
  for (let i = 0; i <= e; i++) t[i] = 0;
  return t;
}
var ok = v1(2 * Zo),
  ak = v1(2 * Zo),
  ck = Xl(),
  lk = Xl(),
  uk = Xl(),
  _1;
(e => {
  e.Default = [-100, 0];
  function t(i) {
    return !i || i.length === 2 && i[0] === -100 && i[1] === 0;
  }
  e.isDefault = t;
})(_1 || (_1 = {}));
var Y5 = class {
  constructor(e, t) {
    this.firstMatchCanBeWeak = e, this.boostFullMatch = t;
  }
};
Y5.default = {
  boostFullMatch: !0,
  firstMatchCanBeWeak: !1
}, g(), g(), g();
var y1 = Object.create(null);
function u(e, t) {
  if (Ce(t)) {
    const i = y1[t];
    if (i === void 0) throw new Error(`${e} references an unknown codicon: ${t}`);
    t = i;
  }
  return y1[e] = t, {
    id: e
  };
}
g();