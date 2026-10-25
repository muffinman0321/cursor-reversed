function q9(e) {
  if (e === null) return {
    kind: "ok",
    fields: {
      hardLimit: yC,
      noUsageBasedAllowed: !1
    }
  };
  if (e === 0) return {
    kind: "ok",
    fields: {
      hardLimit: 0,
      noUsageBasedAllowed: !0
    }
  };
  const t = e / 100;
  return t < 0 ? bh("The limit can't be negative") : t >= yC ? bh("The limit is too large") : Number.isInteger(t) ? {
    kind: "ok",
    fields: {
      hardLimit: t,
      noUsageBasedAllowed: !1
    }
  } : bh("The limit must be a whole number of dollars");
}
a(q9, "hardLimitWriteFromLimitCents");
function Z9(e, t) {
  if (!e.eligible) return null;
  const r = e.autoTopUp;
  return {
    monthlyUsageCents: X9(e.spentThisMonthCents),
    limitCents: SC(t),
    autoTopUp: r === void 0 ? null : {
      enabled: r.enabled,
      thresholdCents: Number(r.thresholdCents),
      topUpAmountCents: Number(r.topUpAmountCents)
    }
  };
}
a(Z9, "cursorSettingsFromReads");
function Q9({
  prepaidClient: e,
  open: t,
  onOpenChange: r,
  themeType: o,
  skin: n,
  locale: i,
  onOpenUrl: c
}) {
  return tT(su, {
    locale: i,
    onOpenUrl: c,
    prepaidClient: e,
    skin: n,
    themeType: o,
    children: tT(dC, {
      onOpenChange: r,
      open: t
    })
  });
}
a(Q9, "CursorMonthlySpendLimitModal"), Uo();
var J9 = 3e3,
  CC = 3e4,
  ej = 15e3,
  Zoe = {
    now: a(() => performance.now(), "now"),
    schedule(e, t) {
      const r = setTimeout(e, t);
      return () => clearTimeout(r);
    }
  },
  EC = "USD",
  Qoe = {
    PAYMENT_METHOD_REQUIRED: "A saved payment method is required",
    PERMISSION_DENIED: "Not permitted to manage this wallet",
    INVALID_ARGUMENT: "The value was refused",
    FAILED_PRECONDITION: "The setting cannot be changed for this account right now",
    UNAVAILABLE: "The setting could not be saved; try again"
  };
function Ks(e) {
  return zp(e, EC);
}
a(Ks, "moneyFromCents");
function wh(e) {
  if (e.currencyCode !== EC) throw new st("INVALID_ARGUMENT", `Cursor keeps this setting in ${EC}, not ${e.currencyCode}`, {
    retriable: !1
  });
  return Gp(e);
}
a(wh, "centsFromMoney");
function kC(e) {
  if (e.kind === "ok") return e.value;
  throw new st(e.code, e.message ?? Qoe[e.code], {
    retriable: e.code === "UNAVAILABLE"
  });
}
a(kC, "settledValue");
function IC(e) {
  return {
    enabled: e.enabled,
    threshold: Ks(e.thresholdCents),
    amount: Ks(e.topUpAmountCents),
    monthlyCap: null
  };
}
a(IC, "autoTopUpRuleFrom");
function TC(e) {
  const t = {};
  return e.limitCents !== void 0 && (t.monthlySpendLimit = e.limitCents === null ? null : Ks(e.limitCents)), e.monthlyUsageCents !== void 0 && e.monthlyUsageCents !== null && (t.monthlyUsage = Ks(e.monthlyUsageCents)), e.autoTopUp !== void 0 && (t.autoTopUp = e.autoTopUp === null ? null : IC(e.autoTopUp)), t;
}
a(TC, "cursorFieldsFrom");
function tj(e, t) {
  let r, o, n, i;
  async function c(m) {
    try {
      const l = await e.readSettings(),
        u = t.now(),
        d = n !== void 0 && u < n.until ? n : void 0,
        p = l === null || d === void 0 ? l : {
          ...l,
          limitCents: d.limitCents
        },
        h = p === null ? {} : TC(p);
      if (o === m) {
        const f = u + CC;
        r = {
          answer: h,
          expiresAt: d === void 0 ? f : Math.min(f, d.until)
        }, i = p;
      }
      return h;
    } finally {
      o === m && (o = void 0);
    }
  }
  a(c, "settle");
  function s(m) {
    r = void 0, o = void 0, i !== null && (i = {
      monthlyUsageCents: void 0,
      limitCents: void 0,
      autoTopUp: void 0,
      ...i,
      ...m
    });
  }
  return a(s, "saved"), {
    read() {
      const m = t.now();
      if (r !== void 0 && m < r.expiresAt) return {
        answer: Promise.resolve(r.answer),
        startedAt: m
      };
      if (o?.answer !== void 0 && m - o.startedAt < CC) return {
        answer: o.answer,
        startedAt: o.startedAt
      };
      const l = {
        startedAt: m
      };
      return o = l, l.answer = c(l), {
        answer: l.answer,
        startedAt: m
      };
    },
    lastAnswer() {
      return i == null ? {} : TC(i);
    },
    limitSaved(m) {
      s({
        limitCents: m
      }), n = {
        limitCents: m,
        until: t.now() + ej
      };
    },
    ruleSaved(m) {
      s({
        autoTopUp: m
      });
    }
  };
}
a(tj, "cursorSettingsReads");
function rj(e, t, r, o) {
  return new Promise(n => {
    let i = !1,
      c = !1,
      s;
    const m = e.startedAt + J9 - o.now();
    let l = m <= 0;
    const u = a(p => {
        i || (i = !0, s?.(), n(p));
      }, "finish"),
      d = a(() => {
        l && c && u(r());
      }, "giveUpIfDue");
    l || (s = o.schedule(() => {
      l = !0, d();
    }, m)), t.then(() => {
      c = !0, d();
    }, () => u({})), e.answer.then(u, () => u(r()));
  });
}
a(rj, "cursorFieldsFor");
function oj(e, t, r = Zoe) {
  const o = tj(t, r);
  return {
    ...e,
    async getWallet() {
      const n = e.getWallet(),
        [i, c] = await Promise.all([n, rj(o.read(), n, () => o.lastAnswer(), r)]),
        s = {
          ...i
        };
      return delete s.monthlyUsage, delete s.monthlySpendLimit, {
        ...s,
        ...c
      };
    },
    async setMonthlySpendLimit(n) {
      const i = kC(await t.setAdditionalUsageLimit(n === null ? null : wh(n))),
        c = i === null ? null : Ks(i);
      return o.limitSaved(i), c;
    },
    async setAutoTopUpRule(n) {
      const i = kC(await t.setAutoTopUpRule(n === null ? null : {
          enabled: n.enabled,
          thresholdCents: wh(n.threshold),
          topUpAmountCents: wh(n.amount)
        })),
        c = i === null ? null : IC(i);
      return o.ruleSaved(i), c;
    }
  };
}
a(oj, "withCursorOwnedSettings");
function nj({
  prepaidClient: e,
  open: t,
  onOpenChange: r,
  returnUrl: o,
  themeType: n,
  skin: i,
  locale: c,
  onOpenUrl: s
}) {
  return rT(su, {
    locale: c,
    onOpenUrl: s,
    prepaidClient: e,
    skin: i,
    themeType: n,
    children: rT(xC, {
      onOpenChange: r,
      open: t,
      returnUrl: o
    })
  });
}
a(nj, "CursorTopUpModal");
function yh(e, t) {
  return e !== null && typeof e == "object" && "$typeName" in e && typeof e.$typeName == "string" ? t === void 0 ? !0 : t.typeName === e.$typeName : !1;
}
a(yh, "isMessage");
var D;
(function (e) {
  e[e.DOUBLE = 1] = "DOUBLE", e[e.FLOAT = 2] = "FLOAT", e[e.INT64 = 3] = "INT64", e[e.UINT64 = 4] = "UINT64", e[e.INT32 = 5] = "INT32", e[e.FIXED64 = 6] = "FIXED64", e[e.FIXED32 = 7] = "FIXED32", e[e.BOOL = 8] = "BOOL", e[e.STRING = 9] = "STRING", e[e.BYTES = 12] = "BYTES", e[e.UINT32 = 13] = "UINT32", e[e.SFIXED32 = 15] = "SFIXED32", e[e.SFIXED64 = 16] = "SFIXED64", e[e.SINT32 = 17] = "SINT32", e[e.SINT64 = 18] = "SINT64";
})(D || (D = {}));
function aj() {
  const e = this.buf;
  let t = this.pos,
    r = 0,
    o = 0;
  for (let i = 0; i < 28; i += 7) {
    const c = e[t++];
    if (r |= (c & 127) << i, (c & 128) == 0) {
      this.pos = t, this.assertBounds(), this.varint64Lo = r, this.varint64Hi = o;
      return;
    }
  }
  const n = e[t++];
  if (r |= (n & 15) << 28, o = (n & 112) >> 4, (n & 128) == 0) {
    this.pos = t, this.assertBounds(), this.varint64Lo = r, this.varint64Hi = o;
    return;
  }
  for (let i = 3; i <= 31; i += 7) {
    const c = e[t++];
    if (o |= (c & 127) << i, (c & 128) == 0) {
      this.pos = t, this.assertBounds(), this.varint64Lo = r, this.varint64Hi = o;
      return;
    }
  }
  throw new Error("invalid varint");
}
a(aj, "varint64read");
var Sh = 4294967296;
function RC(e) {
  const t = e[0] === "-";
  t && (e = e.slice(1));
  const r = 1e6;
  let o = 0,
    n = 0;
  function i(c, s) {
    const m = Number(e.slice(c, s));
    n *= r, o = o * r + m, o >= Sh && (n = n + (o / Sh | 0), o = o % Sh);
  }
  return a(i, "add1e6digit"), i(-24, -18), i(-18, -12), i(-12, -6), i(-6), t ? PC(o, n) : Ch(o, n);
}
a(RC, "int64FromString");
function ij(e, t) {
  let r = Ch(e, t);
  const o = r.hi & 2147483648;
  o && (r = PC(r.lo, r.hi));
  const n = AC(r.lo, r.hi);
  return o ? "-" + n : n;
}
a(ij, "int64ToString");
function AC(e, t) {
  if ({
    lo: e,
    hi: t
  } = cj(e, t), t <= 2097151) return String(Sh * t + e);
  const r = e & 16777215,
    o = (e >>> 24 | t << 8) & 16777215,
    n = t >> 16 & 65535;
  let i = r + o * 6777216 + n * 6710656,
    c = o + n * 8147497,
    s = n * 2;
  const m = 1e7;
  return i >= m && (c += Math.floor(i / m), i %= m), c >= m && (s += Math.floor(c / m), c %= m), s.toString() + sj(c) + sj(i);
}
a(AC, "uInt64ToString");
function cj(e, t) {
  return {
    lo: e >>> 0,
    hi: t >>> 0
  };
}
a(cj, "toUnsigned");
function Ch(e, t) {
  return {
    lo: e | 0,
    hi: t | 0
  };
}
a(Ch, "newBits");
function PC(e, t) {
  return t = ~t, e ? e = ~e + 1 : t += 1, Ch(e, t);
}
a(PC, "negate");
var sj = a(e => {
  const t = String(e);
  return "0000000".slice(t.length) + t;
}, "decimalFrom1e7WithLeadingZeros");
function mj(e, t) {
  if (e >>> 0 < 128) {
    t.push(e);
    return;
  }
  if (e >= 0) {
    for (; e > 127;) t.push(e & 127 | 128), e = e >>> 7;
    t.push(e);
  } else {
    for (let r = 0; r < 9; r++) t.push(e & 127 | 128), e = e >> 7;
    t.push(1);
  }
}
a(mj, "varint32write");
function lj() {
  let e = this.buf[this.pos++];
  if ((e & 128) === 0) return this.assertBounds(), e;
  let t = e & 127;
  if (e = this.buf[this.pos++], t |= (e & 127) << 7, (e & 128) === 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 14, (e & 128) === 0) return this.assertBounds(), t;
  if (e = this.buf[this.pos++], t |= (e & 127) << 21, (e & 128) === 0) return this.assertBounds(), t;
  e = this.buf[this.pos++], t |= (e & 15) << 28;
  for (let r = 5; (e & 128) !== 0 && r < 10; r++) e = this.buf[this.pos++];
  if ((e & 128) !== 0) throw new Error("invalid varint");
  return this.assertBounds(), t >>> 0;
}
a(lj, "varint32read");
var Bt = uj();
function uj() {
  const e = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof e.getBigInt64 == "function" && typeof e.getBigUint64 == "function" && typeof e.setBigInt64 == "function" && typeof e.setBigUint64 == "function" && (!!globalThis.Deno || !!globalThis.Bun || typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const r = BigInt("-9223372036854775808"),
      o = BigInt("9223372036854775807"),
      n = BigInt("0"),
      i = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(c) {
        const s = typeof c == "bigint" ? c : BigInt(c);
        if (s > o || s < r) throw new Error(`invalid int64: ${c}`);
        return s;
      },
      uParse(c) {
        const s = typeof c == "bigint" ? c : BigInt(c);
        if (s > i || s < n) throw new Error(`invalid uint64: ${c}`);
        return s;
      },
      enc(c) {
        return e.setBigInt64(0, this.parse(c), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      uEnc(c) {
        return e.setBigInt64(0, this.uParse(c), !0), {
          lo: e.getInt32(0, !0),
          hi: e.getInt32(4, !0)
        };
      },
      dec(c, s) {
        return e.setInt32(0, c, !0), e.setInt32(4, s, !0), e.getBigInt64(0, !0);
      },
      uDec(c, s) {
        return e.setInt32(0, c, !0), e.setInt32(4, s, !0), e.getBigUint64(0, !0);
      }
    };
  }
  return {
    zero: "0",
    supported: !1,
    parse(r) {
      return typeof r != "string" && (r = r.toString()), NC(r), r;
    },
    uParse(r) {
      return typeof r != "string" && (r = r.toString()), MC(r), r;
    },
    enc(r) {
      return typeof r != "string" && (r = r.toString()), NC(r), RC(r);
    },
    uEnc(r) {
      return typeof r != "string" && (r = r.toString()), MC(r), RC(r);
    },
    dec(r, o) {
      return ij(r, o);
    },
    uDec(r, o) {
      return AC(r, o);
    }
  };
}
a(uj, "makeInt64Support");
function NC(e) {
  if (!/^-?[0-9]+$/.test(e)) throw new Error("invalid int64: " + e);
}
a(NC, "assertInt64String");
function MC(e) {
  if (!/^[0-9]+$/.test(e)) throw new Error("invalid uint64: " + e);
}
a(MC, "assertUInt64String");
function ia(e, t) {
  switch (e) {
    case D.STRING:
      return "";
    case D.BOOL:
      return !1;
    case D.DOUBLE:
    case D.FLOAT:
      return 0;
    case D.INT64:
    case D.UINT64:
    case D.SFIXED64:
    case D.FIXED64:
    case D.SINT64:
      return t ? "0" : Bt.zero;
    case D.BYTES:
      return new Uint8Array(0);
    default:
      return 0;
  }
}
a(ia, "scalarZeroValue");
function dj(e, t) {
  switch (e) {
    case D.BOOL:
      return t === !1;
    case D.STRING:
      return t === "";
    case D.BYTES:
      return t instanceof Uint8Array && !t.byteLength;
    case D.DOUBLE:
    case D.FLOAT:
      return Object.is(t, 0);
    default:
      return t == 0;
  }
}
a(dj, "isScalarZeroValue");
var pj = 2,
  _o = Symbol.for("reflect unsafe local");
function fj(e, t) {
  const r = e[t.localName].case;
  return r === void 0 ? r : t.fields.find(o => o.localName === r);
}
a(fj, "unsafeOneofCase");
function hj(e, t) {
  const r = t.localName;
  if (t.oneof) return e[t.oneof.localName].case === r;
  if (t.presence != pj) return e[r] !== void 0 && Object.prototype.hasOwnProperty.call(e, r);
  switch (t.fieldKind) {
    case "list":
      return e[r].length > 0;
    case "map":
      return Object.keys(e[r]).length > 0;
    case "scalar":
      return !dj(t.scalar, e[r]);
    case "enum":
      return e[r] !== t.enum.values[0].number;
  }
  throw new Error("message field with implicit presence");
}
a(hj, "unsafeIsSet");
function Ws(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t) && e[t] !== void 0;
}
a(Ws, "unsafeIsSetExplicit");
function xj(e, t) {
  if (t.oneof) {
    const r = e[t.oneof.localName];
    return r.case === t.localName ? r.value : void 0;
  }
  return e[t.localName];
}
a(xj, "unsafeGet");
function gj(e, t, r) {
  t.oneof ? e[t.oneof.localName] = {
    case: t.localName,
    value: r
  } : e[t.localName] = r;
}
a(gj, "unsafeSet");
function vj(e, t) {
  const r = t.localName;
  if (t.oneof) {
    const o = t.oneof.localName;
    e[o].case === r && (e[o] = {
      case: void 0
    });
  } else if (t.presence != pj) delete e[r];else switch (t.fieldKind) {
    case "map":
      e[r] = {};
      break;
    case "list":
      e[r] = [];
      break;
    case "enum":
      e[r] = t.enum.values[0].number;
      break;
    case "scalar":
      e[r] = ia(t.scalar, t.longAsString);
      break;
  }
}
a(vj, "unsafeClear");
function _a(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
a(_a, "isObject");
function Eh(e, t) {
  var r, o, n, i;
  if (_a(e) && _o in e && "add" in e && "field" in e && typeof e.field == "function") {
    if (t !== void 0) {
      const c = t,
        s = e.field();
      return c.listKind == s.listKind && c.scalar === s.scalar && ((r = c.message) === null || r === void 0 ? void 0 : r.typeName) === ((o = s.message) === null || o === void 0 ? void 0 : o.typeName) && ((n = c.enum) === null || n === void 0 ? void 0 : n.typeName) === ((i = s.enum) === null || i === void 0 ? void 0 : i.typeName);
    }
    return !0;
  }
  return !1;
}
a(Eh, "isReflectList");
function kh(e, t) {
  var r, o, n, i;
  if (_a(e) && _o in e && "has" in e && "field" in e && typeof e.field == "function") {
    if (t !== void 0) {
      const c = t,
        s = e.field();
      return c.mapKey === s.mapKey && c.mapKind == s.mapKind && c.scalar === s.scalar && ((r = c.message) === null || r === void 0 ? void 0 : r.typeName) === ((o = s.message) === null || o === void 0 ? void 0 : o.typeName) && ((n = c.enum) === null || n === void 0 ? void 0 : n.typeName) === ((i = s.enum) === null || i === void 0 ? void 0 : i.typeName);
    }
    return !0;
  }
  return !1;
}
a(kh, "isReflectMap");
function Ih(e, t) {
  return _a(e) && _o in e && "desc" in e && _a(e.desc) && e.desc.kind === "message" && (t === void 0 || e.desc.typeName == t.typeName);
}
a(Ih, "isReflectMessage");
function bj(e) {
  return OC(e.$typeName);
}
a(bj, "isWrapper");
function fi(e) {
  const t = e.fields[0];
  return OC(e.typeName) && t !== void 0 && t.fieldKind == "scalar" && t.name == "value" && t.number == 1;
}
a(fi, "isWrapperDesc");
function _C(e) {
  switch (e.typeName) {
    case "google.protobuf.Any":
    case "google.protobuf.Timestamp":
    case "google.protobuf.Duration":
    case "google.protobuf.FieldMask":
    case "google.protobuf.Struct":
    case "google.protobuf.Value":
    case "google.protobuf.ListValue":
      return !0;
    default:
      return fi(e);
  }
}
a(_C, "hasCustomJsonRepresentation");
var Joe = new Set(["google.protobuf.DoubleValue", "google.protobuf.FloatValue", "google.protobuf.Int64Value", "google.protobuf.UInt64Value", "google.protobuf.Int32Value", "google.protobuf.UInt32Value", "google.protobuf.BoolValue", "google.protobuf.StringValue", "google.protobuf.BytesValue"]);
function OC(e) {
  return Joe.has(e);
}
a(OC, "isWrapperTypeName");
var ene = 999,
  tne = 998,
  wj = 2;
function Ir(e, t) {
  return yh(t, e) ? t : DC(e)(t);
}
a(Ir, "create");
var yj = new WeakMap();
function DC(e) {
  let t = yj.get(e);
  return t === void 0 && (t = kj(e), yj.set(e, t)), t;
}
a(DC, "compiledCreate");
var LC = 0,
  Sj = 1,
  Cj = 2,
  Ej = 3;
function kj(e) {
  const t = e.typeName,
    {
      properties: r,
      prototype: o
    } = Ij(e);
  return n => {
    let i;
    o !== void 0 ? (i = Object.create(o), i.$typeName = t) : i = {
      $typeName: t
    };
    for (let c = 0; c < r.length; c++) {
      const s = r[c],
        m = s.name,
        l = n?.[m];
      switch (s.kind) {
        case LC:
          l != null ? i[m] = s.convert !== void 0 ? s.convert(l) : l : s.constant !== void 0 && (i[m] = s.constant);
          break;
        case Sj:
          i[m] = s.convert !== void 0 && Array.isArray(l) ? l.map(s.convert) : l ?? [];
          break;
        case Cj:
          if (s.convert === void 0 || !_a(l)) i[m] = l ?? {};else {
            const u = {},
              d = Object.keys(l);
            for (let p = 0; p < d.length; p++) u[d[p]] = s.convert(l[d[p]]);
            i[m] = u;
          }
          break;
        case Ej:
          {
            const u = l;
            if (u?.case != null) {
              const d = s.convert.get(u.case);
              if (d !== void 0) {
                i[m] = {
                  case: u.case,
                  value: d(u.value)
                };
                break;
              }
            }
            i[m] = {
              case: void 0
            };
            break;
          }
      }
    }
    return i;
  };
}
a(kj, "compileCreate");
function Ij(e) {
  var t, r;
  const o = [],
    n = {},
    i = Rj(e);
  for (const c of e.members) {
    const s = c.localName;
    if (c.kind == "oneof") {
      o.push({
        name: s,
        kind: Ej,
        constant: void 0,
        convert: Tj(c)
      });
      continue;
    }
    switch (c.fieldKind) {
      case "message":
        {
          o.push({
            name: s,
            kind: LC,
            constant: void 0,
            convert: mu(c)
          });
          break;
        }
      case "list":
        {
          o.push({
            name: s,
            kind: Sj,
            constant: void 0,
            convert: c.listKind == "message" ? (t = mu(c)) !== null && t !== void 0 ? t : m => m : c.scalar == D.BYTES ? $s : void 0
          });
          break;
        }
      case "map":
        {
          o.push({
            name: s,
            kind: Cj,
            constant: void 0,
            convert: c.mapKind == "message" ? (r = mu(c)) !== null && r !== void 0 ? r : m => m : c.scalar == D.BYTES ? $s : void 0
          });
          break;
        }
      default:
        {
          const m = Aj(c);
          o.push({
            name: s,
            kind: LC,
            constant: c.presence == wj ? m : void 0,
            convert: c.fieldKind == "scalar" && c.scalar == D.BYTES ? $s : void 0
          }), i && (n[s] = m);
          break;
        }
    }
  }
  return {
    properties: o,
    prototype: i ? n : void 0
  };
}
a(Ij, "compileInitMessage");
function Tj(e) {
  const t = new Map();
  for (const r of e.fields) {
    let o;
    r.fieldKind == "message" ? o = mu(r) : r.fieldKind == "scalar" && r.scalar == D.BYTES && (o = $s), t.set(r.localName, o ?? (n => n));
  }
  return t;
}
a(Tj, "compileConvertOneof");
function mu(e) {
  if (e.fieldKind == "message" && !e.oneof && fi(e.message)) return e.message.fields[0].scalar == D.BYTES ? $s : void 0;
  if (e.message.typeName == "google.protobuf.Struct" && e.parent.typeName !== "google.protobuf.Value") return;
  const t = e.message;
  let r;
  return o => !_a(o) || yh(o, t) ? o : (r ?? (r = DC(t)), r(o));
}
a(mu, "compileConvertMessage");
function $s(e) {
  return Array.isArray(e) ? new Uint8Array(e) : e;
}
a($s, "toU8Arr");
function Rj(e) {
  switch (e.file.edition) {
    case ene:
      return !1;
    case tne:
      return !0;
    default:
      return e.fields.some(t => t.presence != wj && t.fieldKind != "message" && !t.oneof);
  }
}
a(Rj, "needsPrototypeChain");
function Aj(e) {
  const t = e.getDefaultValue();
  return t !== void 0 ? e.fieldKind == "scalar" && e.longAsString ? t.toString() : t : e.fieldKind == "scalar" ? ia(e.scalar, e.longAsString) : e.enum.values[0].number;
}
a(Aj, "createZeroValue");
var rne = ["FieldValueInvalidError", "FieldListRangeError", "ForeignFieldError"],
  Ut = class extends Error {
    static {
      a(this, "FieldError");
    }
    constructor(e, t, r = "FieldValueInvalidError") {
      super(t), this.name = r, this.field = () => e;
    }
  };
function Pj(e) {
  return e instanceof Error && rne.includes(e.name) && "field" in e && typeof e.field == "function";
}
a(Pj, "isFieldError");
var FC;
function Nj(e) {
  var t;
  FC = Object.assign(Object.assign({}, e), {
    encodeUtf8Into: (t = e.encodeUtf8Into) !== null && t !== void 0 ? t : VC(e.encodeUtf8.bind(e))
  });
}
a(Nj, "configureTextEncoding");
function Th() {
  if (!FC) {
    const e = globalThis;
    if (!e.TextEncoder || !e.TextDecoder) throw new Error("encoding API missing: install TextEncoder and TextDecoder on globalThis");
    const t = new e.TextEncoder(),
      r = new e.TextDecoder();
    let o;
    const n = {
      encodeUtf8(c) {
        return t.encode(c);
      },
      decodeUtf8(c, s) {
        return s ? (o || (o = new e.TextDecoder("utf-8", {
          fatal: !0
        })), o.decode(c)) : r.decode(c);
      },
      checkUtf8(c) {
        try {
          return encodeURIComponent(c), !0;
        } catch {
          return !1;
        }
      }
    };
    t.encodeInto && (n.encodeUtf8Into = t.encodeInto.bind(t));
    const i = String.prototype.isWellFormed;
    i && (n.checkUtf8 = c => i.call(c)), Nj(n);
  }
  return FC;
}
a(Th, "getTextEncoding");
function VC(e) {
  return (t, r) => {
    const o = e(t);
    return r.set(o), {
      written: o.byteLength
    };
  };
}
a(VC, "emulateEncodeInto");
var ar;
(function (e) {
  e[e.Varint = 0] = "Varint", e[e.Bit64 = 1] = "Bit64", e[e.LengthDelimited = 2] = "LengthDelimited", e[e.StartGroup = 3] = "StartGroup", e[e.EndGroup = 4] = "EndGroup", e[e.Bit32 = 5] = "Bit32";
})(ar || (ar = {}));
var Mj = 34028234663852886e22,
  _j = -34028234663852886e22,
  Oj = 4294967295,
  Dj = 2147483647,
  Lj = -2147483648,
  Fj = class {
    static {
      a(this, "BinaryWriter");
    }
    constructor(e) {
      this.stackPos = [], this.encodeUtf8Into = e ? VC(e) : Th().encodeUtf8Into, this.buffer = Vj, this.viewCache = nne, this.pos = 0;
    }
    ensureCapacity(e) {
      const t = this.pos + e;
      if (t > this.buffer.length) {
        let r = this.buffer.length || one;
        for (; r < t;) r *= 2;
        const o = new Uint8Array(r);
        this.pos > 0 && o.set(this.buffer), this.buffer = o;
      }
    }
    view() {
      const e = this.buffer,
        t = this.viewCache;
      if (t.byteLength === e.byteLength) return t;
      const r = new DataView(e.buffer);
      return this.viewCache = r, r;
    }
    finish() {
      const e = this.buffer.slice(0, this.pos);
      return this.pos = 0, this.stackPos = [], e;
    }
    fork() {
      return this.stackPos.push(this.pos), this.ensureCapacity(lu), this.buffer[this.pos++] = 0, this;
    }
    join() {
      const e = this.stackPos.pop();
      if (e === void 0) throw new Error("invalid state, fork stack empty");
      const t = this.pos - e - lu,
        r = Rh(t);
      return r > lu && (this.ensureCapacity(r - lu), this.buffer.copyWithin(e + r, e + lu, this.pos)), this.pos = e, this.uint32(t), this.pos += t, this;
    }
    tag(e, t) {
      return this.uint32((e << 3 | t) >>> 0);
    }
    raw(e) {
      return this.ensureCapacity(e.length), this.buffer.set(e, this.pos), this.pos += e.length, this;
    }
    uint32(e) {
      if (UC(e), this.ensureCapacity(5), e < 128) return this.buffer[this.pos++] = e, this;
      for (; e > 127;) this.buffer[this.pos++] = e & 127 | 128, e >>>= 7;
      return this.buffer[this.pos++] = e, this;
    }
    int32(e) {
      if (Ah(e), e >= 0) return this.uint32(e);
      this.ensureCapacity(10);
      for (let t = 0; t < 9; t++) this.buffer[this.pos++] = e & 127 | 128, e >>= 7;
      return this.buffer[this.pos++] = 1, this;
    }
    bool(e) {
      return this.ensureCapacity(1), this.buffer[this.pos++] = e ? 1 : 0, this;
    }
    bytes(e) {
      return this.uint32(e.byteLength), this.raw(e);
    }
    string(e) {
      typeof e != "string" && (e = String(e));
      const t = e.length;
      if (t <= Bj) {
        this.ensureCapacity(t + 1);
        const s = this.buffer;
        let m = this.pos;
        s[m++] = t;
        let l = 0;
        for (; l < t; l++) {
          const u = e.charCodeAt(l);
          if (u > 127) break;
          s[m++] = u;
        }
        if (l == t) return this.pos = m, this;
      }
      this.ensureCapacity(t * 3 + 5);
      const r = Rh(t),
        o = this.buffer,
        n = this.pos,
        {
          written: i
        } = this.encodeUtf8Into(e, o.subarray(n + r)),
        c = Rh(i);
      return c != r && o.copyWithin(n + c, n + r, n + r + i), this.uint32(i), this.pos += i, this;
    }
    float(e) {
      return Uj(e), this.ensureCapacity(4), this.view().setFloat32(this.pos, e, !0), this.pos += 4, this;
    }
    double(e) {
      return this.ensureCapacity(8), this.view().setFloat64(this.pos, e, !0), this.pos += 8, this;
    }
    fixed32(e) {
      return UC(e), this.ensureCapacity(4), this.view().setUint32(this.pos, e, !0), this.pos += 4, this;
    }
    sfixed32(e) {
      return Ah(e), this.ensureCapacity(4), this.view().setInt32(this.pos, e, !0), this.pos += 4, this;
    }
    sint32(e) {
      return Ah(e), this.uint32((e << 1 ^ e >> 31) >>> 0);
    }
    sfixed64(e) {
      const t = Bt.enc(e);
      this.ensureCapacity(8);
      const r = this.view();
      return r.setInt32(this.pos, t.lo, !0), r.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
    }
    fixed64(e) {
      const t = Bt.uEnc(e);
      this.ensureCapacity(8);
      const r = this.view();
      return r.setInt32(this.pos, t.lo, !0), r.setInt32(this.pos + 4, t.hi, !0), this.pos += 8, this;
    }
    int64(e) {
      const t = Bt.enc(e);
      return this.writeVarint64(t.lo, t.hi);
    }
    sint64(e) {
      const t = Bt.enc(e),
        r = t.hi >> 31,
        o = t.lo << 1 ^ r,
        n = (t.hi << 1 | t.lo >>> 31) ^ r;
      return this.writeVarint64(o, n);
    }
    uint64(e) {
      const t = Bt.uEnc(e);
      return this.writeVarint64(t.lo, t.hi);
    }
    writeVarint64(e, t) {
      this.ensureCapacity(10);
      const r = this.buffer;
      let o = this.pos;
      for (let c = 0; c < 28; c = c + 7) {
        const s = e >>> c,
          m = !(!(s >>> 7) && t == 0);
        if (r[o++] = (m ? s | 128 : s) & 255, !m) return this.pos = o, this;
      }
      const n = e >>> 28 & 15 | (t & 7) << 4,
        i = t >> 3 != 0;
      if (r[o++] = (i ? n | 128 : n) & 255, !i) return this.pos = o, this;
      for (let c = 3; c < 31; c = c + 7) {
        const s = t >>> c,
          m = !!(s >>> 7);
        if (r[o++] = (m ? s | 128 : s) & 255, !m) return this.pos = o, this;
      }
      return r[o++] = t >>> 31 & 1, this.pos = o, this;
    }
  },
  one = 128,
  lu = 1,
  Vj = new Uint8Array(0),
  nne = new DataView(Vj.buffer),
  Bj = 32;
function Rh(e) {
  return e < 128 ? 1 : e < 16384 ? 2 : e < 2097152 ? 3 : e < 268435456 ? 4 : 5;
}
a(Rh, "varint32Size");
var BC = class {
  static {
    a(this, "BinaryReader");
  }
  constructor(e, t = Th().decodeUtf8) {
    this.decodeUtf8 = t, this.varint64Lo = 0, this.varint64Hi = 0, this.varint64 = aj, this.uint32 = lj, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
  }
  tag() {
    const e = this.pos,
      t = this.uint32(),
      r = this.pos - e;
    if (r > 5 || r == 5 && this.buf[this.pos - 1] > 15) throw new Error("illegal tag: varint overflows uint32");
    const o = t >>> 3,
      n = t & 7;
    if (o <= 0 || n > 5) throw new Error("illegal tag: field no " + o + " wire type " + n);
    return [o, n];
  }
  skip(e, t, r = 100) {
    let o = this.pos;
    switch (e) {
      case ar.Varint:
        for (; this.buf[this.pos++] & 128;);
        break;
      case ar.Bit64:
        this.pos += 4;
      case ar.Bit32:
        this.pos += 4;
        break;
      case ar.LengthDelimited:
        let n = this.uint32();
        this.pos += n;
        break;
      case ar.StartGroup:
        if (r <= 0) throw new Error("maximum recursion depth reached");
        for (;;) {
          const [i, c] = this.tag();
          if (c === ar.EndGroup) {
            if (t !== void 0 && i !== t) throw new Error("invalid end group tag");
            break;
          }
          this.skip(c, i, r - 1);
        }
        break;
      default:
        throw new Error("cant skip wire type " + e);
    }
    return this.assertBounds(), this.buf.subarray(o, this.pos);
  }
  assertBounds() {
    if (this.pos > this.len) throw new RangeError("premature EOF");
  }
  int32() {
    return this.uint32() | 0;
  }
  sint32() {
    let e = this.uint32();
    return e >>> 1 ^ -(e & 1);
  }
  int64() {
    return this.varint64(), Bt.dec(this.varint64Lo, this.varint64Hi);
  }
  uint64() {
    return this.varint64(), Bt.uDec(this.varint64Lo, this.varint64Hi);
  }
  sint64() {
    this.varint64();
    let e = this.varint64Lo,
      t = this.varint64Hi,
      r = -(e & 1);
    return e = (e >>> 1 | (t & 1) << 31) ^ r, t = t >>> 1 ^ r, Bt.dec(e, t);
  }
  bool() {
    const e = this.buf[this.pos];
    return e < 128 ? (this.pos++, e !== 0) : (this.varint64(), this.varint64Lo !== 0 || this.varint64Hi !== 0);
  }
  fixed32() {
    return this.view.getUint32((this.pos += 4) - 4, !0);
  }
  sfixed32() {
    return this.view.getInt32((this.pos += 4) - 4, !0);
  }
  fixed64() {
    return Bt.uDec(this.sfixed32(), this.sfixed32());
  }
  sfixed64() {
    return Bt.dec(this.sfixed32(), this.sfixed32());
  }
  float() {
    return this.view.getFloat32((this.pos += 4) - 4, !0);
  }
  double() {
    return this.view.getFloat64((this.pos += 8) - 8, !0);
  }
  bytes() {
    let e = this.uint32(),
      t = this.pos;
    return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
  }
  string(e) {
    const t = this.bytes(),
      r = t.length;
    if (r <= Bj) {
      const o = new Array(r);
      for (let n = 0; n < r; n++) {
        const i = t[n];
        if (i > 127) return this.decodeUtf8(t, e);
        o[n] = i;
      }
      return String.fromCharCode.apply(String, o);
    }
    return this.decodeUtf8(t, e);
  }
};
function Ah(e) {
  if (typeof e == "string") e = Number(e);else if (typeof e != "number") throw new Error("invalid int32: " + typeof e);
  if (!Number.isInteger(e) || e > Dj || e < Lj) throw new Error("invalid int32: " + e);
}
a(Ah, "assertInt32");
function UC(e) {
  if (typeof e == "string") e = Number(e);else if (typeof e != "number") throw new Error("invalid uint32: " + typeof e);
  if (!Number.isInteger(e) || e > Oj || e < 0) throw new Error("invalid uint32: " + e);
}
a(UC, "assertUInt32");
function Uj(e) {
  if (typeof e == "string") {
    const t = e;
    if (e = Number(e), Number.isNaN(e) && t !== "NaN") throw new Error("invalid float32: " + t);
  } else if (typeof e != "number") throw new Error("invalid float32: " + typeof e);
  if (Number.isFinite(e) && (e > Mj || e < _j)) throw new Error("invalid float32: " + e);
}
a(Uj, "assertFloat32");
function jC(e, t) {
  const r = e.fieldKind == "list" ? Eh(t, e) : e.fieldKind == "map" ? kh(t, e) : Ph(e, t);
  if (r === !0) return;
  let o;
  switch (e.fieldKind) {
    case "list":
      o = `expected ${GC(e)}, got ${vr(t)}`;
      break;
    case "map":
      o = `expected ${KC(e)}, got ${vr(t)}`;
      break;
    default:
      o = Zo(e, t, r);
  }
  return new Ut(e, o);
}
a(jC, "checkField");
function HC(e, t, r) {
  const o = Ph(e, r);
  if (o !== !0) return new Ut(e, `list item #${t + 1}: ${Zo(e, r, o)}`);
}
a(HC, "checkListItem");
function jj(e, t, r) {
  const o = Oa(e.mapKey)(t);
  if (o !== !0) return new Ut(e, `invalid map key: ${Zo({
    scalar: e.mapKey
  }, t, o)}`);
  const n = Ph(e, r);
  if (n !== !0) return new Ut(e, `map entry ${vr(t)}: ${Zo(e, r, n)}`);
}
a(jj, "checkMapEntry");
function Ph(e, t) {
  return e.scalar !== void 0 ? Oa(e.scalar)(t) : e.enum !== void 0 ? e.enum.open ? Oa(D.INT32)(t) : e.enum.values.some(r => r.number === t) : Ih(t, e.message);
}
a(Ph, "checkSingular");
function Oa(e) {
  switch (e) {
    case D.DOUBLE:
      return t => typeof t == "number";
    case D.FLOAT:
      return t => typeof t != "number" ? !1 : Number.isNaN(t) || !Number.isFinite(t) ? !0 : t > Mj || t < _j ? `${t.toFixed()} out of range` : !0;
    case D.INT32:
    case D.SFIXED32:
    case D.SINT32:
      return t => typeof t != "number" || !Number.isInteger(t) ? !1 : t > Dj || t < Lj ? `${t.toFixed()} out of range` : !0;
    case D.FIXED32:
    case D.UINT32:
      return t => typeof t != "number" || !Number.isInteger(t) ? !1 : t > Oj || t < 0 ? `${t.toFixed()} out of range` : !0;
    case D.BOOL:
      return t => typeof t == "boolean";
    case D.STRING:
      return t => typeof t != "string" ? !1 : Th().checkUtf8(t) || "invalid UTF8";
    case D.BYTES:
      return t => t instanceof Uint8Array;
    case D.INT64:
    case D.SFIXED64:
    case D.SINT64:
      return t => {
        if (typeof t == "bigint" || typeof t == "number" || typeof t == "string" && t.length > 0) try {
          return Bt.parse(t), !0;
        } catch {
          return `${t} out of range`;
        }
        return !1;
      };
    case D.FIXED64:
    case D.UINT64:
      return t => {
        if (typeof t == "bigint" || typeof t == "number" || typeof t == "string" && t.length > 0) try {
          return Bt.uParse(t), !0;
        } catch {
          return `${t} out of range`;
        }
        return !1;
      };
  }
}
a(Oa, "checkScalarValue");
function Zo(e, t, r) {
  return r = typeof r == "string" ? `: ${r}` : `, got ${vr(t)}`, e.scalar !== void 0 ? `expected ${Hj(e.scalar)}` + r : e.enum !== void 0 ? `expected ${e.enum.toString()}` + r : `expected ${zC(e.message)}` + r;
}
a(Zo, "reasonSingular");
function vr(e) {
  switch (typeof e) {
    case "object":
      return e === null ? "null" : e instanceof Uint8Array ? `Uint8Array(${e.length})` : Array.isArray(e) ? `Array(${e.length})` : Eh(e) ? GC(e.field()) : kh(e) ? KC(e.field()) : Ih(e) ? zC(e.desc) : yh(e) ? `message ${e.$typeName}` : "object";
    case "string":
      return e.length > 30 ? "string" : `"${e.split('"').join('\\"')}"`;
    case "boolean":
      return String(e);
    case "number":
      return String(e);
    case "bigint":
      return String(e) + "n";
    default:
      return typeof e;
  }
}
a(vr, "formatVal");
function zC(e) {
  return `ReflectMessage (${e.typeName})`;
}
a(zC, "formatReflectMessage");
function GC(e) {
  switch (e.listKind) {
    case "message":
      return `ReflectList (${e.message.toString()})`;
    case "enum":
      return `ReflectList (${e.enum.toString()})`;
    case "scalar":
      return `ReflectList (${D[e.scalar]})`;
  }
}
a(GC, "formatReflectList");
function KC(e) {
  switch (e.mapKind) {
    case "message":
      return `ReflectMap (${D[e.mapKey]}, ${e.message.toString()})`;
    case "enum":
      return `ReflectMap (${D[e.mapKey]}, ${e.enum.toString()})`;
    case "scalar":
      return `ReflectMap (${D[e.mapKey]}, ${D[e.scalar]})`;
  }
}
a(KC, "formatReflectMap");