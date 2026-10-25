86344(e, t, r) {
      const {
          homedir: n
        } = r(48161),
        {
          sep: s,
          join: o
        } = r(76760),
        {
          createHash: i
        } = r(77598),
        {
          readFile: a
        } = r(51455),
        {
          IniSectionType: c
        } = r(42909),
        {
          normalizeProvider: l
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
      class m extends d {
        name = "TokenProviderError";
        constructor(e, t = !0) {
          super(e, t), Object.setPrototypeOf(this, m.prototype);
        }
      }
      const h = (...e) => async () => {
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
            s,
            o,
            i = !1;
          const a = async () => {
            s || (s = e());
            try {
              n = await s, o = !0, i = !1;
            } finally {
              s = void 0;
            }
            return n;
          };
          return void 0 === t ? async e => (o && !e?.forceRefresh || (n = await a()), n) : async e => (o && !e?.forceRefresh || (n = await a()), i ? n : r && !r(n) ? (i = !0, n) : t(n) ? (await a(), n) : n);
        },
        y = (e, t, r) => {
          if (t in e) {
            if ("true" === e[t]) return !0;
            if ("false" === e[t]) return !1;
            throw new Error(`Cannot load ${r} "${t}". Expected "true" or "false", got ${e[t]}.`);
          }
        };
      var w;
      !function (e) {
        e.ENV = "env", e.CONFIG = "shared config entry";
      }(w || (w = {}));
      const v = {},
        _ = () => {
          const {
            HOME: e,
            USERPROFILE: t,
            HOMEPATH: r,
            HOMEDRIVE: o = `C:${s}`
          } = process.env;
          if (e) return e;
          if (t) return t;
          if (r) return `${o}${r}`;
          const i = process && process.geteuid ? `${process.geteuid()}` : "DEFAULT";
          return v[i] || (v[i] = n()), v[i];
        },
        b = "AWS_PROFILE",
        S = "default",
        k = e => e.profile || process.env[b] || S,
        x = e => {
          const t = i("sha1").update(e).digest("hex");
          return o(_(), ".aws", "sso", "cache", `${t}.json`);
        },
        E = {},
        I = ".",
        T = e => Object.entries(e).filter(([e]) => {
          const t = e.indexOf(I);
          return -1 !== t && Object.values(c).includes(e.substring(0, t));
        }).reduce((e, [t, r]) => {
          const n = t.indexOf(I);
          return e[t.substring(0, n) === c.PROFILE ? t.substring(n + 1) : t] = r, e;
        }, {
          ...(e.default && {
            default: e.default
          })
        }),
        C = () => process.env.AWS_CONFIG_FILE || o(_(), ".aws", "config"),
        P = () => process.env.AWS_SHARED_CREDENTIALS_FILE || o(_(), ".aws", "credentials"),
        A = /^([\w-]+)\s(["'])?([\w-@+.%:/]+)\2$/,
        R = ["__proto__", "profile __proto__"],
        M = e => {
          const t = {};
          let r, n;
          for (const s of e.split(/\r?\n/)) {
            const e = s.split(/(^|\s)[;#]/)[0].trim();
            if ("[" === e[0] && "]" === e[e.length - 1]) {
              r = void 0, n = void 0;
              const t = e.substring(1, e.length - 1),
                s = A.exec(t);
              if (s) {
                const [, e,, t] = s;
                Object.values(c).includes(e) && (r = [e, t].join(I));
              } else r = t;
              if (R.includes(t)) throw new Error(`Found invalid profile name "${t}"`);
            } else if (r) {
              const o = e.indexOf("=");
              if (![0, -1].includes(o)) {
                const [i, a] = [e.substring(0, o).trim(), e.substring(o + 1).trim()];
                if ("" === a) n = i;else {
                  n && s.trimStart() === s && (n = void 0), t[r] = t[r] || {};
                  const e = n ? [n, i].join(I) : i;
                  t[r][e] = a;
                }
              }
            }
          }
          return t;
        },
        J = {},
        O = {},
        B = (e, t) => void 0 !== O[e] ? O[e] : (J[e] && !t?.ignoreCache || (J[e] = a(e, "utf8")), J[e]),
        D = () => ({}),
        q = async (e = {}) => {
          const {
              filepath: t = P(),
              configFilepath: r = C()
            } = e,
            n = _();
          let s = t;
          t.startsWith("~/") && (s = o(n, t.slice(2)));
          let i = r;
          r.startsWith("~/") && (i = o(n, r.slice(2)));
          const a = await Promise.all([B(i, {
            ignoreCache: e.ignoreCache
          }).then(M).then(T).catch(D), B(s, {
            ignoreCache: e.ignoreCache
          }).then(M).catch(D)]);
          return {
            configFile: a[0],
            credentialsFile: a[1]
          };
        },
        N = e => Object.entries(e).filter(([e]) => e.startsWith(c.SSO_SESSION + I)).reduce((e, [t, r]) => ({
          ...e,
          [t.substring(t.indexOf(I) + 1)]: r
        }), {}),
        F = () => ({}),
        U = {
          getFileRecord: () => O,
          interceptFile(e, t) {
            O[e] = Promise.resolve(t);
          },
          getTokenRecord: () => E,
          interceptToken(e, t) {
            E[e] = t;
          }
        };
      function L(e) {
        try {
          const t = new Set(Array.from(e.match(/([A-Z_]){3,}/g) ?? []));
          return t.delete("CONFIG"), t.delete("CONFIG_PREFIX_SEPARATOR"), t.delete("ENV"), [...t].join(", ");
        } catch (t) {
          return e;
        }
      }
      const $ = e => "function" == typeof e ? async () => await e() : f(e),
        j = ({
          environmentVariableSelector: e,
          configFileSelector: t,
          default: r
        }, n = {}) => {
          const {
            signingName: s,
            logger: o
          } = n;
          return g(h((i = e, a = {
            signingName: s,
            logger: o
          }, async () => {
            try {
              const e = i(process.env, a);
              if (void 0 === e) throw new Error();
              return e;
            } catch (e) {
              throw new p(e.message || `Not found in ENV: ${L(i.toString())}`, {
                logger: a?.logger
              });
            }
          }), ((e, {
            preferredFile: t = "config",
            ...r
          } = {}) => async () => {
            const n = k(r),
              {
                configFile: s,
                credentialsFile: o
              } = await q(r),
              i = o[n] || {},
              a = s[n] || {},
              c = "config" === t ? {
                ...i,
                ...a
              } : {
                ...a,
                ...i
              };
            try {
              const r = e(c, "config" === t ? s : o);
              if (void 0 === r) throw new Error();
              return r;
            } catch (t) {
              throw new p(t.message || `Not found in config files w/ profile [${n}]: ${L(e.toString())}`, {
                logger: r.logger
              });
            }
          })(t, n), $(r)));
          var i, a;
        },
        G = "AWS_USE_DUALSTACK_ENDPOINT",
        z = "use_dualstack_endpoint",
        W = {
          environmentVariableSelector: e => y(e, G, w.ENV),
          configFileSelector: e => y(e, z, w.CONFIG),
          default: !1
        },
        H = {
          environmentVariableSelector: e => y(e, G, w.ENV),
          configFileSelector: e => y(e, z, w.CONFIG),
          default: void 0
        },
        K = "AWS_USE_FIPS_ENDPOINT",
        V = "use_fips_endpoint",
        Y = {
          environmentVariableSelector: e => y(e, K, w.ENV),
          configFileSelector: e => y(e, V, w.CONFIG),
          default: !1
        },
        Q = {
          environmentVariableSelector: e => y(e, K, w.ENV),
          configFileSelector: e => y(e, V, w.CONFIG),
          default: void 0
        },
        X = "AWS_REGION",
        Z = "AWS_DEFAULT_REGION",
        ee = ["in-region", "cross-region", "mobile", "standard", "legacy"],
        te = "x-aws-ec2-metadata-token",
        re = "x-aws-ec2-metadata-token-ttl-seconds";
      let ne = 0;
      const se = async () => {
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
            })).toString().trim() || oe();
          } catch {
            return oe();
          }
        },
        oe = () => {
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
            const s = t({
              hostname: e.hostname,
              port: e.port,
              path: e.path,
              method: e.method,
              headers: e.headers,
              timeout: 1e3,
              signal: AbortSignal.timeout(1e3)
            });
            s.on("error", e => {
              n(e), s.destroy();
            }), s.on("timeout", () => {
              n(new Error("TimeoutError from instance metadata service")), s.destroy();
            }), s.on("response", e => {
              const {
                statusCode: t = 400
              } = e;
              if (t < 200 || t >= 300) return n(Object.assign(new Error("Error response received from instance metadata service"), {
                statusCode: t
              })), void s.destroy();
              const o = [];
              e.on("data", e => o.push(e)), e.on("end", () => {
                r(Buffer.concat(o)), s.destroy();
              });
            }), s.end();
          });
        },
        ce = "AWS_REGION",
        le = "region",
        ue = {
          environmentVariableSelector: e => e[ce],
          configFileSelector: e => e[le],
          default: async () => {
            const e = await se();
            if (e) return e;
            throw new Error("Region is missing");
          }
        },
        de = new Set(),
        pe = e => "string" == typeof e && (e.startsWith("fips-") || e.endsWith("-fips")),
        me = (e = [], {
          useFipsEndpoint: t,
          useDualstackEndpoint: r
        }) => e.find(({
          tags: e
        }) => t === e.includes("fips") && r === e.includes("dualstack"))?.hostname,
        he = {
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
        ge = async () => process.env.AWS_EXECUTION_ENV && (process.env[X] || process.env[Z]) ? process.env[X] ?? process.env[Z] : se();
      t.CONFIG_PREFIX_SEPARATOR = I, t.NODE_REGION_CONFIG_FILE_OPTIONS = {
        preferredFile: "credentials"
      }, t.NODE_REGION_CONFIG_OPTIONS = ue, t.ProviderError = d, t.REGION_ENV_NAME = ce, t.REGION_INI_NAME = le, t.SelectorType = w, t.booleanSelector = y, t.loadConfig = j, t.resolveRegionConfig = e => {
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
          booleanSelector: s,
          SelectorType: o,
          loadConfig: i
        } = r(86344),
        {
          toEndpointV1: a,
          getSmithyContext: c,
          normalizeProvider: l,
          isValidHostLabel: u,
          hasOwn: d
        } = r(11255);
      t.isValidHostLabel = u, t.toEndpointV1 = a;
      const {
          EndpointURLScheme: p
        } = r(42909),
        m = "AWS_ENDPOINT_URL",
        h = "endpoint_url",
        f = {
          environmentVariableSelector: e => s(e, "AWS_IGNORE_CONFIGURED_ENDPOINT_URLS", o.ENV),
          configFileSelector: e => s(e, "ignore_configured_endpoint_urls", o.CONFIG),
          default: !1
        },
        g = async e => {
          if (!(await i(f)())) return i((e => ({
            environmentVariableSelector: t => {
              const r = e.split(" ").map(e => e.toUpperCase()),
                n = t[[m, ...r].join("_")];
              if (n) return n;
              return t[m] || void 0;
            },
            configFileSelector: (t, r) => {
              if (t.services) {
                const s = ["services", t.services].join(n);
                if (!r || !r[s]) throw new Error(`The services section "${t.services}" specified in the profile is not present in the shared configuration file.`);
                const o = r[s][[e.split(" ").map(e => e.toLowerCase()).join("_"), h].join(n)];
                if (o) return o;
              }
              const s = t[h];
              if (s) return s;
            },
            default: void 0
          }))(e ?? ""))();
        },
        y = /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/,
        w = /(\d+\.){3}\d+/,
        v = /\.\./,
        _ = e => y.test(e) && !w.test(e) && !v.test(e),
        b = e => {
          const [t, r, n,,, s] = e.split(":"),
            o = "arn" === t && e.split(":").length >= 6,
            i = Boolean(o && r && n && s);
          if (o && !i) throw new Error(`Invalid ARN: ${e} was an invalid ARN.`);
          return i;
        },
        S = (e, t, r, n = !1) => {
          const s = async () => {
            let s;
            if (n) {
              const n = r.clientContextParams,
                o = n?.[e];
              s = o ?? r[e] ?? r[t];
            } else s = r[e] ?? r[t];
            return "function" == typeof s ? s() : s;
          };
          return "credentialScope" === e || "CredentialScope" === t ? async () => {
            const e = "function" == typeof r.credentials ? await r.credentials() : r.credentials;
            return e?.credentialScope ?? e?.CredentialScope;
          } : "accountId" === e || "AccountId" === t ? async () => {
            const e = "function" == typeof r.credentials ? await r.credentials() : r.credentials;
            return e?.accountId ?? e?.AccountId;
          } : "endpoint" === e || "endpoint" === t ? async () => {
            if (!1 === r.isCustomEndpoint) return;
            const e = await s();
            if (e && "object" == typeof e) {
              if ("url" in e) return e.url.href;
              if ("hostname" in e) {
                const {
                  protocol: t,
                  hostname: r,
                  port: n,
                  path: s
                } = e;
                return `${t}//${r}${n ? ":" + n : ""}${s}`;
              }
            }
            return e;
          } : s;
        };
      function k(e) {
        return async (t, r, n, s) => {
          if (!n.isCustomEndpoint && !n.ignoreConfiguredEndpointUrls) {
            let t;
            t = n.serviceConfiguredEndpoint ? await n.serviceConfiguredEndpoint() : await e(n.serviceId), t && (n.endpoint = () => Promise.resolve(a(t)), n.isCustomEndpoint = !0, s?.logger?.debug?.(`@smithy/core/endpoints - resolved endpoint from config: ${t}`));
          }
          const o = await x(t, r, n);
          if ("function" != typeof n.endpointProvider) throw new Error("config.endpointProvider is not set.");
          const i = n.endpointProvider(o, s);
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
      const x = async (e, t, r) => {
        const n = {},
          s = t?.getEndpointParameterInstructions?.() || {};
        for (const [t, o] of Object.entries(s)) switch (o.type) {
          case "staticContextParams":
            n[t] = o.value;
            break;
          case "contextParams":
            n[t] = e[o.name];
            break;
          case "clientContextParams":
          case "builtInParams":
            n[t] = await S(o.name, t, r, "builtInParams" !== o.type)();
            break;
          case "operationContextParams":
            n[t] = o.get(e);
            break;
          default:
            throw new Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(o));
        }
        return 0 === Object.keys(s).length && Object.assign(n, r), "s3" === String(r.serviceId).toLowerCase() && (await (async e => {
          const t = e?.Bucket || "";
          if ("string" == typeof e.Bucket && (e.Bucket = t.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"))), b(t)) {
            if (!0 === e.ForcePathStyle) throw new Error("Path-style addressing cannot be used with ARN buckets");
          } else (!_(t) || -1 !== t.indexOf(".") && !String(e.Endpoint).startsWith("http:") || t.toLowerCase() !== t || t.length < 3) && (e.ForcePathStyle = !0);
          return e.DisableMultiRegionAccessPoints && (e.disableMultiRegionAccessPoints = !0, e.DisableMRAP = !0), e;
        })(n)), n;
      };
      function E(e) {
        const t = k(e);
        return ({
          config: e,
          instructions: r
        }) => (n, s) => async o => {
          e.isCustomEndpoint && function (e, t, r) {
            e.__smithy_context ? e.__smithy_context.features || (e.__smithy_context.features = {}) : e.__smithy_context = {
              features: {}
            }, e.__smithy_context.features[t] = r;
          }(s, "ENDPOINT_OVERRIDE", "N");
          const i = await t(o.input, {
            getEndpointParameterInstructions: () => r
          }, {
            ...e
          }, s);
          s.endpointV2 = i, s.authSchemes = i.properties?.authSchemes;
          const a = s.authSchemes?.[0];
          if (a) {
            s.signing_region = a.signingRegion, s.signing_service = a.signingName;
            const e = c(s),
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
            ...o
          });
        };
      }
      const I = {
        step: "serialize",
        tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
        name: "endpointV2Middleware",
        override: !0,
        relation: "before",
        toMiddleware: "serializerMiddleware"
      };
      class T {
        nodes;
        root;
        conditions;
        results;
        constructor(e, t, r, n) {
          this.nodes = e, this.root = t, this.conditions = r, this.results = n;
        }
        static from(e, t, r, n) {
          return new T(e, t, r, n);
        }
      }
      class C extends Error {
        constructor(e) {
          super(e), this.name = "EndpointError";
        }
      }
      const P = "endpoints";
      function A(e) {
        return "object" != typeof e || null == e ? e : "ref" in e ? `$${A(e.ref)}` : "fn" in e ? `${e.fn}(${(e.argv || []).map(A).join(", ")})` : JSON.stringify(e, null, 2);
      }
      const R = {};
      const M = (e, t) => (e => {
        const t = e.split("."),
          r = [];
        for (const n of t) {
          const t = n.indexOf("[");
          if (-1 !== t) {
            if (n.indexOf("]") !== n.length - 1) throw new C(`Path: '${e}' does not end with ']'`);
            const s = n.slice(t + 1, -1);
            if (Number.isNaN(parseInt(s))) throw new C(`Invalid array index: '${s}' in path: '${e}'`);
            0 !== t && r.push(n.slice(0, t)), r.push(s);
          } else r.push(n);
        }
        return r;
      })(t).reduce((r, n) => {
        if ("object" != typeof r) throw new C(`Index '${n}' in '${t}' not found in '${JSON.stringify(e)}'`);
        if (Array.isArray(r)) {
          const e = parseInt(n);
          return r[e < 0 ? r.length + e : e];
        }
        return r[n];
      }, e);
      const J = new RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$"),
        O = e => J.test(e) || e.startsWith("[") && e.endsWith("]"),
        B = {
          [p.HTTP]: 80,
          [p.HTTPS]: 443
        };
      const D = {
          booleanEquals: (e, t) => e === t,
          coalesce: function (...e) {
            for (const t of e) if (null != t) return t;
          },
          getAttr: M,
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
                      path: s = "",
                      query: o = {}
                    } = e,
                    i = new URL(`${n}//${t}${r ? `:${r}` : ""}${s}`);
                  return i.search = Object.entries(o).map(([e, t]) => `${e}=${t}`).join("&"), i;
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
                hostname: s,
                pathname: o,
                protocol: i,
                search: a
              } = t;
            if (a) return null;
            const c = i.slice(0, -1);
            if (!Object.values(p).includes(c)) return null;
            const l = O(s);
            return {
              scheme: c,
              authority: `${n}${r.includes(`${n}:${B[c]}`) || "string" == typeof e && e.includes(`${n}:${B[c]}`) ? `:${B[c]}` : ""}`,
              path: o,
              normalizedPath: o.endsWith("/") ? o : `${o}/`,
              isIp: l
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
        q = (e, t) => {
          const r = [],
            {
              referenceRecord: n,
              endpointParams: s
            } = t;
          let o = 0;
          for (; o < e.length;) {
            const t = e.indexOf("{", o);
            if (-1 === t) {
              r.push(e.slice(o));
              break;
            }
            r.push(e.slice(o, t));
            const i = e.indexOf("}", t);
            if (-1 === i) {
              r.push(e.slice(t));
              break;
            }
            "{" === e[t + 1] && "}" === e[i + 1] && (r.push(e.slice(t + 1, i)), o = i + 2);
            const a = e.substring(t + 1, i);
            if (a.includes("#")) {
              const [e, t] = a.split("#");
              r.push(M(n[e] ?? s[e], t));
            } else r.push(n[a] ?? s[a]);
            o = i + 1;
          }
          return r.join("");
        },
        N = (e, t, r) => {
          if ("string" == typeof e) return q(e, r);
          if (e.fn) return U.callFunction(e, r);
          if (e.ref) return (({
            ref: e
          }, t) => t.referenceRecord[e] ?? t.endpointParams[e])(e, r);
          throw new C(`'${t}': ${String(e)} is not a string, function or reference.`);
        },
        F = ({
          fn: e,
          argv: t
        }, r) => {
          const n = Array(t.length);
          for (let e = 0; e < n.length; ++e) {
            const s = t[e];
            n[e] = "boolean" == typeof s || "number" == typeof s ? s : U.evaluateExpression(s, "arg", r);
          }
          const s = e.indexOf(".");
          if (-1 !== s) {
            const t = R[e.slice(0, s)],
              r = t?.[e.slice(s + 1)];
            if ("function" == typeof r) return r(...n);
          }
          const o = D[e];
          if ("function" == typeof o) return o(...n);
          throw new Error(`function ${e} not loaded in endpointFunctions.`);
        },
        U = {
          evaluateExpression: N,
          callFunction: F
        },
        L = (e, t) => {
          const {
            assign: r
          } = e;
          if (r && r in t.referenceRecord) throw new C(`'${r}' is already defined in Reference Record.`);
          const n = F(e, t);
          t.logger?.debug?.(`${P} evaluateCondition: ${A(e)} = ${A(n)}`);
          const s = "" === n || !!n;
          return null != r ? {
            result: s,
            toAssign: {
              name: r,
              value: n
            }
          } : {
            result: s
          };
        },
        $ = (e, t) => Object.entries(e ?? {}).reduce((e, [r, n]) => (e[r] = n.map(e => {
          const n = N(e, "Header value entry", t);
          if ("string" != typeof n) throw new C(`Header '${r}' value '${n}' is not a string`);
          return n;
        }), e), {}),
        j = (e, t) => Object.entries(e).reduce((e, [r, n]) => (e[r] = z.getEndpointProperty(n, t), e), {}),
        G = (e, t) => {
          if (Array.isArray(e)) return e.map(e => G(e, t));
          switch (typeof e) {
            case "string":
              return q(e, t);
            case "object":
              if (null === e) throw new C(`Unexpected endpoint property: ${e}`);
              return z.getEndpointProperties(e, t);
            case "boolean":
              return e;
            default:
              throw new C("Unexpected endpoint property type: " + typeof e);
          }
        },
        z = {
          getEndpointProperty: G,
          getEndpointProperties: j
        },
        W = (e, t) => {
          const r = N(e, "Endpoint URL", t);
          if ("string" == typeof r) try {
            return new URL(r);
          } catch (e) {
            throw console.error(`Failed to construct URL with ${r}`, e), e;
          }
          throw new C("Endpoint URL must be a string, got " + typeof r);
        },
        H = 1e8,
        K = (e = [], t) => {
          const r = {},
            n = {
              ...t,
              referenceRecord: {
                ...t.referenceRecord
              }
            };
          let s = !1;
          for (const o of e) {
            const {
              result: e,
              toAssign: i
            } = L(o, n);
            if (!e) return {
              result: e
            };
            i && (s = !0, r[i.name] = i.value, n.referenceRecord[i.name] = i.value, t.logger?.debug?.(`${P} assign: ${i.name} := ${A(i.value)}`));
          }
          return s ? {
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
              result: s,
              referenceRecord: o
            } = K(r, t);
          if (!s) return;
          const i = o ? {
              ...t,
              referenceRecord: {
                ...t.referenceRecord,
                ...o
              }
            } : t,
            {
              url: a,
              properties: c,
              headers: l
            } = n;
          t.logger?.debug?.(`${P} Resolving endpoint from template: ${A(n)}`);
          const u = {
            url: W(a, i)
          };
          return null != l && (u.headers = $(l, i)), null != c && (u.properties = j(c, i)), u;
        },
        Y = (e, t) => {
          const {
              conditions: r,
              error: n
            } = e,
            {
              result: s,
              referenceRecord: o
            } = K(r, t);
          if (!s) return;
          const i = o ? {
            ...t,
            referenceRecord: {
              ...t.referenceRecord,
              ...o
            }
          } : t;
          throw new C(N(n, "Error", i));
        },
        Q = (e, t) => {
          for (const r of e) if ("endpoint" === r.type) {
            const e = V(r, t);
            if (e) return e;
          } else if ("error" === r.type) Y(r, t);else {
            if ("tree" !== r.type) throw new C(`Unknown endpoint rule: ${r}`);
            {
              const e = X.evaluateTreeRule(r, t);
              if (e) return e;
            }
          }
          throw new C("Rules evaluation failed");
        },
        X = {
          evaluateRules: Q,
          evaluateTreeRule: (e, t) => {
            const {
                conditions: r,
                rules: n
              } = e,
              {
                result: s,
                referenceRecord: o
              } = K(r, t);
            if (!s) return;
            const i = o ? {
              ...t,
              referenceRecord: {
                ...t.referenceRecord,
                ...o
              }
            } : t;
            return X.evaluateRules(n, i);
          }
        },
        Z = k(g),
        ee = function (e) {
          return t => {
            const r = t.tls ?? !0,
              {
                endpoint: n,
                useDualstackEndpoint: s,
                useFipsEndpoint: o
              } = t,
              i = null != n ? async () => a(await l(n)()) : void 0,
              c = !!n,
              u = Object.assign(t, {
                endpoint: i,
                tls: r,
                isCustomEndpoint: c,
                useDualstackEndpoint: l(s ?? !1),
                useFipsEndpoint: l(o ?? !1),
                ignoreConfiguredEndpointUrls: !!t.ignoreConfiguredEndpointUrls
              });
            let d;
            return u.serviceConfiguredEndpoint = async () => (t.serviceId && !d && (d = e(t.serviceId)), d), u;
          };
        }(g),
        te = E(g),
        re = function (e) {
          const t = E(e);
          return (e, r) => ({
            applyToStack: n => {
              n.addRelativeTo(t({
                config: e,
                instructions: r
              }), I);
            }
          });
        }(g);
      t.EndpointError = C, t.customEndpointFunctions = R, t.isIpAddress = O, t.resolveEndpoint = (e, t) => {
        const {
            endpointParams: r,
            logger: n
          } = t,
          {
            parameters: s,
            rules: o
          } = e;
        t.logger?.debug?.(`${P} Initial EndpointParams: ${A(r)}`);
        for (const e in s) {
          if (!d(s, e)) continue;
          const t = s[e],
            n = r[e];
          if (null != n || null == t.default) {
            if (t.required && null == n) throw new C(`Missing required parameter: '${e}'`);
          } else r[e] = t.default;
        }
        const i = Q(o, {
          endpointParams: r,
          logger: n,
          referenceRecord: {}
        });
        return t.logger?.debug?.(`${P} Resolved endpoint: ${A(i)}`), i;
      };
    }