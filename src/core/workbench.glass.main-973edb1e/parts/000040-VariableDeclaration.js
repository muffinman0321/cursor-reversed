var IC,
  Vti,
  Xmn,
  nO,
  Kti,
  Qmn,
  QOe,
  Zmn,
  Yti,
  Xti,
  Qti,
  Zti,
  Jti,
  eni,
  tni,
  nni,
  Ikr,
  ini,
  rni,
  sni,
  oni,
  ani,
  lni,
  cni,
  H9t,
  Jmn,
  Abt,
  efn,
  tfn,
  uni,
  xkr,
  Akr,
  Rkr,
  Pkr,
  Mkr,
  Dkr,
  Nkr,
  dni,
  Lkr,
  nfn,
  ifn,
  Okr,
  Fkr,
  Bkr,
  Ukr,
  rfn,
  jkr,
  $kr,
  W9t,
  Hkr,
  Wkr,
  Gkr,
  hni,
  qkr,
  zkr,
  Vkr,
  Kkr,
  pni,
  Ykr,
  Xkr,
  Qkr,
  mni,
  fni,
  Zkr,
  Jkr,
  e0r,
  t0r,
  n0r,
  sfn,
  fFo,
  gFo,
  vFo,
  i0r = L({
    "schemas.js"() {
      E(), pz(), pz(), Hti(), dkr(), U5o(), bkr(), Cwd(), IC = Na("ZodType", (t, e) => (z0.init(t, e), Object.assign(t["~standard"], {
        jsonSchema: {
          input: Ymn(t, "input"),
          output: Ymn(t, "output")
        }
      }), t.toJSONSchema = t5o(t, {}), t.def = e, t.type = e.type, Object.defineProperty(t, "_def", {
        value: e
      }), t.check = (...n) => t.clone(Px.mergeDefs(e, {
        checks: [...(e.checks ?? []), ...n.map(i => typeof i == "function" ? {
          _zod: {
            check: i,
            def: {
              check: "custom"
            },
            onattach: []
          }
        } : i)]
      }), {
        parent: !0
      }), t.with = t.check, t.clone = (n, i) => Fke(t, n, i), t.brand = () => t, t.register = (n, i) => (n.add(t, i), t), t.parse = (n, i) => H5o(t, n, i, {
        callee: t.parse
      }), t.safeParse = (n, i) => G5o(t, n, i), t.parseAsync = async (n, i) => W5o(t, n, i, {
        callee: t.parseAsync
      }), t.safeParseAsync = async (n, i) => q5o(t, n, i), t.spa = t.safeParseAsync, t.encode = (n, i) => z5o(t, n, i), t.decode = (n, i) => V5o(t, n, i), t.encodeAsync = async (n, i) => K5o(t, n, i), t.decodeAsync = async (n, i) => Y5o(t, n, i), t.safeEncode = (n, i) => X5o(t, n, i), t.safeDecode = (n, i) => Q5o(t, n, i), t.safeEncodeAsync = async (n, i) => Z5o(t, n, i), t.safeDecodeAsync = async (n, i) => J5o(t, n, i), t.refine = (n, i) => t.check(pFo(n, i)), t.superRefine = n => t.check(mFo(n)), t.overwrite = n => t.check(ptt(n)), t.optional = () => Gti(t), t.exactOptional = () => oFo(t), t.nullable = () => qti(t), t.nullish = () => Gti(qti(t)), t.nonoptional = n => cFo(t, n), t.array = () => Wti(t), t.or = n => wkr([t, n]), t.and = n => iFo(t, n), t.transform = n => zti(t, Tkr(n)), t.default = n => aFo(t, n), t.prefault = n => lFo(t, n), t.catch = n => uFo(t, n), t.pipe = n => zti(t, n), t.readonly = () => dFo(t), t.describe = n => {
        const i = t.clone();
        return Bke.add(i, {
          description: n
        }), i;
      }, Object.defineProperty(t, "description", {
        get() {
          return Bke.get(t)?.description;
        },
        configurable: !0
      }), t.meta = (...n) => {
        if (n.length === 0) return Bke.get(t);
        const i = t.clone();
        return Bke.add(i, n[0]), i;
      }, t.isOptional = () => t.safeParse(void 0).success, t.isNullable = () => t.safeParse(null).success, t.apply = n => n(t), t)), Vti = Na("_ZodString", (t, e) => {
        j9t.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (i, r, s) => n5o(t, i, r, s);
        const n = t._zod.bag;
        t.format = n.format ?? null, t.minLength = n.minimum ?? null, t.maxLength = n.maximum ?? null, t.regex = (...i) => t.check(ekr(...i)), t.includes = (...i) => t.check(ikr(...i)), t.startsWith = (...i) => t.check(rkr(...i)), t.endsWith = (...i) => t.check(skr(...i)), t.min = (...i) => t.check(fve(...i)), t.max = (...i) => t.check(jse(...i)), t.length = (...i) => t.check(jti(...i)), t.nonempty = (...i) => t.check(fve(1, ...i)), t.lowercase = i => t.check(tkr(i)), t.uppercase = i => t.check(nkr(i)), t.trim = () => t.check(v$e()), t.normalize = (...i) => t.check(akr(...i)), t.toLowerCase = () => t.check(lkr()), t.toUpperCase = () => t.check(ckr()), t.slugify = () => t.check(ukr());
      }), Xmn = Na("ZodString", (t, e) => {
        j9t.init(t, e), Vti.init(t, e), t.email = n => t.check(T6o(Kti, n)), t.url = n => t.check(ZSr(Zmn, n)), t.jwt = n => t.check(G6o(cni, n)), t.emoji = n => t.check(R6o(Yti, n)), t.guid = n => t.check(QSr(Qmn, n)), t.uuid = n => t.check(E6o(QOe, n)), t.uuidv4 = n => t.check(I6o(QOe, n)), t.uuidv6 = n => t.check(x6o(QOe, n)), t.uuidv7 = n => t.check(A6o(QOe, n)), t.nanoid = n => t.check(P6o(Xti, n)), t.guid = n => t.check(QSr(Qmn, n)), t.cuid = n => t.check(M6o(Qti, n)), t.cuid2 = n => t.check(D6o(Zti, n)), t.ulid = n => t.check(N6o(Jti, n)), t.base64 = n => t.check($6o(oni, n)), t.base64url = n => t.check(H6o(ani, n)), t.xid = n => t.check(L6o(eni, n)), t.ksuid = n => t.check(O6o(tni, n)), t.ipv4 = n => t.check(F6o(nni, n)), t.ipv6 = n => t.check(B6o(ini, n)), t.cidrv4 = n => t.check(U6o(rni, n)), t.cidrv6 = n => t.check(j6o(sni, n)), t.e164 = n => t.check(W6o(lni, n)), t.datetime = n => t.check(_wd(n)), t.date = n => t.check(bwd(n)), t.time = n => t.check(ywd(n)), t.duration = n => t.check(Swd(n));
      }), nO = Na("ZodStringFormat", (t, e) => {
        eO.init(t, e), Vti.init(t, e);
      }), Kti = Na("ZodEmail", (t, e) => {
        EOo.init(t, e), nO.init(t, e);
      }), Qmn = Na("ZodGUID", (t, e) => {
        COo.init(t, e), nO.init(t, e);
      }), QOe = Na("ZodUUID", (t, e) => {
        TOo.init(t, e), nO.init(t, e);
      }), Zmn = Na("ZodURL", (t, e) => {
        IOo.init(t, e), nO.init(t, e);
      }), Yti = Na("ZodEmoji", (t, e) => {
        xOo.init(t, e), nO.init(t, e);
      }), Xti = Na("ZodNanoID", (t, e) => {
        AOo.init(t, e), nO.init(t, e);
      }), Qti = Na("ZodCUID", (t, e) => {
        ROo.init(t, e), nO.init(t, e);
      }), Zti = Na("ZodCUID2", (t, e) => {
        POo.init(t, e), nO.init(t, e);
      }), Jti = Na("ZodULID", (t, e) => {
        MOo.init(t, e), nO.init(t, e);
      }), eni = Na("ZodXID", (t, e) => {
        DOo.init(t, e), nO.init(t, e);
      }), tni = Na("ZodKSUID", (t, e) => {
        NOo.init(t, e), nO.init(t, e);
      }), nni = Na("ZodIPv4", (t, e) => {
        UOo.init(t, e), nO.init(t, e);
      }), Ikr = Na("ZodMAC", (t, e) => {
        $Oo.init(t, e), nO.init(t, e);
      }), ini = Na("ZodIPv6", (t, e) => {
        jOo.init(t, e), nO.init(t, e);
      }), rni = Na("ZodCIDRv4", (t, e) => {
        HOo.init(t, e), nO.init(t, e);
      }), sni = Na("ZodCIDRv6", (t, e) => {
        WOo.init(t, e), nO.init(t, e);
      }), oni = Na("ZodBase64", (t, e) => {
        GOo.init(t, e), nO.init(t, e);
      }), ani = Na("ZodBase64URL", (t, e) => {
        qOo.init(t, e), nO.init(t, e);
      }), lni = Na("ZodE164", (t, e) => {
        zOo.init(t, e), nO.init(t, e);
      }), cni = Na("ZodJWT", (t, e) => {
        VOo.init(t, e), nO.init(t, e);
      }), H9t = Na("ZodCustomStringFormat", (t, e) => {
        KOo.init(t, e), nO.init(t, e);
      }), Jmn = Na("ZodNumber", (t, e) => {
        Lti.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (i, r, s) => i5o(t, i, r, s), t.gt = (i, r) => t.check(Ibt(i, r)), t.gte = (i, r) => t.check(mve(i, r)), t.min = (i, r) => t.check(mve(i, r)), t.lt = (i, r) => t.check(Ebt(i, r)), t.lte = (i, r) => t.check(TAe(i, r)), t.max = (i, r) => t.check(TAe(i, r)), t.int = i => t.check(Skr(i)), t.safe = i => t.check(Skr(i)), t.positive = i => t.check(Ibt(0, i)), t.nonnegative = i => t.check(mve(0, i)), t.negative = i => t.check(Ebt(0, i)), t.nonpositive = i => t.check(TAe(0, i)), t.multipleOf = (i, r) => t.check(Gmn(i, r)), t.step = (i, r) => t.check(Gmn(i, r)), t.finite = () => t;
        const n = t._zod.bag;
        t.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, t.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, t.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? .5), t.isFinite = !0, t.format = n.format ?? null;
      }), Abt = Na("ZodNumberFormat", (t, e) => {
        MSr.init(t, e), Jmn.init(t, e);
      }), efn = Na("ZodBoolean", (t, e) => {
        Oti.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => r5o(t, n, i, r);
      }), tfn = Na("ZodBigInt", (t, e) => {
        DSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (i, r, s) => s5o(t, i, r, s), t.gte = (i, r) => t.check(mve(i, r)), t.min = (i, r) => t.check(mve(i, r)), t.gt = (i, r) => t.check(Ibt(i, r)), t.gte = (i, r) => t.check(mve(i, r)), t.min = (i, r) => t.check(mve(i, r)), t.lt = (i, r) => t.check(Ebt(i, r)), t.lte = (i, r) => t.check(TAe(i, r)), t.max = (i, r) => t.check(TAe(i, r)), t.positive = i => t.check(Ibt(BigInt(0), i)), t.negative = i => t.check(Ebt(BigInt(0), i)), t.nonpositive = i => t.check(TAe(BigInt(0), i)), t.nonnegative = i => t.check(mve(BigInt(0), i)), t.multipleOf = (i, r) => t.check(Gmn(i, r));
        const n = t._zod.bag;
        t.minValue = n.minimum ?? null, t.maxValue = n.maximum ?? null, t.format = n.format ?? null;
      }), uni = Na("ZodBigIntFormat", (t, e) => {
        YOo.init(t, e), tfn.init(t, e);
      }), xkr = Na("ZodSymbol", (t, e) => {
        XOo.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => o5o(t, n, i, r);
      }), Akr = Na("ZodUndefined", (t, e) => {
        QOo.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => l5o(t, n, i, r);
      }), Rkr = Na("ZodNull", (t, e) => {
        ZOo.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => a5o(t, n, i, r);
      }), Pkr = Na("ZodAny", (t, e) => {
        JOo.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => d5o(t, n, i, r);
      }), Mkr = Na("ZodUnknown", (t, e) => {
        NSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => h5o(t, n, i, r);
      }), Dkr = Na("ZodNever", (t, e) => {
        LSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => u5o(t, n, i, r);
      }), Nkr = Na("ZodVoid", (t, e) => {
        e6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => c5o(t, n, i, r);
      }), dni = Na("ZodDate", (t, e) => {
        t6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (i, r, s) => p5o(t, i, r, s), t.min = (i, r) => t.check(mve(i, r)), t.max = (i, r) => t.check(TAe(i, r));
        const n = t._zod.bag;
        t.minDate = n.minimum ? new Date(n.minimum) : null, t.maxDate = n.maximum ? new Date(n.maximum) : null;
      }), Lkr = Na("ZodArray", (t, e) => {
        OSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => T5o(t, n, i, r), t.element = e.element, t.min = (n, i) => t.check(fve(n, i)), t.nonempty = n => t.check(fve(1, n)), t.max = (n, i) => t.check(jse(n, i)), t.length = (n, i) => t.check(jti(n, i)), t.unwrap = () => t.element;
      }), nfn = Na("ZodObject", (t, e) => {
        n6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => E5o(t, n, i, r), Px.defineLazy(t, "shape", () => e.shape), t.keyof = () => Ckr(Object.keys(t._zod.def.shape)), t.catchall = n => t.clone({
          ...t._zod.def,
          catchall: n
        }), t.passthrough = () => t.clone({
          ...t._zod.def,
          catchall: $9t()
        }), t.loose = () => t.clone({
          ...t._zod.def,
          catchall: $9t()
        }), t.strict = () => t.clone({
          ...t._zod.def,
          catchall: kkr()
        }), t.strip = () => t.clone({
          ...t._zod.def,
          catchall: void 0
        }), t.extend = n => Px.extend(t, n), t.safeExtend = n => Px.safeExtend(t, n), t.merge = n => Px.merge(t, n), t.pick = n => Px.pick(t, n), t.omit = n => Px.omit(t, n), t.partial = (...n) => Px.partial(hni, t, n[0]), t.required = (...n) => Px.required(pni, t, n[0]);
      }), ifn = Na("ZodUnion", (t, e) => {
        $mn.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => hkr(t, n, i, r), t.options = e.options;
      }), Okr = Na("ZodXor", (t, e) => {
        ifn.init(t, e), i6o.init(t, e), t._zod.processJSONSchema = (n, i, r) => hkr(t, n, i, r), t.options = e.options;
      }), Fkr = Na("ZodDiscriminatedUnion", (t, e) => {
        ifn.init(t, e), BSr.init(t, e);
      }), Bkr = Na("ZodIntersection", (t, e) => {
        r6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => I5o(t, n, i, r);
      }), Ukr = Na("ZodTuple", (t, e) => {
        USr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => x5o(t, n, i, r), t.rest = n => t.clone({
          ...t._zod.def,
          rest: n
        });
      }), rfn = Na("ZodRecord", (t, e) => {
        jSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => A5o(t, n, i, r), t.keyType = e.keyType, t.valueType = e.valueType;
      }), jkr = Na("ZodMap", (t, e) => {
        s6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => w5o(t, n, i, r), t.keyType = e.keyType, t.valueType = e.valueType, t.min = (...n) => t.check(xbt(...n)), t.nonempty = n => t.check(xbt(1, n)), t.max = (...n) => t.check(qmn(...n)), t.size = (...n) => t.check(Uti(...n));
      }), $kr = Na("ZodSet", (t, e) => {
        o6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => C5o(t, n, i, r), t.min = (...n) => t.check(xbt(...n)), t.nonempty = n => t.check(xbt(1, n)), t.max = (...n) => t.check(qmn(...n)), t.size = (...n) => t.check(Uti(...n));
      }), W9t = Na("ZodEnum", (t, e) => {
        $Sr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (i, r, s) => m5o(t, i, r, s), t.enum = e.entries, t.options = Object.values(e.entries);
        const n = new Set(Object.keys(e.entries));
        t.extract = (i, r) => {
          const s = {};
          for (const o of i) if (n.has(o)) s[o] = e.entries[o];else throw new Error(`Key ${o} not found in enum`);
          return new W9t({
            ...e,
            checks: [],
            ...Px.normalizeParams(r),
            entries: s
          });
        }, t.exclude = (i, r) => {
          const s = {
            ...e.entries
          };
          for (const o of i) if (n.has(o)) delete s[o];else throw new Error(`Key ${o} not found in enum`);
          return new W9t({
            ...e,
            checks: [],
            ...Px.normalizeParams(r),
            entries: s
          });
        };
      }), Hkr = Na("ZodLiteral", (t, e) => {
        HSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => f5o(t, n, i, r), t.values = new Set(e.values), Object.defineProperty(t, "value", {
          get() {
            if (e.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
            return e.values[0];
          }
        });
      }), Wkr = Na("ZodFile", (t, e) => {
        a6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => _5o(t, n, i, r), t.min = (n, i) => t.check(xbt(n, i)), t.max = (n, i) => t.check(qmn(n, i)), t.mime = (n, i) => t.check(okr(Array.isArray(n) ? n : [n], i));
      }), Gkr = Na("ZodTransform", (t, e) => {
        WSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => k5o(t, n, i, r), t._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new Cti(t.constructor.name);
          n.addIssue = s => {
            if (typeof s == "string") n.issues.push(Px.issue(s, n.value, e));else {
              const o = s;
              o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = n.value), o.inst ?? (o.inst = t), n.issues.push(Px.issue(o));
            }
          };
          const r = e.transform(n.value, n);
          return r instanceof Promise ? r.then(s => (n.value = s, n)) : (n.value = r, n);
        };
      }), hni = Na("ZodOptional", (t, e) => {
        Fti.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => pkr(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), qkr = Na("ZodExactOptional", (t, e) => {
        GSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => pkr(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), zkr = Na("ZodNullable", (t, e) => {
        qSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => R5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), Vkr = Na("ZodDefault", (t, e) => {
        l6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => M5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType, t.removeDefault = t.unwrap;
      }), Kkr = Na("ZodPrefault", (t, e) => {
        c6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => D5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), pni = Na("ZodNonOptional", (t, e) => {
        u6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => P5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), Ykr = Na("ZodSuccess", (t, e) => {
        d6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => b5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), Xkr = Na("ZodCatch", (t, e) => {
        zSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => N5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType, t.removeCatch = t.unwrap;
      }), Qkr = Na("ZodNaN", (t, e) => {
        h6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => g5o(t, n, i, r);
      }), mni = Na("ZodPipe", (t, e) => {
        VSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => L5o(t, n, i, r), t.in = e.in, t.out = e.out;
      }), fni = Na("ZodCodec", (t, e) => {
        mni.init(t, e), KSr.init(t, e);
      }), Zkr = Na("ZodReadonly", (t, e) => {
        p6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => O5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), Jkr = Na("ZodTemplateLiteral", (t, e) => {
        m6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => v5o(t, n, i, r);
      }), e0r = Na("ZodLazy", (t, e) => {
        v6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => B5o(t, n, i, r), t.unwrap = () => t._zod.def.getter();
      }), t0r = Na("ZodPromise", (t, e) => {
        g6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => F5o(t, n, i, r), t.unwrap = () => t._zod.def.innerType;
      }), n0r = Na("ZodFunction", (t, e) => {
        f6o.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => S5o(t, n, i, r);
      }), sfn = Na("ZodCustom", (t, e) => {
        YSr.init(t, e), IC.init(t, e), t._zod.processJSONSchema = (n, i, r) => y5o(t, n, i, r);
      }), fFo = uwd, gFo = dwd, vFo = (...t) => hwd({
        Codec: fni,
        Boolean: efn,
        String: Xmn
      }, ...t);
    }
  });
function ps1(t) {
  Use({
    customError: t
  });
}
function ms1() {
  return Use().customError;
}
var OCd,
  _Fo,
  fs1 = L({
    "compat.js"() {
      E(), pz(), pz(), OCd = {
        invalid_type: "invalid_type",
        too_big: "too_big",
        too_small: "too_small",
        invalid_format: "invalid_format",
        not_multiple_of: "not_multiple_of",
        unrecognized_keys: "unrecognized_keys",
        invalid_union: "invalid_union",
        invalid_key: "invalid_key",
        invalid_element: "invalid_element",
        invalid_value: "invalid_value",
        custom: "custom"
      }, _Fo || (_Fo = {});
    }
  });
function gs1(t, e) {
  const n = t.$schema;
  return n === "https://json-schema.org/draft/2020-12/schema" ? "draft-2020-12" : n === "http://json-schema.org/draft-07/schema#" ? "draft-7" : n === "http://json-schema.org/draft-04/schema#" ? "draft-4" : e ?? "draft-2020-12";
}
function vs1(t, e) {
  if (!t.startsWith("#")) throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  const n = t.slice(1).split("/").filter(Boolean);
  if (n.length === 0) return e.rootSchema;
  const i = e.version === "draft-2020-12" ? "$defs" : "definitions";
  if (n[0] === i) {
    const r = n[1];
    if (!r || !e.defs[r]) throw new Error(`Reference not found: ${t}`);
    return e.defs[r];
  }
  throw new Error(`Reference not found: ${t}`);
}
function FCd(t, e) {
  if (t.not !== void 0) {
    if (typeof t.not == "object" && Object.keys(t.not).length === 0) return kg.never();
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (t.unevaluatedItems !== void 0) throw new Error("unevaluatedItems is not supported");
  if (t.unevaluatedProperties !== void 0) throw new Error("unevaluatedProperties is not supported");
  if (t.if !== void 0 || t.then !== void 0 || t.else !== void 0) throw new Error("Conditional schemas (if/then/else) are not supported");
  if (t.dependentSchemas !== void 0 || t.dependentRequired !== void 0) throw new Error("dependentSchemas and dependentRequired are not supported");
  if (t.$ref) {
    const r = t.$ref;
    if (e.refs.has(r)) return e.refs.get(r);
    if (e.processing.has(r)) return kg.lazy(() => {
      if (!e.refs.has(r)) throw new Error(`Circular reference not resolved: ${r}`);
      return e.refs.get(r);
    });
    e.processing.add(r);
    const s = vs1(r, e),
      o = $se(s, e);
    return e.refs.set(r, o), e.processing.delete(r), o;
  }
  if (t.enum !== void 0) {
    const r = t.enum;
    if (e.version === "openapi-3.0" && t.nullable === !0 && r.length === 1 && r[0] === null) return kg.null();
    if (r.length === 0) return kg.never();
    if (r.length === 1) return kg.literal(r[0]);
    if (r.every(o => typeof o == "string")) return kg.enum(r);
    const s = r.map(o => kg.literal(o));
    return s.length < 2 ? s[0] : kg.union([s[0], s[1], ...s.slice(2)]);
  }
  if (t.const !== void 0) return kg.literal(t.const);
  const n = t.type;
  if (Array.isArray(n)) {
    const r = n.map(s => {
      const o = {
        ...t,
        type: s
      };
      return FCd(o, e);
    });
    return r.length === 0 ? kg.never() : r.length === 1 ? r[0] : kg.union(r);
  }
  if (!n) return kg.any();
  let i;
  switch (n) {
    case "string":
      {
        let r = kg.string();
        if (t.format) {
          const s = t.format;
          s === "email" ? r = r.check(kg.email()) : s === "uri" || s === "uri-reference" ? r = r.check(kg.url()) : s === "uuid" || s === "guid" ? r = r.check(kg.uuid()) : s === "date-time" ? r = r.check(kg.iso.datetime()) : s === "date" ? r = r.check(kg.iso.date()) : s === "time" ? r = r.check(kg.iso.time()) : s === "duration" ? r = r.check(kg.iso.duration()) : s === "ipv4" ? r = r.check(kg.ipv4()) : s === "ipv6" ? r = r.check(kg.ipv6()) : s === "mac" ? r = r.check(kg.mac()) : s === "cidr" ? r = r.check(kg.cidrv4()) : s === "cidr-v6" ? r = r.check(kg.cidrv6()) : s === "base64" ? r = r.check(kg.base64()) : s === "base64url" ? r = r.check(kg.base64url()) : s === "e164" ? r = r.check(kg.e164()) : s === "jwt" ? r = r.check(kg.jwt()) : s === "emoji" ? r = r.check(kg.emoji()) : s === "nanoid" ? r = r.check(kg.nanoid()) : s === "cuid" ? r = r.check(kg.cuid()) : s === "cuid2" ? r = r.check(kg.cuid2()) : s === "ulid" ? r = r.check(kg.ulid()) : s === "xid" ? r = r.check(kg.xid()) : s === "ksuid" && (r = r.check(kg.ksuid()));
        }
        typeof t.minLength == "number" && (r = r.min(t.minLength)), typeof t.maxLength == "number" && (r = r.max(t.maxLength)), t.pattern && (r = r.regex(new RegExp(t.pattern))), i = r;
        break;
      }
    case "number":
    case "integer":
      {
        let r = n === "integer" ? kg.number().int() : kg.number();
        typeof t.minimum == "number" && (r = r.min(t.minimum)), typeof t.maximum == "number" && (r = r.max(t.maximum)), typeof t.exclusiveMinimum == "number" ? r = r.gt(t.exclusiveMinimum) : t.exclusiveMinimum === !0 && typeof t.minimum == "number" && (r = r.gt(t.minimum)), typeof t.exclusiveMaximum == "number" ? r = r.lt(t.exclusiveMaximum) : t.exclusiveMaximum === !0 && typeof t.maximum == "number" && (r = r.lt(t.maximum)), typeof t.multipleOf == "number" && (r = r.multipleOf(t.multipleOf)), i = r;
        break;
      }
    case "boolean":
      {
        i = kg.boolean();
        break;
      }
    case "null":
      {
        i = kg.null();
        break;
      }
    case "object":
      {
        const r = {},
          s = t.properties || {},
          o = new Set(t.required || []);
        for (const [l, c] of Object.entries(s)) {
          const u = $se(c, e);
          r[l] = o.has(l) ? u : u.optional();
        }
        if (t.propertyNames) {
          const l = $se(t.propertyNames, e),
            c = t.additionalProperties && typeof t.additionalProperties == "object" ? $se(t.additionalProperties, e) : kg.any();
          if (Object.keys(r).length === 0) {
            i = kg.record(l, c);
            break;
          }
          const u = kg.object(r).passthrough(),
            d = kg.looseRecord(l, c);
          i = kg.intersection(u, d);
          break;
        }
        if (t.patternProperties) {
          const l = t.patternProperties,
            c = Object.keys(l),
            u = [];
          for (const h of c) {
            const p = $se(l[h], e),
              f = kg.string().regex(new RegExp(h));
            u.push(kg.looseRecord(f, p));
          }
          const d = [];
          if (Object.keys(r).length > 0 && d.push(kg.object(r).passthrough()), d.push(...u), d.length === 0) i = kg.object({}).passthrough();else if (d.length === 1) i = d[0];else {
            let h = kg.intersection(d[0], d[1]);
            for (let p = 2; p < d.length; p++) h = kg.intersection(h, d[p]);
            i = h;
          }
          break;
        }
        const a = kg.object(r);
        t.additionalProperties === !1 ? i = a.strict() : typeof t.additionalProperties == "object" ? i = a.catchall($se(t.additionalProperties, e)) : i = a.passthrough();
        break;
      }
    case "array":
      {
        const r = t.prefixItems,
          s = t.items;
        if (r && Array.isArray(r)) {
          const o = r.map(l => $se(l, e)),
            a = s && typeof s == "object" && !Array.isArray(s) ? $se(s, e) : void 0;
          a ? i = kg.tuple(o).rest(a) : i = kg.tuple(o), typeof t.minItems == "number" && (i = i.check(kg.minLength(t.minItems))), typeof t.maxItems == "number" && (i = i.check(kg.maxLength(t.maxItems)));
        } else if (Array.isArray(s)) {
          const o = s.map(l => $se(l, e)),
            a = t.additionalItems && typeof t.additionalItems == "object" ? $se(t.additionalItems, e) : void 0;
          a ? i = kg.tuple(o).rest(a) : i = kg.tuple(o), typeof t.minItems == "number" && (i = i.check(kg.minLength(t.minItems))), typeof t.maxItems == "number" && (i = i.check(kg.maxLength(t.maxItems)));
        } else if (s !== void 0) {
          const o = $se(s, e);
          let a = kg.array(o);
          typeof t.minItems == "number" && (a = a.min(t.minItems)), typeof t.maxItems == "number" && (a = a.max(t.maxItems)), i = a;
        } else i = kg.array(kg.any());
        break;
      }
    default:
      throw new Error(`Unsupported type: ${n}`);
  }
  return t.description && (i = i.describe(t.description)), t.default !== void 0 && (i = i.default(t.default)), i;
}
function $se(t, e) {
  if (typeof t == "boolean") return t ? kg.any() : kg.never();
  let n = FCd(t, e);
  const i = t.type || t.enum !== void 0 || t.const !== void 0;
  if (t.anyOf && Array.isArray(t.anyOf)) {
    const a = t.anyOf.map(c => $se(c, e)),
      l = kg.union(a);
    n = i ? kg.intersection(n, l) : l;
  }
  if (t.oneOf && Array.isArray(t.oneOf)) {
    const a = t.oneOf.map(c => $se(c, e)),
      l = kg.xor(a);
    n = i ? kg.intersection(n, l) : l;
  }
  if (t.allOf && Array.isArray(t.allOf)) if (t.allOf.length === 0) n = i ? n : kg.any();else {
    let a = i ? n : $se(t.allOf[0], e);
    const l = i ? 0 : 1;
    for (let c = l; c < t.allOf.length; c++) a = kg.intersection(a, $se(t.allOf[c], e));
    n = a;
  }
  t.nullable === !0 && e.version === "openapi-3.0" && (n = kg.nullable(n)), t.readOnly === !0 && (n = kg.readonly(n));
  const r = {},
    s = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const a of s) a in t && (r[a] = t[a]);
  const o = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const a of o) a in t && (r[a] = t[a]);
  for (const a of Object.keys(t)) BCd.has(a) || (r[a] = t[a]);
  return Object.keys(r).length > 0 && e.registry.add(n, r), n;
}
function _s1(t, e) {
  if (typeof t == "boolean") return t ? kg.any() : kg.never();
  const n = gs1(t, e?.defaultTarget),
    i = t.$defs || t.definitions || {},
    r = {
      version: n,
      defs: i,
      refs: new Map(),
      processing: new Set(),
      rootSchema: t,
      registry: e?.registry ?? Bke
    };
  return $se(t, r);
}
var kg,
  BCd,
  bs1 = L({
    "from-json-schema.js"() {
      E(), XSr(), U5o(), bkr(), i0r(), kg = {
        ...Twd,
        ...vwd,
        iso: j5o
      }, BCd = new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
    }
  }),
  UCd = {};
fa(UCd, {
  bigint: () => ws1,
  boolean: () => ks1,
  date: () => Cs1,
  number: () => Ss1,
  string: () => ys1
});
function ys1(t) {
  return L0d(Xmn, t);
}
function Ss1(t) {
  return $0d(Jmn, t);
}
function ks1(t) {
  return z0d(efn, t);
}
function ws1(t) {
  return K0d(tfn, t);
}
function Cs1(t) {
  return iwd(dni, t);
}
var Ts1 = L({
    "coerce.js"() {
      E(), pz(), i0r();
    }
  }),
  Ge = {};
fa(Ge, {
  $brand: () => fLo,
  $input: () => k6o,
  $output: () => S6o,
  NEVER: () => oSr,
  TimePrecision: () => e5o,
  ZodAny: () => Pkr,
  ZodArray: () => Lkr,
  ZodBase64: () => oni,
  ZodBase64URL: () => ani,
  ZodBigInt: () => tfn,
  ZodBigIntFormat: () => uni,
  ZodBoolean: () => efn,
  ZodCIDRv4: () => rni,
  ZodCIDRv6: () => sni,
  ZodCUID: () => Qti,
  ZodCUID2: () => Zti,
  ZodCatch: () => Xkr,
  ZodCodec: () => fni,
  ZodCustom: () => sfn,
  ZodCustomStringFormat: () => H9t,
  ZodDate: () => dni,
  ZodDefault: () => Vkr,
  ZodDiscriminatedUnion: () => Fkr,
  ZodE164: () => lni,
  ZodEmail: () => Kti,
  ZodEmoji: () => Yti,
  ZodEnum: () => W9t,
  ZodError: () => kwd,
  ZodExactOptional: () => qkr,
  ZodFile: () => Wkr,
  ZodFirstPartyTypeKind: () => _Fo,
  ZodFunction: () => n0r,
  ZodGUID: () => Qmn,
  ZodIPv4: () => nni,
  ZodIPv6: () => ini,
  ZodISODate: () => gkr,
  ZodISODateTime: () => fkr,
  ZodISODuration: () => _kr,
  ZodISOTime: () => vkr,
  ZodIntersection: () => Bkr,
  ZodIssueCode: () => OCd,
  ZodJWT: () => cni,
  ZodKSUID: () => tni,
  ZodLazy: () => e0r,
  ZodLiteral: () => Hkr,
  ZodMAC: () => Ikr,
  ZodMap: () => jkr,
  ZodNaN: () => Qkr,
  ZodNanoID: () => Xti,
  ZodNever: () => Dkr,
  ZodNonOptional: () => pni,
  ZodNull: () => Rkr,
  ZodNullable: () => zkr,
  ZodNumber: () => Jmn,
  ZodNumberFormat: () => Abt,
  ZodObject: () => nfn,
  ZodOptional: () => hni,
  ZodPipe: () => mni,
  ZodPrefault: () => Kkr,
  ZodPromise: () => t0r,
  ZodReadonly: () => Zkr,
  ZodRealError: () => gve,
  ZodRecord: () => rfn,
  ZodSet: () => $kr,
  ZodString: () => Xmn,
  ZodStringFormat: () => nO,
  ZodSuccess: () => Ykr,
  ZodSymbol: () => xkr,
  ZodTemplateLiteral: () => Jkr,
  ZodTransform: () => Gkr,
  ZodTuple: () => Ukr,
  ZodType: () => IC,
  ZodULID: () => Jti,
  ZodURL: () => Zmn,
  ZodUUID: () => QOe,
  ZodUndefined: () => Akr,
  ZodUnion: () => ifn,
  ZodUnknown: () => Mkr,
  ZodVoid: () => Nkr,
  ZodXID: () => eni,
  ZodXor: () => Okr,
  _ZodString: () => Vti,
  _default: () => aFo,
  _function: () => Ekr,
  any: () => cCd,
  array: () => Wti,
  base64: () => zwd,
  base64url: () => Vwd,
  bigint: () => rCd,
  boolean: () => tFo,
  catch: () => uFo,
  check: () => PCd,
  cidrv4: () => Gwd,
  cidrv6: () => qwd,
  clone: () => Fke,
  codec: () => xCd,
  coerce: () => UCd,
  config: () => Use,
  core: () => gwd,
  cuid: () => Owd,
  cuid2: () => Fwd,
  custom: () => MCd,
  date: () => dCd,
  decode: () => V5o,
  decodeAsync: () => Y5o,
  describe: () => fFo,
  discriminatedUnion: () => vCd,
  e164: () => Kwd,
  email: () => Ewd,
  emoji: () => Nwd,
  encode: () => z5o,
  encodeAsync: () => K5o,
  endsWith: () => skr,
  enum: () => Ckr,
  exactOptional: () => oFo,
  file: () => CCd,
  flattenError: () => wLo,
  float32: () => eCd,
  float64: () => tCd,
  formatError: () => CLo,
  fromJSONSchema: () => _s1,
  function: () => Ekr,
  getErrorMap: () => ms1,
  globalRegistry: () => Bke,
  gt: () => Ibt,
  gte: () => mve,
  guid: () => Iwd,
  hash: () => Jwd,
  hex: () => Zwd,
  hostname: () => Qwd,
  httpUrl: () => Dwd,
  includes: () => ikr,
  instanceof: () => DCd,
  int: () => Skr,
  int32: () => nCd,
  int64: () => sCd,
  intersection: () => iFo,
  ipv4: () => $wd,
  ipv6: () => Wwd,
  iso: () => j5o,
  json: () => NCd,
  jwt: () => Ywd,
  keyof: () => hCd,
  ksuid: () => jwd,
  lazy: () => hFo,
  length: () => jti,
  literal: () => wCd,
  locales: () => _6o,
  looseObject: () => fCd,
  looseRecord: () => bCd,
  lowercase: () => tkr,
  lt: () => Ebt,
  lte: () => TAe,
  mac: () => Hwd,
  map: () => yCd,
  maxLength: () => jse,
  maxSize: () => qmn,
  meta: () => gFo,
  mime: () => okr,
  minLength: () => fve,
  minSize: () => xbt,
  multipleOf: () => Gmn,
  nan: () => ICd,
  nanoid: () => Lwd,
  nativeEnum: () => kCd,
  negative: () => X6o,
  never: () => kkr,
  nonnegative: () => Bti,
  nonoptional: () => cFo,
  nonpositive: () => Q6o,
  normalize: () => akr,
  null: () => nFo,
  nullable: () => qti,
  nullish: () => TCd,
  number: () => eFo,
  object: () => pCd,
  optional: () => Gti,
  overwrite: () => ptt,
  parse: () => H5o,
  parseAsync: () => W5o,
  partialRecord: () => _Cd,
  pipe: () => zti,
  positive: () => JSr,
  prefault: () => lFo,
  preprocess: () => LCd,
  prettifyError: () => CSd,
  promise: () => RCd,
  property: () => Z6o,
  readonly: () => dFo,
  record: () => sFo,
  refine: () => pFo,
  regex: () => ekr,
  regexes: () => B9t,
  registry: () => y6o,
  safeDecode: () => Q5o,
  safeDecodeAsync: () => J5o,
  safeEncode: () => X5o,
  safeEncodeAsync: () => Z5o,
  safeParse: () => G5o,
  safeParseAsync: () => q5o,
  set: () => SCd,
  setErrorMap: () => ps1,
  size: () => Uti,
  slugify: () => ukr,
  startsWith: () => rkr,
  strictObject: () => mCd,
  string: () => ykr,
  stringFormat: () => Xwd,
  stringbool: () => vFo,
  success: () => ECd,
  superRefine: () => mFo,
  symbol: () => aCd,
  templateLiteral: () => ACd,
  toJSONSchema: () => pwd,
  toLowerCase: () => lkr,
  toUpperCase: () => ckr,
  transform: () => Tkr,
  treeifyError: () => kSd,
  trim: () => v$e,
  tuple: () => rFo,
  uint32: () => iCd,
  uint64: () => oCd,
  ulid: () => Bwd,
  undefined: () => lCd,
  union: () => wkr,
  unknown: () => $9t,
  uppercase: () => nkr,
  url: () => Mwd,
  util: () => Px,
  uuid: () => xwd,
  uuidv4: () => Awd,
  uuidv6: () => Rwd,
  uuidv7: () => Pwd,
  void: () => uCd,
  xid: () => Uwd,
  xor: () => gCd
});
var jCd = L({
    "external.js"() {
      E(), pz(), i0r(), U5o(), wwd(), Cwd(), fs1(), pz(), Hkd(), pz(), Hti(), bs1(), b6o(), bkr(), bkr(), Ts1(), Use(jkd());
    }
  }),
  Ko,
  Ng = L({
    "index.js"() {
      E(), jCd(), jCd(), Ko = Ge;
    }
  });
function X1(t) {
  return Object.assign(n => {
    if (t.findIndex(i => i === n) === -1) throw new Error(`Invalid value for enum: ${n}, expected one of: ${t.join(", ")}`);
    return n;
  }, {
    enumValues: t
  });
}
function h1(t) {
  if (typeof t != "boolean") throw new Error(`Invalid value for boolean: ${t}`);
  return t;
}
function r0r(t) {
  if (typeof t != "string") throw new Error(`Invalid value for string: ${t}`);
  return t;
}
function ofn(t) {
  if (typeof t != "number") throw new Error(`Invalid value for number: ${t}`);
  return t;
}
function Es1(t) {
  if (!Array.isArray(t)) throw new Error(`Invalid value for string array: ${t}`);
  return t.map(r0r);
}