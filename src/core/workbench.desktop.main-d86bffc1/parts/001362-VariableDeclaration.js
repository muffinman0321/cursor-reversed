var Wk,
  MPn,
  nWt,
  jD,
  DPn,
  iWt,
  z1e,
  rWt,
  PPn,
  LPn,
  NPn,
  OPn,
  FPn,
  BPn,
  UPn,
  $Pn,
  g$i,
  HPn,
  WPn,
  GPn,
  jPn,
  VPn,
  qPn,
  zPn,
  Hkt,
  sWt,
  Iet,
  oWt,
  aWt,
  KPn,
  f$i,
  v$i,
  _$i,
  b$i,
  y$i,
  S$i,
  k$i,
  YPn,
  w$i,
  cWt,
  lWt,
  C$i,
  T$i,
  E$i,
  I$i,
  uWt,
  x$i,
  A$i,
  Wkt,
  R$i,
  M$i,
  D$i,
  XPn,
  P$i,
  L$i,
  N$i,
  O$i,
  ZPn,
  F$i,
  B$i,
  U$i,
  QPn,
  JPn,
  $$i,
  H$i,
  W$i,
  G$i,
  j$i,
  dWt,
  mYs,
  gYs,
  fYs,
  V$i = W({
    "schemas.js"() {
      I(), p8(), p8(), EPn(), J7i(), BKs(), a$i(), VFu(), Wk = ko("ZodType", (e, t) => (wS.init(e, t), Object.assign(e["~standard"], {
        jsonSchema: {
          input: tWt(e, "input"),
          output: tWt(e, "output")
        }
      }), e.toJSONSchema = eKs(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", {
        value: t
      }), e.check = (...n) => e.clone(k1.mergeDefs(t, {
        checks: [...(t.checks ?? []), ...n.map(i => typeof i == "function" ? {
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
      }), e.with = e.check, e.clone = (n, i) => ahe(e, n, i), e.brand = () => e, e.register = (n, i) => (n.add(e, i), e), e.parse = (n, i) => HKs(e, n, i, {
        callee: e.parse
      }), e.safeParse = (n, i) => GKs(e, n, i), e.parseAsync = async (n, i) => WKs(e, n, i, {
        callee: e.parseAsync
      }), e.safeParseAsync = async (n, i) => jKs(e, n, i), e.spa = e.safeParseAsync, e.encode = (n, i) => VKs(e, n, i), e.decode = (n, i) => qKs(e, n, i), e.encodeAsync = async (n, i) => zKs(e, n, i), e.decodeAsync = async (n, i) => KKs(e, n, i), e.safeEncode = (n, i) => YKs(e, n, i), e.safeDecode = (n, i) => XKs(e, n, i), e.safeEncodeAsync = async (n, i) => ZKs(e, n, i), e.safeDecodeAsync = async (n, i) => QKs(e, n, i), e.refine = (n, i) => e.check(hYs(n, i)), e.superRefine = n => e.check(pYs(n)), e.overwrite = n => e.check(t8e(n)), e.optional = () => xPn(e), e.exactOptional = () => sYs(e), e.nullable = () => APn(e), e.nullish = () => xPn(APn(e)), e.nonoptional = n => cYs(e, n), e.array = () => IPn(e), e.or = n => d$i([e, n]), e.and = n => nYs(e, n), e.transform = n => RPn(e, p$i(n)), e.default = n => oYs(e, n), e.prefault = n => aYs(e, n), e.catch = n => lYs(e, n), e.pipe = n => RPn(e, n), e.readonly = () => uYs(e), e.describe = n => {
        const i = e.clone();
        return che.add(i, {
          description: n
        }), i;
      }, Object.defineProperty(e, "description", {
        get() {
          return che.get(e)?.description;
        },
        configurable: !0
      }), e.meta = (...n) => {
        if (n.length === 0) return che.get(e);
        const i = e.clone();
        return che.add(i, n[0]), i;
      }, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e.apply = n => n(e), e)), MPn = ko("_ZodString", (e, t) => {
        Ukt.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (i, r, s) => tKs(e, i, r, s);
        const n = e._zod.bag;
        e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...i) => e.check(W7i(...i)), e.includes = (...i) => e.check(V7i(...i)), e.startsWith = (...i) => e.check(q7i(...i)), e.endsWith = (...i) => e.check(z7i(...i)), e.min = (...i) => e.check(poe(...i)), e.max = (...i) => e.check(tZ(...i)), e.length = (...i) => e.check(CPn(...i)), e.nonempty = (...i) => e.check(poe(1, ...i)), e.lowercase = i => e.check(G7i(i)), e.uppercase = i => e.check(j7i(i)), e.trim = () => e.check(eLe()), e.normalize = (...i) => e.check(Y7i(...i)), e.toLowerCase = () => e.check(X7i()), e.toUpperCase = () => e.check(Z7i()), e.slugify = () => e.check(Q7i());
      }), nWt = ko("ZodString", (e, t) => {
        Ukt.init(e, t), MPn.init(e, t), e.email = n => e.check(Czs(DPn, n)), e.url = n => e.check($7i(rWt, n)), e.jwt = n => e.check(Gzs(zPn, n)), e.emoji = n => e.check(Azs(PPn, n)), e.guid = n => e.check(U7i(iWt, n)), e.uuid = n => e.check(Tzs(z1e, n)), e.uuidv4 = n => e.check(Ezs(z1e, n)), e.uuidv6 = n => e.check(Izs(z1e, n)), e.uuidv7 = n => e.check(xzs(z1e, n)), e.nanoid = n => e.check(Rzs(LPn, n)), e.guid = n => e.check(U7i(iWt, n)), e.cuid = n => e.check(Mzs(NPn, n)), e.cuid2 = n => e.check(Dzs(OPn, n)), e.ulid = n => e.check(Pzs(FPn, n)), e.base64 = n => e.check($zs(jPn, n)), e.base64url = n => e.check(Hzs(VPn, n)), e.xid = n => e.check(Lzs(BPn, n)), e.ksuid = n => e.check(Nzs(UPn, n)), e.ipv4 = n => e.check(Ozs($Pn, n)), e.ipv6 = n => e.check(Fzs(HPn, n)), e.cidrv4 = n => e.check(Bzs(WPn, n)), e.cidrv6 = n => e.check(Uzs(GPn, n)), e.e164 = n => e.check(Wzs(qPn, n)), e.datetime = n => e.check(UFu(n)), e.date = n => e.check($Fu(n)), e.time = n => e.check(HFu(n)), e.duration = n => e.check(WFu(n));
      }), jD = ko("ZodStringFormat", (e, t) => {
        WD.init(e, t), MPn.init(e, t);
      }), DPn = ko("ZodEmail", (e, t) => {
        Tqs.init(e, t), jD.init(e, t);
      }), iWt = ko("ZodGUID", (e, t) => {
        wqs.init(e, t), jD.init(e, t);
      }), z1e = ko("ZodUUID", (e, t) => {
        Cqs.init(e, t), jD.init(e, t);
      }), rWt = ko("ZodURL", (e, t) => {
        Eqs.init(e, t), jD.init(e, t);
      }), PPn = ko("ZodEmoji", (e, t) => {
        Iqs.init(e, t), jD.init(e, t);
      }), LPn = ko("ZodNanoID", (e, t) => {
        xqs.init(e, t), jD.init(e, t);
      }), NPn = ko("ZodCUID", (e, t) => {
        Aqs.init(e, t), jD.init(e, t);
      }), OPn = ko("ZodCUID2", (e, t) => {
        Rqs.init(e, t), jD.init(e, t);
      }), FPn = ko("ZodULID", (e, t) => {
        Mqs.init(e, t), jD.init(e, t);
      }), BPn = ko("ZodXID", (e, t) => {
        Dqs.init(e, t), jD.init(e, t);
      }), UPn = ko("ZodKSUID", (e, t) => {
        Pqs.init(e, t), jD.init(e, t);
      }), $Pn = ko("ZodIPv4", (e, t) => {
        Bqs.init(e, t), jD.init(e, t);
      }), g$i = ko("ZodMAC", (e, t) => {
        $qs.init(e, t), jD.init(e, t);
      }), HPn = ko("ZodIPv6", (e, t) => {
        Uqs.init(e, t), jD.init(e, t);
      }), WPn = ko("ZodCIDRv4", (e, t) => {
        Hqs.init(e, t), jD.init(e, t);
      }), GPn = ko("ZodCIDRv6", (e, t) => {
        Wqs.init(e, t), jD.init(e, t);
      }), jPn = ko("ZodBase64", (e, t) => {
        Gqs.init(e, t), jD.init(e, t);
      }), VPn = ko("ZodBase64URL", (e, t) => {
        jqs.init(e, t), jD.init(e, t);
      }), qPn = ko("ZodE164", (e, t) => {
        Vqs.init(e, t), jD.init(e, t);
      }), zPn = ko("ZodJWT", (e, t) => {
        qqs.init(e, t), jD.init(e, t);
      }), Hkt = ko("ZodCustomStringFormat", (e, t) => {
        zqs.init(e, t), jD.init(e, t);
      }), sWt = ko("ZodNumber", (e, t) => {
        bPn.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (i, r, s) => nKs(e, i, r, s), e.gt = (i, r) => e.check(Tet(i, r)), e.gte = (i, r) => e.check(hoe(i, r)), e.min = (i, r) => e.check(hoe(i, r)), e.lt = (i, r) => e.check(Cet(i, r)), e.lte = (i, r) => e.check(ibe(i, r)), e.max = (i, r) => e.check(ibe(i, r)), e.int = i => e.check(l$i(i)), e.safe = i => e.check(l$i(i)), e.positive = i => e.check(Tet(0, i)), e.nonnegative = i => e.check(hoe(0, i)), e.negative = i => e.check(Cet(0, i)), e.nonpositive = i => e.check(ibe(0, i)), e.multipleOf = (i, r) => e.check(XHt(i, r)), e.step = (i, r) => e.check(XHt(i, r)), e.finite = () => e;
        const n = e._zod.bag;
        e.minValue = Math.max(n.minimum ?? Number.NEGATIVE_INFINITY, n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null, e.maxValue = Math.min(n.maximum ?? Number.POSITIVE_INFINITY, n.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? .5), e.isFinite = !0, e.format = n.format ?? null;
      }), Iet = ko("ZodNumberFormat", (e, t) => {
        y7i.init(e, t), sWt.init(e, t);
      }), oWt = ko("ZodBoolean", (e, t) => {
        yPn.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => iKs(e, n, i, r);
      }), aWt = ko("ZodBigInt", (e, t) => {
        S7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (i, r, s) => rKs(e, i, r, s), e.gte = (i, r) => e.check(hoe(i, r)), e.min = (i, r) => e.check(hoe(i, r)), e.gt = (i, r) => e.check(Tet(i, r)), e.gte = (i, r) => e.check(hoe(i, r)), e.min = (i, r) => e.check(hoe(i, r)), e.lt = (i, r) => e.check(Cet(i, r)), e.lte = (i, r) => e.check(ibe(i, r)), e.max = (i, r) => e.check(ibe(i, r)), e.positive = i => e.check(Tet(BigInt(0), i)), e.negative = i => e.check(Cet(BigInt(0), i)), e.nonpositive = i => e.check(ibe(BigInt(0), i)), e.nonnegative = i => e.check(hoe(BigInt(0), i)), e.multipleOf = (i, r) => e.check(XHt(i, r));
        const n = e._zod.bag;
        e.minValue = n.minimum ?? null, e.maxValue = n.maximum ?? null, e.format = n.format ?? null;
      }), KPn = ko("ZodBigIntFormat", (e, t) => {
        Kqs.init(e, t), aWt.init(e, t);
      }), f$i = ko("ZodSymbol", (e, t) => {
        Yqs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => sKs(e, n, i, r);
      }), v$i = ko("ZodUndefined", (e, t) => {
        Xqs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => aKs(e, n, i, r);
      }), _$i = ko("ZodNull", (e, t) => {
        Zqs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => oKs(e, n, i, r);
      }), b$i = ko("ZodAny", (e, t) => {
        Qqs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => uKs(e, n, i, r);
      }), y$i = ko("ZodUnknown", (e, t) => {
        k7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => dKs(e, n, i, r);
      }), S$i = ko("ZodNever", (e, t) => {
        w7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => lKs(e, n, i, r);
      }), k$i = ko("ZodVoid", (e, t) => {
        Jqs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => cKs(e, n, i, r);
      }), YPn = ko("ZodDate", (e, t) => {
        ezs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (i, r, s) => hKs(e, i, r, s), e.min = (i, r) => e.check(hoe(i, r)), e.max = (i, r) => e.check(ibe(i, r));
        const n = e._zod.bag;
        e.minDate = n.minimum ? new Date(n.minimum) : null, e.maxDate = n.maximum ? new Date(n.maximum) : null;
      }), w$i = ko("ZodArray", (e, t) => {
        C7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => CKs(e, n, i, r), e.element = t.element, e.min = (n, i) => e.check(poe(n, i)), e.nonempty = n => e.check(poe(1, n)), e.max = (n, i) => e.check(tZ(n, i)), e.length = (n, i) => e.check(CPn(n, i)), e.unwrap = () => e.element;
      }), cWt = ko("ZodObject", (e, t) => {
        tzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => TKs(e, n, i, r), k1.defineLazy(e, "shape", () => t.shape), e.keyof = () => h$i(Object.keys(e._zod.def.shape)), e.catchall = n => e.clone({
          ...e._zod.def,
          catchall: n
        }), e.passthrough = () => e.clone({
          ...e._zod.def,
          catchall: $kt()
        }), e.loose = () => e.clone({
          ...e._zod.def,
          catchall: $kt()
        }), e.strict = () => e.clone({
          ...e._zod.def,
          catchall: u$i()
        }), e.strip = () => e.clone({
          ...e._zod.def,
          catchall: void 0
        }), e.extend = n => k1.extend(e, n), e.safeExtend = n => k1.safeExtend(e, n), e.merge = n => k1.merge(e, n), e.pick = n => k1.pick(e, n), e.omit = n => k1.omit(e, n), e.partial = (...n) => k1.partial(XPn, e, n[0]), e.required = (...n) => k1.required(ZPn, e, n[0]);
      }), lWt = ko("ZodUnion", (e, t) => {
        zHt.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => e$i(e, n, i, r), e.options = t.options;
      }), C$i = ko("ZodXor", (e, t) => {
        lWt.init(e, t), nzs.init(e, t), e._zod.processJSONSchema = (n, i, r) => e$i(e, n, i, r), e.options = t.options;
      }), T$i = ko("ZodDiscriminatedUnion", (e, t) => {
        lWt.init(e, t), E7i.init(e, t);
      }), E$i = ko("ZodIntersection", (e, t) => {
        izs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => EKs(e, n, i, r);
      }), I$i = ko("ZodTuple", (e, t) => {
        I7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => IKs(e, n, i, r), e.rest = n => e.clone({
          ...e._zod.def,
          rest: n
        });
      }), uWt = ko("ZodRecord", (e, t) => {
        x7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => xKs(e, n, i, r), e.keyType = t.keyType, e.valueType = t.valueType;
      }), x$i = ko("ZodMap", (e, t) => {
        rzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => kKs(e, n, i, r), e.keyType = t.keyType, e.valueType = t.valueType, e.min = (...n) => e.check(Eet(...n)), e.nonempty = n => e.check(Eet(1, n)), e.max = (...n) => e.check(ZHt(...n)), e.size = (...n) => e.check(wPn(...n));
      }), A$i = ko("ZodSet", (e, t) => {
        szs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => wKs(e, n, i, r), e.min = (...n) => e.check(Eet(...n)), e.nonempty = n => e.check(Eet(1, n)), e.max = (...n) => e.check(ZHt(...n)), e.size = (...n) => e.check(wPn(...n));
      }), Wkt = ko("ZodEnum", (e, t) => {
        A7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (i, r, s) => pKs(e, i, r, s), e.enum = t.entries, e.options = Object.values(t.entries);
        const n = new Set(Object.keys(t.entries));
        e.extract = (i, r) => {
          const s = {};
          for (const o of i) if (n.has(o)) s[o] = t.entries[o];else throw new Error(`Key ${o} not found in enum`);
          return new Wkt({
            ...t,
            checks: [],
            ...k1.normalizeParams(r),
            entries: s
          });
        }, e.exclude = (i, r) => {
          const s = {
            ...t.entries
          };
          for (const o of i) if (n.has(o)) delete s[o];else throw new Error(`Key ${o} not found in enum`);
          return new Wkt({
            ...t,
            checks: [],
            ...k1.normalizeParams(r),
            entries: s
          });
        };
      }), R$i = ko("ZodLiteral", (e, t) => {
        R7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => mKs(e, n, i, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
          get() {
            if (t.values.length > 1) throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
            return t.values[0];
          }
        });
      }), M$i = ko("ZodFile", (e, t) => {
        ozs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => vKs(e, n, i, r), e.min = (n, i) => e.check(Eet(n, i)), e.max = (n, i) => e.check(ZHt(n, i)), e.mime = (n, i) => e.check(K7i(Array.isArray(n) ? n : [n], i));
      }), D$i = ko("ZodTransform", (e, t) => {
        M7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => SKs(e, n, i, r), e._zod.parse = (n, i) => {
          if (i.direction === "backward") throw new cPn(e.constructor.name);
          n.addIssue = s => {
            if (typeof s == "string") n.issues.push(k1.issue(s, n.value, t));else {
              const o = s;
              o.fatal && (o.continue = !1), o.code ?? (o.code = "custom"), o.input ?? (o.input = n.value), o.inst ?? (o.inst = e), n.issues.push(k1.issue(o));
            }
          };
          const r = t.transform(n.value, n);
          return r instanceof Promise ? r.then(s => (n.value = s, n)) : (n.value = r, n);
        };
      }), XPn = ko("ZodOptional", (e, t) => {
        SPn.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => t$i(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), P$i = ko("ZodExactOptional", (e, t) => {
        D7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => t$i(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), L$i = ko("ZodNullable", (e, t) => {
        P7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => AKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), N$i = ko("ZodDefault", (e, t) => {
        azs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => MKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap;
      }), O$i = ko("ZodPrefault", (e, t) => {
        czs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => DKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), ZPn = ko("ZodNonOptional", (e, t) => {
        lzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => RKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), F$i = ko("ZodSuccess", (e, t) => {
        uzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => _Ks(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), B$i = ko("ZodCatch", (e, t) => {
        L7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => PKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap;
      }), U$i = ko("ZodNaN", (e, t) => {
        dzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => gKs(e, n, i, r);
      }), QPn = ko("ZodPipe", (e, t) => {
        N7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => LKs(e, n, i, r), e.in = t.in, e.out = t.out;
      }), JPn = ko("ZodCodec", (e, t) => {
        QPn.init(e, t), O7i.init(e, t);
      }), $$i = ko("ZodReadonly", (e, t) => {
        hzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => NKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), H$i = ko("ZodTemplateLiteral", (e, t) => {
        pzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => fKs(e, n, i, r);
      }), W$i = ko("ZodLazy", (e, t) => {
        fzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => FKs(e, n, i, r), e.unwrap = () => e._zod.def.getter();
      }), G$i = ko("ZodPromise", (e, t) => {
        gzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => OKs(e, n, i, r), e.unwrap = () => e._zod.def.innerType;
      }), j$i = ko("ZodFunction", (e, t) => {
        mzs.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => yKs(e, n, i, r);
      }), dWt = ko("ZodCustom", (e, t) => {
        F7i.init(e, t), Wk.init(e, t), e._zod.processJSONSchema = (n, i, r) => bKs(e, n, i, r);
      }), mYs = MFu, gYs = DFu, fYs = (...e) => PFu({
        Codec: JPn,
        Boolean: oWt,
        String: nWt
      }, ...e);
    }
  });
function x8v(e) {
  eZ({
    customError: e
  });
}
function A8v() {
  return eZ().customError;
}
var iBu,
  vYs,
  R8v = W({
    "compat.js"() {
      I(), p8(), p8(), iBu = {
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
      }, vYs || (vYs = {});
    }
  });
function M8v(e, t) {
  const n = e.$schema;
  return n === "https://json-schema.org/draft/2020-12/schema" ? "draft-2020-12" : n === "http://json-schema.org/draft-07/schema#" ? "draft-7" : n === "http://json-schema.org/draft-04/schema#" ? "draft-4" : t ?? "draft-2020-12";
}
function D8v(e, t) {
  if (!e.startsWith("#")) throw new Error("External $ref is not supported, only local refs (#/...) are allowed");
  const n = e.slice(1).split("/").filter(Boolean);
  if (n.length === 0) return t.rootSchema;
  const i = t.version === "draft-2020-12" ? "$defs" : "definitions";
  if (n[0] === i) {
    const r = n[1];
    if (!r || !t.defs[r]) throw new Error(`Reference not found: ${e}`);
    return t.defs[r];
  }
  throw new Error(`Reference not found: ${e}`);
}
function rBu(e, t) {
  if (e.not !== void 0) {
    if (typeof e.not == "object" && Object.keys(e.not).length === 0) return sm.never();
    throw new Error("not is not supported in Zod (except { not: {} } for never)");
  }
  if (e.unevaluatedItems !== void 0) throw new Error("unevaluatedItems is not supported");
  if (e.unevaluatedProperties !== void 0) throw new Error("unevaluatedProperties is not supported");
  if (e.if !== void 0 || e.then !== void 0 || e.else !== void 0) throw new Error("Conditional schemas (if/then/else) are not supported");
  if (e.dependentSchemas !== void 0 || e.dependentRequired !== void 0) throw new Error("dependentSchemas and dependentRequired are not supported");
  if (e.$ref) {
    const r = e.$ref;
    if (t.refs.has(r)) return t.refs.get(r);
    if (t.processing.has(r)) return sm.lazy(() => {
      if (!t.refs.has(r)) throw new Error(`Circular reference not resolved: ${r}`);
      return t.refs.get(r);
    });
    t.processing.add(r);
    const s = D8v(r, t),
      o = nZ(s, t);
    return t.refs.set(r, o), t.processing.delete(r), o;
  }
  if (e.enum !== void 0) {
    const r = e.enum;
    if (t.version === "openapi-3.0" && e.nullable === !0 && r.length === 1 && r[0] === null) return sm.null();
    if (r.length === 0) return sm.never();
    if (r.length === 1) return sm.literal(r[0]);
    if (r.every(o => typeof o == "string")) return sm.enum(r);
    const s = r.map(o => sm.literal(o));
    return s.length < 2 ? s[0] : sm.union([s[0], s[1], ...s.slice(2)]);
  }
  if (e.const !== void 0) return sm.literal(e.const);
  const n = e.type;
  if (Array.isArray(n)) {
    const r = n.map(s => {
      const o = {
        ...e,
        type: s
      };
      return rBu(o, t);
    });
    return r.length === 0 ? sm.never() : r.length === 1 ? r[0] : sm.union(r);
  }
  if (!n) return sm.any();
  let i;
  switch (n) {
    case "string":
      {
        let r = sm.string();
        if (e.format) {
          const s = e.format;
          s === "email" ? r = r.check(sm.email()) : s === "uri" || s === "uri-reference" ? r = r.check(sm.url()) : s === "uuid" || s === "guid" ? r = r.check(sm.uuid()) : s === "date-time" ? r = r.check(sm.iso.datetime()) : s === "date" ? r = r.check(sm.iso.date()) : s === "time" ? r = r.check(sm.iso.time()) : s === "duration" ? r = r.check(sm.iso.duration()) : s === "ipv4" ? r = r.check(sm.ipv4()) : s === "ipv6" ? r = r.check(sm.ipv6()) : s === "mac" ? r = r.check(sm.mac()) : s === "cidr" ? r = r.check(sm.cidrv4()) : s === "cidr-v6" ? r = r.check(sm.cidrv6()) : s === "base64" ? r = r.check(sm.base64()) : s === "base64url" ? r = r.check(sm.base64url()) : s === "e164" ? r = r.check(sm.e164()) : s === "jwt" ? r = r.check(sm.jwt()) : s === "emoji" ? r = r.check(sm.emoji()) : s === "nanoid" ? r = r.check(sm.nanoid()) : s === "cuid" ? r = r.check(sm.cuid()) : s === "cuid2" ? r = r.check(sm.cuid2()) : s === "ulid" ? r = r.check(sm.ulid()) : s === "xid" ? r = r.check(sm.xid()) : s === "ksuid" && (r = r.check(sm.ksuid()));
        }
        typeof e.minLength == "number" && (r = r.min(e.minLength)), typeof e.maxLength == "number" && (r = r.max(e.maxLength)), e.pattern && (r = r.regex(new RegExp(e.pattern))), i = r;
        break;
      }
    case "number":
    case "integer":
      {
        let r = n === "integer" ? sm.number().int() : sm.number();
        typeof e.minimum == "number" && (r = r.min(e.minimum)), typeof e.maximum == "number" && (r = r.max(e.maximum)), typeof e.exclusiveMinimum == "number" ? r = r.gt(e.exclusiveMinimum) : e.exclusiveMinimum === !0 && typeof e.minimum == "number" && (r = r.gt(e.minimum)), typeof e.exclusiveMaximum == "number" ? r = r.lt(e.exclusiveMaximum) : e.exclusiveMaximum === !0 && typeof e.maximum == "number" && (r = r.lt(e.maximum)), typeof e.multipleOf == "number" && (r = r.multipleOf(e.multipleOf)), i = r;
        break;
      }
    case "boolean":
      {
        i = sm.boolean();
        break;
      }
    case "null":
      {
        i = sm.null();
        break;
      }
    case "object":
      {
        const r = {},
          s = e.properties || {},
          o = new Set(e.required || []);
        for (const [c, l] of Object.entries(s)) {
          const u = nZ(l, t);
          r[c] = o.has(c) ? u : u.optional();
        }
        if (e.propertyNames) {
          const c = nZ(e.propertyNames, t),
            l = e.additionalProperties && typeof e.additionalProperties == "object" ? nZ(e.additionalProperties, t) : sm.any();
          if (Object.keys(r).length === 0) {
            i = sm.record(c, l);
            break;
          }
          const u = sm.object(r).passthrough(),
            h = sm.looseRecord(c, l);
          i = sm.intersection(u, h);
          break;
        }
        if (e.patternProperties) {
          const c = e.patternProperties,
            l = Object.keys(c),
            u = [];
          for (const p of l) {
            const g = nZ(c[p], t),
              f = sm.string().regex(new RegExp(p));
            u.push(sm.looseRecord(f, g));
          }
          const h = [];
          if (Object.keys(r).length > 0 && h.push(sm.object(r).passthrough()), h.push(...u), h.length === 0) i = sm.object({}).passthrough();else if (h.length === 1) i = h[0];else {
            let p = sm.intersection(h[0], h[1]);
            for (let g = 2; g < h.length; g++) p = sm.intersection(p, h[g]);
            i = p;
          }
          break;
        }
        const a = sm.object(r);
        e.additionalProperties === !1 ? i = a.strict() : typeof e.additionalProperties == "object" ? i = a.catchall(nZ(e.additionalProperties, t)) : i = a.passthrough();
        break;
      }
    case "array":
      {
        const r = e.prefixItems,
          s = e.items;
        if (r && Array.isArray(r)) {
          const o = r.map(c => nZ(c, t)),
            a = s && typeof s == "object" && !Array.isArray(s) ? nZ(s, t) : void 0;
          a ? i = sm.tuple(o).rest(a) : i = sm.tuple(o), typeof e.minItems == "number" && (i = i.check(sm.minLength(e.minItems))), typeof e.maxItems == "number" && (i = i.check(sm.maxLength(e.maxItems)));
        } else if (Array.isArray(s)) {
          const o = s.map(c => nZ(c, t)),
            a = e.additionalItems && typeof e.additionalItems == "object" ? nZ(e.additionalItems, t) : void 0;
          a ? i = sm.tuple(o).rest(a) : i = sm.tuple(o), typeof e.minItems == "number" && (i = i.check(sm.minLength(e.minItems))), typeof e.maxItems == "number" && (i = i.check(sm.maxLength(e.maxItems)));
        } else if (s !== void 0) {
          const o = nZ(s, t);
          let a = sm.array(o);
          typeof e.minItems == "number" && (a = a.min(e.minItems)), typeof e.maxItems == "number" && (a = a.max(e.maxItems)), i = a;
        } else i = sm.array(sm.any());
        break;
      }
    default:
      throw new Error(`Unsupported type: ${n}`);
  }
  return e.description && (i = i.describe(e.description)), e.default !== void 0 && (i = i.default(e.default)), i;
}
function nZ(e, t) {
  if (typeof e == "boolean") return e ? sm.any() : sm.never();
  let n = rBu(e, t);
  const i = e.type || e.enum !== void 0 || e.const !== void 0;
  if (e.anyOf && Array.isArray(e.anyOf)) {
    const a = e.anyOf.map(l => nZ(l, t)),
      c = sm.union(a);
    n = i ? sm.intersection(n, c) : c;
  }
  if (e.oneOf && Array.isArray(e.oneOf)) {
    const a = e.oneOf.map(l => nZ(l, t)),
      c = sm.xor(a);
    n = i ? sm.intersection(n, c) : c;
  }
  if (e.allOf && Array.isArray(e.allOf)) if (e.allOf.length === 0) n = i ? n : sm.any();else {
    let a = i ? n : nZ(e.allOf[0], t);
    const c = i ? 0 : 1;
    for (let l = c; l < e.allOf.length; l++) a = sm.intersection(a, nZ(e.allOf[l], t));
    n = a;
  }
  e.nullable === !0 && t.version === "openapi-3.0" && (n = sm.nullable(n)), e.readOnly === !0 && (n = sm.readonly(n));
  const r = {},
    s = ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"];
  for (const a of s) a in e && (r[a] = e[a]);
  const o = ["contentEncoding", "contentMediaType", "contentSchema"];
  for (const a of o) a in e && (r[a] = e[a]);
  for (const a of Object.keys(e)) sBu.has(a) || (r[a] = e[a]);
  return Object.keys(r).length > 0 && t.registry.add(n, r), n;
}
function P8v(e, t) {
  if (typeof e == "boolean") return e ? sm.any() : sm.never();
  const n = M8v(e, t?.defaultTarget),
    i = e.$defs || e.definitions || {},
    r = {
      version: n,
      defs: i,
      refs: new Map(),
      processing: new Set(),
      rootSchema: e,
      registry: t?.registry ?? che
    };
  return nZ(e, r);
}
var sm,
  sBu,
  L8v = W({
    "from-json-schema.js"() {
      I(), B7i(), BKs(), a$i(), V$i(), sm = {
        ...qFu,
        ...BFu,
        iso: UKs
      }, sBu = new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
    }
  }),
  oBu = {};
rc(oBu, {
  bigint: () => B8v,
  boolean: () => F8v,
  date: () => U8v,
  number: () => O8v,
  string: () => N8v
});
function N8v(e) {
  return nFu(nWt, e);
}
function O8v(e) {
  return cFu(sWt, e);
}
function F8v(e) {
  return pFu(oWt, e);
}
function B8v(e) {
  return gFu(aWt, e);
}
function U8v(e) {
  return CFu(YPn, e);
}
var $8v = W({
    "coerce.js"() {
      I(), p8(), V$i();
    }
  }),
  Pe = {};
rc(Pe, {
  $brand: () => mVs,
  $input: () => Szs,
  $output: () => yzs,
  NEVER: () => K8i,
  TimePrecision: () => Jzs,
  ZodAny: () => b$i,
  ZodArray: () => w$i,
  ZodBase64: () => jPn,
  ZodBase64URL: () => VPn,
  ZodBigInt: () => aWt,
  ZodBigIntFormat: () => KPn,
  ZodBoolean: () => oWt,
  ZodCIDRv4: () => WPn,
  ZodCIDRv6: () => GPn,
  ZodCUID: () => NPn,
  ZodCUID2: () => OPn,
  ZodCatch: () => B$i,
  ZodCodec: () => JPn,
  ZodCustom: () => dWt,
  ZodCustomStringFormat: () => Hkt,
  ZodDate: () => YPn,
  ZodDefault: () => N$i,
  ZodDiscriminatedUnion: () => T$i,
  ZodE164: () => qPn,
  ZodEmail: () => DPn,
  ZodEmoji: () => PPn,
  ZodEnum: () => Wkt,
  ZodError: () => GFu,
  ZodExactOptional: () => P$i,
  ZodFile: () => M$i,
  ZodFirstPartyTypeKind: () => vYs,
  ZodFunction: () => j$i,
  ZodGUID: () => iWt,
  ZodIPv4: () => $Pn,
  ZodIPv6: () => HPn,
  ZodISODate: () => r$i,
  ZodISODateTime: () => i$i,
  ZodISODuration: () => o$i,
  ZodISOTime: () => s$i,
  ZodIntersection: () => E$i,
  ZodIssueCode: () => iBu,
  ZodJWT: () => zPn,
  ZodKSUID: () => UPn,
  ZodLazy: () => W$i,
  ZodLiteral: () => R$i,
  ZodMAC: () => g$i,
  ZodMap: () => x$i,
  ZodNaN: () => U$i,
  ZodNanoID: () => LPn,
  ZodNever: () => S$i,
  ZodNonOptional: () => ZPn,
  ZodNull: () => _$i,
  ZodNullable: () => L$i,
  ZodNumber: () => sWt,
  ZodNumberFormat: () => Iet,
  ZodObject: () => cWt,
  ZodOptional: () => XPn,
  ZodPipe: () => QPn,
  ZodPrefault: () => O$i,
  ZodPromise: () => G$i,
  ZodReadonly: () => $$i,
  ZodRealError: () => moe,
  ZodRecord: () => uWt,
  ZodSet: () => A$i,
  ZodString: () => nWt,
  ZodStringFormat: () => jD,
  ZodSuccess: () => F$i,
  ZodSymbol: () => f$i,
  ZodTemplateLiteral: () => H$i,
  ZodTransform: () => D$i,
  ZodTuple: () => I$i,
  ZodType: () => Wk,
  ZodULID: () => FPn,
  ZodURL: () => rWt,
  ZodUUID: () => z1e,
  ZodUndefined: () => v$i,
  ZodUnion: () => lWt,
  ZodUnknown: () => y$i,
  ZodVoid: () => k$i,
  ZodXID: () => BPn,
  ZodXor: () => C$i,
  _ZodString: () => MPn,
  _default: () => oYs,
  _function: () => m$i,
  any: () => R3u,
  array: () => IPn,
  base64: () => p3u,
  base64url: () => m3u,
  bigint: () => T3u,
  boolean: () => eYs,
  catch: () => lYs,
  check: () => Q3u,
  cidrv4: () => d3u,
  cidrv6: () => h3u,
  clone: () => ahe,
  codec: () => Y3u,
  coerce: () => oBu,
  config: () => eZ,
  core: () => FFu,
  cuid: () => i3u,
  cuid2: () => r3u,
  custom: () => J3u,
  date: () => D3u,
  decode: () => qKs,
  decodeAsync: () => KKs,
  describe: () => mYs,
  discriminatedUnion: () => B3u,
  e164: () => g3u,
  email: () => zFu,
  emoji: () => t3u,
  encode: () => VKs,
  encodeAsync: () => zKs,
  endsWith: () => z7i,
  enum: () => h$i,
  exactOptional: () => sYs,
  file: () => V3u,
  flattenError: () => kVs,
  float32: () => S3u,
  float64: () => k3u,
  formatError: () => wVs,
  fromJSONSchema: () => P8v,
  function: () => m$i,
  getErrorMap: () => A8v,
  globalRegistry: () => che,
  gt: () => Tet,
  gte: () => hoe,
  guid: () => KFu,
  hash: () => y3u,
  hex: () => b3u,
  hostname: () => _3u,
  httpUrl: () => e3u,
  includes: () => V7i,
  instanceof: () => eBu,
  int: () => l$i,
  int32: () => w3u,
  int64: () => E3u,
  intersection: () => nYs,
  ipv4: () => c3u,
  ipv6: () => u3u,
  iso: () => UKs,
  json: () => tBu,
  jwt: () => f3u,
  keyof: () => P3u,
  ksuid: () => a3u,
  lazy: () => dYs,
  length: () => CPn,
  literal: () => j3u,
  locales: () => vzs,
  looseObject: () => O3u,
  looseRecord: () => $3u,
  lowercase: () => G7i,
  lt: () => Cet,
  lte: () => ibe,
  mac: () => l3u,
  map: () => H3u,
  maxLength: () => tZ,
  maxSize: () => ZHt,
  meta: () => gYs,
  mime: () => K7i,
  minLength: () => poe,
  minSize: () => Eet,
  multipleOf: () => XHt,
  nan: () => K3u,
  nanoid: () => n3u,
  nativeEnum: () => G3u,
  negative: () => Yzs,
  never: () => u$i,
  nonnegative: () => kPn,
  nonoptional: () => cYs,
  nonpositive: () => Xzs,
  normalize: () => Y7i,
  null: () => tYs,
  nullable: () => APn,
  nullish: () => q3u,
  number: () => JKs,
  object: () => L3u,
  optional: () => xPn,
  overwrite: () => t8e,
  parse: () => HKs,
  parseAsync: () => WKs,
  partialRecord: () => U3u,
  pipe: () => RPn,
  positive: () => H7i,
  prefault: () => aYs,
  preprocess: () => nBu,
  prettifyError: () => VNu,
  promise: () => Z3u,
  property: () => Zzs,
  readonly: () => uYs,
  record: () => rYs,
  refine: () => hYs,
  regex: () => W7i,
  regexes: () => Fkt,
  registry: () => bzs,
  safeDecode: () => XKs,
  safeDecodeAsync: () => QKs,
  safeEncode: () => YKs,
  safeEncodeAsync: () => ZKs,
  safeParse: () => GKs,
  safeParseAsync: () => jKs,
  set: () => W3u,
  setErrorMap: () => x8v,
  size: () => wPn,
  slugify: () => Q7i,
  startsWith: () => q7i,
  strictObject: () => N3u,
  string: () => c$i,
  stringFormat: () => v3u,
  stringbool: () => fYs,
  success: () => z3u,
  superRefine: () => pYs,
  symbol: () => x3u,
  templateLiteral: () => X3u,
  toJSONSchema: () => LFu,
  toLowerCase: () => X7i,
  toUpperCase: () => Z7i,
  transform: () => p$i,
  treeifyError: () => GNu,
  trim: () => eLe,
  tuple: () => iYs,
  uint32: () => C3u,
  uint64: () => I3u,
  ulid: () => s3u,
  undefined: () => A3u,
  union: () => d$i,
  unknown: () => $kt,
  uppercase: () => j7i,
  url: () => JFu,
  util: () => k1,
  uuid: () => YFu,
  uuidv4: () => XFu,
  uuidv6: () => ZFu,
  uuidv7: () => QFu,
  void: () => M3u,
  xid: () => o3u,
  xor: () => F3u
});
var aBu = W({
    "external.js"() {
      I(), p8(), V$i(), BKs(), jFu(), VFu(), R8v(), p8(), lOu(), p8(), EPn(), L8v(), _zs(), a$i(), a$i(), $8v(), eZ(aOu());
    }
  }),
  mb,
  PM = W({
    "index.js"() {
      I(), aBu(), aBu(), mb = Pe;
    }
  });
function cBu(e) {
  const t = lBu.safeParse(e);
  return t.success ? t.data : void 0;
}
function H8v(e) {
  if (!e) return [];
  try {
    return cBu(JSON.parse(e)) ?? [];
  } catch {
    return [];
  }
}
function K1e(e) {
  if (!e) return [];
  const t = e.get(eLn, 1);
  return H8v(t);
}
function q$i(e, t) {
  e.store(eLn, JSON.stringify(t), 1, 0);
}
function xet(e) {
  return e.createdFromBackgroundAgent?.bcId ?? e.composerId;
}
function z$i(e, t) {
  return e.includes(xet(t)) || e.includes(t.composerId);
}
function W8v(e, t) {
  const n = t.allComposers.find(s => s.composerId === e);
  if (n) return !n.isArchived;
  const i = t.allComposers.find(s => s.createdFromBackgroundAgent?.bcId === e);
  if (i) return !i.isArchived;
  const r = t.backgroundComposers.find(s => s.bcId === e);
  return !!r && !r.isArchived;
}
function G8v(e, t) {
  return e.filter(n => W8v(n, t)).length;
}
var eLn,
  K$i,
  lBu,
  Aet = W({
    "pinnedAgentsStorage.js"() {
      "use strict";

      I(), PM(), eLn = "cursor/pinnedComposers", K$i = 75, lBu = mb.array(mb.string());
    }
  });
function j8v(e) {
  if (e && typeof e == "object" && "command" in e) {
    const t = e.command;
    return typeof t == "string" ? t : void 0;
  }
}