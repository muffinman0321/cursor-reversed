var z0,
  j9t,
  eO,
  COo,
  TOo,
  EOo,
  IOo,
  xOo,
  AOo,
  ROo,
  POo,
  MOo,
  DOo,
  NOo,
  LOo,
  OOo,
  FOo,
  BOo,
  UOo,
  jOo,
  $Oo,
  HOo,
  WOo,
  GOo,
  qOo,
  zOo,
  VOo,
  KOo,
  Lti,
  MSr,
  Oti,
  DSr,
  YOo,
  XOo,
  QOo,
  ZOo,
  JOo,
  NSr,
  LSr,
  e6o,
  t6o,
  OSr,
  FSr,
  n6o,
  $mn,
  i6o,
  BSr,
  r6o,
  USr,
  jSr,
  s6o,
  o6o,
  $Sr,
  HSr,
  a6o,
  WSr,
  Fti,
  GSr,
  qSr,
  l6o,
  c6o,
  u6o,
  d6o,
  zSr,
  h6o,
  VSr,
  KSr,
  p6o,
  m6o,
  f6o,
  g6o,
  v6o,
  YSr,
  Rkd = L({
    "schemas.js"() {
      E(), bOo(), Eti(), pkd(), NSd(), JLo(), Sy(), mkd(), Sy(), z0 = Na("$ZodType", (t, e) => {
        var n;
        t ?? (t = {}), t._zod.def = e, t._zod.bag = t._zod.bag || {}, t._zod.version = SOo;
        const i = [...(t._zod.def.checks ?? [])];
        t._zod.traits.has("$ZodCheck") && i.unshift(t);
        for (const r of i) for (const s of r._zod.onattach) s(t);
        if (i.length === 0) (n = t._zod).deferred ?? (n.deferred = []), t._zod.deferred?.push(() => {
          t._zod.run = t._zod.parse;
        });else {
          const r = (o, a, l) => {
              let c = F9t(o),
                u;
              for (const d of a) {
                if (d._zod.def.when) {
                  if (!d._zod.def.when(o)) continue;
                } else if (c) continue;
                const h = o.issues.length,
                  p = d._zod.check(o);
                if (p instanceof Promise && l?.async === !1) throw new Cbt();
                if (u || p instanceof Promise) u = (u ?? Promise.resolve()).then(async () => {
                  await p, o.issues.length !== h && (c || (c = F9t(o, h)));
                });else {
                  if (o.issues.length === h) continue;
                  c || (c = F9t(o, h));
                }
              }
              return u ? u.then(() => o) : o;
            },
            s = (o, a, l) => {
              if (F9t(o)) return o.aborted = !0, o;
              const c = r(a, i, l);
              if (c instanceof Promise) {
                if (l.async === !1) throw new Cbt();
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
              if (a.async === !1) throw new Cbt();
              return l.then(c => r(c, i, a));
            }
            return r(l, i, a);
          };
        }
        vE(t, "~standard", () => ({
          validate: r => {
            try {
              const s = Mti(t, r);
              return s.success ? {
                value: s.data
              } : {
                issues: s.error?.issues
              };
            } catch {
              return mSr(t, r).then(o => o.success ? {
                value: o.data
              } : {
                issues: o.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        }));
      }), j9t = Na("$ZodString", (t, e) => {
        z0.init(t, e), t._zod.pattern = [...(t?._zod.bag?.patterns ?? [])].pop() ?? qLo(t._zod.bag), t._zod.parse = (n, i) => {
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
      }), eO = Na("$ZodStringFormat", (t, e) => {
        jmn.init(t, e), j9t.init(t, e);
      }), COo = Na("$ZodGUID", (t, e) => {
        e.pattern ?? (e.pattern = DLo), eO.init(t, e);
      }), TOo = Na("$ZodUUID", (t, e) => {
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
          e.pattern ?? (e.pattern = U9t(i));
        } else e.pattern ?? (e.pattern = U9t());
        eO.init(t, e);
      }), EOo = Na("$ZodEmail", (t, e) => {
        e.pattern ?? (e.pattern = NLo), eO.init(t, e);
      }), IOo = Na("$ZodURL", (t, e) => {
        eO.init(t, e), t._zod.check = n => {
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
      }), xOo = Na("$ZodEmoji", (t, e) => {
        e.pattern ?? (e.pattern = LSd()), eO.init(t, e);
      }), AOo = Na("$ZodNanoID", (t, e) => {
        e.pattern ?? (e.pattern = PLo), eO.init(t, e);
      }), ROo = Na("$ZodCUID", (t, e) => {
        e.pattern ?? (e.pattern = ELo), eO.init(t, e);
      }), POo = Na("$ZodCUID2", (t, e) => {
        e.pattern ?? (e.pattern = ILo), eO.init(t, e);
      }), MOo = Na("$ZodULID", (t, e) => {
        e.pattern ?? (e.pattern = xLo), eO.init(t, e);
      }), DOo = Na("$ZodXID", (t, e) => {
        e.pattern ?? (e.pattern = ALo), eO.init(t, e);
      }), NOo = Na("$ZodKSUID", (t, e) => {
        e.pattern ?? (e.pattern = RLo), eO.init(t, e);
      }), LOo = Na("$ZodISODateTime", (t, e) => {
        e.pattern ?? (e.pattern = BSd(e)), eO.init(t, e);
      }), OOo = Na("$ZodISODate", (t, e) => {
        e.pattern ?? (e.pattern = GLo), eO.init(t, e);
      }), FOo = Na("$ZodISOTime", (t, e) => {
        e.pattern ?? (e.pattern = FSd(e)), eO.init(t, e);
      }), BOo = Na("$ZodISODuration", (t, e) => {
        e.pattern ?? (e.pattern = MLo), eO.init(t, e);
      }), UOo = Na("$ZodIPv4", (t, e) => {
        e.pattern ?? (e.pattern = OLo), eO.init(t, e), t._zod.bag.format = "ipv4";
      }), jOo = Na("$ZodIPv6", (t, e) => {
        e.pattern ?? (e.pattern = FLo), eO.init(t, e), t._zod.bag.format = "ipv6", t._zod.check = n => {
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
      }), $Oo = Na("$ZodMAC", (t, e) => {
        e.pattern ?? (e.pattern = BLo(e.delimiter)), eO.init(t, e), t._zod.bag.format = "mac";
      }), HOo = Na("$ZodCIDRv4", (t, e) => {
        e.pattern ?? (e.pattern = ULo), eO.init(t, e);
      }), WOo = Na("$ZodCIDRv6", (t, e) => {
        e.pattern ?? (e.pattern = jLo), eO.init(t, e), t._zod.check = n => {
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
      }), GOo = Na("$ZodBase64", (t, e) => {
        e.pattern ?? (e.pattern = $Lo), eO.init(t, e), t._zod.bag.contentEncoding = "base64", t._zod.check = n => {
          kOo(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64",
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), qOo = Na("$ZodBase64URL", (t, e) => {
        e.pattern ?? (e.pattern = wSr), eO.init(t, e), t._zod.bag.contentEncoding = "base64url", t._zod.check = n => {
          fkd(n.value) || n.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), zOo = Na("$ZodE164", (t, e) => {
        e.pattern ?? (e.pattern = HLo), eO.init(t, e);
      }), VOo = Na("$ZodJWT", (t, e) => {
        eO.init(t, e), t._zod.check = n => {
          gkd(n.value, e.alg) || n.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), KOo = Na("$ZodCustomStringFormat", (t, e) => {
        eO.init(t, e), t._zod.check = n => {
          e.fn(n.value) || n.issues.push({
            code: "invalid_format",
            format: e.format,
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), Lti = Na("$ZodNumber", (t, e) => {
        z0.init(t, e), t._zod.pattern = t._zod.bag.pattern ?? CSr, t._zod.parse = (n, i) => {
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
      }), MSr = Na("$ZodNumberFormat", (t, e) => {
        nOo.init(t, e), Lti.init(t, e);
      }), Oti = Na("$ZodBoolean", (t, e) => {
        z0.init(t, e), t._zod.pattern = KLo, t._zod.parse = (n, i) => {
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
      }), DSr = Na("$ZodBigInt", (t, e) => {
        z0.init(t, e), t._zod.pattern = zLo, t._zod.parse = (n, i) => {
          if (e.coerce) try {
            n.value = BigInt(n.value);
          } catch {}
          return typeof n.value == "bigint" || n.issues.push({
            expected: "bigint",
            code: "invalid_type",
            input: n.value,
            inst: t
          }), n;
        };
      }), YOo = Na("$ZodBigIntFormat", (t, e) => {
        iOo.init(t, e), DSr.init(t, e);
      }), XOo = Na("$ZodSymbol", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          return typeof r == "symbol" || n.issues.push({
            expected: "symbol",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
        };
      }), QOo = Na("$ZodUndefined", (t, e) => {
        z0.init(t, e), t._zod.pattern = XLo, t._zod.values = new Set([void 0]), t._zod.optin = "optional", t._zod.optout = "optional", t._zod.parse = (n, i) => {
          const r = n.value;
          return typeof r > "u" || n.issues.push({
            expected: "undefined",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
        };
      }), ZOo = Na("$ZodNull", (t, e) => {
        z0.init(t, e), t._zod.pattern = YLo, t._zod.values = new Set([null]), t._zod.parse = (n, i) => {
          const r = n.value;
          return r === null || n.issues.push({
            expected: "null",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
        };
      }), JOo = Na("$ZodAny", (t, e) => {
        z0.init(t, e), t._zod.parse = n => n;
      }), NSr = Na("$ZodUnknown", (t, e) => {
        z0.init(t, e), t._zod.parse = n => n;
      }), LSr = Na("$ZodNever", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => (n.issues.push({
          expected: "never",
          code: "invalid_type",
          input: n.value,
          inst: t
        }), n);
      }), e6o = Na("$ZodVoid", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          return typeof r > "u" || n.issues.push({
            expected: "void",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
        };
      }), t6o = Na("$ZodDate", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          if (e.coerce) try {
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
            inst: t
          }), n;
        };
      }), OSr = Na("$ZodArray", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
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
            l instanceof Promise ? s.push(l.then(c => vkd(c, n, o))) : vkd(l, n, o);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), FSr = Na("$ZodObject", (t, e) => {
        if (z0.init(t, e), !Object.getOwnPropertyDescriptor(e, "shape")?.get) {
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
        const i = Iti(() => _kd(e));
        vE(t._zod, "propValues", () => {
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
        const r = Lmn,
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
            g instanceof Promise ? u.push(g.then(_ => ISr(_, a, h, c, f))) : ISr(g, a, h, c, f);
          }
          return s ? bkd(u, c, a, l, i.value, t) : u.length ? Promise.all(u).then(() => a) : a;
        };
      }), n6o = Na("$ZodObjectJIT", (t, e) => {
        FSr.init(t, e);
        const n = t._zod.parse,
          i = Iti(() => _kd(e)),
          r = h => {
            const p = new yOo(["shape", "payload", "ctx"]),
              f = i.value,
              g = S => {
                const k = vLo(S);
                return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
              };
            p.write("const input = payload.value;");
            const _ = Object.create(null);
            let b = 0;
            for (const S of f.keys) _[S] = `key_${b++}`;
            p.write("const newResult = {};");
            for (const S of f.keys) {
              const k = _[S],
                w = vLo(S),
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
        const o = Lmn,
          a = !Tti.jitless,
          c = a && bLo.value,
          u = e.catchall;
        let d;
        t._zod.parse = (h, p) => {
          d ?? (d = i.value);
          const f = h.value;
          return o(f) ? a && c && p?.async === !1 && p.jitless !== !0 ? (s || (s = r(e.shape)), h = s(h, p), u ? bkd([], f, h, p, d, t) : h) : n(h, p) : (h.issues.push({
            expected: "object",
            code: "invalid_type",
            input: f,
            inst: t
          }), h);
        };
      }), $mn = Na("$ZodUnion", (t, e) => {
        z0.init(t, e), vE(t._zod, "optin", () => e.options.some(r => r._zod.optin === "optional") ? "optional" : void 0), vE(t._zod, "optout", () => e.options.some(r => r._zod.optout === "optional") ? "optional" : void 0), vE(t._zod, "values", () => {
          if (e.options.every(r => r._zod.values)) return new Set(e.options.flatMap(r => Array.from(r._zod.values)));
        }), vE(t._zod, "pattern", () => {
          if (e.options.every(r => r._zod.pattern)) {
            const r = e.options.map(s => s._zod.pattern);
            return new RegExp(`^(${r.map(s => lSr(s.source)).join("|")})$`);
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
          return o ? Promise.all(a).then(l => ykd(l, r, t, s)) : ykd(a, r, t, s);
        };
      }), i6o = Na("$ZodXor", (t, e) => {
        $mn.init(t, e), e.inclusive = !1;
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
            c instanceof Promise ? (a.push(c), o = !0) : a.push(c);
          }
          return o ? Promise.all(a).then(l => Skd(l, r, t, s)) : Skd(a, r, t, s);
        };
      }), BSr = Na("$ZodDiscriminatedUnion", (t, e) => {
        e.inclusive = !1, $mn.init(t, e);
        const n = t._zod.parse;
        vE(t._zod, "propValues", () => {
          const r = {};
          for (const s of e.options) {
            const o = s._zod.propValues;
            if (!o || Object.keys(o).length === 0) throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(s)}"`);
            for (const [a, l] of Object.entries(o)) {
              r[a] || (r[a] = new Set());
              for (const c of l) r[a].add(c);
            }
          }
          return r;
        });
        const i = Iti(() => {
          const r = e.options,
            s = new Map();
          for (const o of r) {
            const a = o._zod.propValues?.[e.discriminator];
            if (!a || a.size === 0) throw new Error(`Invalid discriminated union option at index "${e.options.indexOf(o)}"`);
            for (const l of a) {
              if (s.has(l)) throw new Error(`Duplicate discriminator value "${String(l)}"`);
              s.set(l, o);
            }
          }
          return s;
        });
        t._zod.parse = (r, s) => {
          const o = r.value;
          if (!Lmn(o)) return r.issues.push({
            code: "invalid_type",
            expected: "object",
            input: o,
            inst: t
          }), r;
          const a = i.value.get(o?.[e.discriminator]);
          return a ? a._zod.run(r, s) : e.unionFallback ? n(r, s) : (r.issues.push({
            code: "invalid_union",
            errors: [],
            note: "No matching discriminator",
            discriminator: e.discriminator,
            input: o,
            path: [e.discriminator],
            inst: t
          }), r);
        };
      }), r6o = Na("$ZodIntersection", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value,
            s = e.left._zod.run({
              value: r,
              issues: []
            }, i),
            o = e.right._zod.run({
              value: r,
              issues: []
            }, i);
          return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([l, c]) => kkd(n, l, c)) : kkd(n, s, o);
        };
      }), USr = Na("$ZodTuple", (t, e) => {
        z0.init(t, e);
        const n = e.items;
        t._zod.parse = (i, r) => {
          const s = i.value;
          if (!Array.isArray(s)) return i.issues.push({
            input: s,
            inst: t,
            expected: "tuple",
            code: "invalid_type"
          }), i;
          i.value = [];
          const o = [],
            a = [...n].reverse().findIndex(u => u._zod.optin !== "optional"),
            l = a === -1 ? 0 : n.length - a;
          if (!e.rest) {
            const u = s.length > n.length,
              d = s.length < l - 1;
            if (u || d) return i.issues.push({
              ...(u ? {
                code: "too_big",
                maximum: n.length,
                inclusive: !0
              } : {
                code: "too_small",
                minimum: n.length
              }),
              input: s,
              inst: t,
              origin: "array"
            }), i;
          }
          let c = -1;
          for (const u of n) {
            if (c++, c >= s.length && c >= l) continue;
            const d = u._zod.run({
              value: s[c],
              issues: []
            }, r);
            d instanceof Promise ? o.push(d.then(h => xSr(h, i, c))) : xSr(d, i, c);
          }
          if (e.rest) {
            const u = s.slice(n.length);
            for (const d of u) {
              c++;
              const h = e.rest._zod.run({
                value: d,
                issues: []
              }, r);
              h instanceof Promise ? o.push(h.then(p => xSr(p, i, c))) : xSr(h, i, c);
            }
          }
          return o.length ? Promise.all(o).then(() => i) : i;
        };
      }), jSr = Na("$ZodRecord", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          if (!O9t(r)) return n.issues.push({
            expected: "record",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
          const s = [],
            o = e.keyType._zod.values;
          if (o) {
            n.value = {};
            const a = new Set();
            for (const c of o) if (typeof c == "string" || typeof c == "number" || typeof c == "symbol") {
              a.add(typeof c == "number" ? c.toString() : c);
              const u = e.valueType._zod.run({
                value: r[c],
                issues: []
              }, i);
              u instanceof Promise ? s.push(u.then(d => {
                d.issues.length && n.issues.push(...XOe(c, d.issues)), n.value[c] = d.value;
              })) : (u.issues.length && n.issues.push(...XOe(c, u.issues)), n.value[c] = u.value);
            }
            let l;
            for (const c in r) a.has(c) || (l = l ?? [], l.push(c));
            l && l.length > 0 && n.issues.push({
              code: "unrecognized_keys",
              input: r,
              inst: t,
              keys: l
            });
          } else {
            n.value = {};
            for (const a of Reflect.ownKeys(r)) {
              if (a === "__proto__") continue;
              let l = e.keyType._zod.run({
                value: a,
                issues: []
              }, i);
              if (l instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              if (typeof a == "string" && CSr.test(a) && l.issues.length) {
                const d = e.keyType._zod.run({
                  value: Number(a),
                  issues: []
                }, i);
                if (d instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
                d.issues.length === 0 && (l = d);
              }
              if (l.issues.length) {
                e.mode === "loose" ? n.value[a] = r[a] : n.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: l.issues.map(d => CAe(d, i, Use())),
                  input: a,
                  path: [a],
                  inst: t
                });
                continue;
              }
              const u = e.valueType._zod.run({
                value: r[a],
                issues: []
              }, i);
              u instanceof Promise ? s.push(u.then(d => {
                d.issues.length && n.issues.push(...XOe(a, d.issues)), n.value[l.value] = d.value;
              })) : (u.issues.length && n.issues.push(...XOe(a, u.issues)), n.value[l.value] = u.value);
            }
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), s6o = Na("$ZodMap", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          if (!(r instanceof Map)) return n.issues.push({
            expected: "map",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
          const s = [];
          n.value = new Map();
          for (const [o, a] of r) {
            const l = e.keyType._zod.run({
                value: o,
                issues: []
              }, i),
              c = e.valueType._zod.run({
                value: a,
                issues: []
              }, i);
            l instanceof Promise || c instanceof Promise ? s.push(Promise.all([l, c]).then(([u, d]) => {
              wkd(u, d, n, o, r, t, i);
            })) : wkd(l, c, n, o, r, t, i);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), o6o = Na("$ZodSet", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          if (!(r instanceof Set)) return n.issues.push({
            input: r,
            inst: t,
            expected: "set",
            code: "invalid_type"
          }), n;
          const s = [];
          n.value = new Set();
          for (const o of r) {
            const a = e.valueType._zod.run({
              value: o,
              issues: []
            }, i);
            a instanceof Promise ? s.push(a.then(l => Ckd(l, n))) : Ckd(a, n);
          }
          return s.length ? Promise.all(s).then(() => n) : n;
        };
      }), $Sr = Na("$ZodEnum", (t, e) => {
        z0.init(t, e);
        const n = gLo(e.entries),
          i = new Set(n);
        t._zod.values = i, t._zod.pattern = new RegExp(`^(${n.filter(r => Ati.has(typeof r)).map(r => typeof r == "string" ? htt(r) : r.toString()).join("|")})$`), t._zod.parse = (r, s) => {
          const o = r.value;
          return i.has(o) || r.issues.push({
            code: "invalid_value",
            values: n,
            input: o,
            inst: t
          }), r;
        };
      }), HSr = Na("$ZodLiteral", (t, e) => {
        if (z0.init(t, e), e.values.length === 0) throw new Error("Cannot create literal schema with no valid values");
        const n = new Set(e.values);
        t._zod.values = n, t._zod.pattern = new RegExp(`^(${e.values.map(i => typeof i == "string" ? htt(i) : i ? htt(i.toString()) : String(i)).join("|")})$`), t._zod.parse = (i, r) => {
          const s = i.value;
          return n.has(s) || i.issues.push({
            code: "invalid_value",
            values: e.values,
            input: s,
            inst: t
          }), i;
        };
      }), a6o = Na("$ZodFile", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          const r = n.value;
          return r instanceof File || n.issues.push({
            expected: "file",
            code: "invalid_type",
            input: r,
            inst: t
          }), n;
        };
      }), WSr = Na("$ZodTransform", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new Cti(t.constructor.name);
          const r = e.transform(n.value, n);
          if (i.async) return (r instanceof Promise ? r : Promise.resolve(r)).then(o => (n.value = o, n));
          if (r instanceof Promise) throw new Cbt();
          return n.value = r, n;
        };
      }), Fti = Na("$ZodOptional", (t, e) => {
        z0.init(t, e), t._zod.optin = "optional", t._zod.optout = "optional", vE(t._zod, "values", () => e.innerType._zod.values ? new Set([...e.innerType._zod.values, void 0]) : void 0), vE(t._zod, "pattern", () => {
          const n = e.innerType._zod.pattern;
          return n ? new RegExp(`^(${lSr(n.source)})?$`) : void 0;
        }), t._zod.parse = (n, i) => {
          if (e.innerType._zod.optin === "optional") {
            const r = e.innerType._zod.run(n, i);
            return r instanceof Promise ? r.then(s => Tkd(s, n.value)) : Tkd(r, n.value);
          }
          return n.value === void 0 ? n : e.innerType._zod.run(n, i);
        };
      }), GSr = Na("$ZodExactOptional", (t, e) => {
        Fti.init(t, e), vE(t._zod, "values", () => e.innerType._zod.values), vE(t._zod, "pattern", () => e.innerType._zod.pattern), t._zod.parse = (n, i) => e.innerType._zod.run(n, i);
      }), qSr = Na("$ZodNullable", (t, e) => {
        z0.init(t, e), vE(t._zod, "optin", () => e.innerType._zod.optin), vE(t._zod, "optout", () => e.innerType._zod.optout), vE(t._zod, "pattern", () => {
          const n = e.innerType._zod.pattern;
          return n ? new RegExp(`^(${lSr(n.source)}|null)$`) : void 0;
        }), vE(t._zod, "values", () => e.innerType._zod.values ? new Set([...e.innerType._zod.values, null]) : void 0), t._zod.parse = (n, i) => n.value === null ? n : e.innerType._zod.run(n, i);
      }), l6o = Na("$ZodDefault", (t, e) => {
        z0.init(t, e), t._zod.optin = "optional", vE(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => {
          if (i.direction === "backward") return e.innerType._zod.run(n, i);
          if (n.value === void 0) return n.value = e.defaultValue, n;
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => Ekd(s, e)) : Ekd(r, e);
        };
      }), c6o = Na("$ZodPrefault", (t, e) => {
        z0.init(t, e), t._zod.optin = "optional", vE(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => (i.direction === "backward" || n.value === void 0 && (n.value = e.defaultValue), e.innerType._zod.run(n, i));
      }), u6o = Na("$ZodNonOptional", (t, e) => {
        z0.init(t, e), vE(t._zod, "values", () => {
          const n = e.innerType._zod.values;
          return n ? new Set([...n].filter(i => i !== void 0)) : void 0;
        }), t._zod.parse = (n, i) => {
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => Ikd(s, t)) : Ikd(r, t);
        };
      }), d6o = Na("$ZodSuccess", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new Cti("ZodSuccess");
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.issues.length === 0, n)) : (n.value = r.issues.length === 0, n);
        };
      }), zSr = Na("$ZodCatch", (t, e) => {
        z0.init(t, e), vE(t._zod, "optin", () => e.innerType._zod.optin), vE(t._zod, "optout", () => e.innerType._zod.optout), vE(t._zod, "values", () => e.innerType._zod.values), t._zod.parse = (n, i) => {
          if (i.direction === "backward") return e.innerType._zod.run(n, i);
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(s => (n.value = s.value, s.issues.length && (n.value = e.catchValue({
            ...n,
            error: {
              issues: s.issues.map(o => CAe(o, i, Use()))
            },
            input: n.value
          }), n.issues = []), n)) : (n.value = r.value, r.issues.length && (n.value = e.catchValue({
            ...n,
            error: {
              issues: r.issues.map(s => CAe(s, i, Use()))
            },
            input: n.value
          }), n.issues = []), n);
        };
      }), h6o = Na("$ZodNaN", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => ((typeof n.value != "number" || !Number.isNaN(n.value)) && n.issues.push({
          input: n.value,
          inst: t,
          expected: "nan",
          code: "invalid_type"
        }), n);
      }), VSr = Na("$ZodPipe", (t, e) => {
        z0.init(t, e), vE(t._zod, "values", () => e.in._zod.values), vE(t._zod, "optin", () => e.in._zod.optin), vE(t._zod, "optout", () => e.out._zod.optout), vE(t._zod, "propValues", () => e.in._zod.propValues), t._zod.parse = (n, i) => {
          if (i.direction === "backward") {
            const s = e.out._zod.run(n, i);
            return s instanceof Promise ? s.then(o => ASr(o, e.in, i)) : ASr(s, e.in, i);
          }
          const r = e.in._zod.run(n, i);
          return r instanceof Promise ? r.then(s => ASr(s, e.out, i)) : ASr(r, e.out, i);
        };
      }), KSr = Na("$ZodCodec", (t, e) => {
        z0.init(t, e), vE(t._zod, "values", () => e.in._zod.values), vE(t._zod, "optin", () => e.in._zod.optin), vE(t._zod, "optout", () => e.out._zod.optout), vE(t._zod, "propValues", () => e.in._zod.propValues), t._zod.parse = (n, i) => {
          if ((i.direction || "forward") === "forward") {
            const s = e.in._zod.run(n, i);
            return s instanceof Promise ? s.then(o => RSr(o, e, i)) : RSr(s, e, i);
          } else {
            const s = e.out._zod.run(n, i);
            return s instanceof Promise ? s.then(o => RSr(o, e, i)) : RSr(s, e, i);
          }
        };
      }), p6o = Na("$ZodReadonly", (t, e) => {
        z0.init(t, e), vE(t._zod, "propValues", () => e.innerType._zod.propValues), vE(t._zod, "values", () => e.innerType._zod.values), vE(t._zod, "optin", () => e.innerType?._zod?.optin), vE(t._zod, "optout", () => e.innerType?._zod?.optout), t._zod.parse = (n, i) => {
          if (i.direction === "backward") return e.innerType._zod.run(n, i);
          const r = e.innerType._zod.run(n, i);
          return r instanceof Promise ? r.then(xkd) : xkd(r);
        };
      }), m6o = Na("$ZodTemplateLiteral", (t, e) => {
        z0.init(t, e);
        const n = [];
        for (const i of e.parts) if (typeof i == "object" && i !== null) {
          if (!i._zod.pattern) throw new Error(`Invalid template literal part, no pattern found: ${[...i._zod.traits].shift()}`);
          const r = i._zod.pattern instanceof RegExp ? i._zod.pattern.source : i._zod.pattern;
          if (!r) throw new Error(`Invalid template literal part: ${i._zod.traits}`);
          const s = r.startsWith("^") ? 1 : 0,
            o = r.endsWith("$") ? r.length - 1 : r.length;
          n.push(r.slice(s, o));
        } else if (i === null || yLo.has(typeof i)) n.push(htt(`${i}`));else throw new Error(`Invalid template literal part: ${i}`);
        t._zod.pattern = new RegExp(`^${n.join("")}$`), t._zod.parse = (i, r) => typeof i.value != "string" ? (i.issues.push({
          input: i.value,
          inst: t,
          expected: "string",
          code: "invalid_type"
        }), i) : (t._zod.pattern.lastIndex = 0, t._zod.pattern.test(i.value) || i.issues.push({
          input: i.value,
          inst: t,
          code: "invalid_format",
          format: e.format ?? "template_literal",
          pattern: t._zod.pattern.source
        }), i);
      }), f6o = Na("$ZodFunction", (t, e) => (z0.init(t, e), t._def = e, t._zod.def = e, t.implement = n => {
        if (typeof n != "function") throw new Error("implement() must be called with a function");
        return function (...i) {
          const r = t._def.input ? Rti(t._def.input, i) : i,
            s = Reflect.apply(n, this, r);
          return t._def.output ? Rti(t._def.output, s) : s;
        };
      }, t.implementAsync = n => {
        if (typeof n != "function") throw new Error("implementAsync() must be called with a function");
        return async function (...i) {
          const r = t._def.input ? await Pti(t._def.input, i) : i,
            s = await Reflect.apply(n, this, r);
          return t._def.output ? await Pti(t._def.output, s) : s;
        };
      }, t._zod.parse = (n, i) => typeof n.value != "function" ? (n.issues.push({
        code: "invalid_type",
        expected: "function",
        input: n.value,
        inst: t
      }), n) : (t._def.output && t._def.output._zod.def.type === "promise" ? n.value = t.implementAsync(n.value) : n.value = t.implement(n.value), n), t.input = (...n) => {
        const i = t.constructor;
        return Array.isArray(n[0]) ? new i({
          type: "function",
          input: new USr({
            type: "tuple",
            items: n[0],
            rest: n[1]
          }),
          output: t._def.output
        }) : new i({
          type: "function",
          input: n[0],
          output: t._def.output
        });
      }, t.output = n => {
        const i = t.constructor;
        return new i({
          type: "function",
          input: t._def.input,
          output: n
        });
      }, t)), g6o = Na("$ZodPromise", (t, e) => {
        z0.init(t, e), t._zod.parse = (n, i) => Promise.resolve(n.value).then(r => e.innerType._zod.run({
          value: r,
          issues: []
        }, i));
      }), v6o = Na("$ZodLazy", (t, e) => {
        z0.init(t, e), vE(t._zod, "innerType", () => e.getter()), vE(t._zod, "pattern", () => t._zod.innerType?._zod?.pattern), vE(t._zod, "propValues", () => t._zod.innerType?._zod?.propValues), vE(t._zod, "optin", () => t._zod.innerType?._zod?.optin ?? void 0), vE(t._zod, "optout", () => t._zod.innerType?._zod?.optout ?? void 0), t._zod.parse = (n, i) => t._zod.innerType._zod.run(n, i);
      }), YSr = Na("$ZodCustom", (t, e) => {
        f4.init(t, e), z0.init(t, e), t._zod.parse = (n, i) => n, t._zod.check = n => {
          const i = n.value,
            r = e.fn(i);
          if (r instanceof Promise) return r.then(s => Akd(s, n, i, t));
          Akd(r, n, i, t);
        };
      });
    }
  });