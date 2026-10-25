const Ju = ra("$ZodObject", (e, t) => {
        Nl.init(e, t);
        const r = Object.getOwnPropertyDescriptor(t, "shape");
        if (!r?.get) {
          const e = t.shape;
          Object.defineProperty(t, "shape", {
            get: () => {
              const r = {
                ...e
              };
              return Object.defineProperty(t, "shape", {
                value: r
              }), r;
            }
          });
        }
        const n = ua(() => Pu(t));
        ha(e._zod, "propValues", () => {
          const e = t.shape,
            r = {};
          for (const t in e) {
            const n = e[t]._zod;
            if (n.values) {
              r[t] ?? (r[t] = new Set());
              for (const e of n.values) r[t].add(e);
            }
          }
          return r;
        });
        const s = va,
          o = t.catchall;
        let i;
        e._zod.parse = (t, r) => {
          i ?? (i = n.value);
          const a = t.value;
          if (!s(a)) return t.issues.push({
            expected: "object",
            code: "invalid_type",
            input: a,
            inst: e
          }), t;
          t.value = {};
          const c = [],
            l = i.shape;
          for (const e of i.keys) {
            const n = l[e],
              s = "optional" === n._zod.optout,
              o = n._zod.run({
                value: a[e],
                issues: []
              }, r);
            o instanceof Promise ? c.push(o.then(r => Tu(r, t, e, a, s))) : Tu(o, t, e, a, s);
          }
          return o ? Au(c, a, t, r, n.value, e) : c.length ? Promise.all(c).then(() => t) : t;
        };
      }),
      Ru = ra("$ZodObjectJIT", (e, t) => {
        Ju.init(e, t);
        const r = e._zod.parse,
          n = ua(() => Pu(t));
        let s;
        const o = va,
          i = !oa.jitless,
          a = i && _a.value,
          c = t.catchall;
        let l;
        e._zod.parse = (u, d) => {
          l ?? (l = n.value);
          const p = u.value;
          return o(p) ? i && a && !1 === d?.async && !0 !== d.jitless ? (s || (s = (e => {
            const t = new Ol(["shape", "payload", "ctx"]),
              r = n.value,
              s = e => {
                const t = ya(e);
                return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
              };
            t.write("const input = payload.value;");
            const o = Object.create(null);
            let i = 0;
            for (const e of r.keys) o[e] = "key_" + i++;
            t.write("const newResult = {};");
            for (const n of r.keys) {
              const r = o[n],
                i = ya(n),
                a = e[n],
                c = "optional" === a?._zod?.optout;
              t.write(`const ${r} = ${s(n)};`), c ? t.write(`\n        if (${r}.issues.length) {\n          if (${i} in input) {\n            payload.issues = payload.issues.concat(${r}.issues.map(iss => ({\n              ...iss,\n              path: iss.path ? [${i}, ...iss.path] : [${i}]\n            })));\n          }\n        }\n        \n        if (${r}.value === undefined) {\n          if (${i} in input) {\n            newResult[${i}] = undefined;\n          }\n        } else {\n          newResult[${i}] = ${r}.value;\n        }\n        \n      `) : t.write(`\n        if (${r}.issues.length) {\n          payload.issues = payload.issues.concat(${r}.issues.map(iss => ({\n            ...iss,\n            path: iss.path ? [${i}, ...iss.path] : [${i}]\n          })));\n        }\n        \n        if (${r}.value === undefined) {\n          if (${i} in input) {\n            newResult[${i}] = undefined;\n          }\n        } else {\n          newResult[${i}] = ${r}.value;\n        }\n        \n      `);
            }
            t.write("payload.value = newResult;"), t.write("return payload;");
            const a = t.compile();
            return (t, r) => a(e, t, r);
          })(t.shape)), u = s(u, d), c ? Au([], p, u, d, l, e) : u) : r(u, d) : (u.issues.push({
            expected: "object",
            code: "invalid_type",
            input: p,
            inst: e
          }), u);
        };
      });
    function Bu(e, t, r, n) {
      for (const r of e) if (0 === r.issues.length) return t.value = r.value, t;
      const s = e.filter(e => !Ja(e));
      return 1 === s.length ? (t.value = s[0].value, s[0]) : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: r,
        errors: e.map(e => e.issues.map(e => Ma(e, n, ia())))
      }), t);
    }
    const Mu = ra("$ZodUnion", (e, t) => {
      Nl.init(e, t), ha(e._zod, "optin", () => t.options.some(e => "optional" === e._zod.optin) ? "optional" : void 0), ha(e._zod, "optout", () => t.options.some(e => "optional" === e._zod.optout) ? "optional" : void 0), ha(e._zod, "values", () => {
        if (t.options.every(e => e._zod.values)) return new Set(t.options.flatMap(e => Array.from(e._zod.values)));
      }), ha(e._zod, "pattern", () => {
        if (t.options.every(e => e._zod.pattern)) {
          const e = t.options.map(e => e._zod.pattern);
          return new RegExp(`^(${e.map(e => pa(e.source)).join("|")})$`);
        }
      });
      const r = 1 === t.options.length,
        n = t.options[0]._zod.run;
      e._zod.parse = (s, o) => {
        if (r) return n(s, o);
        let i = !1;
        const a = [];
        for (const e of t.options) {
          const t = e._zod.run({
            value: s.value,
            issues: []
          }, o);
          if (t instanceof Promise) a.push(t), i = !0;else {
            if (0 === t.issues.length) return t;
            a.push(t);
          }
        }
        return i ? Promise.all(a).then(t => Bu(t, s, e, o)) : Bu(a, s, e, o);
      };
    });
    function qu(e, t, r, n) {
      const s = e.filter(e => 0 === e.issues.length);
      return 1 === s.length ? (t.value = s[0].value, t) : (0 === s.length ? t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: r,
        errors: e.map(e => e.issues.map(e => Ma(e, n, ia())))
      }) : t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: r,
        errors: [],
        inclusive: !1
      }), t);
    }
    const Ou = ra("$ZodXor", (e, t) => {
        Mu.init(e, t), t.inclusive = !1;
        const r = 1 === t.options.length,
          n = t.options[0]._zod.run;
        e._zod.parse = (s, o) => {
          if (r) return n(s, o);
          let i = !1;
          const a = [];
          for (const e of t.options) {
            const t = e._zod.run({
              value: s.value,
              issues: []
            }, o);
            t instanceof Promise ? (a.push(t), i = !0) : a.push(t);
          }
          return i ? Promise.all(a).then(t => qu(t, s, e, o)) : qu(a, s, e, o);
        };
      }),
      Du = ra("$ZodDiscriminatedUnion", (e, t) => {
        t.inclusive = !1, Mu.init(e, t);
        const r = e._zod.parse;
        ha(e._zod, "propValues", () => {
          const e = {};
          for (const r of t.options) {
            const n = r._zod.propValues;
            if (!n || 0 === Object.keys(n).length) throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
            for (const [t, r] of Object.entries(n)) {
              e[t] || (e[t] = new Set());
              for (const n of r) e[t].add(n);
            }
          }
          return e;
        });
        const n = ua(() => {
          const e = t.options,
            r = new Map();
          for (const n of e) {
            const e = n._zod.propValues?.[t.discriminator];
            if (!e || 0 === e.size) throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
            for (const t of e) {
              if (r.has(t)) throw new Error(`Duplicate discriminator value "${String(t)}"`);
              r.set(t, n);
            }
          }
          return r;
        });
        e._zod.parse = (s, o) => {
          const i = s.value;
          if (!va(i)) return s.issues.push({
            code: "invalid_type",
            expected: "object",
            input: i,
            inst: e
          }), s;
          const a = n.value.get(i?.[t.discriminator]);
          return a ? a._zod.run(s, o) : t.unionFallback ? r(s, o) : (s.issues.push({
            code: "invalid_union",
            errors: [],
            note: "No matching discriminator",
            discriminator: t.discriminator,
            input: i,
            path: [t.discriminator],
            inst: e
          }), s);
        };
      }),
      Nu = ra("$ZodIntersection", (e, t) => {
        Nl.init(e, t), e._zod.parse = (e, r) => {
          const n = e.value,
            s = t.left._zod.run({
              value: n,
              issues: []
            }, r),
            o = t.right._zod.run({
              value: n,
              issues: []
            }, r);
          return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([t, r]) => Fu(e, t, r)) : Fu(e, s, o);
        };
      });
    function Uu(e, t) {
      if (e === t) return {
        valid: !0,
        data: e
      };
      if (e instanceof Date && t instanceof Date && +e == +t) return {
        valid: !0,
        data: e
      };
      if (ba(e) && ba(t)) {
        const r = Object.keys(t),
          n = Object.keys(e).filter(e => -1 !== r.indexOf(e)),
          s = {
            ...e,
            ...t
          };
        for (const r of n) {
          const n = Uu(e[r], t[r]);
          if (!n.valid) return {
            valid: !1,
            mergeErrorPath: [r, ...n.mergeErrorPath]
          };
          s[r] = n.data;
        }
        return {
          valid: !0,
          data: s
        };
      }
      if (Array.isArray(e) && Array.isArray(t)) {
        if (e.length !== t.length) return {
          valid: !1,
          mergeErrorPath: []
        };
        const r = [];
        for (let n = 0; n < e.length; n++) {
          const s = Uu(e[n], t[n]);
          if (!s.valid) return {
            valid: !1,
            mergeErrorPath: [n, ...s.mergeErrorPath]
          };
          r.push(s.data);
        }
        return {
          valid: !0,
          data: r
        };
      }
      return {
        valid: !1,
        mergeErrorPath: []
      };
    }
    function Fu(e, t, r) {
      const n = new Map();
      let s;
      for (const r of t.issues) if ("unrecognized_keys" === r.code) {
        s ?? (s = r);
        for (const e of r.keys) n.has(e) || n.set(e, {}), n.get(e).l = !0;
      } else e.issues.push(r);
      for (const t of r.issues) if ("unrecognized_keys" === t.code) for (const e of t.keys) n.has(e) || n.set(e, {}), n.get(e).r = !0;else e.issues.push(t);
      const o = [...n].filter(([, e]) => e.l && e.r).map(([e]) => e);
      if (o.length && s && e.issues.push({
        ...s,
        keys: o
      }), Ja(e)) return e;
      const i = Uu(t.value, r.value);
      if (!i.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
      return e.value = i.data, e;
    }
    const $u = ra("$ZodTuple", (e, t) => {
      Nl.init(e, t);
      const r = t.items;
      e._zod.parse = (n, s) => {
        const o = n.value;
        if (!Array.isArray(o)) return n.issues.push({
          input: o,
          inst: e,
          expected: "tuple",
          code: "invalid_type"
        }), n;
        n.value = [];
        const i = [],
          a = [...r].reverse().findIndex(e => "optional" !== e._zod.optin),
          c = -1 === a ? 0 : r.length - a;
        if (!t.rest) {
          const t = o.length > r.length,
            s = o.length < c - 1;
          if (t || s) return n.issues.push({
            ...(t ? {
              code: "too_big",
              maximum: r.length,
              inclusive: !0
            } : {
              code: "too_small",
              minimum: r.length
            }),
            input: o,
            inst: e,
            origin: "array"
          }), n;
        }
        let l = -1;
        for (const e of r) {
          if (l++, l >= o.length && l >= c) continue;
          const t = e._zod.run({
            value: o[l],
            issues: []
          }, s);
          t instanceof Promise ? i.push(t.then(e => Lu(e, n, l))) : Lu(t, n, l);
        }
        if (t.rest) {
          const e = o.slice(r.length);
          for (const r of e) {
            l++;
            const e = t.rest._zod.run({
              value: r,
              issues: []
            }, s);
            e instanceof Promise ? i.push(e.then(e => Lu(e, n, l))) : Lu(e, n, l);
          }
        }
        return i.length ? Promise.all(i).then(() => n) : n;
      };
    });
    function Lu(e, t, r) {
      e.issues.length && t.issues.push(...Ra(r, e.issues)), t.value[r] = e.value;
    }
    const ju = ra("$ZodRecord", (e, t) => {
        Nl.init(e, t), e._zod.parse = (r, n) => {
          const s = r.value;
          if (!ba(s)) return r.issues.push({
            expected: "record",
            code: "invalid_type",
            input: s,
            inst: e
          }), r;
          const o = [],
            i = t.keyType._zod.values;
          if (i) {
            r.value = {};
            const a = new Set();
            for (const e of i) if ("string" == typeof e || "number" == typeof e || "symbol" == typeof e) {
              a.add("number" == typeof e ? e.toString() : e);
              const i = t.valueType._zod.run({
                value: s[e],
                issues: []
              }, n);
              i instanceof Promise ? o.push(i.then(t => {
                t.issues.length && r.issues.push(...Ra(e, t.issues)), r.value[e] = t.value;
              })) : (i.issues.length && r.issues.push(...Ra(e, i.issues)), r.value[e] = i.value);
            }
            let c;
            for (const e in s) a.has(e) || (c = c ?? [], c.push(e));
            c && c.length > 0 && r.issues.push({
              code: "unrecognized_keys",
              input: s,
              inst: e,
              keys: c
            });
          } else {
            r.value = {};
            for (const i of Reflect.ownKeys(s)) {
              if ("__proto__" === i) continue;
              let a = t.keyType._zod.run({
                value: i,
                issues: []
              }, n);
              if (a instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              if ("string" == typeof i && Lc.test(i) && a.issues.length) {
                const e = t.keyType._zod.run({
                  value: Number(i),
                  issues: []
                }, n);
                if (e instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
                0 === e.issues.length && (a = e);
              }
              if (a.issues.length) {
                "loose" === t.mode ? r.value[i] = s[i] : r.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: a.issues.map(e => Ma(e, n, ia())),
                  input: i,
                  path: [i],
                  inst: e
                });
                continue;
              }
              const c = t.valueType._zod.run({
                value: s[i],
                issues: []
              }, n);
              c instanceof Promise ? o.push(c.then(e => {
                e.issues.length && r.issues.push(...Ra(i, e.issues)), r.value[a.value] = e.value;
              })) : (c.issues.length && r.issues.push(...Ra(i, c.issues)), r.value[a.value] = c.value);
            }
          }
          return o.length ? Promise.all(o).then(() => r) : r;
        };
      }),
      Gu = ra("$ZodMap", (e, t) => {
        Nl.init(e, t), e._zod.parse = (r, n) => {
          const s = r.value;
          if (!(s instanceof Map)) return r.issues.push({
            expected: "map",
            code: "invalid_type",
            input: s,
            inst: e
          }), r;
          const o = [];
          r.value = new Map();
          for (const [i, a] of s) {
            const c = t.keyType._zod.run({
                value: i,
                issues: []
              }, n),
              l = t.valueType._zod.run({
                value: a,
                issues: []
              }, n);
            c instanceof Promise || l instanceof Promise ? o.push(Promise.all([c, l]).then(([t, o]) => {
              zu(t, o, r, i, s, e, n);
            })) : zu(c, l, r, i, s, e, n);
          }
          return o.length ? Promise.all(o).then(() => r) : r;
        };
      });
    function zu(e, t, r, n, s, o, i) {
      e.issues.length && (ka.has(typeof n) ? r.issues.push(...Ra(n, e.issues)) : r.issues.push({
        code: "invalid_key",
        origin: "map",
        input: s,
        inst: o,
        issues: e.issues.map(e => Ma(e, i, ia()))
      })), t.issues.length && (ka.has(typeof n) ? r.issues.push(...Ra(n, t.issues)) : r.issues.push({
        origin: "map",
        code: "invalid_element",
        input: s,
        inst: o,
        key: n,
        issues: t.issues.map(e => Ma(e, i, ia()))
      })), r.value.set(e.value, t.value);
    }
    const Hu = ra("$ZodSet", (e, t) => {
      Nl.init(e, t), e._zod.parse = (r, n) => {
        const s = r.value;
        if (!(s instanceof Set)) return r.issues.push({
          input: s,
          inst: e,
          expected: "set",
          code: "invalid_type"
        }), r;
        const o = [];
        r.value = new Set();
        for (const e of s) {
          const s = t.valueType._zod.run({
            value: e,
            issues: []
          }, n);
          s instanceof Promise ? o.push(s.then(e => Wu(e, r))) : Wu(s, r);
        }
        return o.length ? Promise.all(o).then(() => r) : r;
      };
    });
    function Wu(e, t) {
      e.issues.length && t.issues.push(...e.issues), t.value.add(e.value);
    }
    const Ku = ra("$ZodEnum", (e, t) => {
        Nl.init(e, t);
        const r = aa(t.entries),
          n = new Set(r);
        e._zod.values = n, e._zod.pattern = new RegExp(`^(${r.filter(e => ka.has(typeof e)).map(e => "string" == typeof e ? xa(e) : e.toString()).join("|")})$`), e._zod.parse = (t, s) => {
          const o = t.value;
          return n.has(o) || t.issues.push({
            code: "invalid_value",
            values: r,
            input: o,
            inst: e
          }), t;
        };
      }),
      Vu = ra("$ZodLiteral", (e, t) => {
        if (Nl.init(e, t), 0 === t.values.length) throw new Error("Cannot create literal schema with no valid values");
        const r = new Set(t.values);
        e._zod.values = r, e._zod.pattern = new RegExp(`^(${t.values.map(e => "string" == typeof e ? xa(e) : e ? xa(e.toString()) : String(e)).join("|")})$`), e._zod.parse = (n, s) => {
          const o = n.value;
          return r.has(o) || n.issues.push({
            code: "invalid_value",
            values: t.values,
            input: o,
            inst: e
          }), n;
        };
      }),
      Yu = ra("$ZodFile", (e, t) => {
        Nl.init(e, t), e._zod.parse = (t, r) => {
          const n = t.value;
          return n instanceof File || t.issues.push({
            expected: "file",
            code: "invalid_type",
            input: n,
            inst: e
          }), t;
        };
      }),
      Zu = ra("$ZodTransform", (e, t) => {
        Nl.init(e, t), e._zod.parse = (r, n) => {
          if ("backward" === n.direction) throw new sa(e.constructor.name);
          const s = t.transform(r.value, r);
          if (n.async) {
            return (s instanceof Promise ? s : Promise.resolve(s)).then(e => (r.value = e, r));
          }
          if (s instanceof Promise) throw new na();
          return r.value = s, r;
        };
      });
    function Qu(e, t) {
      return e.issues.length && void 0 === t ? {
        issues: [],
        value: void 0
      } : e;
    }
    const Xu = ra("$ZodOptional", (e, t) => {
        Nl.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", ha(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0), ha(e._zod, "pattern", () => {
          const e = t.innerType._zod.pattern;
          return e ? new RegExp(`^(${pa(e.source)})?$`) : void 0;
        }), e._zod.parse = (e, r) => {
          if ("optional" === t.innerType._zod.optin) {
            const n = t.innerType._zod.run(e, r);
            return n instanceof Promise ? n.then(t => Qu(t, e.value)) : Qu(n, e.value);
          }
          return void 0 === e.value ? e : t.innerType._zod.run(e, r);
        };
      }),
      ed = ra("$ZodExactOptional", (e, t) => {
        Xu.init(e, t), ha(e._zod, "values", () => t.innerType._zod.values), ha(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (e, r) => t.innerType._zod.run(e, r);
      }),
      td = ra("$ZodNullable", (e, t) => {
        Nl.init(e, t), ha(e._zod, "optin", () => t.innerType._zod.optin), ha(e._zod, "optout", () => t.innerType._zod.optout), ha(e._zod, "pattern", () => {
          const e = t.innerType._zod.pattern;
          return e ? new RegExp(`^(${pa(e.source)}|null)$`) : void 0;
        }), ha(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, r) => null === e.value ? e : t.innerType._zod.run(e, r);
      }),
      rd = ra("$ZodDefault", (e, t) => {
        Nl.init(e, t), e._zod.optin = "optional", ha(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) return t.innerType._zod.run(e, r);
          if (void 0 === e.value) return e.value = t.defaultValue, e;
          const n = t.innerType._zod.run(e, r);
          return n instanceof Promise ? n.then(e => nd(e, t)) : nd(n, t);
        };
      });
    function nd(e, t) {
      return void 0 === e.value && (e.value = t.defaultValue), e;
    }
    const sd = ra("$ZodPrefault", (e, t) => {
        Nl.init(e, t), e._zod.optin = "optional", ha(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, r) => ("backward" === r.direction || void 0 === e.value && (e.value = t.defaultValue), t.innerType._zod.run(e, r));
      }),
      od = ra("$ZodNonOptional", (e, t) => {
        Nl.init(e, t), ha(e._zod, "values", () => {
          const e = t.innerType._zod.values;
          return e ? new Set([...e].filter(e => void 0 !== e)) : void 0;
        }), e._zod.parse = (r, n) => {
          const s = t.innerType._zod.run(r, n);
          return s instanceof Promise ? s.then(t => id(t, e)) : id(s, e);
        };
      });
    function id(e, t) {
      return e.issues.length || void 0 !== e.value || e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t
      }), e;
    }
    const ad = ra("$ZodSuccess", (e, t) => {
        Nl.init(e, t), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) throw new sa("ZodSuccess");
          const n = t.innerType._zod.run(e, r);
          return n instanceof Promise ? n.then(t => (e.value = 0 === t.issues.length, e)) : (e.value = 0 === n.issues.length, e);
        };
      }),
      cd = ra("$ZodCatch", (e, t) => {
        Nl.init(e, t), ha(e._zod, "optin", () => t.innerType._zod.optin), ha(e._zod, "optout", () => t.innerType._zod.optout), ha(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) return t.innerType._zod.run(e, r);
          const n = t.innerType._zod.run(e, r);
          return n instanceof Promise ? n.then(n => (e.value = n.value, n.issues.length && (e.value = t.catchValue({
            ...e,
            error: {
              issues: n.issues.map(e => Ma(e, r, ia()))
            },
            input: e.value
          }), e.issues = []), e)) : (e.value = n.value, n.issues.length && (e.value = t.catchValue({
            ...e,
            error: {
              issues: n.issues.map(e => Ma(e, r, ia()))
            },
            input: e.value
          }), e.issues = []), e);
        };
      }),
      ld = ra("$ZodNaN", (e, t) => {
        Nl.init(e, t), e._zod.parse = (t, r) => ("number" == typeof t.value && Number.isNaN(t.value) || t.issues.push({
          input: t.value,
          inst: e,
          expected: "nan",
          code: "invalid_type"
        }), t);
      }),
      ud = ra("$ZodPipe", (e, t) => {
        Nl.init(e, t), ha(e._zod, "values", () => t.in._zod.values), ha(e._zod, "optin", () => t.in._zod.optin), ha(e._zod, "optout", () => t.out._zod.optout), ha(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) {
            const n = t.out._zod.run(e, r);
            return n instanceof Promise ? n.then(e => dd(e, t.in, r)) : dd(n, t.in, r);
          }
          const n = t.in._zod.run(e, r);
          return n instanceof Promise ? n.then(e => dd(e, t.out, r)) : dd(n, t.out, r);
        };
      });
    function dd(e, t, r) {
      return e.issues.length ? (e.aborted = !0, e) : t._zod.run({
        value: e.value,
        issues: e.issues
      }, r);
    }
    const pd = ra("$ZodCodec", (e, t) => {
      Nl.init(e, t), ha(e._zod, "values", () => t.in._zod.values), ha(e._zod, "optin", () => t.in._zod.optin), ha(e._zod, "optout", () => t.out._zod.optout), ha(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, r) => {
        if ("forward" === (r.direction || "forward")) {
          const n = t.in._zod.run(e, r);
          return n instanceof Promise ? n.then(e => md(e, t, r)) : md(n, t, r);
        }
        {
          const n = t.out._zod.run(e, r);
          return n instanceof Promise ? n.then(e => md(e, t, r)) : md(n, t, r);
        }
      };
    });
    function md(e, t, r) {
      if (e.issues.length) return e.aborted = !0, e;
      if ("forward" === (r.direction || "forward")) {
        const n = t.transform(e.value, e);
        return n instanceof Promise ? n.then(n => hd(e, n, t.out, r)) : hd(e, n, t.out, r);
      }
      {
        const n = t.reverseTransform(e.value, e);
        return n instanceof Promise ? n.then(n => hd(e, n, t.in, r)) : hd(e, n, t.in, r);
      }
    }
    function hd(e, t, r, n) {
      return e.issues.length ? (e.aborted = !0, e) : r._zod.run({
        value: t,
        issues: e.issues
      }, n);
    }
    const fd = ra("$ZodReadonly", (e, t) => {
      Nl.init(e, t), ha(e._zod, "propValues", () => t.innerType._zod.propValues), ha(e._zod, "values", () => t.innerType._zod.values), ha(e._zod, "optin", () => t.innerType?._zod?.optin), ha(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (e, r) => {
        if ("backward" === r.direction) return t.innerType._zod.run(e, r);
        const n = t.innerType._zod.run(e, r);
        return n instanceof Promise ? n.then(gd) : gd(n);
      };
    });
    function gd(e) {
      return e.value = Object.freeze(e.value), e;
    }
    const yd = ra("$ZodTemplateLiteral", (e, t) => {
        Nl.init(e, t);
        const r = [];
        for (const e of t.parts) if ("object" == typeof e && null !== e) {
          if (!e._zod.pattern) throw new Error(`Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`);
          const t = e._zod.pattern instanceof RegExp ? e._zod.pattern.source : e._zod.pattern;
          if (!t) throw new Error(`Invalid template literal part: ${e._zod.traits}`);
          const n = t.startsWith("^") ? 1 : 0,
            s = t.endsWith("$") ? t.length - 1 : t.length;
          r.push(t.slice(n, s));
        } else {
          if (null !== e && !Ia.has(typeof e)) throw new Error(`Invalid template literal part: ${e}`);
          r.push(xa(`${e}`));
        }
        e._zod.pattern = new RegExp(`^${r.join("")}$`), e._zod.parse = (r, n) => "string" != typeof r.value ? (r.issues.push({
          input: r.value,
          inst: e,
          expected: "string",
          code: "invalid_type"
        }), r) : (e._zod.pattern.lastIndex = 0, e._zod.pattern.test(r.value) || r.issues.push({
          input: r.value,
          inst: e,
          code: "invalid_format",
          format: t.format ?? "template_literal",
          pattern: e._zod.pattern.source
        }), r);
      }),
      wd = ra("$ZodFunction", (e, t) => (Nl.init(e, t), e._def = t, e._zod.def = t, e.implement = t => {
        if ("function" != typeof t) throw new Error("implement() must be called with a function");
        return function (...r) {
          const n = e._def.input ? La(e._def.input, r) : r,
            s = Reflect.apply(t, this, n);
          return e._def.output ? La(e._def.output, s) : s;
        };
      }, e.implementAsync = t => {
        if ("function" != typeof t) throw new Error("implementAsync() must be called with a function");
        return async function (...r) {
          const n = e._def.input ? await Ga(e._def.input, r) : r,
            s = await Reflect.apply(t, this, n);
          return e._def.output ? await Ga(e._def.output, s) : s;
        };
      }, e._zod.parse = (t, r) => {
        if ("function" != typeof t.value) return t.issues.push({
          code: "invalid_type",
          expected: "function",
          input: t.value,
          inst: e
        }), t;
        const n = e._def.output && "promise" === e._def.output._zod.def.type;
        return t.value = n ? e.implementAsync(t.value) : e.implement(t.value), t;
      }, e.input = (...t) => {
        const r = e.constructor;
        return Array.isArray(t[0]) ? new r({
          type: "function",
          input: new $u({
            type: "tuple",
            items: t[0],
            rest: t[1]
          }),
          output: e._def.output
        }) : new r({
          type: "function",
          input: t[0],
          output: e._def.output
        });
      }, e.output = t => new (0, e.constructor)({
        type: "function",
        input: e._def.input,
        output: t
      }), e)),
      vd = ra("$ZodPromise", (e, t) => {
        Nl.init(e, t), e._zod.parse = (e, r) => Promise.resolve(e.value).then(e => t.innerType._zod.run({
          value: e,
          issues: []
        }, r));
      }),
      _d = ra("$ZodLazy", (e, t) => {
        Nl.init(e, t), ha(e._zod, "innerType", () => t.getter()), ha(e._zod, "pattern", () => e._zod.innerType?._zod?.pattern), ha(e._zod, "propValues", () => e._zod.innerType?._zod?.propValues), ha(e._zod, "optin", () => e._zod.innerType?._zod?.optin ?? void 0), ha(e._zod, "optout", () => e._zod.innerType?._zod?.optout ?? void 0), e._zod.parse = (t, r) => e._zod.innerType._zod.run(t, r);
      }),
      bd = ra("$ZodCustom", (e, t) => {
        pl.init(e, t), Nl.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = r => {
          const n = r.value,
            s = t.fn(n);
          if (s instanceof Promise) return s.then(t => Sd(t, r, n, e));
          Sd(s, r, n, e);
        };
      });
    function Sd(e, t, r, n) {
      if (!e) {
        const e = {
          code: "custom",
          input: r,
          inst: n,
          path: [...(n._zod.def.path ?? [])],
          continue: !n._zod.def.abort
        };
        n._zod.def.params && (e.params = n._zod.def.params), t.issues.push(Da(e));
      }
    }
    const kd = () => {
      const e = {
        string: {
          unit: "characters",
          verb: "to have"
        },
        file: {
          unit: "bytes",
          verb: "to have"
        },
        array: {
          unit: "items",
          verb: "to have"
        },
        set: {
          unit: "items",
          verb: "to have"
        },
        map: {
          unit: "entries",
          verb: "to have"
        }
      };
      function t(t) {
        return e[t] ?? null;
      }
      const r = {
          regex: "input",
          email: "email address",
          url: "URL",
          emoji: "emoji",
          uuid: "UUID",
          uuidv4: "UUIDv4",
          uuidv6: "UUIDv6",
          nanoid: "nanoid",
          guid: "GUID",
          cuid: "cuid",
          cuid2: "cuid2",
          ulid: "ULID",
          xid: "XID",
          ksuid: "KSUID",
          datetime: "ISO datetime",
          date: "ISO date",
          time: "ISO time",
          duration: "ISO duration",
          ipv4: "IPv4 address",
          ipv6: "IPv6 address",
          mac: "MAC address",
          cidrv4: "IPv4 range",
          cidrv6: "IPv6 range",
          base64: "base64-encoded string",
          base64url: "base64url-encoded string",
          json_string: "JSON string",
          e164: "E.164 number",
          jwt: "JWT",
          template_literal: "input"
        },
        n = {
          nan: "NaN"
        };
      return e => {
        switch (e.code) {
          case "invalid_type":
            {
              const t = n[e.expected] ?? e.expected,
                r = function (e) {
                  const t = typeof e;
                  switch (t) {
                    case "number":
                      return Number.isNaN(e) ? "nan" : "number";
                    case "object":
                      {
                        if (null === e) return "null";
                        if (Array.isArray(e)) return "array";
                        const t = e;
                        if (t && Object.getPrototypeOf(t) !== Object.prototype && "constructor" in t && t.constructor) return t.constructor.name;
                      }
                  }
                  return t;
                }(e.input);
              return `Invalid input: expected ${t}, received ${n[r] ?? r}`;
            }
          case "invalid_value":
            return 1 === e.values.length ? `Invalid input: expected ${Ta(e.values[0])}` : `Invalid option: expected one of ${ca(e.values, "|")}`;
          case "too_big":
            {
              const r = e.inclusive ? "<=" : "<",
                n = t(e.origin);
              return n ? `Too big: expected ${e.origin ?? "value"} to have ${r}${e.maximum.toString()} ${n.unit ?? "elements"}` : `Too big: expected ${e.origin ?? "value"} to be ${r}${e.maximum.toString()}`;
            }
          case "too_small":
            {
              const r = e.inclusive ? ">=" : ">",
                n = t(e.origin);
              return n ? `Too small: expected ${e.origin} to have ${r}${e.minimum.toString()} ${n.unit}` : `Too small: expected ${e.origin} to be ${r}${e.minimum.toString()}`;
            }
          case "invalid_format":
            {
              const t = e;
              return "starts_with" === t.format ? `Invalid string: must start with "${t.prefix}"` : "ends_with" === t.format ? `Invalid string: must end with "${t.suffix}"` : "includes" === t.format ? `Invalid string: must include "${t.includes}"` : "regex" === t.format ? `Invalid string: must match pattern ${t.pattern}` : `Invalid ${r[t.format] ?? e.format}`;
            }
          case "not_multiple_of":
            return `Invalid number: must be a multiple of ${e.divisor}`;
          case "unrecognized_keys":
            return `Unrecognized key${e.keys.length > 1 ? "s" : ""}: ${ca(e.keys, ", ")}`;
          case "invalid_key":
            return `Invalid key in ${e.origin}`;
          case "invalid_union":
          default:
            return "Invalid input";
          case "invalid_element":
            return `Invalid value in ${e.origin}`;
        }
      };
    };
    var Id;
    Symbol("ZodOutput"), Symbol("ZodInput");
    class xd {
      constructor() {
        this._map = new WeakMap(), this._idmap = new Map();
      }
      add(e, ...t) {
        const r = t[0];
        return this._map.set(e, r), r && "object" == typeof r && "id" in r && this._idmap.set(r.id, e), this;
      }
      clear() {
        return this._map = new WeakMap(), this._idmap = new Map(), this;
      }
      remove(e) {
        const t = this._map.get(e);
        return t && "object" == typeof t && "id" in t && this._idmap.delete(t.id), this._map.delete(e), this;
      }
      get(e) {
        const t = e._zod.parent;
        if (t) {
          const r = {
            ...(this.get(t) ?? {})
          };
          delete r.id;
          const n = {
            ...r,
            ...this._map.get(e)
          };
          return Object.keys(n).length ? n : void 0;
        }
        return this._map.get(e);
      }
      has(e) {
        return this._map.has(e);
      }
    }
    (Id = globalThis).__zod_globalRegistry ?? (Id.__zod_globalRegistry = new xd());
    const Ed = globalThis.__zod_globalRegistry;