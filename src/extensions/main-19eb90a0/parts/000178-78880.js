78880(e, t, r) {
      "use strict";

      r.d(t, {
        kB: () => p,
        p0: () => h,
        p6: () => u,
        w$: () => c
      });
      var n = r(47381),
        s = r(25521),
        o = r(87888),
        i = r(61165);
      const a = n.xI("ZodISODateTime", (e, t) => {
        s.Ko.init(e, t), i.EB.init(e, t);
      });
      function c(e) {
        return o.G1(a, e);
      }
      const l = n.xI("ZodISODate", (e, t) => {
        s.v1.init(e, t), i.EB.init(e, t);
      });
      function u(e) {
        return o.db(l, e);
      }
      const d = n.xI("ZodISOTime", (e, t) => {
        s.Ax.init(e, t), i.EB.init(e, t);
      });
      function p(e) {
        return o.Kn(d, e);
      }
      const m = n.xI("ZodISODuration", (e, t) => {
        s.$N.init(e, t), i.EB.init(e, t);
      });
      function h(e) {
        return o.f2(m, e);
      }
    },
    61165(e, t, r) {
      "use strict";

      r.d(t, {
        rS: () => z,
        EB: () => I,
        bz: () => ee,
        YO: () => ie,
        zM: () => Y,
        Ie: () => Oe,
        gM: () => me,
        k5: () => ve,
        E$: () => fe,
        eu: () => be,
        _H: () => le,
        ch: () => Q,
        ai: () => H,
        Ik: () => ce,
        lq: () => xe,
        vk: () => De,
        g1: () => ye,
        Yj: () => k,
        KC: () => de,
        L5: () => re,
        OZ: () => P
      });
      var n = r(47381),
        s = r(25521),
        o = r(7246);
      Symbol("ZodOutput"), Symbol("ZodInput");
      class i {
        constructor() {
          this._map = new Map(), this._idmap = new Map();
        }
        add(e, ...t) {
          const r = t[0];
          if (this._map.set(e, r), r && "object" == typeof r && "id" in r) {
            if (this._idmap.has(r.id)) throw new Error(`ID ${r.id} already exists in the registry`);
            this._idmap.set(r.id, e);
          }
          return this;
        }
        clear() {
          return this._map = new Map(), this._idmap = new Map(), this;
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
            return delete r.id, {
              ...r,
              ...this._map.get(e)
            };
          }
          return this._map.get(e);
        }
        has(e) {
          return this._map.has(e);
        }
      }
      function a() {
        return new i();
      }
      const c = a();
      var l = r(87888),
        u = r(39567),
        d = r(78880),
        p = r(4287),
        m = r(6749);
      const h = (e, t) => {
          m.a$.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
            format: {
              value: t => m.Wk(e, t)
            },
            flatten: {
              value: t => m.JM(e, t)
            },
            addIssue: {
              value: t => e.issues.push(t)
            },
            addIssues: {
              value: t => e.issues.push(...t)
            },
            isEmpty: {
              get: () => 0 === e.issues.length
            }
          });
        },
        f = n.xI("ZodError", h, {
          Parent: Error
        }),
        g = p.Tj(f),
        y = p.Rb(f),
        w = p.Od(f),
        v = p.wG(f);
      const _ = n.xI("ZodType", (e, t) => (s.W4.init(e, t), e.def = t, Object.defineProperty(e, "_def", {
          value: t
        }), e.check = (...r) => e.clone({
          ...t,
          checks: [...(t.checks ?? []), ...r.map(e => "function" == typeof e ? {
            _zod: {
              check: e,
              def: {
                check: "custom"
              },
              onattach: []
            }
          } : e)]
        }), e.clone = (t, r) => o.o8(e, t, r), e.brand = () => e, e.register = (t, r) => (t.add(e, r), e), e.parse = (t, r) => g(e, t, r, {
          callee: e.parse
        }), e.safeParse = (t, r) => w(e, t, r), e.parseAsync = async (t, r) => y(e, t, r, {
          callee: e.parseAsync
        }), e.safeParseAsync = async (t, r) => v(e, t, r), e.spa = e.safeParseAsync, e.refine = (t, r) => e.check(function (e, t = {}) {
          return l.fU(qe, e, t);
        }(t, r)), e.superRefine = t => e.check(function (e) {
          const t = function (e) {
            const t = new u.QP({
              check: "custom"
            });
            return t._zod.check = e, t;
          }(r => (r.addIssue = e => {
            if ("string" == typeof e) r.issues.push(o.sn(e, r.value, t._zod.def));else {
              const n = e;
              n.fatal && (n.continue = !1), n.code ?? (n.code = "custom"), n.input ?? (n.input = r.value), n.inst ?? (n.inst = t), n.continue ?? (n.continue = !t._zod.def.abort), r.issues.push(o.sn(n));
            }
          }, e(r.value, r)));
          return t;
        }(t)), e.overwrite = t => e.check(l.bS(t)), e.optional = () => xe(e), e.nullable = () => Ce(e), e.nullish = () => xe(Ce(e)), e.nonoptional = t => function (e, t) {
          return new Ae({
            type: "nonoptional",
            innerType: e,
            ...o.A2(t)
          });
        }(e, t), e.array = () => ie(e), e.or = t => de([e, t]), e.and = t => fe(e, t), e.transform = t => Be(e, ke(t)), e.default = t => {
          return r = t, new Te({
            type: "default",
            innerType: e,
            get defaultValue() {
              return "function" == typeof r ? r() : r;
            }
          });
          var r;
        }, e.prefault = t => {
          return r = t, new Pe({
            type: "prefault",
            innerType: e,
            get defaultValue() {
              return "function" == typeof r ? r() : r;
            }
          });
          var r;
        }, e.catch = t => {
          return new Je({
            type: "catch",
            innerType: e,
            catchValue: "function" == typeof (r = t) ? r : () => r
          });
          var r;
        }, e.pipe = t => Be(e, t), e.readonly = () => new Me({
          type: "readonly",
          innerType: e
        }), e.describe = t => {
          const r = e.clone();
          return c.add(r, {
            description: t
          }), r;
        }, Object.defineProperty(e, "description", {
          get: () => c.get(e)?.description,
          configurable: !0
        }), e.meta = (...t) => {
          if (0 === t.length) return c.get(e);
          const r = e.clone();
          return c.add(r, t[0]), r;
        }, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e)),
        b = n.xI("_ZodString", (e, t) => {
          s.$v.init(e, t), _.init(e, t);
          const r = e._zod.bag;
          e.format = r.format ?? null, e.minLength = r.minimum ?? null, e.maxLength = r.maximum ?? null, e.regex = (...t) => e.check(l.Fk(...t)), e.includes = (...t) => e.check(l.dR(...t)), e.startsWith = (...t) => e.check(l.$S(...t)), e.endsWith = (...t) => e.check(l.ER(...t)), e.min = (...t) => e.check(l.m9(...t)), e.max = (...t) => e.check(l.Eb(...t)), e.length = (...t) => e.check(l.YA(...t)), e.nonempty = (...t) => e.check(l.m9(1, ...t)), e.lowercase = t => e.check(l.hH(t)), e.uppercase = t => e.check(l.qF(t)), e.trim = () => e.check(l.WN()), e.normalize = (...t) => e.check(l.lo(...t)), e.toLowerCase = () => e.check(l.Il()), e.toUpperCase = () => e.check(l.xY());
        }),
        S = n.xI("ZodString", (e, t) => {
          s.$v.init(e, t), b.init(e, t), e.email = t => e.check(l.Mu(x, t)), e.url = t => e.check(l.Fn(T, t)), e.jwt = t => e.check(l.rk(G, t)), e.emoji = t => e.check(l.aC(A, t)), e.guid = t => e.check(l.tB(E, t)), e.uuid = t => e.check(l.Be(C, t)), e.uuidv4 = t => e.check(l.nA(C, t)), e.uuidv6 = t => e.check(l.pY(C, t)), e.uuidv7 = t => e.check(l.wA(C, t)), e.nanoid = t => e.check(l.Dl(J, t)), e.guid = t => e.check(l.tB(E, t)), e.cuid = t => e.check(l.fs(R, t)), e.cuid2 = t => e.check(l.Bj(B, t)), e.ulid = t => e.check(l.Ct(M, t)), e.base64 = t => e.check(l.rt($, t)), e.base64url = t => e.check(l.cU(L, t)), e.xid = t => e.check(l.Pw(q, t)), e.ksuid = t => e.check(l._z(O, t)), e.ipv4 = t => e.check(l.Ny(D, t)), e.ipv6 = t => e.check(l.$O(N, t)), e.cidrv4 = t => e.check(l.Uy(U, t)), e.cidrv6 = t => e.check(l.gP(F, t)), e.e164 = t => e.check(l.KB(j, t)), e.datetime = t => e.check(d.w$(t)), e.date = t => e.check(d.p6(t)), e.time = t => e.check(d.kB(t)), e.duration = t => e.check(d.p0(t));
        });
      function k(e) {
        return l.Rl(S, e);
      }
      const I = n.xI("ZodStringFormat", (e, t) => {
          s.EY.init(e, t), b.init(e, t);
        }),
        x = n.xI("ZodEmail", (e, t) => {
          s.qG.init(e, t), I.init(e, t);
        });
      const E = n.xI("ZodGUID", (e, t) => {
        s.Zc.init(e, t), I.init(e, t);
      });
      const C = n.xI("ZodUUID", (e, t) => {
        s.Zn.init(e, t), I.init(e, t);
      });
      const T = n.xI("ZodURL", (e, t) => {
        s.VY.init(e, t), I.init(e, t);
      });
      function P(e) {
        return l.Fn(T, e);
      }
      const A = n.xI("ZodEmoji", (e, t) => {
        s.cG.init(e, t), I.init(e, t);
      });
      const J = n.xI("ZodNanoID", (e, t) => {
        s.Py.init(e, t), I.init(e, t);
      });
      const R = n.xI("ZodCUID", (e, t) => {
        s.bl.init(e, t), I.init(e, t);
      });
      const B = n.xI("ZodCUID2", (e, t) => {
        s.Zu.init(e, t), I.init(e, t);
      });
      const M = n.xI("ZodULID", (e, t) => {
        s.g5.init(e, t), I.init(e, t);
      });
      const q = n.xI("ZodXID", (e, t) => {
        s.TF.init(e, t), I.init(e, t);
      });
      const O = n.xI("ZodKSUID", (e, t) => {
        s.GY.init(e, t), I.init(e, t);
      });
      const D = n.xI("ZodIPv4", (e, t) => {
        s.Lc.init(e, t), I.init(e, t);
      });
      const N = n.xI("ZodIPv6", (e, t) => {
        s.Zy.init(e, t), I.init(e, t);
      });
      const U = n.xI("ZodCIDRv4", (e, t) => {
        s.CI.init(e, t), I.init(e, t);
      });
      const F = n.xI("ZodCIDRv6", (e, t) => {
        s.Cn.init(e, t), I.init(e, t);
      });
      const $ = n.xI("ZodBase64", (e, t) => {
        s.Dq.init(e, t), I.init(e, t);
      });
      const L = n.xI("ZodBase64URL", (e, t) => {
        s.CQ.init(e, t), I.init(e, t);
      });
      const j = n.xI("ZodE164", (e, t) => {
        s.Oy.init(e, t), I.init(e, t);
      });
      const G = n.xI("ZodJWT", (e, t) => {
        s.h8.init(e, t), I.init(e, t);
      });
      const z = n.xI("ZodNumber", (e, t) => {
        s.vz.init(e, t), _.init(e, t), e.gt = (t, r) => e.check(l.Tx(t, r)), e.gte = (t, r) => e.check(l.qm(t, r)), e.min = (t, r) => e.check(l.qm(t, r)), e.lt = (t, r) => e.check(l.Au(t, r)), e.lte = (t, r) => e.check(l.Zm(t, r)), e.max = (t, r) => e.check(l.Zm(t, r)), e.int = t => e.check(K(t)), e.safe = t => e.check(K(t)), e.positive = t => e.check(l.Tx(0, t)), e.nonnegative = t => e.check(l.qm(0, t)), e.negative = t => e.check(l.Au(0, t)), e.nonpositive = t => e.check(l.Zm(0, t)), e.multipleOf = (t, r) => e.check(l.Hi(t, r)), e.step = (t, r) => e.check(l.Hi(t, r)), e.finite = () => e;
        const r = e._zod.bag;
        e.minValue = Math.max(r.minimum ?? Number.NEGATIVE_INFINITY, r.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(r.maximum ?? Number.POSITIVE_INFINITY, r.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? .5), e.isFinite = !0, e.format = r.format ?? null;
      });
      function H(e) {
        return l.F7(z, e);
      }
      const W = n.xI("ZodNumberFormat", (e, t) => {
        s.I.init(e, t), z.init(e, t);
      });
      function K(e) {
        return l.LK(W, e);
      }
      const V = n.xI("ZodBoolean", (e, t) => {
        s.sF.init(e, t), _.init(e, t);
      });
      function Y(e) {
        return l._L(V, e);
      }
      const Z = n.xI("ZodNull", (e, t) => {
        s.x8.init(e, t), _.init(e, t);
      });
      function Q(e) {
        return l.jw(Z, e);
      }
      const X = n.xI("ZodAny", (e, t) => {
        s.Gb.init(e, t), _.init(e, t);
      });
      function ee() {
        return l.KA(X);
      }
      const te = n.xI("ZodUnknown", (e, t) => {
        s.GP.init(e, t), _.init(e, t);
      });
      function re() {
        return l.em(te);
      }
      const ne = n.xI("ZodNever", (e, t) => {
        s.Um.init(e, t), _.init(e, t);
      });
      function se(e) {
        return l.G8(ne, e);
      }
      const oe = n.xI("ZodArray", (e, t) => {
        s.$p.init(e, t), _.init(e, t), e.element = t.element, e.min = (t, r) => e.check(l.m9(t, r)), e.nonempty = t => e.check(l.m9(1, t)), e.max = (t, r) => e.check(l.Eb(t, r)), e.length = (t, r) => e.check(l.YA(t, r)), e.unwrap = () => e.element;
      });
      function ie(e, t) {
        return l.dZ(oe, e, t);
      }
      const ae = n.xI("ZodObject", (e, t) => {
        s.L8.init(e, t), _.init(e, t), o.gJ(e, "shape", () => t.shape), e.keyof = () => ve(Object.keys(e._zod.def.shape)), e.catchall = t => e.clone({
          ...e._zod.def,
          catchall: t
        }), e.passthrough = () => e.clone({
          ...e._zod.def,
          catchall: re()
        }), e.loose = () => e.clone({
          ...e._zod.def,
          catchall: re()
        }), e.strict = () => e.clone({
          ...e._zod.def,
          catchall: se()
        }), e.strip = () => e.clone({
          ...e._zod.def,
          catchall: void 0
        }), e.extend = t => o.X$(e, t), e.merge = t => o.h1(e, t), e.pick = t => o.Up(e, t), e.omit = t => o.cJ(e, t), e.partial = (...t) => o.OH(Ie, e, t[0]), e.required = (...t) => o.mw(Ae, e, t[0]);
      });
      function ce(e, t) {
        const r = {
          type: "object",
          get shape() {
            return o.Vy(this, "shape", {
              ...e
            }), this.shape;
          },
          ...o.A2(t)
        };
        return new ae(r);
      }
      function le(e, t) {
        return new ae({
          type: "object",
          get shape() {
            return o.Vy(this, "shape", {
              ...e
            }), this.shape;
          },
          catchall: re(),
          ...o.A2(t)
        });
      }
      const ue = n.xI("ZodUnion", (e, t) => {
        s.cu.init(e, t), _.init(e, t), e.options = t.options;
      });
      function de(e, t) {
        return new ue({
          type: "union",
          options: e,
          ...o.A2(t)
        });
      }
      const pe = n.xI("ZodDiscriminatedUnion", (e, t) => {
        ue.init(e, t), s.P0.init(e, t);
      });
      function me(e, t, r) {
        return new pe({
          type: "union",
          options: t,
          discriminator: e,
          ...o.A2(r)
        });
      }
      const he = n.xI("ZodIntersection", (e, t) => {
        s.LJ.init(e, t), _.init(e, t);
      });
      function fe(e, t) {
        return new he({
          type: "intersection",
          left: e,
          right: t
        });
      }
      const ge = n.xI("ZodRecord", (e, t) => {
        s.h.init(e, t), _.init(e, t), e.keyType = t.keyType, e.valueType = t.valueType;
      });
      function ye(e, t, r) {
        return new ge({
          type: "record",
          keyType: e,
          valueType: t,
          ...o.A2(r)
        });
      }
      const we = n.xI("ZodEnum", (e, t) => {
        s.VO.init(e, t), _.init(e, t), e.enum = t.entries, e.options = Object.values(t.entries);
        const r = new Set(Object.keys(t.entries));
        e.extract = (e, n) => {
          const s = {};
          for (const n of e) {
            if (!r.has(n)) throw new Error(`Key ${n} not found in enum`);
            s[n] = t.entries[n];
          }
          return new we({
            ...t,
            checks: [],
            ...o.A2(n),
            entries: s
          });
        }, e.exclude = (e, n) => {
          const s = {
            ...t.entries
          };
          for (const t of e) {
            if (!r.has(t)) throw new Error(`Key ${t} not found in enum`);
            delete s[t];
          }
          return new we({
            ...t,
            checks: [],
            ...o.A2(n),
            entries: s
          });
        };
      });
      function ve(e, t) {
        const r = Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e;
        return new we({
          type: "enum",
          entries: r,
          ...o.A2(t)
        });
      }
      const _e = n.xI("ZodLiteral", (e, t) => {
        s.nu.init(e, t), _.init(e, t), e.values = new Set(t.values), Object.defineProperty(e, "value", {
          get() {
            if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
            return t.values[0];
          }
        });
      });
      function be(e, t) {
        return new _e({
          type: "literal",
          values: Array.isArray(e) ? e : [e],
          ...o.A2(t)
        });
      }
      const Se = n.xI("ZodTransform", (e, t) => {
        s.Wc.init(e, t), _.init(e, t), e._zod.parse = (r, n) => {
          r.addIssue = n => {
            if ("string" == typeof n) r.issues.push(o.sn(n, r.value, t));else {
              const t = n;
              t.fatal && (t.continue = !1), t.code ?? (t.code = "custom"), t.input ?? (t.input = r.value), t.inst ?? (t.inst = e), t.continue ?? (t.continue = !0), r.issues.push(o.sn(t));
            }
          };
          const s = t.transform(r.value, r);
          return s instanceof Promise ? s.then(e => (r.value = e, r)) : (r.value = s, r);
        };
      });
      function ke(e) {
        return new Se({
          type: "transform",
          transform: e
        });
      }
      const Ie = n.xI("ZodOptional", (e, t) => {
        s.ig.init(e, t), _.init(e, t), e.unwrap = () => e._zod.def.innerType;
      });
      function xe(e) {
        return new Ie({
          type: "optional",
          innerType: e
        });
      }
      const Ee = n.xI("ZodNullable", (e, t) => {
        s.qc.init(e, t), _.init(e, t), e.unwrap = () => e._zod.def.innerType;
      });
      function Ce(e) {
        return new Ee({
          type: "nullable",
          innerType: e
        });
      }
      const Te = n.xI("ZodDefault", (e, t) => {
        s.rv.init(e, t), _.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
      });
      const Pe = n.xI("ZodPrefault", (e, t) => {
        s.VF.init(e, t), _.init(e, t), e.unwrap = () => e._zod.def.innerType;
      });
      const Ae = n.xI("ZodNonOptional", (e, t) => {
        s.N$.init(e, t), _.init(e, t), e.unwrap = () => e._zod.def.innerType;
      });
      const Je = n.xI("ZodCatch", (e, t) => {
        s.t$.init(e, t), _.init(e, t), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
      });
      const Re = n.xI("ZodPipe", (e, t) => {
        s._m.init(e, t), _.init(e, t), e.in = t.in, e.out = t.out;
      });
      function Be(e, t) {
        return new Re({
          type: "pipe",
          in: e,
          out: t
        });
      }
      const Me = n.xI("ZodReadonly", (e, t) => {
        s.Sb.init(e, t), _.init(e, t);
      });
      const qe = n.xI("ZodCustom", (e, t) => {
        s.b0.init(e, t), _.init(e, t);
      });
      function Oe(e, t) {
        return l.FO(qe, e ?? (() => !0), t);
      }
      function De(e, t) {
        return Be(ke(e), t);
      }
    },
    87888(e, t, r) {
      "use strict";

      r.d(t, {
        $O: () => b,
        $S: () => X,
        Au: () => F,
        Be: () => c,
        Bj: () => g,
        Ct: () => y,
        Dl: () => h,
        ER: () => ee,
        Eb: () => H,
        F7: () => R,
        FO: () => ae,
        Fk: () => V,
        Fn: () => p,
        G1: () => T,
        G8: () => U,
        Hi: () => z,
        Il: () => se,
        KA: () => D,
        KB: () => E,
        Kn: () => A,
        LK: () => M,
        Mu: () => i,
        NC: () => G,
        Ny: () => _,
        Pw: () => w,
        Rl: () => o,
        Tx: () => L,
        Uy: () => S,
        WN: () => ne,
        YA: () => K,
        Zm: () => $,
        _L: () => q,
        _z: () => v,
        aC: () => m,
        bS: () => te,
        cU: () => x,
        dR: () => Q,
        dZ: () => ie,
        db: () => P,
        em: () => N,
        f2: () => J,
        fU: () => ce,
        fs: () => f,
        gP: () => k,
        hH: () => Y,
        jw: () => O,
        lo: () => re,
        m9: () => W,
        nA: () => l,
        pY: () => u,
        qF: () => Z,
        qG: () => B,
        qm: () => j,
        rk: () => C,
        rt: () => I,
        tB: () => a,
        wA: () => d,
        xY: () => oe
      });
      var n = r(39567),
        s = r(7246);
      function o(e, t) {
        return new e({
          type: "string",
          ...s.A2(t)
        });
      }
      function i(e, t) {
        return new e({
          type: "string",
          format: "email",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function a(e, t) {
        return new e({
          type: "string",
          format: "guid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function c(e, t) {
        return new e({
          type: "string",
          format: "uuid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function l(e, t) {
        return new e({
          type: "string",
          format: "uuid",
          check: "string_format",
          abort: !1,
          version: "v4",
          ...s.A2(t)
        });
      }
      function u(e, t) {
        return new e({
          type: "string",
          format: "uuid",
          check: "string_format",
          abort: !1,
          version: "v6",
          ...s.A2(t)
        });
      }
      function d(e, t) {
        return new e({
          type: "string",
          format: "uuid",
          check: "string_format",
          abort: !1,
          version: "v7",
          ...s.A2(t)
        });
      }
      function p(e, t) {
        return new e({
          type: "string",
          format: "url",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function m(e, t) {
        return new e({
          type: "string",
          format: "emoji",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function h(e, t) {
        return new e({
          type: "string",
          format: "nanoid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function f(e, t) {
        return new e({
          type: "string",
          format: "cuid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function g(e, t) {
        return new e({
          type: "string",
          format: "cuid2",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function y(e, t) {
        return new e({
          type: "string",
          format: "ulid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function w(e, t) {
        return new e({
          type: "string",
          format: "xid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function v(e, t) {
        return new e({
          type: "string",
          format: "ksuid",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function _(e, t) {
        return new e({
          type: "string",
          format: "ipv4",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function b(e, t) {
        return new e({
          type: "string",
          format: "ipv6",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function S(e, t) {
        return new e({
          type: "string",
          format: "cidrv4",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function k(e, t) {
        return new e({
          type: "string",
          format: "cidrv6",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function I(e, t) {
        return new e({
          type: "string",
          format: "base64",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function x(e, t) {
        return new e({
          type: "string",
          format: "base64url",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function E(e, t) {
        return new e({
          type: "string",
          format: "e164",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function C(e, t) {
        return new e({
          type: "string",
          format: "jwt",
          check: "string_format",
          abort: !1,
          ...s.A2(t)
        });
      }
      function T(e, t) {
        return new e({
          type: "string",
          format: "datetime",
          check: "string_format",
          offset: !1,
          local: !1,
          precision: null,
          ...s.A2(t)
        });
      }
      function P(e, t) {
        return new e({
          type: "string",
          format: "date",
          check: "string_format",
          ...s.A2(t)
        });
      }
      function A(e, t) {
        return new e({
          type: "string",
          format: "time",
          check: "string_format",
          precision: null,
          ...s.A2(t)
        });
      }
      function J(e, t) {
        return new e({
          type: "string",
          format: "duration",
          check: "string_format",
          ...s.A2(t)
        });
      }
      function R(e, t) {
        return new e({
          type: "number",
          checks: [],
          ...s.A2(t)
        });
      }
      function B(e, t) {
        return new e({
          type: "number",
          coerce: !0,
          checks: [],
          ...s.A2(t)
        });
      }
      function M(e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "safeint",
          ...s.A2(t)
        });
      }
      function q(e, t) {
        return new e({
          type: "boolean",
          ...s.A2(t)
        });
      }
      function O(e, t) {
        return new e({
          type: "null",
          ...s.A2(t)
        });
      }
      function D(e) {
        return new e({
          type: "any"
        });
      }
      function N(e) {
        return new e({
          type: "unknown"
        });
      }
      function U(e, t) {
        return new e({
          type: "never",
          ...s.A2(t)
        });
      }
      function F(e, t) {
        return new n.sm({
          check: "less_than",
          ...s.A2(t),
          value: e,
          inclusive: !1
        });
      }
      function $(e, t) {
        return new n.sm({
          check: "less_than",
          ...s.A2(t),
          value: e,
          inclusive: !0
        });
      }
      function L(e, t) {
        return new n.J_({
          check: "greater_than",
          ...s.A2(t),
          value: e,
          inclusive: !1
        });
      }
      function j(e, t) {
        return new n.J_({
          check: "greater_than",
          ...s.A2(t),
          value: e,
          inclusive: !0
        });
      }
      function G(e) {
        return L(0, e);
      }
      function z(e, t) {
        return new n.Jk({
          check: "multiple_of",
          ...s.A2(t),
          value: e
        });
      }
      function H(e, t) {
        return new n.Yk({
          check: "max_length",
          ...s.A2(t),
          maximum: e
        });
      }
      function W(e, t) {
        return new n.Kk({
          check: "min_length",
          ...s.A2(t),
          minimum: e
        });
      }
      function K(e, t) {
        return new n.RM({
          check: "length_equals",
          ...s.A2(t),
          length: e
        });
      }
      function V(e, t) {
        return new n.DG({
          check: "string_format",
          format: "regex",
          ...s.A2(t),
          pattern: e
        });
      }
      function Y(e) {
        return new n.NI({
          check: "string_format",
          format: "lowercase",
          ...s.A2(e)
        });
      }
      function Z(e) {
        return new n.kH({
          check: "string_format",
          format: "uppercase",
          ...s.A2(e)
        });
      }
      function Q(e, t) {
        return new n.Tt({
          check: "string_format",
          format: "includes",
          ...s.A2(t),
          includes: e
        });
      }
      function X(e, t) {
        return new n.J({
          check: "string_format",
          format: "starts_with",
          ...s.A2(t),
          prefix: e
        });
      }
      function ee(e, t) {
        return new n.E6({
          check: "string_format",
          format: "ends_with",
          ...s.A2(t),
          suffix: e
        });
      }
      function te(e) {
        return new n.v$({
          check: "overwrite",
          tx: e
        });
      }
      function re(e) {
        return te(t => t.normalize(e));
      }
      function ne() {
        return te(e => e.trim());
      }
      function se() {
        return te(e => e.toLowerCase());
      }
      function oe() {
        return te(e => e.toUpperCase());
      }
      function ie(e, t, r) {
        return new e({
          type: "array",
          element: t,
          ...s.A2(r)
        });
      }
      function ae(e, t, r) {
        const n = s.A2(r);
        n.abort ?? (n.abort = !0);
        return new e({
          type: "custom",
          check: "custom",
          fn: t,
          ...n
        });
      }
      function ce(e, t, r) {
        return new e({
          type: "custom",
          check: "custom",
          fn: t,
          ...s.A2(r)
        });
      }
    }