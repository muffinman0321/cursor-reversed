var wS,
  Ukt,
  WD,
  wqs,
  Cqs,
  Tqs,
  Eqs,
  Iqs,
  xqs,
  Aqs,
  Rqs,
  Mqs,
  Dqs,
  Pqs,
  Lqs,
  Nqs,
  Oqs,
  Fqs,
  Bqs,
  Uqs,
  $qs,
  Hqs,
  Wqs,
  Gqs,
  jqs,
  Vqs,
  qqs,
  zqs,
  bPn,
  y7i,
  yPn,
  S7i,
  Kqs,
  Yqs,
  Xqs,
  Zqs,
  Qqs,
  k7i,
  w7i,
  Jqs,
  ezs,
  C7i,
  T7i,
  tzs,
  zHt,
  nzs,
  E7i,
  izs,
  I7i,
  x7i,
  rzs,
  szs,
  A7i,
  R7i,
  ozs,
  M7i,
  SPn,
  D7i,
  P7i,
  azs,
  czs,
  lzs,
  uzs,
  L7i,
  dzs,
  N7i,
  O7i,
  hzs,
  pzs,
  mzs,
  gzs,
  fzs,
  F7i,
  Z2u = W({
    "schemas.js"() {
      I(), _qs(), uPn(), L2u(), t2u(), QVs(), Pv(), N2u(), Pv(), wS = ko("$ZodType", (e, t) => {
        var n;
        e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = yqs;
        const i = [...(e._zod.def.checks ?? [])];
        e._zod.traits.has("$ZodCheck") && i.unshift(e);
        for (const r of i) for (const s of r._zod.onattach) s(e);
        if (i.length === 0) (n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
          e._zod.run = e._zod.parse;
        });else {
          const r = (o, a, c) => {
              let l = Okt(o),
                u;
              for (const h of a) {
                if (h._zod.def.when) {
                  if (!h._zod.def.when(o)) continue;
                } else if (l) continue;
                const p = o.issues.length,
                  g = h._zod.check(o);
                if (g instanceof Promise && c?.async === !1) throw new ket();
                if (u || g instanceof Promise) u = (u ?? Promise.resolve()).then(async () => {
                  await g, o.issues.length !== p && (l || (l = Okt(o, p)));
                });else {
                  if (o.issues.length === p) continue;
                  l || (l = Okt(o, p));
                }
              }
              return u ? u.then(() => o) : o;
            },
            s = (o, a, c) => {
              if (Okt(o)) return o.aborted = !0, o;
              const l = r(a, i, c);
              if (l instanceof Promise) {
                if (c.async === !1) throw new ket();
                return l.then(u => e._zod.parse(u, c));
              }
              return e._zod.parse(l, c);
            };
          e._zod.run = (o, a) => {
            if (a.skipChecks) return e._zod.parse(o, a);
            if (a.direction === "backward") {
              const l = e._zod.parse({
                value: o.value,
                issues: []
              }, {
                ...a,
                skipChecks: !0
              });
              return l instanceof Promise ? l.then(u => s(u, o, a)) : s(l, o, a);
            }
            const c = e._zod.parse(o, a);
            if (c instanceof Promise) {
              if (a.async === !1) throw new ket();
              return c.then(l => r(l, i, a));
            }
            return r(c, i, a);
          };
        }
        wC(e, "~standard", () => ({
          validate: r => {
            try {
              const s = fPn(e, r);
              return s.success ? {
                value: s.data
              } : {
                issues: s.error?.issues
              };
            } catch {
              return n7i(e, r).then(o => o.success ? {
                value: o.data
              } : {
                issues: o.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        }));
      }), Ukt = ko("$ZodString", (e, t) => {
        wS.init(e, t), e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? jVs(e._zod.bag), e._zod.parse = (n, i) => {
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
      }), WD = ko("$ZodStringFormat", (e, t) => {
        qHt.init(e, t), Ukt.init(e, t);
      }), wqs = ko("$ZodGUID", (e, t) => {
        t.pattern ?? (t.pattern = DVs), WD.init(e, t);
      }), Cqs = ko("$ZodUUID", (e, t) => {
        if (t.version) {
          const i = {
            v1: 1,
            v2: 2,
            v3: 3,
            v4: 4,
            v5: 5,
            v6: 6,
            v7: 7,
            v8: 8
          }[t.version];
          if (i === void 0) throw new Error(`Invalid UUID version: "${t.version}"`);
          t.pattern ?? (t.pattern = Bkt(i));
        } else t.pattern ?? (t.pattern = Bkt());
        WD.init(e, t);
      }), Tqs = ko("$ZodEmail", (e, t) => {
        t.pattern ?? (t.pattern = PVs), WD.init(e, t);
      }), Eqs = ko("$ZodURL", (e, t) => {
        WD.init(e, t), e._zod.check = n => {
          try {
            const i = n.value.trim(),
              r = new URL(i);
            t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(r.hostname) || n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid hostname",
              pattern: t.hostname.source,
              input: n.value,
              inst: e,
              continue: !t.abort
            })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(r.protocol.endsWith(":") ? r.protocol.slice(0, -1) : r.protocol) || n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid protocol",
              pattern: t.protocol.source,
              input: n.value,
              inst: e,
              continue: !t.abort
            })), t.normalize ? n.value = r.href : n.value = i;
            return;
          } catch {
            n.issues.push({
              code: "invalid_format",
              format: "url",
              input: n.value,
              inst: e,
              continue: !t.abort
            });
          }
        };
      }), Iqs = ko("$ZodEmoji", (e, t) => {
        t.pattern ?? (t.pattern = n2u()), WD.init(e, t);
      }), xqs = ko("$ZodNanoID", (e, t) => {
        t.pattern ?? (t.pattern = RVs), WD.init(e, t);
      }), Aqs = ko("$ZodCUID", (e, t) => {
        t.pattern ?? (t.pattern = TVs), WD.init(e, t);
      }), Rqs = ko("$ZodCUID2", (e, t) => {
        t.pattern ?? (t.pattern = EVs), WD.init(e, t);
      }), Mqs = ko("$ZodULID", (e, t) => {
        t.pattern ?? (t.pattern = IVs), WD.init(e, t);
      }), Dqs = ko("$ZodXID", (e, t) => {
        t.pattern ?? (t.pattern = xVs), WD.init(e, t);
      }), Pqs = ko("$ZodKSUID", (e, t) => {
        t.pattern ?? (t.pattern = AVs), WD.init(e, t);
      }), Lqs = ko("$ZodISODateTime", (e, t) => {
        t.pattern ?? (t.pattern = s2u(t)), WD.init(e, t);
      }), Nqs = ko("$ZodISODate", (e, t) => {
        t.pattern ?? (t.pattern = GVs), WD.init(e, t);
      }), Oqs = ko("$ZodISOTime", (e, t) => {
        t.pattern ?? (t.pattern = r2u(t)), WD.init(e, t);
      }), Fqs = ko("$ZodISODuration", (e, t) => {
        t.pattern ?? (t.pattern = MVs), WD.init(e, t);
      }), Bqs = ko("$ZodIPv4", (e, t) => {
        t.pattern ?? (t.pattern = NVs), WD.init(e, t), e._zod.bag.format = "ipv4";
      }), Uqs = ko("$ZodIPv6", (e, t) => {
        t.pattern ?? (t.pattern = OVs), WD.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = n => {
          try {
            new URL(`http://[${n.value}]`);
          } catch {
            n.issues.push({
              code: "invalid_format",
              format: "ipv6",
              input: n.value,
              inst: e,
              continue: !t.abort
            });
          }
        };
      }), $qs = ko("$ZodMAC", (e, t) => {
        t.pattern ?? (t.pattern = FVs(t.delimiter)), WD.init(e, t), e._zod.bag.format = "mac";
      }), Hqs = ko("$ZodCIDRv4", (e, t) => {
        t.pattern ?? (t.pattern = BVs), WD.init(e, t);
      }), Wqs = ko("$ZodCIDRv6", (e, t) => {
        t.pattern ?? (t.pattern = UVs), WD.init(e, t), e._zod.check = n => {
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
              inst: e,
              continue: !t.abort
            });
          }
        };
      }), Gqs = ko("$ZodBase64", (e, t) => {
        t.pattern ?? (t.pattern = $Vs), WD.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = n => {
          Sqs(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64",
            input: n.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), jqs = ko("$ZodBase64URL", (e, t) => {
        t.pattern ?? (t.pattern = d7i), WD.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = n => {
          O2u(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: n.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), Vqs = ko("$ZodE164", (e, t) => {
        t.pattern ?? (t.pattern = HVs), WD.init(e, t);
      }), qqs = ko("$ZodJWT", (e, t) => {
        WD.init(e, t), e._zod.check = n => {
          F2u(n.value, t.alg) || n.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: n.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), zqs = ko("$ZodCustomStringFormat", (e, t) => {
        WD.init(e, t), e._zod.check = n => {
          t.fn(n.value) || n.issues.push({
            code: "invalid_format",
            format: t.format,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), bPn = ko("$ZodNumber", (e, t) => {
        wS.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? h7i, e._zod.parse = (n, i) => {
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
      }), y7i = ko("$ZodNumberFormat", (e, t) => {
        tqs.init(e, t), bPn.init(e, t);
      }), yPn = ko("$ZodBoolean", (e, t) => {
        wS.init(e, t), e._zod.pattern = zVs, e._zod.parse = (n, i) => {
          if (t.coerce) try {
            n.value = !!n.value;
          } catch {}
          const r = n.value;
          return typeof r == "boolean" || n.issues.push({
            expected: "boolean",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
        };
      }), S7i = ko("$ZodBigInt", (e, t) => {
        wS.init(e, t), e._zod.pattern = VVs, e._zod.parse = (n, i) => {
          if (t.coerce) try {
            n.value = BigInt(n.value);
          } catch {}
          return typeof n.value == "bigint" || n.issues.push({
            expected: "bigint",
            code: "invalid_type",
            input: n.value,
            inst: e
          }), n;
        };
      }), Kqs = ko("$ZodBigIntFormat", (e, t) => {
        nqs.init(e, t), S7i.init(e, t);
      }), Yqs = ko("$ZodSymbol", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          return typeof r == "symbol" || n.issues.push({
            expected: "symbol",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
        };
      }), Xqs = ko("$ZodUndefined", (e, t) => {
        wS.init(e, t), e._zod.pattern = YVs, e._zod.values = new Set([void 0]), e._zod.optin = "optional", e._zod.optout = "optional", e._zod.parse = (n, i) => {
          const r = n.value;
          return typeof r > "u" || n.issues.push({
            expected: "undefined",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
        };
      }), Zqs = ko("$ZodNull", (e, t) => {
        wS.init(e, t), e._zod.pattern = KVs, e._zod.values = new Set([null]), e._zod.parse = (n, i) => {
          const r = n.value;
          return r === null || n.issues.push({
            expected: "null",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
        };
      }), Qqs = ko("$ZodAny", (e, t) => {
        wS.init(e, t), e._zod.parse = n => n;
      }), k7i = ko("$ZodUnknown", (e, t) => {
        wS.init(e, t), e._zod.parse = n => n;
      }), w7i = ko("$ZodNever", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => (n.issues.push({
          expected: "never",
          code: "invalid_type",
          input: n.value,
          inst: e
        }), n);
      }), Jqs = ko("$ZodVoid", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          return typeof r > "u" || n.issues.push({
            expected: "void",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
        };
      }), ezs = ko("$ZodDate", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          if (t.coerce) try {
            n.value = new Date(n.value);
          } catch {}
          const r = n.value,
            s = r instanceof Date;
          return s && !Number.isNaN(r.getTime()) || n.issues.push({
            expected: "date",
            code: "invalid_type",
            input: r,
            ...(s ? {
              received: "Invalid Date"
            } : {}),
            inst: e
          }), n;
        };
      }), C7i = ko("$ZodArray", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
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
            c instanceof Promise ? s.push(c.then(l => B2u(l, n, o))) : B2u(c, n, o);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), T7i = ko("$ZodObject", (e, t) => {
        if (wS.init(e, t), !Object.getOwnPropertyDescriptor(t, "shape")?.get) {
          const a = t.shape;
          Object.defineProperty(t, "shape", {
            get: () => {
              const c = {
                ...a
              };
              return Object.defineProperty(t, "shape", {
                value: c
              }), c;
            }
          });
        }
        const i = dPn(() => U2u(t));
        wC(e._zod, "propValues", () => {
          const a = t.shape,
            c = {};
          for (const l in a) {
            const u = a[l]._zod;
            if (u.values) {
              c[l] ?? (c[l] = new Set());
              for (const h of u.values) c[l].add(h);
            }
          }
          return c;
        });
        const r = HHt,
          s = t.catchall;
        let o;
        e._zod.parse = (a, c) => {
          o ?? (o = i.value);
          const l = a.value;
          if (!r(l)) return a.issues.push({
            expected: "object",
            code: "invalid_type",
            input: l,
            inst: e
          }), a;
          a.value = {};
          const u = [],
            h = o.shape;
          for (const p of o.keys) {
            const g = h[p],
              f = g._zod.optout === "optional",
              v = g._zod.run({
                value: l[p],
                issues: []
              }, c);
            v instanceof Promise ? u.push(v.then(b => g7i(b, a, p, l, f))) : g7i(v, a, p, l, f);
          }
          return s ? $2u(u, l, a, c, i.value, e) : u.length ? Promise.all(u).then(() => a) : a;
        };
      }), tzs = ko("$ZodObjectJIT", (e, t) => {
        T7i.init(e, t);
        const n = e._zod.parse,
          i = dPn(() => U2u(t)),
          r = p => {
            const g = new bqs(["shape", "payload", "ctx"]),
              f = i.value,
              v = E => {
                const x = fVs(E);
                return `shape[${x}]._zod.run({ value: input[${x}], issues: [] }, ctx)`;
              };
            g.write("const input = payload.value;");
            const b = Object.create(null);
            let y = 0;
            for (const E of f.keys) b[E] = `key_${y++}`;
            g.write("const newResult = {};");
            for (const E of f.keys) {
              const x = b[E],
                A = fVs(E),
                D = p[E]?._zod?.optout === "optional";
              g.write(`const ${x} = ${v(E)};`), D ? g.write(`
        if (${x}.issues.length) {
          if (${A} in input) {
            payload.issues = payload.issues.concat(${x}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${A}, ...iss.path] : [${A}]
            })));
          }
        }
        
        if (${x}.value === undefined) {
          if (${A} in input) {
            newResult[${A}] = undefined;
          }
        } else {
          newResult[${A}] = ${x}.value;
        }
        
      `) : g.write(`
        if (${x}.issues.length) {
          payload.issues = payload.issues.concat(${x}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${A}, ...iss.path] : [${A}]
          })));
        }
        
        if (${x}.value === undefined) {
          if (${A} in input) {
            newResult[${A}] = undefined;
          }
        } else {
          newResult[${A}] = ${x}.value;
        }
        
      `);
            }
            g.write("payload.value = newResult;"), g.write("return payload;");
            const w = g.compile();
            return (E, x) => w(p, E, x);
          };
        let s;
        const o = HHt,
          a = !lPn.jitless,
          l = a && _Vs.value,
          u = t.catchall;
        let h;
        e._zod.parse = (p, g) => {
          h ?? (h = i.value);
          const f = p.value;
          return o(f) ? a && l && g?.async === !1 && g.jitless !== !0 ? (s || (s = r(t.shape)), p = s(p, g), u ? $2u([], f, p, g, h, e) : p) : n(p, g) : (p.issues.push({
            expected: "object",
            code: "invalid_type",
            input: f,
            inst: e
          }), p);
        };
      }), zHt = ko("$ZodUnion", (e, t) => {
        wS.init(e, t), wC(e._zod, "optin", () => t.options.some(r => r._zod.optin === "optional") ? "optional" : void 0), wC(e._zod, "optout", () => t.options.some(r => r._zod.optout === "optional") ? "optional" : void 0), wC(e._zod, "values", () => {
          if (t.options.every(r => r._zod.values)) return new Set(t.options.flatMap(r => Array.from(r._zod.values)));
        }), wC(e._zod, "pattern", () => {
          if (t.options.every(r => r._zod.pattern)) {
            const r = t.options.map(s => s._zod.pattern);
            return new RegExp(`^(${r.map(s => X8i(s.source)).join("|")})$`);
          }
        });
        const n = t.options.length === 1,
          i = t.options[0]._zod.run;
        e._zod.parse = (r, s) => {
          if (n) return i(r, s);
          let o = !1;
          const a = [];
          for (const c of t.options) {
            const l = c._zod.run({
              value: r.value,
              issues: []
            }, s);
            if (l instanceof Promise) a.push(l), o = !0;else {
              if (l.issues.length === 0) return l;
              a.push(l);
            }
          }
          return o ? Promise.all(a).then(c => H2u(c, r, e, s)) : H2u(a, r, e, s);
        };
      }), nzs = ko("$ZodXor", (e, t) => {
        zHt.init(e, t), t.inclusive = !1;
        const n = t.options.length === 1,
          i = t.options[0]._zod.run;
        e._zod.parse = (r, s) => {
          if (n) return i(r, s);
          let o = !1;
          const a = [];
          for (const c of t.options) {
            const l = c._zod.run({
              value: r.value,
              issues: []
            }, s);
            l instanceof Promise ? (a.push(l), o = !0) : a.push(l);
          }
          return o ? Promise.all(a).then(c => W2u(c, r, e, s)) : W2u(a, r, e, s);
        };
      }), E7i = ko("$ZodDiscriminatedUnion", (e, t) => {
        t.inclusive = !1, zHt.init(e, t);
        const n = e._zod.parse;
        wC(e._zod, "propValues", () => {
          const r = {};
          for (const s of t.options) {
            const o = s._zod.propValues;
            if (!o || Object.keys(o).length === 0) throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(s)}"`);
            for (const [a, c] of Object.entries(o)) {
              r[a] || (r[a] = new Set());
              for (const l of c) r[a].add(l);
            }
          }
          return r;
        });
        const i = dPn(() => {
          const r = t.options,
            s = new Map();
          for (const o of r) {
            const a = o._zod.propValues?.[t.discriminator];
            if (!a || a.size === 0) throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(o)}"`);
            for (const c of a) {
              if (s.has(c)) throw new Error(`Duplicate discriminator value "${String(c)}"`);
              s.set(c, o);
            }
          }
          return s;
        });
        e._zod.parse = (r, s) => {
          const o = r.value;
          if (!HHt(o)) return r.issues.push({
            code: "invalid_type",
            expected: "object",
            input: o,
            inst: e
          }), r;
          const a = i.value.get(o?.[t.discriminator]);
          return a ? a._zod.run(r, s) : t.unionFallback ? n(r, s) : (r.issues.push({
            code: "invalid_union",
            errors: [],
            note: "No matching discriminator",
            discriminator: t.discriminator,
            input: o,
            path: [t.discriminator],
            inst: e
          }), r);
        };
      }), izs = ko("$ZodIntersection", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value,
            s = t.left._zod.run({
              value: r,
              issues: []
            }, i),
            o = t.right._zod.run({
              value: r,
              issues: []
            }, i);
          return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([c, l]) => G2u(n, c, l)) : G2u(n, s, o);
        };
      }), I7i = ko("$ZodTuple", (e, t) => {
        wS.init(e, t);
        const n = t.items;
        e._zod.parse = (i, r) => {
          const s = i.value;
          if (!Array.isArray(s)) return i.issues.push({
            input: s,
            inst: e,
            expected: "tuple",
            code: "invalid_type"
          }), i;
          i.value = [];
          const o = [],
            a = [...n].reverse().findIndex(u => u._zod.optin !== "optional"),
            c = a === -1 ? 0 : n.length - a;
          if (!t.rest) {
            const u = s.length > n.length,
              h = s.length < c - 1;
            if (u || h) return i.issues.push({
              ...(u ? {
                code: "too_big",
                maximum: n.length,
                inclusive: !0
              } : {
                code: "too_small",
                minimum: n.length
              }),
              input: s,
              inst: e,
              origin: "array"
            }), i;
          }
          let l = -1;
          for (const u of n) {
            if (l++, l >= s.length && l >= c) continue;
            const h = u._zod.run({
              value: s[l],
              issues: []
            }, r);
            h instanceof Promise ? o.push(h.then(p => f7i(p, i, l))) : f7i(h, i, l);
          }
          if (t.rest) {
            const u = s.slice(n.length);
            for (const h of u) {
              l++;
              const p = t.rest._zod.run({
                value: h,
                issues: []
              }, r);
              p instanceof Promise ? o.push(p.then(g => f7i(g, i, l))) : f7i(p, i, l);
            }
          }
          return o.length ? Promise.all(o).then(() => i) : i;
        };
      }), x7i = ko("$ZodRecord", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          if (!Nkt(r)) return n.issues.push({
            expected: "record",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
          const s = [],
            o = t.keyType._zod.values;
          if (o) {
            n.value = {};
            const a = new Set();
            for (const l of o) if (typeof l == "string" || typeof l == "number" || typeof l == "symbol") {
              a.add(typeof l == "number" ? l.toString() : l);
              const u = t.valueType._zod.run({
                value: r[l],
                issues: []
              }, i);
              u instanceof Promise ? s.push(u.then(h => {
                h.issues.length && n.issues.push(...q1e(l, h.issues)), n.value[l] = h.value;
              })) : (u.issues.length && n.issues.push(...q1e(l, u.issues)), n.value[l] = u.value);
            }
            let c;
            for (const l in r) a.has(l) || (c = c ?? [], c.push(l));
            c && c.length > 0 && n.issues.push({
              code: "unrecognized_keys",
              input: r,
              inst: e,
              keys: c
            });
          } else {
            n.value = {};
            for (const a of Reflect.ownKeys(r)) {
              if (a === "__proto__") continue;
              let c = t.keyType._zod.run({
                value: a,
                issues: []
              }, i);
              if (c instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              if (typeof a == "string" && h7i.test(a) && c.issues.length) {
                const h = t.keyType._zod.run({
                  value: Number(a),
                  issues: []
                }, i);
                if (h instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
                h.issues.length === 0 && (c = h);
              }
              if (c.issues.length) {
                t.mode === "loose" ? n.value[a] = r[a] : n.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: c.issues.map(h => nbe(h, i, eZ())),
                  input: a,
                  path: [a],
                  inst: e
                });
                continue;
              }
              const u = t.valueType._zod.run({
                value: r[a],
                issues: []
              }, i);
              u instanceof Promise ? s.push(u.then(h => {
                h.issues.length && n.issues.push(...q1e(a, h.issues)), n.value[c.value] = h.value;
              })) : (u.issues.length && n.issues.push(...q1e(a, u.issues)), n.value[c.value] = u.value);
            }
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), rzs = ko("$ZodMap", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          if (!(r instanceof Map)) return n.issues.push({
            expected: "map",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
          const s = [];
          n.value = new Map();
          for (const [o, a] of r) {
            const c = t.keyType._zod.run({
                value: o,
                issues: []
              }, i),
              l = t.valueType._zod.run({
                value: a,
                issues: []
              }, i);
            c instanceof Promise || l instanceof Promise ? s.push(Promise.all([c, l]).then(([u, h]) => {
              j2u(u, h, n, o, r, e, i);
            })) : j2u(c, l, n, o, r, e, i);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), szs = ko("$ZodSet", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          if (!(r instanceof Set)) return n.issues.push({
            input: r,
            inst: e,
            expected: "set",
            code: "invalid_type"
          }), n;
          const s = [];
          n.value = new Set();
          for (const o of r) {
            const a = t.valueType._zod.run({
              value: o,
              issues: []
            }, i);
            a instanceof Promise ? s.push(a.then(c => V2u(c, n))) : V2u(a, n);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), A7i = ko("$ZodEnum", (e, t) => {
        wS.init(e, t);
        const n = gVs(t.entries),
          i = new Set(n);
        e._zod.values = i, e._zod.pattern = new RegExp(`^(${n.filter(r => pPn.has(typeof r)).map(r => typeof r == "string" ? e8e(r) : r.toString()).join("|")})$`), e._zod.parse = (r, s) => {
          const o = r.value;
          return i.has(o) || r.issues.push({
            code: "invalid_value",
            values: n,
            input: o,
            inst: e
          }), r;
        };
      }), R7i = ko("$ZodLiteral", (e, t) => {
        if (wS.init(e, t), t.values.length === 0) throw new Error("Cannot create literal schema with no valid values");
        const n = new Set(t.values);
        e._zod.values = n, e._zod.pattern = new RegExp(`^(${t.values.map(i => typeof i == "string" ? e8e(i) : i ? e8e(i.toString()) : String(i)).join("|")})$`), e._zod.parse = (i, r) => {
          const s = i.value;
          return n.has(s) || i.issues.push({
            code: "invalid_value",
            values: t.values,
            input: s,
            inst: e
          }), i;
        };
      }), ozs = ko("$ZodFile", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          const r = n.value;
          return r instanceof File || n.issues.push({
            expected: "file",
            code: "invalid_type",
            input: r,
            inst: e
          }), n;
        };
      }), M7i = ko("$ZodTransform", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new cPn(e.constructor.name);
          const r = t.transform(n.value, n);
          if (i.async) return (r instanceof Promise ? r : Promise.resolve(r)).then(o => (n.value = o, n));
          if (r instanceof Promise) throw new ket();
          return n.value = r, n;
        };
      }), SPn = ko("$ZodOptional", (e, t) => {
        wS.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", wC(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0), wC(e._zod, "pattern", () => {
          const n = t.innerType._zod.pattern;
          return n ? new RegExp(`^(${X8i(n.source)})?$`) : void 0;
        }), e._zod.parse = (n, i) => {
          if (t.innerType._zod.optin === "optional") {
            const r = t.innerType._zod.run(n, i);
            return r instanceof Promise ? r.then(s => q2u(s, n.value)) : q2u(r, n.value);
          }
          return n.value === void 0 ? n : t.innerType._zod.run(n, i);
        };
      }), D7i = ko("$ZodExactOptional", (e, t) => {
        SPn.init(e, t), wC(e._zod, "values", () => t.innerType._zod.values), wC(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (n, i) => t.innerType._zod.run(n, i);
      }), P7i = ko("$ZodNullable", (e, t) => {
        wS.init(e, t), wC(e._zod, "optin", () => t.innerType._zod.optin), wC(e._zod, "optout", () => t.innerType._zod.optout), wC(e._zod, "pattern", () => {
          const n = t.innerType._zod.pattern;
          return n ? new RegExp(`^(${X8i(n.source)}|null)$`) : void 0;
        }), wC(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (n, i) => n.value === null ? n : t.innerType._zod.run(n, i);
      }), azs = ko("$ZodDefault", (e, t) => {
        wS.init(e, t), e._zod.optin = "optional", wC(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, i) => {
          if (i.direction === "backward") return t.innerType._zod.run(n, i);
          if (n.value === void 0) return n.value = t.defaultValue, n;
          const r = t.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => z2u(s, t)) : z2u(r, t);
        };
      }), czs = ko("$ZodPrefault", (e, t) => {
        wS.init(e, t), e._zod.optin = "optional", wC(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, i) => (i.direction === "backward" || n.value === void 0 && (n.value = t.defaultValue), t.innerType._zod.run(n, i));
      }), lzs = ko("$ZodNonOptional", (e, t) => {
        wS.init(e, t), wC(e._zod, "values", () => {
          const n = t.innerType._zod.values;
          return n ? new Set([...n].filter(i => i !== void 0)) : void 0;
        }), e._zod.parse = (n, i) => {
          const r = t.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => K2u(s, e)) : K2u(r, e);
        };
      }), uzs = ko("$ZodSuccess", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new cPn("ZodSuccess");
          const r = t.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.issues.length === 0, n)) : (n.value = r.issues.length === 0, n);
        };
      }), L7i = ko("$ZodCatch", (e, t) => {
        wS.init(e, t), wC(e._zod, "optin", () => t.innerType._zod.optin), wC(e._zod, "optout", () => t.innerType._zod.optout), wC(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (n, i) => {
          if (i.direction === "backward") return t.innerType._zod.run(n, i);
          const r = t.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.value, s.issues.length && (n.value = t.catchValue({
            ...n,
            error: {
              issues: s.issues.map(o => nbe(o, i, eZ()))
            },
            input: n.value
          }), n.issues = []), n)) : (n.value = r.value, r.issues.length && (n.value = t.catchValue({
            ...n,
            error: {
              issues: r.issues.map(s => nbe(s, i, eZ()))
            },
            input: n.value
          }), n.issues = []), n);
        };
      }), dzs = ko("$ZodNaN", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => ((typeof n.value != "number" || !Number.isNaN(n.value)) && n.issues.push({
          input: n.value,
          inst: e,
          expected: "nan",
          code: "invalid_type"
        }), n);
      }), N7i = ko("$ZodPipe", (e, t) => {
        wS.init(e, t), wC(e._zod, "values", () => t.in._zod.values), wC(e._zod, "optin", () => t.in._zod.optin), wC(e._zod, "optout", () => t.out._zod.optout), wC(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (n, i) => {
          if (i.direction === "backward") {
            const s = t.out._zod.run(n, i);
            return s instanceof Promise ? s.then(o => v7i(o, t.in, i)) : v7i(s, t.in, i);
          }
          const r = t.in._zod.run(n, i);
          return r instanceof Promise ? r.then(s => v7i(s, t.out, i)) : v7i(r, t.out, i);
        };
      }), O7i = ko("$ZodCodec", (e, t) => {
        wS.init(e, t), wC(e._zod, "values", () => t.in._zod.values), wC(e._zod, "optin", () => t.in._zod.optin), wC(e._zod, "optout", () => t.out._zod.optout), wC(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (n, i) => {
          if ((i.direction || "forward") === "forward") {
            const s = t.in._zod.run(n, i);
            return s instanceof Promise ? s.then(o => _7i(o, t, i)) : _7i(s, t, i);
          } else {
            const s = t.out._zod.run(n, i);
            return s instanceof Promise ? s.then(o => _7i(o, t, i)) : _7i(s, t, i);
          }
        };
      }), hzs = ko("$ZodReadonly", (e, t) => {
        wS.init(e, t), wC(e._zod, "propValues", () => t.innerType._zod.propValues), wC(e._zod, "values", () => t.innerType._zod.values), wC(e._zod, "optin", () => t.innerType?._zod?.optin), wC(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (n, i) => {
          if (i.direction === "backward") return t.innerType._zod.run(n, i);
          const r = t.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(Y2u) : Y2u(r);
        };
      }), pzs = ko("$ZodTemplateLiteral", (e, t) => {
        wS.init(e, t);
        const n = [];
        for (const i of t.parts) if (typeof i == "object" && i !== null) {
          if (!i._zod.pattern) throw new Error(`Invalid template literal part, no pattern found: ${[...i._zod.traits].shift()}`);
          const r = i._zod.pattern instanceof RegExp ? i._zod.pattern.source : i._zod.pattern;
          if (!r) throw new Error(`Invalid template literal part: ${i._zod.traits}`);
          const s = r.startsWith("^") ? 1 : 0,
            o = r.endsWith("$") ? r.length - 1 : r.length;
          n.push(r.slice(s, o));
        } else if (i === null || bVs.has(typeof i)) n.push(e8e(`${i}`));else throw new Error(`Invalid template literal part: ${i}`);
        e._zod.pattern = new RegExp(`^${n.join("")}$`), e._zod.parse = (i, r) => typeof i.value != "string" ? (i.issues.push({
          input: i.value,
          inst: e,
          expected: "string",
          code: "invalid_type"
        }), i) : (e._zod.pattern.lastIndex = 0, e._zod.pattern.test(i.value) || i.issues.push({
          input: i.value,
          inst: e,
          code: "invalid_format",
          format: t.format ?? "template_literal",
          pattern: e._zod.pattern.source
        }), i);
      }), mzs = ko("$ZodFunction", (e, t) => (wS.init(e, t), e._def = t, e._zod.def = t, e.implement = n => {
        if (typeof n != "function") throw new Error("implement() must be called with a function");
        return function (...i) {
          const r = e._def.input ? mPn(e._def.input, i) : i,
            s = Reflect.apply(n, this, r);
          return e._def.output ? mPn(e._def.output, s) : s;
        };
      }, e.implementAsync = n => {
        if (typeof n != "function") throw new Error("implementAsync() must be called with a function");
        return async function (...i) {
          const r = e._def.input ? await gPn(e._def.input, i) : i,
            s = await Reflect.apply(n, this, r);
          return e._def.output ? await gPn(e._def.output, s) : s;
        };
      }, e._zod.parse = (n, i) => typeof n.value != "function" ? (n.issues.push({
        code: "invalid_type",
        expected: "function",
        input: n.value,
        inst: e
      }), n) : (e._def.output && e._def.output._zod.def.type === "promise" ? n.value = e.implementAsync(n.value) : n.value = e.implement(n.value), n), e.input = (...n) => {
        const i = e.constructor;
        return Array.isArray(n[0]) ? new i({
          type: "function",
          input: new I7i({
            type: "tuple",
            items: n[0],
            rest: n[1]
          }),
          output: e._def.output
        }) : new i({
          type: "function",
          input: n[0],
          output: e._def.output
        });
      }, e.output = n => {
        const i = e.constructor;
        return new i({
          type: "function",
          input: e._def.input,
          output: n
        });
      }, e)), gzs = ko("$ZodPromise", (e, t) => {
        wS.init(e, t), e._zod.parse = (n, i) => Promise.resolve(n.value).then(r => t.innerType._zod.run({
          value: r,
          issues: []
        }, i));
      }), fzs = ko("$ZodLazy", (e, t) => {
        wS.init(e, t), wC(e._zod, "innerType", () => t.getter()), wC(e._zod, "pattern", () => e._zod.innerType?._zod?.pattern), wC(e._zod, "propValues", () => e._zod.innerType?._zod?.propValues), wC(e._zod, "optin", () => e._zod.innerType?._zod?.optin ?? void 0), wC(e._zod, "optout", () => e._zod.innerType?._zod?.optout ?? void 0), e._zod.parse = (n, i) => e._zod.innerType._zod.run(n, i);
      }), F7i = ko("$ZodCustom", (e, t) => {
        M2.init(e, t), wS.init(e, t), e._zod.parse = (n, i) => n, e._zod.check = n => {
          const i = n.value,
            r = t.fn(i);
          if (r instanceof Promise) return r.then(s => X2u(s, n, i, e));
          X2u(r, n, i, e);
        };
      });
    }
  });