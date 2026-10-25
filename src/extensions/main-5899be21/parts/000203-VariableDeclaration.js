const Ycr = Sor("$ZodObject", (t, r) => {
        scr.init(t, r);
        const e = Object.getOwnPropertyDescriptor(r, "shape");
        if (!e?.get) {
          const t = r.shape;
          Object.defineProperty(r, "shape", {
            get: () => {
              const e = {
                ...t
              };
              return Object.defineProperty(r, "shape", {
                value: e
              }), e;
            }
          });
        }
        const n = Tor(() => Wcr(r));
        Cor(t._zod, "propValues", () => {
          const t = r.shape,
            e = {};
          for (const r in t) {
            const n = t[r]._zod;
            if (n.values) {
              e[r] ?? (e[r] = new Set());
              for (const t of n.values) e[r].add(t);
            }
          }
          return e;
        });
        const s = Mor,
          i = r.catchall;
        let o;
        t._zod.parse = (r, e) => {
          o ?? (o = n.value);
          const a = r.value;
          if (!s(a)) return r.issues.push({
            expected: "object",
            code: "invalid_type",
            input: a,
            inst: t
          }), r;
          r.value = {};
          const u = [],
            c = o.shape;
          for (const t of o.keys) {
            const n = c[t],
              s = "optional" === n._zod.optout,
              i = n._zod.run({
                value: a[t],
                issues: []
              }, e);
            i instanceof Promise ? u.push(i.then(e => Hcr(e, r, t, a, s))) : Hcr(i, r, t, a, s);
          }
          return i ? Qcr(u, a, r, e, n.value, t) : u.length ? Promise.all(u).then(() => r) : r;
        };
      }),
      Xcr = Sor("$ZodObjectJIT", (t, r) => {
        Ycr.init(t, r);
        const e = t._zod.parse,
          n = Tor(() => Wcr(r));
        let s;
        const i = Mor,
          o = !bor.jitless,
          a = o && $or.value,
          u = r.catchall;
        let c;
        t._zod.parse = (l, m) => {
          c ?? (c = n.value);
          const d = l.value;
          return i(d) ? o && a && !1 === m?.async && !0 !== m.jitless ? (s || (s = (t => {
            const r = new ecr(["shape", "payload", "ctx"]),
              e = n.value,
              s = t => {
                const r = Oor(t);
                return `shape[${r}]._zod.run({ value: input[${r}], issues: [] }, ctx)`;
              };
            r.write("const input = payload.value;");
            const i = Object.create(null);
            let o = 0;
            for (const t of e.keys) i[t] = "key_" + o++;
            r.write("const newResult = {};");
            for (const n of e.keys) {
              const e = i[n],
                o = Oor(n),
                a = t[n],
                u = "optional" === a?._zod?.optout;
              r.write(`const ${e} = ${s(n)};`), u ? r.write(`\n        if (${e}.issues.length) {\n          if (${o} in input) {\n            payload.issues = payload.issues.concat(${e}.issues.map(iss => ({\n              ...iss,\n              path: iss.path ? [${o}, ...iss.path] : [${o}]\n            })));\n          }\n        }\n        \n        if (${e}.value === undefined) {\n          if (${o} in input) {\n            newResult[${o}] = undefined;\n          }\n        } else {\n          newResult[${o}] = ${e}.value;\n        }\n        \n      `) : r.write(`\n        if (${e}.issues.length) {\n          payload.issues = payload.issues.concat(${e}.issues.map(iss => ({\n            ...iss,\n            path: iss.path ? [${o}, ...iss.path] : [${o}]\n          })));\n        }\n        \n        if (${e}.value === undefined) {\n          if (${o} in input) {\n            newResult[${o}] = undefined;\n          }\n        } else {\n          newResult[${o}] = ${e}.value;\n        }\n        \n      `);
            }
            r.write("payload.value = newResult;"), r.write("return payload;");
            const a = r.compile();
            return (r, e) => a(t, r, e);
          })(r.shape)), l = s(l, m), u ? Qcr([], d, l, m, c, t) : l) : e(l, m) : (l.issues.push({
            expected: "object",
            code: "invalid_type",
            input: d,
            inst: t
          }), l);
        };
      });
    function Zcr(t, r, e, n) {
      for (const e of t) if (0 === e.issues.length) return r.value = e.value, r;
      const s = t.filter(t => !Qor(t));
      return 1 === s.length ? (r.value = s[0].value, s[0]) : (r.issues.push({
        code: "invalid_union",
        input: r.value,
        inst: e,
        errors: t.map(t => t.issues.map(t => Zor(t, n, vor())))
      }), r);
    }
    const tlr = Sor("$ZodUnion", (t, r) => {
      scr.init(t, r), Cor(t._zod, "optin", () => r.options.some(t => "optional" === t._zod.optin) ? "optional" : void 0), Cor(t._zod, "optout", () => r.options.some(t => "optional" === t._zod.optout) ? "optional" : void 0), Cor(t._zod, "values", () => {
        if (r.options.every(t => t._zod.values)) return new Set(r.options.flatMap(t => Array.from(t._zod.values)));
      }), Cor(t._zod, "pattern", () => {
        if (r.options.every(t => t._zod.pattern)) {
          const t = r.options.map(t => t._zod.pattern);
          return new RegExp(`^(${t.map(t => Eor(t.source)).join("|")})$`);
        }
      });
      const e = 1 === r.options.length,
        n = r.options[0]._zod.run;
      t._zod.parse = (s, i) => {
        if (e) return n(s, i);
        let o = !1;
        const a = [];
        for (const t of r.options) {
          const r = t._zod.run({
            value: s.value,
            issues: []
          }, i);
          if (r instanceof Promise) a.push(r), o = !0;else {
            if (0 === r.issues.length) return r;
            a.push(r);
          }
        }
        return o ? Promise.all(a).then(r => Zcr(r, s, t, i)) : Zcr(a, s, t, i);
      };
    });
    function rlr(t, r, e, n) {
      const s = t.filter(t => 0 === t.issues.length);
      return 1 === s.length ? (r.value = s[0].value, r) : (0 === s.length ? r.issues.push({
        code: "invalid_union",
        input: r.value,
        inst: e,
        errors: t.map(t => t.issues.map(t => Zor(t, n, vor())))
      }) : r.issues.push({
        code: "invalid_union",
        input: r.value,
        inst: e,
        errors: [],
        inclusive: !1
      }), r);
    }
    const elr = Sor("$ZodXor", (t, r) => {
        tlr.init(t, r), r.inclusive = !1;
        const e = 1 === r.options.length,
          n = r.options[0]._zod.run;
        t._zod.parse = (s, i) => {
          if (e) return n(s, i);
          let o = !1;
          const a = [];
          for (const t of r.options) {
            const r = t._zod.run({
              value: s.value,
              issues: []
            }, i);
            r instanceof Promise ? (a.push(r), o = !0) : a.push(r);
          }
          return o ? Promise.all(a).then(r => rlr(r, s, t, i)) : rlr(a, s, t, i);
        };
      }),
      nlr = Sor("$ZodDiscriminatedUnion", (t, r) => {
        r.inclusive = !1, tlr.init(t, r);
        const e = t._zod.parse;
        Cor(t._zod, "propValues", () => {
          const t = {};
          for (const e of r.options) {
            const n = e._zod.propValues;
            if (!n || 0 === Object.keys(n).length) throw new Error(`Invalid discriminated union option at index "${r.options.indexOf(e)}"`);
            for (const [r, e] of Object.entries(n)) {
              t[r] || (t[r] = new Set());
              for (const n of e) t[r].add(n);
            }
          }
          return t;
        });
        const n = Tor(() => {
          const t = r.options,
            e = new Map();
          for (const n of t) {
            const t = n._zod.propValues?.[r.discriminator];
            if (!t || 0 === t.size) throw new Error(`Invalid discriminated union option at index "${r.options.indexOf(n)}"`);
            for (const r of t) {
              if (e.has(r)) throw new Error(`Duplicate discriminator value "${String(r)}"`);
              e.set(r, n);
            }
          }
          return e;
        });
        t._zod.parse = (s, i) => {
          const o = s.value;
          if (!Mor(o)) return s.issues.push({
            code: "invalid_type",
            expected: "object",
            input: o,
            inst: t
          }), s;
          const a = n.value.get(o?.[r.discriminator]);
          return a ? a._zod.run(s, i) : r.unionFallback ? e(s, i) : (s.issues.push({
            code: "invalid_union",
            errors: [],
            note: "No matching discriminator",
            discriminator: r.discriminator,
            input: o,
            path: [r.discriminator],
            inst: t
          }), s);
        };
      }),
      slr = Sor("$ZodIntersection", (t, r) => {
        scr.init(t, r), t._zod.parse = (t, e) => {
          const n = t.value,
            s = r.left._zod.run({
              value: n,
              issues: []
            }, e),
            i = r.right._zod.run({
              value: n,
              issues: []
            }, e);
          return s instanceof Promise || i instanceof Promise ? Promise.all([s, i]).then(([r, e]) => olr(t, r, e)) : olr(t, s, i);
        };
      });
    function ilr(t, r) {
      if (t === r) return {
        valid: !0,
        data: t
      };
      if (t instanceof Date && r instanceof Date && +t == +r) return {
        valid: !0,
        data: t
      };
      if (Dor(t) && Dor(r)) {
        const e = Object.keys(r),
          n = Object.keys(t).filter(t => -1 !== e.indexOf(t)),
          s = {
            ...t,
            ...r
          };
        for (const e of n) {
          const n = ilr(t[e], r[e]);
          if (!n.valid) return {
            valid: !1,
            mergeErrorPath: [e, ...n.mergeErrorPath]
          };
          s[e] = n.data;
        }
        return {
          valid: !0,
          data: s
        };
      }
      if (Array.isArray(t) && Array.isArray(r)) {
        if (t.length !== r.length) return {
          valid: !1,
          mergeErrorPath: []
        };
        const e = [];
        for (let n = 0; n < t.length; n++) {
          const s = ilr(t[n], r[n]);
          if (!s.valid) return {
            valid: !1,
            mergeErrorPath: [n, ...s.mergeErrorPath]
          };
          e.push(s.data);
        }
        return {
          valid: !0,
          data: e
        };
      }
      return {
        valid: !1,
        mergeErrorPath: []
      };
    }
    function olr(t, r, e) {
      const n = new Map();
      let s;
      for (const e of r.issues) if ("unrecognized_keys" === e.code) {
        s ?? (s = e);
        for (const t of e.keys) n.has(t) || n.set(t, {}), n.get(t).l = !0;
      } else t.issues.push(e);
      for (const r of e.issues) if ("unrecognized_keys" === r.code) for (const t of r.keys) n.has(t) || n.set(t, {}), n.get(t).r = !0;else t.issues.push(r);
      const i = [...n].filter(([, t]) => t.l && t.r).map(([t]) => t);
      if (i.length && s && t.issues.push({
        ...s,
        keys: i
      }), Qor(t)) return t;
      const o = ilr(r.value, e.value);
      if (!o.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`);
      return t.value = o.data, t;
    }
    const alr = Sor("$ZodTuple", (t, r) => {
      scr.init(t, r);
      const e = r.items;
      t._zod.parse = (n, s) => {
        const i = n.value;
        if (!Array.isArray(i)) return n.issues.push({
          input: i,
          inst: t,
          expected: "tuple",
          code: "invalid_type"
        }), n;
        n.value = [];
        const o = [],
          a = [...e].reverse().findIndex(t => "optional" !== t._zod.optin),
          u = -1 === a ? 0 : e.length - a;
        if (!r.rest) {
          const r = i.length > e.length,
            s = i.length < u - 1;
          if (r || s) return n.issues.push({
            ...(r ? {
              code: "too_big",
              maximum: e.length,
              inclusive: !0
            } : {
              code: "too_small",
              minimum: e.length
            }),
            input: i,
            inst: t,
            origin: "array"
          }), n;
        }
        let c = -1;
        for (const t of e) {
          if (c++, c >= i.length && c >= u) continue;
          const r = t._zod.run({
            value: i[c],
            issues: []
          }, s);
          r instanceof Promise ? o.push(r.then(t => ulr(t, n, c))) : ulr(r, n, c);
        }
        if (r.rest) {
          const t = i.slice(e.length);
          for (const e of t) {
            c++;
            const t = r.rest._zod.run({
              value: e,
              issues: []
            }, s);
            t instanceof Promise ? o.push(t.then(t => ulr(t, n, c))) : ulr(t, n, c);
          }
        }
        return o.length ? Promise.all(o).then(() => n) : n;
      };
    });
    function ulr(t, r, e) {
      t.issues.length && r.issues.push(...Yor(e, t.issues)), r.value[e] = t.value;
    }
    const clr = Sor("$ZodRecord", (t, r) => {
        scr.init(t, r), t._zod.parse = (e, n) => {
          const s = e.value;
          if (!Dor(s)) return e.issues.push({
            expected: "record",
            code: "invalid_type",
            input: s,
            inst: t
          }), e;
          const i = [],
            o = r.keyType._zod.values;
          if (o) {
            e.value = {};
            const a = new Set();
            for (const t of o) if ("string" == typeof t || "number" == typeof t || "symbol" == typeof t) {
              a.add("number" == typeof t ? t.toString() : t);
              const o = r.valueType._zod.run({
                value: s[t],
                issues: []
              }, n);
              o instanceof Promise ? i.push(o.then(r => {
                r.issues.length && e.issues.push(...Yor(t, r.issues)), e.value[t] = r.value;
              })) : (o.issues.length && e.issues.push(...Yor(t, o.issues)), e.value[t] = o.value);
            }
            let u;
            for (const t in s) a.has(t) || (u = u ?? [], u.push(t));
            u && u.length > 0 && e.issues.push({
              code: "unrecognized_keys",
              input: s,
              inst: t,
              keys: u
            });
          } else {
            e.value = {};
            for (const o of Reflect.ownKeys(s)) {
              if ("__proto__" === o) continue;
              let a = r.keyType._zod.run({
                value: o,
                issues: []
              }, n);
              if (a instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              if ("string" == typeof o && uur.test(o) && a.issues.length) {
                const t = r.keyType._zod.run({
                  value: Number(o),
                  issues: []
                }, n);
                if (t instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
                0 === t.issues.length && (a = t);
              }
              if (a.issues.length) {
                "loose" === r.mode ? e.value[o] = s[o] : e.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: a.issues.map(t => Zor(t, n, vor())),
                  input: o,
                  path: [o],
                  inst: t
                });
                continue;
              }
              const u = r.valueType._zod.run({
                value: s[o],
                issues: []
              }, n);
              u instanceof Promise ? i.push(u.then(t => {
                t.issues.length && e.issues.push(...Yor(o, t.issues)), e.value[a.value] = t.value;
              })) : (u.issues.length && e.issues.push(...Yor(o, u.issues)), e.value[a.value] = u.value);
            }
          }
          return i.length ? Promise.all(i).then(() => e) : e;
        };
      }),
      llr = Sor("$ZodMap", (t, r) => {
        scr.init(t, r), t._zod.parse = (e, n) => {
          const s = e.value;
          if (!(s instanceof Map)) return e.issues.push({
            expected: "map",
            code: "invalid_type",
            input: s,
            inst: t
          }), e;
          const i = [];
          e.value = new Map();
          for (const [o, a] of s) {
            const u = r.keyType._zod.run({
                value: o,
                issues: []
              }, n),
              c = r.valueType._zod.run({
                value: a,
                issues: []
              }, n);
            u instanceof Promise || c instanceof Promise ? i.push(Promise.all([u, c]).then(([r, i]) => {
              mlr(r, i, e, o, s, t, n);
            })) : mlr(u, c, e, o, s, t, n);
          }
          return i.length ? Promise.all(i).then(() => e) : e;
        };
      });
    function mlr(t, r, e, n, s, i, o) {
      t.issues.length && (Lor.has(typeof n) ? e.issues.push(...Yor(n, t.issues)) : e.issues.push({
        code: "invalid_key",
        origin: "map",
        input: s,
        inst: i,
        issues: t.issues.map(t => Zor(t, o, vor()))
      })), r.issues.length && (Lor.has(typeof n) ? e.issues.push(...Yor(n, r.issues)) : e.issues.push({
        origin: "map",
        code: "invalid_element",
        input: s,
        inst: i,
        key: n,
        issues: r.issues.map(t => Zor(t, o, vor()))
      })), e.value.set(t.value, r.value);
    }
    const dlr = Sor("$ZodSet", (t, r) => {
      scr.init(t, r), t._zod.parse = (e, n) => {
        const s = e.value;
        if (!(s instanceof Set)) return e.issues.push({
          input: s,
          inst: t,
          expected: "set",
          code: "invalid_type"
        }), e;
        const i = [];
        e.value = new Set();
        for (const t of s) {
          const s = r.valueType._zod.run({
            value: t,
            issues: []
          }, n);
          s instanceof Promise ? i.push(s.then(t => flr(t, e))) : flr(s, e);
        }
        return i.length ? Promise.all(i).then(() => e) : e;
      };
    });
    function flr(t, r) {
      t.issues.length && r.issues.push(...t.issues), r.value.add(t.value);
    }
    const plr = Sor("$ZodEnum", (t, r) => {
        scr.init(t, r);
        const e = kor(r.entries),
          n = new Set(e);
        t._zod.values = n, t._zod.pattern = new RegExp(`^(${e.filter(t => Lor.has(typeof t)).map(t => "string" == typeof t ? zor(t) : t.toString()).join("|")})$`), t._zod.parse = (r, s) => {
          const i = r.value;
          return n.has(i) || r.issues.push({
            code: "invalid_value",
            values: e,
            input: i,
            inst: t
          }), r;
        };
      }),
      hlr = Sor("$ZodLiteral", (t, r) => {
        if (scr.init(t, r), 0 === r.values.length) throw new Error("Cannot create literal schema with no valid values");
        const e = new Set(r.values);
        t._zod.values = e, t._zod.pattern = new RegExp(`^(${r.values.map(t => "string" == typeof t ? zor(t) : t ? zor(t.toString()) : String(t)).join("|")})$`), t._zod.parse = (n, s) => {
          const i = n.value;
          return e.has(i) || n.issues.push({
            code: "invalid_value",
            values: r.values,
            input: i,
            inst: t
          }), n;
        };
      }),
      glr = Sor("$ZodFile", (t, r) => {
        scr.init(t, r), t._zod.parse = (r, e) => {
          const n = r.value;
          return n instanceof File || r.issues.push({
            expected: "file",
            code: "invalid_type",
            input: n,
            inst: t
          }), r;
        };
      }),
      _lr = Sor("$ZodTransform", (t, r) => {
        scr.init(t, r), t._zod.parse = (e, n) => {
          if ("backward" === n.direction) throw new qor(t.constructor.name);
          const s = r.transform(e.value, e);
          if (n.async) {
            return (s instanceof Promise ? s : Promise.resolve(s)).then(t => (e.value = t, e));
          }
          if (s instanceof Promise) throw new Bor();
          return e.value = s, e;
        };
      });
    function ylr(t, r) {
      return t.issues.length && void 0 === r ? {
        issues: [],
        value: void 0
      } : t;
    }
    const wlr = Sor("$ZodOptional", (t, r) => {
        scr.init(t, r), t._zod.optin = "optional", t._zod.optout = "optional", Cor(t._zod, "values", () => r.innerType._zod.values ? new Set([...r.innerType._zod.values, void 0]) : void 0), Cor(t._zod, "pattern", () => {
          const t = r.innerType._zod.pattern;
          return t ? new RegExp(`^(${Eor(t.source)})?$`) : void 0;
        }), t._zod.parse = (t, e) => {
          if ("optional" === r.innerType._zod.optin) {
            const n = r.innerType._zod.run(t, e);
            return n instanceof Promise ? n.then(r => ylr(r, t.value)) : ylr(n, t.value);
          }
          return void 0 === t.value ? t : r.innerType._zod.run(t, e);
        };
      }),
      Jlr = Sor("$ZodExactOptional", (t, r) => {
        wlr.init(t, r), Cor(t._zod, "values", () => r.innerType._zod.values), Cor(t._zod, "pattern", () => r.innerType._zod.pattern), t._zod.parse = (t, e) => r.innerType._zod.run(t, e);
      }),
      Slr = Sor("$ZodNullable", (t, r) => {
        scr.init(t, r), Cor(t._zod, "optin", () => r.innerType._zod.optin), Cor(t._zod, "optout", () => r.innerType._zod.optout), Cor(t._zod, "pattern", () => {
          const t = r.innerType._zod.pattern;
          return t ? new RegExp(`^(${Eor(t.source)}|null)$`) : void 0;
        }), Cor(t._zod, "values", () => r.innerType._zod.values ? new Set([...r.innerType._zod.values, null]) : void 0), t._zod.parse = (t, e) => null === t.value ? t : r.innerType._zod.run(t, e);
      }),
      Blr = Sor("$ZodDefault", (t, r) => {
        scr.init(t, r), t._zod.optin = "optional", Cor(t._zod, "values", () => r.innerType._zod.values), t._zod.parse = (t, e) => {
          if ("backward" === e.direction) return r.innerType._zod.run(t, e);
          if (void 0 === t.value) return t.value = r.defaultValue, t;
          const n = r.innerType._zod.run(t, e);
          return n instanceof Promise ? n.then(t => qlr(t, r)) : qlr(n, r);
        };
      });
    function qlr(t, r) {
      return void 0 === t.value && (t.value = r.defaultValue), t;
    }
    const blr = Sor("$ZodPrefault", (t, r) => {
        scr.init(t, r), t._zod.optin = "optional", Cor(t._zod, "values", () => r.innerType._zod.values), t._zod.parse = (t, e) => ("backward" === e.direction || void 0 === t.value && (t.value = r.defaultValue), r.innerType._zod.run(t, e));
      }),
      vlr = Sor("$ZodNonOptional", (t, r) => {
        scr.init(t, r), Cor(t._zod, "values", () => {
          const t = r.innerType._zod.values;
          return t ? new Set([...t].filter(t => void 0 !== t)) : void 0;
        }), t._zod.parse = (e, n) => {
          const s = r.innerType._zod.run(e, n);
          return s instanceof Promise ? s.then(r => klr(r, t)) : klr(s, t);
        };
      });
    function klr(t, r) {
      return t.issues.length || void 0 !== t.value || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: t.value,
        inst: r
      }), t;
    }
    const Plr = Sor("$ZodSuccess", (t, r) => {
        scr.init(t, r), t._zod.parse = (t, e) => {
          if ("backward" === e.direction) throw new qor("ZodSuccess");
          const n = r.innerType._zod.run(t, e);
          return n instanceof Promise ? n.then(r => (t.value = 0 === r.issues.length, t)) : (t.value = 0 === n.issues.length, t);
        };
      }),
      Ilr = Sor("$ZodCatch", (t, r) => {
        scr.init(t, r), Cor(t._zod, "optin", () => r.innerType._zod.optin), Cor(t._zod, "optout", () => r.innerType._zod.optout), Cor(t._zod, "values", () => r.innerType._zod.values), t._zod.parse = (t, e) => {
          if ("backward" === e.direction) return r.innerType._zod.run(t, e);
          const n = r.innerType._zod.run(t, e);
          return n instanceof Promise ? n.then(n => (t.value = n.value, n.issues.length && (t.value = r.catchValue({
            ...t,
            error: {
              issues: n.issues.map(t => Zor(t, e, vor()))
            },
            input: t.value
          }), t.issues = []), t)) : (t.value = n.value, n.issues.length && (t.value = r.catchValue({
            ...t,
            error: {
              issues: n.issues.map(t => Zor(t, e, vor()))
            },
            input: t.value
          }), t.issues = []), t);
        };
      }),
      Tlr = Sor("$ZodNaN", (t, r) => {
        scr.init(t, r), t._zod.parse = (r, e) => ("number" == typeof r.value && Number.isNaN(r.value) || r.issues.push({
          input: r.value,
          inst: t,
          expected: "nan",
          code: "invalid_type"
        }), r);
      }),
      xlr = Sor("$ZodPipe", (t, r) => {
        scr.init(t, r), Cor(t._zod, "values", () => r.in._zod.values), Cor(t._zod, "optin", () => r.in._zod.optin), Cor(t._zod, "optout", () => r.out._zod.optout), Cor(t._zod, "propValues", () => r.in._zod.propValues), t._zod.parse = (t, e) => {
          if ("backward" === e.direction) {
            const n = r.out._zod.run(t, e);
            return n instanceof Promise ? n.then(t => Elr(t, r.in, e)) : Elr(n, r.in, e);
          }
          const n = r.in._zod.run(t, e);
          return n instanceof Promise ? n.then(t => Elr(t, r.out, e)) : Elr(n, r.out, e);
        };
      });
    function Elr(t, r, e) {
      return t.issues.length ? (t.aborted = !0, t) : r._zod.run({
        value: t.value,
        issues: t.issues
      }, e);
    }
    const Rlr = Sor("$ZodCodec", (t, r) => {
      scr.init(t, r), Cor(t._zod, "values", () => r.in._zod.values), Cor(t._zod, "optin", () => r.in._zod.optin), Cor(t._zod, "optout", () => r.out._zod.optout), Cor(t._zod, "propValues", () => r.in._zod.propValues), t._zod.parse = (t, e) => {
        if ("forward" === (e.direction || "forward")) {
          const n = r.in._zod.run(t, e);
          return n instanceof Promise ? n.then(t => Clr(t, r, e)) : Clr(n, r, e);
        }
        {
          const n = r.out._zod.run(t, e);
          return n instanceof Promise ? n.then(t => Clr(t, r, e)) : Clr(n, r, e);
        }
      };
    });
    function Clr(t, r, e) {
      if (t.issues.length) return t.aborted = !0, t;
      if ("forward" === (e.direction || "forward")) {
        const n = r.transform(t.value, t);
        return n instanceof Promise ? n.then(n => Ulr(t, n, r.out, e)) : Ulr(t, n, r.out, e);
      }
      {
        const n = r.reverseTransform(t.value, t);
        return n instanceof Promise ? n.then(n => Ulr(t, n, r.in, e)) : Ulr(t, n, r.in, e);
      }
    }
    function Ulr(t, r, e, n) {
      return t.issues.length ? (t.aborted = !0, t) : e._zod.run({
        value: r,
        issues: t.issues
      }, n);
    }
    const Alr = Sor("$ZodReadonly", (t, r) => {
      scr.init(t, r), Cor(t._zod, "propValues", () => r.innerType._zod.propValues), Cor(t._zod, "values", () => r.innerType._zod.values), Cor(t._zod, "optin", () => r.innerType?._zod?.optin), Cor(t._zod, "optout", () => r.innerType?._zod?.optout), t._zod.parse = (t, e) => {
        if ("backward" === e.direction) return r.innerType._zod.run(t, e);
        const n = r.innerType._zod.run(t, e);
        return n instanceof Promise ? n.then(Olr) : Olr(n);
      };
    });
    function Olr(t) {
      return t.value = Object.freeze(t.value), t;
    }
    const Nlr = Sor("$ZodTemplateLiteral", (t, r) => {
        scr.init(t, r);
        const e = [];
        for (const t of r.parts) if ("object" == typeof t && null !== t) {
          if (!t._zod.pattern) throw new Error(`Invalid template literal part, no pattern found: ${[...t._zod.traits].shift()}`);
          const r = t._zod.pattern instanceof RegExp ? t._zod.pattern.source : t._zod.pattern;
          if (!r) throw new Error(`Invalid template literal part: ${t._zod.traits}`);
          const n = r.startsWith("^") ? 1 : 0,
            s = r.endsWith("$") ? r.length - 1 : r.length;
          e.push(r.slice(n, s));
        } else {
          if (null !== t && !Gor.has(typeof t)) throw new Error(`Invalid template literal part: ${t}`);
          e.push(zor(`${t}`));
        }
        t._zod.pattern = new RegExp(`^${e.join("")}$`), t._zod.parse = (e, n) => "string" != typeof e.value ? (e.issues.push({
          input: e.value,
          inst: t,
          expected: "string",
          code: "invalid_type"
        }), e) : (t._zod.pattern.lastIndex = 0, t._zod.pattern.test(e.value) || e.issues.push({
          input: e.value,
          inst: t,
          code: "invalid_format",
          format: r.format ?? "template_literal",
          pattern: t._zod.pattern.source
        }), e);
      }),
      Mlr = Sor("$ZodFunction", (t, r) => (scr.init(t, r), t._def = r, t._zod.def = r, t.implement = r => {
        if ("function" != typeof r) throw new Error("implement() must be called with a function");
        return function (...e) {
          const n = t._def.input ? aar(t._def.input, e) : e,
            s = Reflect.apply(r, this, n);
          return t._def.output ? aar(t._def.output, s) : s;
        };
      }, t.implementAsync = r => {
        if ("function" != typeof r) throw new Error("implementAsync() must be called with a function");
        return async function (...e) {
          const n = t._def.input ? await car(t._def.input, e) : e,
            s = await Reflect.apply(r, this, n);
          return t._def.output ? await car(t._def.output, s) : s;
        };
      }, t._zod.parse = (r, e) => {
        if ("function" != typeof r.value) return r.issues.push({
          code: "invalid_type",
          expected: "function",
          input: r.value,
          inst: t
        }), r;
        const n = t._def.output && "promise" === t._def.output._zod.def.type;
        return r.value = n ? t.implementAsync(r.value) : t.implement(r.value), r;
      }, t.input = (...r) => {
        const e = t.constructor;
        return Array.isArray(r[0]) ? new e({
          type: "function",
          input: new alr({
            type: "tuple",
            items: r[0],
            rest: r[1]
          }),
          output: t._def.output
        }) : new e({
          type: "function",
          input: r[0],
          output: t._def.output
        });
      }, t.output = r => new (0, t.constructor)({
        type: "function",
        input: t._def.input,
        output: r
      }), t)),
      $lr = Sor("$ZodPromise", (t, r) => {
        scr.init(t, r), t._zod.parse = (t, e) => Promise.resolve(t.value).then(t => r.innerType._zod.run({
          value: t,
          issues: []
        }, e));
      }),
      Dlr = Sor("$ZodLazy", (t, r) => {
        scr.init(t, r), Cor(t._zod, "innerType", () => r.getter()), Cor(t._zod, "pattern", () => t._zod.innerType?._zod?.pattern), Cor(t._zod, "propValues", () => t._zod.innerType?._zod?.propValues), Cor(t._zod, "optin", () => t._zod.innerType?._zod?.optin ?? void 0), Cor(t._zod, "optout", () => t._zod.innerType?._zod?.optout ?? void 0), t._zod.parse = (r, e) => t._zod.innerType._zod.run(r, e);
      }),
      Flr = Sor("$ZodCustom", (t, r) => {
        Rur.init(t, r), scr.init(t, r), t._zod.parse = (t, r) => t, t._zod.check = e => {
          const n = e.value,
            s = r.fn(n);
          if (s instanceof Promise) return s.then(r => Llr(r, e, n, t));
          Llr(s, e, n, t);
        };
      });
    function Llr(t, r, e, n) {
      if (!t) {
        const t = {
          code: "custom",
          input: e,
          inst: n,
          path: [...(n._zod.def.path ?? [])],
          continue: !n._zod.def.abort
        };
        n._zod.def.params && (t.params = n._zod.def.params), r.issues.push(ear(t));
      }
    }
    const Glr = () => {
      const t = {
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
      function r(r) {
        return t[r] ?? null;
      }
      const e = {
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
      return t => {
        switch (t.code) {
          case "invalid_type":
            {
              const r = n[t.expected] ?? t.expected,
                e = function (t) {
                  const r = typeof t;
                  switch (r) {
                    case "number":
                      return Number.isNaN(t) ? "nan" : "number";
                    case "object":
                      {
                        if (null === t) return "null";
                        if (Array.isArray(t)) return "array";
                        const r = t;
                        if (r && Object.getPrototypeOf(r) !== Object.prototype && "constructor" in r && r.constructor) return r.constructor.name;
                      }
                  }
                  return r;
                }(t.input);
              return `Invalid input: expected ${r}, received ${n[e] ?? e}`;
            }
          case "invalid_value":
            return 1 === t.values.length ? `Invalid input: expected ${Vor(t.values[0])}` : `Invalid option: expected one of ${Por(t.values, "|")}`;
          case "too_big":
            {
              const e = t.inclusive ? "<=" : "<",
                n = r(t.origin);
              return n ? `Too big: expected ${t.origin ?? "value"} to have ${e}${t.maximum.toString()} ${n.unit ?? "elements"}` : `Too big: expected ${t.origin ?? "value"} to be ${e}${t.maximum.toString()}`;
            }
          case "too_small":
            {
              const e = t.inclusive ? ">=" : ">",
                n = r(t.origin);
              return n ? `Too small: expected ${t.origin} to have ${e}${t.minimum.toString()} ${n.unit}` : `Too small: expected ${t.origin} to be ${e}${t.minimum.toString()}`;
            }
          case "invalid_format":
            {
              const r = t;
              return "starts_with" === r.format ? `Invalid string: must start with "${r.prefix}"` : "ends_with" === r.format ? `Invalid string: must end with "${r.suffix}"` : "includes" === r.format ? `Invalid string: must include "${r.includes}"` : "regex" === r.format ? `Invalid string: must match pattern ${r.pattern}` : `Invalid ${e[r.format] ?? t.format}`;
            }
          case "not_multiple_of":
            return `Invalid number: must be a multiple of ${t.divisor}`;
          case "unrecognized_keys":
            return `Unrecognized key${t.keys.length > 1 ? "s" : ""}: ${Por(t.keys, ", ")}`;
          case "invalid_key":
            return `Invalid key in ${t.origin}`;
          case "invalid_union":
          default:
            return "Invalid input";
          case "invalid_element":
            return `Invalid value in ${t.origin}`;
        }
      };
    };
    var zlr;
    Symbol("ZodOutput"), Symbol("ZodInput");
    class Klr {
      constructor() {
        this._map = new WeakMap(), this._idmap = new Map();
      }
      add(t, ...r) {
        const e = r[0];
        return this._map.set(t, e), e && "object" == typeof e && "id" in e && this._idmap.set(e.id, t), this;
      }
      clear() {
        return this._map = new WeakMap(), this._idmap = new Map(), this;
      }
      remove(t) {
        const r = this._map.get(t);
        return r && "object" == typeof r && "id" in r && this._idmap.delete(r.id), this._map.delete(t), this;
      }
      get(t) {
        const r = t._zod.parent;
        if (r) {
          const e = {
            ...(this.get(r) ?? {})
          };
          delete e.id;
          const n = {
            ...e,
            ...this._map.get(t)
          };
          return Object.keys(n).length ? n : void 0;
        }
        return this._map.get(t);
      }
      has(t) {
        return this._map.has(t);
      }
    }