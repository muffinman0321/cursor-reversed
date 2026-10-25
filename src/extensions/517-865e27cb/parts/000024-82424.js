82424(e, t, r) {
    "use strict";

    r.d(t, {
      BinaryDecisionDiagram: () => n,
      EndpointCache: () => s,
      customEndpointFunctions: () => a.m,
      decideEndpoint: () => T
    });
    class n {
      nodes;
      root;
      conditions;
      results;
      constructor(e, t, r, n) {
        this.nodes = e, this.root = t, this.conditions = r, this.results = n;
      }
      static from(e, t, r, s) {
        return new n(e, t, r, s);
      }
    }
    class s {
      capacity;
      data = new Map();
      parameters = [];
      constructor({
        size: e,
        params: t
      }) {
        this.capacity = e ?? 50, t && (this.parameters = t);
      }
      get(e, t) {
        const r = this.hash(e);
        if (!1 === r) return t();
        if (!this.data.has(r)) {
          if (this.data.size > this.capacity + 10) {
            const e = this.data.keys();
            let t = 0;
            for (;;) {
              const {
                value: r,
                done: n
              } = e.next();
              if (this.data.delete(r), n || ++t > 10) break;
            }
          }
          this.data.set(r, t());
        }
        return this.data.get(r);
      }
      size() {
        return this.data.size;
      }
      hash(e) {
        let t = "";
        const {
          parameters: r
        } = this;
        if (0 === r.length) return !1;
        for (const n of r) {
          const r = String(e[n] ?? "");
          if (r.includes("|;")) return !1;
          t += r + "|;";
        }
        return t;
      }
    }
    class i extends Error {
      constructor(e) {
        super(e), this.name = "EndpointError";
      }
    }
    function o(e) {
      return "object" != typeof e || null == e ? e : "ref" in e ? `$${o(e.ref)}` : "fn" in e ? `${e.fn}(${(e.argv || []).map(o).join(", ")})` : JSON.stringify(e, null, 2);
    }
    var a = r(6685);
    const c = (e, t) => (e => {
      const t = e.split("."),
        r = [];
      for (const n of t) {
        const t = n.indexOf("[");
        if (-1 !== t) {
          if (n.indexOf("]") !== n.length - 1) throw new i(`Path: '${e}' does not end with ']'`);
          const s = n.slice(t + 1, -1);
          if (Number.isNaN(parseInt(s))) throw new i(`Invalid array index: '${s}' in path: '${e}'`);
          0 !== t && r.push(n.slice(0, t)), r.push(s);
        } else r.push(n);
      }
      return r;
    })(t).reduce((r, n) => {
      if ("object" != typeof r) throw new i(`Index '${n}' in '${t}' not found in '${JSON.stringify(e)}'`);
      if (Array.isArray(r)) {
        const e = parseInt(n);
        return r[e < 0 ? r.length + e : e];
      }
      return r[n];
    }, e);
    var l = r(62340);
    var u = r(67857),
      d = r(3871);
    const h = {
      [u.U.HTTP]: 80,
      [u.U.HTTPS]: 443
    };
    const f = {
        booleanEquals: (e, t) => e === t,
        coalesce: function (...e) {
          for (const t of e) if (null != t) return t;
        },
        getAttr: c,
        isSet: e => null != e,
        isValidHostLabel: l.X,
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
                    query: i = {}
                  } = e,
                  o = new URL(`${n}//${t}${r ? `:${r}` : ""}${s}`);
                return o.search = Object.entries(i).map(([e, t]) => `${e}=${t}`).join("&"), o;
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
              pathname: i,
              protocol: o,
              search: a
            } = t;
          if (a) return null;
          const c = o.slice(0, -1);
          if (!Object.values(u.U).includes(c)) return null;
          const l = (0, d.o)(s);
          return {
            scheme: c,
            authority: `${n}${r.includes(`${n}:${h[c]}`) || "string" == typeof e && e.includes(`${n}:${h[c]}`) ? `:${h[c]}` : ""}`,
            path: i,
            normalizedPath: i.endsWith("/") ? i : `${i}/`,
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
      p = (e, t) => {
        const r = [],
          {
            referenceRecord: n,
            endpointParams: s
          } = t;
        let i = 0;
        for (; i < e.length;) {
          const t = e.indexOf("{", i);
          if (-1 === t) {
            r.push(e.slice(i));
            break;
          }
          r.push(e.slice(i, t));
          const o = e.indexOf("}", t);
          if (-1 === o) {
            r.push(e.slice(t));
            break;
          }
          "{" === e[t + 1] && "}" === e[o + 1] && (r.push(e.slice(t + 1, o)), i = o + 2);
          const a = e.substring(t + 1, o);
          if (a.includes("#")) {
            const [e, t] = a.split("#");
            r.push(c(n[e] ?? s[e], t));
          } else r.push(n[a] ?? s[a]);
          i = o + 1;
        }
        return r.join("");
      },
      g = (e, t, r) => {
        if ("string" == typeof e) return p(e, r);
        if (e.fn) return y.callFunction(e, r);
        if (e.ref) return (({
          ref: e
        }, t) => t.referenceRecord[e] ?? t.endpointParams[e])(e, r);
        throw new i(`'${t}': ${String(e)} is not a string, function or reference.`);
      },
      m = ({
        fn: e,
        argv: t
      }, r) => {
        const n = Array(t.length);
        for (let e = 0; e < n.length; ++e) {
          const s = t[e];
          n[e] = "boolean" == typeof s || "number" == typeof s ? s : y.evaluateExpression(s, "arg", r);
        }
        const s = e.indexOf(".");
        if (-1 !== s) {
          const t = a.m[e.slice(0, s)],
            r = t?.[e.slice(s + 1)];
          if ("function" == typeof r) return r(...n);
        }
        const i = f[e];
        if ("function" == typeof i) return i(...n);
        throw new Error(`function ${e} not loaded in endpointFunctions.`);
      },
      y = {
        evaluateExpression: g,
        callFunction: m
      },
      w = (e, t) => {
        const {
          assign: r
        } = e;
        if (r && r in t.referenceRecord) throw new i(`'${r}' is already defined in Reference Record.`);
        const n = m(e, t);
        t.logger?.debug?.(`endpoints evaluateCondition: ${o(e)} = ${o(n)}`);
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
      S = (e, t) => Object.entries(e ?? {}).reduce((e, [r, n]) => (e[r] = n.map(e => {
        const n = g(e, "Header value entry", t);
        if ("string" != typeof n) throw new i(`Header '${r}' value '${n}' is not a string`);
        return n;
      }), e), {}),
      b = (e, t) => Object.entries(e).reduce((e, [r, n]) => (e[r] = E.getEndpointProperty(n, t), e), {}),
      v = (e, t) => {
        if (Array.isArray(e)) return e.map(e => v(e, t));
        switch (typeof e) {
          case "string":
            return p(e, t);
          case "object":
            if (null === e) throw new i(`Unexpected endpoint property: ${e}`);
            return E.getEndpointProperties(e, t);
          case "boolean":
            return e;
          default:
            throw new i("Unexpected endpoint property type: " + typeof e);
        }
      },
      E = {
        getEndpointProperty: v,
        getEndpointProperties: b
      },
      x = (e, t) => {
        const r = g(e, "Endpoint URL", t);
        if ("string" == typeof r) try {
          return new URL(r);
        } catch (e) {
          throw console.error(`Failed to construct URL with ${r}`, e), e;
        }
        throw new i("Endpoint URL must be a string, got " + typeof r);
      },
      N = 1e8,
      T = (e, t) => {
        const {
          nodes: r,
          root: n,
          results: s,
          conditions: o
        } = e;
        let a = n;
        const c = {},
          l = {
            referenceRecord: c,
            endpointParams: t.endpointParams,
            logger: t.logger
          };
        for (; 1 !== a && -1 !== a && a < N;) {
          const e = 3 * (Math.abs(a) - 1),
            [t, n, s] = [r[e], r[e + 1], r[e + 2]],
            [i, u, d] = o[t],
            h = w({
              fn: i,
              assign: d,
              argv: u
            }, l);
          if (h.toAssign) {
            const {
              name: e,
              value: t
            } = h.toAssign;
            c[e] = t;
          }
          a = a >= 0 === h.result ? n : s;
        }
        if (a >= N) {
          const e = s[a - N];
          if (-1 === e[0]) {
            const [, t] = e;
            throw new i(g(t, "Error", l));
          }
          const [t, r, n] = e;
          return {
            url: x(t, l),
            properties: b(r, l),
            headers: S(n ?? {}, l)
          };
        }
        throw new i("No matching endpoint.");
      };
  },
  3871(e, t, r) {
    "use strict";

    const n = new RegExp("^(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}$");
    r.d(t, ["o", 0, e => n.test(e) || e.startsWith("[") && e.endsWith("]")]);
  },
  62340(e, t, r) {
    "use strict";

    const n = new RegExp("^(?!.*-$)(?!-)[a-zA-Z0-9-]{1,63}$"),
      s = (e, t = !1) => {
        if (!t) return n.test(e);
        const r = e.split(".");
        for (const e of r) if (!s(e)) return !1;
        return !0;
      };
    r.d(t, ["X", 0, s]);
  },
  6685(e, t, r) {
    "use strict";

    r.d(t, ["m", 0, {}]);
  },
  85919(e, t, r) {
    "use strict";

    var n = r(85264);
    r.d(t, ["u", 0, e => e[n.V] || (e[n.V] = {})]);
  },
  5944(e, t, r) {
    "use strict";

    r.d(t, {
      getSmithyContext: () => n.u,
      normalizeProvider: () => s.t
    });
    var n = r(85919),
      s = r(90570);
  },
  90570(e, t, r) {
    "use strict";

    r.d(t, ["t", 0, e => {
      if ("function" == typeof e) return e;
      const t = Promise.resolve(e);
      return () => t;
    }]);
  },
  64972(e, t, r) {
    "use strict";

    var n;
    r.d(t, {
      c: () => n
    }), function (e) {
      e.STANDARD = "standard", e.ADAPTIVE = "adaptive";
    }(n || (n = {}));
    const s = n.STANDARD;
    r.d(t, ["L", 0, s]);
  },
  18008(e, t, r) {
    "use strict";

    r.d(t, {
      DEFAULT_RETRY_MODE: () => n.L
    });
    var n = r(64972);
  },
  49125(e, t, r) {
    "use strict";

    r.d(t, {
      fromUtf8: () => n.a,
      toUtf8: () => s.P
    });
    var n = r(6846),
      s = r(86507);
  },
  181(e) {
    "use strict";

    e.exports = JSON.parse('{"name":"@aws-sdk/nested-clients","version":"3.997.6","description":"Nested clients for AWS SDK packages.","main":"./dist-cjs/index.js","module":"./dist-es/index.js","types":"./dist-types/index.d.ts","scripts":{"build":"yarn lint && concurrently \'yarn:build:types\' \'yarn:build:es\' && yarn build:cjs","build:cjs":"node ../../scripts/compilation/inline nested-clients","build:es":"tsc -p tsconfig.es.json","build:include:deps":"yarn g:turbo run build -F=\\"$npm_package_name\\"","build:types":"tsc -p tsconfig.types.json","build:types:downlevel":"downlevel-dts dist-types dist-types/ts3.4","clean":"premove dist-cjs dist-es dist-types tsconfig.cjs.tsbuildinfo tsconfig.es.tsbuildinfo tsconfig.types.tsbuildinfo","lint":"node ../../scripts/validation/submodules-linter.js --pkg nested-clients","test":"yarn g:vitest run","test:watch":"yarn g:vitest watch"},"engines":{"node":">=20.0.0"},"sideEffects":false,"author":{"name":"AWS SDK for JavaScript Team","url":"https://aws.amazon.com/javascript/"},"license":"Apache-2.0","dependencies":{"@aws-crypto/sha256-browser":"5.2.0","@aws-crypto/sha256-js":"5.2.0","@aws-sdk/core":"^3.974.8","@aws-sdk/middleware-host-header":"^3.972.10","@aws-sdk/middleware-logger":"^3.972.10","@aws-sdk/middleware-recursion-detection":"^3.972.11","@aws-sdk/middleware-user-agent":"^3.972.38","@aws-sdk/region-config-resolver":"^3.972.13","@aws-sdk/signature-v4-multi-region":"^3.996.25","@aws-sdk/types":"^3.973.8","@aws-sdk/util-endpoints":"^3.996.8","@aws-sdk/util-user-agent-browser":"^3.972.10","@aws-sdk/util-user-agent-node":"^3.973.24","@smithy/config-resolver":"^4.4.17","@smithy/core":"^3.23.17","@smithy/fetch-http-handler":"^5.3.17","@smithy/hash-node":"^4.2.14","@smithy/invalid-dependency":"^4.2.14","@smithy/middleware-content-length":"^4.2.14","@smithy/middleware-endpoint":"^4.4.32","@smithy/middleware-retry":"^4.5.7","@smithy/middleware-serde":"^4.2.20","@smithy/middleware-stack":"^4.2.14","@smithy/node-config-provider":"^4.3.14","@smithy/node-http-handler":"^4.6.1","@smithy/protocol-http":"^5.3.14","@smithy/smithy-client":"^4.12.13","@smithy/types":"^4.14.1","@smithy/url-parser":"^4.2.14","@smithy/util-base64":"^4.3.2","@smithy/util-body-length-browser":"^4.2.2","@smithy/util-body-length-node":"^4.2.3","@smithy/util-defaults-mode-browser":"^4.3.49","@smithy/util-defaults-mode-node":"^4.2.54","@smithy/util-endpoints":"^3.4.2","@smithy/util-middleware":"^4.2.14","@smithy/util-retry":"^4.3.6","@smithy/util-utf8":"^4.2.2","tslib":"^2.6.2"},"devDependencies":{"concurrently":"7.0.0","downlevel-dts":"0.10.1","premove":"4.0.0","typescript":"~5.8.3"},"typesVersions":{"<4.5":{"dist-types/*":["dist-types/ts3.4/*"]}},"files":["./cognito-identity.d.ts","./cognito-identity.js","./signin.d.ts","./signin.js","./sso-oidc.d.ts","./sso-oidc.js","./sso.d.ts","./sso.js","./sts.d.ts","./sts.js","dist-*/**"],"browser":{"./dist-es/submodules/cognito-identity/runtimeConfig":"./dist-es/submodules/cognito-identity/runtimeConfig.browser","./dist-es/submodules/signin/runtimeConfig":"./dist-es/submodules/signin/runtimeConfig.browser","./dist-es/submodules/sso-oidc/runtimeConfig":"./dist-es/submodules/sso-oidc/runtimeConfig.browser","./dist-es/submodules/sso/runtimeConfig":"./dist-es/submodules/sso/runtimeConfig.browser","./dist-es/submodules/sts/runtimeConfig":"./dist-es/submodules/sts/runtimeConfig.browser"},"react-native":{},"homepage":"https://github.com/aws/aws-sdk-js-v3/tree/main/packages/nested-clients","repository":{"type":"git","url":"https://github.com/aws/aws-sdk-js-v3.git","directory":"packages/nested-clients"},"exports":{"./package.json":"./package.json","./sso-oidc":{"types":"./dist-types/submodules/sso-oidc/index.d.ts","module":"./dist-es/submodules/sso-oidc/index.js","node":"./dist-cjs/submodules/sso-oidc/index.js","import":"./dist-es/submodules/sso-oidc/index.js","require":"./dist-cjs/submodules/sso-oidc/index.js"},"./sts":{"types":"./dist-types/submodules/sts/index.d.ts","module":"./dist-es/submodules/sts/index.js","node":"./dist-cjs/submodules/sts/index.js","import":"./dist-es/submodules/sts/index.js","require":"./dist-cjs/submodules/sts/index.js"},"./signin":{"types":"./dist-types/submodules/signin/index.d.ts","module":"./dist-es/submodules/signin/index.js","node":"./dist-cjs/submodules/signin/index.js","import":"./dist-es/submodules/signin/index.js","require":"./dist-cjs/submodules/signin/index.js"},"./cognito-identity":{"types":"./dist-types/submodules/cognito-identity/index.d.ts","module":"./dist-es/submodules/cognito-identity/index.js","node":"./dist-cjs/submodules/cognito-identity/index.js","import":"./dist-es/submodules/cognito-identity/index.js","require":"./dist-cjs/submodules/cognito-identity/index.js"},"./sso":{"types":"./dist-types/submodules/sso/index.d.ts","module":"./dist-es/submodules/sso/index.js","node":"./dist-cjs/submodules/sso/index.js","import":"./dist-es/submodules/sso/index.js","require":"./dist-cjs/submodules/sso/index.js"}}}');
  }