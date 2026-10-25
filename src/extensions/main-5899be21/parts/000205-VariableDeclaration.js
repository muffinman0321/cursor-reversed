const zdr = (t, r) => {
        sar.init(t, r), t.name = "ZodError", Object.defineProperties(t, {
          format: {
            value: r => function (t, r = t => t.message) {
              const e = {
                  _errors: []
                },
                n = t => {
                  for (const s of t.issues) if ("invalid_union" === s.code && s.errors.length) s.errors.map(t => n({
                    issues: t
                  }));else if ("invalid_key" === s.code) n({
                    issues: s.issues
                  });else if ("invalid_element" === s.code) n({
                    issues: s.issues
                  });else if (0 === s.path.length) e._errors.push(r(s));else {
                    let t = e,
                      n = 0;
                    for (; n < s.path.length;) {
                      const e = s.path[n];
                      n === s.path.length - 1 ? (t[e] = t[e] || {
                        _errors: []
                      }, t[e]._errors.push(r(s))) : t[e] = t[e] || {
                        _errors: []
                      }, t = t[e], n++;
                    }
                  }
                };
              return n(t), e;
            }(t, r)
          },
          flatten: {
            value: r => function (t, r = t => t.message) {
              const e = {},
                n = [];
              for (const s of t.issues) s.path.length > 0 ? (e[s.path[0]] = e[s.path[0]] || [], e[s.path[0]].push(r(s))) : n.push(r(s));
              return {
                formErrors: n,
                fieldErrors: e
              };
            }(t, r)
          },
          addIssue: {
            value: r => {
              t.issues.push(r), t.message = JSON.stringify(t.issues, Ior, 2);
            }
          },
          addIssues: {
            value: r => {
              t.issues.push(...r), t.message = JSON.stringify(t.issues, Ior, 2);
            }
          },
          isEmpty: {
            get: () => 0 === t.issues.length
          }
        });
      },
      Kdr = Sor("ZodError", zdr, {
        Parent: Error
      }),
      jdr = oar(Kdr),
      Vdr = uar(Kdr),
      Hdr = lar(Kdr),
      Wdr = dar(Kdr),
      Qdr = par(Kdr),
      Ydr = har(Kdr),
      Xdr = gar(Kdr),
      Zdr = _ar(Kdr),
      tfr = yar(Kdr),
      rfr = war(Kdr),
      efr = Jar(Kdr),
      nfr = Sar(Kdr),
      sfr = Sor("ZodType", (t, r) => (scr.init(t, r), Object.assign(t["~standard"], {
        jsonSchema: {
          input: Ymr(t, "input"),
          output: Ymr(t, "output")
        }
      }), t.toJSONSchema = ((t, r = {}) => e => {
        const n = jmr({
          ...e,
          processors: r
        });
        return Vmr(t, n), Hmr(n, t), Wmr(n, t);
      })(t, {}), t.def = r, t.type = r.type, Object.defineProperty(t, "_def", {
        value: r
      }), t.check = (...e) => t.clone(Aor(r, {
        checks: [...(r.checks ?? []), ...e.map(t => "function" == typeof t ? {
          _zod: {
            check: t,
            def: {
              check: "custom"
            },
            onattach: []
          }
        } : t)]
      }), {
        parent: !0
      }), t.with = t.check, t.clone = (r, e) => Kor(t, r, e), t.brand = () => t, t.register = (r, e) => (r.add(t, e), t), t.parse = (r, e) => jdr(t, r, e, {
        callee: t.parse
      }), t.safeParse = (r, e) => Hdr(t, r, e), t.parseAsync = async (r, e) => Vdr(t, r, e, {
        callee: t.parseAsync
      }), t.safeParseAsync = async (r, e) => Wdr(t, r, e), t.spa = t.safeParseAsync, t.encode = (r, e) => Qdr(t, r, e), t.decode = (r, e) => Ydr(t, r, e), t.encodeAsync = async (r, e) => Xdr(t, r, e), t.decodeAsync = async (r, e) => Zdr(t, r, e), t.safeEncode = (r, e) => tfr(t, r, e), t.safeDecode = (r, e) => rfr(t, r, e), t.safeEncodeAsync = async (r, e) => efr(t, r, e), t.safeDecodeAsync = async (r, e) => nfr(t, r, e), t.refine = (r, e) => t.check(Yhr(r, e)), t.superRefine = r => t.check(Xhr(r)), t.overwrite = r => t.check(Mmr(r)), t.optional = () => ghr(t), t.exactOptional = () => yhr(t), t.nullable = () => Jhr(t), t.nullish = () => ghr(Jhr(t)), t.nonoptional = r => Phr(t, r), t.array = () => Opr(t), t.or = r => Gpr([t, r]), t.and = r => Wpr(t, r), t.transform = r => Ahr(t, phr(r)), t.default = r => qhr(t, r), t.prefault = r => vhr(t, r), t.catch = r => Ehr(t, r), t.pipe = r => Ahr(t, r), t.readonly = () => $hr(t), t.describe = r => {
        const e = t.clone();
        return jlr.add(e, {
          description: r
        }), e;
      }, Object.defineProperty(t, "description", {
        get: () => jlr.get(t)?.description,
        configurable: !0
      }), t.meta = (...r) => {
        if (0 === r.length) return jlr.get(t);
        const e = t.clone();
        return jlr.add(e, r[0]), e;
      }, t.isOptional = () => t.safeParse(void 0).success, t.isNullable = () => t.safeParse(null).success, t.apply = r => r(t), t)),
      ifr = Sor("_ZodString", (t, r) => {
        icr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Zmr(t, r, e);
        const e = t._zod.bag;
        t.format = e.format ?? null, t.minLength = e.minimum ?? null, t.maxLength = e.maximum ?? null, t.regex = (...r) => t.check(xmr(...r)), t.includes = (...r) => t.check(Cmr(...r)), t.startsWith = (...r) => t.check(Umr(...r)), t.endsWith = (...r) => t.check(Amr(...r)), t.min = (...r) => t.check(Imr(...r)), t.max = (...r) => t.check(Pmr(...r)), t.length = (...r) => t.check(Tmr(...r)), t.nonempty = (...r) => t.check(Imr(1, ...r)), t.lowercase = r => t.check(Emr(r)), t.uppercase = r => t.check(Rmr(r)), t.trim = () => t.check(Dmr()), t.normalize = (...r) => t.check($mr(...r)), t.toLowerCase = () => t.check(Fmr()), t.toUpperCase = () => t.check(Lmr()), t.slugify = () => t.check(Gmr());
      }),
      ofr = Sor("ZodString", (t, r) => {
        icr.init(t, r), ifr.init(t, r), t.email = r => t.check(Vlr(cfr, r)), t.url = r => t.check(Zlr(yfr, r)), t.jwt = r => t.check(pmr(Yfr, r)), t.emoji = r => t.check(tmr(Sfr, r)), t.guid = r => t.check(Hlr(mfr, r)), t.uuid = r => t.check(Wlr(ffr, r)), t.uuidv4 = r => t.check(Qlr(ffr, r)), t.uuidv6 = r => t.check(Ylr(ffr, r)), t.uuidv7 = r => t.check(Xlr(ffr, r)), t.nanoid = r => t.check(rmr(qfr, r)), t.guid = r => t.check(Hlr(mfr, r)), t.cuid = r => t.check(emr(vfr, r)), t.cuid2 = r => t.check(nmr(Pfr, r)), t.ulid = r => t.check(smr(Tfr, r)), t.base64 = r => t.check(mmr(Kfr, r)), t.base64url = r => t.check(dmr(Vfr, r)), t.xid = r => t.check(imr(Efr, r)), t.ksuid = r => t.check(omr(Cfr, r)), t.ipv4 = r => t.check(amr(Afr, r)), t.ipv6 = r => t.check(umr($fr, r)), t.cidrv4 = r => t.check(cmr(Ffr, r)), t.cidrv6 = r => t.check(lmr(Gfr, r)), t.e164 = r => t.check(fmr(Wfr, r)), t.datetime = r => t.check(Ndr(r)), t.date = r => t.check($dr(r)), t.time = r => t.check(Fdr(r)), t.duration = r => t.check(Gdr(r));
      });
    function afr(t) {
      return function (t, r) {
        return new t({
          type: "string",
          ...jor(r)
        });
      }(ofr, t);
    }
    const ufr = Sor("ZodStringFormat", (t, r) => {
        ocr.init(t, r), ifr.init(t, r);
      }),
      cfr = Sor("ZodEmail", (t, r) => {
        ccr.init(t, r), ufr.init(t, r);
      });
    function lfr(t) {
      return Vlr(cfr, t);
    }
    const mfr = Sor("ZodGUID", (t, r) => {
      acr.init(t, r), ufr.init(t, r);
    });
    function dfr(t) {
      return Hlr(mfr, t);
    }
    const ffr = Sor("ZodUUID", (t, r) => {
      ucr.init(t, r), ufr.init(t, r);
    });
    function pfr(t) {
      return Wlr(ffr, t);
    }
    function hfr(t) {
      return Qlr(ffr, t);
    }
    function gfr(t) {
      return Ylr(ffr, t);
    }
    function _fr(t) {
      return Xlr(ffr, t);
    }
    const yfr = Sor("ZodURL", (t, r) => {
      lcr.init(t, r), ufr.init(t, r);
    });
    function wfr(t) {
      return Zlr(yfr, t);
    }
    function Jfr(t) {
      return Zlr(yfr, {
        protocol: /^https?$/,
        hostname: Xar,
        ...jor(t)
      });
    }
    const Sfr = Sor("ZodEmoji", (t, r) => {
      mcr.init(t, r), ufr.init(t, r);
    });
    function Bfr(t) {
      return tmr(Sfr, t);
    }
    const qfr = Sor("ZodNanoID", (t, r) => {
      dcr.init(t, r), ufr.init(t, r);
    });
    function bfr(t) {
      return rmr(qfr, t);
    }
    const vfr = Sor("ZodCUID", (t, r) => {
      fcr.init(t, r), ufr.init(t, r);
    });
    function kfr(t) {
      return emr(vfr, t);
    }
    const Pfr = Sor("ZodCUID2", (t, r) => {
      pcr.init(t, r), ufr.init(t, r);
    });
    function Ifr(t) {
      return nmr(Pfr, t);
    }
    const Tfr = Sor("ZodULID", (t, r) => {
      hcr.init(t, r), ufr.init(t, r);
    });
    function xfr(t) {
      return smr(Tfr, t);
    }
    const Efr = Sor("ZodXID", (t, r) => {
      gcr.init(t, r), ufr.init(t, r);
    });
    function Rfr(t) {
      return imr(Efr, t);
    }
    const Cfr = Sor("ZodKSUID", (t, r) => {
      _cr.init(t, r), ufr.init(t, r);
    });
    function Ufr(t) {
      return omr(Cfr, t);
    }
    const Afr = Sor("ZodIPv4", (t, r) => {
      Bcr.init(t, r), ufr.init(t, r);
    });
    function Ofr(t) {
      return amr(Afr, t);
    }
    const Nfr = Sor("ZodMAC", (t, r) => {
      bcr.init(t, r), ufr.init(t, r);
    });
    function Mfr(t) {
      return function (t, r) {
        return new t({
          type: "string",
          format: "mac",
          check: "string_format",
          abort: !1,
          ...jor(r)
        });
      }(Nfr, t);
    }
    const $fr = Sor("ZodIPv6", (t, r) => {
      qcr.init(t, r), ufr.init(t, r);
    });
    function Dfr(t) {
      return umr($fr, t);
    }
    const Ffr = Sor("ZodCIDRv4", (t, r) => {
      vcr.init(t, r), ufr.init(t, r);
    });
    function Lfr(t) {
      return cmr(Ffr, t);
    }
    const Gfr = Sor("ZodCIDRv6", (t, r) => {
      kcr.init(t, r), ufr.init(t, r);
    });
    function zfr(t) {
      return lmr(Gfr, t);
    }
    const Kfr = Sor("ZodBase64", (t, r) => {
      Icr.init(t, r), ufr.init(t, r);
    });
    function jfr(t) {
      return mmr(Kfr, t);
    }
    const Vfr = Sor("ZodBase64URL", (t, r) => {
      Tcr.init(t, r), ufr.init(t, r);
    });
    function Hfr(t) {
      return dmr(Vfr, t);
    }
    const Wfr = Sor("ZodE164", (t, r) => {
      xcr.init(t, r), ufr.init(t, r);
    });
    function Qfr(t) {
      return fmr(Wfr, t);
    }
    const Yfr = Sor("ZodJWT", (t, r) => {
      Ecr.init(t, r), ufr.init(t, r);
    });
    function Xfr(t) {
      return pmr(Yfr, t);
    }
    const Zfr = Sor("ZodCustomStringFormat", (t, r) => {
      Rcr.init(t, r), ufr.init(t, r);
    });
    function tpr(t, r, e = {}) {
      return Kmr(Zfr, t, r, e);
    }
    function rpr(t) {
      return Kmr(Zfr, "hostname", Yar, t);
    }
    function epr(t) {
      return Kmr(Zfr, "hex", pur, t);
    }
    function npr(r, e) {
      const n = `${r}_${e?.enc ?? "hex"}`,
        s = t[n];
      if (!s) throw new Error(`Unrecognized hash format: ${n}`);
      return Kmr(Zfr, n, s, e);
    }
    const spr = Sor("ZodNumber", (t, r) => {
      Ccr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => tdr(t, r, e), t.gt = (r, e) => t.check(_mr(r, e)), t.gte = (r, e) => t.check(ymr(r, e)), t.min = (r, e) => t.check(ymr(r, e)), t.lt = (r, e) => t.check(hmr(r, e)), t.lte = (r, e) => t.check(gmr(r, e)), t.max = (r, e) => t.check(gmr(r, e)), t.int = r => t.check(apr(r)), t.safe = r => t.check(apr(r)), t.positive = r => t.check(_mr(0, r)), t.nonnegative = r => t.check(ymr(0, r)), t.negative = r => t.check(hmr(0, r)), t.nonpositive = r => t.check(gmr(0, r)), t.multipleOf = (r, e) => t.check(qmr(r, e)), t.step = (r, e) => t.check(qmr(r, e)), t.finite = () => t;
      const e = t._zod.bag;
      t.minValue = Math.max(e.minimum ?? Number.NEGATIVE_INFINITY, e.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, t.maxValue = Math.min(e.maximum ?? Number.POSITIVE_INFINITY, e.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, t.isInt = (e.format ?? "").includes("int") || Number.isSafeInteger(e.multipleOf ?? .5), t.isFinite = !0, t.format = e.format ?? null;
    });
    function ipr(t) {
      return function (t, r) {
        return new t({
          type: "number",
          checks: [],
          ...jor(r)
        });
      }(spr, t);
    }
    const opr = Sor("ZodNumberFormat", (t, r) => {
      Ucr.init(t, r), spr.init(t, r);
    });
    function apr(t) {
      return function (t, r) {
        return new t({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "safeint",
          ...jor(r)
        });
      }(opr, t);
    }
    function upr(t) {
      return function (t, r) {
        return new t({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "float32",
          ...jor(r)
        });
      }(opr, t);
    }
    function cpr(t) {
      return function (t, r) {
        return new t({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "float64",
          ...jor(r)
        });
      }(opr, t);
    }
    function lpr(t) {
      return function (t, r) {
        return new t({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "int32",
          ...jor(r)
        });
      }(opr, t);
    }
    function mpr(t) {
      return function (t, r) {
        return new t({
          type: "number",
          check: "number_format",
          abort: !1,
          format: "uint32",
          ...jor(r)
        });
      }(opr, t);
    }
    const dpr = Sor("ZodBoolean", (t, r) => {
      Acr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => rdr(0, 0, r);
    });
    function fpr(t) {
      return function (t, r) {
        return new t({
          type: "boolean",
          ...jor(r)
        });
      }(dpr, t);
    }
    const ppr = Sor("ZodBigInt", (t, r) => {
      Ocr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => edr(0, t), t.gte = (r, e) => t.check(ymr(r, e)), t.min = (r, e) => t.check(ymr(r, e)), t.gt = (r, e) => t.check(_mr(r, e)), t.gte = (r, e) => t.check(ymr(r, e)), t.min = (r, e) => t.check(ymr(r, e)), t.lt = (r, e) => t.check(hmr(r, e)), t.lte = (r, e) => t.check(gmr(r, e)), t.max = (r, e) => t.check(gmr(r, e)), t.positive = r => t.check(_mr(BigInt(0), r)), t.negative = r => t.check(hmr(BigInt(0), r)), t.nonpositive = r => t.check(gmr(BigInt(0), r)), t.nonnegative = r => t.check(ymr(BigInt(0), r)), t.multipleOf = (r, e) => t.check(qmr(r, e));
      const e = t._zod.bag;
      t.minValue = e.minimum ?? null, t.maxValue = e.maximum ?? null, t.format = e.format ?? null;
    });
    function hpr(t) {
      return function (t, r) {
        return new t({
          type: "bigint",
          ...jor(r)
        });
      }(ppr, t);
    }
    const gpr = Sor("ZodBigIntFormat", (t, r) => {
      Ncr.init(t, r), ppr.init(t, r);
    });
    function _pr(t) {
      return function (t, r) {
        return new t({
          type: "bigint",
          check: "bigint_format",
          abort: !1,
          format: "int64",
          ...jor(r)
        });
      }(gpr, t);
    }
    function ypr(t) {
      return function (t, r) {
        return new t({
          type: "bigint",
          check: "bigint_format",
          abort: !1,
          format: "uint64",
          ...jor(r)
        });
      }(gpr, t);
    }
    const wpr = Sor("ZodSymbol", (t, r) => {
      Mcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => ndr(0, t);
    });
    function Jpr(t) {
      return function (t, r) {
        return new t({
          type: "symbol",
          ...jor(r)
        });
      }(wpr, t);
    }
    const Spr = Sor("ZodUndefined", (t, r) => {
      $cr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => idr(0, t);
    });
    function Bpr(t) {
      return function (t, r) {
        return new t({
          type: "undefined",
          ...jor(r)
        });
      }(Spr, t);
    }
    const qpr = Sor("ZodNull", (t, r) => {
      Dcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => sdr(0, t, r);
    });
    function bpr(t) {
      return function (t, r) {
        return new t({
          type: "null",
          ...jor(r)
        });
      }(qpr, t);
    }
    const vpr = Sor("ZodAny", (t, r) => {
      Fcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => {};
    });
    function kpr() {
      return function (t) {
        return new t({
          type: "any"
        });
      }(vpr);
    }
    const Ppr = Sor("ZodUnknown", (t, r) => {
      Lcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => {};
    });
    function Ipr() {
      return function (t) {
        return new t({
          type: "unknown"
        });
      }(Ppr);
    }
    const Tpr = Sor("ZodNever", (t, r) => {
      Gcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => adr(0, 0, r);
    });
    function xpr(t) {
      return function (t, r) {
        return new t({
          type: "never",
          ...jor(r)
        });
      }(Tpr, t);
    }
    const Epr = Sor("ZodVoid", (t, r) => {
      zcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => odr(0, t);
    });
    function Rpr(t) {
      return function (t, r) {
        return new t({
          type: "void",
          ...jor(r)
        });
      }(Epr, t);
    }
    const Cpr = Sor("ZodDate", (t, r) => {
      Kcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => udr(0, t), t.min = (r, e) => t.check(ymr(r, e)), t.max = (r, e) => t.check(gmr(r, e));
      const e = t._zod.bag;
      t.minDate = e.minimum ? new Date(e.minimum) : null, t.maxDate = e.maximum ? new Date(e.maximum) : null;
    });
    function Upr(t) {
      return function (t, r) {
        return new t({
          type: "date",
          ...jor(r)
        });
      }(Cpr, t);
    }
    const Apr = Sor("ZodArray", (t, r) => {
      Vcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Jdr(t, r, e, n), t.element = r.element, t.min = (r, e) => t.check(Imr(r, e)), t.nonempty = r => t.check(Imr(1, r)), t.max = (r, e) => t.check(Pmr(r, e)), t.length = (r, e) => t.check(Tmr(r, e)), t.unwrap = () => t.element;
    });
    function Opr(t, r) {
      return function (t, r, e) {
        return new t({
          type: "array",
          element: r,
          ...jor(e)
        });
      }(Apr, t, r);
    }
    function Npr(t) {
      const r = t._zod.def.shape;
      return ahr(Object.keys(r));
    }
    const Mpr = Sor("ZodObject", (t, r) => {
      Xcr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Sdr(t, r, e, n), Cor(t, "shape", () => r.shape), t.keyof = () => ahr(Object.keys(t._zod.def.shape)), t.catchall = r => t.clone({
        ...t._zod.def,
        catchall: r
      }), t.passthrough = () => t.clone({
        ...t._zod.def,
        catchall: Ipr()
      }), t.loose = () => t.clone({
        ...t._zod.def,
        catchall: Ipr()
      }), t.strict = () => t.clone({
        ...t._zod.def,
        catchall: xpr()
      }), t.strip = () => t.clone({
        ...t._zod.def,
        catchall: void 0
      }), t.extend = r => function (t, r) {
        if (!Dor(r)) throw new Error("Invalid input to extend: expected a plain object");
        const e = t._zod.def.checks;
        if (e && e.length > 0) {
          const e = t._zod.def.shape;
          for (const t in r) if (void 0 !== Object.getOwnPropertyDescriptor(e, t)) throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
        }
        const n = Aor(t._zod.def, {
          get shape() {
            const e = {
              ...t._zod.def.shape,
              ...r
            };
            return Uor(this, "shape", e), e;
          }
        });
        return Kor(t, n);
      }(t, r), t.safeExtend = r => function (t, r) {
        if (!Dor(r)) throw new Error("Invalid input to safeExtend: expected a plain object");
        const e = Aor(t._zod.def, {
          get shape() {
            const e = {
              ...t._zod.def.shape,
              ...r
            };
            return Uor(this, "shape", e), e;
          }
        });
        return Kor(t, e);
      }(t, r), t.merge = r => function (t, r) {
        const e = Aor(t._zod.def, {
          get shape() {
            const e = {
              ...t._zod.def.shape,
              ...r._zod.def.shape
            };
            return Uor(this, "shape", e), e;
          },
          get catchall() {
            return r._zod.def.catchall;
          },
          checks: []
        });
        return Kor(t, e);
      }(t, r), t.pick = r => function (t, r) {
        const e = t._zod.def,
          n = e.checks;
        if (n && n.length > 0) throw new Error(".pick() cannot be used on object schemas containing refinements");
        return Kor(t, Aor(t._zod.def, {
          get shape() {
            const t = {};
            for (const n in r) {
              if (!(n in e.shape)) throw new Error(`Unrecognized key: "${n}"`);
              r[n] && (t[n] = e.shape[n]);
            }
            return Uor(this, "shape", t), t;
          },
          checks: []
        }));
      }(t, r), t.omit = r => function (t, r) {
        const e = t._zod.def,
          n = e.checks;
        if (n && n.length > 0) throw new Error(".omit() cannot be used on object schemas containing refinements");
        const s = Aor(t._zod.def, {
          get shape() {
            const n = {
              ...t._zod.def.shape
            };
            for (const t in r) {
              if (!(t in e.shape)) throw new Error(`Unrecognized key: "${t}"`);
              r[t] && delete n[t];
            }
            return Uor(this, "shape", n), n;
          },
          checks: []
        });
        return Kor(t, s);
      }(t, r), t.partial = (...r) => function (t, r, e) {
        const n = r._zod.def.checks;
        if (n && n.length > 0) throw new Error(".partial() cannot be used on object schemas containing refinements");
        const s = Aor(r._zod.def, {
          get shape() {
            const n = r._zod.def.shape,
              s = {
                ...n
              };
            if (e) for (const r in e) {
              if (!(r in n)) throw new Error(`Unrecognized key: "${r}"`);
              e[r] && (s[r] = t ? new t({
                type: "optional",
                innerType: n[r]
              }) : n[r]);
            } else for (const r in n) s[r] = t ? new t({
              type: "optional",
              innerType: n[r]
            }) : n[r];
            return Uor(this, "shape", s), s;
          },
          checks: []
        });
        return Kor(r, s);
      }(hhr, t, r[0]), t.required = (...r) => function (t, r, e) {
        const n = Aor(r._zod.def, {
          get shape() {
            const n = r._zod.def.shape,
              s = {
                ...n
              };
            if (e) for (const r in e) {
              if (!(r in s)) throw new Error(`Unrecognized key: "${r}"`);
              e[r] && (s[r] = new t({
                type: "nonoptional",
                innerType: n[r]
              }));
            } else for (const r in n) s[r] = new t({
              type: "nonoptional",
              innerType: n[r]
            });
            return Uor(this, "shape", s), s;
          }
        });
        return Kor(r, n);
      }(khr, t, r[0]);
    });
    function $pr(t, r) {
      const e = {
        type: "object",
        shape: t ?? {},
        ...jor(r)
      };
      return new Mpr(e);
    }
    function Dpr(t, r) {
      return new Mpr({
        type: "object",
        shape: t,
        catchall: xpr(),
        ...jor(r)
      });
    }
    function Fpr(t, r) {
      return new Mpr({
        type: "object",
        shape: t,
        catchall: Ipr(),
        ...jor(r)
      });
    }
    const Lpr = Sor("ZodUnion", (t, r) => {
      tlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Bdr(t, r, e, n), t.options = r.options;
    });
    function Gpr(t, r) {
      return new Lpr({
        type: "union",
        options: t,
        ...jor(r)
      });
    }
    const zpr = Sor("ZodXor", (t, r) => {
      Lpr.init(t, r), elr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Bdr(t, r, e, n), t.options = r.options;
    });
    function Kpr(t, r) {
      return new zpr({
        type: "union",
        options: t,
        inclusive: !1,
        ...jor(r)
      });
    }
    const jpr = Sor("ZodDiscriminatedUnion", (t, r) => {
      Lpr.init(t, r), nlr.init(t, r);
    });
    function Vpr(t, r, e) {
      return new jpr({
        type: "union",
        options: r,
        discriminator: t,
        ...jor(e)
      });
    }
    const Hpr = Sor("ZodIntersection", (t, r) => {
      slr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => qdr(t, r, e, n);
    });
    function Wpr(t, r) {
      return new Hpr({
        type: "intersection",
        left: t,
        right: r
      });
    }
    const Qpr = Sor("ZodTuple", (t, r) => {
      alr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => bdr(t, r, e, n), t.rest = r => t.clone({
        ...t._zod.def,
        rest: r
      });
    });
    function Ypr(t, r, e) {
      const n = r instanceof scr;
      return new Qpr({
        type: "tuple",
        items: t,
        rest: n ? r : null,
        ...jor(n ? e : r)
      });
    }
    const Xpr = Sor("ZodRecord", (t, r) => {
      clr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => vdr(t, r, e, n), t.keyType = r.keyType, t.valueType = r.valueType;
    });
    function Zpr(t, r, e) {
      return new Xpr({
        type: "record",
        keyType: t,
        valueType: r,
        ...jor(e)
      });
    }
    function thr(t, r, e) {
      const n = Kor(t);
      return n._zod.values = void 0, new Xpr({
        type: "record",
        keyType: n,
        valueType: r,
        ...jor(e)
      });
    }
    function rhr(t, r, e) {
      return new Xpr({
        type: "record",
        keyType: t,
        valueType: r,
        mode: "loose",
        ...jor(e)
      });
    }
    const ehr = Sor("ZodMap", (t, r) => {
      llr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => ydr(0, t), t.keyType = r.keyType, t.valueType = r.valueType, t.min = (...r) => t.check(vmr(...r)), t.nonempty = r => t.check(vmr(1, r)), t.max = (...r) => t.check(bmr(...r)), t.size = (...r) => t.check(kmr(...r));
    });
    function nhr(t, r, e) {
      return new ehr({
        type: "map",
        keyType: t,
        valueType: r,
        ...jor(e)
      });
    }
    const shr = Sor("ZodSet", (t, r) => {
      dlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => wdr(0, t), t.min = (...r) => t.check(vmr(...r)), t.nonempty = r => t.check(vmr(1, r)), t.max = (...r) => t.check(bmr(...r)), t.size = (...r) => t.check(kmr(...r));
    });
    function ihr(t, r) {
      return new shr({
        type: "set",
        valueType: t,
        ...jor(r)
      });
    }
    const ohr = Sor("ZodEnum", (t, r) => {
      plr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => cdr(t, 0, e), t.enum = r.entries, t.options = Object.values(r.entries);
      const e = new Set(Object.keys(r.entries));
      t.extract = (t, n) => {
        const s = {};
        for (const n of t) {
          if (!e.has(n)) throw new Error(`Key ${n} not found in enum`);
          s[n] = r.entries[n];
        }
        return new ohr({
          ...r,
          checks: [],
          ...jor(n),
          entries: s
        });
      }, t.exclude = (t, n) => {
        const s = {
          ...r.entries
        };
        for (const r of t) {
          if (!e.has(r)) throw new Error(`Key ${r} not found in enum`);
          delete s[r];
        }
        return new ohr({
          ...r,
          checks: [],
          ...jor(n),
          entries: s
        });
      };
    });
    function ahr(t, r) {
      const e = Array.isArray(t) ? Object.fromEntries(t.map(t => [t, t])) : t;
      return new ohr({
        type: "enum",
        entries: e,
        ...jor(r)
      });
    }
    function uhr(t, r) {
      return new ohr({
        type: "enum",
        entries: t,
        ...jor(r)
      });
    }
    const chr = Sor("ZodLiteral", (t, r) => {
      hlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => ldr(t, r, e), t.values = new Set(r.values), Object.defineProperty(t, "value", {
        get() {
          if (r.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
          return r.values[0];
        }
      });
    });
    function lhr(t, r) {
      return new chr({
        type: "literal",
        values: Array.isArray(t) ? t : [t],
        ...jor(r)
      });
    }
    const mhr = Sor("ZodFile", (t, r) => {
      glr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => fdr(t, 0, e), t.min = (r, e) => t.check(vmr(r, e)), t.max = (r, e) => t.check(bmr(r, e)), t.mime = (r, e) => t.check(Nmr(Array.isArray(r) ? r : [r], e));
    });
    function dhr(t) {
      return function (t, r) {
        return new t({
          type: "file",
          ...jor(r)
        });
      }(mhr, t);
    }
    const fhr = Sor("ZodTransform", (t, r) => {
      _lr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => _dr(0, t), t._zod.parse = (e, n) => {
        if ("backward" === n.direction) throw new qor(t.constructor.name);
        e.addIssue = n => {
          if ("string" == typeof n) e.issues.push(ear(n, e.value, r));else {
            const r = n;
            r.fatal && (r.continue = !1), r.code ?? (r.code = "custom"), r.input ?? (r.input = e.value), r.inst ?? (r.inst = t), e.issues.push(ear(r));
          }
        };
        const s = r.transform(e.value, e);
        return s instanceof Promise ? s.then(t => (e.value = t, e)) : (e.value = s, e);
      };
    });
    function phr(t) {
      return new fhr({
        type: "transform",
        transform: t
      });
    }
    const hhr = Sor("ZodOptional", (t, r) => {
      wlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Udr(t, r, 0, n), t.unwrap = () => t._zod.def.innerType;
    });
    function ghr(t) {
      return new hhr({
        type: "optional",
        innerType: t
      });
    }
    const _hr = Sor("ZodExactOptional", (t, r) => {
      Jlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Udr(t, r, 0, n), t.unwrap = () => t._zod.def.innerType;
    });
    function yhr(t) {
      return new _hr({
        type: "optional",
        innerType: t
      });
    }
    const whr = Sor("ZodNullable", (t, r) => {
      Slr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => kdr(t, r, e, n), t.unwrap = () => t._zod.def.innerType;
    });
    function Jhr(t) {
      return new whr({
        type: "nullable",
        innerType: t
      });
    }
    function Shr(t) {
      return ghr(Jhr(t));
    }
    const Bhr = Sor("ZodDefault", (t, r) => {
      Blr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Idr(t, r, e, n), t.unwrap = () => t._zod.def.innerType, t.removeDefault = t.unwrap;
    });
    function qhr(t, r) {
      return new Bhr({
        type: "default",
        innerType: t,
        get defaultValue() {
          return "function" == typeof r ? r() : For(r);
        }
      });
    }
    const bhr = Sor("ZodPrefault", (t, r) => {
      blr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Tdr(t, r, e, n), t.unwrap = () => t._zod.def.innerType;
    });
    function vhr(t, r) {
      return new bhr({
        type: "prefault",
        innerType: t,
        get defaultValue() {
          return "function" == typeof r ? r() : For(r);
        }
      });
    }
    const khr = Sor("ZodNonOptional", (t, r) => {
      vlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Pdr(t, r, 0, n), t.unwrap = () => t._zod.def.innerType;
    });
    function Phr(t, r) {
      return new khr({
        type: "nonoptional",
        innerType: t,
        ...jor(r)
      });
    }
    const Ihr = Sor("ZodSuccess", (t, r) => {
      Plr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => pdr(0, 0, r), t.unwrap = () => t._zod.def.innerType;
    });
    function Thr(t) {
      return new Ihr({
        type: "success",
        innerType: t
      });
    }
    const xhr = Sor("ZodCatch", (t, r) => {
      Ilr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => xdr(t, r, e, n), t.unwrap = () => t._zod.def.innerType, t.removeCatch = t.unwrap;
    });
    function Ehr(t, r) {
      return new xhr({
        type: "catch",
        innerType: t,
        catchValue: "function" == typeof r ? r : () => r
      });
    }
    const Rhr = Sor("ZodNaN", (t, r) => {
      Tlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => mdr(0, t);
    });
    function Chr(t) {
      return function (t, r) {
        return new t({
          type: "nan",
          ...jor(r)
        });
      }(Rhr, t);
    }
    const Uhr = Sor("ZodPipe", (t, r) => {
      xlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Edr(t, r, 0, n), t.in = r.in, t.out = r.out;
    });
    function Ahr(t, r) {
      return new Uhr({
        type: "pipe",
        in: t,
        out: r
      });
    }
    const Ohr = Sor("ZodCodec", (t, r) => {
      Uhr.init(t, r), Rlr.init(t, r);
    });
    function Nhr(t, r, e) {
      return new Ohr({
        type: "pipe",
        in: t,
        out: r,
        transform: e.decode,
        reverseTransform: e.encode
      });
    }
    const Mhr = Sor("ZodReadonly", (t, r) => {
      Alr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Rdr(t, r, e, n), t.unwrap = () => t._zod.def.innerType;
    });
    function $hr(t) {
      return new Mhr({
        type: "readonly",
        innerType: t
      });
    }
    const Dhr = Sor("ZodTemplateLiteral", (t, r) => {
      Nlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => ddr(t, 0, e);
    });
    function Fhr(t, r) {
      return new Dhr({
        type: "template_literal",
        parts: t,
        ...jor(r)
      });
    }
    const Lhr = Sor("ZodLazy", (t, r) => {
      Dlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Adr(t, r, 0, n), t.unwrap = () => t._zod.def.getter();
    });
    function Ghr(t) {
      return new Lhr({
        type: "lazy",
        getter: t
      });
    }
    const zhr = Sor("ZodPromise", (t, r) => {
      $lr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (r, e, n) => Cdr(t, r, 0, n), t.unwrap = () => t._zod.def.innerType;
    });
    function Khr(t) {
      return new zhr({
        type: "promise",
        innerType: t
      });
    }
    const jhr = Sor("ZodFunction", (t, r) => {
      Mlr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => gdr(0, t);
    });
    function Vhr(t) {
      return new jhr({
        type: "function",
        input: Array.isArray(t?.input) ? Ypr(t?.input) : t?.input ?? Opr(Ipr()),
        output: t?.output ?? Ipr()
      });
    }
    const Hhr = Sor("ZodCustom", (t, r) => {
      Flr.init(t, r), sfr.init(t, r), t._zod.processJSONSchema = (t, r, e) => hdr(0, t);
    });
    function Whr(t) {
      const r = new Rur({
        check: "custom"
      });
      return r._zod.check = t, r;
    }
    function Qhr(t, r) {
      return function (t, r, e) {
        const n = jor(e);
        return n.abort ?? (n.abort = !0), new t({
          type: "custom",
          check: "custom",
          fn: r,
          ...n
        });
      }(Hhr, t ?? (() => !0), r);
    }
    function Yhr(t, r = {}) {
      return function (t, r, e) {
        return new t({
          type: "custom",
          check: "custom",
          fn: r,
          ...jor(e)
        });
      }(Hhr, t, r);
    }
    function Xhr(t) {
      return zmr(t);
    }
    const Zhr = function (t) {
        const r = new Rur({
          check: "describe"
        });
        return r._zod.onattach = [r => {
          const e = jlr.get(r) ?? {};
          jlr.add(r, {
            ...e,
            description: t
          });
        }], r._zod.check = () => {}, r;
      },
      tgr = function (t) {
        const r = new Rur({
          check: "meta"
        });
        return r._zod.onattach = [r => {
          const e = jlr.get(r) ?? {};
          jlr.add(r, {
            ...e,
            ...t
          });
        }], r._zod.check = () => {}, r;
      };