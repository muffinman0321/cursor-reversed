86344(e, t, r) {
      const {
          homedir: n
        } = r(48161),
        {
          sep: o,
          join: s
        } = r(76760),
        {
          createHash: i
        } = r(77598),
        {
          readFile: a
        } = r(51455),
        {
          IniSectionType: l
        } = r(42909),
        {
          normalizeProvider: c
        } = r(42997),
        {
          isValidHostLabel: u
        } = r(11255);
      class d extends Error {
        name = "ProviderError";
        tryNextLink;
        constructor(e, t = !0) {
          let r,
            n = !0;
          "boolean" == typeof t ? (r = void 0, n = t) : null != t && "object" == typeof t && (r = t.logger, n = t.tryNextLink ?? !0), super(e), this.tryNextLink = n, Object.setPrototypeOf(this, d.prototype), r?.debug?.(`@smithy/property-provider ${n ? "->" : "(!)"} ${e}`);
        }
        static from(e, t = !0) {
          return Object.assign(new this(e.message, t), e);
        }
      }
      class p extends d {
        name = "CredentialsProviderError";
        constructor(e, t = !0) {
          super(e, t), Object.setPrototypeOf(this, p.prototype);
        }
      }
      class h extends d {
        name = "TokenProviderError";
        constructor(e, t = !0) {
          super(e, t), Object.setPrototypeOf(this, h.prototype);
        }
      }
      const m = (...e) => async () => {
          if (0 === e.length) throw new d("No providers in chain");
          let t;
          for (const r of e) try {
            return await r();
          } catch (e) {
            if (t = e, e?.tryNextLink) continue;
            throw e;
          }
          throw t;
        },
        f = e => () => Promise.resolve(e),
        g = (e, t, r) => {
          let n,
            o,
            s,
            i = !1;
          const a = async () => {
            o || (o = e());
            try {
              n = await o, s = !0, i = !1;
            } finally {
              o = void 0;
            }
            return n;
          };
          return void 0 === t ? async e => (s && !e?.forceRefresh || (n = await a()), n) : async e => (s && !e?.forceRefresh || (n = await a()), i ? n : r && !r(n) ? (i = !0, n) : t(n) ? (await a(), n) : n);
        },
        y = (e, t, r) => {
          if (t in e) {
            if ("true" === e[t]) return !0;
            if ("false" === e[t]) return !1;
            throw new Error(`Cannot load ${r} "${t}". Expected "true" or "false", got ${e[t]}.`);
          }
        };
      var v;
      !function (e) {
        e.ENV = "env", e.CONFIG = "shared config entry";
      }(v || (v = {}));
      const w = {},
        b = () => {
          const {
            HOME: e,
            USERPROFILE: t,
            HOMEPATH: r,
            HOMEDRIVE: s = `C:${o}`
          } = process.env;
          if (e) return e;
          if (t) return t;
          if (r) return `${s}${r}`;
          const i = process && process.geteuid ? `${process.geteuid()}` : "DEFAULT";
          return w[i] || (w[i] = n()), w[i];
        },
        _ = "AWS_PROFILE",
        S = "default",
        x = e => e.profile || process.env[_] || S,
        k = e => {
          const t = i("sha1").update(e).digest("hex");
          return s(b(), ".aws", "sso", "cache", `${t}.json`);
        },
        T = {},
        E = ".",
        C = e => Object.entries(e).filter(([e]) => {
          const t = e.indexOf(E);
          return -1 !== t && Object.values(l).includes(e.substring(0, t));
        }).reduce((e, [t, r]) => {
          const n = t.indexOf(E);
          return e[t.substring(0, n) === l.PROFILE ? t.substring(n + 1) : t] = r, e;
        }, {
          ...(e.default && {
            default: e.default
          })
        }),
        I = () => process.env.AWS_CONFIG_FILE || s(b(), ".aws", "config"),
        A = () => process.env.AWS_SHARED_CREDENTIALS_FILE || s(b(), ".aws", "credentials"),
        P = /^([\w-]+)\s(["'])?([\w-@+.%:/]+)\2$/,
        M = ["__proto__", "profile __proto__"],
        R = e => {
          const t = {};
          let r, n;
          for (const o of e.split(/\r?\n/)) {
            const e = o.split(/(^|\s)[;#]/)[0].trim();
            if ("[" === e[0] && "]" === e[e.length - 1]) {
              r = void 0, n = void 0;
              const t = e.substring(1, e.length - 1),
                o = P.exec(t);
              if (o) {
                const [, e,, t] = o;
                Object.values(l).includes(e) && (r = [e, t].join(E));
              } else r = t;
              if (M.includes(t)) throw new Error(`Found invalid profile name "${t}"`);
            } else if (r) {
              const s = e.indexOf("=");
              if (![0, -1].includes(s)) {
                const [i, a] = [e.substring(0, s).trim(), e.substring(s + 1).trim()];
                if ("" === a) n = i;else {
                  n && o.trimStart() === o && (n = void 0), t[r] = t[r] || {};
                  const e = n ? [n, i].join(E) : i;
                  t[r][e] = a;
                }
              }
            }
          }
          return t;
        },
        O = {},
        D = {},
        N = (e, t) => void 0 !== D[e] ? D[e] : (O[e] && !t?.ignoreCache || (O[e] = a(e, "utf8")), O[e]),
        F = () => ({}),
        L = async (e = {}) => {
          const {
              filepath: t = A(),
              configFilepath: r = I()
            } = e,
            n = b();
          let o = t;
          t.startsWith("~/") && (o = s(n, t.slice(2)));
          let i = r;
          r.startsWith("~/") && (i = s(n, r.slice(2)));
          const a = await Promise.all([N(i, {
            ignoreCache: e.ignoreCache
          }).then(R).then(C).catch(F), N(o, {
            ignoreCache: e.ignoreCache
          }).then(R).catch(F)]);
          return {
            configFile: a[0],
            credentialsFile: a[1]
          };
        },
        U = e => Object.entries(e).filter(([e]) => e.startsWith(l.SSO_SESSION + E)).reduce((e, [t, r]) => ({
          ...e,
          [t.substring(t.indexOf(E) + 1)]: r
        }), {}),
        B = () => ({}),
        $ = {
          getFileRecord: () => D,
          interceptFile(e, t) {
            D[e] = Promise.resolve(t);
          },
          getTokenRecord: () => T,
          interceptToken(e, t) {
            T[e] = t;
          }
        };
      function q(e) {
        try {
          const t = new Set(Array.from(e.match(/([A-Z_]){3,}/g) ?? []));
          return t.delete("CONFIG"), t.delete("CONFIG_PREFIX_SEPARATOR"), t.delete("ENV"), [...t].join(", ");
        } catch (t) {
          return e;
        }
      }
      const j = e => "function" == typeof e ? async () => await e() : f(e),
        J = ({
          environmentVariableSelector: e,
          configFileSelector: t,
          default: r
        }, n = {}) => {
          const {
            signingName: o,
            logger: s
          } = n;
          return g(m((i = e, a = {
            signingName: o,
            logger: s
          }, async () => {
            try {
              const e = i(process.env, a);
              if (void 0 === e) throw new Error();
              return e;
            } catch (e) {
              throw new p(e.message || `Not found in ENV: ${q(i.toString())}`, {
                logger: a?.logger
              });
            }
          }), ((e, {
            preferredFile: t = "config",
            ...r
          } = {}) => async () => {
            const n = x(r),
              {
                configFile: o,
                credentialsFile: s
              } = await L(r),
              i = s[n] || {},
              a = o[n] || {},
              l = "config" === t ? {
                ...i,
                ...a
              } : {
                ...a,
                ...i
              };
            try {
              const r = e(l, "config" === t ? o : s);
              if (void 0 === r) throw new Error();
              return r;
            } catch (t) {
              throw new p(t.message || `Not found in config files w/ profile [${n}]: ${q(e.toString())}`, {
                logger: r.logger
              });
            }
          })(t, n), j(r)));
          var i, a;
        },
        z = "AWS_USE_DUALSTACK_ENDPOINT",
        H = "use_dualstack_endpoint",
        W = {
          environmentVariableSelector: e => y(e, z, v.ENV),
          configFileSelector: e => y(e, H, v.CONFIG),
          default: !1
        },
        G = {
          environmentVariableSelector: e => y(e, z, v.ENV),
          configFileSelector: e => y(e, H, v.CONFIG),
          default: void 0
        },
        Y = "AWS_USE_FIPS_ENDPOINT",
        V = "use_fips_endpoint",
        K = {
          environmentVariableSelector: e => y(e, Y, v.ENV),
          configFileSelector: e => y(e, V, v.CONFIG),
          default: !1
        },
        Z = {
          environmentVariableSelector: e => y(e, Y, v.ENV),
          configFileSelector: e => y(e, V, v.CONFIG),
          default: void 0
        },
        X = "AWS_REGION",
        Q = "AWS_DEFAULT_REGION",
        ee = ["in-region", "cross-region", "mobile", "standard", "legacy"],
        te = "x-aws-ec2-metadata-token",
        re = "x-aws-ec2-metadata-token-ttl-seconds";
      let ne = 0;
      const oe = async () => {
          if (!(process.env.AWS_EC2_METADATA_DISABLED || Date.now() < ne)) try {
            const e = ie(),
              t = (await ae({
                ...e,
                path: "/latest/api/token",
                method: "PUT",
                headers: {
                  [re]: "21600"
                }
              })).toString();
            return (await ae({
              ...e,
              path: "/latest/meta-data/placement/region",
              method: "GET",
              headers: {
                [te]: t
              }
            })).toString().trim() || se();
          } catch {
            return se();
          }
        },
        se = () => {
          ne = Date.now() + 6e4;
        },
        ie = () => {
          const e = process.env.AWS_EC2_METADATA_SERVICE_ENDPOINT;
          if (e) {
            const t = new URL(e);
            return {
              hostname: t.hostname.replace(/^\[(.+)]$/, "$1"),
              port: t.port ? Number(t.port) : void 0
            };
          }
          return "IPv6" === process.env.AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE ? {
            hostname: "fd00:ec2::254"
          } : {
            hostname: "169.254.169.254"
          };
        },
        ae = async e => {
          const {
            request: t
          } = r(37067);
          return new Promise((r, n) => {
            const o = t({
              hostname: e.hostname,
              port: e.port,
              path: e.path,
              method: e.method,
              headers: e.headers,
              timeout: 1e3,
              signal: AbortSignal.timeout(1e3)
            });
            o.on("error", e => {
              n(e), o.destroy();
            }), o.on("timeout", () => {
              n(new Error("TimeoutError from instance metadata service")), o.destroy();
            }), o.on("response", e => {
              const {
                statusCode: t = 400
              } = e;
              if (t < 200 || t >= 300) return n(Object.assign(new Error("Error response received from instance metadata service"), {
                statusCode: t
              })), void o.destroy();
              const s = [];
              e.on("data", e => s.push(e)), e.on("end", () => {
                r(Buffer.concat(s)), o.destroy();
              });
            }), o.end();
          });
        },
        le = "AWS_REGION",
        ce = "region",
        ue = {
          environmentVariableSelector: e => e[le],
          configFileSelector: e => e[ce],
          default: async () => {
            const e = await oe();
            if (e) return e;
            throw new Error("Region is missing");
          }
        },
        de = new Set(),
        pe = e => "string" == typeof e && (e.startsWith("fips-") || e.endsWith("-fips")),
        he = (e = [], {
          useFipsEndpoint: t,
          useDualstackEndpoint: r
        }) => e.find(({
          tags: e
        }) => t === e.includes("fips") && r === e.includes("dualstack"))?.hostname,
        me = {
          environmentVariableSelector: e => e.AWS_DEFAULTS_MODE,
          configFileSelector: e => e.defaults_mode,
          default: "legacy"
        },
        fe = async e => {
          if (e) {
            const t = "function" == typeof e ? await e() : e,
              r = await ge();
            return r ? t === r ? "in-region" : "cross-region" : "standard";
          }
          return "standard";
        },
        ge = async () => process.env.AWS_EXECUTION_ENV && (process.env[X] || process.env[Q]) ? process.env[X] ?? process.env[Q] : oe();
      t.CONFIG_PREFIX_SEPARATOR = E, t.NODE_REGION_CONFIG_FILE_OPTIONS = {
        preferredFile: "credentials"
      }, t.NODE_REGION_CONFIG_OPTIONS = ue, t.ProviderError = d, t.REGION_ENV_NAME = le, t.REGION_INI_NAME = ce, t.SelectorType = v, t.booleanSelector = y, t.loadConfig = J, t.resolveRegionConfig = e => {
        const {
          region: t,
          useFipsEndpoint: r
        } = e;
        if (!t) throw new Error("Region is missing");
        return Object.assign(e, {
          region: async () => {
            const e = (e => pe(e) ? ["fips-aws-global", "aws-fips"].includes(e) ? "us-east-1" : e.replace(/fips-(dkr-|prod-)?|-fips/, "") : e)("function" == typeof t ? await t() : t);
            return ((e, t = u) => {
              if (de.has(e) || t(e)) de.add(e);else {
                if ("*" !== e) throw new Error(`Region not accepted: region="${e}" is not a valid hostname component.`);
                console.warn('@smithy/config-resolver WARN - Please use the caller region instead of "*". See "sigv4a" in https://github.com/aws/aws-sdk-js-v3/blob/main/supplemental-docs/CLIENTS.md.');
              }
            })(e), e;
          },
          useFipsEndpoint: async () => {
            const e = "string" == typeof t ? t : await t();
            return !!pe(e) || ("function" != typeof r ? Promise.resolve(!!r) : r());
          }
        });
      };
    },
    29400(e, t, r) {
      const {
          CONFIG_PREFIX_SEPARATOR: n,
          booleanSelector: o,
          SelectorType: s,
          loadConfig: i
        } = r(86344),
        {
          toEndpointV1: a,
          getSmithyContext: l,
          normalizeProvider: c,
          isValidHostLabel: u,
          hasOwn: d
        } = r(11255);
      t.isValidHostLabel = u, t.toEndpointV1 = a;
      const {
          EndpointURLScheme: p
        } = r(42909),
        h = "AWS_ENDPOINT_URL",
        m = "endpoint_url",
        f = {
          environmentVariableSelector: e => o(e, "AWS_IGNORE_CONFIGURED_ENDPOINT_URLS", s.ENV),
          configFileSelector: e => o(e, "ignore_configured_endpoint_urls", s.CONFIG),
          default: !1
        },
        g = async e => {
          if (!(await i(f)())) return i((e => ({
            environmentVariableSelector: t => {
              const r = e.split(" ").map(e => e.toUpperCase()),
                n = t[[h, ...r].join("_")];
              if (n) return n;
              return t[h] || void 0;
            },
            configFileSelector: (t, r) => {
              if (t.services) {
                const o = ["services", t.services].join(n);
                if (!r || !r[o]) throw new Error(`The services section "${t.services}" specified in the profile is not present in the shared configuration file.`);
                const s = r[o][[e.split(" ").map(e => e.toLowerCase()).join("_"), m].join(n)];
                if (s) return s;
              }
              const o = t[m];
              if (o) return o;
            },
            default: void 0
          }))(e ?? ""))();
        },
        y = /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/,
        v = /(\d+\.){3}\d+/,
        w = /\.\./,
        b = e => y.test(e) && !v.test(e) && !w.test(e),
        _ = e => {
          const [t, r, n,,, o] = e.split(":"),
            s = "arn" === t && e.split(":").length >= 6,
            i = Boolean(s && r && n && o);
          if (s && !i) throw new Error(`Invalid ARN: ${e} was an invalid ARN.`);
          return i;
        },
        S = (e, t, r, n = !1) => {
          const o = async () => {
            let o;
            if (n) {
              const n = r.clientContextParams,
                s = n?.[e];
              o = s ?? r[e] ?? r[t];
            } else o = r[e] ?? r[t];
            return "function" == typeof o ? o() : o;
          };
          return "credentialScope" === e || "CredentialScope" === t ? async () => {
            const e = "function" == typeof r.credentials ? await r.credentials() : r.credentials;
            return e?.credentialScope ?? e?.CredentialScope;
          } : "accountId" === e || "AccountId" === t ? async () => {
            const e = "function" == typeof r.credentials ? await r.credentials() : r.credentials;
            return e?.accountId ?? e?.AccountId;
          } : "endpoint" === e || "endpoint" === t ? async () => {
            if (!1 === r.isCustomEndpoint) return;
            const e = await o();
            if (e && "object" == typeof e) {
              if ("url" in e) return e.url.href;
              if ("hostname" in e) {
                const {
                  protocol: t,
                  hostname: r,
                  port: n,
                  path: o
                } = e;
                return `${t}//${r}${n ? ":" + n : ""}${o}`;
              }
            }
            return e;
          } : o;
        };
      function x(e) {
        return async (t, r, n, o) => {
          if (!n.isCustomEndpoint && !n.ignoreConfiguredEndpointUrls) {
            let t;
            t = n.serviceConfiguredEndpoint ? await n.serviceConfiguredEndpoint() : await e(n.serviceId), t && (n.endpoint = () => Promise.resolve(a(t)), n.isCustomEndpoint = !0, o?.logger?.debug?.(`@smithy/core/endpoints - resolved endpoint from config: ${t}`));
          }
          const s = await k(t, r, n);
          if ("function" != typeof n.endpointProvider) throw new Error("config.endpointProvider is not set.");
          const i = n.endpointProvider(s, o);
          if (n.isCustomEndpoint && n.endpoint) {
            const e = await n.endpoint();
            if (e?.headers) {
              i.headers ??= {};
              for (const [t, r] of Object.entries(e.headers)) i.headers[t] = Array.isArray(r) ? r : [r];
            }
          }
          return i;
        };
      }
      const k = async (e, t, r) => {
        const n = {},
          o = t?.getEndpointParameterInstructions?.() || {};
        for (const [t, s] of Object.entries(o)) switch (s.type) {
          case "staticContextParams":
            n[t] = s.value;
            break;
          case "contextParams":
            n[t] = e[s.name];
            break;
          case "clientContextParams":
          case "builtInParams":
            n[t] = await S(s.name, t, r, "builtInParams" !== s.type)();
            break;
          case "operationContextParams":
            n[t] = s.get(e);
            break;
          default:
            throw new Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(s));
        }
        return 0 === Object.keys(o).length && Object.assign(n, r), "s3" === String(r.serviceId).toLowerCase() && (await (async e => {
          const t = e?.Bucket || "";
          if ("string" == typeof e.Bucket && (e.Bucket = t.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"))), _(t)) {
            if (!0 === e.ForcePathStyle) throw new Error("Path-style addressing cannot be used with ARN buckets");
          } else (!b(t) || -1 !== t.indexOf(".") && !String(e.Endpoint).startsWith("http:") || t.toLowerCase() !== t || t.length < 3) && (e.ForcePathStyle = !0);
          return e.DisableMultiRegionAccessPoints && (e.disableMultiRegionAccessPoints = !0, e.DisableMRAP = !0), e;
        })(n)), n;
      };
      function T(e) {
        const t = x(e);
        return ({
          config: e,
          instructions: r
        }) => (n, o) => async s => {
          e.isCustomEndpoint && function (e, t, r) {
            e.__smithy_context ? e.__smithy_context.features || (e.__smithy_context.features = {}) : e.__smithy_context = {
              features: {}
            }, e.__smithy_context.features[t] = r;
          }(o, "ENDPOINT_OVERRIDE", "N");
          const i = await t(s.input, {
            getEndpointParameterInstructions: () => r
          }, {
            ...e
          }, o);
          o.endpointV2 = i, o.authSchemes = i.properties?.authSchemes;
          const a = o.authSchemes?.[0];
          if (a) {
            o.signing_region = a.signingRegion, o.signing_service = a.signingName;
            const e = l(o),
              t = e?.selectedHttpAuthScheme?.httpAuthOption;
            t && (t.signingProperties = Object.assign(t.signingProperties || {}, {
              signing_region: a.signingRegion,
              signingRegion: a.signingRegion,
              signing_service: a.signingName,
              signingName: a.signingName,
              signingRegionSet: a.signingRegionSet
            }, a.properties));
          }
          return n({
            ...s
          });
        };
      }
      const E = {
        step: "serialize",
        tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
        name: "endpointV2Middleware",
        override: !0,
        relation: "before",
        toMiddleware: "serializerMiddleware"
      };
      class C {
        nodes;
        root;
        conditions;
        results;
        constructor(e, t, r, n) {
          this.nodes = e, this.root = t, this.conditions = r, this.results = n;
        }
        static from(e, t, r, n) {
          return new C(e, t, r, n);
        }
      }
      class I extends Error {
        constructor(e) {
          super(e), this.name = "EndpointError";
        }
      }
      const A = "endpoints";
      function P(e) {
        return "object" != typeof e || null == e ? e : "ref" in e ? `$${P(e.ref)}` : "fn" in e ? `${e.fn}(${(e.argv || []).map(P).join(", ")})` : JSON.stringify(e, null, 2);
      }
      const M = {};
      const R = (e, t) => (e => {
        const t = e.split("."),
          r = [];
        for (const n of t) {
          const t = n.indexOf("[");
          if (-1 !== t) {
            if (n.indexOf("]") !== n.length - 1) throw new I(`Path: '${e}' does not end with ']'`);
            const o = n.slice(t + 1, -1);
            if (Number.isNaN(parseInt(o))) throw new I(`Invalid array index: '${o}' in path: '${e}'`);
            0 !== t && r.push(n.slice(0, t)), r.push(o);
          } else r.push(n);
        }
        return r;
      })(t).reduce((r, n) => {
        if ("object" != typeof r) throw new I(`Index '${n}' in '${t}' not found in '${JSON.stringify(e)}'`);
        if (Array.isArray(r)) {
          const e = parseInt(n);
          return r[e < 0 ? r.length + e : e];
        }
        return r[n];
      }, e);
      const O = new RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$"),
        D = e => O.test(e) || e.startsWith("[") && e.endsWith("]"),
        N = {
          [p.HTTP]: 80,
          [p.HTTPS]: 443
        };
      const F = {
          booleanEquals: (e, t) => e === t,
          coalesce: function (...e) {
            for (const t of e) if (null != t) return t;
          },
          getAttr: R,
          isSet: e => null != e,
          isValidHostLabel: u,
          ite: function (e, t, r) {
            return e ? t : r;
          },
          not: e => !e,
          parseURL: e => {
            const t = (() => {
              try {
                if (e instanceof URL) return e;
                if ("object" == typeof e && "hostname" in e) {
                  const {
                      hostname: t,
                      port: r,
                      protocol: n = "",
                      path: o = "",
                      query: s = {}
                    } = e,
                    i = new URL(`${n}//${t}${r ? `:${r}` : ""}${o}`);
                  return i.search = Object.entries(s).map(([e, t]) => `${e}=${t}`).join("&"), i;
                }
                return new URL(e);
              } catch (e) {
                return null;
              }
            })();
            if (!t) return console.error(`Unable to parse ${JSON.stringify(e)} as a whatwg URL.`), null;
            const r = t.href,
              {
                host: n,
                hostname: o,
                pathname: s,
                protocol: i,
                search: a
              } = t;
            if (a) return null;
            const l = i.slice(0, -1);
            if (!Object.values(p).includes(l)) return null;
            const c = D(o);
            return {
              scheme: l,
              authority: `${n}${r.includes(`${n}:${N[l]}`) || "string" == typeof e && e.includes(`${n}:${N[l]}`) ? `:${N[l]}` : ""}`,
              path: s,
              normalizedPath: s.endsWith("/") ? s : `${s}/`,
              isIp: c
            };
          },
          split: function (e, t, r) {
            if (1 === r) return [e];
            if ("" === e) return [""];
            const n = e.split(t);
            return 0 === r ? n : n.slice(0, r - 1).concat(n.slice(1).join(t));
          },
          stringEquals: (e, t) => e === t,
          substring: (e, t, r, n) => null == e || t >= r || e.length < r || /[^\u0000-\u007f]/.test(e) ? null : n ? e.substring(e.length - r, e.length - t) : e.substring(t, r),
          uriEncode: e => encodeURIComponent(e).replace(/[!*'()]/g, e => `%${e.charCodeAt(0).toString(16).toUpperCase()}`)
        },
        L = (e, t) => {
          const r = [],
            {
              referenceRecord: n,
              endpointParams: o
            } = t;
          let s = 0;
          for (; s < e.length;) {
            const t = e.indexOf("{", s);
            if (-1 === t) {
              r.push(e.slice(s));
              break;
            }
            r.push(e.slice(s, t));
            const i = e.indexOf("}", t);
            if (-1 === i) {
              r.push(e.slice(t));
              break;
            }
            "{" === e[t + 1] && "}" === e[i + 1] && (r.push(e.slice(t + 1, i)), s = i + 2);
            const a = e.substring(t + 1, i);
            if (a.includes("#")) {
              const [e, t] = a.split("#");
              r.push(R(n[e] ?? o[e], t));
            } else r.push(n[a] ?? o[a]);
            s = i + 1;
          }
          return r.join("");
        },
        U = (e, t, r) => {
          if ("string" == typeof e) return L(e, r);
          if (e.fn) return $.callFunction(e, r);
          if (e.ref) return (({
            ref: e
          }, t) => t.referenceRecord[e] ?? t.endpointParams[e])(e, r);
          throw new I(`'${t}': ${String(e)} is not a string, function or reference.`);
        },
        B = ({
          fn: e,
          argv: t
        }, r) => {
          const n = Array(t.length);
          for (let e = 0; e < n.length; ++e) {
            const o = t[e];
            n[e] = "boolean" == typeof o || "number" == typeof o ? o : $.evaluateExpression(o, "arg", r);
          }
          const o = e.indexOf(".");
          if (-1 !== o) {
            const t = M[e.slice(0, o)],
              r = t?.[e.slice(o + 1)];
            if ("function" == typeof r) return r(...n);
          }
          const s = F[e];
          if ("function" == typeof s) return s(...n);
          throw new Error(`function ${e} not loaded in endpointFunctions.`);
        },
        $ = {
          evaluateExpression: U,
          callFunction: B
        },
        q = (e, t) => {
          const {
            assign: r
          } = e;
          if (r && r in t.referenceRecord) throw new I(`'${r}' is already defined in Reference Record.`);
          const n = B(e, t);
          t.logger?.debug?.(`${A} evaluateCondition: ${P(e)} = ${P(n)}`);
          const o = "" === n || !!n;
          return null != r ? {
            result: o,
            toAssign: {
              name: r,
              value: n
            }
          } : {
            result: o
          };
        },
        j = (e, t) => Object.entries(e ?? {}).reduce((e, [r, n]) => (e[r] = n.map(e => {
          const n = U(e, "Header value entry", t);
          if ("string" != typeof n) throw new I(`Header '${r}' value '${n}' is not a string`);
          return n;
        }), e), {}),
        J = (e, t) => Object.entries(e).reduce((e, [r, n]) => (e[r] = H.getEndpointProperty(n, t), e), {}),
        z = (e, t) => {
          if (Array.isArray(e)) return e.map(e => z(e, t));
          switch (typeof e) {
            case "string":
              return L(e, t);
            case "object":
              if (null === e) throw new I(`Unexpected endpoint property: ${e}`);
              return H.getEndpointProperties(e, t);
            case "boolean":
              return e;
            default:
              throw new I("Unexpected endpoint property type: " + typeof e);
          }
        },
        H = {
          getEndpointProperty: z,
          getEndpointProperties: J
        },
        W = (e, t) => {
          const r = U(e, "Endpoint URL", t);
          if ("string" == typeof r) try {
            return new URL(r);
          } catch (e) {
            throw console.error(`Failed to construct URL with ${r}`, e), e;
          }
          throw new I("Endpoint URL must be a string, got " + typeof r);
        },
        G = 1e8,
        Y = (e = [], t) => {
          const r = {},
            n = {
              ...t,
              referenceRecord: {
                ...t.referenceRecord
              }
            };
          let o = !1;
          for (const s of e) {
            const {
              result: e,
              toAssign: i
            } = q(s, n);
            if (!e) return {
              result: e
            };
            i && (o = !0, r[i.name] = i.value, n.referenceRecord[i.name] = i.value, t.logger?.debug?.(`${A} assign: ${i.name} := ${P(i.value)}`));
          }
          return o ? {
            result: !0,
            referenceRecord: r
          } : {
            result: !0
          };
        },
        V = (e, t) => {
          const {
              conditions: r,
              endpoint: n
            } = e,
            {
              result: o,
              referenceRecord: s
            } = Y(r, t);
          if (!o) return;
          const i = s ? {
              ...t,
              referenceRecord: {
                ...t.referenceRecord,
                ...s
              }
            } : t,
            {
              url: a,
              properties: l,
              headers: c
            } = n;
          t.logger?.debug?.(`${A} Resolving endpoint from template: ${P(n)}`);
          const u = {
            url: W(a, i)
          };
          return null != c && (u.headers = j(c, i)), null != l && (u.properties = J(l, i)), u;
        },
        K = (e, t) => {
          const {
              conditions: r,
              error: n
            } = e,
            {
              result: o,
              referenceRecord: s
            } = Y(r, t);
          if (!o) return;
          const i = s ? {
            ...t,
            referenceRecord: {
              ...t.referenceRecord,
              ...s
            }
          } : t;
          throw new I(U(n, "Error", i));
        },
        Z = (e, t) => {
          for (const r of e) if ("endpoint" === r.type) {
            const e = V(r, t);
            if (e) return e;
          } else if ("error" === r.type) K(r, t);else {
            if ("tree" !== r.type) throw new I(`Unknown endpoint rule: ${r}`);
            {
              const e = X.evaluateTreeRule(r, t);
              if (e) return e;
            }
          }
          throw new I("Rules evaluation failed");
        },
        X = {
          evaluateRules: Z,
          evaluateTreeRule: (e, t) => {
            const {
                conditions: r,
                rules: n
              } = e,
              {
                result: o,
                referenceRecord: s
              } = Y(r, t);
            if (!o) return;
            const i = s ? {
              ...t,
              referenceRecord: {
                ...t.referenceRecord,
                ...s
              }
            } : t;
            return X.evaluateRules(n, i);
          }
        },
        Q = x(g),
        ee = function (e) {
          return t => {
            const r = t.tls ?? !0,
              {
                endpoint: n,
                useDualstackEndpoint: o,
                useFipsEndpoint: s
              } = t,
              i = null != n ? async () => a(await c(n)()) : void 0,
              l = !!n,
              u = Object.assign(t, {
                endpoint: i,
                tls: r,
                isCustomEndpoint: l,
                useDualstackEndpoint: c(o ?? !1),
                useFipsEndpoint: c(s ?? !1),
                ignoreConfiguredEndpointUrls: !!t.ignoreConfiguredEndpointUrls
              });
            let d;
            return u.serviceConfiguredEndpoint = async () => (t.serviceId && !d && (d = e(t.serviceId)), d), u;
          };
        }(g),
        te = T(g),
        re = function (e) {
          const t = T(e);
          return (e, r) => ({
            applyToStack: n => {
              n.addRelativeTo(t({
                config: e,
                instructions: r
              }), E);
            }
          });
        }(g);
      t.EndpointError = I, t.customEndpointFunctions = M, t.isIpAddress = D, t.resolveEndpoint = (e, t) => {
        const {
            endpointParams: r,
            logger: n
          } = t,
          {
            parameters: o,
            rules: s
          } = e;
        t.logger?.debug?.(`${A} Initial EndpointParams: ${P(r)}`);
        for (const e in o) {
          if (!d(o, e)) continue;
          const t = o[e],
            n = r[e];
          if (null != n || null == t.default) {
            if (t.required && null == n) throw new I(`Missing required parameter: '${e}'`);
          } else r[e] = t.default;
        }
        const i = Z(s, {
          endpointParams: r,
          logger: n,
          referenceRecord: {}
        });
        return t.logger?.debug?.(`${A} Resolved endpoint: ${P(i)}`), i;
      };
    }