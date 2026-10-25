var M2,
  JVs,
  p7i,
  m7i,
  eqs,
  tqs,
  nqs,
  iqs,
  rqs,
  sqs,
  oqs,
  aqs,
  cqs,
  qHt,
  lqs,
  uqs,
  dqs,
  hqs,
  pqs,
  mqs,
  gqs,
  fqs,
  vqs,
  _qs = W({
    "checks.js"() {
      I(), uPn(), QVs(), Pv(), M2 = ko("$ZodCheck", (e, t) => {
        var n;
        e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []);
      }), JVs = {
        number: "number",
        bigint: "bigint",
        object: "date"
      }, p7i = ko("$ZodCheckLessThan", (e, t) => {
        M2.init(e, t);
        const n = JVs[typeof t.value];
        e._zod.onattach.push(i => {
          const r = i._zod.bag,
            s = (t.inclusive ? r.maximum : r.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
          t.value < s && (t.inclusive ? r.maximum = t.value : r.exclusiveMaximum = t.value);
        }), e._zod.check = i => {
          (t.inclusive ? i.value <= t.value : i.value < t.value) || i.issues.push({
            origin: n,
            code: "too_big",
            maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
            input: i.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }), m7i = ko("$ZodCheckGreaterThan", (e, t) => {
        M2.init(e, t);
        const n = JVs[typeof t.value];
        e._zod.onattach.push(i => {
          const r = i._zod.bag,
            s = (t.inclusive ? r.minimum : r.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          t.value > s && (t.inclusive ? r.minimum = t.value : r.exclusiveMinimum = t.value);
        }), e._zod.check = i => {
          (t.inclusive ? i.value >= t.value : i.value > t.value) || i.issues.push({
            origin: n,
            code: "too_small",
            minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
            input: i.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }), eqs = ko("$ZodCheckMultipleOf", (e, t) => {
        M2.init(e, t), e._zod.onattach.push(n => {
          var i;
          (i = n._zod.bag).multipleOf ?? (i.multipleOf = t.value);
        }), e._zod.check = n => {
          if (typeof n.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
          (typeof n.value == "bigint" ? n.value % t.value === BigInt(0) : NNu(n.value, t.value) === 0) || n.issues.push({
            origin: typeof n.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), tqs = ko("$ZodCheckNumberFormat", (e, t) => {
        M2.init(e, t), t.format = t.format || "float64";
        const n = t.format?.includes("int"),
          i = n ? "int" : "number",
          [r, s] = yVs[t.format];
        e._zod.onattach.push(o => {
          const a = o._zod.bag;
          a.format = t.format, a.minimum = r, a.maximum = s, n && (a.pattern = qVs);
        }), e._zod.check = o => {
          const a = o.value;
          if (n) {
            if (!Number.isInteger(a)) {
              o.issues.push({
                expected: i,
                format: t.format,
                code: "invalid_type",
                continue: !1,
                input: a,
                inst: e
              });
              return;
            }
            if (!Number.isSafeInteger(a)) {
              a > 0 ? o.issues.push({
                input: a,
                code: "too_big",
                maximum: Number.MAX_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: i,
                inclusive: !0,
                continue: !t.abort
              }) : o.issues.push({
                input: a,
                code: "too_small",
                minimum: Number.MIN_SAFE_INTEGER,
                note: "Integers must be within the safe integer range.",
                inst: e,
                origin: i,
                inclusive: !0,
                continue: !t.abort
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
            inst: e,
            continue: !t.abort
          }), a > s && o.issues.push({
            origin: "number",
            input: a,
            code: "too_big",
            maximum: s,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          });
        };
      }), nqs = ko("$ZodCheckBigIntFormat", (e, t) => {
        M2.init(e, t);
        const [n, i] = SVs[t.format];
        e._zod.onattach.push(r => {
          const s = r._zod.bag;
          s.format = t.format, s.minimum = n, s.maximum = i;
        }), e._zod.check = r => {
          const s = r.value;
          s < n && r.issues.push({
            origin: "bigint",
            input: s,
            code: "too_small",
            minimum: n,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          }), s > i && r.issues.push({
            origin: "bigint",
            input: s,
            code: "too_big",
            maximum: i,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          });
        };
      }), iqs = ko("$ZodCheckMaxSize", (e, t) => {
        var n;
        M2.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !Lkt(r) && r.size !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          t.maximum < r && (i._zod.bag.maximum = t.maximum);
        }), e._zod.check = i => {
          const r = i.value;
          r.size <= t.maximum || i.issues.push({
            origin: Z8i(r),
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
          });
        };
      }), rqs = ko("$ZodCheckMinSize", (e, t) => {
        var n;
        M2.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !Lkt(r) && r.size !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          t.minimum > r && (i._zod.bag.minimum = t.minimum);
        }), e._zod.check = i => {
          const r = i.value;
          r.size >= t.minimum || i.issues.push({
            origin: Z8i(r),
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
          });
        };
      }), sqs = ko("$ZodCheckSizeEquals", (e, t) => {
        var n;
        M2.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !Lkt(r) && r.size !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.minimum = t.size, r.maximum = t.size, r.size = t.size;
        }), e._zod.check = i => {
          const r = i.value,
            s = r.size;
          if (s === t.size) return;
          const o = s > t.size;
          i.issues.push({
            origin: Z8i(r),
            ...(o ? {
              code: "too_big",
              maximum: t.size
            } : {
              code: "too_small",
              minimum: t.size
            }),
            inclusive: !0,
            exact: !0,
            input: i.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), oqs = ko("$ZodCheckMaxLength", (e, t) => {
        var n;
        M2.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !Lkt(r) && r.length !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          t.maximum < r && (i._zod.bag.maximum = t.maximum);
        }), e._zod.check = i => {
          const r = i.value;
          if (r.length <= t.maximum) return;
          const o = Q8i(r);
          i.issues.push({
            origin: o,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
          });
        };
      }), aqs = ko("$ZodCheckMinLength", (e, t) => {
        var n;
        M2.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !Lkt(r) && r.length !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          t.minimum > r && (i._zod.bag.minimum = t.minimum);
        }), e._zod.check = i => {
          const r = i.value;
          if (r.length >= t.minimum) return;
          const o = Q8i(r);
          i.issues.push({
            origin: o,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort
          });
        };
      }), cqs = ko("$ZodCheckLengthEquals", (e, t) => {
        var n;
        M2.init(e, t), (n = e._zod.def).when ?? (n.when = i => {
          const r = i.value;
          return !Lkt(r) && r.length !== void 0;
        }), e._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.minimum = t.length, r.maximum = t.length, r.length = t.length;
        }), e._zod.check = i => {
          const r = i.value,
            s = r.length;
          if (s === t.length) return;
          const o = Q8i(r),
            a = s > t.length;
          i.issues.push({
            origin: o,
            ...(a ? {
              code: "too_big",
              maximum: t.length
            } : {
              code: "too_small",
              minimum: t.length
            }),
            inclusive: !0,
            exact: !0,
            input: i.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), qHt = ko("$ZodCheckStringFormat", (e, t) => {
        var n, i;
        M2.init(e, t), e._zod.onattach.push(r => {
          const s = r._zod.bag;
          s.format = t.format, t.pattern && (s.patterns ?? (s.patterns = new Set()), s.patterns.add(t.pattern));
        }), t.pattern ? (n = e._zod).check ?? (n.check = r => {
          t.pattern.lastIndex = 0, !t.pattern.test(r.value) && r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: t.format,
            input: r.value,
            ...(t.pattern ? {
              pattern: t.pattern.toString()
            } : {}),
            inst: e,
            continue: !t.abort
          });
        }) : (i = e._zod).check ?? (i.check = () => {});
      }), lqs = ko("$ZodCheckRegex", (e, t) => {
        qHt.init(e, t), e._zod.check = n => {
          t.pattern.lastIndex = 0, !t.pattern.test(n.value) && n.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: n.value,
            pattern: t.pattern.toString(),
            inst: e,
            continue: !t.abort
          });
        };
      }), uqs = ko("$ZodCheckLowerCase", (e, t) => {
        t.pattern ?? (t.pattern = XVs), qHt.init(e, t);
      }), dqs = ko("$ZodCheckUpperCase", (e, t) => {
        t.pattern ?? (t.pattern = ZVs), qHt.init(e, t);
      }), hqs = ko("$ZodCheckIncludes", (e, t) => {
        M2.init(e, t);
        const n = e8e(t.includes),
          i = new RegExp(typeof t.position == "number" ? `^.{${t.position}}${n}` : n);
        t.pattern = i, e._zod.onattach.push(r => {
          const s = r._zod.bag;
          s.patterns ?? (s.patterns = new Set()), s.patterns.add(i);
        }), e._zod.check = r => {
          r.value.includes(t.includes, t.position) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), pqs = ko("$ZodCheckStartsWith", (e, t) => {
        M2.init(e, t);
        const n = new RegExp(`^${e8e(t.prefix)}.*`);
        t.pattern ?? (t.pattern = n), e._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(n);
        }), e._zod.check = i => {
          i.value.startsWith(t.prefix) || i.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: i.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), mqs = ko("$ZodCheckEndsWith", (e, t) => {
        M2.init(e, t);
        const n = new RegExp(`.*${e8e(t.suffix)}$`);
        t.pattern ?? (t.pattern = n), e._zod.onattach.push(i => {
          const r = i._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(n);
        }), e._zod.check = i => {
          i.value.endsWith(t.suffix) || i.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: i.value,
            inst: e,
            continue: !t.abort
          });
        };
      }), gqs = ko("$ZodCheckProperty", (e, t) => {
        M2.init(e, t), e._zod.check = n => {
          const i = t.schema._zod.run({
            value: n.value[t.property],
            issues: []
          }, {});
          if (i instanceof Promise) return i.then(r => P2u(r, n, t.property));
          P2u(i, n, t.property);
        };
      }), fqs = ko("$ZodCheckMimeType", (e, t) => {
        M2.init(e, t);
        const n = new Set(t.mime);
        e._zod.onattach.push(i => {
          i._zod.bag.mime = t.mime;
        }), e._zod.check = i => {
          n.has(i.value.type) || i.issues.push({
            code: "invalid_value",
            values: t.mime,
            input: i.value.type,
            inst: e,
            continue: !t.abort
          });
        };
      }), vqs = ko("$ZodCheckOverwrite", (e, t) => {
        M2.init(e, t), e._zod.check = n => {
          n.value = t.tx(n.value);
        };
      });
    }
  }),
  bqs,
  L2u = W({
    "doc.js"() {
      I(), bqs = class {
        constructor(e = []) {
          this.content = [], this.indent = 0, this && (this.args = e);
        }
        indented(e) {
          this.indent += 1, e(this), this.indent -= 1;
        }
        write(e) {
          if (typeof e == "function") {
            e(this, {
              execution: "sync"
            }), e(this, {
              execution: "async"
            });
            return;
          }
          const n = e.split(`
`).filter(s => s),
            i = Math.min(...n.map(s => s.length - s.trimStart().length)),
            r = n.map(s => s.slice(i)).map(s => " ".repeat(this.indent * 2) + s);
          for (const s of r) this.content.push(s);
        }
        compile() {
          const e = Function,
            t = this?.args,
            i = [...(this?.content ?? [""]).map(r => `  ${r}`)];
          return new e(...t, i.join(`
`));
        }
      };
    }
  }),
  yqs,
  N2u = W({
    "versions.js"() {
      I(), yqs = {
        major: 4,
        minor: 3,
        patch: 6
      };
    }
  });
function Sqs(e) {
  if (e === "") return !0;
  if (e.length % 4 !== 0) return !1;
  try {
    return atob(e), !0;
  } catch {
    return !1;
  }
}
function O2u(e) {
  if (!d7i.test(e)) return !1;
  const t = e.replace(/[-_]/g, i => i === "-" ? "+" : "/"),
    n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Sqs(n);
}
function F2u(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3) return !1;
    const [i] = n;
    if (!i) return !1;
    const r = JSON.parse(atob(i));
    return !("typ" in r && r?.typ !== "JWT" || !r.alg || t && (!("alg" in r) || r.alg !== t));
  } catch {
    return !1;
  }
}
function B2u(e, t, n) {
  e.issues.length && t.issues.push(...q1e(n, e.issues)), t.value[n] = e.value;
}
function g7i(e, t, n, i, r) {
  if (e.issues.length) {
    if (r && !(n in i)) return;
    t.issues.push(...q1e(n, e.issues));
  }
  e.value === void 0 ? n in i && (t.value[n] = void 0) : t.value[n] = e.value;
}
function U2u(e) {
  const t = Object.keys(e.shape);
  for (const i of t) if (!e.shape?.[i]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${i}": expected a Zod schema`);
  const n = BNu(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n)
  };
}
function $2u(e, t, n, i, r, s) {
  const o = [],
    a = r.keySet,
    c = r.catchall._zod,
    l = c.def.type,
    u = c.optout === "optional";
  for (const h in t) {
    if (a.has(h)) continue;
    if (l === "never") {
      o.push(h);
      continue;
    }
    const p = c.run({
      value: t[h],
      issues: []
    }, i);
    p instanceof Promise ? e.push(p.then(g => g7i(g, n, h, t, u))) : g7i(p, n, h, t, u);
  }
  return o.length && n.issues.push({
    code: "unrecognized_keys",
    keys: o,
    input: t,
    inst: s
  }), e.length ? Promise.all(e).then(() => n) : n;
}
function H2u(e, t, n, i) {
  for (const s of e) if (s.issues.length === 0) return t.value = s.value, t;
  const r = e.filter(s => !Okt(s));
  return r.length === 1 ? (t.value = r[0].value, r[0]) : (t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map(s => s.issues.map(o => nbe(o, i, eZ())))
  }), t);
}
function W2u(e, t, n, i) {
  const r = e.filter(s => s.issues.length === 0);
  return r.length === 1 ? (t.value = r[0].value, t) : (r.length === 0 ? t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: e.map(s => s.issues.map(o => nbe(o, i, eZ())))
  }) : t.issues.push({
    code: "invalid_union",
    input: t.value,
    inst: n,
    errors: [],
    inclusive: !1
  }), t);
}
function kqs(e, t) {
  if (e === t) return {
    valid: !0,
    data: e
  };
  if (e instanceof Date && t instanceof Date && +e == +t) return {
    valid: !0,
    data: e
  };
  if (Nkt(e) && Nkt(t)) {
    const n = Object.keys(t),
      i = Object.keys(e).filter(s => n.indexOf(s) !== -1),
      r = {
        ...e,
        ...t
      };
    for (const s of i) {
      const o = kqs(e[s], t[s]);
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
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return {
      valid: !1,
      mergeErrorPath: []
    };
    const n = [];
    for (let i = 0; i < e.length; i++) {
      const r = e[i],
        s = t[i],
        o = kqs(r, s);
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
function G2u(e, t, n) {
  const i = new Map();
  let r;
  for (const a of t.issues) if (a.code === "unrecognized_keys") {
    r ?? (r = a);
    for (const c of a.keys) i.has(c) || i.set(c, {}), i.get(c).l = !0;
  } else e.issues.push(a);
  for (const a of n.issues) if (a.code === "unrecognized_keys") for (const c of a.keys) i.has(c) || i.set(c, {}), i.get(c).r = !0;else e.issues.push(a);
  const s = [...i].filter(([, a]) => a.l && a.r).map(([a]) => a);
  if (s.length && r && e.issues.push({
    ...r,
    keys: s
  }), Okt(e)) return e;
  const o = kqs(t.value, n.value);
  if (!o.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`);
  return e.value = o.data, e;
}
function f7i(e, t, n) {
  e.issues.length && t.issues.push(...q1e(n, e.issues)), t.value[n] = e.value;
}
function j2u(e, t, n, i, r, s, o) {
  e.issues.length && (pPn.has(typeof i) ? n.issues.push(...q1e(i, e.issues)) : n.issues.push({
    code: "invalid_key",
    origin: "map",
    input: r,
    inst: s,
    issues: e.issues.map(a => nbe(a, o, eZ()))
  })), t.issues.length && (pPn.has(typeof i) ? n.issues.push(...q1e(i, t.issues)) : n.issues.push({
    origin: "map",
    code: "invalid_element",
    input: r,
    inst: s,
    key: i,
    issues: t.issues.map(a => nbe(a, o, eZ()))
  })), n.value.set(e.value, t.value);
}
function V2u(e, t) {
  e.issues.length && t.issues.push(...e.issues), t.value.add(e.value);
}
function q2u(e, t) {
  return e.issues.length && t === void 0 ? {
    issues: [],
    value: void 0
  } : e;
}
function z2u(e, t) {
  return e.value === void 0 && (e.value = t.defaultValue), e;
}
function K2u(e, t) {
  return !e.issues.length && e.value === void 0 && e.issues.push({
    code: "invalid_type",
    expected: "nonoptional",
    input: e.value,
    inst: t
  }), e;
}
function v7i(e, t, n) {
  return e.issues.length ? (e.aborted = !0, e) : t._zod.run({
    value: e.value,
    issues: e.issues
  }, n);
}
function _7i(e, t, n) {
  if (e.issues.length) return e.aborted = !0, e;
  if ((n.direction || "forward") === "forward") {
    const r = t.transform(e.value, e);
    return r instanceof Promise ? r.then(s => b7i(e, s, t.out, n)) : b7i(e, r, t.out, n);
  } else {
    const r = t.reverseTransform(e.value, e);
    return r instanceof Promise ? r.then(s => b7i(e, s, t.in, n)) : b7i(e, r, t.in, n);
  }
}
function b7i(e, t, n, i) {
  return e.issues.length ? (e.aborted = !0, e) : n._zod.run({
    value: t,
    issues: e.issues
  }, i);
}
function Y2u(e) {
  return e.value = Object.freeze(e.value), e;
}
function X2u(e, t, n, i) {
  if (!e) {
    const r = {
      code: "custom",
      input: n,
      inst: i,
      path: [...(i._zod.def.path ?? [])],
      continue: !i._zod.def.abort
    };
    i._zod.def.params && (r.params = i._zod.def.params), t.issues.push(J8i(r));
  }
}