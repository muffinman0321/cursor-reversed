const na = e => (t, r, n, s) => {
        const o = n ? {
            ...n,
            async: !1
          } : {
            async: !1
          },
          i = t._zod.run({
            value: r,
            issues: []
          }, o);
        if (i instanceof Promise) throw new Ro();
        if (i.issues.length) {
          const t = new (s?.Err ?? e)(i.issues.map(e => $i(e, o, Mo())));
          throw vi(t, s?.callee), t;
        }
        return i.value;
      },
      sa = e => async (t, r, n, s) => {
        const o = n ? {
          ...n,
          async: !0
        } : {
          async: !0
        };
        let i = t._zod.run({
          value: r,
          issues: []
        }, o);
        if (i instanceof Promise && (i = await i), i.issues.length) {
          const t = new (s?.Err ?? e)(i.issues.map(e => $i(e, o, Mo())));
          throw vi(t, s?.callee), t;
        }
        return i.value;
      },
      oa = e => (t, r, n) => {
        const s = n ? {
            ...n,
            async: !1
          } : {
            async: !1
          },
          o = t._zod.run({
            value: r,
            issues: []
          }, s);
        if (o instanceof Promise) throw new Ro();
        return o.issues.length ? {
          success: !1,
          error: new (e ?? ta)(o.issues.map(e => $i(e, s, Mo())))
        } : {
          success: !0,
          data: o.value
        };
      },
      ia = oa(ra),
      aa = e => async (t, r, n) => {
        const s = n ? {
          ...n,
          async: !0
        } : {
          async: !0
        };
        let o = t._zod.run({
          value: r,
          issues: []
        }, s);
        return o instanceof Promise && (o = await o), o.issues.length ? {
          success: !1,
          error: new e(o.issues.map(e => $i(e, s, Mo())))
        } : {
          success: !0,
          data: o.value
        };
      },
      ca = aa(ra),
      ua = e => (t, r, n) => {
        const s = n ? {
          ...n,
          direction: "backward"
        } : {
          direction: "backward"
        };
        return na(e)(t, r, s);
      },
      la = e => (t, r, n) => na(e)(t, r, n),
      da = e => async (t, r, n) => {
        const s = n ? {
          ...n,
          direction: "backward"
        } : {
          direction: "backward"
        };
        return sa(e)(t, r, s);
      },
      pa = e => async (t, r, n) => sa(e)(t, r, n),
      fa = e => (t, r, n) => {
        const s = n ? {
          ...n,
          direction: "backward"
        } : {
          direction: "backward"
        };
        return oa(e)(t, r, s);
      },
      ha = e => (t, r, n) => oa(e)(t, r, n),
      ma = e => async (t, r, n) => {
        const s = n ? {
          ...n,
          direction: "backward"
        } : {
          direction: "backward"
        };
        return aa(e)(t, r, s);
      },
      ga = e => async (t, r, n) => aa(e)(t, r, n),
      ya = {
        major: 4,
        minor: 4,
        patch: 3
      };
    const _a = Ao("$ZodType", (e, t) => {
        var r;
        e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || {}, e._zod.version = ya;
        const n = [...(e._zod.def.checks ?? [])];
        e._zod.traits.has("$ZodCheck") && n.unshift(e);
        for (const t of n) for (const r of t._zod.onattach) r(e);
        if (0 === n.length) (r = e._zod).deferred ?? (r.deferred = []), e._zod.deferred?.push(() => {
          e._zod.run = e._zod.parse;
        });else {
          const t = (e, t, r) => {
              let n,
                s = Oi(e);
              for (const o of t) {
                if (o._zod.def.when) {
                  if (Ci(e)) continue;
                  if (!o._zod.def.when(e)) continue;
                } else if (s) continue;
                const t = e.issues.length,
                  i = o._zod.check(e);
                if (i instanceof Promise && !1 === r?.async) throw new Ro();
                if (n || i instanceof Promise) n = (n ?? Promise.resolve()).then(async () => {
                  await i;
                  e.issues.length !== t && (s || (s = Oi(e, t)));
                });else {
                  if (e.issues.length === t) continue;
                  s || (s = Oi(e, t));
                }
              }
              return n ? n.then(() => e) : e;
            },
            r = (r, s, o) => {
              if (Oi(r)) return r.aborted = !0, r;
              const i = t(s, n, o);
              if (i instanceof Promise) {
                if (!1 === o.async) throw new Ro();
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
              if (!1 === o.async) throw new Ro();
              return i.then(e => t(e, n, o));
            }
            return t(i, n, o);
          };
        }
        mi(e, "~standard", () => ({
          validate: t => {
            try {
              const r = ia(e, t);
              return r.success ? {
                value: r.data
              } : {
                issues: r.error?.issues
              };
            } catch (r) {
              return ca(e, t).then(e => e.success ? {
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
      va = Ao("$ZodString", (e, t) => {
        _a.init(e, t), e._zod.pattern = [...(e?._zod.bag?.patterns ?? [])].pop() ?? (e => new RegExp(`^${e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*"}$`))(e._zod.bag), e._zod.parse = (r, n) => {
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
      wa = Ao("$ZodStringFormat", (e, t) => {
        Vi.init(e, t), va.init(e, t);
      }),
      ba = Ao("$ZodGUID", (e, t) => {
        t.pattern ?? (t.pattern = zo), wa.init(e, t);
      }),
      Sa = Ao("$ZodUUID", (e, t) => {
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
          t.pattern ?? (t.pattern = Lo(e));
        } else t.pattern ?? (t.pattern = Lo());
        wa.init(e, t);
      }),
      ka = Ao("$ZodEmail", (e, t) => {
        t.pattern ?? (t.pattern = Vo), wa.init(e, t);
      }),
      Ea = Ao("$ZodURL", (e, t) => {
        wa.init(e, t), e._zod.check = r => {
          try {
            const n = r.value.trim();
            if (!t.normalize && t.protocol?.source === Xo.source && !/^https?:\/\//i.test(n)) return void r.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid URL format",
              input: r.value,
              inst: e,
              continue: !t.abort
            });
            const s = new URL(n);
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
      xa = Ao("$ZodEmoji", (e, t) => {
        t.pattern ?? (t.pattern = new RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), wa.init(e, t);
      }),
      Ta = Ao("$ZodNanoID", (e, t) => {
        t.pattern ?? (t.pattern = Uo), wa.init(e, t);
      }),
      Ia = Ao("$ZodCUID", (e, t) => {
        t.pattern ?? (t.pattern = Jo), wa.init(e, t);
      }),
      Pa = Ao("$ZodCUID2", (e, t) => {
        t.pattern ?? (t.pattern = jo), wa.init(e, t);
      }),
      Oa = Ao("$ZodULID", (e, t) => {
        t.pattern ?? (t.pattern = Do), wa.init(e, t);
      }),
      Ca = Ao("$ZodXID", (e, t) => {
        t.pattern ?? (t.pattern = Fo), wa.init(e, t);
      }),
      Aa = Ao("$ZodKSUID", (e, t) => {
        t.pattern ?? (t.pattern = qo), wa.init(e, t);
      }),
      Ra = Ao("$ZodISODateTime", (e, t) => {
        t.pattern ?? (t.pattern = function (e) {
          const t = ri({
              precision: e.precision
            }),
            r = ["Z"];
          e.local && r.push(""), e.offset && r.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)");
          const n = `${t}(?:${r.join("|")})`;
          return new RegExp(`^${ei}T(?:${n})$`);
        }(t)), wa.init(e, t);
      }),
      $a = Ao("$ZodISODate", (e, t) => {
        t.pattern ?? (t.pattern = ti), wa.init(e, t);
      }),
      Na = Ao("$ZodISOTime", (e, t) => {
        t.pattern ?? (t.pattern = new RegExp(`^${ri(t)}$`)), wa.init(e, t);
      }),
      Ma = Ao("$ZodISODuration", (e, t) => {
        t.pattern ?? (t.pattern = Bo), wa.init(e, t);
      }),
      Ja = Ao("$ZodIPv4", (e, t) => {
        t.pattern ?? (t.pattern = Ko), wa.init(e, t), e._zod.bag.format = "ipv4";
      }),
      ja = Ao("$ZodIPv6", (e, t) => {
        t.pattern ?? (t.pattern = Wo), wa.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = r => {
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
      Da = Ao("$ZodCIDRv4", (e, t) => {
        t.pattern ?? (t.pattern = Ho), wa.init(e, t);
      }),
      Fa = Ao("$ZodCIDRv6", (e, t) => {
        t.pattern ?? (t.pattern = Yo), wa.init(e, t), e._zod.check = r => {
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
    function qa(e) {
      if ("" === e) return !0;
      if (/\s/.test(e)) return !1;
      if (e.length % 4 != 0) return !1;
      try {
        return atob(e), !0;
      } catch {
        return !1;
      }
    }
    const Ua = Ao("$ZodBase64", (e, t) => {
      t.pattern ?? (t.pattern = Zo), wa.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = r => {
        qa(r.value) || r.issues.push({
          code: "invalid_format",
          format: "base64",
          input: r.value,
          inst: e,
          continue: !t.abort
        });
      };
    });
    const Ba = Ao("$ZodBase64URL", (e, t) => {
        t.pattern ?? (t.pattern = Go), wa.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = r => {
          (function (e) {
            if (!Go.test(e)) return !1;
            const t = e.replace(/[-_]/g, e => "-" === e ? "+" : "/");
            return qa(t.padEnd(4 * Math.ceil(t.length / 4), "="));
          })(r.value) || r.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      za = Ao("$ZodE164", (e, t) => {
        t.pattern ?? (t.pattern = Qo), wa.init(e, t);
      });
    const La = Ao("$ZodJWT", (e, t) => {
        wa.init(e, t), e._zod.check = r => {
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
      Va = Ao("$ZodNumber", (e, t) => {
        _a.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? si, e._zod.parse = (r, n) => {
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
      Ka = Ao("$ZodNumberFormat", (e, t) => {
        Ui.init(e, t), Va.init(e, t);
      }),
      Wa = Ao("$ZodBoolean", (e, t) => {
        _a.init(e, t), e._zod.pattern = oi, e._zod.parse = (r, n) => {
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
      Ha = Ao("$ZodNull", (e, t) => {
        _a.init(e, t), e._zod.pattern = ii, e._zod.values = new Set([null]), e._zod.parse = (t, r) => {
          const n = t.value;
          return null === n || t.issues.push({
            expected: "null",
            code: "invalid_type",
            input: n,
            inst: e
          }), t;
        };
      }),
      Ya = Ao("$ZodAny", (e, t) => {
        _a.init(e, t), e._zod.parse = e => e;
      }),
      Za = Ao("$ZodUnknown", (e, t) => {
        _a.init(e, t), e._zod.parse = e => e;
      }),
      Ga = Ao("$ZodNever", (e, t) => {
        _a.init(e, t), e._zod.parse = (t, r) => (t.issues.push({
          expected: "never",
          code: "invalid_type",
          input: t.value,
          inst: e
        }), t);
      });
    function Xa(e, t, r) {
      e.issues.length && t.issues.push(...Ai(r, e.issues)), t.value[r] = e.value;
    }
    const Qa = Ao("$ZodArray", (e, t) => {
      _a.init(e, t), e._zod.parse = (r, n) => {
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
          a instanceof Promise ? o.push(a.then(t => Xa(t, r, e))) : Xa(a, r, e);
        }
        return o.length ? Promise.all(o).then(() => r) : r;
      };
    });
    function ec(e, t, r, n, s, o) {
      const i = r in n;
      if (e.issues.length) {
        if (s && o && !i) return;
        t.issues.push(...Ai(r, e.issues));
      }
      i || s ? void 0 === e.value ? i && (t.value[r] = void 0) : t.value[r] = e.value : e.issues.length || t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [r]
      });
    }
    function tc(e) {
      const t = Object.keys(e.shape);
      for (const r of t) if (!e.shape?.[r]?._zod?.traits?.has("$ZodType")) throw new Error(`Invalid element at key "${r}": expected a Zod schema`);
      const r = function (e) {
        return Object.keys(e).filter(t => "optional" === e[t]._zod.optin && "optional" === e[t]._zod.optout);
      }(e.shape);
      return {
        ...e,
        keys: t,
        keySet: new Set(t),
        numKeys: t.length,
        optionalKeys: new Set(r)
      };
    }
    function rc(e, t, r, n, s, o) {
      const i = [],
        a = s.keySet,
        c = s.catchall._zod,
        u = c.def.type,
        l = "optional" === c.optin,
        d = "optional" === c.optout;
      for (const s in t) {
        if ("__proto__" === s) continue;
        if (a.has(s)) continue;
        if ("never" === u) {
          i.push(s);
          continue;
        }
        const o = c.run({
          value: t[s],
          issues: []
        }, n);
        o instanceof Promise ? e.push(o.then(e => ec(e, r, s, t, l, d))) : ec(o, r, s, t, l, d);
      }
      return i.length && r.issues.push({
        code: "unrecognized_keys",
        keys: i,
        input: t,
        inst: o
      }), e.length ? Promise.all(e).then(() => r) : r;
    }
    const nc = Ao("$ZodObject", (e, t) => {
        _a.init(e, t);
        const r = Object.getOwnPropertyDescriptor(t, "shape");
        if (!r?.get) {
          const e = t.shape;
          Object.defineProperty(t, "shape", {
            get: () => {
              const r = {
                ...e
              };
              return Object.defineProperty(t, "shape", {
                value: r
              }), r;
            }
          });
        }
        const n = di(() => tc(t));
        mi(e._zod, "propValues", () => {
          const e = t.shape,
            r = {};
          for (const t in e) {
            const n = e[t]._zod;
            if (n.values) {
              r[t] ?? (r[t] = new Set());
              for (const e of n.values) r[t].add(e);
            }
          }
          return r;
        });
        const s = wi,
          o = t.catchall;
        let i;
        e._zod.parse = (t, r) => {
          i ?? (i = n.value);
          const a = t.value;
          if (!s(a)) return t.issues.push({
            expected: "object",
            code: "invalid_type",
            input: a,
            inst: e
          }), t;
          t.value = {};
          const c = [],
            u = i.shape;
          for (const e of i.keys) {
            const n = u[e],
              s = "optional" === n._zod.optin,
              o = "optional" === n._zod.optout,
              i = n._zod.run({
                value: a[e],
                issues: []
              }, r);
            i instanceof Promise ? c.push(i.then(r => ec(r, t, e, a, s, o))) : ec(i, t, e, a, s, o);
          }
          return o ? rc(c, a, t, r, n.value, e) : c.length ? Promise.all(c).then(() => t) : t;
        };
      }),
      sc = Ao("$ZodObjectJIT", (e, t) => {
        nc.init(e, t);
        const r = e._zod.parse,
          n = di(() => tc(t));
        let s;
        const o = wi,
          i = !No.jitless,
          a = i && bi.value,
          c = t.catchall;
        let u;
        e._zod.parse = (l, d) => {
          u ?? (u = n.value);
          const p = l.value;
          return o(p) ? i && a && !1 === d?.async && !0 !== d.jitless ? (s || (s = (e => {
            const t = new Qi(["shape", "payload", "ctx"]),
              r = n.value,
              s = e => {
                const t = _i(e);
                return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
              };
            t.write("const input = payload.value;");
            const o = Object.create(null);
            let i = 0;
            for (const e of r.keys) o[e] = "key_" + i++;
            t.write("const newResult = {};");
            for (const n of r.keys) {
              const r = o[n],
                i = _i(n),
                a = e[n],
                c = "optional" === a?._zod?.optin,
                u = "optional" === a?._zod?.optout;
              t.write(`const ${r} = ${s(n)};`), c && u ? t.write(`\n        if (${r}.issues.length) {\n          if (${i} in input) {\n            payload.issues = payload.issues.concat(${r}.issues.map(iss => ({\n              ...iss,\n              path: iss.path ? [${i}, ...iss.path] : [${i}]\n            })));\n          }\n        }\n        \n        if (${r}.value === undefined) {\n          if (${i} in input) {\n            newResult[${i}] = undefined;\n          }\n        } else {\n          newResult[${i}] = ${r}.value;\n        }\n        \n      `) : c ? t.write(`\n        if (${r}.issues.length) {\n          payload.issues = payload.issues.concat(${r}.issues.map(iss => ({\n            ...iss,\n            path: iss.path ? [${i}, ...iss.path] : [${i}]\n          })));\n        }\n        \n        if (${r}.value === undefined) {\n          if (${i} in input) {\n            newResult[${i}] = undefined;\n          }\n        } else {\n          newResult[${i}] = ${r}.value;\n        }\n        \n      `) : t.write(`\n        const ${r}_present = ${i} in input;\n        if (${r}.issues.length) {\n          payload.issues = payload.issues.concat(${r}.issues.map(iss => ({\n            ...iss,\n            path: iss.path ? [${i}, ...iss.path] : [${i}]\n          })));\n        }\n        if (!${r}_present && !${r}.issues.length) {\n          payload.issues.push({\n            code: "invalid_type",\n            expected: "nonoptional",\n            input: undefined,\n            path: [${i}]\n          });\n        }\n\n        if (${r}_present) {\n          if (${r}.value === undefined) {\n            newResult[${i}] = undefined;\n          } else {\n            newResult[${i}] = ${r}.value;\n          }\n        }\n\n      `);
            }
            t.write("payload.value = newResult;"), t.write("return payload;");
            const a = t.compile();
            return (t, r) => a(e, t, r);
          })(t.shape)), l = s(l, d), c ? rc([], p, l, d, u, e) : l) : r(l, d) : (l.issues.push({
            expected: "object",
            code: "invalid_type",
            input: p,
            inst: e
          }), l);
        };
      });
    function oc(e, t, r, n) {
      for (const r of e) if (0 === r.issues.length) return t.value = r.value, t;
      const s = e.filter(e => !Oi(e));
      return 1 === s.length ? (t.value = s[0].value, s[0]) : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: r,
        errors: e.map(e => e.issues.map(e => $i(e, n, Mo())))
      }), t);
    }
    const ic = Ao("$ZodUnion", (e, t) => {
      _a.init(e, t), mi(e._zod, "optin", () => t.options.some(e => "optional" === e._zod.optin) ? "optional" : void 0), mi(e._zod, "optout", () => t.options.some(e => "optional" === e._zod.optout) ? "optional" : void 0), mi(e._zod, "values", () => {
        if (t.options.every(e => e._zod.values)) return new Set(t.options.flatMap(e => Array.from(e._zod.values)));
      }), mi(e._zod, "pattern", () => {
        if (t.options.every(e => e._zod.pattern)) {
          const e = t.options.map(e => e._zod.pattern);
          return new RegExp(`^(${e.map(e => fi(e.source)).join("|")})$`);
        }
      });
      const r = 1 === t.options.length ? t.options[0]._zod.run : null;
      e._zod.parse = (n, s) => {
        if (r) return r(n, s);
        let o = !1;
        const i = [];
        for (const e of t.options) {
          const t = e._zod.run({
            value: n.value,
            issues: []
          }, s);
          if (t instanceof Promise) i.push(t), o = !0;else {
            if (0 === t.issues.length) return t;
            i.push(t);
          }
        }
        return o ? Promise.all(i).then(t => oc(t, n, e, s)) : oc(i, n, e, s);
      };
    });
    const ac = Ao("$ZodDiscriminatedUnion", (e, t) => {
        t.inclusive = !1, ic.init(e, t);
        const r = e._zod.parse;
        mi(e._zod, "propValues", () => {
          const e = {};
          for (const r of t.options) {
            const n = r._zod.propValues;
            if (!n || 0 === Object.keys(n).length) throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
            for (const [t, r] of Object.entries(n)) {
              e[t] || (e[t] = new Set());
              for (const n of r) e[t].add(n);
            }
          }
          return e;
        });
        const n = di(() => {
          const e = t.options,
            r = new Map();
          for (const n of e) {
            const e = n._zod.propValues?.[t.discriminator];
            if (!e || 0 === e.size) throw new Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
            for (const t of e) {
              if (r.has(t)) throw new Error(`Duplicate discriminator value "${String(t)}"`);
              r.set(t, n);
            }
          }
          return r;
        });
        e._zod.parse = (s, o) => {
          const i = s.value;
          if (!wi(i)) return s.issues.push({
            code: "invalid_type",
            expected: "object",
            input: i,
            inst: e
          }), s;
          const a = n.value.get(i?.[t.discriminator]);
          return a ? a._zod.run(s, o) : t.unionFallback || "backward" === o.direction ? r(s, o) : (s.issues.push({
            code: "invalid_union",
            errors: [],
            note: "No matching discriminator",
            discriminator: t.discriminator,
            options: Array.from(n.value.keys()),
            input: i,
            path: [t.discriminator],
            inst: e
          }), s);
        };
      }),
      cc = Ao("$ZodIntersection", (e, t) => {
        _a.init(e, t), e._zod.parse = (e, r) => {
          const n = e.value,
            s = t.left._zod.run({
              value: n,
              issues: []
            }, r),
            o = t.right._zod.run({
              value: n,
              issues: []
            }, r);
          return s instanceof Promise || o instanceof Promise ? Promise.all([s, o]).then(([t, r]) => lc(e, t, r)) : lc(e, s, o);
        };
      });
    function uc(e, t) {
      if (e === t) return {
        valid: !0,
        data: e
      };
      if (e instanceof Date && t instanceof Date && +e == +t) return {
        valid: !0,
        data: e
      };
      if (Si(e) && Si(t)) {
        const r = Object.keys(t),
          n = Object.keys(e).filter(e => -1 !== r.indexOf(e)),
          s = {
            ...e,
            ...t
          };
        for (const r of n) {
          const n = uc(e[r], t[r]);
          if (!n.valid) return {
            valid: !1,
            mergeErrorPath: [r, ...n.mergeErrorPath]
          };
          s[r] = n.data;
        }
        return {
          valid: !0,
          data: s
        };
      }
      if (Array.isArray(e) && Array.isArray(t)) {
        if (e.length !== t.length) return {
          valid: !1,
          mergeErrorPath: []
        };
        const r = [];
        for (let n = 0; n < e.length; n++) {
          const s = uc(e[n], t[n]);
          if (!s.valid) return {
            valid: !1,
            mergeErrorPath: [n, ...s.mergeErrorPath]
          };
          r.push(s.data);
        }
        return {
          valid: !0,
          data: r
        };
      }
      return {
        valid: !1,
        mergeErrorPath: []
      };
    }
    function lc(e, t, r) {
      const n = new Map();
      let s;
      for (const r of t.issues) if ("unrecognized_keys" === r.code) {
        s ?? (s = r);
        for (const e of r.keys) n.has(e) || n.set(e, {}), n.get(e).l = !0;
      } else e.issues.push(r);
      for (const t of r.issues) if ("unrecognized_keys" === t.code) for (const e of t.keys) n.has(e) || n.set(e, {}), n.get(e).r = !0;else e.issues.push(t);
      const o = [...n].filter(([, e]) => e.l && e.r).map(([e]) => e);
      if (o.length && s && e.issues.push({
        ...s,
        keys: o
      }), Oi(e)) return e;
      const i = uc(t.value, r.value);
      if (!i.valid) throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(i.mergeErrorPath)}`);
      return e.value = i.data, e;
    }
    const dc = Ao("$ZodRecord", (e, t) => {
      _a.init(e, t), e._zod.parse = (r, n) => {
        const s = r.value;
        if (!Si(s)) return r.issues.push({
          expected: "record",
          code: "invalid_type",
          input: s,
          inst: e
        }), r;
        const o = [],
          i = t.keyType._zod.values;
        if (i) {
          r.value = {};
          const a = new Set();
          for (const c of i) if ("string" == typeof c || "number" == typeof c || "symbol" == typeof c) {
            a.add("number" == typeof c ? c.toString() : c);
            const i = t.keyType._zod.run({
              value: c,
              issues: []
            }, n);
            if (i instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
            if (i.issues.length) {
              r.issues.push({
                code: "invalid_key",
                origin: "record",
                issues: i.issues.map(e => $i(e, n, Mo())),
                input: c,
                path: [c],
                inst: e
              });
              continue;
            }
            const u = i.value,
              l = t.valueType._zod.run({
                value: s[c],
                issues: []
              }, n);
            l instanceof Promise ? o.push(l.then(e => {
              e.issues.length && r.issues.push(...Ai(c, e.issues)), r.value[u] = e.value;
            })) : (l.issues.length && r.issues.push(...Ai(c, l.issues)), r.value[u] = l.value);
          }
          let c;
          for (const e in s) a.has(e) || (c = c ?? [], c.push(e));
          c && c.length > 0 && r.issues.push({
            code: "unrecognized_keys",
            input: s,
            inst: e,
            keys: c
          });
        } else {
          r.value = {};
          for (const i of Reflect.ownKeys(s)) {
            if ("__proto__" === i) continue;
            if (!Object.prototype.propertyIsEnumerable.call(s, i)) continue;
            let a = t.keyType._zod.run({
              value: i,
              issues: []
            }, n);
            if (a instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
            if ("string" == typeof i && si.test(i) && a.issues.length) {
              const e = t.keyType._zod.run({
                value: Number(i),
                issues: []
              }, n);
              if (e instanceof Promise) throw new Error("Async schemas not supported in object keys currently");
              0 === e.issues.length && (a = e);
            }
            if (a.issues.length) {
              "loose" === t.mode ? r.value[i] = s[i] : r.issues.push({
                code: "invalid_key",
                origin: "record",
                issues: a.issues.map(e => $i(e, n, Mo())),
                input: i,
                path: [i],
                inst: e
              });
              continue;
            }
            const c = t.valueType._zod.run({
              value: s[i],
              issues: []
            }, n);
            c instanceof Promise ? o.push(c.then(e => {
              e.issues.length && r.issues.push(...Ai(i, e.issues)), r.value[a.value] = e.value;
            })) : (c.issues.length && r.issues.push(...Ai(i, c.issues)), r.value[a.value] = c.value);
          }
        }
        return o.length ? Promise.all(o).then(() => r) : r;
      };
    });
    const pc = Ao("$ZodEnum", (e, t) => {
        _a.init(e, t);
        const r = ui(t.entries),
          n = new Set(r);
        e._zod.values = n, e._zod.pattern = new RegExp(`^(${r.filter(e => Ei.has(typeof e)).map(e => "string" == typeof e ? xi(e) : e.toString()).join("|")})$`), e._zod.parse = (t, s) => {
          const o = t.value;
          return n.has(o) || t.issues.push({
            code: "invalid_value",
            values: r,
            input: o,
            inst: e
          }), t;
        };
      }),
      fc = Ao("$ZodLiteral", (e, t) => {
        if (_a.init(e, t), 0 === t.values.length) throw new Error("Cannot create literal schema with no valid values");
        const r = new Set(t.values);
        e._zod.values = r, e._zod.pattern = new RegExp(`^(${t.values.map(e => "string" == typeof e ? xi(e) : e ? xi(e.toString()) : String(e)).join("|")})$`), e._zod.parse = (n, s) => {
          const o = n.value;
          return r.has(o) || n.issues.push({
            code: "invalid_value",
            values: t.values,
            input: o,
            inst: e
          }), n;
        };
      }),
      hc = Ao("$ZodTransform", (e, t) => {
        _a.init(e, t), e._zod.optin = "optional", e._zod.parse = (r, n) => {
          if ("backward" === n.direction) throw new $o(e.constructor.name);
          const s = t.transform(r.value, r);
          if (n.async) {
            return (s instanceof Promise ? s : Promise.resolve(s)).then(e => (r.value = e, r.fallback = !0, r));
          }
          if (s instanceof Promise) throw new Ro();
          return r.value = s, r.fallback = !0, r;
        };
      });
    function mc(e, t) {
      return void 0 === t && (e.issues.length || e.fallback) ? {
        issues: [],
        value: void 0
      } : e;
    }
    const gc = Ao("$ZodOptional", (e, t) => {
        _a.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", mi(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0), mi(e._zod, "pattern", () => {
          const e = t.innerType._zod.pattern;
          return e ? new RegExp(`^(${fi(e.source)})?$`) : void 0;
        }), e._zod.parse = (e, r) => {
          if ("optional" === t.innerType._zod.optin) {
            const n = e.value,
              s = t.innerType._zod.run(e, r);
            return s instanceof Promise ? s.then(e => mc(e, n)) : mc(s, n);
          }
          return void 0 === e.value ? e : t.innerType._zod.run(e, r);
        };
      }),
      yc = Ao("$ZodExactOptional", (e, t) => {
        gc.init(e, t), mi(e._zod, "values", () => t.innerType._zod.values), mi(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (e, r) => t.innerType._zod.run(e, r);
      }),
      _c = Ao("$ZodNullable", (e, t) => {
        _a.init(e, t), mi(e._zod, "optin", () => t.innerType._zod.optin), mi(e._zod, "optout", () => t.innerType._zod.optout), mi(e._zod, "pattern", () => {
          const e = t.innerType._zod.pattern;
          return e ? new RegExp(`^(${fi(e.source)}|null)$`) : void 0;
        }), mi(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, r) => null === e.value ? e : t.innerType._zod.run(e, r);
      }),
      vc = Ao("$ZodDefault", (e, t) => {
        _a.init(e, t), e._zod.optin = "optional", mi(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, r) => {
          if ("backward" === r.direction) return t.innerType._zod.run(e, r);
          if (void 0 === e.value) return e.value = t.defaultValue, e;
          const n = t.innerType._zod.run(e, r);
          return n instanceof Promise ? n.then(e => wc(e, t)) : wc(n, t);
        };
      });
    function wc(e, t) {
      return void 0 === e.value && (e.value = t.defaultValue), e;
    }