var ls = ({
          errorSchema: e,
          errorToMessage: t,
          isRetryable: r
        }) => async ({
          response: n,
          url: o,
          requestBodyValues: s
        }) => {
          const i = await n.text(),
            a = Jo(n);
          if ("" === i.trim()) return {
            responseHeaders: a,
            value: new Rn({
              message: n.statusText,
              url: o,
              requestBodyValues: s,
              statusCode: n.status,
              responseHeaders: a,
              responseBody: i,
              isRetryable: null == r ? void 0 : r(n)
            })
          };
          try {
            const l = es({
              text: i,
              schema: e
            });
            return {
              responseHeaders: a,
              value: new Rn({
                message: t(l),
                url: o,
                requestBodyValues: s,
                statusCode: n.status,
                responseHeaders: a,
                responseBody: i,
                data: l,
                isRetryable: null == r ? void 0 : r(n, l)
              })
            };
          } catch (e) {
            return {
              responseHeaders: a,
              value: new Rn({
                message: n.statusText,
                url: o,
                requestBodyValues: s,
                statusCode: n.status,
                responseHeaders: a,
                responseBody: i,
                isRetryable: null == r ? void 0 : r(n)
              })
            };
          }
        },
        cs = e => async ({
          response: t
        }) => {
          const r = Jo(t);
          if (null == t.body) throw new Ln({});
          return {
            responseHeaders: r,
            value: t.body.pipeThrough(new TextDecoderStream()).pipeThrough(jo()).pipeThrough(new TransformStream({
              transform({
                data: t
              }, r) {
                "[DONE]" !== t && r.enqueue(ts({
                  text: t,
                  schema: e
                }));
              }
            }))
          };
        },
        us = e => async ({
          response: t,
          url: r,
          requestBodyValues: n
        }) => {
          const o = await t.text(),
            s = ts({
              text: o,
              schema: e
            }),
            i = Jo(t);
          if (!s.success) throw new Rn({
            message: "Invalid JSON response",
            cause: s.error,
            statusCode: t.status,
            responseHeaders: i,
            responseBody: o,
            url: r,
            requestBodyValues: n
          });
          return {
            responseHeaders: i,
            value: s.value,
            rawValue: s.rawValue
          };
        },
        {
          btoa: ds,
          atob: ps
        } = globalThis;
      function hs(e) {
        const t = e.replace(/-/g, "+").replace(/_/g, "/"),
          r = ps(t);
        return Uint8Array.from(r, e => e.codePointAt(0));
      }
      function ms(e) {
        let t = "";
        for (let r = 0; r < e.length; r++) t += String.fromCodePoint(e[r]);
        return ds(t);
      }
      function fs(e) {
        return null == e ? void 0 : e.replace(/\/$/, "");
      }
      var gs = r(30753),
        ys = r(81958);
      const vs = Symbol("Let zodToJsonSchema decide on which parser to use"),
        ws = {
          name: void 0,
          $refStrategy: "root",
          basePath: ["#"],
          effectStrategy: "input",
          pipeStrategy: "all",
          dateStrategy: "format:date-time",
          mapStrategy: "entries",
          removeAdditionalStrategy: "passthrough",
          allowedAdditionalProperties: !0,
          rejectedAdditionalProperties: !1,
          definitionPath: "definitions",
          target: "jsonSchema7",
          strictUnions: !1,
          definitions: {},
          errorMessages: !1,
          markdownDescription: !1,
          patternStrategy: "escape",
          applyRegexFlags: !1,
          emailStrategy: "format:email",
          base64Strategy: "contentEncoding:base64",
          nameStrategy: "ref"
        },
        bs = e => {
          const t = (e => "string" == typeof e ? {
              ...ws,
              name: e
            } : {
              ...ws,
              ...e
            })(e),
            r = void 0 !== t.name ? [...t.basePath, t.definitionPath, t.name] : t.basePath;
          return {
            ...t,
            currentPath: r,
            propertyPath: void 0,
            seen: new Map(Object.entries(t.definitions).map(([e, r]) => [r._def, {
              def: r._def,
              path: [...t.basePath, t.definitionPath, e],
              jsonSchema: void 0
            }]))
          };
        };
      function _s(e, t, r, n) {
        n?.errorMessages && r && (e.errorMessage = {
          ...e.errorMessage,
          [t]: r
        });
      }
      function Ss(e, t, r, n, o) {
        e[t] = r, _s(e, t, n, o);
      }
      function xs(e, t) {
        return Ks(e.type._def, t);
      }
      function ks(e, t, r) {
        const n = r ?? t.dateStrategy;
        if (Array.isArray(n)) return {
          anyOf: n.map((r, n) => ks(e, t, r))
        };
        switch (n) {
          case "string":
          case "format:date-time":
            return {
              type: "string",
              format: "date-time"
            };
          case "format:date":
            return {
              type: "string",
              format: "date"
            };
          case "integer":
            return Ts(e, t);
        }
      }
      const Ts = (e, t) => {
        const r = {
          type: "integer",
          format: "unix-time"
        };
        if ("openApi3" === t.target) return r;
        for (const n of e.checks) switch (n.kind) {
          case "min":
            Ss(r, "minimum", n.value, n.message, t);
            break;
          case "max":
            Ss(r, "maximum", n.value, n.message, t);
        }
        return r;
      };
      let Es;
      const Cs = /^[cC][^\s-]{8,}$/,
        Is = /^[0-9a-z]+$/,
        As = /^[0-9A-HJKMNP-TV-Z]{26}$/,
        Ps = /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]*)[a-zA-Z0-9_+-]@([a-zA-Z0-9][a-zA-Z0-9\-]*\.)+[a-zA-Z]{2,}$/,
        Ms = () => (void 0 === Es && (Es = RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u")), Es),
        Rs = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,
        Os = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
        Ds = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,
        Ns = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,
        Fs = /^[a-zA-Z0-9_-]{21}$/,
        Ls = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
      function Us(e, t) {
        const r = {
          type: "string"
        };
        if (e.checks) for (const n of e.checks) switch (n.kind) {
          case "min":
            Ss(r, "minLength", "number" == typeof r.minLength ? Math.max(r.minLength, n.value) : n.value, n.message, t);
            break;
          case "max":
            Ss(r, "maxLength", "number" == typeof r.maxLength ? Math.min(r.maxLength, n.value) : n.value, n.message, t);
            break;
          case "email":
            switch (t.emailStrategy) {
              case "format:email":
                qs(r, "email", n.message, t);
                break;
              case "format:idn-email":
                qs(r, "idn-email", n.message, t);
                break;
              case "pattern:zod":
                js(r, Ps, n.message, t);
            }
            break;
          case "url":
            qs(r, "uri", n.message, t);
            break;
          case "uuid":
            qs(r, "uuid", n.message, t);
            break;
          case "regex":
            js(r, n.regex, n.message, t);
            break;
          case "cuid":
            js(r, Cs, n.message, t);
            break;
          case "cuid2":
            js(r, Is, n.message, t);
            break;
          case "startsWith":
            js(r, RegExp(`^${Bs(n.value, t)}`), n.message, t);
            break;
          case "endsWith":
            js(r, RegExp(`${Bs(n.value, t)}$`), n.message, t);
            break;
          case "datetime":
            qs(r, "date-time", n.message, t);
            break;
          case "date":
            qs(r, "date", n.message, t);
            break;
          case "time":
            qs(r, "time", n.message, t);
            break;
          case "duration":
            qs(r, "duration", n.message, t);
            break;
          case "length":
            Ss(r, "minLength", "number" == typeof r.minLength ? Math.max(r.minLength, n.value) : n.value, n.message, t), Ss(r, "maxLength", "number" == typeof r.maxLength ? Math.min(r.maxLength, n.value) : n.value, n.message, t);
            break;
          case "includes":
            js(r, RegExp(Bs(n.value, t)), n.message, t);
            break;
          case "ip":
            "v6" !== n.version && qs(r, "ipv4", n.message, t), "v4" !== n.version && qs(r, "ipv6", n.message, t);
            break;
          case "base64url":
            js(r, Ns, n.message, t);
            break;
          case "jwt":
            js(r, Ls, n.message, t);
            break;
          case "cidr":
            "v6" !== n.version && js(r, Rs, n.message, t), "v4" !== n.version && js(r, Os, n.message, t);
            break;
          case "emoji":
            js(r, Ms(), n.message, t);
            break;
          case "ulid":
            js(r, As, n.message, t);
            break;
          case "base64":
            switch (t.base64Strategy) {
              case "format:binary":
                qs(r, "binary", n.message, t);
                break;
              case "contentEncoding:base64":
                Ss(r, "contentEncoding", "base64", n.message, t);
                break;
              case "pattern:zod":
                js(r, Ds, n.message, t);
            }
            break;
          case "nanoid":
            js(r, Fs, n.message, t);
        }
        return r;
      }
      function Bs(e, t) {
        return "escape" === t.patternStrategy ? function (e) {
          let t = "";
          for (let r = 0; r < e.length; r++) $s.has(e[r]) || (t += "\\"), t += e[r];
          return t;
        }(e) : e;
      }
      const $s = new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
      function qs(e, t, r, n) {
        e.format || e.anyOf?.some(e => e.format) ? (e.anyOf || (e.anyOf = []), e.format && (e.anyOf.push({
          format: e.format,
          ...(e.errorMessage && n.errorMessages && {
            errorMessage: {
              format: e.errorMessage.format
            }
          })
        }), delete e.format, e.errorMessage && (delete e.errorMessage.format, 0 === Object.keys(e.errorMessage).length && delete e.errorMessage)), e.anyOf.push({
          format: t,
          ...(r && n.errorMessages && {
            errorMessage: {
              format: r
            }
          })
        })) : Ss(e, "format", t, r, n);
      }
      function js(e, t, r, n) {
        e.pattern || e.allOf?.some(e => e.pattern) ? (e.allOf || (e.allOf = []), e.pattern && (e.allOf.push({
          pattern: e.pattern,
          ...(e.errorMessage && n.errorMessages && {
            errorMessage: {
              pattern: e.errorMessage.pattern
            }
          })
        }), delete e.pattern, e.errorMessage && (delete e.errorMessage.pattern, 0 === Object.keys(e.errorMessage).length && delete e.errorMessage)), e.allOf.push({
          pattern: Js(t, n),
          ...(r && n.errorMessages && {
            errorMessage: {
              pattern: r
            }
          })
        })) : Ss(e, "pattern", Js(t, n), r, n);
      }
      function Js(e, t) {
        if (!t.applyRegexFlags || !e.flags) return e.source;
        const r = e.flags.includes("i"),
          n = e.flags.includes("m"),
          o = e.flags.includes("s"),
          s = r ? e.source.toLowerCase() : e.source;
        let i = "",
          a = !1,
          l = !1,
          c = !1;
        for (let e = 0; e < s.length; e++) if (a) i += s[e], a = !1;else {
          if (r) if (l) {
            if (s[e].match(/[a-z]/)) {
              c ? (i += s[e], i += `${s[e - 2]}-${s[e]}`.toUpperCase(), c = !1) : "-" === s[e + 1] && s[e + 2]?.match(/[a-z]/) ? (i += s[e], c = !0) : i += `${s[e]}${s[e].toUpperCase()}`;
              continue;
            }
          } else if (s[e].match(/[a-z]/)) {
            i += `[${s[e]}${s[e].toUpperCase()}]`;
            continue;
          }
          if (n) {
            if ("^" === s[e]) {
              i += "(^|(?<=[\r\n]))";
              continue;
            }
            if ("$" === s[e]) {
              i += "($|(?=[\r\n]))";
              continue;
            }
          }
          o && "." === s[e] ? i += l ? `${s[e]}\r\n` : `[${s[e]}\r\n]` : (i += s[e], "\\" === s[e] ? a = !0 : l && "]" === s[e] ? l = !1 : l || "[" !== s[e] || (l = !0));
        }
        try {
          new RegExp(i);
        } catch {
          return console.warn(`Could not convert regex pattern at ${t.currentPath.join("/")} to a flag-independent form! Falling back to the flag-ignorant source`), e.source;
        }
        return i;
      }
      function zs(e, t) {
        if ("openAi" === t.target && console.warn("Warning: OpenAI may not support records in schemas! Try an array of key-value pairs instead."), "openApi3" === t.target && e.keyType?._def.typeName === ys.kY.ZodEnum) return {
          type: "object",
          required: e.keyType._def.values,
          properties: e.keyType._def.values.reduce((r, n) => ({
            ...r,
            [n]: Ks(e.valueType._def, {
              ...t,
              currentPath: [...t.currentPath, "properties", n]
            }) ?? {}
          }), {}),
          additionalProperties: t.rejectedAdditionalProperties
        };
        const r = {
          type: "object",
          additionalProperties: Ks(e.valueType._def, {
            ...t,
            currentPath: [...t.currentPath, "additionalProperties"]
          }) ?? t.allowedAdditionalProperties
        };
        if ("openApi3" === t.target) return r;
        if (e.keyType?._def.typeName === ys.kY.ZodString && e.keyType._def.checks?.length) {
          const {
            type: n,
            ...o
          } = Us(e.keyType._def, t);
          return {
            ...r,
            propertyNames: o
          };
        }
        if (e.keyType?._def.typeName === ys.kY.ZodEnum) return {
          ...r,
          propertyNames: {
            enum: e.keyType._def.values
          }
        };
        if (e.keyType?._def.typeName === ys.kY.ZodBranded && e.keyType._def.type._def.typeName === ys.kY.ZodString && e.keyType._def.type._def.checks?.length) {
          const {
            type: n,
            ...o
          } = xs(e.keyType._def, t);
          return {
            ...r,
            propertyNames: o
          };
        }
        return r;
      }
      const Hs = {
        ZodString: "string",
        ZodNumber: "number",
        ZodBigInt: "integer",
        ZodBoolean: "boolean",
        ZodNull: "null"
      };
      const Ws = (e, t) => {
        const r = (e.options instanceof Map ? Array.from(e.options.values()) : e.options).map((e, r) => Ks(e._def, {
          ...t,
          currentPath: [...t.currentPath, "anyOf", `${r}`]
        })).filter(e => !!e && (!t.strictUnions || "object" == typeof e && Object.keys(e).length > 0));
        return r.length ? {
          anyOf: r
        } : void 0;
      };
      function Gs(e, t) {
        const r = "openAi" === t.target,
          n = {
            type: "object",
            properties: {}
          },
          o = [],
          s = e.shape();
        for (const e in s) {
          let i = s[e];
          if (void 0 === i || void 0 === i._def) continue;
          let a = Ys(i);
          a && r && (i instanceof ys.Ii && (i = i._def.innerType), i.isNullable() || (i = i.nullable()), a = !1);
          const l = Ks(i._def, {
            ...t,
            currentPath: [...t.currentPath, "properties", e],
            propertyPath: [...t.currentPath, "properties", e]
          });
          void 0 !== l && (n.properties[e] = l, a || o.push(e));
        }
        o.length && (n.required = o);
        const i = function (e, t) {
          if ("ZodNever" !== e.catchall._def.typeName) return Ks(e.catchall._def, {
            ...t,
            currentPath: [...t.currentPath, "additionalProperties"]
          });
          switch (e.unknownKeys) {
            case "passthrough":
              return t.allowedAdditionalProperties;
            case "strict":
              return t.rejectedAdditionalProperties;
            case "strip":
              return "strict" === t.removeAdditionalStrategy ? t.allowedAdditionalProperties : t.rejectedAdditionalProperties;
          }
        }(e, t);
        return void 0 !== i && (n.additionalProperties = i), n;
      }
      function Ys(e) {
        try {
          return e.isOptional();
        } catch {
          return !0;
        }
      }
      const Vs = (e, t, r) => {
        switch (t) {
          case ys.kY.ZodString:
            return Us(e, r);
          case ys.kY.ZodNumber:
            return function (e, t) {
              const r = {
                type: "number"
              };
              if (!e.checks) return r;
              for (const n of e.checks) switch (n.kind) {
                case "int":
                  r.type = "integer", _s(r, "type", n.message, t);
                  break;
                case "min":
                  "jsonSchema7" === t.target ? n.inclusive ? Ss(r, "minimum", n.value, n.message, t) : Ss(r, "exclusiveMinimum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMinimum = !0), Ss(r, "minimum", n.value, n.message, t));
                  break;
                case "max":
                  "jsonSchema7" === t.target ? n.inclusive ? Ss(r, "maximum", n.value, n.message, t) : Ss(r, "exclusiveMaximum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMaximum = !0), Ss(r, "maximum", n.value, n.message, t));
                  break;
                case "multipleOf":
                  Ss(r, "multipleOf", n.value, n.message, t);
              }
              return r;
            }(e, r);
          case ys.kY.ZodObject:
            return Gs(e, r);
          case ys.kY.ZodBigInt:
            return function (e, t) {
              const r = {
                type: "integer",
                format: "int64"
              };
              if (!e.checks) return r;
              for (const n of e.checks) switch (n.kind) {
                case "min":
                  "jsonSchema7" === t.target ? n.inclusive ? Ss(r, "minimum", n.value, n.message, t) : Ss(r, "exclusiveMinimum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMinimum = !0), Ss(r, "minimum", n.value, n.message, t));
                  break;
                case "max":
                  "jsonSchema7" === t.target ? n.inclusive ? Ss(r, "maximum", n.value, n.message, t) : Ss(r, "exclusiveMaximum", n.value, n.message, t) : (n.inclusive || (r.exclusiveMaximum = !0), Ss(r, "maximum", n.value, n.message, t));
                  break;
                case "multipleOf":
                  Ss(r, "multipleOf", n.value, n.message, t);
              }
              return r;
            }(e, r);
          case ys.kY.ZodBoolean:
            return {
              type: "boolean"
            };
          case ys.kY.ZodDate:
            return ks(e, r);
          case ys.kY.ZodUndefined:
            return {
              not: {}
            };
          case ys.kY.ZodNull:
            return function (e) {
              return "openApi3" === e.target ? {
                enum: ["null"],
                nullable: !0
              } : {
                type: "null"
              };
            }(r);
          case ys.kY.ZodArray:
            return function (e, t) {
              const r = {
                type: "array"
              };
              return e.type?._def && e.type?._def?.typeName !== ys.kY.ZodAny && (r.items = Ks(e.type._def, {
                ...t,
                currentPath: [...t.currentPath, "items"]
              })), e.minLength && Ss(r, "minItems", e.minLength.value, e.minLength.message, t), e.maxLength && Ss(r, "maxItems", e.maxLength.value, e.maxLength.message, t), e.exactLength && (Ss(r, "minItems", e.exactLength.value, e.exactLength.message, t), Ss(r, "maxItems", e.exactLength.value, e.exactLength.message, t)), r;
            }(e, r);
          case ys.kY.ZodUnion:
          case ys.kY.ZodDiscriminatedUnion:
            return function (e, t) {
              if ("openApi3" === t.target) return Ws(e, t);
              const r = e.options instanceof Map ? Array.from(e.options.values()) : e.options;
              if (r.every(e => e._def.typeName in Hs && (!e._def.checks || !e._def.checks.length))) {
                const e = r.reduce((e, t) => {
                  const r = Hs[t._def.typeName];
                  return r && !e.includes(r) ? [...e, r] : e;
                }, []);
                return {
                  type: e.length > 1 ? e : e[0]
                };
              }
              if (r.every(e => "ZodLiteral" === e._def.typeName && !e.description)) {
                const e = r.reduce((e, t) => {
                  const r = typeof t._def.value;
                  switch (r) {
                    case "string":
                    case "number":
                    case "boolean":
                      return [...e, r];
                    case "bigint":
                      return [...e, "integer"];
                    case "object":
                      if (null === t._def.value) return [...e, "null"];
                    default:
                      return e;
                  }
                }, []);
                if (e.length === r.length) {
                  const t = e.filter((e, t, r) => r.indexOf(e) === t);
                  return {
                    type: t.length > 1 ? t : t[0],
                    enum: r.reduce((e, t) => e.includes(t._def.value) ? e : [...e, t._def.value], [])
                  };
                }
              } else if (r.every(e => "ZodEnum" === e._def.typeName)) return {
                type: "string",
                enum: r.reduce((e, t) => [...e, ...t._def.values.filter(t => !e.includes(t))], [])
              };
              return Ws(e, t);
            }(e, r);
          case ys.kY.ZodIntersection:
            return function (e, t) {
              const r = [Ks(e.left._def, {
                ...t,
                currentPath: [...t.currentPath, "allOf", "0"]
              }), Ks(e.right._def, {
                ...t,
                currentPath: [...t.currentPath, "allOf", "1"]
              })].filter(e => !!e);
              let n = "jsonSchema2019-09" === t.target ? {
                unevaluatedProperties: !1
              } : void 0;
              const o = [];
              return r.forEach(e => {
                if ((e => (!("type" in e) || "string" !== e.type) && "allOf" in e)(e)) o.push(...e.allOf), void 0 === e.unevaluatedProperties && (n = void 0);else {
                  let t = e;
                  if ("additionalProperties" in e && !1 === e.additionalProperties) {
                    const {
                      additionalProperties: r,
                      ...n
                    } = e;
                    t = n;
                  } else n = void 0;
                  o.push(t);
                }
              }), o.length ? {
                allOf: o,
                ...n
              } : void 0;
            }(e, r);
          case ys.kY.ZodTuple:
            return function (e, t) {
              return e.rest ? {
                type: "array",
                minItems: e.items.length,
                items: e.items.map((e, r) => Ks(e._def, {
                  ...t,
                  currentPath: [...t.currentPath, "items", `${r}`]
                })).reduce((e, t) => void 0 === t ? e : [...e, t], []),
                additionalItems: Ks(e.rest._def, {
                  ...t,
                  currentPath: [...t.currentPath, "additionalItems"]
                })
              } : {
                type: "array",
                minItems: e.items.length,
                maxItems: e.items.length,
                items: e.items.map((e, r) => Ks(e._def, {
                  ...t,
                  currentPath: [...t.currentPath, "items", `${r}`]
                })).reduce((e, t) => void 0 === t ? e : [...e, t], [])
              };
            }(e, r);
          case ys.kY.ZodRecord:
            return zs(e, r);
          case ys.kY.ZodLiteral:
            return function (e, t) {
              const r = typeof e.value;
              return "bigint" !== r && "number" !== r && "boolean" !== r && "string" !== r ? {
                type: Array.isArray(e.value) ? "array" : "object"
              } : "openApi3" === t.target ? {
                type: "bigint" === r ? "integer" : r,
                enum: [e.value]
              } : {
                type: "bigint" === r ? "integer" : r,
                const: e.value
              };
            }(e, r);
          case ys.kY.ZodEnum:
            return function (e) {
              return {
                type: "string",
                enum: Array.from(e.values)
              };
            }(e);
          case ys.kY.ZodNativeEnum:
            return function (e) {
              const t = e.values,
                r = Object.keys(e.values).filter(e => "number" != typeof t[t[e]]).map(e => t[e]),
                n = Array.from(new Set(r.map(e => typeof e)));
              return {
                type: 1 === n.length ? "string" === n[0] ? "string" : "number" : ["string", "number"],
                enum: r
              };
            }(e);
          case ys.kY.ZodNullable:
            return function (e, t) {
              if (["ZodString", "ZodNumber", "ZodBigInt", "ZodBoolean", "ZodNull"].includes(e.innerType._def.typeName) && (!e.innerType._def.checks || !e.innerType._def.checks.length)) return "openApi3" === t.target ? {
                type: Hs[e.innerType._def.typeName],
                nullable: !0
              } : {
                type: [Hs[e.innerType._def.typeName], "null"]
              };
              if ("openApi3" === t.target) {
                const r = Ks(e.innerType._def, {
                  ...t,
                  currentPath: [...t.currentPath]
                });
                return r && "$ref" in r ? {
                  allOf: [r],
                  nullable: !0
                } : r && {
                  ...r,
                  nullable: !0
                };
              }
              const r = Ks(e.innerType._def, {
                ...t,
                currentPath: [...t.currentPath, "anyOf", "0"]
              });
              return r && {
                anyOf: [r, {
                  type: "null"
                }]
              };
            }(e, r);
          case ys.kY.ZodOptional:
            return ((e, t) => {
              if (t.currentPath.toString() === t.propertyPath?.toString()) return Ks(e.innerType._def, t);
              const r = Ks(e.innerType._def, {
                ...t,
                currentPath: [...t.currentPath, "anyOf", "1"]
              });
              return r ? {
                anyOf: [{
                  not: {}
                }, r]
              } : {};
            })(e, r);
          case ys.kY.ZodMap:
            return function (e, t) {
              return "record" === t.mapStrategy ? zs(e, t) : {
                type: "array",
                maxItems: 125,
                items: {
                  type: "array",
                  items: [Ks(e.keyType._def, {
                    ...t,
                    currentPath: [...t.currentPath, "items", "items", "0"]
                  }) || {}, Ks(e.valueType._def, {
                    ...t,
                    currentPath: [...t.currentPath, "items", "items", "1"]
                  }) || {}],
                  minItems: 2,
                  maxItems: 2
                }
              };
            }(e, r);
          case ys.kY.ZodSet:
            return function (e, t) {
              const r = {
                type: "array",
                uniqueItems: !0,
                items: Ks(e.valueType._def, {
                  ...t,
                  currentPath: [...t.currentPath, "items"]
                })
              };
              return e.minSize && Ss(r, "minItems", e.minSize.value, e.minSize.message, t), e.maxSize && Ss(r, "maxItems", e.maxSize.value, e.maxSize.message, t), r;
            }(e, r);
          case ys.kY.ZodLazy:
            return () => e.getter()._def;
          case ys.kY.ZodPromise:
            return function (e, t) {
              return Ks(e.type._def, t);
            }(e, r);
          case ys.kY.ZodNaN:
          case ys.kY.ZodNever:
            return {
              not: {}
            };
          case ys.kY.ZodEffects:
            return function (e, t) {
              return "input" === t.effectStrategy ? Ks(e.schema._def, t) : {};
            }(e, r);
          case ys.kY.ZodAny:
          case ys.kY.ZodUnknown:
            return {};
          case ys.kY.ZodDefault:
            return function (e, t) {
              return {
                ...Ks(e.innerType._def, t),
                default: e.defaultValue()
              };
            }(e, r);
          case ys.kY.ZodBranded:
            return xs(e, r);
          case ys.kY.ZodReadonly:
          case ys.kY.ZodCatch:
            return ((e, t) => Ks(e.innerType._def, t))(e, r);
          case ys.kY.ZodPipeline:
            return ((e, t) => {
              if ("input" === t.pipeStrategy) return Ks(e.in._def, t);
              if ("output" === t.pipeStrategy) return Ks(e.out._def, t);
              const r = Ks(e.in._def, {
                ...t,
                currentPath: [...t.currentPath, "allOf", "0"]
              });
              return {
                allOf: [r, Ks(e.out._def, {
                  ...t,
                  currentPath: [...t.currentPath, "allOf", r ? "1" : "0"]
                })].filter(e => void 0 !== e)
              };
            })(e, r);
          case ys.kY.ZodFunction:
          case ys.kY.ZodVoid:
          case ys.kY.ZodSymbol:
          default:
            return;
        }
      };
      function Ks(e, t, r = !1) {
        const n = t.seen.get(e);
        if (t.override) {
          const o = t.override?.(e, t, n, r);
          if (o !== vs) return o;
        }
        if (n && !r) {
          const e = Zs(n, t);
          if (void 0 !== e) return e;
        }
        const o = {
          def: e,
          path: t.currentPath,
          jsonSchema: void 0
        };
        t.seen.set(e, o);
        const s = Vs(e, e.typeName, t),
          i = "function" == typeof s ? Ks(s(), t) : s;
        if (i && Qs(e, t, i), t.postProcess) {
          const r = t.postProcess(i, e, t);
          return o.jsonSchema = i, r;
        }
        return o.jsonSchema = i, i;
      }
      const Zs = (e, t) => {
          switch (t.$refStrategy) {
            case "root":
              return {
                $ref: e.path.join("/")
              };
            case "relative":
              return {
                $ref: Xs(t.currentPath, e.path)
              };
            case "none":
            case "seen":
              return e.path.length < t.currentPath.length && e.path.every((e, r) => t.currentPath[r] === e) ? (console.warn(`Recursive reference detected at ${t.currentPath.join("/")}! Defaulting to any`), {}) : "seen" === t.$refStrategy ? {} : void 0;
          }
        },
        Xs = (e, t) => {
          let r = 0;
          for (; r < e.length && r < t.length && e[r] === t[r]; r++);
          return [(e.length - r).toString(), ...t.slice(r)].join("/");
        },
        Qs = (e, t, r) => (e.description && (r.description = e.description, t.markdownDescription && (r.markdownDescription = e.description)), r),
        ei = (e, t) => {
          const r = bs(t),
            n = "object" == typeof t && t.definitions ? Object.entries(t.definitions).reduce((e, [t, n]) => ({
              ...e,
              [t]: Ks(n._def, {
                ...r,
                currentPath: [...r.basePath, r.definitionPath, t]
              }, !0) ?? {}
            }), {}) : void 0,
            o = "string" == typeof t ? t : "title" === t?.nameStrategy ? void 0 : t?.name,
            s = Ks(e._def, void 0 === o ? r : {
              ...r,
              currentPath: [...r.basePath, r.definitionPath, o]
            }, !1) ?? {},
            i = "object" == typeof t && void 0 !== t.name && "title" === t.nameStrategy ? t.name : void 0;
          void 0 !== i && (s.title = i);
          const a = void 0 === o ? n ? {
            ...s,
            [r.definitionPath]: n
          } : s : {
            $ref: [...("relative" === r.$refStrategy ? [] : r.basePath), r.definitionPath, o].join("/"),
            [r.definitionPath]: {
              ...n,
              [o]: s
            }
          };
          return "jsonSchema7" === r.target ? a.$schema = "http://json-schema.org/draft-07/schema#" : "jsonSchema2019-09" !== r.target && "openAi" !== r.target || (a.$schema = "https://json-schema.org/draft/2019-09/schema#"), "openAi" === r.target && ("anyOf" in a || "oneOf" in a || "allOf" in a || "type" in a && Array.isArray(a.type)) && console.warn("Warning: OpenAI may not support schemas with unions as roots! Try wrapping it in an object property."), a;
        },
        ti = ei;