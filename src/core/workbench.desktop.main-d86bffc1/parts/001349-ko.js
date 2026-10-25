function ko(e, t, n) {
  function i(a, c) {
    if (a._zod || Object.defineProperty(a, "_zod", {
      value: {
        def: c,
        constr: o,
        traits: new Set()
      },
      enumerable: !1
    }), a._zod.traits.has(e)) return;
    a._zod.traits.add(e), t(a, c);
    const l = o.prototype,
      u = Object.keys(l);
    for (let h = 0; h < u.length; h++) {
      const p = u[h];
      p in a || (a[p] = l[p].bind(a));
    }
  }
  const r = n?.Parent ?? Object;
  class s extends r {}
  Object.defineProperty(s, "name", {
    value: e
  });
  function o(a) {
    var c;
    const l = n?.Parent ? new s() : this;
    i(l, a), (c = l._zod).deferred ?? (c.deferred = []);
    for (const u of l._zod.deferred) u();
    return l;
  }
  return Object.defineProperty(o, "init", {
    value: i
  }), Object.defineProperty(o, Symbol.hasInstance, {
    value: a => n?.Parent && a instanceof n.Parent ? !0 : a?._zod?.traits?.has(e)
  }), Object.defineProperty(o, "name", {
    value: e
  }), o;
}
function eZ(e) {
  return e && Object.assign(lPn, e), lPn;
}
var K8i,
  mVs,
  ket,
  cPn,
  lPn,
  uPn = W({
    "core.js"() {
      I(), K8i = Object.freeze({
        status: "aborted"
      }), mVs = Symbol("zod_brand"), ket = class extends Error {
        constructor() {
          super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
        }
      }, cPn = class extends Error {
        constructor(e) {
          super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
        }
      }, lPn = {};
    }
  }),
  k1 = {};
rc(k1, {
  BIGINT_FORMAT_RANGES: () => SVs,
  Class: () => WNu,
  NUMBER_FORMAT_RANGES: () => yVs,
  aborted: () => Okt,
  allowsEval: () => _Vs,
  assert: () => Z6v,
  assertEqual: () => z6v,
  assertIs: () => Y6v,
  assertNever: () => X6v,
  assertNotEqual: () => K6v,
  assignProp: () => wet,
  base64ToUint8Array: () => UNu,
  base64urlToUint8Array: () => p4v,
  cached: () => dPn,
  captureStackTrace: () => e7i,
  cleanEnum: () => h4v,
  cleanRegex: () => X8i,
  clone: () => ahe,
  cloneDef: () => J6v,
  createTransparentProxy: () => r4v,
  defineLazy: () => wC,
  esc: () => fVs,
  escapeRegex: () => e8e,
  extend: () => a4v,
  finalizeIssue: () => nbe,
  floatSafeRemainder: () => NNu,
  getElementAtPath: () => e4v,
  getEnumValues: () => gVs,
  getLengthableOrigin: () => Q8i,
  getParsedType: () => HNu,
  getSizableOrigin: () => Z8i,
  hexToUint8Array: () => g4v,
  isObject: () => HHt,
  isPlainObject: () => Nkt,
  issue: () => J8i,
  joinValues: () => kh,
  jsonStringifyReplacer: () => Y8i,
  merge: () => l4v,
  mergeDefs: () => JUe,
  normalizeParams: () => qd,
  nullish: () => Lkt,
  numKeys: () => i4v,
  objectClone: () => Q6v,
  omit: () => o4v,
  optionalKeys: () => BNu,
  parsedType: () => Iy,
  partial: () => u4v,
  pick: () => s4v,
  prefixIssues: () => q1e,
  primitiveTypes: () => bVs,
  promiseAllObject: () => t4v,
  propertyKeyTypes: () => pPn,
  randomString: () => n4v,
  required: () => d4v,
  safeExtend: () => c4v,
  shallowClone: () => FNu,
  slugify: () => ONu,
  stringifyPrimitive: () => Kb,
  uint8ArrayToBase64: () => $Nu,
  uint8ArrayToBase64url: () => m4v,
  uint8ArrayToHex: () => f4v,
  unwrapMessage: () => hPn
});
function z6v(e) {
  return e;
}
function K6v(e) {
  return e;
}
function Y6v(e) {}
function X6v(e) {
  throw new Error("Unexpected value in exhaustive check");
}
function Z6v(e) {}
function gVs(e) {
  const t = Object.values(e).filter(i => typeof i == "number");
  return Object.entries(e).filter(([i, r]) => t.indexOf(+i) === -1).map(([i, r]) => r);
}
function kh(e, t = "|") {
  return e.map(n => Kb(n)).join(t);
}
function Y8i(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function dPn(e) {
  return {
    get value() {
      {
        const n = e();
        return Object.defineProperty(this, "value", {
          value: n
        }), n;
      }
      throw new Error("cached value already set");
    }
  };
}
function Lkt(e) {
  return e == null;
}
function X8i(e) {
  const t = e.startsWith("^") ? 1 : 0,
    n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function NNu(e, t) {
  const n = (e.toString().split(".")[1] || "").length,
    i = t.toString();
  let r = (i.split(".")[1] || "").length;
  if (r === 0 && /\d?e-\d?/.test(i)) {
    const c = i.match(/\d?e-(\d?)/);
    c?.[1] && (r = Number.parseInt(c[1]));
  }
  const s = n > r ? n : r,
    o = Number.parseInt(e.toFixed(s).replace(".", "")),
    a = Number.parseInt(t.toFixed(s).replace(".", ""));
  return o % a / 10 ** s;
}
function wC(e, t, n) {
  let i;
  Object.defineProperty(e, t, {
    get() {
      if (i !== vVs) return i === void 0 && (i = vVs, i = n()), i;
    },
    set(r) {
      Object.defineProperty(e, t, {
        value: r
      });
    },
    configurable: !0
  });
}
function Q6v(e) {
  return Object.create(Object.getPrototypeOf(e), Object.getOwnPropertyDescriptors(e));
}
function wet(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0
  });
}
function JUe(...e) {
  const t = {};
  for (const n of e) {
    const i = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, i);
  }
  return Object.defineProperties({}, t);
}
function J6v(e) {
  return JUe(e._zod.def);
}
function e4v(e, t) {
  return t ? t.reduce((n, i) => n?.[i], e) : e;
}
function t4v(e) {
  const t = Object.keys(e),
    n = t.map(i => e[i]);
  return Promise.all(n).then(i => {
    const r = {};
    for (let s = 0; s < t.length; s++) r[t[s]] = i[s];
    return r;
  });
}
function n4v(e = 10) {
  const t = "abcdefghijklmnopqrstuvwxyz";
  let n = "";
  for (let i = 0; i < e; i++) n += t[Math.floor(Math.random() * t.length)];
  return n;
}
function fVs(e) {
  return JSON.stringify(e);
}
function ONu(e) {
  return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
function HHt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Nkt(e) {
  if (HHt(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const n = t.prototype;
  return !(HHt(n) === !1 || Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1);
}
function FNu(e) {
  return Nkt(e) ? {
    ...e
  } : Array.isArray(e) ? [...e] : e;
}
function i4v(e) {
  let t = 0;
  for (const n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
  return t;
}
function e8e(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function ahe(e, t, n) {
  const i = new e._zod.constr(t ?? e._zod.def);
  return (!t || n?.parent) && (i._zod.parent = e), i;
}
function qd(e) {
  const t = e;
  if (!t) return {};
  if (typeof t == "string") return {
    error: () => t
  };
  if (t?.message !== void 0) {
    if (t?.error !== void 0) throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return delete t.message, typeof t.error == "string" ? {
    ...t,
    error: () => t.error
  } : t;
}
function r4v(e) {
  let t;
  return new Proxy({}, {
    get(n, i, r) {
      return t ?? (t = e()), Reflect.get(t, i, r);
    },
    set(n, i, r, s) {
      return t ?? (t = e()), Reflect.set(t, i, r, s);
    },
    has(n, i) {
      return t ?? (t = e()), Reflect.has(t, i);
    },
    deleteProperty(n, i) {
      return t ?? (t = e()), Reflect.deleteProperty(t, i);
    },
    ownKeys(n) {
      return t ?? (t = e()), Reflect.ownKeys(t);
    },
    getOwnPropertyDescriptor(n, i) {
      return t ?? (t = e()), Reflect.getOwnPropertyDescriptor(t, i);
    },
    defineProperty(n, i, r) {
      return t ?? (t = e()), Reflect.defineProperty(t, i, r);
    }
  });
}
function Kb(e) {
  return typeof e == "bigint" ? e.toString() + "n" : typeof e == "string" ? `"${e}"` : `${e}`;
}
function BNu(e) {
  return Object.keys(e).filter(t => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional");
}
function s4v(e, t) {
  const n = e._zod.def,
    i = n.checks;
  if (i && i.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
  const s = JUe(e._zod.def, {
    get shape() {
      const o = {};
      for (const a in t) {
        if (!(a in n.shape)) throw new Error(`Unrecognized key: "${a}"`);
        t[a] && (o[a] = n.shape[a]);
      }
      return wet(this, "shape", o), o;
    },
    checks: []
  });
  return ahe(e, s);
}
function o4v(e, t) {
  const n = e._zod.def,
    i = n.checks;
  if (i && i.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
  const s = JUe(e._zod.def, {
    get shape() {
      const o = {
        ...e._zod.def.shape
      };
      for (const a in t) {
        if (!(a in n.shape)) throw new Error(`Unrecognized key: "${a}"`);
        t[a] && delete o[a];
      }
      return wet(this, "shape", o), o;
    },
    checks: []
  });
  return ahe(e, s);
}
function a4v(e, t) {
  if (!Nkt(t)) throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const s = e._zod.def.shape;
    for (const o in t) if (Object.getOwnPropertyDescriptor(s, o) !== void 0) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
  }
  const r = JUe(e._zod.def, {
    get shape() {
      const s = {
        ...e._zod.def.shape,
        ...t
      };
      return wet(this, "shape", s), s;
    }
  });
  return ahe(e, r);
}
function c4v(e, t) {
  if (!Nkt(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = JUe(e._zod.def, {
    get shape() {
      const i = {
        ...e._zod.def.shape,
        ...t
      };
      return wet(this, "shape", i), i;
    }
  });
  return ahe(e, n);
}
function l4v(e, t) {
  const n = JUe(e._zod.def, {
    get shape() {
      const i = {
        ...e._zod.def.shape,
        ...t._zod.def.shape
      };
      return wet(this, "shape", i), i;
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: []
  });
  return ahe(e, n);
}
function u4v(e, t, n) {
  const r = t._zod.def.checks;
  if (r && r.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
  const o = JUe(t._zod.def, {
    get shape() {
      const a = t._zod.def.shape,
        c = {
          ...a
        };
      if (n) for (const l in n) {
        if (!(l in a)) throw new Error(`Unrecognized key: "${l}"`);
        n[l] && (c[l] = e ? new e({
          type: "optional",
          innerType: a[l]
        }) : a[l]);
      } else for (const l in a) c[l] = e ? new e({
        type: "optional",
        innerType: a[l]
      }) : a[l];
      return wet(this, "shape", c), c;
    },
    checks: []
  });
  return ahe(t, o);
}
function d4v(e, t, n) {
  const i = JUe(t._zod.def, {
    get shape() {
      const r = t._zod.def.shape,
        s = {
          ...r
        };
      if (n) for (const o in n) {
        if (!(o in s)) throw new Error(`Unrecognized key: "${o}"`);
        n[o] && (s[o] = new e({
          type: "nonoptional",
          innerType: r[o]
        }));
      } else for (const o in r) s[o] = new e({
        type: "nonoptional",
        innerType: r[o]
      });
      return wet(this, "shape", s), s;
    }
  });
  return ahe(t, i);
}
function Okt(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function q1e(e, t) {
  return t.map(n => {
    var i;
    return (i = n).path ?? (i.path = []), n.path.unshift(e), n;
  });
}
function hPn(e) {
  return typeof e == "string" ? e : e?.message;
}
function nbe(e, t, n) {
  const i = {
    ...e,
    path: e.path ?? []
  };
  if (!e.message) {
    const r = hPn(e.inst?._zod.def?.error?.(e)) ?? hPn(t?.error?.(e)) ?? hPn(n.customError?.(e)) ?? hPn(n.localeError?.(e)) ?? "Invalid input";
    i.message = r;
  }
  return delete i.inst, delete i.continue, t?.reportInput || delete i.input, i;
}
function Z8i(e) {
  return e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof File ? "file" : "unknown";
}
function Q8i(e) {
  return Array.isArray(e) ? "array" : typeof e == "string" ? "string" : "unknown";
}
function Iy(e) {
  const t = typeof e;
  switch (t) {
    case "number":
      return Number.isNaN(e) ? "nan" : "number";
    case "object":
      {
        if (e === null) return "null";
        if (Array.isArray(e)) return "array";
        const n = e;
        if (n && Object.getPrototypeOf(n) !== Object.prototype && "constructor" in n && n.constructor) return n.constructor.name;
      }
  }
  return t;
}
function J8i(...e) {
  const [t, n, i] = e;
  return typeof t == "string" ? {
    message: t,
    code: "custom",
    input: n,
    inst: i
  } : {
    ...t
  };
}
function h4v(e) {
  return Object.entries(e).filter(([t, n]) => Number.isNaN(Number.parseInt(t, 10))).map(t => t[1]);
}
function UNu(e) {
  const t = atob(e),
    n = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) n[i] = t.charCodeAt(i);
  return n;
}
function $Nu(e) {
  let t = "";
  for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
  return btoa(t);
}
function p4v(e) {
  const t = e.replace(/-/g, "+").replace(/_/g, "/"),
    n = "=".repeat((4 - t.length % 4) % 4);
  return UNu(t + n);
}
function m4v(e) {
  return $Nu(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function g4v(e) {
  const t = e.replace(/^0x/, "");
  if (t.length % 2 !== 0) throw new Error("Invalid hex string length");
  const n = new Uint8Array(t.length / 2);
  for (let i = 0; i < t.length; i += 2) n[i / 2] = Number.parseInt(t.slice(i, i + 2), 16);
  return n;
}
function f4v(e) {
  return Array.from(e).map(t => t.toString(16).padStart(2, "0")).join("");
}
var vVs,
  e7i,
  _Vs,
  HNu,
  pPn,
  bVs,
  yVs,
  SVs,
  WNu,
  Pv = W({
    "util.js"() {
      I(), vVs = Symbol("evaluating"), e7i = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {}, _Vs = dPn(() => {
        if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
        try {
          const e = Function;
          return new e(""), !0;
        } catch {
          return !1;
        }
      }), HNu = e => {
        const t = typeof e;
        switch (t) {
          case "undefined":
            return "undefined";
          case "string":
            return "string";
          case "number":
            return Number.isNaN(e) ? "nan" : "number";
          case "boolean":
            return "boolean";
          case "function":
            return "function";
          case "bigint":
            return "bigint";
          case "symbol":
            return "symbol";
          case "object":
            return Array.isArray(e) ? "array" : e === null ? "null" : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? "promise" : typeof Map < "u" && e instanceof Map ? "map" : typeof Set < "u" && e instanceof Set ? "set" : typeof Date < "u" && e instanceof Date ? "date" : typeof File < "u" && e instanceof File ? "file" : "object";
          default:
            throw new Error(`Unknown data type: ${t}`);
        }
      }, pPn = new Set(["string", "number", "symbol"]), bVs = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]), yVs = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      }, SVs = {
        int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
        uint64: [BigInt(0), BigInt("18446744073709551615")]
      }, WNu = class {
        constructor(...e) {}
      };
    }
  });
function kVs(e, t = n => n.message) {
  const n = {},
    i = [];
  for (const r of e.issues) r.path.length > 0 ? (n[r.path[0]] = n[r.path[0]] || [], n[r.path[0]].push(t(r))) : i.push(t(r));
  return {
    formErrors: i,
    fieldErrors: n
  };
}
function wVs(e, t = n => n.message) {
  const n = {
      _errors: []
    },
    i = r => {
      for (const s of r.issues) if (s.code === "invalid_union" && s.errors.length) s.errors.map(o => i({
        issues: o
      }));else if (s.code === "invalid_key") i({
        issues: s.issues
      });else if (s.code === "invalid_element") i({
        issues: s.issues
      });else if (s.path.length === 0) n._errors.push(t(s));else {
        let o = n,
          a = 0;
        for (; a < s.path.length;) {
          const c = s.path[a];
          a === s.path.length - 1 ? (o[c] = o[c] || {
            _errors: []
          }, o[c]._errors.push(t(s))) : o[c] = o[c] || {
            _errors: []
          }, o = o[c], a++;
        }
      }
    };
  return i(e), n;
}
function GNu(e, t = n => n.message) {
  const n = {
      errors: []
    },
    i = (r, s = []) => {
      var o, a;
      for (const c of r.issues) if (c.code === "invalid_union" && c.errors.length) c.errors.map(l => i({
        issues: l
      }, c.path));else if (c.code === "invalid_key") i({
        issues: c.issues
      }, c.path);else if (c.code === "invalid_element") i({
        issues: c.issues
      }, c.path);else {
        const l = [...s, ...c.path];
        if (l.length === 0) {
          n.errors.push(t(c));
          continue;
        }
        let u = n,
          h = 0;
        for (; h < l.length;) {
          const p = l[h],
            g = h === l.length - 1;
          typeof p == "string" ? (u.properties ?? (u.properties = {}), (o = u.properties)[p] ?? (o[p] = {
            errors: []
          }), u = u.properties[p]) : (u.items ?? (u.items = []), (a = u.items)[p] ?? (a[p] = {
            errors: []
          }), u = u.items[p]), g && u.errors.push(t(c)), h++;
        }
      }
    };
  return i(e), n;
}
function jNu(e) {
  const t = [],
    n = e.map(i => typeof i == "object" ? i.key : i);
  for (const i of n) typeof i == "number" ? t.push(`[${i}]`) : typeof i == "symbol" ? t.push(`[${JSON.stringify(String(i))}]`) : /[^\w$]/.test(i) ? t.push(`[${JSON.stringify(i)}]`) : (t.length && t.push("."), t.push(i));
  return t.join("");
}
function VNu(e) {
  const t = [],
    n = [...e.issues].sort((i, r) => (i.path ?? []).length - (r.path ?? []).length);
  for (const i of n) t.push(`\u2716 ${i.message}`), i.path?.length && t.push(`  \u2192 at ${jNu(i.path)}`);
  return t.join(`
`);
}
var CVs,
  t7i,
  doe,
  qNu = W({
    "errors.js"() {
      I(), uPn(), Pv(), CVs = (e, t) => {
        e.name = "$ZodError", Object.defineProperty(e, "_zod", {
          value: e._zod,
          enumerable: !1
        }), Object.defineProperty(e, "issues", {
          value: t,
          enumerable: !1
        }), e.message = JSON.stringify(t, Y8i, 2), Object.defineProperty(e, "toString", {
          value: () => e.message,
          enumerable: !1
        });
      }, t7i = ko("$ZodError", CVs), doe = ko("$ZodError", CVs, {
        Parent: Error
      });
    }
  }),
  WHt,
  mPn,
  GHt,
  gPn,
  jHt,
  fPn,
  VHt,
  n7i,
  i7i,
  zNu,
  r7i,
  KNu,
  s7i,
  YNu,
  o7i,
  XNu,
  a7i,
  ZNu,
  c7i,
  QNu,
  l7i,
  JNu,
  u7i,
  e2u,
  t2u = W({
    "parse.js"() {
      I(), uPn(), qNu(), Pv(), WHt = e => (t, n, i, r) => {
        const s = i ? Object.assign(i, {
            async: !1
          }) : {
            async: !1
          },
          o = t._zod.run({
            value: n,
            issues: []
          }, s);
        if (o instanceof Promise) throw new ket();
        if (o.issues.length) {
          const a = new (r?.Err ?? e)(o.issues.map(c => nbe(c, s, eZ())));
          throw e7i(a, r?.callee), a;
        }
        return o.value;
      }, mPn = WHt(doe), GHt = e => async (t, n, i, r) => {
        const s = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let o = t._zod.run({
          value: n,
          issues: []
        }, s);
        if (o instanceof Promise && (o = await o), o.issues.length) {
          const a = new (r?.Err ?? e)(o.issues.map(c => nbe(c, s, eZ())));
          throw e7i(a, r?.callee), a;
        }
        return o.value;
      }, gPn = GHt(doe), jHt = e => (t, n, i) => {
        const r = i ? {
            ...i,
            async: !1
          } : {
            async: !1
          },
          s = t._zod.run({
            value: n,
            issues: []
          }, r);
        if (s instanceof Promise) throw new ket();
        return s.issues.length ? {
          success: !1,
          error: new (e ?? t7i)(s.issues.map(o => nbe(o, r, eZ())))
        } : {
          success: !0,
          data: s.value
        };
      }, fPn = jHt(doe), VHt = e => async (t, n, i) => {
        const r = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let s = t._zod.run({
          value: n,
          issues: []
        }, r);
        return s instanceof Promise && (s = await s), s.issues.length ? {
          success: !1,
          error: new e(s.issues.map(o => nbe(o, r, eZ())))
        } : {
          success: !0,
          data: s.value
        };
      }, n7i = VHt(doe), i7i = e => (t, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return WHt(e)(t, n, r);
      }, zNu = i7i(doe), r7i = e => (t, n, i) => WHt(e)(t, n, i), KNu = r7i(doe), s7i = e => async (t, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return GHt(e)(t, n, r);
      }, YNu = s7i(doe), o7i = e => async (t, n, i) => GHt(e)(t, n, i), XNu = o7i(doe), a7i = e => (t, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return jHt(e)(t, n, r);
      }, ZNu = a7i(doe), c7i = e => (t, n, i) => jHt(e)(t, n, i), QNu = c7i(doe), l7i = e => async (t, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return VHt(e)(t, n, r);
      }, JNu = l7i(doe), u7i = e => async (t, n, i) => VHt(e)(t, n, i), e2u = u7i(doe);
    }
  }),
  Fkt = {};
rc(Fkt, {
  base64: () => $Vs,
  base64url: () => d7i,
  bigint: () => VVs,
  boolean: () => zVs,
  browserEmail: () => p2u,
  cidrv4: () => BVs,
  cidrv6: () => UVs,
  cuid: () => TVs,
  cuid2: () => EVs,
  date: () => GVs,
  datetime: () => s2u,
  domain: () => f2u,
  duration: () => MVs,
  e164: () => HVs,
  email: () => PVs,
  emoji: () => n2u,
  extendedDuration: () => o2u,
  guid: () => DVs,
  hex: () => v2u,
  hostname: () => g2u,
  html5Email: () => u2u,
  idnEmail: () => h2u,
  integer: () => qVs,
  ipv4: () => NVs,
  ipv6: () => OVs,
  ksuid: () => AVs,
  lowercase: () => XVs,
  mac: () => FVs,
  md5_base64: () => b2u,
  md5_base64url: () => y2u,
  md5_hex: () => _2u,
  nanoid: () => RVs,
  null: () => KVs,
  number: () => h7i,
  rfc5322Email: () => d2u,
  sha1_base64: () => k2u,
  sha1_base64url: () => w2u,
  sha1_hex: () => S2u,
  sha256_base64: () => T2u,
  sha256_base64url: () => E2u,
  sha256_hex: () => C2u,
  sha384_base64: () => x2u,
  sha384_base64url: () => A2u,
  sha384_hex: () => I2u,
  sha512_base64: () => M2u,
  sha512_base64url: () => D2u,
  sha512_hex: () => R2u,
  string: () => jVs,
  time: () => r2u,
  ulid: () => IVs,
  undefined: () => YVs,
  unicodeEmail: () => LVs,
  uppercase: () => ZVs,
  uuid: () => Bkt,
  uuid4: () => a2u,
  uuid6: () => c2u,
  uuid7: () => l2u,
  xid: () => xVs
});
function n2u() {
  return new RegExp(m2u, "u");
}
function i2u(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number" ? e.precision === -1 ? `${t}` : e.precision === 0 ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function r2u(e) {
  return new RegExp(`^${i2u(e)}$`);
}
function s2u(e) {
  const t = i2u({
      precision: e.precision
    }),
    n = ["Z"];
  e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const i = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${WVs}T(?:${i})$`);
}
function vPn(e, t) {
  return new RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`);
}
function _Pn(e) {
  return new RegExp(`^[A-Za-z0-9_-]{${e}}$`);
}
var TVs,
  EVs,
  IVs,
  xVs,
  AVs,
  RVs,
  MVs,
  o2u,
  DVs,
  Bkt,
  a2u,
  c2u,
  l2u,
  PVs,
  u2u,
  d2u,
  LVs,
  h2u,
  p2u,
  m2u,
  NVs,
  OVs,
  FVs,
  BVs,
  UVs,
  $Vs,
  d7i,
  g2u,
  f2u,
  HVs,
  WVs,
  GVs,
  jVs,
  VVs,
  qVs,
  h7i,
  zVs,
  KVs,
  YVs,
  XVs,
  ZVs,
  v2u,
  _2u,
  b2u,
  y2u,
  S2u,
  k2u,
  w2u,
  C2u,
  T2u,
  E2u,
  I2u,
  x2u,
  A2u,
  R2u,
  M2u,
  D2u,
  QVs = W({
    "regexes.js"() {
      I(), Pv(), TVs = /^[cC][^\s-]{8,}$/, EVs = /^[0-9a-z]+$/, IVs = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, xVs = /^[0-9a-vA-V]{20}$/, AVs = /^[A-Za-z0-9]{27}$/, RVs = /^[a-zA-Z0-9_-]{21}$/, MVs = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, o2u = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, DVs = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, Bkt = e => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, a2u = Bkt(4), c2u = Bkt(6), l2u = Bkt(7), PVs = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, u2u = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, d2u = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, LVs = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u, h2u = LVs, p2u = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, m2u = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", NVs = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, OVs = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, FVs = e => {
        const t = e8e(e ?? ":");
        return new RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`);
      }, BVs = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, UVs = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, $Vs = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, d7i = /^[A-Za-z0-9_-]*$/, g2u = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, f2u = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/, HVs = /^\+[1-9]\d{6,14}$/, WVs = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", GVs = new RegExp(`^${WVs}$`), jVs = e => {
        const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
        return new RegExp(`^${t}$`);
      }, VVs = /^-?\d+n?$/, qVs = /^-?\d+$/, h7i = /^-?\d+(?:\.\d+)?$/, zVs = /^(?:true|false)$/i, KVs = /^null$/i, YVs = /^undefined$/i, XVs = /^[^A-Z]*$/, ZVs = /^[^a-z]*$/, v2u = /^[0-9a-fA-F]*$/, _2u = /^[0-9a-fA-F]{32}$/, b2u = vPn(22, "=="), y2u = _Pn(22), S2u = /^[0-9a-fA-F]{40}$/, k2u = vPn(27, "="), w2u = _Pn(27), C2u = /^[0-9a-fA-F]{64}$/, T2u = vPn(43, "="), E2u = _Pn(43), I2u = /^[0-9a-fA-F]{96}$/, x2u = vPn(64, ""), A2u = _Pn(64), R2u = /^[0-9a-fA-F]{128}$/, M2u = vPn(86, "=="), D2u = _Pn(86);
    }
  });
function P2u(e, t, n) {
  e.issues.length && t.issues.push(...q1e(n, e.issues));
}