var ZFp,
  JFp,
  e4p,
  t4p,
  n4p,
  i4p,
  r4p,
  s4p,
  x5a,
  o4p,
  a4p,
  l4p,
  c4p,
  u4p,
  d4p,
  h4p,
  A5a,
  p4p,
  R5a,
  m4p,
  f4p,
  g4p,
  v4p,
  _4p,
  b4p,
  y4p,
  eSi = L({
    "regexes.js"() {
      E(), ly(), ZFp = /^[cC][^\s-]{8,}$/, JFp = /^[0-9a-z]+$/, e4p = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, t4p = /^[0-9a-vA-V]{20}$/, n4p = /^[A-Za-z0-9]{27}$/, i4p = /^[a-zA-Z0-9_-]{21}$/, r4p = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, s4p = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, x5a = t => t ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${t}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, o4p = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, a4p = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", l4p = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, c4p = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, u4p = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, d4p = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, h4p = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, A5a = /^[A-Za-z0-9_-]*$/, p4p = /^\+[1-9]\d{6,14}$/, R5a = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", m4p = new RegExp(`^${R5a}$`), f4p = t => {
        const e = t ? `[\\s\\S]{${t?.minimum ?? 0},${t?.maximum ?? ""}}` : "[\\s\\S]*";
        return new RegExp(`^${e}$`);
      }, g4p = /^-?\d+$/, v4p = /^-?\d+(?:\.\d+)?$/, _4p = /^(?:true|false)$/i, b4p = /^[^A-Z]*$/, y4p = /^[^a-z]*$/;
    }
  }),
  epe,
  P5a,
  M5a,
  D5a,
  S4p,
  k4p,
  w4p,
  C4p,
  T4p,
  tSi,
  E4p,
  I4p,
  x4p,
  A4p,
  R4p,
  P4p,
  M4p,
  nVr = L({
    "checks.js"() {
      E(), Fwt(), eSi(), ly(), epe = Ad("$ZodCheck", (t, e) => {
        var n;
        t._zod ?? (t._zod = {}), t._zod.def = e, (n = t._zod).onattach ?? (n.onattach = []);
      }), P5a = {
        number: "number",
        bigint: "bigint",
        object: "date"
      }, M5a = Ad("$ZodCheckLessThan", (t, e) => {
        epe.init(t, e);
        const n = P5a[typeof e.value];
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
      }), D5a = Ad("$ZodCheckGreaterThan", (t, e) => {
        epe.init(t, e);
        const n = P5a[typeof e.value];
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
      }), S4p = Ad("$ZodCheckMultipleOf", (t, e) => {
        epe.init(t, e), t._zod.onattach.push(n => {
          var i;
          (i = n._zod.bag).multipleOf ?? (i.multipleOf = e.value);
        }), t._zod.check = n => {
          if (typeof n.value != typeof e.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
          (typeof n.value == "bigint" ? n.value % e.value === BigInt(0) : rQS(n.value, e.value) === 0) || n.issues.push({
            origin: typeof n.value,
            code: "not_multiple_of",
            divisor: e.value,
            input: n.value,
            inst: t,
            continue: !e.abort
          });
        };
      }), k4p = Ad("$ZodCheckNumberFormat", (t, e) => {
        epe.init(t, e), e.format = e.format || "float64";
        const n = e.format?.includes("int"),
          i = n ? "int" : "number",
          [r, s] = jFp[e.format];
        t._zod.onattach.push(o => {
          const a = o._zod.bag;
          a.format = e.format, a.minimum = r, a.maximum = s, n && (a.pattern = g4p);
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
      }), w4p = Ad("$ZodCheckMaxLength", (t, e) => {
        var n;
        epe.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !_5a(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          e.maximum < r && (i._zod.bag.maximum = e.maximum);
        }), t._zod.check = i => {
          const r = i.value;
          if (r.length <= e.maximum) return;
          const o = y5a(r);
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
      }), C4p = Ad("$ZodCheckMinLength", (t, e) => {
        var n;
        epe.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !_5a(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          e.minimum > r && (i._zod.bag.minimum = e.minimum);
        }), t._zod.check = i => {
          const r = i.value;
          if (r.length >= e.minimum) return;
          const o = y5a(r);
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
      }), T4p = Ad("$ZodCheckLengthEquals", (t, e) => {
        var n;
        epe.init(t, e), (n = t._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !_5a(r) && r.length !== void 0;
        }), t._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.minimum = e.length, r.maximum = e.length, r.length = e.length;
        }), t._zod.check = i => {
          const r = i.value,
            s = r.length;
          if (s === e.length) return;
          const o = y5a(r),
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
      }), tSi = Ad("$ZodCheckStringFormat", (t, e) => {
        var n, i;
        epe.init(t, e), t._zod.onattach.push(r => {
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
      }), E4p = Ad("$ZodCheckRegex", (t, e) => {
        tSi.init(t, e), t._zod.check = n => {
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
      }), I4p = Ad("$ZodCheckLowerCase", (t, e) => {
        e.pattern ?? (e.pattern = b4p), tSi.init(t, e);
      }), x4p = Ad("$ZodCheckUpperCase", (t, e) => {
        e.pattern ?? (e.pattern = y4p), tSi.init(t, e);
      }), A4p = Ad("$ZodCheckIncludes", (t, e) => {
        epe.init(t, e);
        const n = Zzr(e.includes),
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
      }), R4p = Ad("$ZodCheckStartsWith", (t, e) => {
        epe.init(t, e);
        const n = new RegExp(`^${Zzr(e.prefix)}.*`);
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
      }), P4p = Ad("$ZodCheckEndsWith", (t, e) => {
        epe.init(t, e);
        const n = new RegExp(`.*${Zzr(e.suffix)}$`);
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
      }), M4p = Ad("$ZodCheckOverwrite", (t, e) => {
        epe.init(t, e), t._zod.check = n => {
          n.value = e.tx(n.value);
        };
      });
    }
  }),
  D4p,
  N4p = L({
    "doc.js"() {
      E(), D4p = class {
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
  L4p,
  O4p = L({
    "versions.js"() {
      E(), L4p = {
        major: 4,
        minor: 3,
        patch: 6
      };
    }
  });
function F4p(t) {
  if (t === "") return !0;
  if (t.length % 4 !== 0) return !1;
  try {
    return atob(t), !0;
  } catch {
    return !1;
  }
}
function bQS(t) {
  if (!A5a.test(t)) return !1;
  const e = t.replace(/[-_]/g, i => i === "-" ? "+" : "/"),
    n = e.padEnd(Math.ceil(e.length / 4) * 4, "=");
  return F4p(n);
}
function yQS(t, e = null) {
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
function B4p(t, e, n) {
  t.issues.length && e.issues.push(...FFp(n, t.issues)), e.value[n] = t.value;
}
function iVr(t, e, n, i, r) {
  if (t.issues.length) {
    if (r && !(n in i)) return;
    e.issues.push(...FFp(n, t.issues));
  }
  t.value === void 0 ? n in i && (e.value[n] = void 0) : e.value[n] = t.value;
}
function U4p(t) {
  const e = Object.keys(t.shape);
  for (const i of e) if (!t.shape?.[i]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${i}": expected a Zod schema`);
  const n = oQS(t.shape);
  return {
    ...t,
    keys: e,
    keySet: new Set(e),
    numKeys: e.length,
    optionalKeys: new Set(n)
  };
}
function j4p(t, e, n, i, r, s) {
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
    h instanceof Promise ? t.push(h.then(p => iVr(p, n, d, e, u))) : iVr(h, n, d, e, u);
  }
  return o.length && n.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: e,
    inst: s
  }), t.length ? Promise.all(t).then(() => n) : n;
}
function $4p(t, e, n, i) {
  for (const s of t) if (s.issues.length === 0) return e.value = s.value, e;
  const r = t.filter(s => !cTn(s));
  return r.length === 1 ? (e.value = r[0].value, r[0]) : (e.issues.push({
    code: "invalid_union",
    input: e.value,
    inst: n,
    errors: t.map(s => s.issues.map(o => wGt(o, i, yGt())))
  }), e);
}
function N5a(t, e) {
  if (t === e) return {
    valid: !0,
    data: t
  };
  if (t instanceof Date && e instanceof Date && +t == +e) return {
    valid: !0,
    data: t
  };
  if (X1i(t) && X1i(e)) {
    const n = Object.keys(e),
      i = Object.keys(t).filter(s => n.indexOf(s) !== -1),
      r = {
        ...t,
        ...e
      };
    for (const s of i) {
      const o = N5a(t[s], e[s]);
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
        o = N5a(r, s);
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
function H4p(t, e, n) {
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
  }), cTn(t)) return t;
  const o = N5a(e.value, n.value);
  if (!o.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`);
  return t.value = o.data, t;
}
function W4p(t, e) {
  return t.issues.length && e === void 0 ? {
    issues: [],
    value: void 0
  } : t;
}
function G4p(t, e) {
  return t.value === void 0 && (t.value = e.defaultValue), t;
}
function q4p(t, e) {
  return !t.issues.length && t.value === void 0 && t.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: t.value,
    inst: e
  }), t;
}
function rVr(t, e, n) {
  return t.issues.length ? (t.aborted = !0, t) : e._zod.run({
    value: t.value,
    issues: t.issues
  }, n);
}
function z4p(t) {
  return t.value = Object.freeze(t.value), t;
}
function V4p(t, e, n, i) {
  if (!t) {
    const r = {
      code: "custom",
      input: n,
      inst: i,
      path: [...(i._zod.def.path ?? [])],
      continue: !i._zod.def.abort
    };
    i._zod.def.params && (r.params = i._zod.def.params), e.issues.push(Q1i(r));
  }
}