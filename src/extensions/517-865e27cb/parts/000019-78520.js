78520(e, t, r) {
    "use strict";

    r.r(t), r.d(t, {
      CONFIG_USE_DUALSTACK_ENDPOINT: () => o,
      CONFIG_USE_FIPS_ENDPOINT: () => u,
      DEFAULT_USE_DUALSTACK_ENDPOINT: () => !1,
      DEFAULT_USE_FIPS_ENDPOINT: () => !1,
      ENV_USE_DUALSTACK_ENDPOINT: () => i,
      ENV_USE_FIPS_ENDPOINT: () => l,
      NODE_REGION_CONFIG_FILE_OPTIONS: () => m.zH,
      NODE_REGION_CONFIG_OPTIONS: () => m.GG,
      NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS: () => a,
      NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS: () => d,
      REGION_ENV_NAME: () => m.Fc,
      REGION_INI_NAME: () => "region",
      getRegionInfo: () => S,
      nodeDualstackConfigSelectors: () => c,
      nodeFipsConfigSelectors: () => h,
      resolveCustomEndpointsConfig: () => p,
      resolveEndpointsConfig: () => g,
      resolveRegionConfig: () => y.T
    });
    var n = r(32022),
      s = r(70542);
    const i = "AWS_USE_DUALSTACK_ENDPOINT",
      o = "use_dualstack_endpoint",
      a = {
        environmentVariableSelector: e => (0, n.Q)(e, i, s.c.ENV),
        configFileSelector: e => (0, n.Q)(e, o, s.c.CONFIG),
        default: !1
      },
      c = {
        environmentVariableSelector: e => (0, n.Q)(e, i, s.c.ENV),
        configFileSelector: e => (0, n.Q)(e, o, s.c.CONFIG),
        default: void 0
      },
      l = "AWS_USE_FIPS_ENDPOINT",
      u = "use_fips_endpoint",
      d = {
        environmentVariableSelector: e => (0, n.Q)(e, l, s.c.ENV),
        configFileSelector: e => (0, n.Q)(e, u, s.c.CONFIG),
        default: !1
      },
      h = {
        environmentVariableSelector: e => (0, n.Q)(e, l, s.c.ENV),
        configFileSelector: e => (0, n.Q)(e, u, s.c.CONFIG),
        default: void 0
      };
    var f = r(90570);
    const p = e => {
        const {
          tls: t,
          endpoint: r,
          urlParser: n,
          useDualstackEndpoint: s
        } = e;
        return Object.assign(e, {
          tls: t ?? !0,
          endpoint: (0, f.t)("string" == typeof r ? n(r) : r),
          isCustomEndpoint: !0,
          useDualstackEndpoint: (0, f.t)(s ?? !1)
        });
      },
      g = e => {
        const t = (0, f.t)(e.useDualstackEndpoint ?? !1),
          {
            endpoint: r,
            useFipsEndpoint: n,
            urlParser: s,
            tls: i
          } = e;
        return Object.assign(e, {
          tls: i ?? !0,
          endpoint: r ? (0, f.t)("string" == typeof r ? s(r) : r) : () => (async e => {
            const {
                tls: t = !0
              } = e,
              r = await e.region();
            if (!new RegExp(/^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9])$/).test(r)) throw new Error("Invalid region in client config");
            const n = await e.useDualstackEndpoint(),
              s = await e.useFipsEndpoint(),
              {
                hostname: i
              } = (await e.regionInfoProvider(r, {
                useDualstackEndpoint: n,
                useFipsEndpoint: s
              })) ?? {};
            if (!i) throw new Error("Cannot resolve hostname from client config");
            return e.urlParser(`${t ? "https:" : "http:"}//${i}`);
          })({
            ...e,
            useDualstackEndpoint: t,
            useFipsEndpoint: n
          }),
          isCustomEndpoint: !!r,
          useDualstackEndpoint: t
        });
      };
    var m = r(24060),
      y = r(77654);
    const w = (e = [], {
        useFipsEndpoint: t,
        useDualstackEndpoint: r
      }) => e.find(({
        tags: e
      }) => t === e.includes("fips") && r === e.includes("dualstack"))?.hostname,
      S = (e, {
        useFipsEndpoint: t = !1,
        useDualstackEndpoint: r = !1,
        signingService: n,
        regionHash: s,
        partitionHash: i
      }) => {
        const o = ((e, {
            partitionHash: t
          }) => Object.keys(t || {}).find(r => t[r].regions.includes(e)) ?? "aws")(e, {
            partitionHash: i
          }),
          a = e in s ? e : i[o]?.endpoint ?? e,
          c = {
            useFipsEndpoint: t,
            useDualstackEndpoint: r
          },
          l = ((e, {
            regionHostname: t,
            partitionHostname: r
          }) => t || (r ? r.replace("{region}", e) : void 0))(a, {
            regionHostname: w(s[a]?.variants, c),
            partitionHostname: w(i[o]?.variants, c)
          });
        if (void 0 === l) throw new Error(`Endpoint resolution failed for: ${{
          resolvedRegion: a,
          useFipsEndpoint: t,
          useDualstackEndpoint: r
        }}`);
        const u = ((e, {
          signingRegion: t,
          regionRegex: r,
          useFipsEndpoint: n
        }) => {
          if (t) return t;
          if (n) {
            const t = r.replace("\\\\", "\\").replace(/^\^/g, "\\.").replace(/\$$/g, "\\."),
              n = e.match(t);
            if (n) return n[0].slice(1, -1);
          }
        })(l, {
          signingRegion: s[a]?.signingRegion,
          regionRegex: i[o].regionRegex,
          useFipsEndpoint: t
        });
        return {
          partition: o,
          signingService: n,
          hostname: l,
          ...(u && {
            signingRegion: u
          }),
          ...(s[a]?.signingService && {
            signingService: s[a].signingService
          })
        };
      };
  },
  24060(e, t, r) {
    "use strict";

    const n = "AWS_REGION",
      s = {
        environmentVariableSelector: e => e[n],
        configFileSelector: e => e.region,
        default: () => {
          throw new Error("Region is missing");
        }
      };
    r.d(t, ["Fc", 0, n, "GG", 0, s, "zH", 0, {
      preferredFile: "credentials"
    }]);
  },
  77654(e, t, r) {
    "use strict";

    r.d(t, {
      T: () => o
    });
    var n = r(62340);
    const s = new Set(),
      i = e => "string" == typeof e && (e.startsWith("fips-") || e.endsWith("-fips")),
      o = e => {
        const {
          region: t,
          useFipsEndpoint: r
        } = e;
        if (!t) throw new Error("Region is missing");
        return Object.assign(e, {
          region: async () => {
            const e = (e => i(e) ? ["fips-aws-global", "aws-fips"].includes(e) ? "us-east-1" : e.replace(/fips-(dkr-|prod-)?|-fips/, "") : e)("function" == typeof t ? await t() : t);
            return ((e, t = n.X) => {
              if (s.has(e) || t(e)) s.add(e);else {
                if ("*" !== e) throw new Error(`Region not accepted: region="${e}" is not a valid hostname component.`);
                console.warn('@smithy/config-resolver WARN - Please use the caller region instead of "*". See "sigv4a" in https://github.com/aws/aws-sdk-js-v3/blob/main/supplemental-docs/CLIENTS.md.');
              }
            })(e), e;
          },
          useFipsEndpoint: async () => {
            const e = "string" == typeof t ? t : await t();
            return !!i(e) || ("function" != typeof r ? Promise.resolve(!!r) : r());
          }
        });
      };
  }