var TLo,
  pSr,
  pve,
  TSd = L({
    "errors.js"() {
      E(), Eti(), Sy(), TLo = (t, e) => {
        t.name = "$ZodError", Object.defineProperty(t, "_zod", {
          value: t._zod,
          enumerable: !1
        }), Object.defineProperty(t, "issues", {
          value: e,
          enumerable: !1
        }), t.message = JSON.stringify(e, aSr, 2), Object.defineProperty(t, "toString", {
          value: () => t.message,
          enumerable: !1
        });
      }, pSr = Na("$ZodError", TLo), pve = Na("$ZodError", TLo, {
        Parent: Error
      });
    }
  }),
  Omn,
  Rti,
  Fmn,
  Pti,
  Bmn,
  Mti,
  Umn,
  mSr,
  fSr,
  ESd,
  gSr,
  ISd,
  vSr,
  xSd,
  _Sr,
  ASd,
  bSr,
  RSd,
  ySr,
  PSd,
  SSr,
  MSd,
  kSr,
  DSd,
  NSd = L({
    "parse.js"() {
      E(), Eti(), TSd(), Sy(), Omn = t => (e, n, i, r) => {
        const s = i ? Object.assign(i, {
            async: !1
          }) : {
            async: !1
          },
          o = e._zod.run({
            value: n,
            issues: []
          }, s);
        if (o instanceof Promise) throw new Cbt();
        if (o.issues.length) {
          const a = new (r?.Err ?? t)(o.issues.map(l => CAe(l, s, Use())));
          throw hSr(a, r?.callee), a;
        }
        return o.value;
      }, Rti = Omn(pve), Fmn = t => async (e, n, i, r) => {
        const s = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let o = e._zod.run({
          value: n,
          issues: []
        }, s);
        if (o instanceof Promise && (o = await o), o.issues.length) {
          const a = new (r?.Err ?? t)(o.issues.map(l => CAe(l, s, Use())));
          throw hSr(a, r?.callee), a;
        }
        return o.value;
      }, Pti = Fmn(pve), Bmn = t => (e, n, i) => {
        const r = i ? {
            ...i,
            async: !1
          } : {
            async: !1
          },
          s = e._zod.run({
            value: n,
            issues: []
          }, r);
        if (s instanceof Promise) throw new Cbt();
        return s.issues.length ? {
          success: !1,
          error: new (t ?? pSr)(s.issues.map(o => CAe(o, r, Use())))
        } : {
          success: !0,
          data: s.value
        };
      }, Mti = Bmn(pve), Umn = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          async: !0
        }) : {
          async: !0
        };
        let s = e._zod.run({
          value: n,
          issues: []
        }, r);
        return s instanceof Promise && (s = await s), s.issues.length ? {
          success: !1,
          error: new t(s.issues.map(o => CAe(o, r, Use())))
        } : {
          success: !0,
          data: s.value
        };
      }, mSr = Umn(pve), fSr = t => (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return Omn(t)(e, n, r);
      }, ESd = fSr(pve), gSr = t => (e, n, i) => Omn(t)(e, n, i), ISd = gSr(pve), vSr = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return Fmn(t)(e, n, r);
      }, xSd = vSr(pve), _Sr = t => async (e, n, i) => Fmn(t)(e, n, i), ASd = _Sr(pve), bSr = t => (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return Bmn(t)(e, n, r);
      }, RSd = bSr(pve), ySr = t => (e, n, i) => Bmn(t)(e, n, i), PSd = ySr(pve), SSr = t => async (e, n, i) => {
        const r = i ? Object.assign(i, {
          direction: "backward"
        }) : {
          direction: "backward"
        };
        return Umn(t)(e, n, r);
      }, MSd = SSr(pve), kSr = t => async (e, n, i) => Umn(t)(e, n, i), DSd = kSr(pve);
    }
  }),
  B9t = {};
fa(B9t, {
  base64: () => $Lo,
  base64url: () => wSr,
  bigint: () => zLo,
  boolean: () => KLo,
  browserEmail: () => zSd,
  cidrv4: () => ULo,
  cidrv6: () => jLo,
  cuid: () => ELo,
  cuid2: () => ILo,
  date: () => GLo,
  datetime: () => BSd,
  domain: () => YSd,
  duration: () => MLo,
  e164: () => HLo,
  email: () => NLo,
  emoji: () => LSd,
  extendedDuration: () => USd,
  guid: () => DLo,
  hex: () => XSd,
  hostname: () => KSd,
  html5Email: () => WSd,
  idnEmail: () => qSd,
  integer: () => VLo,
  ipv4: () => OLo,
  ipv6: () => FLo,
  ksuid: () => RLo,
  lowercase: () => QLo,
  mac: () => BLo,
  md5_base64: () => ZSd,
  md5_base64url: () => JSd,
  md5_hex: () => QSd,
  nanoid: () => PLo,
  null: () => YLo,
  number: () => CSr,
  rfc5322Email: () => GSd,
  sha1_base64: () => tkd,
  sha1_base64url: () => nkd,
  sha1_hex: () => ekd,
  sha256_base64: () => rkd,
  sha256_base64url: () => skd,
  sha256_hex: () => ikd,
  sha384_base64: () => akd,
  sha384_base64url: () => lkd,
  sha384_hex: () => okd,
  sha512_base64: () => ukd,
  sha512_base64url: () => dkd,
  sha512_hex: () => ckd,
  string: () => qLo,
  time: () => FSd,
  ulid: () => xLo,
  undefined: () => XLo,
  unicodeEmail: () => LLo,
  uppercase: () => ZLo,
  uuid: () => U9t,
  uuid4: () => jSd,
  uuid6: () => $Sd,
  uuid7: () => HSd,
  xid: () => ALo
});
function LSd() {
  return new RegExp(VSd, "u");
}
function OSd(t) {
  const e = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof t.precision == "number" ? t.precision === -1 ? `${e}` : t.precision === 0 ? `${e}:[0-5]\\d` : `${e}:[0-5]\\d\\.\\d{${t.precision}}` : `${e}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function FSd(t) {
  return new RegExp(`^${OSd(t)}$`);
}
function BSd(t) {
  const e = OSd({
      precision: t.precision
    }),
    n = ["Z"];
  t.local && n.push(""), t.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
  const i = `${e}(?:${n.join("|")})`;
  return new RegExp(`^${WLo}T(?:${i})$`);
}
function Dti(t, e) {
  return new RegExp(`^[A-Za-z0-9+/]{${t}}${e}$`);
}
function Nti(t) {
  return new RegExp(`^[A-Za-z0-9_-]{${t}}$`);
}
var ELo,
  ILo,
  xLo,
  ALo,
  RLo,
  PLo,
  MLo,
  USd,
  DLo,
  U9t,
  jSd,
  $Sd,
  HSd,
  NLo,
  WSd,
  GSd,
  LLo,
  qSd,
  zSd,
  VSd,
  OLo,
  FLo,
  BLo,
  ULo,
  jLo,
  $Lo,
  wSr,
  KSd,
  YSd,
  HLo,
  WLo,
  GLo,
  qLo,
  zLo,
  VLo,
  CSr,
  KLo,
  YLo,
  XLo,
  QLo,
  ZLo,
  XSd,
  QSd,
  ZSd,
  JSd,
  ekd,
  tkd,
  nkd,
  ikd,
  rkd,
  skd,
  okd,
  akd,
  lkd,
  ckd,
  ukd,
  dkd,
  JLo = L({
    "regexes.js"() {
      E(), Sy(), ELo = /^[cC][^\s-]{8,}$/, ILo = /^[0-9a-z]+$/, xLo = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, ALo = /^[0-9a-vA-V]{20}$/, RLo = /^[A-Za-z0-9]{27}$/, PLo = /^[a-zA-Z0-9_-]{21}$/, MLo = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, USd = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, DLo = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, U9t = t => t ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${t}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, jSd = U9t(4), $Sd = U9t(6), HSd = U9t(7), NLo = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, WSd = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, GSd = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, LLo = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u, qSd = LLo, zSd = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, VSd = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", OLo = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, FLo = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, BLo = t => {
        const e = htt(t ?? ":");
        return new RegExp(`^(?:[0-9A-F]{2}${e}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${e}){5}[0-9a-f]{2}$`);
      }, ULo = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, jLo = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, $Lo = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, wSr = /^[A-Za-z0-9_-]*$/, KSd = /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, YSd = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/, HLo = /^\+[1-9]\d{6,14}$/, WLo = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", GLo = new RegExp(`^${WLo}$`), qLo = t => {
        const e = t ? `[\\s\\S]{${t?.minimum ?? 0},${t?.maximum ?? ""}}` : "[\\s\\S]*";
        return new RegExp(`^${e}$`);
      }, zLo = /^-?\d+n?$/, VLo = /^-?\d+$/, CSr = /^-?\d+(?:\.\d+)?$/, KLo = /^(?:true|false)$/i, YLo = /^null$/i, XLo = /^undefined$/i, QLo = /^[^A-Z]*$/, ZLo = /^[^a-z]*$/, XSd = /^[0-9a-fA-F]*$/, QSd = /^[0-9a-fA-F]{32}$/, ZSd = Dti(22, "=="), JSd = Nti(22), ekd = /^[0-9a-fA-F]{40}$/, tkd = Dti(27, "="), nkd = Nti(27), ikd = /^[0-9a-fA-F]{64}$/, rkd = Dti(43, "="), skd = Nti(43), okd = /^[0-9a-fA-F]{96}$/, akd = Dti(64, ""), lkd = Nti(64), ckd = /^[0-9a-fA-F]{128}$/, ukd = Dti(86, "=="), dkd = Nti(86);
    }
  });
function hkd(t, e, n) {
  t.issues.length && e.issues.push(...XOe(n, t.issues));
}
var f4,
  eOo,
  TSr,
  ESr,
  tOo,
  nOo,
  iOo,
  rOo,
  sOo,
  oOo,
  aOo,
  lOo,
  cOo,
  jmn,
  uOo,
  dOo,
  hOo,
  pOo,
  mOo,
  fOo,
  gOo,
  vOo,
  _Oo,
  bOo = L({
    "checks.js"() {
      E(), Eti(), JLo(), Sy(), f4 = Na("$ZodCheck", (t, e) => {
        var n;
        t._zod ?? (t._zod = {}), t._zod.def = e, (n = t._zod).onattach ?? (n.onattach = []);
      }), eOo = {
        number: "number",
        bigint: "bigint",
        object: "date"
      }, TSr = Na("$ZodCheckLessThan", (t, e) => {
        f4.init(t, e);
        const n = eOo[typeof e.value];
        t._zod.onattach.push(i => {
          const r = i._zod.bag,
            s = (e.inclusive ? r.maximum : r.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
          e.value < s && (e.inclusive ? r.maximum = e.value : r.exclusiveMaximum = e.value);
        }), t._zod.check = i => {
          (e.inclusive ? i.value <= e.value : i.value < e.value) || i.issues.push({
            origin: n,
            code: "too_big",
            maximum: typeof e.value == "object" ? e.value.getTime() : e.value,
            input: i.value,
            inclusive: e.inclusive,
            inst: t,
            continue: !e.abort
          });
        };
      }), ESr = Na("$ZodCheckGreaterThan", (t, e) => {
        f4.init(t, e);
        const n = eOo[typeof e.value];
        t._zod.onattach.push(i => {
          const r = i._zod.bag,
            s = (e.inclusive ? r.minimum : r.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          e.value > s && (e.inclusive ? r.minimum = e.value : r.exclusiveMinimum = e.value);
        }), t._zod.check = i => {
          (e.inclusive ? i.value >= e.value : i.value > e.value) || i.issues.push({
            origin: n,
            code: "too_small",
            minimum: typeof e.value == "object" ? e.value.getTime() : e.value,
            input: i.value,
            inclusive: e.inclusive,
            inst: t,
            continue: !e.abort
          });
        };
      }), tOo = Na("$ZodCheckMultipleOf", (t, e) => {
        f4.init(t, e), t._zod.onattach.push(n => {
          var i;
          (i = n._zod.bag).multipleOf ?? (i.multipleOf = e.value);
        }), t._zod.check = n => {
          if (typeof n.value != typeof e.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
          (typeof n.value == "bigint" ? n.value % e.value === BigInt(0) : mSd(n.value, e.value) === 0) || n.issues.push({
            origin: typeof n.value,
            code: "not_multiple_of",
            divisor: e.value,
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), nOo = Na("$ZodCheckNumberFormat", (t, e) => {
        f4.init(t, e), e.format = e.format || "float64";
        const n = e.format?.includes("int"),
          i = n ? "int" : "number",
          [r, s] = SLo[e.format];
        t._zod.onattach.push(o => {
          const a = o._zod.bag;
          a.format = e.format, a.minimum = r, a.maximum = s, n && (a.pattern = VLo);
        }), t._zod.check = o => {
          const a = o.value;
          if (n) {
            if (!Number.isInteger(a)) {
              o.issues.push({
                expected: i,
                format: e.format,
                code: "invalid_type",
                continue: !1,
                input: a,
                inst: t
              });
              return;
            }
            if (!Number.isSafeInteger(a)) {
              a > 0 ? o.issues.push({
                input: a,
                code: "too_big",
                maximum: Number.MAX_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: t,
                origin: i,
                inclusive: !0,
                continue: !e.abort
              }) : o.issues.push({
                input: a,
                code: "too_small",
                minimum: Number.MIN_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: t,
                origin: i,
                inclusive: !0,
                continue: !e.abort
              });
              return;
            }
          }
          a < r && o.issues.push({
            origin: "number",
            input: a,
            code: "too_small",
            minimum: r,
            inclusive: !0,
            inst: t,
            continue: !e.abort
          }), a > s && o.issues.push({
            origin: "number",
            input: a,
            code: "too_big",
            maximum: s,
            inclusive: !0,
            inst: t,
            continue: !e.abort
          });
        };
      }), iOo = Na("$ZodCheckBigIntFormat", (t, e) => {
        f4.init(t, e);
        const [n, i] = kLo[e.format];
        t._zod.onattach.push(r => {
          const s = r._zod.bag;
          s.format = e.format, s.minimum = n, s.maximum = i;
        }), t._zod.check = r => {
          const s = r.value;
          s < n && r.issues.push({
            origin: "bigint",
            input: s,
            code: "too_small",
            minimum: n,
            inclusive: !0,
            inst: t,
            continue: !e.abort
          }), s > i && r.issues.push({
            origin: "bigint",
            input: s,
            code: "too_big",
            maximum: i,
            inclusive: !0,
            inst: t,
            continue: !e.abort
          });
        };
      }), rOo = Na("$ZodCheckMaxSize", (t, e) => {
        var n;
        f4.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !L9t(r) && r.size !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          e.maximum < r && (i._zod.bag.maximum = e.maximum);
        }), t._zod.check = i => {
          const r = i.value;
          r.size <= e.maximum || i.issues.push({
            origin: cSr(r),
            code: "too_big",
            maximum: e.maximum,
            inclusive: !0,
            input: r,
            inst: t,
            continue: !e.abort
          });
        };
      }), sOo = Na("$ZodCheckMinSize", (t, e) => {
        var n;
        f4.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !L9t(r) && r.size !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          e.minimum > r && (i._zod.bag.minimum = e.minimum);
        }), t._zod.check = i => {
          const r = i.value;
          r.size >= e.minimum || i.issues.push({
            origin: cSr(r),
            code: "too_small",
            minimum: e.minimum,
            inclusive: !0,
            input: r,
            inst: t,
            continue: !e.abort
          });
        };
      }), oOo = Na("$ZodCheckSizeEquals", (t, e) => {
        var n;
        f4.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !L9t(r) && r.size !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.minimum = e.size, r.maximum = e.size, r.size = e.size;
        }), t._zod.check = i => {
          const r = i.value,
            s = r.size;
          if (s === e.size) return;
          const o = s > e.size;
          i.issues.push({
            origin: cSr(r),
            ...(o ? {
              code: "too_big",
              maximum: e.size
            } : {
              code: "too_small",
              minimum: e.size
            }),
            inclusive: !0,
            exact: !0,
            input: i.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), aOo = Na("$ZodCheckMaxLength", (t, e) => {
        var n;
        f4.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !L9t(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          e.maximum < r && (i._zod.bag.maximum = e.maximum);
        }), t._zod.check = i => {
          const r = i.value;
          if (r.length <= e.maximum) return;
          const o = uSr(r);
          i.issues.push({
            origin: o,
            code: "too_big",
            maximum: e.maximum,
            inclusive: !0,
            input: r,
            inst: t,
            continue: !e.abort
          });
        };
      }), lOo = Na("$ZodCheckMinLength", (t, e) => {
        var n;
        f4.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !L9t(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          e.minimum > r && (i._zod.bag.minimum = e.minimum);
        }), t._zod.check = i => {
          const r = i.value;
          if (r.length >= e.minimum) return;
          const o = uSr(r);
          i.issues.push({
            origin: o,
            code: "too_small",
            minimum: e.minimum,
            inclusive: !0,
            input: r,
            inst: t,
            continue: !e.abort
          });
        };
      }), cOo = Na("$ZodCheckLengthEquals", (t, e) => {
        var n;
        f4.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !L9t(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.minimum = e.length, r.maximum = e.length, r.length = e.length;
        }), t._zod.check = i => {
          const r = i.value,
            s = r.length;
          if (s === e.length) return;
          const o = uSr(r),
            a = s > e.length;
          i.issues.push({
            origin: o,
            ...(a ? {
              code: "too_big",
              maximum: e.length
            } : {
              code: "too_small",
              minimum: e.length
            }),
            inclusive: !0,
            exact: !0,
            input: i.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), jmn = Na("$ZodCheckStringFormat", (t, e) => {
        var n, i;
        f4.init(t, e), t._zod.onattach.push(r => {
          const s = r._zod.bag;
          s.format = e.format, e.pattern && (s.patterns ?? (s.patterns = new Set()), s.patterns.add(e.pattern));
        }), e.pattern ? (n = t._zod).check ?? (n.check = r => {
          e.pattern.lastIndex = 0, !e.pattern.test(r.value) && r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: e.format,
            input: r.value,
            ...(e.pattern ? {
              pattern: e.pattern.toString()
            } : {}),
            inst: t,
            continue: !e.abort
          });
        }) : (i = t._zod).check ?? (i.check = () => {});
      }), uOo = Na("$ZodCheckRegex", (t, e) => {
        jmn.init(t, e), t._zod.check = n => {
          e.pattern.lastIndex = 0, !e.pattern.test(n.value) && n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: n.value,
            pattern: e.pattern.toString(),
            inst: t,
            continue: !e.abort
          });
        };
      }), dOo = Na("$ZodCheckLowerCase", (t, e) => {
        e.pattern ?? (e.pattern = QLo), jmn.init(t, e);
      }), hOo = Na("$ZodCheckUpperCase", (t, e) => {
        e.pattern ?? (e.pattern = ZLo), jmn.init(t, e);
      }), pOo = Na("$ZodCheckIncludes", (t, e) => {
        f4.init(t, e);
        const n = htt(e.includes),
          i = new RegExp(typeof e.position == "number" ? `^.{${e.position}}${n}` : n);
        e.pattern = i, t._zod.onattach.push(r => {
          const s = r._zod.bag;
          s.patterns ?? (s.patterns = new Set()), s.patterns.add(i);
        }), t._zod.check = r => {
          r.value.includes(e.includes, e.position) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: e.includes,
            input: r.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), mOo = Na("$ZodCheckStartsWith", (t, e) => {
        f4.init(t, e);
        const n = new RegExp(`^${htt(e.prefix)}.*`);
        e.pattern ?? (e.pattern = n), t._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(n);
        }), t._zod.check = i => {
          i.value.startsWith(e.prefix) || i.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: e.prefix,
            input: i.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), fOo = Na("$ZodCheckEndsWith", (t, e) => {
        f4.init(t, e);
        const n = new RegExp(`.*${htt(e.suffix)}$`);
        e.pattern ?? (e.pattern = n), t._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(n);
        }), t._zod.check = i => {
          i.value.endsWith(e.suffix) || i.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: e.suffix,
            input: i.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), gOo = Na("$ZodCheckProperty", (t, e) => {
        f4.init(t, e), t._zod.check = n => {
          const i = e.schema._zod.run({
            value: n.value[e.property],
            issues: []
          }, {});
          if (i instanceof Promise) return i.then(r => hkd(r, n, e.property));
          hkd(i, n, e.property);
        };
      }), vOo = Na("$ZodCheckMimeType", (t, e) => {
        f4.init(t, e);
        const n = new Set(e.mime);
        t._zod.onattach.push(i => {
          i._zod.bag.mime = e.mime;
        }), t._zod.check = i => {
          n.has(i.value.type) || i.issues.push({
            code: "invalid_value",
            values: e.mime,
            input: i.value.type,
            inst: t,
            continue: !e.abort
          });
        };
      }), _Oo = Na("$ZodCheckOverwrite", (t, e) => {
        f4.init(t, e), t._zod.check = n => {
          n.value = e.tx(n.value);
        };
      });
    }
  }),
  yOo,
  pkd = L({
    "doc.js"() {
      E(), yOo = class {
        constructor(t = []) {
          this.content = [], this.indent = 0, this && (this.args = t);
        }
        indented(t) {
          this.indent += 1, t(this), this.indent -= 1;
        }
        write(t) {
          if (typeof t == "function") {
            t(this, {
              execution: "sync"
            }), t(this, {
              execution: "async"
            });
            return;
          }
          const n = t.split(`
`).filter(s => s),
            i = Math.min(...n.map(s => s.length - s.trimStart().length)),
            r = n.map(s => s.slice(i)).map(s => " ".repeat(this.indent * 2) + s);
          for (const s of r) this.content.push(s);
        }
        compile() {
          const t = Function,
            e = this?.args,
            i = [...(this?.content ?? [""]).map(r => `  ${r}`)];
          return new t(...e, i.join(`
`));
        }
      };
    }
  }),
  SOo,
  mkd = L({
    "versions.js"() {
      E(), SOo = {
        major: 4,
        minor: 3,
        patch: 6
      };
    }
  });
function kOo(t) {
  if (t === "") return !0;
  if (t.length % 4 !== 0) return !1;
  try {
    return atob(t), !0;
  } catch {
    return !1;
  }
}
function fkd(t) {
  if (!wSr.test(t)) return !1;
  const e = t.replace(/[-_]/g, i => i === "-" ? "+" : "/"),
    n = e.padEnd(Math.ceil(e.length / 4) * 4, "=");
  return kOo(n);
}
function gkd(t, e = null) {
  try {
    const n = t.split(".");
    if (n.length !== 3) return !1;
    const [i] = n;
    if (!i) return !1;
    const r = JSON.parse(atob(i));
    return !("typ" in r && r?.typ !== "JWT" || !r.alg || e && (!("alg" in r) || r.alg !== e));
  } catch {
    return !1;
  }
}
function vkd(t, e, n) {
  t.issues.length && e.issues.push(...XOe(n, t.issues)), e.value[n] = t.value;
}
function ISr(t, e, n, i, r) {
  if (t.issues.length) {
    if (r && !(n in i)) return;
    e.issues.push(...XOe(n, t.issues));
  }
  t.value === void 0 ? n in i && (e.value[n] = void 0) : e.value[n] = t.value;
}
function _kd(t) {
  const e = Object.keys(t.shape);
  for (const i of e) if (!t.shape?.[i]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${i}": expected a Zod schema`);
  const n = vSd(t.shape);
  return {
    ...t,
    keys: e,
    keySet: new Set(e),
    numKeys: e.length,
    optionalKeys: new Set(n)
  };
}
function bkd(t, e, n, i, r, s) {
  const o = [],
    a = r.keySet,
    l = r.catchall._zod,
    c = l.def.type,
    u = l.optout === "optional";
  for (const d in e) {
    if (a.has(d)) continue;
    if (c === "never") {
      o.push(d);
      continue;
    }
    const h = l.run({
      value: e[d],
      issues: []
    }, i);
    h instanceof Promise ? t.push(h.then(p => ISr(p, n, d, e, u))) : ISr(h, n, d, e, u);
  }
  return o.length && n.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: e,
    inst: s
  }), t.length ? Promise.all(t).then(() => n) : n;
}
function ykd(t, e, n, i) {
  for (const s of t) if (s.issues.length === 0) return e.value = s.value, e;
  const r = t.filter(s => !F9t(s));
  return r.length === 1 ? (e.value = r[0].value, r[0]) : (e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: n,
    errors: t.map(s => s.issues.map(o => CAe(o, i, Use())))
  }), e);
}
function Skd(t, e, n, i) {
  const r = t.filter(s => s.issues.length === 0);
  return r.length === 1 ? (e.value = r[0].value, e) : (r.length === 0 ? e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: n,
    errors: t.map(s => s.issues.map(o => CAe(o, i, Use())))
  }) : e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: n,
    errors: [],
    inclusive: !1
  }), e);
}
function wOo(t, e) {
  if (t === e) return {
    valid: !0,
    data: t
  };
  if (t instanceof Date && e instanceof Date && +t == +e) return {
    valid: !0,
    data: t
  };
  if (O9t(t) && O9t(e)) {
    const n = Object.keys(e),
      i = Object.keys(t).filter(s => n.indexOf(s) !== -1),
      r = {
        ...t,
        ...e
      };
    for (const s of i) {
      const o = wOo(t[s], e[s]);
      if (!o.valid) return {
        valid: !1,
        mergeErrorPath: [s, ...o.mergeErrorPath]
      };
      r[s] = o.data;
    }
    return {
      valid: !0,
      data: r
    };
  }
  if (Array.isArray(t) && Array.isArray(e)) {
    if (t.length !== e.length) return {
      valid: !1,
      mergeErrorPath: []
    };
    const n = [];
    for (let i = 0; i < t.length; i++) {
      const r = t[i],
        s = e[i],
        o = wOo(r, s);
      if (!o.valid) return {
        valid: !1,
        mergeErrorPath: [i, ...o.mergeErrorPath]
      };
      n.push(o.data);
    }
    return {
      valid: !0,
      data: n
    };
  }
  return {
    valid: !1,
    mergeErrorPath: []
  };
}
function kkd(t, e, n) {
  const i = new Map();
  let r;
  for (const a of e.issues) if (a.code === "unrecognized_keys") {
    r ?? (r = a);
    for (const l of a.keys) i.has(l) || i.set(l, {}), i.get(l).l = !0;
  } else t.issues.push(a);
  for (const a of n.issues) if (a.code === "unrecognized_keys") for (const l of a.keys) i.has(l) || i.set(l, {}), i.get(l).r = !0;else t.issues.push(a);
  const s = [...i].filter(([, a]) => a.l && a.r).map(([a]) => a);
  if (s.length && r && t.issues.push({
    ...r,
    keys: s
  }), F9t(t)) return t;
  const o = wOo(e.value, n.value);
  if (!o.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`);
  return t.value = o.data, t;
}
function xSr(t, e, n) {
  t.issues.length && e.issues.push(...XOe(n, t.issues)), e.value[n] = t.value;
}
function wkd(t, e, n, i, r, s, o) {
  t.issues.length && (Ati.has(typeof i) ? n.issues.push(...XOe(i, t.issues)) : n.issues.push({
    code: "invalid_key",
    origin: "map",
    input: r,
    inst: s,
    issues: t.issues.map(a => CAe(a, o, Use()))
  })), e.issues.length && (Ati.has(typeof i) ? n.issues.push(...XOe(i, e.issues)) : n.issues.push({
    origin: "map",
    code: "invalid_element",
    input: r,
    inst: s,
    key: i,
    issues: e.issues.map(a => CAe(a, o, Use()))
  })), n.value.set(t.value, e.value);
}
function Ckd(t, e) {
  t.issues.length && e.issues.push(...t.issues), e.value.add(t.value);
}
function Tkd(t, e) {
  return t.issues.length && e === void 0 ? {
    issues: [],
    value: void 0
  } : t;
}
function Ekd(t, e) {
  return t.value === void 0 && (t.value = e.defaultValue), t;
}
function Ikd(t, e) {
  return !t.issues.length && t.value === void 0 && t.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: t.value,
    inst: e
  }), t;
}
function ASr(t, e, n) {
  return t.issues.length ? (t.aborted = !0, t) : e._zod.run({
    value: t.value,
    issues: t.issues
  }, n);
}
function RSr(t, e, n) {
  if (t.issues.length) return t.aborted = !0, t;
  if ((n.direction || "forward") === "forward") {
    const r = e.transform(t.value, t);
    return r instanceof Promise ? r.then(s => PSr(t, s, e.out, n)) : PSr(t, r, e.out, n);
  } else {
    const r = e.reverseTransform(t.value, t);
    return r instanceof Promise ? r.then(s => PSr(t, s, e.in, n)) : PSr(t, r, e.in, n);
  }
}
function PSr(t, e, n, i) {
  return t.issues.length ? (t.aborted = !0, t) : n._zod.run({
    value: e,
    issues: t.issues
  }, i);
}
function xkd(t) {
  return t.value = Object.freeze(t.value), t;
}
function Akd(t, e, n, i) {
  if (!t) {
    const r = {
      code: "custom",
      input: n,
      inst: i,
      path: [...(i._zod.def.path ?? [])],
      continue: !i._zod.def.abort
    };
    i._zod.def.params && (r.params = i._zod.def.params), e.issues.push(dSr(r));
  }
}