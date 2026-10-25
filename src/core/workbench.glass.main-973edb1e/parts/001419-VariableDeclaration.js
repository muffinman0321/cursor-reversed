var H_e,
  Q2p,
  Z2p,
  J2p,
  ePp,
  tPp,
  nPp,
  iPp,
  rPp,
  sPp,
  oPp,
  aPp,
  c7S = L({
    "schemas.js"() {
      E(), Cyi(), a7S(), F2p(), s7S(), CCn(), l7S(), H_e = OD("$ZodType", (t, e) => {
        var n;
        t ?? (t = {}), t._zod.def = e, t._zod.bag = t._zod.bag || {}, t._zod.version = V2p;
        const i = [...(t._zod.def.checks ?? [])];
        t._zod.traits.has("$ZodCheck") && i.unshift(t);
        for (const r of i) for (const s of r._zod.onattach) s(t);
        if (i.length === 0) (n = t._zod).deferred ?? (n.deferred = []), t._zod.deferred?.push(() => {
          t._zod.run = t._zod.parse;
        });else {
          const r = (s, o, a) => {
            let l = zNa(s),
              c;
            for (const u of o) {
              if (u._zod.def.when) {
                if (!u._zod.def.when(s)) continue;
              } else if (l) continue;
              const d = s.issues.length,
                h = u._zod.check(s);
              if (h instanceof Promise && a?.async === !1) throw new wyi();
              if (c || h instanceof Promise) c = (c ?? Promise.resolve()).then(async () => {
                await h, s.issues.length !== d && (l || (l = zNa(s, d)));
              });else {
                if (s.issues.length === d) continue;
                l || (l = zNa(s, d));
              }
            }
            return c ? c.then(() => s) : s;
          };
          t._zod.run = (s, o) => {
            const a = t._zod.parse(s, o);
            if (a instanceof Promise) {
              if (o.async === !1) throw new wyi();
              return a.then(l => r(l, i, o));
            }
            return r(a, i, o);
          };
        }
        t["~standard"] = {
          validate: r => {
            try {
              const s = YNa(t, r);
              return s.success ? {
                value: s.data
              } : {
                issues: s.error?.issues
              };
            } catch {
              return XNa(t, r).then(o => o.success ? {
                value: o.data
              } : {
                issues: o.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        };
      }), Q2p = OD("$ZodString", (t, e) => {
        H_e.init(t, e), t._zod.pattern = [...(t?._zod.bag?.patterns ?? [])].pop() ?? U2p(t._zod.bag), t._zod.parse = (n, i) => {
          if (e.coerce) try {
            n.value = String(n.value);
          } catch {}
          return typeof n.value == "string" || n.issues.push({
            expected: "string",
            code: "invalid_type",
            input: n.value,
            inst: t
          }), n;
        };
      }), Z2p = OD("$ZodNumber", (t, e) => {
        H_e.init(t, e), t._zod.pattern = t._zod.bag.pattern ?? j2p, t._zod.parse = (n, i) => {
          if (e.coerce) try {
            n.value = Number(n.value);
          } catch {}
          const r = n.value;
          if (typeof r == "number" && !Number.isNaN(r) && Number.isFinite(r)) return n;
          const s = typeof r == "number" ? Number.isNaN(r) ? "NaN" : Number.isFinite(r) ? void 0 : "Infinity" : void 0;
          return n.issues.push({
            expected: "number",
            code: "invalid_type",
            input: r,
            inst: t,
            ...(s ? {
              received: s
            } : {})
          }), n;
        };
      }), J2p = OD("$ZodNever", (t, e) => {
        H_e.init(t, e), t._zod.parse = (n, i) => (n.issues.push({
          expected: "never",
          code: "invalid_type",
          input: n.value,
          inst: t
        }), n);
      }), ePp = OD("$ZodArray", (t, e) => {
        H_e.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          if (!Array.isArray(r)) return n.issues.push({
            expected: "array",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
          n.value = Array(r.length);
          const s = [];
          for (let o = 0; o < r.length; o++) {
            const a = r[o],
              l = e.element._zod.run({
                value: a,
                issues: []
              }, i);
            l instanceof Promise ? s.push(l.then(c => K2p(c, n, o))) : K2p(l, n, o);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), tPp = OD("$ZodObject", (t, e) => {
        H_e.init(t, e);
        const n = k2p(() => {
          const d = Object.keys(e.shape);
          for (const p of d) if (!(e.shape[p] instanceof H_e)) throw new Error(`Invalid element at key "${p}": expected a Zod schema`);
          const h = t7S(e.shape);
          return {
            shape: e.shape,
            keys: d,
            keySet: new Set(d),
            numKeys: d.length,
            optionalKeys: new Set(h)
          };
        });
        RGe(t._zod, "propValues", () => {
          const d = e.shape,
            h = {};
          for (const p in d) {
            const f = d[p]._zod;
            if (f.values) {
              h[p] ?? (h[p] = new Set());
              for (const g of f.values) h[p].add(g);
            }
          }
          return h;
        });
        const i = d => {
          const h = new z2p(["shape", "payload", "ctx"]),
            p = n.value,
            f = y => {
              const S = Tyi(y);
              return `shape[${S}]._zod.run({ value: input[${S}], issues: [] }, ctx)`;
            };
          h.write("const input = payload.value;");
          const g = Object.create(null);
          let _ = 0;
          for (const y of p.keys) g[y] = `key_${_++}`;
          h.write("const newResult = {}");
          for (const y of p.keys) if (p.optionalKeys.has(y)) {
            const S = g[y];
            h.write(`const ${S} = ${f(y)};`);
            const k = Tyi(y);
            h.write(`
        if (${S}.issues.length) {
          if (input[${k}] === undefined) {
            if (${k} in input) {
              newResult[${k}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${S}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${k}, ...iss.path] : [${k}],
              }))
            );
          }
        } else if (${S}.value === undefined) {
          if (${k} in input) newResult[${k}] = undefined;
        } else {
          newResult[${k}] = ${S}.value;
        }
        `);
          } else {
            const S = g[y];
            h.write(`const ${S} = ${f(y)};`), h.write(`
          if (${S}.issues.length) payload.issues = payload.issues.concat(${S}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${Tyi(y)}, ...iss.path] : [${Tyi(y)}]
          })));`), h.write(`newResult[${Tyi(y)}] = ${S}.value`);
          }
          h.write("payload.value = newResult;"), h.write("return payload;");
          const b = h.compile();
          return (y, S) => b(d, y, S);
        };
        let r;
        const s = qNa,
          o = !GGr.jitless,
          l = o && x2p.value,
          c = e.catchall;
        let u;
        t._zod.parse = (d, h) => {
          u ?? (u = n.value);
          const p = d.value;
          if (!s(p)) return d.issues.push({
            expected: "object",
            code: "invalid_type",
            input: p,
            inst: t
          }), d;
          const f = [];
          if (o && l && h?.async === !1 && h.jitless !== !0) r || (r = i(e.shape)), d = r(d, h);else {
            d.value = {};
            const S = u.shape;
            for (const k of u.keys) {
              const w = S[k],
                T = w._zod.run({
                  value: p[k],
                  issues: []
                }, h),
                I = w._zod.optin === "optional" && w._zod.optout === "optional";
              T instanceof Promise ? f.push(T.then(A => I ? Y2p(A, d, k, p) : zGr(A, d, k))) : I ? Y2p(T, d, k, p) : zGr(T, d, k);
            }
          }
          if (!c) return f.length ? Promise.all(f).then(() => d) : d;
          const g = [],
            _ = u.keySet,
            b = c._zod,
            y = b.def.type;
          for (const S of Object.keys(p)) {
            if (_.has(S)) continue;
            if (y === "never") {
              g.push(S);
              continue;
            }
            const k = b.run({
              value: p[S],
              issues: []
            }, h);
            k instanceof Promise ? f.push(k.then(w => zGr(w, d, S))) : zGr(k, d, S);
          }
          return g.length && d.issues.push({
            code: "unrecognized_keys",
            keys: g,
            input: p,
            inst: t
          }), f.length ? Promise.all(f).then(() => d) : d;
        };
      }), nPp = OD("$ZodUnion", (t, e) => {
        H_e.init(t, e), RGe(t._zod, "optin", () => e.options.some(n => n._zod.optin === "optional") ? "optional" : void 0), RGe(t._zod, "optout", () => e.options.some(n => n._zod.optout === "optional") ? "optional" : void 0), RGe(t._zod, "values", () => {
          if (e.options.every(n => n._zod.values)) return new Set(e.options.flatMap(n => Array.from(n._zod.values)));
        }), RGe(t._zod, "pattern", () => {
          if (e.options.every(n => n._zod.pattern)) {
            const n = e.options.map(i => i._zod.pattern);
            return new RegExp(`^(${n.map(i => C2p(i.source)).join("|")})$`);
          }
        }), t._zod.parse = (n, i) => {
          let r = !1;
          const s = [];
          for (const o of e.options) {
            const a = o._zod.run({
              value: n.value,
              issues: []
            }, i);
            if (a instanceof Promise) s.push(a), r = !0;else {
              if (a.issues.length === 0) return a;
              s.push(a);
            }
          }
          return r ? Promise.all(s).then(o => X2p(o, n, t, i)) : X2p(s, n, t, i);
        };
      }), iPp = OD("$ZodRecord", (t, e) => {
        H_e.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          if (!JBS(r)) return n.issues.push({
            expected: "record",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
          const s = [];
          if (e.keyType._zod.values) {
            const o = e.keyType._zod.values;
            n.value = {};
            for (const l of o) if (typeof l == "string" || typeof l == "number" || typeof l == "symbol") {
              const c = e.valueType._zod.run({
                value: r[l],
                issues: []
              }, i);
              c instanceof Promise ? s.push(c.then(u => {
                u.issues.length && n.issues.push(...XWt(l, u.issues)), n.value[l] = u.value;
              })) : (c.issues.length && n.issues.push(...XWt(l, c.issues)), n.value[l] = c.value);
            }
            let a;
            for (const l in r) o.has(l) || (a = a ?? [], a.push(l));
            a && a.length > 0 && n.issues.push({
              code: "unrecognized_keys",
              input: r,
              inst: t,
              keys: a
            });
          } else {
            n.value = {};
            for (const o of Reflect.ownKeys(r)) {
              if (o === "__proto__") continue;
              const a = e.keyType._zod.run({
                value: o,
                issues: []
              }, i);
              if (a instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              if (a.issues.length) {
                n.issues.push({
                  origin: "record",
                  code: "invalid_key",
                  issues: a.issues.map(c => vwt(c, i, gwt())),
                  input: o,
                  path: [o],
                  inst: t
                }), n.value[a.value] = a.value;
                continue;
              }
              const l = e.valueType._zod.run({
                value: r[o],
                issues: []
              }, i);
              l instanceof Promise ? s.push(l.then(c => {
                c.issues.length && n.issues.push(...XWt(o, c.issues)), n.value[a.value] = c.value;
              })) : (l.issues.length && n.issues.push(...XWt(o, l.issues)), n.value[a.value] = l.value);
            }
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), rPp = OD("$ZodEnum", (t, e) => {
        H_e.init(t, e);
        const n = QBS(e.entries);
        t._zod.values = new Set(n), t._zod.pattern = new RegExp(`^(${n.filter(i => A2p.has(typeof i)).map(i => typeof i == "string" ? E2p(i) : i.toString()).join("|")})$`), t._zod.parse = (i, r) => {
          const s = i.value;
          return t._zod.values.has(s) || i.issues.push({
            code: "invalid_value",
            values: n,
            input: s,
            inst: t
          }), i;
        };
      }), sPp = OD("$ZodLiteral", (t, e) => {
        H_e.init(t, e), t._zod.values = new Set(e.values), t._zod.pattern = new RegExp(`^(${e.values.map(n => typeof n == "string" ? E2p(n) : n ? n.toString() : String(n)).join("|")})$`), t._zod.parse = (n, i) => {
          const r = n.value;
          return t._zod.values.has(r) || n.issues.push({
            code: "invalid_value",
            values: e.values,
            input: r,
            inst: t
          }), n;
        };
      }), oPp = OD("$ZodOptional", (t, e) => {
        H_e.init(t, e), t._zod.optin = "optional", t._zod.optout = "optional", RGe(t._zod, "values", () => e.innerType._zod.values ? new Set([...e.innerType._zod.values, void 0]) : void 0), RGe(t._zod, "pattern", () => {
          const n = e.innerType._zod.pattern;
          return n ? new RegExp(`^(${C2p(n.source)})?$`) : void 0;
        }), t._zod.parse = (n, i) => e.innerType._zod.optin === "optional" ? e.innerType._zod.run(n, i) : n.value === void 0 ? n : e.innerType._zod.run(n, i);
      }), aPp = OD("$ZodCatch", (t, e) => {
        H_e.init(t, e), t._zod.optin = "optional", RGe(t._zod, "optout", () => e.innerType._zod.optout), RGe(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => {
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.value, s.issues.length && (n.value = e.catchValue({
            ...n,
            error: {
              issues: s.issues.map(o => vwt(o, i, gwt()))
            },
            input: n.value
          }), n.issues = []), n)) : (n.value = r.value, r.issues.length && (n.value = e.catchValue({
            ...n,
            error: {
              issues: r.issues.map(s => vwt(s, i, gwt()))
            },
            input: n.value
          }), n.issues = []), n);
        };
      });
    }
  });
function u7S(t, e) {
  return new t({
    type: "string",
    ...jwe(e)
  });
}
function d7S(t, e) {
  return new t({
    type: "number",
    checks: [],
    ...jwe(e)
  });
}
function h7S(t, e) {
  return new t({
    type: "never",
    ...jwe(e)
  });
}
function p7S(t, e) {
  return new H2p({
    check: "greater_than",
    ...jwe(e),
    value: t,
    inclusive: !1
  });
}
function m7S(t) {
  return p7S(0, t);
}
function f7S(t, e) {
  return new W2p({
    check: "max_length",
    ...jwe(e),
    maximum: t
  });
}
function g7S(t, e) {
  return new G2p({
    check: "min_length",
    ...jwe(e),
    minimum: t
  });
}
function v7S(t) {
  return new q2p({
    check: "overwrite",
    tx: t
  });
}
function _7S() {
  return v7S(t => t.trim());
}
var lPp = L({
  "api.js"() {
    E(), o7S(), CCn();
  }
});
function Tae(t) {
  return u7S(uPp, t);
}
function b7S(t) {
  return d7S(dPp, t);
}
function y7S(t) {
  return h7S(hPp, t);
}
function VGr(t, e) {
  return new pPp({
    type: "array",
    element: t,
    ...jwe(e)
  });
}
function KGr(t, e) {
  const n = {
    type: "object",
    get shape() {
      return T2p(this, "shape", {
        ...t
      }), this.shape;
    },
    ...jwe(e)
  };
  return new ZNa(n);
}
function S7S(t, e) {
  return new ZNa({
    type: "object",
    get shape() {
      return T2p(this, "shape", {
        ...t
      }), this.shape;
    },
    catchall: y7S(),
    ...jwe(e)
  });
}
function k7S(t, e) {
  return new mPp({
    type: "union",
    options: t,
    ...jwe(e)
  });
}
function QNa(t, e, n) {
  return new fPp({
    type: "record",
    keyType: t,
    valueType: e,
    ...jwe(n)
  });
}
function cPp(t, e) {
  const n = Array.isArray(t) ? Object.fromEntries(t.map(i => [i, i])) : t;
  return new gPp({
    type: "enum",
    entries: n,
    ...jwe(e)
  });
}
function w7S(t, e) {
  return new vPp({
    type: "literal",
    values: Array.isArray(t) ? t : [t],
    ...jwe(e)
  });
}
function Khe(t) {
  return new _Pp({
    type: "optional",
    innerType: t
  });
}
function C7S(t, e) {
  return new bPp({
    type: "catch",
    innerType: t,
    catchValue: typeof e == "function" ? e : () => e
  });
}
var j2e,
  uPp,
  dPp,
  hPp,
  pPp,
  ZNa,
  mPp,
  fPp,
  gPp,
  vPp,
  _Pp,
  bPp,
  T7S = L({
    "schemas.js"() {
      E(), Cyi(), c7S(), F2p(), CCn(), lPp(), j2e = OD("ZodMiniType", (t, e) => {
        if (!t._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        H_e.init(t, e), t.def = e, t.parse = (n, i) => M2p(t, n, i, {
          callee: t.parse
        }), t.safeParse = (n, i) => YNa(t, n, i), t.parseAsync = async (n, i) => N2p(t, n, i, {
          callee: t.parseAsync
        }), t.safeParseAsync = async (n, i) => XNa(t, n, i), t.check = (...n) => t.clone({
          ...e,
          checks: [...(e.checks ?? []), ...n.map(i => typeof i == "function" ? {
            _zod: {
              check: i,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : i)]
        }), t.clone = (n, i) => e7S(t, n, i), t.brand = () => t, t.register = (n, i) => (n.add(t, i), t);
      }), uPp = OD("ZodMiniString", (t, e) => {
        Q2p.init(t, e), j2e.init(t, e);
      }), dPp = OD("ZodMiniNumber", (t, e) => {
        Z2p.init(t, e), j2e.init(t, e);
      }), hPp = OD("ZodMiniNever", (t, e) => {
        J2p.init(t, e), j2e.init(t, e);
      }), pPp = OD("ZodMiniArray", (t, e) => {
        ePp.init(t, e), j2e.init(t, e);
      }), ZNa = OD("ZodMiniObject", (t, e) => {
        tPp.init(t, e), j2e.init(t, e), RGe(t, "shape", () => e.shape);
      }), mPp = OD("ZodMiniUnion", (t, e) => {
        nPp.init(t, e), j2e.init(t, e);
      }), fPp = OD("ZodMiniRecord", (t, e) => {
        iPp.init(t, e), j2e.init(t, e);
      }), gPp = OD("ZodMiniEnum", (t, e) => {
        rPp.init(t, e), j2e.init(t, e);
      }), vPp = OD("ZodMiniLiteral", (t, e) => {
        sPp.init(t, e), j2e.init(t, e);
      }), _Pp = OD("ZodMiniOptional", (t, e) => {
        oPp.init(t, e), j2e.init(t, e);
      }), bPp = OD("ZodMiniCatch", (t, e) => {
        aPp.init(t, e), j2e.init(t, e);
      });
    }
  });
function E7S(t) {
  const e = JNa.safeParse(t);
  return e.success ? e.data : void 0;
}
function I7S(t) {
  if (t === void 0) return;
  const e = t.CLIENT_ID.trim(),
    n = t.CLIENT_SECRET?.trim() ?? "";
  if (e === "" && n === "") return;
  const i = {
    ...t,
    CLIENT_ID: e,
    CLIENT_SECRET: n
  };
  return n === "" && delete i.CLIENT_SECRET, i;
}
function x7S(t) {
  return Object.fromEntries(Object.entries(t).map(([e, n]) => [e.trim(), n.trim()]).filter(([e, n]) => e !== "" && n !== ""));
}
function A7S(t) {
  const e = t?.caBundle.trim();
  return e ? {
    caBundle: e
  } : void 0;
}
function yPp(t) {
  if ("command" in t) {
    const s = (t.args ?? []).map(l => l.trim()).filter(l => l !== ""),
      o = xPp(t.env ?? {}),
      a = {
        ...t,
        command: t.command.trim(),
        args: s,
        env: o
      };
    return s.length === 0 && delete a.args, Object.keys(o).length === 0 && delete a.env, a;
  }
  const e = x7S(t.headers ?? {}),
    n = I7S(t.auth),
    i = A7S(t.tls),
    r = {
      ...t,
      url: t.url.trim(),
      headers: e,
      auth: n,
      tls: i
    };
  return Object.keys(e).length === 0 && delete r.headers, n === void 0 && delete r.auth, i === void 0 && delete r.tls, r;
}
function R7S(t) {
  const e = EPp(t);
  if (!xyi(e)) throw new QWt("not_an_object", "Expected a JSON object.");
  const n = Object.keys(e),
    i = n.length === 1 && n[0] === "mcpServers" && xyi(e.mcpServers) ? e.mcpServers : e,
    [r, ...s] = Object.entries(i);
  if (r === void 0) throw new QWt("no_server", "No server defined.");
  if (s.length > 0) throw new QWt("many_servers", "Only one server can be defined.");
  const [o, a] = r;
  return {
    name: o.trim(),
    config: yPp(IPp(o, APp(a)))
  };
}
var SPp,
  kPp,
  wPp,
  CPp,
  TPp,
  JNa,
  P7S,
  QWt,
  xyi,
  EPp,
  IPp,
  xPp,
  APp,
  M7S = L({
    "index.js"() {
      "use strict";

      E(), T7S(), lPp(), SPp = 128 * 1024, kPp = KGr({
        CLIENT_ID: Tae(),
        CLIENT_SECRET: Khe(Tae()),
        scopes: Khe(VGr(Tae()))
      }), wPp = S7S({
        caBundle: Tae().check(_7S(), g7S(1), f7S(SPp))
      }), CPp = KGr({
        type: Khe(w7S("stdio")),
        command: Tae(),
        args: Khe(VGr(Tae())),
        env: Khe(QNa(Tae(), Tae())),
        envFile: Khe(Tae()),
        cwd: Khe(Tae()),
        enabledTools: Khe(VGr(Tae())),
        startupTimeoutSec: C7S(Khe(b7S().check(m7S())), void 0)
      }), TPp = KGr({
        type: Khe(cPp(["http", "sse"])),
        url: Tae(),
        headers: Khe(QNa(Tae(), Tae())),
        auth: Khe(kPp),
        tls: Khe(wPp),
        placement: Khe(cPp(["server", "client"])),
        enabledTools: Khe(VGr(Tae()))
      }), JNa = k7S([CPp, TPp]), P7S = KGr({
        mcpServers: QNa(Tae(), JNa)
      }), QWt = class extends Error {
        constructor(t, e) {
          super(e), this.name = "McpConfigError", this.problem = t;
        }
      }, xyi = t => typeof t == "object" && t !== null && !Array.isArray(t), EPp = t => {
        try {
          return JSON.parse(t);
        } catch {
          throw new QWt("invalid_json", "Config is not valid JSON.");
        }
      }, IPp = (t, e) => {
        const n = E7S(e);
        if (n === void 0) throw xyi(e) && e.command === void 0 && e.url === void 0 ? new QWt("no_transport", `Server "${t}" must have either a command or url.`) : new QWt("invalid_server", `Invalid configuration for server "${t}".`);
        return n;
      }, xPp = t => Object.fromEntries(Object.entries(t).map(([e, n]) => [e.trim(), n]).filter(([e]) => e !== "")), APp = t => {
        if (!xyi(t) || typeof t.command != "string" || t.command.trim() !== "" || typeof t.url != "string" || t.url.trim() === "") return t;
        const e = {
          ...t
        };
        return delete e.command, e.type === "stdio" && delete e.type, e;
      };
    }
  });
function PGe(t) {
  return yPp(t.type === "STDIO" ? {
    command: t.command,
    args: t.args,
    env: t.env
  } : {
    url: t.url,
    headers: t.headers,
    ...(t.auth === void 0 ? {} : {
      auth: t.auth
    })
  });
}
function eLa(t) {
  return JSON.stringify({
    [t.name]: PGe(t)
  }, null, 2);
}
function YGr(t) {
  const {
    name: e,
    config: n
  } = R7S(t);
  return "command" in n ? {
    name: e,
    type: "STDIO",
    command: n.command,
    args: n.args ?? [],
    env: n.env ?? {}
  } : {
    name: e,
    type: "HTTP",
    url: n.url,
    headers: n.headers ?? {},
    auth: n.auth
  };
}
function XGr(t, e, n, i = PPp) {
  const r = i(t);
  return r === "" || n !== void 0 && i(n) === r ? !1 : e.some(s => i(s) === r);
}
function RPp(t, e) {
  return t === e ? !0 : t === null || e === null || t.name !== e.name || t.type !== e.type ? !1 : t.type === "STDIO" && e.type === "STDIO" ? t.command === e.command && tLa(t.args, e.args) && nLa(t.env, e.env) : t.type === "HTTP" && e.type === "HTTP" ? t.url === e.url && nLa(t.headers, e.headers) && DPp(t.auth, e.auth) : !1;
}
var PPp,
  tLa,
  MPp,
  nLa,
  DPp,
  iLa = L({
    "parse.js"() {
      "use strict";

      E(), M7S(), PPp = t => t.trim().toLowerCase(), tLa = (t, e) => {
        if (t.length !== e.length) return !1;
        for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
        return !0;
      }, MPp = (t, e) => t === void 0 || e === void 0 ? t === e : tLa(t, e), nLa = (t, e) => {
        const n = Object.keys(t),
          i = Object.keys(e);
        if (n.length !== i.length) return !1;
        for (const r of n) if (!Object.hasOwn(e, r) || t[r] !== e[r]) return !1;
        return !0;
      }, DPp = (t, e) => t === e ? !0 : t === void 0 || e === void 0 ? !1 : t.CLIENT_ID === e.CLIENT_ID && t.CLIENT_SECRET === e.CLIENT_SECRET && MPp(t.scopes, e.scopes);
    }
  });
function NPp(t) {
  return t.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function rLa(t) {
  return JSON.stringify({
    mcpServers: {
      [t.name]: PGe(t)
    }
  });
}
function D7S(t, e, n) {
  const i = NPp(t.name);
  return {
    marketplaceId: e,
    teamId: n,
    name: i,
    displayName: t.name,
    description: "",
    mcpConfigJson: rLa(t)
  };
}
var sLa = L({
  "mcpInputToPluginConfig.js"() {
    "use strict";

    E(), iLa();
  }
});
import { jsx as rX, jsxs as TCn, Fragment as LPp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as oLa } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as N7S, useRef as L7S } from "./react-runtime/react/esm-index-production.js";
function OPp(t) {
  const e = oLa(48),
    {
      existingNames: n,
      onSave: i,
      onCancel: r,
      initialValue: s,
      isLoading: o,
      isSaving: a,
      errorMessage: l,
      jsonValue: c,
      onJsonChange: u,
      onSaveJson: d,
      renderMcpServerForm: h
    } = t,
    p = s === void 0 ? null : s,
    f = o === void 0 ? !1 : o,
    g = a === void 0 ? !1 : a,
    _ = l === void 0 ? null : l,
    b = c === void 0 ? null : c,
    [y, S] = N7S(p),
    k = L7S(p);
  p !== k.current && (k.current = p, S(p));
  let w;
  e[0] !== i || e[1] !== y ? (w = () => {
    y !== null && i(y);
  }, e[0] = i, e[1] = y, e[2] = w) : w = e[2];
  const T = w;
  if (f) {
    let U;
    return e[3] === Symbol.for("react.memo_cache_sentinel") ? (U = rX("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1miatn0 ui-1gan7if",
      children: rX(fwt, {
        size: 16
      })
    }), e[3] = U) : U = e[3], U;
  }
  if (b !== null) {
    let U;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (U = rX("code", {
      children: "enabledTools"
    }), e[4] = U) : U = e[4];
    let j;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (j = rX("code", {
      children: "cwd"
    }), e[5] = j) : j = e[5];
    let $;
    e[6] === Symbol.for("react.memo_cache_sentinel") ? ($ = TCn("p", {
      className: "ui-dj266r ui-1e56ztr ui-11wthnw ui-19aaqeu",
      children: ["This plugin defines more than one MCP server, or uses options the server form has no field for (such as ", U, ", ", j, ", or ", rX("code", {
        children: "envFile"
      }), "). Editing it as JSON keeps those intact."]
    }), e[6] = $) : $ = e[6];
    let H;
    e[7] !== u ? (H = te => u?.(te.currentTarget.value), e[7] = u, e[8] = H) : H = e[8];
    let W;
    e[9] !== g || e[10] !== b || e[11] !== H ? (W = rX(Fu, {
      layout: "textarea",
      size: "lg",
      mono: !0,
      children: rX(Fu.Textarea, {
        "aria-label": "MCP config JSON",
        value: b,
        onChange: H,
        spellCheck: !1,
        rows: 14,
        autoResize: !1,
        disabled: g
      })
    }), e[9] = g, e[10] = b, e[11] = H, e[12] = W) : W = e[12];
    let z;
    e[13] !== _ ? (z = _ !== null && rX("p", {
      ...yn(wCn),
      children: _
    }), e[13] = _, e[14] = z) : z = e[14];
    let K;
    e[15] !== g || e[16] !== r ? (K = rX(Fn, {
      variant: "ghost",
      size: "lg",
      onClick: r,
      disabled: g,
      children: "Cancel"
    }), e[15] = g, e[16] = r, e[17] = K) : K = e[17];
    let G;
    e[18] !== d ? (G = () => d?.(), e[18] = d, e[19] = G) : G = e[19];
    const Y = g ? "Saving..." : "Save";
    let Q;
    e[20] !== g || e[21] !== G || e[22] !== Y ? (Q = rX(Fn, {
      variant: "primary",
      tone: "monochrome",
      size: "lg",
      onClick: G,
      disabled: g,
      children: Y
    }), e[20] = g, e[21] = G, e[22] = Y, e[23] = Q) : Q = e[23];
    let X;
    e[24] !== K || e[25] !== Q ? (X = TCn("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-167g77z ui-14vqqas",
      children: [K, Q]
    }), e[24] = K, e[25] = Q, e[26] = X) : X = e[26];
    let ee;
    return e[27] !== W || e[28] !== z || e[29] !== X ? (ee = TCn(LPp, {
      children: [$, W, z, X]
    }), e[27] = W, e[28] = z, e[29] = X, e[30] = ee) : ee = e[30], ee;
  }
  let I;
  e[31] !== g || e[32] !== r ? (I = rX(Fn, {
    variant: "ghost",
    size: "lg",
    onClick: r,
    disabled: g,
    children: "Cancel"
  }), e[31] = g, e[32] = r, e[33] = I) : I = e[33];
  const A = y === null || g,
    P = g ? "Saving..." : "Save";
  let M;
  e[34] !== T || e[35] !== A || e[36] !== P ? (M = rX(Fn, {
    variant: "primary",
    tone: "monochrome",
    size: "lg",
    onClick: T,
    disabled: A,
    children: P
  }), e[34] = T, e[35] = A, e[36] = P, e[37] = M) : M = e[37];
  let N;
  e[38] !== M || e[39] !== I ? (N = TCn(LPp, {
    children: [I, M]
  }), e[38] = M, e[39] = I, e[40] = N) : N = e[40];
  let O;
  return e[41] !== _ || e[42] !== n || e[43] !== g || e[44] !== h || e[45] !== N || e[46] !== y ? (O = h({
    value: y,
    onChange: S,
    existingNames: n,
    disabled: g,
    alert: _,
    normalizeName: NPp,
    actions: N
  }), e[41] = _, e[42] = n, e[43] = g, e[44] = h, e[45] = N, e[46] = y, e[47] = O) : O = e[47], O;
}
function O7S(t) {
  const e = oLa(15);
  let n, i, r, s;
  e[0] !== t ? ({
    title: s,
    finalFocus: r,
    anchor: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  const o = s === void 0 ? "Add MCP Server" : s;
  let a;
  e[5] !== o ? (a = rX("div", {
    className: "ui-11wthnw ui-1yl5bsf ui-1wd3ewq ui-1y1aw1k ui-nuq7ks ui-wib8y2 ui-f18ygs",
    children: o
  }), e[5] = o, e[6] = a) : a = e[6];
  let l;
  e[7] !== i ? (l = rX("div", {
    className: "ui-e8uvvx ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-euugli ui-1y1aw1k ui-nuq7ks ui-sag5q8 ui-f18ygs",
    children: rX(OPp, {
      ...i
    })
  }), e[7] = i, e[8] = l) : l = e[8];
  let c;
  return e[9] !== n || e[10] !== r || e[11] !== a || e[12] !== l || e[13] !== o ? (c = TCn(fR.Popup, {
    "aria-label": o,
    placement: "bottom-end",
    offset: 8,
    anchor: n,
    finalFocus: r,
    surfaceStyle: FPp.popover,
    children: [a, l]
  }), e[9] = n, e[10] = r, e[11] = a, e[12] = l, e[13] = o, e[14] = c) : c = e[14], c;
}
function F7S(t) {
  const e = oLa(20);
  let n, i;
  e[0] !== t ? ({
    title: i,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  const {
      isSaving: r,
      onCancel: s
    } = n,
    o = r === void 0 ? !1 : r,
    l = eL()?.parentElement ?? null;
  let c;
  e[3] !== o || e[4] !== s ? (c = _ => {
    !_ && !o && s();
  }, e[3] = o, e[4] = s, e[5] = c) : c = e[5];
  const u = !o,
    d = !o;
  let h;
  e[6] !== i ? (h = rX(xr.Header, {
    title: i
  }), e[6] = i, e[7] = h) : h = e[7];
  let p;
  e[8] !== n ? (p = rX(xr.Content, {
    children: rX(OPp, {
      ...n
    })
  }), e[8] = n, e[9] = p) : p = e[9];
  let f;
  e[10] !== c || e[11] !== u || e[12] !== d || e[13] !== h || e[14] !== p || e[15] !== i ? (f = TCn(xr, {
    open: !0,
    onOpenChange: c,
    width: 560,
    "aria-label": i,
    closeOnOutsidePress: u,
    closeOnEscape: d,
    children: [h, p]
  }), e[10] = c, e[11] = u, e[12] = d, e[13] = h, e[14] = p, e[15] = i, e[16] = f) : f = e[16];
  let g;
  return e[17] !== l || e[18] !== f ? (g = rX(mF, {
    root: l,
    children: f
  }), e[17] = l, e[18] = f, e[19] = g) : g = e[19], g;
}
var FPp,
  BPp = L({
    "ManageTeamMarketplaceMcpFormMenu.js"() {
      "use strict";

      E(), Za(), WGr(), sLa(), byi(), Uhe(), Sw(), X0n(), gB(), HZ(), FPp = {
        popover: {
          kzqmXN: "ui-7ta2uq",
          ks0D6T: "ui-1lm3k0r",
          kskxy: "ui-13yopfd",
          kORKVm: "ui-1odjw0f",
          kmVPX3: "ui-1717udv",
          $$css: !0
        }
      };
    }
  });
import { jsx as _wt, jsxs as QGr, Fragment as aLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as B7S } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as UPp, useRef as jPp, useEffect as U7S } from "./react-runtime/react/esm-index-production.js";