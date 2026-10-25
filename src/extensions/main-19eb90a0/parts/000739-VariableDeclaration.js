const zm = ra("ZodGUID", (e, t) => {
      $l.init(e, t), Lm.init(e, t);
    });
    function Hm(e) {
      return Td(zm, e);
    }
    const Wm = ra("ZodUUID", (e, t) => {
      Ll.init(e, t), Lm.init(e, t);
    });
    function Km(e) {
      return Pd(Wm, e);
    }
    function Vm(e) {
      return Ad(Wm, e);
    }
    function Ym(e) {
      return Jd(Wm, e);
    }
    function Zm(e) {
      return Rd(Wm, e);
    }
    const Qm = ra("ZodURL", (e, t) => {
      Gl.init(e, t), Lm.init(e, t);
    });
    function Xm(e) {
      return Bd(Qm, e);
    }
    function eh(e) {
      return Bd(Qm, {
        protocol: /^https?$/,
        hostname: Rc,
        ...Ca(e)
      });
    }
    const th = ra("ZodEmoji", (e, t) => {
      zl.init(e, t), Lm.init(e, t);
    });
    function rh(e) {
      return Md(th, e);
    }
    const nh = ra("ZodNanoID", (e, t) => {
      Hl.init(e, t), Lm.init(e, t);
    });
    function sh(e) {
      return qd(nh, e);
    }
    const oh = ra("ZodCUID", (e, t) => {
      Wl.init(e, t), Lm.init(e, t);
    });
    function ih(e) {
      return Od(oh, e);
    }
    const ah = ra("ZodCUID2", (e, t) => {
      Kl.init(e, t), Lm.init(e, t);
    });
    function ch(e) {
      return Dd(ah, e);
    }
    const lh = ra("ZodULID", (e, t) => {
      Vl.init(e, t), Lm.init(e, t);
    });
    function uh(e) {
      return Nd(lh, e);
    }
    const dh = ra("ZodXID", (e, t) => {
      Yl.init(e, t), Lm.init(e, t);
    });
    function ph(e) {
      return Ud(dh, e);
    }
    const mh = ra("ZodKSUID", (e, t) => {
      Zl.init(e, t), Lm.init(e, t);
    });
    function hh(e) {
      return Fd(mh, e);
    }
    const fh = ra("ZodIPv4", (e, t) => {
      ru.init(e, t), Lm.init(e, t);
    });
    function gh(e) {
      return $d(fh, e);
    }
    const yh = ra("ZodMAC", (e, t) => {
      su.init(e, t), Lm.init(e, t);
    });
    function wh(e) {
      return function (e, t) {
        return new e({
          type: "string",
          format: "mac",
          check: "string_format",
          abort: !1,
          ...Ca(t)
        });
      }(yh, e);
    }
    const vh = ra("ZodIPv6", (e, t) => {
      nu.init(e, t), Lm.init(e, t);
    });
    function _h(e) {
      return Ld(vh, e);
    }
    const bh = ra("ZodCIDRv4", (e, t) => {
      ou.init(e, t), Lm.init(e, t);
    });
    function Sh(e) {
      return jd(bh, e);
    }
    const kh = ra("ZodCIDRv6", (e, t) => {
      iu.init(e, t), Lm.init(e, t);
    });
    function Ih(e) {
      return Gd(kh, e);
    }
    const xh = ra("ZodBase64", (e, t) => {
      cu.init(e, t), Lm.init(e, t);
    });
    function Eh(e) {
      return zd(xh, e);
    }
    const Ch = ra("ZodBase64URL", (e, t) => {
      lu.init(e, t), Lm.init(e, t);
    });
    function Th(e) {
      return Hd(Ch, e);
    }
    const Ph = ra("ZodE164", (e, t) => {
      uu.init(e, t), Lm.init(e, t);
    });
    function Ah(e) {
      return Wd(Ph, e);
    }
    const Jh = ra("ZodJWT", (e, t) => {
      du.init(e, t), Lm.init(e, t);
    });
    function Rh(e) {
      return Kd(Jh, e);
    }
    const Bh = ra("ZodCustomStringFormat", (e, t) => {
      pu.init(e, t), Lm.init(e, t);
    });
    function Mh(e, t, r = {}) {
      return xp(Bh, e, t, r);
    }
    function qh(e) {
      return xp(Bh, "hostname", Jc, e);
    }
    function Oh(e) {
      return xp(Bh, "hex", Kc, e);
    }
    function Dh(e, r) {
      const n = `${e}_${r?.enc ?? "hex"}`,
        s = t[n];
      if (!s) throw new Error(`Unrecognized hash format: ${n}`);
      return xp(Bh, n, s, r);
    }
    const Nh = ra("ZodNumber", (e, t) => {
      mu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => Mp(e, t, r), e.gt = (t, r) => e.check(Zd(t, r)), e.gte = (t, r) => e.check(Qd(t, r)), e.min = (t, r) => e.check(Qd(t, r)), e.lt = (t, r) => e.check(Vd(t, r)), e.lte = (t, r) => e.check(Yd(t, r)), e.max = (t, r) => e.check(Yd(t, r)), e.int = t => e.check($h(t)), e.safe = t => e.check($h(t)), e.positive = t => e.check(Zd(0, t)), e.nonnegative = t => e.check(Qd(0, t)), e.negative = t => e.check(Vd(0, t)), e.nonpositive = t => e.check(Yd(0, t)), e.multipleOf = (t, r) => e.check(np(t, r)), e.step = (t, r) => e.check(np(t, r)), e.finite = () => e;
      const r = e._zod.bag;
      e.minValue = Math.max(r.minimum ?? Number.NEGATIVE_INFINITY, r.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(r.maximum ?? Number.POSITIVE_INFINITY, r.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (r.format ?? "").includes("int") || Number.isSafeInteger(r.multipleOf ?? .5), e.isFinite = !0, e.format = r.format ?? null;
    });
    function Uh(e) {
      return function (e, t) {
        return new e({
          type: "number",
          checks: [],
          ...Ca(t)
        });
      }(Nh, e);
    }
    const Fh = ra("ZodNumberFormat", (e, t) => {
      hu.init(e, t), Nh.init(e, t);
    });
    function $h(e) {
      return function (e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "safeint",
          ...Ca(t)
        });
      }(Fh, e);
    }
    function Lh(e) {
      return function (e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "float32",
          ...Ca(t)
        });
      }(Fh, e);
    }
    function jh(e) {
      return function (e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "float64",
          ...Ca(t)
        });
      }(Fh, e);
    }
    function Gh(e) {
      return function (e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "int32",
          ...Ca(t)
        });
      }(Fh, e);
    }
    function zh(e) {
      return function (e, t) {
        return new e({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "uint32",
          ...Ca(t)
        });
      }(Fh, e);
    }
    const Hh = ra("ZodBoolean", (e, t) => {
      fu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => qp(0, 0, t);
    });
    function Wh(e) {
      return function (e, t) {
        return new e({
          type: "boolean",
          ...Ca(t)
        });
      }(Hh, e);
    }
    const Kh = ra("ZodBigInt", (e, t) => {
      gu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Op(0, e), e.gte = (t, r) => e.check(Qd(t, r)), e.min = (t, r) => e.check(Qd(t, r)), e.gt = (t, r) => e.check(Zd(t, r)), e.gte = (t, r) => e.check(Qd(t, r)), e.min = (t, r) => e.check(Qd(t, r)), e.lt = (t, r) => e.check(Vd(t, r)), e.lte = (t, r) => e.check(Yd(t, r)), e.max = (t, r) => e.check(Yd(t, r)), e.positive = t => e.check(Zd(BigInt(0), t)), e.negative = t => e.check(Vd(BigInt(0), t)), e.nonpositive = t => e.check(Yd(BigInt(0), t)), e.nonnegative = t => e.check(Qd(BigInt(0), t)), e.multipleOf = (t, r) => e.check(np(t, r));
      const r = e._zod.bag;
      e.minValue = r.minimum ?? null, e.maxValue = r.maximum ?? null, e.format = r.format ?? null;
    });
    function Vh(e) {
      return function (e, t) {
        return new e({
          type: "bigint",
          ...Ca(t)
        });
      }(Kh, e);
    }
    const Yh = ra("ZodBigIntFormat", (e, t) => {
      yu.init(e, t), Kh.init(e, t);
    });
    function Zh(e) {
      return function (e, t) {
        return new e({
          type: "bigint",
          check: "bigint_format",
          abort: !1,
          format: "int64",
          ...Ca(t)
        });
      }(Yh, e);
    }
    function Qh(e) {
      return function (e, t) {
        return new e({
          type: "bigint",
          check: "bigint_format",
          abort: !1,
          format: "uint64",
          ...Ca(t)
        });
      }(Yh, e);
    }
    const Xh = ra("ZodSymbol", (e, t) => {
      wu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Dp(0, e);
    });
    function ef(e) {
      return function (e, t) {
        return new e({
          type: "symbol",
          ...Ca(t)
        });
      }(Xh, e);
    }
    const tf = ra("ZodUndefined", (e, t) => {
      vu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Up(0, e);
    });
    function rf(e) {
      return function (e, t) {
        return new e({
          type: "undefined",
          ...Ca(t)
        });
      }(tf, e);
    }
    const nf = ra("ZodNull", (e, t) => {
      _u.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Np(0, e, t);
    });
    function sf(e) {
      return function (e, t) {
        return new e({
          type: "null",
          ...Ca(t)
        });
      }(nf, e);
    }
    const of = ra("ZodAny", (e, t) => {
      bu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => {};
    });
    function af() {
      return function (e) {
        return new e({
          type: "any"
        });
      }(of);
    }
    const cf = ra("ZodUnknown", (e, t) => {
      Su.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => {};
    });
    function lf() {
      return function (e) {
        return new e({
          type: "unknown"
        });
      }(cf);
    }
    const uf = ra("ZodNever", (e, t) => {
      ku.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => $p(0, 0, t);
    });
    function df(e) {
      return function (e, t) {
        return new e({
          type: "never",
          ...Ca(t)
        });
      }(uf, e);
    }
    const pf = ra("ZodVoid", (e, t) => {
      Iu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Fp(0, e);
    });
    function mf(e) {
      return function (e, t) {
        return new e({
          type: "void",
          ...Ca(t)
        });
      }(pf, e);
    }
    const hf = ra("ZodDate", (e, t) => {
      xu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Lp(0, e), e.min = (t, r) => e.check(Qd(t, r)), e.max = (t, r) => e.check(Yd(t, r));
      const r = e._zod.bag;
      e.minDate = r.minimum ? new Date(r.minimum) : null, e.maxDate = r.maximum ? new Date(r.maximum) : null;
    });
    function ff(e) {
      return function (e, t) {
        return new e({
          type: "date",
          ...Ca(t)
        });
      }(hf, e);
    }
    const gf = ra("ZodArray", (e, t) => {
      Cu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => em(e, t, r, n), e.element = t.element, e.min = (t, r) => e.check(cp(t, r)), e.nonempty = t => e.check(cp(1, t)), e.max = (t, r) => e.check(ap(t, r)), e.length = (t, r) => e.check(lp(t, r)), e.unwrap = () => e.element;
    });
    function yf(e, t) {
      return function (e, t, r) {
        return new e({
          type: "array",
          element: t,
          ...Ca(r)
        });
      }(gf, e, t);
    }
    function wf(e) {
      const t = e._zod.def.shape;
      return Lf(Object.keys(t));
    }
    const vf = ra("ZodObject", (e, t) => {
      Ru.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => tm(e, t, r, n), ha(e, "shape", () => t.shape), e.keyof = () => Lf(Object.keys(e._zod.def.shape)), e.catchall = t => e.clone({
        ...e._zod.def,
        catchall: t
      }), e.passthrough = () => e.clone({
        ...e._zod.def,
        catchall: lf()
      }), e.loose = () => e.clone({
        ...e._zod.def,
        catchall: lf()
      }), e.strict = () => e.clone({
        ...e._zod.def,
        catchall: df()
      }), e.strip = () => e.clone({
        ...e._zod.def,
        catchall: void 0
      }), e.extend = t => function (e, t) {
        if (!ba(t)) throw new Error("Invalid input to extend: expected a plain object");
        const r = e._zod.def.checks;
        if (r && r.length > 0) {
          const r = e._zod.def.shape;
          for (const e in t) if (void 0 !== Object.getOwnPropertyDescriptor(r, e)) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
        }
        const n = ga(e._zod.def, {
          get shape() {
            const r = {
              ...e._zod.def.shape,
              ...t
            };
            return fa(this, "shape", r), r;
          }
        });
        return Ea(e, n);
      }(e, t), e.safeExtend = t => function (e, t) {
        if (!ba(t)) throw new Error("Invalid input to safeExtend: expected a plain object");
        const r = ga(e._zod.def, {
          get shape() {
            const r = {
              ...e._zod.def.shape,
              ...t
            };
            return fa(this, "shape", r), r;
          }
        });
        return Ea(e, r);
      }(e, t), e.merge = t => function (e, t) {
        const r = ga(e._zod.def, {
          get shape() {
            const r = {
              ...e._zod.def.shape,
              ...t._zod.def.shape
            };
            return fa(this, "shape", r), r;
          },
          get catchall() {
            return t._zod.def.catchall;
          },
          checks: []
        });
        return Ea(e, r);
      }(e, t), e.pick = t => function (e, t) {
        const r = e._zod.def,
          n = r.checks;
        if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
        return Ea(e, ga(e._zod.def, {
          get shape() {
            const e = {};
            for (const n in t) {
              if (!(n in r.shape)) throw new Error(`Unrecognized key: "${n}"`);
              t[n] && (e[n] = r.shape[n]);
            }
            return fa(this, "shape", e), e;
          },
          checks: []
        }));
      }(e, t), e.omit = t => function (e, t) {
        const r = e._zod.def,
          n = r.checks;
        if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
        const s = ga(e._zod.def, {
          get shape() {
            const n = {
              ...e._zod.def.shape
            };
            for (const e in t) {
              if (!(e in r.shape)) throw new Error(`Unrecognized key: "${e}"`);
              t[e] && delete n[e];
            }
            return fa(this, "shape", n), n;
          },
          checks: []
        });
        return Ea(e, s);
      }(e, t), e.partial = (...t) => function (e, t, r) {
        const n = t._zod.def.checks;
        if (n && n.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
        const s = ga(t._zod.def, {
          get shape() {
            const n = t._zod.def.shape,
              s = {
                ...n
              };
            if (r) for (const t in r) {
              if (!(t in n)) throw new Error(`Unrecognized key: "${t}"`);
              r[t] && (s[t] = e ? new e({
                type: "optional",
                innerType: n[t]
              }) : n[t]);
            } else for (const t in n) s[t] = e ? new e({
              type: "optional",
              innerType: n[t]
            }) : n[t];
            return fa(this, "shape", s), s;
          },
          checks: []
        });
        return Ea(t, s);
      }(Yf, e, t[0]), e.required = (...t) => function (e, t, r) {
        const n = ga(t._zod.def, {
          get shape() {
            const n = t._zod.def.shape,
              s = {
                ...n
              };
            if (r) for (const t in r) {
              if (!(t in s)) throw new Error(`Unrecognized key: "${t}"`);
              r[t] && (s[t] = new e({
                type: "nonoptional",
                innerType: n[t]
              }));
            } else for (const t in n) s[t] = new e({
              type: "nonoptional",
              innerType: n[t]
            });
            return fa(this, "shape", s), s;
          }
        });
        return Ea(t, n);
      }(ag, e, t[0]);
    });
    function _f(e, t) {
      const r = {
        type: "object",
        shape: e ?? {},
        ...Ca(t)
      };
      return new vf(r);
    }
    function bf(e, t) {
      return new vf({
        type: "object",
        shape: e,
        catchall: df(),
        ...Ca(t)
      });
    }
    function Sf(e, t) {
      return new vf({
        type: "object",
        shape: e,
        catchall: lf(),
        ...Ca(t)
      });
    }
    const kf = ra("ZodUnion", (e, t) => {
      Mu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => rm(e, t, r, n), e.options = t.options;
    });
    function If(e, t) {
      return new kf({
        type: "union",
        options: e,
        ...Ca(t)
      });
    }
    const xf = ra("ZodXor", (e, t) => {
      kf.init(e, t), Ou.init(e, t), e._zod.processJSONSchema = (t, r, n) => rm(e, t, r, n), e.options = t.options;
    });
    function Ef(e, t) {
      return new xf({
        type: "union",
        options: e,
        inclusive: !1,
        ...Ca(t)
      });
    }
    const Cf = ra("ZodDiscriminatedUnion", (e, t) => {
      kf.init(e, t), Du.init(e, t);
    });
    function Tf(e, t, r) {
      return new Cf({
        type: "union",
        options: t,
        discriminator: e,
        ...Ca(r)
      });
    }
    const Pf = ra("ZodIntersection", (e, t) => {
      Nu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => nm(e, t, r, n);
    });
    function Af(e, t) {
      return new Pf({
        type: "intersection",
        left: e,
        right: t
      });
    }
    const Jf = ra("ZodTuple", (e, t) => {
      $u.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => sm(e, t, r, n), e.rest = t => e.clone({
        ...e._zod.def,
        rest: t
      });
    });
    function Rf(e, t, r) {
      const n = t instanceof Nl;
      return new Jf({
        type: "tuple",
        items: e,
        rest: n ? t : null,
        ...Ca(n ? r : t)
      });
    }
    const Bf = ra("ZodRecord", (e, t) => {
      ju.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => om(e, t, r, n), e.keyType = t.keyType, e.valueType = t.valueType;
    });
    function Mf(e, t, r) {
      return new Bf({
        type: "record",
        keyType: e,
        valueType: t,
        ...Ca(r)
      });
    }
    function qf(e, t, r) {
      const n = Ea(e);
      return n._zod.values = void 0, new Bf({
        type: "record",
        keyType: n,
        valueType: t,
        ...Ca(r)
      });
    }
    function Of(e, t, r) {
      return new Bf({
        type: "record",
        keyType: e,
        valueType: t,
        mode: "loose",
        ...Ca(r)
      });
    }
    const Df = ra("ZodMap", (e, t) => {
      Gu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Qp(0, e), e.keyType = t.keyType, e.valueType = t.valueType, e.min = (...t) => e.check(op(...t)), e.nonempty = t => e.check(op(1, t)), e.max = (...t) => e.check(sp(...t)), e.size = (...t) => e.check(ip(...t));
    });
    function Nf(e, t, r) {
      return new Df({
        type: "map",
        keyType: e,
        valueType: t,
        ...Ca(r)
      });
    }
    const Uf = ra("ZodSet", (e, t) => {
      Hu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Xp(0, e), e.min = (...t) => e.check(op(...t)), e.nonempty = t => e.check(op(1, t)), e.max = (...t) => e.check(sp(...t)), e.size = (...t) => e.check(ip(...t));
    });
    function Ff(e, t) {
      return new Uf({
        type: "set",
        valueType: e,
        ...Ca(t)
      });
    }
    const $f = ra("ZodEnum", (e, t) => {
      Ku.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => jp(e, 0, r), e.enum = t.entries, e.options = Object.values(t.entries);
      const r = new Set(Object.keys(t.entries));
      e.extract = (e, n) => {
        const s = {};
        for (const n of e) {
          if (!r.has(n)) throw new Error(`Key ${n} not found in enum`);
          s[n] = t.entries[n];
        }
        return new $f({
          ...t,
          checks: [],
          ...Ca(n),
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
        return new $f({
          ...t,
          checks: [],
          ...Ca(n),
          entries: s
        });
      };
    });
    function Lf(e, t) {
      const r = Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e;
      return new $f({
        type: "enum",
        entries: r,
        ...Ca(t)
      });
    }
    function jf(e, t) {
      return new $f({
        type: "enum",
        entries: e,
        ...Ca(t)
      });
    }
    const Gf = ra("ZodLiteral", (e, t) => {
      Vu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => Gp(e, t, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
        get() {
          if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
          return t.values[0];
        }
      });
    });
    function zf(e, t) {
      return new Gf({
        type: "literal",
        values: Array.isArray(e) ? e : [e],
        ...Ca(t)
      });
    }
    const Hf = ra("ZodFile", (e, t) => {
      Yu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => Wp(e, 0, r), e.min = (t, r) => e.check(op(t, r)), e.max = (t, r) => e.check(sp(t, r)), e.mime = (t, r) => e.check(yp(Array.isArray(t) ? t : [t], r));
    });
    function Wf(e) {
      return function (e, t) {
        return new e({
          type: "file",
          ...Ca(t)
        });
      }(Hf, e);
    }
    const Kf = ra("ZodTransform", (e, t) => {
      Zu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Zp(0, e), e._zod.parse = (r, n) => {
        if ("backward" === n.direction) throw new sa(e.constructor.name);
        r.addIssue = n => {
          if ("string" == typeof n) r.issues.push(Da(n, r.value, t));else {
            const t = n;
            t.fatal && (t.continue = !1), t.code ?? (t.code = "custom"), t.input ?? (t.input = r.value), t.inst ?? (t.inst = e), r.issues.push(Da(t));
          }
        };
        const s = t.transform(r.value, r);
        return s instanceof Promise ? s.then(e => (r.value = e, r)) : (r.value = s, r);
      };
    });
    function Vf(e) {
      return new Kf({
        type: "transform",
        transform: e
      });
    }
    const Yf = ra("ZodOptional", (e, t) => {
      Xu.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => hm(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    function Zf(e) {
      return new Yf({
        type: "optional",
        innerType: e
      });
    }
    const Qf = ra("ZodExactOptional", (e, t) => {
      ed.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => hm(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    function Xf(e) {
      return new Qf({
        type: "optional",
        innerType: e
      });
    }
    const eg = ra("ZodNullable", (e, t) => {
      td.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => im(e, t, r, n), e.unwrap = () => e._zod.def.innerType;
    });
    function tg(e) {
      return new eg({
        type: "nullable",
        innerType: e
      });
    }
    function rg(e) {
      return Zf(tg(e));
    }
    const ng = ra("ZodDefault", (e, t) => {
      rd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => cm(e, t, r, n), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
    });
    function sg(e, t) {
      return new ng({
        type: "default",
        innerType: e,
        get defaultValue() {
          return "function" == typeof t ? t() : Sa(t);
        }
      });
    }
    const og = ra("ZodPrefault", (e, t) => {
      sd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => lm(e, t, r, n), e.unwrap = () => e._zod.def.innerType;
    });
    function ig(e, t) {
      return new og({
        type: "prefault",
        innerType: e,
        get defaultValue() {
          return "function" == typeof t ? t() : Sa(t);
        }
      });
    }
    const ag = ra("ZodNonOptional", (e, t) => {
      od.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => am(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    function cg(e, t) {
      return new ag({
        type: "nonoptional",
        innerType: e,
        ...Ca(t)
      });
    }
    const lg = ra("ZodSuccess", (e, t) => {
      ad.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Kp(0, 0, t), e.unwrap = () => e._zod.def.innerType;
    });
    function ug(e) {
      return new lg({
        type: "success",
        innerType: e
      });
    }
    const dg = ra("ZodCatch", (e, t) => {
      cd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => um(e, t, r, n), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
    });
    function pg(e, t) {
      return new dg({
        type: "catch",
        innerType: e,
        catchValue: "function" == typeof t ? t : () => t
      });
    }
    const mg = ra("ZodNaN", (e, t) => {
      ld.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => zp(0, e);
    });
    function hg(e) {
      return function (e, t) {
        return new e({
          type: "nan",
          ...Ca(t)
        });
      }(mg, e);
    }
    const fg = ra("ZodPipe", (e, t) => {
      ud.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => dm(e, t, 0, n), e.in = t.in, e.out = t.out;
    });
    function gg(e, t) {
      return new fg({
        type: "pipe",
        in: e,
        out: t
      });
    }
    const yg = ra("ZodCodec", (e, t) => {
      fg.init(e, t), pd.init(e, t);
    });
    function wg(e, t, r) {
      return new yg({
        type: "pipe",
        in: e,
        out: t,
        transform: r.decode,
        reverseTransform: r.encode
      });
    }
    const vg = ra("ZodReadonly", (e, t) => {
      fd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => pm(e, t, r, n), e.unwrap = () => e._zod.def.innerType;
    });
    function _g(e) {
      return new vg({
        type: "readonly",
        innerType: e
      });
    }
    const bg = ra("ZodTemplateLiteral", (e, t) => {
      yd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => Hp(e, 0, r);
    });
    function Sg(e, t) {
      return new bg({
        type: "template_literal",
        parts: e,
        ...Ca(t)
      });
    }
    const kg = ra("ZodLazy", (e, t) => {
      _d.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => fm(e, t, 0, n), e.unwrap = () => e._zod.def.getter();
    });
    function Ig(e) {
      return new kg({
        type: "lazy",
        getter: e
      });
    }
    const xg = ra("ZodPromise", (e, t) => {
      vd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (t, r, n) => mm(e, t, 0, n), e.unwrap = () => e._zod.def.innerType;
    });
    function Eg(e) {
      return new xg({
        type: "promise",
        innerType: e
      });
    }
    const Cg = ra("ZodFunction", (e, t) => {
      wd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Yp(0, e);
    });
    function Tg(e) {
      return new Cg({
        type: "function",
        input: Array.isArray(e?.input) ? Rf(e?.input) : e?.input ?? yf(lf()),
        output: e?.output ?? lf()
      });
    }
    const Pg = ra("ZodCustom", (e, t) => {
      bd.init(e, t), Nm.init(e, t), e._zod.processJSONSchema = (e, t, r) => Vp(0, e);
    });
    function Ag(e) {
      const t = new pl({
        check: "custom"
      });
      return t._zod.check = e, t;
    }
    function Jg(e, t) {
      return function (e, t, r) {
        const n = Ca(r);
        return n.abort ?? (n.abort = !0), new e({
          type: "custom",
          check: "custom",
          fn: t,
          ...n
        });
      }(Pg, e ?? (() => !0), t);
    }
    function Rg(e, t = {}) {
      return function (e, t, r) {
        return new e({
          type: "custom",
          check: "custom",
          fn: t,
          ...Ca(r)
        });
      }(Pg, e, t);
    }
    function Bg(e) {
      return Ip(e);
    }
    const Mg = function (e) {
        const t = new pl({
          check: "describe"
        });
        return t._zod.onattach = [t => {
          const r = Ed.get(t) ?? {};
          Ed.add(t, {
            ...r,
            description: e
          });
        }], t._zod.check = () => {}, t;
      },
      qg = function (e) {
        const t = new pl({
          check: "meta"
        });
        return t._zod.onattach = [t => {
          const r = Ed.get(t) ?? {};
          Ed.add(t, {
            ...r,
            ...e
          });
        }], t._zod.check = () => {}, t;
      };
    function Og(e, t = {}) {
      const r = new Pg({
        type: "custom",
        check: "custom",
        fn: t => t instanceof e,
        abort: !0,
        ...Ca(t)
      });
      return r._zod.bag.Class = e, r._zod.check = t => {
        t.value instanceof e || t.issues.push({
          code: "invalid_type",
          expected: e.name,
          input: t.value,
          inst: r,
          path: [...(r._zod.def.path ?? [])]
        });
      }, r;
    }
    const Dg = (...e) => function (e, t) {
      const r = Ca(t);
      let n = r.truthy ?? ["true", "1", "yes", "on", "y", "enabled"],
        s = r.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
      "sensitive" !== r.case && (n = n.map(e => "string" == typeof e ? e.toLowerCase() : e), s = s.map(e => "string" == typeof e ? e.toLowerCase() : e));
      const o = new Set(n),
        i = new Set(s),
        a = e.Codec ?? pd,
        c = e.Boolean ?? fu,
        l = new a({
          type: "pipe",
          in: new (e.String ?? Ul)({
            type: "string",
            error: r.error
          }),
          out: new c({
            type: "boolean",
            error: r.error
          }),
          transform: (e, t) => {
            let n = e;
            return "sensitive" !== r.case && (n = n.toLowerCase()), !!o.has(n) || !i.has(n) && (t.issues.push({
              code: "invalid_value",
              expected: "stringbool",
              values: [...o, ...i],
              input: t.value,
              inst: l,
              continue: !1
            }), {});
          },
          reverseTransform: (e, t) => !0 === e ? n[0] || "true" : s[0] || "false",
          error: r.error
        });
      return l;
    }({
      Codec: yg,
      Boolean: Hh,
      String: Fm
    }, ...e);
    function Ng(e) {
      const t = Ig(() => If([$m(e), Uh(), Wh(), sf(), yf(t), Mf($m(), t)]));
      return t;
    }
    function Ug(e, t) {
      return gg(Vf(e), t);
    }
    const Fg = "custom";
    var $g;
    $g || ($g = {});
    new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
    ia({
      localeError: kd()
    });