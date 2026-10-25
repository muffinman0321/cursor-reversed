var B6s,
  xbu,
  Abu,
  f0v,
  y$t = W({
    "util.js"() {
      I(), B6s = Error.captureStackTrace ? Error.captureStackTrace : (...e) => {}, xbu = kbu(() => {
        if (typeof navigator < "u" && navigator?.userAgent?.includes("Cloudflare")) return !1;
        try {
          const e = Function;
          return new e(""), !0;
        } catch {
          return !1;
        }
      }), Abu = new Set(["string", "number", "symbol"]), f0v = {
        safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
        int32: [-2147483648, 2147483647],
        uint32: [0, 4294967295],
        float32: [-34028234663852886e22, 34028234663852886e22],
        float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
      };
    }
  }),
  U6s,
  Rbu,
  wRn,
  v0v = W({
    "errors.js"() {
      I(), SRn(), y$t(), U6s = (e, t) => {
        e.name = "$ZodError", Object.defineProperty(e, "_zod", {
          value: e._zod,
          enumerable: !1
        }), Object.defineProperty(e, "issues", {
          value: t,
          enumerable: !1
        }), Object.defineProperty(e, "message", {
          get() {
            return JSON.stringify(t, h0v, 2);
          },
          enumerable: !0
        }), Object.defineProperty(e, "toString", {
          value: () => e.message,
          enumerable: !1
        });
      }, Rbu = xA("$ZodError", U6s), wRn = xA("$ZodError", U6s, {
        Parent: Error
      });
    }
  }),
  Mbu,
  Dbu,
  Pbu,
  Lbu,
  Nbu,
  $6s,
  Obu,
  H6s,
  Fbu = W({
    "parse.js"() {
      I(), SRn(), v0v(), y$t(), Mbu = e => (t, n, i, r) => {
        const s = i ? Object.assign(i, {
            async: !1
          }) : {
            async: !1
          },
          o = t._zod.run({
            value: n,
            issues: []
          }, s);
        if (o instanceof Promise) throw new yRn();
        if (o.issues.length) {
          const a = new (r?.Err ?? e)(o.issues.map(c => FJe(c, s, OJe())));
          throw B6s(a, r?.callee), a;
        }
        return o.value;
      }, Dbu = Mbu(wRn), Pbu = e => async (t, n, i, r) => {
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
          const a = new (r?.Err ?? e)(o.issues.map(c => FJe(c, s, OJe())));
          throw B6s(a, r?.callee), a;
        }
        return o.value;
      }, Lbu = Pbu(wRn), Nbu = e => (t, n, i) => {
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
        if (s instanceof Promise) throw new yRn();
        return s.issues.length ? {
          success: !1,
          error: new (e ?? Rbu)(s.issues.map(o => FJe(o, r, OJe())))
        } : {
          success: !0,
          data: s.value
        };
      }, $6s = Nbu(wRn), Obu = e => async (t, n, i) => {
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
          error: new e(s.issues.map(o => FJe(o, r, OJe())))
        } : {
          success: !0,
          data: s.value
        };
      }, H6s = Obu(wRn);
    }
  }),
  Bbu,
  _0v,
  Ubu,
  $bu,
  b0v = W({
    "regexes.js"() {
      I(), Bbu = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", _0v = new RegExp(`^${Bbu}$`), Ubu = e => {
        const t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
        return new RegExp(`^${t}$`);
      }, $bu = /^-?\d+(?:\.\d+)?/i;
    }
  }),
  CRn,
  Hbu,
  Wbu,
  Gbu,
  jbu,
  Vbu,
  y0v = W({
    "checks.js"() {
      I(), SRn(), y$t(), CRn = xA("$ZodCheck", (e, t) => {
        var n;
        e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
      }), Hbu = {
        number: "number",
        bigint: "bigint",
        object: "date"
      }, Wbu = xA("$ZodCheckGreaterThan", (e, t) => {
        CRn.init(e, t);
        const n = Hbu[typeof t.value];
        e._zod.onattach.push(i => {
          const r = i._zod.bag,
            s = (t.inclusive ? r.minimum : r.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          t.value > s && (t.inclusive ? r.minimum = t.value : r.exclusiveMinimum = t.value);
        }), e._zod.check = i => {
          (t.inclusive ? i.value >= t.value : i.value > t.value) || i.issues.push({
            origin: n,
            code: "too_small",
            minimum: t.value,
            input: i.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }), Gbu = xA("$ZodCheckMaxLength", (e, t) => {
        var n;
        CRn.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !wbu(r) && r.length !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          t.maximum < r && (i._zod.bag.maximum = t.maximum);
        }), e._zod.check = i => {
          const r = i.value;
          if (r.length <= t.maximum) return;
          const o = Ibu(r);
          i.issues.push({
            origin: o,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
          });
        };
      }), jbu = xA("$ZodCheckMinLength", (e, t) => {
        var n;
        CRn.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !wbu(r) && r.length !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          t.minimum > r && (i._zod.bag.minimum = t.minimum);
        }), e._zod.check = i => {
          const r = i.value;
          if (r.length >= t.minimum) return;
          const o = Ibu(r);
          i.issues.push({
            origin: o,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
          });
        };
      }), Vbu = xA("$ZodCheckOverwrite", (e, t) => {
        CRn.init(e, t), e._zod.check = n => {
          n.value = t.tx(n.value);
        };
      });
    }
  }),
  qbu,
  S0v = W({
    "doc.js"() {
      I(), qbu = class {
        constructor(e = []) {
          this.content = [], this.indent = 0, this && (this.args = e);
        }
        indented(e) {
          this.indent += 1, e(this), this.indent -= 1;
        }
        write(e) {
          if (typeof e == "function") {
            e(this, {
              execution: "sync"
            }), e(this, {
              execution: "async"
            });
            return;
          }
          const n = e.split(`
`).filter(s => s),
            i = Math.min(...n.map(s => s.length - s.trimStart().length)),
            r = n.map(s => s.slice(i)).map(s => " ".repeat(this.indent * 2) + s);
          for (const s of r) this.content.push(s);
        }
        compile() {
          const e = Function,
            t = this?.args,
            i = [...(this?.content ?? [""]).map(r => `  ${r}`)];
          return new e(...t, i.join(`
`));
        }
      };
    }
  }),
  zbu,
  k0v = W({
    "versions.js"() {
      I(), zbu = {
        major: 4,
        minor: 0,
        patch: 0
      };
    }
  });
function Kbu(e, t, n) {
  e.issues.length && t.issues.push(...VSt(n, e.issues)), t.value[n] = e.value;
}
function p6i(e, t, n) {
  e.issues.length && t.issues.push(...VSt(n, e.issues)), t.value[n] = e.value;
}
function Ybu(e, t, n, i) {
  e.issues.length ? i[n] === void 0 ? n in i ? t.value[n] = void 0 : t.value[n] = e.value : t.issues.push(...VSt(n, e.issues)) : e.value === void 0 ? n in i && (t.value[n] = void 0) : t.value[n] = e.value;
}
function Xbu(e, t, n, i) {
  for (const r of e) if (r.issues.length === 0) return t.value = r.value, t;
  return t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map(r => r.issues.map(s => FJe(s, i, OJe())))
  }), t;
}
var ioe,
  Zbu,
  Qbu,
  Jbu,
  eyu,
  tyu,
  nyu,
  iyu,
  ryu,
  syu,
  oyu,
  ayu,
  w0v = W({
    "schemas.js"() {
      I(), SRn(), S0v(), Fbu(), b0v(), y$t(), k0v(), ioe = xA("$ZodType", (e, t) => {
        var n;
        e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = zbu;
        const i = [...(e._zod.def.checks ?? [])];
        e._zod.traits.has("$ZodCheck") && i.unshift(e);
        for (const r of i) for (const s of r._zod.onattach) s(e);
        if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
          e._zod.run = e._zod.parse;
        });else {
          const r = (s, o, a) => {
            let c = F6s(s),
              l;
            for (const u of o) {
              if (u._zod.def.when) {
                if (!u._zod.def.when(s)) continue;
              } else if (c) continue;
              const h = s.issues.length,
                p = u._zod.check(s);
              if (p instanceof Promise && a?.async === !1) throw new yRn();
              if (l || p instanceof Promise) l = (l ?? Promise.resolve()).then(async () => {
                await p, s.issues.length !== h && (c || (c = F6s(s, h)));
              });else {
                if (s.issues.length === h) continue;
                c || (c = F6s(s, h));
              }
            }
            return l ? l.then(() => s) : s;
          };
          e._zod.run = (s, o) => {
            const a = e._zod.parse(s, o);
            if (a instanceof Promise) {
              if (o.async === !1) throw new yRn();
              return a.then(c => r(c, i, o));
            }
            return r(a, i, o);
          };
        }
        e["~standard"] = {
          validate: r => {
            try {
              const s = $6s(e, r);
              return s.success ? {
                value: s.data
              } : {
                issues: s.error?.issues
              };
            } catch {
              return H6s(e, r).then(o => o.success ? {
                value: o.data
              } : {
                issues: o.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        };
      }), Zbu = xA("$ZodString", (e, t) => {
        ioe.init(e, t), e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? Ubu(e._zod.bag), e._zod.parse = (n, i) => {
          if (t.coerce) try {
            n.value = String(n.value);
          } catch {}
          return typeof n.value == "string" || n.issues.push({
            expected: "string",
            code: "invalid_type",
            input: n.value,
            inst: e
          }), n;
        };
      }), Qbu = xA("$ZodNumber", (e, t) => {
        ioe.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? $bu, e._zod.parse = (n, i) => {
          if (t.coerce) try {
            n.value = Number(n.value);
          } catch {}
          const r = n.value;
          if (typeof r == "number" && !Number.isNaN(r) && Number.isFinite(r)) return n;
          const s = typeof r == "number" ? Number.isNaN(r) ? "NaN" : Number.isFinite(r) ? void 0 : "Infinity" : void 0;
          return n.issues.push({
            expected: "number",
            code: "invalid_type",
            input: r,
            inst: e,
            ...(s ? {
              received: s
            } : {})
          }), n;
        };
      }), Jbu = xA("$ZodNever", (e, t) => {
        ioe.init(e, t), e._zod.parse = (n, i) => (n.issues.push({
          expected: "never",
          code: "invalid_type",
          input: n.value,
          inst: e
        }), n);
      }), eyu = xA("$ZodArray", (e, t) => {
        ioe.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          if (!Array.isArray(r)) return n.issues.push({
            expected: "array",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
          n.value = Array(r.length);
          const s = [];
          for (let o = 0; o < r.length; o++) {
            const a = r[o],
              c = t.element._zod.run({
                value: a,
                issues: []
              }, i);
            c instanceof Promise ? s.push(c.then(l => Kbu(l, n, o))) : Kbu(c, n, o);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), tyu = xA("$ZodObject", (e, t) => {
        ioe.init(e, t);
        const n = kbu(() => {
          const h = Object.keys(t.shape);
          for (const g of h) if (!(t.shape[g] instanceof ioe)) throw new Error(`Invalid element at key "${g}": expected a Zod schema`);
          const p = g0v(t.shape);
          return {
            shape: t.shape,
            keys: h,
            keySet: new Set(h),
            numKeys: h.length,
            optionalKeys: new Set(p)
          };
        });
        BPe(e._zod, "propValues", () => {
          const h = t.shape,
            p = {};
          for (const g in h) {
            const f = h[g]._zod;
            if (f.values) {
              p[g] ?? (p[g] = new Set());
              for (const v of f.values) p[g].add(v);
            }
          }
          return p;
        });
        const i = h => {
          const p = new qbu(["shape", "payload", "ctx"]),
            g = n.value,
            f = w => {
              const E = kRn(w);
              return `shape[${E}]._zod.run({ value: input[${E}], issues: [] }, ctx)`;
            };
          p.write("const input = payload.value;");
          const v = Object.create(null);
          let b = 0;
          for (const w of g.keys) v[w] = `key_${b++}`;
          p.write("const newResult = {}");
          for (const w of g.keys) if (g.optionalKeys.has(w)) {
            const E = v[w];
            p.write(`const ${E} = ${f(w)};`);
            const x = kRn(w);
            p.write(`
        if (${E}.issues.length) {
          if (input[${x}] === undefined) {
            if (${x} in input) {
              newResult[${x}] = undefined;
            }
          } else {
            payload.issues = payload.issues.concat(
              ${E}.issues.map((iss) => ({
                ...iss,
                path: iss.path ? [${x}, ...iss.path] : [${x}],
              }))
            );
          }
        } else if (${E}.value === undefined) {
          if (${x} in input) newResult[${x}] = undefined;
        } else {
          newResult[${x}] = ${E}.value;
        }
        `);
          } else {
            const E = v[w];
            p.write(`const ${E} = ${f(w)};`), p.write(`
          if (${E}.issues.length) payload.issues = payload.issues.concat(${E}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${kRn(w)}, ...iss.path] : [${kRn(w)}]
          })));`), p.write(`newResult[${kRn(w)}] = ${E}.value`);
          }
          p.write("payload.value = newResult;"), p.write("return payload;");
          const y = p.compile();
          return (w, E) => y(h, w, E);
        };
        let r;
        const s = O6s,
          o = !d6i.jitless,
          c = o && xbu.value,
          l = t.catchall;
        let u;
        e._zod.parse = (h, p) => {
          u ?? (u = n.value);
          const g = h.value;
          if (!s(g)) return h.issues.push({
            expected: "object",
            code: "invalid_type",
            input: g,
            inst: e
          }), h;
          const f = [];
          if (o && c && p?.async === !1 && p.jitless !== !0) r || (r = i(t.shape)), h = r(h, p);else {
            h.value = {};
            const E = u.shape;
            for (const x of u.keys) {
              const A = E[x],
                M = A._zod.run({
                  value: g[x],
                  issues: []
                }, p),
                D = A._zod.optin === "optional" && A._zod.optout === "optional";
              M instanceof Promise ? f.push(M.then(L => D ? Ybu(L, h, x, g) : p6i(L, h, x))) : D ? Ybu(M, h, x, g) : p6i(M, h, x);
            }
          }
          if (!l) return f.length ? Promise.all(f).then(() => h) : h;
          const v = [],
            b = u.keySet,
            y = l._zod,
            w = y.def.type;
          for (const E of Object.keys(g)) {
            if (b.has(E)) continue;
            if (w === "never") {
              v.push(E);
              continue;
            }
            const x = y.run({
              value: g[E],
              issues: []
            }, p);
            x instanceof Promise ? f.push(x.then(A => p6i(A, h, E))) : p6i(x, h, E);
          }
          return v.length && h.issues.push({
            code: "unrecognized_keys",
            keys: v,
            input: g,
            inst: e
          }), f.length ? Promise.all(f).then(() => h) : h;
        };
      }), nyu = xA("$ZodUnion", (e, t) => {
        ioe.init(e, t), BPe(e._zod, "optin", () => t.options.some(n => n._zod.optin === "optional") ? "optional" : void 0), BPe(e._zod, "optout", () => t.options.some(n => n._zod.optout === "optional") ? "optional" : void 0), BPe(e._zod, "values", () => {
          if (t.options.every(n => n._zod.values)) return new Set(t.options.flatMap(n => Array.from(n._zod.values)));
        }), BPe(e._zod, "pattern", () => {
          if (t.options.every(n => n._zod.pattern)) {
            const n = t.options.map(i => i._zod.pattern);
            return new RegExp(`^(${n.map(i => Cbu(i.source)).join("|")})$`);
          }
        }), e._zod.parse = (n, i) => {
          let r = !1;
          const s = [];
          for (const o of t.options) {
            const a = o._zod.run({
              value: n.value,
              issues: []
            }, i);
            if (a instanceof Promise) s.push(a), r = !0;else {
              if (a.issues.length === 0) return a;
              s.push(a);
            }
          }
          return r ? Promise.all(s).then(o => Xbu(o, n, e, i)) : Xbu(s, n, e, i);
        };
      }), iyu = xA("$ZodRecord", (e, t) => {
        ioe.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          if (!p0v(r)) return n.issues.push({
            expected: "record",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
          const s = [];
          if (t.keyType._zod.values) {
            const o = t.keyType._zod.values;
            n.value = {};
            for (const c of o) if (typeof c == "string" || typeof c == "number" || typeof c == "symbol") {
              const l = t.valueType._zod.run({
                value: r[c],
                issues: []
              }, i);
              l instanceof Promise ? s.push(l.then(u => {
                u.issues.length && n.issues.push(...VSt(c, u.issues)), n.value[c] = u.value;
              })) : (l.issues.length && n.issues.push(...VSt(c, l.issues)), n.value[c] = l.value);
            }
            let a;
            for (const c in r) o.has(c) || (a = a ?? [], a.push(c));
            a && a.length > 0 && n.issues.push({
              code: "unrecognized_keys",
              input: r,
              inst: e,
              keys: a
            });
          } else {
            n.value = {};
            for (const o of Reflect.ownKeys(r)) {
              if (o === "__proto__") continue;
              const a = t.keyType._zod.run({
                value: o,
                issues: []
              }, i);
              if (a instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              if (a.issues.length) {
                n.issues.push({
                  origin: "record",
                  code: "invalid_key",
                  issues: a.issues.map(l => FJe(l, i, OJe())),
                  input: o,
                  path: [o],
                  inst: e
                }), n.value[a.value] = a.value;
                continue;
              }
              const c = t.valueType._zod.run({
                value: r[o],
                issues: []
              }, i);
              c instanceof Promise ? s.push(c.then(l => {
                l.issues.length && n.issues.push(...VSt(o, l.issues)), n.value[a.value] = l.value;
              })) : (c.issues.length && n.issues.push(...VSt(o, c.issues)), n.value[a.value] = c.value);
            }
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), ryu = xA("$ZodEnum", (e, t) => {
        ioe.init(e, t);
        const n = d0v(t.entries);
        e._zod.values = new Set(n), e._zod.pattern = new RegExp(`^(${n.filter(i => Abu.has(typeof i)).map(i => typeof i == "string" ? Ebu(i) : i.toString()).join("|")})$`), e._zod.parse = (i, r) => {
          const s = i.value;
          return e._zod.values.has(s) || i.issues.push({
            code: "invalid_value",
            values: n,
            input: s,
            inst: e
          }), i;
        };
      }), syu = xA("$ZodLiteral", (e, t) => {
        ioe.init(e, t), e._zod.values = new Set(t.values), e._zod.pattern = new RegExp(`^(${t.values.map(n => typeof n == "string" ? Ebu(n) : n ? n.toString() : String(n)).join("|")})$`), e._zod.parse = (n, i) => {
          const r = n.value;
          return e._zod.values.has(r) || n.issues.push({
            code: "invalid_value",
            values: t.values,
            input: r,
            inst: e
          }), n;
        };
      }), oyu = xA("$ZodOptional", (e, t) => {
        ioe.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", BPe(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0), BPe(e._zod, "pattern", () => {
          const n = t.innerType._zod.pattern;
          return n ? new RegExp(`^(${Cbu(n.source)})?$`) : void 0;
        }), e._zod.parse = (n, i) => t.innerType._zod.optin === "optional" ? t.innerType._zod.run(n, i) : n.value === void 0 ? n : t.innerType._zod.run(n, i);
      }), ayu = xA("$ZodCatch", (e, t) => {
        ioe.init(e, t), e._zod.optin = "optional", BPe(e._zod, "optout", () => t.innerType._zod.optout), BPe(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, i) => {
          const r = t.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.value, s.issues.length && (n.value = t.catchValue({
            ...n,
            error: {
              issues: s.issues.map(o => FJe(o, i, OJe()))
            },
            input: n.value
          }), n.issues = []), n)) : (n.value = r.value, r.issues.length && (n.value = t.catchValue({
            ...n,
            error: {
              issues: r.issues.map(s => FJe(s, i, OJe()))
            },
            input: n.value
          }), n.issues = []), n);
        };
      });
    }
  });
function C0v(e, t) {
  return new e({
    type: "string",
    ...Yde(t)
  });
}
function T0v(e, t) {
  return new e({
    type: "number",
    checks: [],
    ...Yde(t)
  });
}
function E0v(e, t) {
  return new e({
    type: "never",
    ...Yde(t)
  });
}
function I0v(e, t) {
  return new Wbu({
    check: "greater_than",
    ...Yde(t),
    value: e,
    inclusive: !1
  });
}
function x0v(e) {
  return I0v(0, e);
}
function A0v(e, t) {
  return new Gbu({
    check: "max_length",
    ...Yde(t),
    maximum: e
  });
}
function R0v(e, t) {
  return new jbu({
    check: "min_length",
    ...Yde(t),
    minimum: e
  });
}
function M0v(e) {
  return new Vbu({
    check: "overwrite",
    tx: e
  });
}
function D0v() {
  return M0v(e => e.trim());
}
var cyu = W({
  "api.js"() {
    I(), y0v(), y$t();
  }
});
function qX(e) {
  return C0v(uyu, e);
}
function P0v(e) {
  return T0v(dyu, e);
}
function L0v(e) {
  return E0v(hyu, e);
}
function m6i(e, t) {
  return new pyu({
    type: "array",
    element: e,
    ...Yde(t)
  });
}
function g6i(e, t) {
  const n = {
    type: "object",
    get shape() {
      return Tbu(this, "shape", {
        ...e
      }), this.shape;
    },
    ...Yde(t)
  };
  return new G6s(n);
}
function N0v(e, t) {
  return new G6s({
    type: "object",
    get shape() {
      return Tbu(this, "shape", {
        ...e
      }), this.shape;
    },
    catchall: L0v(),
    ...Yde(t)
  });
}
function O0v(e, t) {
  return new myu({
    type: "union",
    options: e,
    ...Yde(t)
  });
}
function W6s(e, t, n) {
  return new gyu({
    type: "record",
    keyType: e,
    valueType: t,
    ...Yde(n)
  });
}
function lyu(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map(i => [i, i])) : e;
  return new fyu({
    type: "enum",
    entries: n,
    ...Yde(t)
  });
}
function F0v(e, t) {
  return new vyu({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...Yde(t)
  });
}
function rte(e) {
  return new _yu({
    type: "optional",
    innerType: e
  });
}
function B0v(e, t) {
  return new byu({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t
  });
}
var K_e,
  uyu,
  dyu,
  hyu,
  pyu,
  G6s,
  myu,
  gyu,
  fyu,
  vyu,
  _yu,
  byu,
  U0v = W({
    "schemas.js"() {
      I(), SRn(), w0v(), Fbu(), y$t(), cyu(), K_e = xA("ZodMiniType", (e, t) => {
        if (!e._zod) throw new Error("Uninitialized schema in ZodMiniType.");
        ioe.init(e, t), e.def = t, e.parse = (n, i) => Dbu(e, n, i, {
          callee: e.parse
        }), e.safeParse = (n, i) => $6s(e, n, i), e.parseAsync = async (n, i) => Lbu(e, n, i, {
          callee: e.parseAsync
        }), e.safeParseAsync = async (n, i) => H6s(e, n, i), e.check = (...n) => e.clone({
          ...t,
          checks: [...(t.checks ?? []), ...n.map(i => typeof i == "function" ? {
            _zod: {
              check: i,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : i)]
        }), e.clone = (n, i) => m0v(e, n, i), e.brand = () => e, e.register = (n, i) => (n.add(e, i), e);
      }), uyu = xA("ZodMiniString", (e, t) => {
        Zbu.init(e, t), K_e.init(e, t);
      }), dyu = xA("ZodMiniNumber", (e, t) => {
        Qbu.init(e, t), K_e.init(e, t);
      }), hyu = xA("ZodMiniNever", (e, t) => {
        Jbu.init(e, t), K_e.init(e, t);
      }), pyu = xA("ZodMiniArray", (e, t) => {
        eyu.init(e, t), K_e.init(e, t);
      }), G6s = xA("ZodMiniObject", (e, t) => {
        tyu.init(e, t), K_e.init(e, t), BPe(e, "shape", () => t.shape);
      }), myu = xA("ZodMiniUnion", (e, t) => {
        nyu.init(e, t), K_e.init(e, t);
      }), gyu = xA("ZodMiniRecord", (e, t) => {
        iyu.init(e, t), K_e.init(e, t);
      }), fyu = xA("ZodMiniEnum", (e, t) => {
        ryu.init(e, t), K_e.init(e, t);
      }), vyu = xA("ZodMiniLiteral", (e, t) => {
        syu.init(e, t), K_e.init(e, t);
      }), _yu = xA("ZodMiniOptional", (e, t) => {
        oyu.init(e, t), K_e.init(e, t);
      }), byu = xA("ZodMiniCatch", (e, t) => {
        ayu.init(e, t), K_e.init(e, t);
      });
    }
  });
function $0v(e) {
  const t = j6s.safeParse(e);
  return t.success ? t.data : void 0;
}
function H0v(e) {
  if (e === void 0) return;
  const t = e.CLIENT_ID.trim(),
    n = e.CLIENT_SECRET?.trim() ?? "";
  if (t === "" && n === "") return;
  const i = {
    ...e,
    CLIENT_ID: t,
    CLIENT_SECRET: n
  };
  return n === "" && delete i.CLIENT_SECRET, i;
}
function W0v(e) {
  return Object.fromEntries(Object.entries(e).map(([t, n]) => [t.trim(), n.trim()]).filter(([t, n]) => t !== "" && n !== ""));
}
function G0v(e) {
  const t = e?.caBundle.trim();
  return t ? {
    caBundle: t
  } : void 0;
}
function yyu(e) {
  if ("command" in e) {
    const s = (e.args ?? []).map(c => c.trim()).filter(c => c !== ""),
      o = xyu(e.env ?? {}),
      a = {
        ...e,
        command: e.command.trim(),
        args: s,
        env: o
      };
    return s.length === 0 && delete a.args, Object.keys(o).length === 0 && delete a.env, a;
  }
  const t = W0v(e.headers ?? {}),
    n = H0v(e.auth),
    i = G0v(e.tls),
    r = {
      ...e,
      url: e.url.trim(),
      headers: t,
      auth: n,
      tls: i
    };
  return Object.keys(t).length === 0 && delete r.headers, n === void 0 && delete r.auth, i === void 0 && delete r.tls, r;
}
function j0v(e) {
  const t = Eyu(e);
  if (!TRn(t)) throw new qSt("not_an_object", "Expected a JSON object.");
  const n = Object.keys(t),
    i = n.length === 1 && n[0] === "mcpServers" && TRn(t.mcpServers) ? t.mcpServers : t,
    [r, ...s] = Object.entries(i);
  if (r === void 0) throw new qSt("no_server", "No server defined.");
  if (s.length > 0) throw new qSt("many_servers", "Only one server can be defined.");
  const [o, a] = r;
  return {
    name: o.trim(),
    config: yyu(Iyu(o, Ayu(a)))
  };
}
var Syu,
  kyu,
  wyu,
  Cyu,
  Tyu,
  j6s,
  V0v,
  qSt,
  TRn,
  Eyu,
  Iyu,
  xyu,
  Ayu,
  q0v = W({
    "index.js"() {
      "use strict";

      I(), U0v(), cyu(), Syu = 128 * 1024, kyu = g6i({
        CLIENT_ID: qX(),
        CLIENT_SECRET: rte(qX()),
        scopes: rte(m6i(qX()))
      }), wyu = N0v({
        caBundle: qX().check(D0v(), R0v(1), A0v(Syu))
      }), Cyu = g6i({
        type: rte(F0v("stdio")),
        command: qX(),
        args: rte(m6i(qX())),
        env: rte(W6s(qX(), qX())),
        envFile: rte(qX()),
        cwd: rte(qX()),
        enabledTools: rte(m6i(qX())),
        startupTimeoutSec: B0v(rte(P0v().check(x0v())), void 0)
      }), Tyu = g6i({
        type: rte(lyu(["http", "sse"])),
        url: qX(),
        headers: rte(W6s(qX(), qX())),
        auth: rte(kyu),
        tls: rte(wyu),
        placement: rte(lyu(["server", "client"])),
        enabledTools: rte(m6i(qX()))
      }), j6s = O0v([Cyu, Tyu]), V0v = g6i({
        mcpServers: W6s(qX(), j6s)
      }), qSt = class extends Error {
        constructor(e, t) {
          super(t), this.name = "McpConfigError", this.problem = e;
        }
      }, TRn = e => typeof e == "object" && e !== null && !Array.isArray(e), Eyu = e => {
        try {
          return JSON.parse(e);
        } catch {
          throw new qSt("invalid_json", "Config is not valid JSON.");
        }
      }, Iyu = (e, t) => {
        const n = $0v(t);
        if (n === void 0) throw TRn(t) && t.command === void 0 && t.url === void 0 ? new qSt("no_transport", `Server "${e}" must have either a command or url.`) : new qSt("invalid_server", `Invalid configuration for server "${e}".`);
        return n;
      }, xyu = e => Object.fromEntries(Object.entries(e).map(([t, n]) => [t.trim(), n]).filter(([t]) => t !== "")), Ayu = e => {
        if (!TRn(e) || typeof e.command != "string" || e.command.trim() !== "" || typeof e.url != "string" || e.url.trim() === "") return e;
        const t = {
          ...e
        };
        return delete t.command, t.type === "stdio" && delete t.type, t;
      };
    }
  });
function CUe(e) {
  return yyu(e.type === "STDIO" ? {
    command: e.command,
    args: e.args,
    env: e.env
  } : {
    url: e.url,
    headers: e.headers,
    ...(e.auth === void 0 ? {} : {
      auth: e.auth
    })
  });
}
function Ryu(e) {
  return JSON.stringify({
    [e.name]: CUe(e)
  }, null, 2);
}
function V6s(e) {
  const {
    name: t,
    config: n
  } = j0v(e);
  return "command" in n ? {
    name: t,
    type: "STDIO",
    command: n.command,
    args: n.args ?? [],
    env: n.env ?? {}
  } : {
    name: t,
    type: "HTTP",
    url: n.url,
    headers: n.headers ?? {},
    auth: n.auth
  };
}
function q6s(e, t, n, i = Myu) {
  const r = i(e);
  return r === "" || n !== void 0 && i(n) === r ? !1 : t.some(s => i(s) === r);
}
function z0v(e, t) {
  return e === t ? !0 : e === null || t === null || e.name !== t.name || e.type !== t.type ? !1 : e.type === "STDIO" && t.type === "STDIO" ? e.command === t.command && z6s(e.args, t.args) && K6s(e.env, t.env) : e.type === "HTTP" && t.type === "HTTP" ? e.url === t.url && K6s(e.headers, t.headers) && Pyu(e.auth, t.auth) : !1;
}
var Myu,
  z6s,
  Dyu,
  K6s,
  Pyu,
  Y6s = W({
    "parse.js"() {
      "use strict";

      I(), q0v(), Myu = e => e.trim().toLowerCase(), z6s = (e, t) => {
        if (e.length !== t.length) return !1;
        for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
        return !0;
      }, Dyu = (e, t) => e === void 0 || t === void 0 ? e === t : z6s(e, t), K6s = (e, t) => {
        const n = Object.keys(e),
          i = Object.keys(t);
        if (n.length !== i.length) return !1;
        for (const r of n) if (!Object.hasOwn(t, r) || e[r] !== t[r]) return !1;
        return !0;
      }, Pyu = (e, t) => e === t ? !0 : e === void 0 || t === void 0 ? !1 : e.CLIENT_ID === t.CLIENT_ID && e.CLIENT_SECRET === t.CLIENT_SECRET && Dyu(e.scopes, t.scopes);
    }
  });
function Lyu(e) {
  return e.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function X6s(e) {
  return JSON.stringify({
    mcpServers: {
      [e.name]: CUe(e)
    }
  });
}
function K0v(e, t, n) {
  const i = Lyu(e.name);
  return {
    marketplaceId: t,
    teamId: n,
    name: i,
    displayName: e.name,
    description: "",
    mcpConfigJson: X6s(e)
  };
}
var Z6s = W({
  "mcpInputToPluginConfig.js"() {
    "use strict";

    I(), Y6s();
  }
});
import { jsx as j$, jsxs as S$t, Fragment as Nyu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Q6s } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Y0v, useRef as X0v } from "./react-runtime/react/esm-index-production.js";