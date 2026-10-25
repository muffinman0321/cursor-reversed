const _ur = /^[0-9a-fA-F]{32}$/,
      yur = hur(22, "=="),
      wur = gur(22),
      Jur = /^[0-9a-fA-F]{40}$/,
      Sur = hur(27, "="),
      Bur = gur(27),
      qur = /^[0-9a-fA-F]{64}$/,
      bur = hur(43, "="),
      vur = gur(43),
      kur = /^[0-9a-fA-F]{96}$/,
      Pur = hur(64, ""),
      Iur = gur(64),
      Tur = /^[0-9a-fA-F]{128}$/,
      xur = hur(86, "=="),
      Eur = gur(86),
      Rur = Sor("$ZodCheck", (t, r) => {
        var e;
        t._zod ?? (t._zod = {}), t._zod.def = r, (e = t._zod).onattach ?? (e.onattach = []);
      }),
      Cur = {
        number: "number",
        bigint: "bigint",
        object: "date"
      },
      Uur = Sor("$ZodCheckLessThan", (t, r) => {
        Rur.init(t, r);
        const e = Cur[typeof r.value];
        t._zod.onattach.push(t => {
          const e = t._zod.bag,
            n = (r.inclusive ? e.maximum : e.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
          r.value < n && (r.inclusive ? e.maximum = r.value : e.exclusiveMaximum = r.value);
        }), t._zod.check = n => {
          (r.inclusive ? n.value <= r.value : n.value < r.value) || n.issues.push({
            origin: e,
            code: "too_big",
            maximum: "object" == typeof r.value ? r.value.getTime() : r.value,
            input: n.value,
            inclusive: r.inclusive,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Aur = Sor("$ZodCheckGreaterThan", (t, r) => {
        Rur.init(t, r);
        const e = Cur[typeof r.value];
        t._zod.onattach.push(t => {
          const e = t._zod.bag,
            n = (r.inclusive ? e.minimum : e.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          r.value > n && (r.inclusive ? e.minimum = r.value : e.exclusiveMinimum = r.value);
        }), t._zod.check = n => {
          (r.inclusive ? n.value >= r.value : n.value > r.value) || n.issues.push({
            origin: e,
            code: "too_small",
            minimum: "object" == typeof r.value ? r.value.getTime() : r.value,
            input: n.value,
            inclusive: r.inclusive,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Our = Sor("$ZodCheckMultipleOf", (t, r) => {
        Rur.init(t, r), t._zod.onattach.push(t => {
          var e;
          (e = t._zod.bag).multipleOf ?? (e.multipleOf = r.value);
        }), t._zod.check = e => {
          if (typeof e.value != typeof r.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
          ("bigint" == typeof e.value ? e.value % r.value === BigInt(0) : 0 === function (t, r) {
            const e = (t.toString().split(".")[1] || "").length,
              n = r.toString();
            let s = (n.split(".")[1] || "").length;
            if (0 === s && /\d?e-\d?/.test(n)) {
              const t = n.match(/\d?e-(\d?)/);
              t?.[1] && (s = Number.parseInt(t[1]));
            }
            const i = e > s ? e : s;
            return Number.parseInt(t.toFixed(i).replace(".", "")) % Number.parseInt(r.toFixed(i).replace(".", "")) / 10 ** i;
          }(e.value, r.value)) || e.issues.push({
            origin: typeof e.value,
            code: "not_multiple_of",
            divisor: r.value,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Nur = Sor("$ZodCheckNumberFormat", (t, r) => {
        Rur.init(t, r), r.format = r.format || "float64";
        const e = r.format?.includes("int"),
          n = e ? "int" : "number",
          [s, i] = Hor[r.format];
        t._zod.onattach.push(t => {
          const n = t._zod.bag;
          n.format = r.format, n.minimum = s, n.maximum = i, e && (n.pattern = aur);
        }), t._zod.check = o => {
          const a = o.value;
          if (e) {
            if (!Number.isInteger(a)) return void o.issues.push({
              expected: n,
              format: r.format,
              code: "invalid_type",
              continue: !1,
              input: a,
              inst: t
            });
            if (!Number.isSafeInteger(a)) return void (a > 0 ? o.issues.push({
              input: a,
              code: "too_big",
              maximum: Number.MAX_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: t,
              origin: n,
              inclusive: !0,
              continue: !r.abort
            }) : o.issues.push({
              input: a,
              code: "too_small",
              minimum: Number.MIN_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: t,
              origin: n,
              inclusive: !0,
              continue: !r.abort
            }));
          }
          a < s && o.issues.push({
            origin: "number",
            input: a,
            code: "too_small",
            minimum: s,
            inclusive: !0,
            inst: t,
            continue: !r.abort
          }), a > i && o.issues.push({
            origin: "number",
            input: a,
            code: "too_big",
            maximum: i,
            inclusive: !0,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Mur = Sor("$ZodCheckBigIntFormat", (t, r) => {
        Rur.init(t, r);
        const [e, n] = Wor[r.format];
        t._zod.onattach.push(t => {
          const s = t._zod.bag;
          s.format = r.format, s.minimum = e, s.maximum = n;
        }), t._zod.check = s => {
          const i = s.value;
          i < e && s.issues.push({
            origin: "bigint",
            input: i,
            code: "too_small",
            minimum: e,
            inclusive: !0,
            inst: t,
            continue: !r.abort
          }), i > n && s.issues.push({
            origin: "bigint",
            input: i,
            code: "too_big",
            maximum: n,
            inclusive: !0,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      $ur = Sor("$ZodCheckMaxSize", (t, r) => {
        var e;
        Rur.init(t, r), (e = t._zod.def).when ?? (e.when = t => {
          const r = t.value;
          return !xor(r) && void 0 !== r.size;
        }), t._zod.onattach.push(t => {
          const e = t._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          r.maximum < e && (t._zod.bag.maximum = r.maximum);
        }), t._zod.check = e => {
          const n = e.value;
          n.size <= r.maximum || e.issues.push({
            origin: tar(n),
            code: "too_big",
            maximum: r.maximum,
            inclusive: !0,
            input: n,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Dur = Sor("$ZodCheckMinSize", (t, r) => {
        var e;
        Rur.init(t, r), (e = t._zod.def).when ?? (e.when = t => {
          const r = t.value;
          return !xor(r) && void 0 !== r.size;
        }), t._zod.onattach.push(t => {
          const e = t._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          r.minimum > e && (t._zod.bag.minimum = r.minimum);
        }), t._zod.check = e => {
          const n = e.value;
          n.size >= r.minimum || e.issues.push({
            origin: tar(n),
            code: "too_small",
            minimum: r.minimum,
            inclusive: !0,
            input: n,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Fur = Sor("$ZodCheckSizeEquals", (t, r) => {
        var e;
        Rur.init(t, r), (e = t._zod.def).when ?? (e.when = t => {
          const r = t.value;
          return !xor(r) && void 0 !== r.size;
        }), t._zod.onattach.push(t => {
          const e = t._zod.bag;
          e.minimum = r.size, e.maximum = r.size, e.size = r.size;
        }), t._zod.check = e => {
          const n = e.value,
            s = n.size;
          if (s === r.size) return;
          const i = s > r.size;
          e.issues.push({
            origin: tar(n),
            ...(i ? {
              code: "too_big",
              maximum: r.size
            } : {
              code: "too_small",
              minimum: r.size
            }),
            inclusive: !0,
            exact: !0,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Lur = Sor("$ZodCheckMaxLength", (t, r) => {
        var e;
        Rur.init(t, r), (e = t._zod.def).when ?? (e.when = t => {
          const r = t.value;
          return !xor(r) && void 0 !== r.length;
        }), t._zod.onattach.push(t => {
          const e = t._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          r.maximum < e && (t._zod.bag.maximum = r.maximum);
        }), t._zod.check = e => {
          const n = e.value;
          if (n.length <= r.maximum) return;
          const s = rar(n);
          e.issues.push({
            origin: s,
            code: "too_big",
            maximum: r.maximum,
            inclusive: !0,
            input: n,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Gur = Sor("$ZodCheckMinLength", (t, r) => {
        var e;
        Rur.init(t, r), (e = t._zod.def).when ?? (e.when = t => {
          const r = t.value;
          return !xor(r) && void 0 !== r.length;
        }), t._zod.onattach.push(t => {
          const e = t._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          r.minimum > e && (t._zod.bag.minimum = r.minimum);
        }), t._zod.check = e => {
          const n = e.value;
          if (n.length >= r.minimum) return;
          const s = rar(n);
          e.issues.push({
            origin: s,
            code: "too_small",
            minimum: r.minimum,
            inclusive: !0,
            input: n,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      zur = Sor("$ZodCheckLengthEquals", (t, r) => {
        var e;
        Rur.init(t, r), (e = t._zod.def).when ?? (e.when = t => {
          const r = t.value;
          return !xor(r) && void 0 !== r.length;
        }), t._zod.onattach.push(t => {
          const e = t._zod.bag;
          e.minimum = r.length, e.maximum = r.length, e.length = r.length;
        }), t._zod.check = e => {
          const n = e.value,
            s = n.length;
          if (s === r.length) return;
          const i = rar(n),
            o = s > r.length;
          e.issues.push({
            origin: i,
            ...(o ? {
              code: "too_big",
              maximum: r.length
            } : {
              code: "too_small",
              minimum: r.length
            }),
            inclusive: !0,
            exact: !0,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Kur = Sor("$ZodCheckStringFormat", (t, r) => {
        var e, n;
        Rur.init(t, r), t._zod.onattach.push(t => {
          const e = t._zod.bag;
          e.format = r.format, r.pattern && (e.patterns ?? (e.patterns = new Set()), e.patterns.add(r.pattern));
        }), r.pattern ? (e = t._zod).check ?? (e.check = e => {
          r.pattern.lastIndex = 0, r.pattern.test(e.value) || e.issues.push({
            origin: "string",
            code: "invalid_format",
            format: r.format,
            input: e.value,
            ...(r.pattern ? {
              pattern: r.pattern.toString()
            } : {}),
            inst: t,
            continue: !r.abort
          });
        }) : (n = t._zod).check ?? (n.check = () => {});
      }),
      jur = Sor("$ZodCheckRegex", (t, r) => {
        Kur.init(t, r), t._zod.check = e => {
          r.pattern.lastIndex = 0, r.pattern.test(e.value) || e.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: e.value,
            pattern: r.pattern.toString(),
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Vur = Sor("$ZodCheckLowerCase", (t, r) => {
        r.pattern ?? (r.pattern = dur), Kur.init(t, r);
      }),
      Hur = Sor("$ZodCheckUpperCase", (t, r) => {
        r.pattern ?? (r.pattern = fur), Kur.init(t, r);
      }),
      Wur = Sor("$ZodCheckIncludes", (t, r) => {
        Rur.init(t, r);
        const e = zor(r.includes),
          n = new RegExp("number" == typeof r.position ? `^.{${r.position}}${e}` : e);
        r.pattern = n, t._zod.onattach.push(t => {
          const r = t._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(n);
        }), t._zod.check = e => {
          e.value.includes(r.includes, r.position) || e.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: r.includes,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Qur = Sor("$ZodCheckStartsWith", (t, r) => {
        Rur.init(t, r);
        const e = new RegExp(`^${zor(r.prefix)}.*`);
        r.pattern ?? (r.pattern = e), t._zod.onattach.push(t => {
          const r = t._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(e);
        }), t._zod.check = e => {
          e.value.startsWith(r.prefix) || e.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: r.prefix,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Yur = Sor("$ZodCheckEndsWith", (t, r) => {
        Rur.init(t, r);
        const e = new RegExp(`.*${zor(r.suffix)}$`);
        r.pattern ?? (r.pattern = e), t._zod.onattach.push(t => {
          const r = t._zod.bag;
          r.patterns ?? (r.patterns = new Set()), r.patterns.add(e);
        }), t._zod.check = e => {
          e.value.endsWith(r.suffix) || e.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: r.suffix,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      });
    function Xur(t, r, e) {
      t.issues.length && r.issues.push(...Yor(e, t.issues));
    }
    const Zur = Sor("$ZodCheckProperty", (t, r) => {
        Rur.init(t, r), t._zod.check = t => {
          const e = r.schema._zod.run({
            value: t.value[r.property],
            issues: []
          }, {});
          if (e instanceof Promise) return e.then(e => Xur(e, t, r.property));
          Xur(e, t, r.property);
        };
      }),
      tcr = Sor("$ZodCheckMimeType", (t, r) => {
        Rur.init(t, r);
        const e = new Set(r.mime);
        t._zod.onattach.push(t => {
          t._zod.bag.mime = r.mime;
        }), t._zod.check = n => {
          e.has(n.value.type) || n.issues.push({
            code: "invalid_value",
            values: r.mime,
            input: n.value.type,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      rcr = Sor("$ZodCheckOverwrite", (t, r) => {
        Rur.init(t, r), t._zod.check = t => {
          t.value = r.tx(t.value);
        };
      });
    class ecr {
      constructor(t = []) {
        this.content = [], this.indent = 0, this && (this.args = t);
      }
      indented(t) {
        this.indent += 1, t(this), this.indent -= 1;
      }
      write(t) {
        if ("function" == typeof t) return t(this, {
          execution: "sync"
        }), void t(this, {
          execution: "async"
        });
        const r = t.split("\n").filter(t => t),
          e = Math.min(...r.map(t => t.length - t.trimStart().length)),
          n = r.map(t => t.slice(e)).map(t => " ".repeat(2 * this.indent) + t);
        for (const t of n) this.content.push(t);
      }
      compile() {
        const t = Function,
          r = this?.args;
        return new t(...r, [...(this?.content ?? [""]).map(t => `  ${t}`)].join("\n"));
      }
    }
    const ncr = {
        major: 4,
        minor: 3,
        patch: 6
      },
      scr = Sor("$ZodType", (t, r) => {
        var e;
        t ?? (t = {}), t._zod.def = r, t._zod.bag = t._zod.bag || {}, t._zod.version = ncr;
        const n = [...(t._zod.def.checks ?? [])];
        t._zod.traits.has("$ZodCheck") && n.unshift(t);
        for (const r of n) for (const e of r._zod.onattach) e(t);
        if (0 === n.length) (e = t._zod).deferred ?? (e.deferred = []), t._zod.deferred?.push(() => {
          t._zod.run = t._zod.parse;
        });else {
          const r = (t, r, e) => {
              let n,
                s = Qor(t);
              for (const i of r) {
                if (i._zod.def.when) {
                  if (!i._zod.def.when(t)) continue;
                } else if (s) continue;
                const r = t.issues.length,
                  o = i._zod.check(t);
                if (o instanceof Promise && !1 === e?.async) throw new Bor();
                if (n || o instanceof Promise) n = (n ?? Promise.resolve()).then(async () => {
                  await o;
                  t.issues.length !== r && (s || (s = Qor(t, r)));
                });else {
                  if (t.issues.length === r) continue;
                  s || (s = Qor(t, r));
                }
              }
              return n ? n.then(() => t) : t;
            },
            e = (e, s, i) => {
              if (Qor(e)) return e.aborted = !0, e;
              const o = r(s, n, i);
              if (o instanceof Promise) {
                if (!1 === i.async) throw new Bor();
                return o.then(r => t._zod.parse(r, i));
              }
              return t._zod.parse(o, i);
            };
          t._zod.run = (s, i) => {
            if (i.skipChecks) return t._zod.parse(s, i);
            if ("backward" === i.direction) {
              const r = t._zod.parse({
                value: s.value,
                issues: []
              }, {
                ...i,
                skipChecks: !0
              });
              return r instanceof Promise ? r.then(t => e(t, s, i)) : e(r, s, i);
            }
            const o = t._zod.parse(s, i);
            if (o instanceof Promise) {
              if (!1 === i.async) throw new Bor();
              return o.then(t => r(t, n, i));
            }
            return r(o, n, i);
          };
        }
        Cor(t, "~standard", () => ({
          validate: r => {
            try {
              const e = mar(t, r);
              return e.success ? {
                value: e.data
              } : {
                issues: e.error?.issues
              };
            } catch (e) {
              return far(t, r).then(t => t.success ? {
                value: t.data
              } : {
                issues: t.error?.issues
              });
            }
          },
          vendor: "zod",
          version: 1
        }));
      }),
      icr = Sor("$ZodString", (t, r) => {
        scr.init(t, r), t._zod.pattern = [...(t?._zod.bag?.patterns ?? [])].pop() ?? iur(t._zod.bag), t._zod.parse = (e, n) => {
          if (r.coerce) try {
            e.value = String(e.value);
          } catch (n) {}
          return "string" == typeof e.value || e.issues.push({
            expected: "string",
            code: "invalid_type",
            input: e.value,
            inst: t
          }), e;
        };
      }),
      ocr = Sor("$ZodStringFormat", (t, r) => {
        Kur.init(t, r), icr.init(t, r);
      }),
      acr = Sor("$ZodGUID", (t, r) => {
        r.pattern ?? (r.pattern = Ear), ocr.init(t, r);
      }),
      ucr = Sor("$ZodUUID", (t, r) => {
        if (r.version) {
          const t = {
            v1: 1,
            v2: 2,
            v3: 3,
            v4: 4,
            v5: 5,
            v6: 6,
            v7: 7,
            v8: 8
          }[r.version];
          if (void 0 === t) throw new Error(`Invalid UUID version: "${r.version}"`);
          r.pattern ?? (r.pattern = Rar(t));
        } else r.pattern ?? (r.pattern = Rar());
        ocr.init(t, r);
      }),
      ccr = Sor("$ZodEmail", (t, r) => {
        r.pattern ?? (r.pattern = Oar), ocr.init(t, r);
      }),
      lcr = Sor("$ZodURL", (t, r) => {
        ocr.init(t, r), t._zod.check = e => {
          try {
            const n = e.value.trim(),
              s = new URL(n);
            return r.hostname && (r.hostname.lastIndex = 0, r.hostname.test(s.hostname) || e.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid hostname",
              pattern: r.hostname.source,
              input: e.value,
              inst: t,
              continue: !r.abort
            })), r.protocol && (r.protocol.lastIndex = 0, r.protocol.test(s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol) || e.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid protocol",
              pattern: r.protocol.source,
              input: e.value,
              inst: t,
              continue: !r.abort
            })), void (r.normalize ? e.value = s.href : e.value = n);
          } catch (n) {
            e.issues.push({
              code: "invalid_format",
              format: "url",
              input: e.value,
              inst: t,
              continue: !r.abort
            });
          }
        };
      }),
      mcr = Sor("$ZodEmoji", (t, r) => {
        r.pattern ?? (r.pattern = Gar()), ocr.init(t, r);
      }),
      dcr = Sor("$ZodNanoID", (t, r) => {
        r.pattern ?? (r.pattern = Iar), ocr.init(t, r);
      }),
      fcr = Sor("$ZodCUID", (t, r) => {
        r.pattern ?? (r.pattern = Bar), ocr.init(t, r);
      }),
      pcr = Sor("$ZodCUID2", (t, r) => {
        r.pattern ?? (r.pattern = qar), ocr.init(t, r);
      }),
      hcr = Sor("$ZodULID", (t, r) => {
        r.pattern ?? (r.pattern = bar), ocr.init(t, r);
      }),
      gcr = Sor("$ZodXID", (t, r) => {
        r.pattern ?? (r.pattern = kar), ocr.init(t, r);
      }),
      _cr = Sor("$ZodKSUID", (t, r) => {
        r.pattern ?? (r.pattern = Par), ocr.init(t, r);
      }),
      ycr = Sor("$ZodISODateTime", (t, r) => {
        r.pattern ?? (r.pattern = sur(r)), ocr.init(t, r);
      }),
      wcr = Sor("$ZodISODate", (t, r) => {
        r.pattern ?? (r.pattern = rur), ocr.init(t, r);
      }),
      Jcr = Sor("$ZodISOTime", (t, r) => {
        r.pattern ?? (r.pattern = nur(r)), ocr.init(t, r);
      }),
      Scr = Sor("$ZodISODuration", (t, r) => {
        r.pattern ?? (r.pattern = Tar), ocr.init(t, r);
      }),
      Bcr = Sor("$ZodIPv4", (t, r) => {
        r.pattern ?? (r.pattern = zar), ocr.init(t, r), t._zod.bag.format = "ipv4";
      }),
      qcr = Sor("$ZodIPv6", (t, r) => {
        r.pattern ?? (r.pattern = Kar), ocr.init(t, r), t._zod.bag.format = "ipv6", t._zod.check = e => {
          try {
            new URL(`http://[${e.value}]`);
          } catch {
            e.issues.push({
              code: "invalid_format",
              format: "ipv6",
              input: e.value,
              inst: t,
              continue: !r.abort
            });
          }
        };
      }),
      bcr = Sor("$ZodMAC", (t, r) => {
        r.pattern ?? (r.pattern = jar(r.delimiter)), ocr.init(t, r), t._zod.bag.format = "mac";
      }),
      vcr = Sor("$ZodCIDRv4", (t, r) => {
        r.pattern ?? (r.pattern = Var), ocr.init(t, r);
      }),
      kcr = Sor("$ZodCIDRv6", (t, r) => {
        r.pattern ?? (r.pattern = Har), ocr.init(t, r), t._zod.check = e => {
          const n = e.value.split("/");
          try {
            if (2 !== n.length) throw new Error();
            const [t, r] = n;
            if (!r) throw new Error();
            const e = Number(r);
            if (`${e}` !== r) throw new Error();
            if (e < 0 || e > 128) throw new Error();
            new URL(`http://[${t}]`);
          } catch {
            e.issues.push({
              code: "invalid_format",
              format: "cidrv6",
              input: e.value,
              inst: t,
              continue: !r.abort
            });
          }
        };
      });
    function Pcr(t) {
      if ("" === t) return !0;
      if (t.length % 4 != 0) return !1;
      try {
        return atob(t), !0;
      } catch {
        return !1;
      }
    }
    const Icr = Sor("$ZodBase64", (t, r) => {
      r.pattern ?? (r.pattern = War), ocr.init(t, r), t._zod.bag.contentEncoding = "base64", t._zod.check = e => {
        Pcr(e.value) || e.issues.push({
          code: "invalid_format",
          format: "base64",
          input: e.value,
          inst: t,
          continue: !r.abort
        });
      };
    });
    const Tcr = Sor("$ZodBase64URL", (t, r) => {
        r.pattern ?? (r.pattern = Qar), ocr.init(t, r), t._zod.bag.contentEncoding = "base64url", t._zod.check = e => {
          (function (t) {
            if (!Qar.test(t)) return !1;
            const r = t.replace(/[-_]/g, t => "-" === t ? "+" : "/");
            return Pcr(r.padEnd(4 * Math.ceil(r.length / 4), "="));
          })(e.value) || e.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      xcr = Sor("$ZodE164", (t, r) => {
        r.pattern ?? (r.pattern = Zar), ocr.init(t, r);
      });
    const Ecr = Sor("$ZodJWT", (t, r) => {
        ocr.init(t, r), t._zod.check = e => {
          (function (t, r = null) {
            try {
              const e = t.split(".");
              if (3 !== e.length) return !1;
              const [n] = e;
              if (!n) return !1;
              const s = JSON.parse(atob(n));
              return !("typ" in s && "JWT" !== s?.typ || !s.alg || r && (!("alg" in s) || s.alg !== r));
            } catch {
              return !1;
            }
          })(e.value, r.alg) || e.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Rcr = Sor("$ZodCustomStringFormat", (t, r) => {
        ocr.init(t, r), t._zod.check = e => {
          r.fn(e.value) || e.issues.push({
            code: "invalid_format",
            format: r.format,
            input: e.value,
            inst: t,
            continue: !r.abort
          });
        };
      }),
      Ccr = Sor("$ZodNumber", (t, r) => {
        scr.init(t, r), t._zod.pattern = t._zod.bag.pattern ?? uur, t._zod.parse = (e, n) => {
          if (r.coerce) try {
            e.value = Number(e.value);
          } catch (t) {}
          const s = e.value;
          if ("number" == typeof s && !Number.isNaN(s) && Number.isFinite(s)) return e;
          const i = "number" == typeof s ? Number.isNaN(s) ? "NaN" : Number.isFinite(s) ? void 0 : "Infinity" : void 0;
          return e.issues.push({
            expected: "number",
            code: "invalid_type",
            input: s,
            inst: t,
            ...(i ? {
              received: i
            } : {})
          }), e;
        };
      }),
      Ucr = Sor("$ZodNumberFormat", (t, r) => {
        Nur.init(t, r), Ccr.init(t, r);
      }),
      Acr = Sor("$ZodBoolean", (t, r) => {
        scr.init(t, r), t._zod.pattern = cur, t._zod.parse = (e, n) => {
          if (r.coerce) try {
            e.value = Boolean(e.value);
          } catch (t) {}
          const s = e.value;
          return "boolean" == typeof s || e.issues.push({
            expected: "boolean",
            code: "invalid_type",
            input: s,
            inst: t
          }), e;
        };
      }),
      Ocr = Sor("$ZodBigInt", (t, r) => {
        scr.init(t, r), t._zod.pattern = our, t._zod.parse = (e, n) => {
          if (r.coerce) try {
            e.value = BigInt(e.value);
          } catch (t) {}
          return "bigint" == typeof e.value || e.issues.push({
            expected: "bigint",
            code: "invalid_type",
            input: e.value,
            inst: t
          }), e;
        };
      }),
      Ncr = Sor("$ZodBigIntFormat", (t, r) => {
        Mur.init(t, r), Ocr.init(t, r);
      }),
      Mcr = Sor("$ZodSymbol", (t, r) => {
        scr.init(t, r), t._zod.parse = (r, e) => {
          const n = r.value;
          return "symbol" == typeof n || r.issues.push({
            expected: "symbol",
            code: "invalid_type",
            input: n,
            inst: t
          }), r;
        };
      }),
      $cr = Sor("$ZodUndefined", (t, r) => {
        scr.init(t, r), t._zod.pattern = mur, t._zod.values = new Set([void 0]), t._zod.optin = "optional", t._zod.optout = "optional", t._zod.parse = (r, e) => {
          const n = r.value;
          return void 0 === n || r.issues.push({
            expected: "undefined",
            code: "invalid_type",
            input: n,
            inst: t
          }), r;
        };
      }),
      Dcr = Sor("$ZodNull", (t, r) => {
        scr.init(t, r), t._zod.pattern = lur, t._zod.values = new Set([null]), t._zod.parse = (r, e) => {
          const n = r.value;
          return null === n || r.issues.push({
            expected: "null",
            code: "invalid_type",
            input: n,
            inst: t
          }), r;
        };
      }),
      Fcr = Sor("$ZodAny", (t, r) => {
        scr.init(t, r), t._zod.parse = t => t;
      }),
      Lcr = Sor("$ZodUnknown", (t, r) => {
        scr.init(t, r), t._zod.parse = t => t;
      }),
      Gcr = Sor("$ZodNever", (t, r) => {
        scr.init(t, r), t._zod.parse = (r, e) => (r.issues.push({
          expected: "never",
          code: "invalid_type",
          input: r.value,
          inst: t
        }), r);
      }),
      zcr = Sor("$ZodVoid", (t, r) => {
        scr.init(t, r), t._zod.parse = (r, e) => {
          const n = r.value;
          return void 0 === n || r.issues.push({
            expected: "void",
            code: "invalid_type",
            input: n,
            inst: t
          }), r;
        };
      }),
      Kcr = Sor("$ZodDate", (t, r) => {
        scr.init(t, r), t._zod.parse = (e, n) => {
          if (r.coerce) try {
            e.value = new Date(e.value);
          } catch (t) {}
          const s = e.value,
            i = s instanceof Date;
          return i && !Number.isNaN(s.getTime()) || e.issues.push({
            expected: "date",
            code: "invalid_type",
            input: s,
            ...(i ? {
              received: "Invalid Date"
            } : {}),
            inst: t
          }), e;
        };
      });
    function jcr(t, r, e) {
      t.issues.length && r.issues.push(...Yor(e, t.issues)), r.value[e] = t.value;
    }
    const Vcr = Sor("$ZodArray", (t, r) => {
      scr.init(t, r), t._zod.parse = (e, n) => {
        const s = e.value;
        if (!Array.isArray(s)) return e.issues.push({
          expected: "array",
          code: "invalid_type",
          input: s,
          inst: t
        }), e;
        e.value = Array(s.length);
        const i = [];
        for (let t = 0; t < s.length; t++) {
          const o = s[t],
            a = r.element._zod.run({
              value: o,
              issues: []
            }, n);
          a instanceof Promise ? i.push(a.then(r => jcr(r, e, t))) : jcr(a, e, t);
        }
        return i.length ? Promise.all(i).then(() => e) : e;
      };
    });
    function Hcr(t, r, e, n, s) {
      if (t.issues.length) {
        if (s && !(e in n)) return;
        r.issues.push(...Yor(e, t.issues));
      }
      void 0 === t.value ? e in n && (r.value[e] = void 0) : r.value[e] = t.value;
    }
    function Wcr(t) {
      const r = Object.keys(t.shape);
      for (const e of r) if (!t.shape?.[e]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${e}": expected a Zod schema`);
      const e = (n = t.shape, Object.keys(n).filter(t => "optional" === n[t]._zod.optin && "optional" === n[t]._zod.optout));
      var n;
      return {
        ...t,
        keys: r,
        keySet: new Set(r),
        numKeys: r.length,
        optionalKeys: new Set(e)
      };
    }
    function Qcr(t, r, e, n, s, i) {
      const o = [],
        a = s.keySet,
        u = s.catchall._zod,
        c = u.def.type,
        l = "optional" === u.optout;
      for (const s in r) {
        if (a.has(s)) continue;
        if ("never" === c) {
          o.push(s);
          continue;
        }
        const i = u.run({
          value: r[s],
          issues: []
        }, n);
        i instanceof Promise ? t.push(i.then(t => Hcr(t, e, s, r, l))) : Hcr(i, e, s, r, l);
      }
      return o.length && e.issues.push({
        code: "unrecognized_keys",
        keys: o,
        input: r,
        inst: i
      }), t.length ? Promise.all(t).then(() => e) : e;
    }