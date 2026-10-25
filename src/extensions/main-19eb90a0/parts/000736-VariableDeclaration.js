const Zc = /^[0-9a-fA-F]{32}$/,
      Qc = Vc(22, "=="),
      Xc = Yc(22),
      el = /^[0-9a-fA-F]{40}$/,
      tl = Vc(27, "="),
      rl = Yc(27),
      nl = /^[0-9a-fA-F]{64}$/,
      sl = Vc(43, "="),
      ol = Yc(43),
      il = /^[0-9a-fA-F]{96}$/,
      al = Vc(64, ""),
      cl = Yc(64),
      ll = /^[0-9a-fA-F]{128}$/,
      ul = Vc(86, "=="),
      dl = Yc(86),
      pl = ra("$ZodCheck", (e, t) => {
        var r;
        e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
      }),
      ml = {
        number: "number",
        bigint: "bigint",
        object: "date"
      },
      hl = ra("$ZodCheckLessThan", (e, t) => {
        pl.init(e, t);
        const r = ml[typeof t.value];
        e._zod.onattach.push(e => {
          const r = e._zod.bag,
            n = (t.inclusive ? r.maximum : r.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
          t.value < n && (t.inclusive ? r.maximum = t.value : r.exclusiveMaximum = t.value);
        }), e._zod.check = n => {
          (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
            origin: r,
            code: "too_big",
            maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      fl = ra("$ZodCheckGreaterThan", (e, t) => {
        pl.init(e, t);
        const r = ml[typeof t.value];
        e._zod.onattach.push(e => {
          const r = e._zod.bag,
            n = (t.inclusive ? r.minimum : r.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          t.value > n && (t.inclusive ? r.minimum = t.value : r.exclusiveMinimum = t.value);
        }), e._zod.check = n => {
          (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
            origin: r,
            code: "too_small",
            minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      gl = ra("$ZodCheckMultipleOf", (e, t) => {
        pl.init(e, t), e._zod.onattach.push(e => {
          var r;
          (r = e._zod.bag).multipleOf ?? (r.multipleOf = t.value);
        }), e._zod.check = r => {
          if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
          ("bigint" == typeof r.value ? r.value % t.value === BigInt(0) : 0 === function (e, t) {
            const r = (e.toString().split(".")[1] || "").length,
              n = t.toString();
            let s = (n.split(".")[1] || "").length;
            if (0 === s && /\d?e-\d?/.test(n)) {
              const e = n.match(/\d?e-(\d?)/);
              e?.[1] && (s = Number.parseInt(e[1]));
            }
            const o = r > s ? r : s;
            return Number.parseInt(e.toFixed(o).replace(".", "")) % Number.parseInt(t.toFixed(o).replace(".", "")) / 10 ** o;
          }(r.value, t.value)) || r.issues.push({
            origin: typeof r.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      yl = ra("$ZodCheckNumberFormat", (e, t) => {
        pl.init(e, t), t.format = t.format || "float64";
        const r = t.format?.includes("int"),
          n = r ? "int" : "number",
          [s, o] = Pa[t.format];
        e._zod.onattach.push(e => {
          const n = e._zod.bag;
          n.format = t.format, n.minimum = s, n.maximum = o, r && (n.pattern = $c);
        }), e._zod.check = i => {
          const a = i.value;
          if (r) {
            if (!Number.isInteger(a)) return void i.issues.push({
              expected: n,
              format: t.format,
              code: "invalid_type",
              continue: !1,
              input: a,
              inst: e
            });
            if (!Number.isSafeInteger(a)) return void (a > 0 ? i.issues.push({
              input: a,
              code: "too_big",
              maximum: Number.MAX_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: e,
              origin: n,
              inclusive: !0,
              continue: !t.abort
            }) : i.issues.push({
              input: a,
              code: "too_small",
              minimum: Number.MIN_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: e,
              origin: n,
              inclusive: !0,
              continue: !t.abort
            }));
          }
          a < s && i.issues.push({
            origin: "number",
            input: a,
            code: "too_small",
            minimum: s,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          }), a > o && i.issues.push({
            origin: "number",
            input: a,
            code: "too_big",
            maximum: o,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      wl = ra("$ZodCheckBigIntFormat", (e, t) => {
        pl.init(e, t);
        const [r, n] = Aa[t.format];
        e._zod.onattach.push(e => {
          const s = e._zod.bag;
          s.format = t.format, s.minimum = r, s.maximum = n;
        }), e._zod.check = s => {
          const o = s.value;
          o < r && s.issues.push({
            origin: "bigint",
            input: o,
            code: "too_small",
            minimum: r,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          }), o > n && s.issues.push({
            origin: "bigint",
            input: o,
            code: "too_big",
            maximum: n,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      vl = ra("$ZodCheckMaxSize", (e, t) => {
        var r;
        pl.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !da(t) && void 0 !== t.size;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          t.maximum < r && (e._zod.bag.maximum = t.maximum);
        }), e._zod.check = r => {
          const n = r.value;
          n.size <= t.maximum || r.issues.push({
            origin: qa(n),
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      _l = ra("$ZodCheckMinSize", (e, t) => {
        var r;
        pl.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !da(t) && void 0 !== t.size;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          t.minimum > r && (e._zod.bag.minimum = t.minimum);
        }), e._zod.check = r => {
          const n = r.value;
          n.size >= t.minimum || r.issues.push({
            origin: qa(n),
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      bl = ra("$ZodCheckSizeEquals", (e, t) => {
        var r;
        pl.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !da(t) && void 0 !== t.size;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag;
          r.minimum = t.size, r.maximum = t.size, r.size = t.size;
        }), e._zod.check = r => {
          const n = r.value,
            s = n.size;
          if (s === t.size) return;
          const o = s > t.size;
          r.issues.push({
            origin: qa(n),
            ...(o ? {
              code: "too_big",
              maximum: t.size
            } : {
              code: "too_small",
              minimum: t.size
            }),
            inclusive: !0,
            exact: !0,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Sl = ra("$ZodCheckMaxLength", (e, t) => {
        var r;
        pl.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !da(t) && void 0 !== t.length;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          t.maximum < r && (e._zod.bag.maximum = t.maximum);
        }), e._zod.check = r => {
          const n = r.value;
          if (n.length <= t.maximum) return;
          const s = Oa(n);
          r.issues.push({
            origin: s,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      kl = ra("$ZodCheckMinLength", (e, t) => {
        var r;
        pl.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !da(t) && void 0 !== t.length;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          t.minimum > r && (e._zod.bag.minimum = t.minimum);
        }), e._zod.check = r => {
          const n = r.value;
          if (n.length >= t.minimum) return;
          const s = Oa(n);
          r.issues.push({
            origin: s,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Il = ra("$ZodCheckLengthEquals", (e, t) => {
        var r;
        pl.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !da(t) && void 0 !== t.length;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag;
          r.minimum = t.length, r.maximum = t.length, r.length = t.length;
        }), e._zod.check = r => {
          const n = r.value,
            s = n.length;
          if (s === t.length) return;
          const o = Oa(n),
            i = s > t.length;
          r.issues.push({
            origin: o,
            ...(i ? {
              code: "too_big",
              maximum: t.length
            } : {
              code: "too_small",
              minimum: t.length
            }),
            inclusive: !0,
            exact: !0,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      xl = ra("$ZodCheckStringFormat", (e, t) => {
        var r, n;
        pl.init(e, t), e._zod.onattach.push(e => {
          const r = e._zod.bag;
          r.format = t.format, t.pattern && (r.patterns ?? (r.patterns = new Set()), r.patterns.add(t.pattern));
        }), t.pattern ? (r = e._zod).check ?? (r.check = r => {
          t.pattern.lastIndex = 0, t.pattern.test(r.value) || r.issues.push({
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
        }) : (n = e._zod).check ?? (n.check = () => {});
      }),
      El = ra("$ZodCheckRegex", (e, t) => {
        xl.init(e, t), e._zod.check = r => {
          t.pattern.lastIndex = 0, t.pattern.test(r.value) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: r.value,
            pattern: t.pattern.toString(),
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Cl = ra("$ZodCheckLowerCase", (e, t) => {
        t.pattern ?? (t.pattern = Hc), xl.init(e, t);
      }),
      Tl = ra("$ZodCheckUpperCase", (e, t) => {
        t.pattern ?? (t.pattern = Wc), xl.init(e, t);
      }),
      Pl = ra("$ZodCheckIncludes", (e, t) => {
        pl.init(e, t);
        const r = xa(t.includes),
          n = new RegExp("number" == typeof t.position ? `^.{${t.position}}${r}` : r);
        t.pattern = n, e._zod.onattach.push(e => {
          const t = e._zod.bag;
          t.patterns ?? (t.patterns = new Set()), t.patterns.add(n);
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
      }),
      Al = ra("$ZodCheckStartsWith", (e, t) => {
        pl.init(e, t);
        const r = new RegExp(`^${xa(t.prefix)}.*`);
        t.pattern ?? (t.pattern = r), e._zod.onattach.push(e => {
          const t = e._zod.bag;
          t.patterns ?? (t.patterns = new Set()), t.patterns.add(r);
        }), e._zod.check = r => {
          r.value.startsWith(t.prefix) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Jl = ra("$ZodCheckEndsWith", (e, t) => {
        pl.init(e, t);
        const r = new RegExp(`.*${xa(t.suffix)}$`);
        t.pattern ?? (t.pattern = r), e._zod.onattach.push(e => {
          const t = e._zod.bag;
          t.patterns ?? (t.patterns = new Set()), t.patterns.add(r);
        }), e._zod.check = r => {
          r.value.endsWith(t.suffix) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      });
    function Rl(e, t, r) {
      e.issues.length && t.issues.push(...Ra(r, e.issues));
    }
    const Bl = ra("$ZodCheckProperty", (e, t) => {
        pl.init(e, t), e._zod.check = e => {
          const r = t.schema._zod.run({
            value: e.value[t.property],
            issues: []
          }, {});
          if (r instanceof Promise) return r.then(r => Rl(r, e, t.property));
          Rl(r, e, t.property);
        };
      }),
      Ml = ra("$ZodCheckMimeType", (e, t) => {
        pl.init(e, t);
        const r = new Set(t.mime);
        e._zod.onattach.push(e => {
          e._zod.bag.mime = t.mime;
        }), e._zod.check = n => {
          r.has(n.value.type) || n.issues.push({
            code: "invalid_value",
            values: t.mime,
            input: n.value.type,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      ql = ra("$ZodCheckOverwrite", (e, t) => {
        pl.init(e, t), e._zod.check = e => {
          e.value = t.tx(e.value);
        };
      });
    class Ol {
      constructor(e = []) {
        this.content = [], this.indent = 0, this && (this.args = e);
      }
      indented(e) {
        this.indent += 1, e(this), this.indent -= 1;
      }
      write(e) {
        if ("function" == typeof e) return e(this, {
          execution: "sync"
        }), void e(this, {
          execution: "async"
        });
        const t = e.split("\n").filter(e => e),
          r = Math.min(...t.map(e => e.length - e.trimStart().length)),
          n = t.map(e => e.slice(r)).map(e => " ".repeat(2 * this.indent) + e);
        for (const e of n) this.content.push(e);
      }
      compile() {
        const e = Function,
          t = this?.args;
        return new e(...t, [...(this?.content ?? [""]).map(e => `  ${e}`)].join("\n"));
      }
    }
    const Dl = {
        major: 4,
        minor: 3,
        patch: 6
      },
      Nl = ra("$ZodType", (e, t) => {
        var r;
        e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = Dl;
        const n = [...(e._zod.def.checks ?? [])];
        e._zod.traits.has("$ZodCheck") && n.unshift(e);
        for (const t of n) for (const r of t._zod.onattach) r(e);
        if (0 === n.length) (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
          e._zod.run = e._zod.parse;
        });else {
          const t = (e, t, r) => {
              let n,
                s = Ja(e);
              for (const o of t) {
                if (o._zod.def.when) {
                  if (!o._zod.def.when(e)) continue;
                } else if (s) continue;
                const t = e.issues.length,
                  i = o._zod.check(e);
                if (i instanceof Promise && !1 === r?.async) throw new na();
                if (n || i instanceof Promise) n = (n ?? Promise.resolve()).then(async () => {
                  await i;
                  e.issues.length !== t && (s || (s = Ja(e, t)));
                });else {
                  if (e.issues.length === t) continue;
                  s || (s = Ja(e, t));
                }
              }
              return n ? n.then(() => e) : e;
            },
            r = (r, s, o) => {
              if (Ja(r)) return r.aborted = !0, r;
              const i = t(s, n, o);
              if (i instanceof Promise) {
                if (!1 === o.async) throw new na();
                return i.then(t => e._zod.parse(t, o));
              }
              return e._zod.parse(i, o);
            };
          e._zod.run = (s, o) => {
            if (o.skipChecks) return e._zod.parse(s, o);
            if ("backward" === o.direction) {
              const t = e._zod.parse({
                value: s.value,
                issues: []
              }, {
                ...o,
                skipChecks: !0
              });
              return t instanceof Promise ? t.then(e => r(e, s, o)) : r(t, s, o);
            }
            const i = e._zod.parse(s, o);
            if (i instanceof Promise) {
              if (!1 === o.async) throw new na();
              return i.then(e => t(e, n, o));
            }
            return t(i, n, o);
          };
        }
        ha(e, "~standard", () => ({
          validate: t => {
            try {
              const r = Ha(e, t);
              return r.success ? {
                value: r.data
              } : {
                issues: r.error?.issues
              };
            } catch (r) {
              return Ka(e, t).then(e => e.success ? {
                value: e.data
              } : {
                issues: e.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        }));
      }),
      Ul = ra("$ZodString", (e, t) => {
        Nl.init(e, t), e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? Uc(e._zod.bag), e._zod.parse = (r, n) => {
          if (t.coerce) try {
            r.value = String(r.value);
          } catch (n) {}
          return "string" == typeof r.value || r.issues.push({
            expected: "string",
            code: "invalid_type",
            input: r.value,
            inst: e
          }), r;
        };
      }),
      Fl = ra("$ZodStringFormat", (e, t) => {
        xl.init(e, t), Ul.init(e, t);
      }),
      $l = ra("$ZodGUID", (e, t) => {
        t.pattern ?? (t.pattern = dc), Fl.init(e, t);
      }),
      Ll = ra("$ZodUUID", (e, t) => {
        if (t.version) {
          const e = {
            v1: 1,
            v2: 2,
            v3: 3,
            v4: 4,
            v5: 5,
            v6: 6,
            v7: 7,
            v8: 8
          }[t.version];
          if (void 0 === e) throw new Error(`Invalid UUID version: "${t.version}"`);
          t.pattern ?? (t.pattern = pc(e));
        } else t.pattern ?? (t.pattern = pc());
        Fl.init(e, t);
      }),
      jl = ra("$ZodEmail", (e, t) => {
        t.pattern ?? (t.pattern = gc), Fl.init(e, t);
      }),
      Gl = ra("$ZodURL", (e, t) => {
        Fl.init(e, t), e._zod.check = r => {
          try {
            const n = r.value.trim(),
              s = new URL(n);
            return t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(s.hostname) || r.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid hostname",
              pattern: t.hostname.source,
              input: r.value,
              inst: e,
              continue: !t.abort
            })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol) || r.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid protocol",
              pattern: t.protocol.source,
              input: r.value,
              inst: e,
              continue: !t.abort
            })), void (t.normalize ? r.value = s.href : r.value = n);
          } catch (n) {
            r.issues.push({
              code: "invalid_format",
              format: "url",
              input: r.value,
              inst: e,
              continue: !t.abort
            });
          }
        };
      }),
      zl = ra("$ZodEmoji", (e, t) => {
        t.pattern ?? (t.pattern = kc()), Fl.init(e, t);
      }),
      Hl = ra("$ZodNanoID", (e, t) => {
        t.pattern ?? (t.pattern = cc), Fl.init(e, t);
      }),
      Wl = ra("$ZodCUID", (e, t) => {
        t.pattern ?? (t.pattern = nc), Fl.init(e, t);
      }),
      Kl = ra("$ZodCUID2", (e, t) => {
        t.pattern ?? (t.pattern = sc), Fl.init(e, t);
      }),
      Vl = ra("$ZodULID", (e, t) => {
        t.pattern ?? (t.pattern = oc), Fl.init(e, t);
      }),
      Yl = ra("$ZodXID", (e, t) => {
        t.pattern ?? (t.pattern = ic), Fl.init(e, t);
      }),
      Zl = ra("$ZodKSUID", (e, t) => {
        t.pattern ?? (t.pattern = ac), Fl.init(e, t);
      }),
      Ql = ra("$ZodISODateTime", (e, t) => {
        t.pattern ?? (t.pattern = Nc(t)), Fl.init(e, t);
      }),
      Xl = ra("$ZodISODate", (e, t) => {
        t.pattern ?? (t.pattern = qc), Fl.init(e, t);
      }),
      eu = ra("$ZodISOTime", (e, t) => {
        t.pattern ?? (t.pattern = Dc(t)), Fl.init(e, t);
      }),
      tu = ra("$ZodISODuration", (e, t) => {
        t.pattern ?? (t.pattern = lc), Fl.init(e, t);
      }),
      ru = ra("$ZodIPv4", (e, t) => {
        t.pattern ?? (t.pattern = Ic), Fl.init(e, t), e._zod.bag.format = "ipv4";
      }),
      nu = ra("$ZodIPv6", (e, t) => {
        t.pattern ?? (t.pattern = xc), Fl.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = r => {
          try {
            new URL(`http://[${r.value}]`);
          } catch {
            r.issues.push({
              code: "invalid_format",
              format: "ipv6",
              input: r.value,
              inst: e,
              continue: !t.abort
            });
          }
        };
      }),
      su = ra("$ZodMAC", (e, t) => {
        t.pattern ?? (t.pattern = Ec(t.delimiter)), Fl.init(e, t), e._zod.bag.format = "mac";
      }),
      ou = ra("$ZodCIDRv4", (e, t) => {
        t.pattern ?? (t.pattern = Cc), Fl.init(e, t);
      }),
      iu = ra("$ZodCIDRv6", (e, t) => {
        t.pattern ?? (t.pattern = Tc), Fl.init(e, t), e._zod.check = r => {
          const n = r.value.split("/");
          try {
            if (2 !== n.length) throw new Error();
            const [e, t] = n;
            if (!t) throw new Error();
            const r = Number(t);
            if (`${r}` !== t) throw new Error();
            if (r < 0 || r > 128) throw new Error();
            new URL(`http://[${e}]`);
          } catch {
            r.issues.push({
              code: "invalid_format",
              format: "cidrv6",
              input: r.value,
              inst: e,
              continue: !t.abort
            });
          }
        };
      });
    function au(e) {
      if ("" === e) return !0;
      if (e.length % 4 != 0) return !1;
      try {
        return atob(e), !0;
      } catch {
        return !1;
      }
    }
    const cu = ra("$ZodBase64", (e, t) => {
      t.pattern ?? (t.pattern = Pc), Fl.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = r => {
        au(r.value) || r.issues.push({
          code: "invalid_format",
          format: "base64",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      };
    });
    const lu = ra("$ZodBase64URL", (e, t) => {
        t.pattern ?? (t.pattern = Ac), Fl.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = r => {
          (function (e) {
            if (!Ac.test(e)) return !1;
            const t = e.replace(/[-_]/g, e => "-" === e ? "+" : "/");
            return au(t.padEnd(4 * Math.ceil(t.length / 4), "="));
          })(r.value) || r.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      uu = ra("$ZodE164", (e, t) => {
        t.pattern ?? (t.pattern = Bc), Fl.init(e, t);
      });
    const du = ra("$ZodJWT", (e, t) => {
        Fl.init(e, t), e._zod.check = r => {
          (function (e, t = null) {
            try {
              const r = e.split(".");
              if (3 !== r.length) return !1;
              const [n] = r;
              if (!n) return !1;
              const s = JSON.parse(atob(n));
              return !("typ" in s && "JWT" !== s?.typ || !s.alg || t && (!("alg" in s) || s.alg !== t));
            } catch {
              return !1;
            }
          })(r.value, t.alg) || r.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      pu = ra("$ZodCustomStringFormat", (e, t) => {
        Fl.init(e, t), e._zod.check = r => {
          t.fn(r.value) || r.issues.push({
            code: "invalid_format",
            format: t.format,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      mu = ra("$ZodNumber", (e, t) => {
        Nl.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? Lc, e._zod.parse = (r, n) => {
          if (t.coerce) try {
            r.value = Number(r.value);
          } catch (e) {}
          const s = r.value;
          if ("number" == typeof s && !Number.isNaN(s) && Number.isFinite(s)) return r;
          const o = "number" == typeof s ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : "Infinity" : void 0;
          return r.issues.push({
            expected: "number",
            code: "invalid_type",
            input: s,
            inst: e,
            ...(o ? {
              received: o
            } : {})
          }), r;
        };
      }),
      hu = ra("$ZodNumberFormat", (e, t) => {
        yl.init(e, t), mu.init(e, t);
      }),
      fu = ra("$ZodBoolean", (e, t) => {
        Nl.init(e, t), e._zod.pattern = jc, e._zod.parse = (r, n) => {
          if (t.coerce) try {
            r.value = Boolean(r.value);
          } catch (e) {}
          const s = r.value;
          return "boolean" == typeof s || r.issues.push({
            expected: "boolean",
            code: "invalid_type",
            input: s,
            inst: e
          }), r;
        };
      }),
      gu = ra("$ZodBigInt", (e, t) => {
        Nl.init(e, t), e._zod.pattern = Fc, e._zod.parse = (r, n) => {
          if (t.coerce) try {
            r.value = BigInt(r.value);
          } catch (e) {}
          return "bigint" == typeof r.value || r.issues.push({
            expected: "bigint",
            code: "invalid_type",
            input: r.value,
            inst: e
          }), r;
        };
      }),
      yu = ra("$ZodBigIntFormat", (e, t) => {
        wl.init(e, t), gu.init(e, t);
      }),
      wu = ra("$ZodSymbol", (e, t) => {
        Nl.init(e, t), e._zod.parse = (t, r) => {
          const n = t.value;
          return "symbol" == typeof n || t.issues.push({
            expected: "symbol",
            code: "invalid_type",
            input: n,
            inst: e
          }), t;
        };
      }),
      vu = ra("$ZodUndefined", (e, t) => {
        Nl.init(e, t), e._zod.pattern = zc, e._zod.values = new Set([void 0]), e._zod.optin = "optional", e._zod.optout = "optional", e._zod.parse = (t, r) => {
          const n = t.value;
          return void 0 === n || t.issues.push({
            expected: "undefined",
            code: "invalid_type",
            input: n,
            inst: e
          }), t;
        };
      }),
      _u = ra("$ZodNull", (e, t) => {
        Nl.init(e, t), e._zod.pattern = Gc, e._zod.values = new Set([null]), e._zod.parse = (t, r) => {
          const n = t.value;
          return null === n || t.issues.push({
            expected: "null",
            code: "invalid_type",
            input: n,
            inst: e
          }), t;
        };
      }),
      bu = ra("$ZodAny", (e, t) => {
        Nl.init(e, t), e._zod.parse = e => e;
      }),
      Su = ra("$ZodUnknown", (e, t) => {
        Nl.init(e, t), e._zod.parse = e => e;
      }),
      ku = ra("$ZodNever", (e, t) => {
        Nl.init(e, t), e._zod.parse = (t, r) => (t.issues.push({
          expected: "never",
          code: "invalid_type",
          input: t.value,
          inst: e
        }), t);
      }),
      Iu = ra("$ZodVoid", (e, t) => {
        Nl.init(e, t), e._zod.parse = (t, r) => {
          const n = t.value;
          return void 0 === n || t.issues.push({
            expected: "void",
            code: "invalid_type",
            input: n,
            inst: e
          }), t;
        };
      }),
      xu = ra("$ZodDate", (e, t) => {
        Nl.init(e, t), e._zod.parse = (r, n) => {
          if (t.coerce) try {
            r.value = new Date(r.value);
          } catch (e) {}
          const s = r.value,
            o = s instanceof Date;
          return o && !Number.isNaN(s.getTime()) || r.issues.push({
            expected: "date",
            code: "invalid_type",
            input: s,
            ...(o ? {
              received: "Invalid Date"
            } : {}),
            inst: e
          }), r;
        };
      });
    function Eu(e, t, r) {
      e.issues.length && t.issues.push(...Ra(r, e.issues)), t.value[r] = e.value;
    }
    const Cu = ra("$ZodArray", (e, t) => {
      Nl.init(e, t), e._zod.parse = (r, n) => {
        const s = r.value;
        if (!Array.isArray(s)) return r.issues.push({
          expected: "array",
          code: "invalid_type",
          input: s,
          inst: e
        }), r;
        r.value = Array(s.length);
        const o = [];
        for (let e = 0; e < s.length; e++) {
          const i = s[e],
            a = t.element._zod.run({
              value: i,
              issues: []
            }, n);
          a instanceof Promise ? o.push(a.then(t => Eu(t, r, e))) : Eu(a, r, e);
        }
        return o.length ? Promise.all(o).then(() => r) : r;
      };
    });
    function Tu(e, t, r, n, s) {
      if (e.issues.length) {
        if (s && !(r in n)) return;
        t.issues.push(...Ra(r, e.issues));
      }
      void 0 === e.value ? r in n && (t.value[r] = void 0) : t.value[r] = e.value;
    }
    function Pu(e) {
      const t = Object.keys(e.shape);
      for (const r of t) if (!e.shape?.[r]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${r}": expected a Zod schema`);
      const r = (n = e.shape, Object.keys(n).filter(e => "optional" === n[e]._zod.optin && "optional" === n[e]._zod.optout));
      var n;
      return {
        ...e,
        keys: t,
        keySet: new Set(t),
        numKeys: t.length,
        optionalKeys: new Set(r)
      };
    }
    function Au(e, t, r, n, s, o) {
      const i = [],
        a = s.keySet,
        c = s.catchall._zod,
        l = c.def.type,
        u = "optional" === c.optout;
      for (const s in t) {
        if (a.has(s)) continue;
        if ("never" === l) {
          i.push(s);
          continue;
        }
        const o = c.run({
          value: t[s],
          issues: []
        }, n);
        o instanceof Promise ? e.push(o.then(e => Tu(e, r, s, t, u))) : Tu(o, r, s, t, u);
      }
      return i.length && r.issues.push({
        code: "unrecognized_keys",
        keys: i,
        input: t,
        inst: o
      }), e.length ? Promise.all(e).then(() => r) : r;
    }