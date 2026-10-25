var a$,
  sVr,
  M4,
  K4p,
  Y4p,
  X4p,
  Q4p,
  Z4p,
  J4p,
  e9p,
  t9p,
  n9p,
  i9p,
  r9p,
  s9p,
  o9p,
  a9p,
  l9p,
  c9p,
  u9p,
  d9p,
  h9p,
  p9p,
  m9p,
  f9p,
  g9p,
  L5a,
  v9p,
  _9p,
  b9p,
  y9p,
  S9p,
  k9p,
  w9p,
  C9p,
  T9p,
  E9p,
  I9p,
  O5a,
  x9p,
  A9p,
  R9p,
  P9p,
  M9p,
  D9p,
  N9p,
  L9p,
  O9p,
  oVr = L({
    "schemas.js"() {
      E(), nVr(), Fwt(), N4p(), I5a(), eSi(), ly(), ly(), O4p(), a$ = Ad("$ZodType", (t, e) => {
        var n;
        t ?? (t = {}), t._zod.def = e, t._zod.bag = t._zod.bag || {}, t._zod.version = L4p;
        const i = [...(t._zod.def.checks ?? [])];
        t._zod.traits.has("$ZodCheck") && i.unshift(t);
        for (const r of i) for (const s of r._zod.onattach) s(t);
        if (i.length === 0) (n = t._zod).deferred ?? (n.deferred = []), t._zod.deferred?.push(() => {
          t._zod.run = t._zod.parse;
        });else {
          const r = (o, a, l) => {
              let c = cTn(o),
                u;
              for (const d of a) {
                if (d._zod.def.when) {
                  if (!d._zod.def.when(o)) continue;
                } else if (c) continue;
                const h = o.issues.length,
                  p = d._zod.check(o);
                if (p instanceof Promise && l?.async === !1) throw new SGt();
                if (u || p instanceof Promise) u = (u ?? Promise.resolve()).then(async () => {
                  await p, o.issues.length !== h && (c || (c = cTn(o, h)));
                });else {
                  if (o.issues.length === h) continue;
                  c || (c = cTn(o, h));
                }
              }
              return u ? u.then(() => o) : o;
            },
            s = (o, a, l) => {
              if (cTn(o)) return o.aborted = !0, o;
              const c = r(a, i, l);
              if (c instanceof Promise) {
                if (l.async === !1) throw new SGt();
                return c.then(u => t._zod.parse(u, l));
              }
              return t._zod.parse(c, l);
            };
          t._zod.run = (o, a) => {
            if (a.skipChecks) return t._zod.parse(o, a);
            if (a.direction === "backward") {
              const c = t._zod.parse({
                value: o.value,
                issues: []
              }, {
                ...a,
                skipChecks: !0
              });
              return c instanceof Promise ? c.then(u => s(u, o, a)) : s(c, o, a);
            }
            const l = t._zod.parse(o, a);
            if (l instanceof Promise) {
              if (a.async === !1) throw new SGt();
              return l.then(c => r(c, i, a));
            }
            return r(l, i, a);
          };
        }
        sL(t, "~standard", () => ({
          validate: r => {
            try {
              const s = $Fp(t, r);
              return s.success ? {
                value: s.data
              } : {
                issues: s.error?.issues
              };
            } catch {
              return HFp(t, r).then(o => o.success ? {
                value: o.data
              } : {
                issues: o.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        }));
      }), sVr = Ad("$ZodString", (t, e) => {
        a$.init(t, e), t._zod.pattern = [...(t?._zod.bag?.patterns ?? [])].pop() ?? f4p(t._zod.bag), t._zod.parse = (n, i) => {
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
      }), M4 = Ad("$ZodStringFormat", (t, e) => {
        tSi.init(t, e), sVr.init(t, e);
      }), K4p = Ad("$ZodGUID", (t, e) => {
        e.pattern ?? (e.pattern = s4p), M4.init(t, e);
      }), Y4p = Ad("$ZodUUID", (t, e) => {
        if (e.version) {
          const i = {
            v1: 1,
            v2: 2,
            v3: 3,
            v4: 4,
            v5: 5,
            v6: 6,
            v7: 7,
            v8: 8
          }[e.version];
          if (i === void 0) throw new Error(`Invalid UUID version: "${e.version}"`);
          e.pattern ?? (e.pattern = x5a(i));
        } else e.pattern ?? (e.pattern = x5a());
        M4.init(t, e);
      }), X4p = Ad("$ZodEmail", (t, e) => {
        e.pattern ?? (e.pattern = o4p), M4.init(t, e);
      }), Q4p = Ad("$ZodURL", (t, e) => {
        M4.init(t, e), t._zod.check = n => {
          try {
            const i = n.value.trim(),
              r = new URL(i);
            e.hostname && (e.hostname.lastIndex = 0, e.hostname.test(r.hostname) || n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid hostname",
              pattern: e.hostname.source,
              input: n.value,
              inst: t,
              continue: !e.abort
            })), e.protocol && (e.protocol.lastIndex = 0, e.protocol.test(r.protocol.endsWith(":") ? r.protocol.slice(0, -1) : r.protocol) || n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid protocol",
              pattern: e.protocol.source,
              input: n.value,
              inst: t,
              continue: !e.abort
            })), e.normalize ? n.value = r.href : n.value = i;
            return;
          } catch {
            n.issues.push({
              code: "invalid_format",
              format: "url",
              input: n.value,
              inst: t,
              continue: !e.abort
            });
          }
        };
      }), Z4p = Ad("$ZodEmoji", (t, e) => {
        e.pattern ?? (e.pattern = gQS()), M4.init(t, e);
      }), J4p = Ad("$ZodNanoID", (t, e) => {
        e.pattern ?? (e.pattern = i4p), M4.init(t, e);
      }), e9p = Ad("$ZodCUID", (t, e) => {
        e.pattern ?? (e.pattern = ZFp), M4.init(t, e);
      }), t9p = Ad("$ZodCUID2", (t, e) => {
        e.pattern ?? (e.pattern = JFp), M4.init(t, e);
      }), n9p = Ad("$ZodULID", (t, e) => {
        e.pattern ?? (e.pattern = e4p), M4.init(t, e);
      }), i9p = Ad("$ZodXID", (t, e) => {
        e.pattern ?? (e.pattern = t4p), M4.init(t, e);
      }), r9p = Ad("$ZodKSUID", (t, e) => {
        e.pattern ?? (e.pattern = n4p), M4.init(t, e);
      }), s9p = Ad("$ZodISODateTime", (t, e) => {
        e.pattern ?? (e.pattern = _QS(e)), M4.init(t, e);
      }), o9p = Ad("$ZodISODate", (t, e) => {
        e.pattern ?? (e.pattern = m4p), M4.init(t, e);
      }), a9p = Ad("$ZodISOTime", (t, e) => {
        e.pattern ?? (e.pattern = vQS(e)), M4.init(t, e);
      }), l9p = Ad("$ZodISODuration", (t, e) => {
        e.pattern ?? (e.pattern = r4p), M4.init(t, e);
      }), c9p = Ad("$ZodIPv4", (t, e) => {
        e.pattern ?? (e.pattern = l4p), M4.init(t, e), t._zod.bag.format = "ipv4";
      }), u9p = Ad("$ZodIPv6", (t, e) => {
        e.pattern ?? (e.pattern = c4p), M4.init(t, e), t._zod.bag.format = "ipv6", t._zod.check = n => {
          try {
            new URL(`http://[${n.value}]`);
          } catch {
            n.issues.push({
              code: "invalid_format",
              format: "ipv6",
              input: n.value,
              inst: t,
              continue: !e.abort
            });
          }
        };
      }), d9p = Ad("$ZodCIDRv4", (t, e) => {
        e.pattern ?? (e.pattern = u4p), M4.init(t, e);
      }), h9p = Ad("$ZodCIDRv6", (t, e) => {
        e.pattern ?? (e.pattern = d4p), M4.init(t, e), t._zod.check = n => {
          const i = n.value.split("/");
          try {
            if (i.length !== 2) throw new Error();
            const [r, s] = i;
            if (!s) throw new Error();
            const o = Number(s);
            if (`${o}` !== s) throw new Error();
            if (o < 0 || o > 128) throw new Error();
            new URL(`http://[${r}]`);
          } catch {
            n.issues.push({
              code: "invalid_format",
              format: "cidrv6",
              input: n.value,
              inst: t,
              continue: !e.abort
            });
          }
        };
      }), p9p = Ad("$ZodBase64", (t, e) => {
        e.pattern ?? (e.pattern = h4p), M4.init(t, e), t._zod.bag.contentEncoding = "base64", t._zod.check = n => {
          F4p(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64",
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), m9p = Ad("$ZodBase64URL", (t, e) => {
        e.pattern ?? (e.pattern = A5a), M4.init(t, e), t._zod.bag.contentEncoding = "base64url", t._zod.check = n => {
          bQS(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), f9p = Ad("$ZodE164", (t, e) => {
        e.pattern ?? (e.pattern = p4p), M4.init(t, e);
      }), g9p = Ad("$ZodJWT", (t, e) => {
        M4.init(t, e), t._zod.check = n => {
          yQS(n.value, e.alg) || n.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), L5a = Ad("$ZodNumber", (t, e) => {
        a$.init(t, e), t._zod.pattern = t._zod.bag.pattern ?? v4p, t._zod.parse = (n, i) => {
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
      }), v9p = Ad("$ZodNumberFormat", (t, e) => {
        k4p.init(t, e), L5a.init(t, e);
      }), _9p = Ad("$ZodBoolean", (t, e) => {
        a$.init(t, e), t._zod.pattern = _4p, t._zod.parse = (n, i) => {
          if (e.coerce) try {
            n.value = !!n.value;
          } catch {}
          const r = n.value;
          return typeof r == "boolean" || n.issues.push({
            expected: "boolean",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
        };
      }), b9p = Ad("$ZodUnknown", (t, e) => {
        a$.init(t, e), t._zod.parse = n => n;
      }), y9p = Ad("$ZodNever", (t, e) => {
        a$.init(t, e), t._zod.parse = (n, i) => (n.issues.push({
          expected: "never",
          code: "invalid_type",
          input: n.value,
          inst: t
        }), n);
      }), S9p = Ad("$ZodArray", (t, e) => {
        a$.init(t, e), t._zod.parse = (n, i) => {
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
            l instanceof Promise ? s.push(l.then(c => B4p(c, n, o))) : B4p(l, n, o);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), k9p = Ad("$ZodObject", (t, e) => {
        if (a$.init(t, e), !Object.getOwnPropertyDescriptor(e, "shape")?.get) {
          const a = e.shape;
          Object.defineProperty(e, "shape", {
            get: () => {
              const l = {
                ...a
              };
              return Object.defineProperty(e, "shape", {
                value: l
              }), l;
            }
          });
        }
        const i = v5a(() => U4p(e));
        sL(t._zod, "propValues", () => {
          const a = e.shape,
            l = {};
          for (const c in a) {
            const u = a[c]._zod;
            if (u.values) {
              l[c] ?? (l[c] = new Set());
              for (const d of u.values) l[c].add(d);
            }
          }
          return l;
        });
        const r = Qzr,
          s = e.catchall;
        let o;
        t._zod.parse = (a, l) => {
          o ?? (o = i.value);
          const c = a.value;
          if (!r(c)) return a.issues.push({
            expected: "object",
            code: "invalid_type",
            input: c,
            inst: t
          }), a;
          a.value = {};
          const u = [],
            d = o.shape;
          for (const h of o.keys) {
            const p = d[h],
              f = p._zod.optout === "optional",
              g = p._zod.run({
                value: c[h],
                issues: []
              }, l);
            g instanceof Promise ? u.push(g.then(_ => iVr(_, a, h, c, f))) : iVr(g, a, h, c, f);
          }
          return s ? j4p(u, c, a, l, i.value, t) : u.length ? Promise.all(u).then(() => a) : a;
        };
      }), w9p = Ad("$ZodObjectJIT", (t, e) => {
        k9p.init(t, e);
        const n = t._zod.parse,
          i = v5a(() => U4p(e)),
          r = h => {
            const p = new D4p(["shape", "payload", "ctx"]),
              f = i.value,
              g = S => {
                const k = LFp(S);
                return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
              };
            p.write("const input = payload.value;");
            const _ = Object.create(null);
            let b = 0;
            for (const S of f.keys) _[S] = `key_${b++}`;
            p.write("const newResult = {};");
            for (const S of f.keys) {
              const k = _[S],
                w = LFp(S),
                I = h[S]?._zod?.optout === "optional";
              p.write(`const ${k} = ${g(S)};`), I ? p.write(`
        if (${k}.issues.length) {
          if (${w} in input) {
            payload.issues = payload.issues.concat(${k}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${w}, ...iss.path] : [${w}]
            })));
          }
        }
        
        if (${k}.value === undefined) {
          if (${w} in input) {
            newResult[${w}] = undefined;
          }
        } else {
          newResult[${w}] = ${k}.value;
        }
        
      `) : p.write(`
        if (${k}.issues.length) {
          payload.issues = payload.issues.concat(${k}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${w}, ...iss.path] : [${w}]
          })));
        }
        
        if (${k}.value === undefined) {
          if (${w} in input) {
            newResult[${w}] = undefined;
          }
        } else {
          newResult[${w}] = ${k}.value;
        }
        
      `);
            }
            p.write("payload.value = newResult;"), p.write("return payload;");
            const y = p.compile();
            return (S, k) => y(h, S, k);
          };
        let s;
        const o = Qzr,
          a = !Xzr.jitless,
          c = a && BFp.value,
          u = e.catchall;
        let d;
        t._zod.parse = (h, p) => {
          d ?? (d = i.value);
          const f = h.value;
          return o(f) ? a && c && p?.async === !1 && p.jitless !== !0 ? (s || (s = r(e.shape)), h = s(h, p), u ? j4p([], f, h, p, d, t) : h) : n(h, p) : (h.issues.push({
            expected: "object",
            code: "invalid_type",
            input: f,
            inst: t
          }), h);
        };
      }), C9p = Ad("$ZodUnion", (t, e) => {
        a$.init(t, e), sL(t._zod, "optin", () => e.options.some(r => r._zod.optin === "optional") ? "optional" : void 0), sL(t._zod, "optout", () => e.options.some(r => r._zod.optout === "optional") ? "optional" : void 0), sL(t._zod, "values", () => {
          if (e.options.every(r => r._zod.values)) return new Set(e.options.flatMap(r => Array.from(r._zod.values)));
        }), sL(t._zod, "pattern", () => {
          if (e.options.every(r => r._zod.pattern)) {
            const r = e.options.map(s => s._zod.pattern);
            return new RegExp(`^(${r.map(s => b5a(s.source)).join("|")})$`);
          }
        });
        const n = e.options.length === 1,
          i = e.options[0]._zod.run;
        t._zod.parse = (r, s) => {
          if (n) return i(r, s);
          let o = !1;
          const a = [];
          for (const l of e.options) {
            const c = l._zod.run({
              value: r.value,
              issues: []
            }, s);
            if (c instanceof Promise) a.push(c), o = !0;else {
              if (c.issues.length === 0) return c;
              a.push(c);
            }
          }
          return o ? Promise.all(a).then(l => $4p(l, r, t, s)) : $4p(a, r, t, s);
        };
      }), T9p = Ad("$ZodIntersection", (t, e) => {
        a$.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value,
            s = e.left._zod.run({
              value: r,
              issues: []
            }, i),
            o = e.right._zod.run({
              value: r,
              issues: []
            }, i);
          return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([l, c]) => H4p(n, l, c)) : H4p(n, s, o);
        };
      }), E9p = Ad("$ZodEnum", (t, e) => {
        a$.init(t, e);
        const n = NFp(e.entries),
          i = new Set(n);
        t._zod.values = i, t._zod.pattern = new RegExp(`^(${n.filter(r => UFp.has(typeof r)).map(r => typeof r == "string" ? Zzr(r) : r.toString()).join("|")})$`), t._zod.parse = (r, s) => {
          const o = r.value;
          return i.has(o) || r.issues.push({
            code: "invalid_value",
            values: n,
            input: o,
            inst: t
          }), r;
        };
      }), I9p = Ad("$ZodTransform", (t, e) => {
        a$.init(t, e), t._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new f5a(t.constructor.name);
          const r = e.transform(n.value, n);
          if (i.async) return (r instanceof Promise ? r : Promise.resolve(r)).then(o => (n.value = o, n));
          if (r instanceof Promise) throw new SGt();
          return n.value = r, n;
        };
      }), O5a = Ad("$ZodOptional", (t, e) => {
        a$.init(t, e), t._zod.optin = "optional", t._zod.optout = "optional", sL(t._zod, "values", () => e.innerType._zod.values ? new Set([...e.innerType._zod.values, void 0]) : void 0), sL(t._zod, "pattern", () => {
          const n = e.innerType._zod.pattern;
          return n ? new RegExp(`^(${b5a(n.source)})?$`) : void 0;
        }), t._zod.parse = (n, i) => {
          if (e.innerType._zod.optin === "optional") {
            const r = e.innerType._zod.run(n, i);
            return r instanceof Promise ? r.then(s => W4p(s, n.value)) : W4p(r, n.value);
          }
          return n.value === void 0 ? n : e.innerType._zod.run(n, i);
        };
      }), x9p = Ad("$ZodExactOptional", (t, e) => {
        O5a.init(t, e), sL(t._zod, "values", () => e.innerType._zod.values), sL(t._zod, "pattern", () => e.innerType._zod.pattern), t._zod.parse = (n, i) => e.innerType._zod.run(n, i);
      }), A9p = Ad("$ZodNullable", (t, e) => {
        a$.init(t, e), sL(t._zod, "optin", () => e.innerType._zod.optin), sL(t._zod, "optout", () => e.innerType._zod.optout), sL(t._zod, "pattern", () => {
          const n = e.innerType._zod.pattern;
          return n ? new RegExp(`^(${b5a(n.source)}|null)$`) : void 0;
        }), sL(t._zod, "values", () => e.innerType._zod.values ? new Set([...e.innerType._zod.values, null]) : void 0), t._zod.parse = (n, i) => n.value === null ? n : e.innerType._zod.run(n, i);
      }), R9p = Ad("$ZodDefault", (t, e) => {
        a$.init(t, e), t._zod.optin = "optional", sL(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => {
          if (i.direction === "backward") return e.innerType._zod.run(n, i);
          if (n.value === void 0) return n.value = e.defaultValue, n;
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => G4p(s, e)) : G4p(r, e);
        };
      }), P9p = Ad("$ZodPrefault", (t, e) => {
        a$.init(t, e), t._zod.optin = "optional", sL(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => (i.direction === "backward" || n.value === void 0 && (n.value = e.defaultValue), e.innerType._zod.run(n, i));
      }), M9p = Ad("$ZodNonOptional", (t, e) => {
        a$.init(t, e), sL(t._zod, "values", () => {
          const n = e.innerType._zod.values;
          return n ? new Set([...n].filter(i => i !== void 0)) : void 0;
        }), t._zod.parse = (n, i) => {
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => q4p(s, t)) : q4p(r, t);
        };
      }), D9p = Ad("$ZodCatch", (t, e) => {
        a$.init(t, e), sL(t._zod, "optin", () => e.innerType._zod.optin), sL(t._zod, "optout", () => e.innerType._zod.optout), sL(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => {
          if (i.direction === "backward") return e.innerType._zod.run(n, i);
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.value, s.issues.length && (n.value = e.catchValue({
            ...n,
            error: {
              issues: s.issues.map(o => wGt(o, i, yGt()))
            },
            input: n.value
          }), n.issues = []), n)) : (n.value = r.value, r.issues.length && (n.value = e.catchValue({
            ...n,
            error: {
              issues: r.issues.map(s => wGt(s, i, yGt()))
            },
            input: n.value
          }), n.issues = []), n);
        };
      }), N9p = Ad("$ZodPipe", (t, e) => {
        a$.init(t, e), sL(t._zod, "values", () => e.in._zod.values), sL(t._zod, "optin", () => e.in._zod.optin), sL(t._zod, "optout", () => e.out._zod.optout), sL(t._zod, "propValues", () => e.in._zod.propValues), t._zod.parse = (n, i) => {
          if (i.direction === "backward") {
            const s = e.out._zod.run(n, i);
            return s instanceof Promise ? s.then(o => rVr(o, e.in, i)) : rVr(s, e.in, i);
          }
          const r = e.in._zod.run(n, i);
          return r instanceof Promise ? r.then(s => rVr(s, e.out, i)) : rVr(r, e.out, i);
        };
      }), L9p = Ad("$ZodReadonly", (t, e) => {
        a$.init(t, e), sL(t._zod, "propValues", () => e.innerType._zod.propValues), sL(t._zod, "values", () => e.innerType._zod.values), sL(t._zod, "optin", () => e.innerType?._zod?.optin), sL(t._zod, "optout", () => e.innerType?._zod?.optout), t._zod.parse = (n, i) => {
          if (i.direction === "backward") return e.innerType._zod.run(n, i);
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(z4p) : z4p(r);
        };
      }), O9p = Ad("$ZodCustom", (t, e) => {
        epe.init(t, e), a$.init(t, e), t._zod.parse = (n, i) => n, t._zod.check = n => {
          const i = n.value,
            r = e.fn(i);
          if (r instanceof Promise) return r.then(s => V4p(s, n, i, t));
          V4p(r, n, i, t);
        };
      });
    }
  }),
  SQS = L({
    "ar.js"() {
      E(), ly();
    }
  }),
  kQS = L({
    "az.js"() {
      E(), ly();
    }
  }),
  wQS = L({
    "be.js"() {
      E(), ly();
    }
  }),
  CQS = L({
    "bg.js"() {
      E(), ly();
    }
  }),
  TQS = L({
    "ca.js"() {
      E(), ly();
    }
  }),
  EQS = L({
    "cs.js"() {
      E(), ly();
    }
  }),
  IQS = L({
    "da.js"() {
      E(), ly();
    }
  }),
  xQS = L({
    "de.js"() {
      E(), ly();
    }
  }),
  AQS = L({
    "en.js"() {
      E(), ly();
    }
  }),
  RQS = L({
    "eo.js"() {
      E(), ly();
    }
  }),
  PQS = L({
    "es.js"() {
      E(), ly();
    }
  }),
  MQS = L({
    "fa.js"() {
      E(), ly();
    }
  }),
  DQS = L({
    "fi.js"() {
      E(), ly();
    }
  }),
  NQS = L({
    "fr.js"() {
      E(), ly();
    }
  }),
  LQS = L({
    "fr-CA.js"() {
      E(), ly();
    }
  }),
  OQS = L({
    "he.js"() {
      E(), ly();
    }
  }),
  FQS = L({
    "hu.js"() {
      E(), ly();
    }
  }),
  BQS = L({
    "hy.js"() {
      E(), ly();
    }
  }),
  UQS = L({
    "id.js"() {
      E(), ly();
    }
  }),
  jQS = L({
    "is.js"() {
      E(), ly();
    }
  }),
  $QS = L({
    "it.js"() {
      E(), ly();
    }
  }),
  HQS = L({
    "ja.js"() {
      E(), ly();
    }
  }),
  WQS = L({
    "ka.js"() {
      E(), ly();
    }
  }),
  F9p = L({
    "km.js"() {
      E(), ly();
    }
  }),
  GQS = L({
    "kh.js"() {
      E(), F9p();
    }
  }),
  qQS = L({
    "ko.js"() {
      E(), ly();
    }
  }),
  zQS = L({
    "lt.js"() {
      E(), ly();
    }
  }),
  VQS = L({
    "mk.js"() {
      E(), ly();
    }
  }),
  KQS = L({
    "ms.js"() {
      E(), ly();
    }
  }),
  YQS = L({
    "nl.js"() {
      E(), ly();
    }
  }),
  XQS = L({
    "no.js"() {
      E(), ly();
    }
  }),
  QQS = L({
    "ota.js"() {
      E(), ly();
    }
  }),
  ZQS = L({
    "ps.js"() {
      E(), ly();
    }
  }),
  JQS = L({
    "pl.js"() {
      E(), ly();
    }
  }),
  eZS = L({
    "pt.js"() {
      E(), ly();
    }
  }),
  tZS = L({
    "ru.js"() {
      E(), ly();
    }
  }),
  nZS = L({
    "sl.js"() {
      E(), ly();
    }
  }),
  iZS = L({
    "sv.js"() {
      E(), ly();
    }
  }),
  rZS = L({
    "ta.js"() {
      E(), ly();
    }
  }),
  sZS = L({
    "th.js"() {
      E(), ly();
    }
  }),
  oZS = L({
    "tr.js"() {
      E(), ly();
    }
  }),
  B9p = L({
    "uk.js"() {
      E(), ly();
    }
  }),
  aZS = L({
    "ua.js"() {
      E(), B9p();
    }
  }),
  lZS = L({
    "ur.js"() {
      E(), ly();
    }
  }),
  cZS = L({
    "uz.js"() {
      E(), ly();
    }
  }),
  uZS = L({
    "vi.js"() {
      E(), ly();
    }
  }),
  dZS = L({
    "zh-CN.js"() {
      E(), ly();
    }
  }),
  hZS = L({
    "zh-TW.js"() {
      E(), ly();
    }
  }),
  pZS = L({
    "yo.js"() {
      E(), ly();
    }
  }),
  mZS = L({
    "index.js"() {
      E(), SQS(), kQS(), wQS(), CQS(), TQS(), EQS(), IQS(), xQS(), AQS(), RQS(), PQS(), MQS(), DQS(), NQS(), LQS(), OQS(), FQS(), BQS(), UQS(), jQS(), $QS(), HQS(), WQS(), GQS(), F9p(), qQS(), zQS(), VQS(), KQS(), YQS(), XQS(), QQS(), ZQS(), JQS(), eZS(), tZS(), nZS(), iZS(), rZS(), sZS(), oZS(), aZS(), B9p(), lZS(), cZS(), uZS(), dZS(), hZS(), pZS();
    }
  });
function fZS() {
  return new j9p();
}
var U9p,
  gZS,
  vZS,
  j9p,
  uTn,
  aVr = L({
    "registries.js"() {
      E(), gZS = Symbol("ZodOutput"), vZS = Symbol("ZodInput"), j9p = class {
        constructor() {
          this._map = new WeakMap(), this._idmap = new Map();
        }
        add(t, ...e) {
          const n = e[0];
          return this._map.set(t, n), n && typeof n == "object" && "id" in n && this._idmap.set(n.id, t), this;
        }
        clear() {
          return this._map = new WeakMap(), this._idmap = new Map(), this;
        }
        remove(t) {
          const e = this._map.get(t);
          return e && typeof e == "object" && "id" in e && this._idmap.delete(e.id), this._map.delete(t), this;
        }
        get(t) {
          const e = t._zod.parent;
          if (e) {
            const n = {
              ...(this.get(e) ?? {})
            };
            delete n.id;
            const i = {
              ...n,
              ...this._map.get(t)
            };
            return Object.keys(i).length ? i : void 0;
          }
          return this._map.get(t);
        }
        has(t) {
          return this._map.has(t);
        }
      }, (U9p = globalThis).__zod_globalRegistry ?? (U9p.__zod_globalRegistry = fZS()), uTn = globalThis.__zod_globalRegistry;
    }
  });
function _ZS(t, e) {
  return new t({
    type: "string",
    ...U1(e)
  });
}
function bZS(t, e) {
  return new t({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function $9p(t, e) {
  return new t({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function yZS(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function SZS(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...U1(e)
  });
}
function kZS(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...U1(e)
  });
}
function wZS(t, e) {
  return new t({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...U1(e)
  });
}
function CZS(t, e) {
  return new t({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function TZS(t, e) {
  return new t({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function EZS(t, e) {
  return new t({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function IZS(t, e) {
  return new t({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function xZS(t, e) {
  return new t({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function AZS(t, e) {
  return new t({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function RZS(t, e) {
  return new t({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function PZS(t, e) {
  return new t({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function MZS(t, e) {
  return new t({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function DZS(t, e) {
  return new t({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function NZS(t, e) {
  return new t({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function LZS(t, e) {
  return new t({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function OZS(t, e) {
  return new t({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function FZS(t, e) {
  return new t({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function BZS(t, e) {
  return new t({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function UZS(t, e) {
  return new t({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...U1(e)
  });
}
function jZS(t, e) {
  return new t({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...U1(e)
  });
}
function $ZS(t, e) {
  return new t({
    type: "string",
    format: "date",
    check: "string_format",
    ...U1(e)
  });
}
function HZS(t, e) {
  return new t({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...U1(e)
  });
}
function WZS(t, e) {
  return new t({
    type: "string",
    format: "duration",
    check: "string_format",
    ...U1(e)
  });
}
function GZS(t, e) {
  return new t({
    type: "number",
    checks: [],
    ...U1(e)
  });
}
function qZS(t, e) {
  return new t({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...U1(e)
  });
}
function zZS(t, e) {
  return new t({
    type: "boolean",
    ...U1(e)
  });
}
function VZS(t) {
  return new t({
    type: "unknown"
  });
}
function KZS(t, e) {
  return new t({
    type: "never",
    ...U1(e)
  });
}
function H9p(t, e) {
  return new M5a({
    check: "less_than",
    ...U1(e),
    value: t,
    inclusive: !1
  });
}
function F5a(t, e) {
  return new M5a({
    check: "less_than",
    ...U1(e),
    value: t,
    inclusive: !0
  });
}
function W9p(t, e) {
  return new D5a({
    check: "greater_than",
    ...U1(e),
    value: t,
    inclusive: !1
  });
}
function B5a(t, e) {
  return new D5a({
    check: "greater_than",
    ...U1(e),
    value: t,
    inclusive: !0
  });
}
function G9p(t, e) {
  return new S4p({
    check: "multiple_of",
    ...U1(e),
    value: t
  });
}
function q9p(t, e) {
  return new w4p({
    check: "max_length",
    ...U1(e),
    maximum: t
  });
}
function lVr(t, e) {
  return new C4p({
    check: "min_length",
    ...U1(e),
    minimum: t
  });
}
function z9p(t, e) {
  return new T4p({
    check: "length_equals",
    ...U1(e),
    length: t
  });
}
function YZS(t, e) {
  return new E4p({
    check: "string_format",
    format: "regex",
    ...U1(e),
    pattern: t
  });
}
function XZS(t) {
  return new I4p({
    check: "string_format",
    format: "lowercase",
    ...U1(t)
  });
}
function QZS(t) {
  return new x4p({
    check: "string_format",
    format: "uppercase",
    ...U1(t)
  });
}
function ZZS(t, e) {
  return new A4p({
    check: "string_format",
    format: "includes",
    ...U1(e),
    includes: t
  });
}
function JZS(t, e) {
  return new R4p({
    check: "string_format",
    format: "starts_with",
    ...U1(e),
    prefix: t
  });
}
function eJS(t, e) {
  return new P4p({
    check: "string_format",
    format: "ends_with",
    ...U1(e),
    suffix: t
  });
}
function dTn(t) {
  return new M4p({
    check: "overwrite",
    tx: t
  });
}
function tJS(t) {
  return dTn(e => e.normalize(t));
}
function nJS() {
  return dTn(t => t.trim());
}
function iJS() {
  return dTn(t => t.toLowerCase());
}
function rJS() {
  return dTn(t => t.toUpperCase());
}
function sJS() {
  return dTn(t => sQS(t));
}
function oJS(t, e, n) {
  return new t({
    type: "array",
    element: e,
    ...U1(n)
  });
}
function aJS(t, e, n) {
  return new t({
    type: "custom",
    check: "custom",
    fn: e,
    ...U1(n)
  });
}
function lJS(t) {
  const e = cJS(n => (n.addIssue = i => {
    if (typeof i == "string") n.issues.push(Q1i(i, n.value, e._zod.def));else {
      const r = i;
      r.fatal && (r.continue = !1), r.code ?? (r.code = "custom"), r.input ?? (r.input = n.value), r.inst ?? (r.inst = e), r.continue ?? (r.continue = !e._zod.def.abort), n.issues.push(Q1i(r));
    }
  }, t(n.value, n)));
  return e;
}
function cJS(t, e) {
  const n = new epe({
    check: "custom",
    ...U1(e)
  });
  return n._zod.check = t, n;
}
var cVr = L({
  "api.js"() {
    E(), nVr(), aVr(), oVr(), ly();
  }
});
function V9p(t) {
  let e = t?.target ?? "draft-2020-12";
  return e === "draft-4" && (e = "draft-04"), e === "draft-7" && (e = "draft-07"), {
    processors: t.processors ?? {},
    metadataRegistry: t?.metadata ?? uTn,
    target: e,
    unrepresentable: t?.unrepresentable ?? "throw",
    override: t?.override ?? (() => {}),
    io: t?.io ?? "output",
    counter: 0,
    seen: new Map(),
    cycles: t?.cycles ?? "ref",
    reused: t?.reused ?? "inline",
    external: t?.external ?? void 0
  };
}
function Yne(t, e, n = {
  path: [],
  schemaPath: []
}) {
  var i;
  const r = t._zod.def,
    s = e.seen.get(t);
  if (s) return s.count++, n.schemaPath.includes(t) && (s.cycle = n.path), s.schema;
  const o = {
    schema: {},
    count: 1,
    cycle: void 0,
    path: n.path
  };
  e.seen.set(t, o);
  const a = t._zod.toJSONSchema?.();
  if (a) o.schema = a;else {
    const u = {
      ...n,
      schemaPath: [...n.schemaPath, t],
      path: n.path
    };
    if (t._zod.processJSONSchema) t._zod.processJSONSchema(e, o.schema, u);else {
      const h = o.schema,
        p = e.processors[r.type];
      if (!p) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${r.type}`);
      p(t, e, h, u);
    }
    const d = t._zod.parent;
    d && (o.ref || (o.ref = d), Yne(d, e, u), e.seen.get(d).isParent = !0);
  }
  const l = e.metadataRegistry.get(t);
  return l && Object.assign(o.schema, l), e.io === "input" && tpe(t) && (delete o.schema.examples, delete o.schema.default), e.io === "input" && o.schema._prefault && ((i = o.schema).default ?? (i.default = o.schema._prefault)), delete o.schema._prefault, e.seen.get(t).schema;
}